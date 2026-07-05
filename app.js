// ==========================================
// 1. FUNGSI UTAMA ALGORITMA IR
// ==========================================

// Tokenisasi: Mengubah teks menjadi huruf kecil dan membuang simbol/tanda baca
function tokenize(text) {
    return text.toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 0);
}

// Menghitung Inverse Document Frequency (IDF) untuk semua kata unik di dataset
function calculateIDF(docs) {
    const N = docs.length;
    const idf = {};
    
    // Ambil semua kata unik di setiap dokumen
    const docWordSets = docs.map(d => new Set(tokenize(d.title + " " + d.content)));

    docWordSets.forEach(wordSet => {
        wordSet.forEach(word => {
            idf[word] = (idf[word] || 0) + 1;
        });
    });

    // Hitung bobot IDF menggunakan rumus: log10(N / df)
    for (let word in idf) {
        idf[word] = Math.log10(N / idf[word]);
    }
    return idf;
}

// Menghitung Vektor Bobot TF-IDF untuk dokumen atau query
function getVector(tokens, idf) {
    const tf = {};
    tokens.forEach(word => { tf[word] = (tf[word] || 0) + 1; });
    
    const vector = {};
    for (let word in tf) {
        if (idf[word] !== undefined) {
            // Bobot = TF * IDF
            vector[word] = (tf[word] / tokens.length) * idf[word];
        }
    }
    return vector;
}

// Menghitung Cosine Similarity antara dua vektor (Query vs Dokumen)
function cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let word in vecA) {
        dotProduct += vecA[word] * (vecB[word] || 0);
        normA += vecA[word] ** 2;
    }
    for (let word in vecB) {
        normB += vecB[word] ** 2;
    }

    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

// ==========================================
// 2. MANIPULASI DOM & INTERAKSI TAMPILAN
// ==========================================

// Inisialisasi Elemen HTML
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsContainer = document.getElementById('results-container');
const resultsCount = document.getElementById('results-count');
const totalDocsEl = document.getElementById('total-docs');
const totalCategoriesEl = document.getElementById('total-categories');
const categoryTagsContainer = document.getElementById('category-tags');

let currentCategory = 'all';

// Fungsi Highlight Kata Kunci pada Teks Hasil
function highlightText(text, queryTokens) {
    if (!queryTokens || queryTokens.length === 0) return text;
    let highlighted = text;
    
    // Urutkan kata kunci dari yang terpanjang agar tidak tumpang tindih saat di-replace
    const sortedTokens = [...new Set(queryTokens)].sort((a, b) => b.length - a.length);
    
    sortedTokens.forEach(token => {
        const regex = new RegExp(`\\b(${token})\\b`, 'gi');
        highlighted = highlighted.replace(regex, '<mark>$1</mark>');
    });
    return highlighted;
}

// Fungsi Menampilkan Hasil Pencarian ke Layar
function displayResults(results, queryTokens) {
    resultsContainer.innerHTML = '';

    if (results.length === 0) {
        resultsCount.textContent = "Tidak ada berita yang cocok dengan kata kunci Anda.";
        return;
    }

    resultsCount.textContent = `Ditemukan ${results.length} berita yang relevan:`;

    results.forEach(doc => {
        // Hitung persentase relevansi skor kemiripan
        const relevancePercentage = (doc.score * 100).toFixed(2);

        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <div class="result-meta">
                <span class="badge-category">${doc.category}</span>
                <span class="score-tag">Skor: ${doc.score.toFixed(4)} (${relevancePercentage}%)</span>
            </div>
            <h3>${highlightText(doc.title, queryTokens)}</h3>
            <p>${highlightText(doc.content, queryTokens)}</p>
        `;
        resultsContainer.appendChild(card);
    });
}

// Fungsi Eksekusi Pencarian Utama
function performSearch() {
    const query = searchInput.value.trim();
    
    if (query === '') {
        // Jika kolom pencarian kosong, tampilkan semua data/sesuai kategori yang aktif
        const filteredData = currentCategory === 'all' 
            ? dataset 
            : dataset.filter(d => d.category === currentCategory);
            
        // Default score 0 karena tidak ada query
        const defaultResults = filteredData.map(d => ({ ...d, score: 0 }));
        resultsCount.textContent = "Menampilkan semua berita.";
        displayResults(defaultResults, []);
        return;
    }

    const queryTokens = tokenize(query);
    const idf = calculateIDF(dataset);
    const queryVec = getVector(queryTokens, idf);

    // Hitung kemiripan untuk setiap dokumen
    let searchResults = dataset.map(doc => {
        const docTokens = tokenize(doc.title + " " + doc.content);
        const docVec = getVector(docTokens, idf);
        const score = cosineSimilarity(queryVec, docVec);
        return { ...doc, score };
    });

    // Saring berdasarkan skor > 0 (artinya ada kata kunci yang cocok)
    searchResults = searchResults.filter(r => r.score > 0);

    // Saring berdasarkan filter kategori jika ada yang aktif
    if (currentCategory !== 'all') {
        searchResults = searchResults.filter(r => r.category === currentCategory);
    }

    // Urutkan berdasarkan skor tertinggi (Ranking menurun)
    searchResults.sort((a, b) => b.score - a.score);

    displayResults(searchResults, queryTokens);
}

// ==========================================
// 3. INISIALISASI AWAL SISTEM (RUN ON LOAD)
// ==========================================
function initSystem() {
    // 1. Set Statistik Dokumen
    totalDocsEl.textContent = dataset.length;
    
    // 2. Ambil Kategori Unik dan Tampilkan di Filter Ringkasan
    const categories = ['all', ...new Set(dataset.map(d => d.category))];
    totalCategoriesEl.textContent = categories.length - 1; // Kurangi opsi 'all'

    // Bersihkan tag bawaan kecuali tombol "Semua"
    categoryTagsContainer.innerHTML = '<button class="tag active" data-category="all">Semua</button>';

    // Buat tombol filter kategori secara dinamis
    categories.forEach(cat => {
        if (cat !== 'all') {
            const btn = document.createElement('button');
            btn.className = 'tag';
            btn.setAttribute('data-category', cat);
            btn.textContent = cat;
            categoryTagsContainer.appendChild(btn);
        }
    });

    // 3. Pasang Event Listener untuk Tombol Kategori
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            tags.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-category');
            performSearch(); // Jalankan ulang pencarian saat kategori diganti
        });
    });

    // 4. Pasang Event Listener untuk Tombol Cari dan Input Enter
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Tampilkan data kosong/awal saat halaman pertama kali dimuat
    performSearch();
}

// Jalankan inisialisasi ketika seluruh dokumen siap
document.addEventListener('DOMContentLoaded', initSystem);