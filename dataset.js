// 1. Data dasar (Master Data) sebagai cetakan utama
const masterData = [
    { title: "Renjun NCT Dream Tampil Memukau di Konser TDS 3 Jakarta", category: "Konser", content: "Renjun kembali menyapa penggemar Indonesia dalam konser NCT Dream bertajuk TDS 3 di Jakarta. Vokal indahnya memukau ribuan NCTzen yang memadati stadion." },
    { title: "Analisis Vokal Renjun dalam Lagu Terbaru NCT Dream 'Smoothie'", category: "Musik", content: "Dalam comeback terbaru Smoothie, Renjun menunjukkan kemampuan vokal yang luar biasa dengan nada tinggi yang stabil dan warna suara yang unik." },
    { title: "Gaya Fashion Renjun NCT Menjadi Sorotan di Bandara Incheon", category: "Fashion", content: "Renjun terlihat mengenakan pakaian kasual namun elegan saat berada di Bandara Incheon menuju Paris. Artikel fashion memuji selera berpakaian Renjun." },
    { title: "Keseruan Renjun NCT Dream Menjadi Bintang Tamu di Variety Show Populer", category: "Hiburan", content: "Renjun menunjukkan sisi humoris dan kedekatannya dengan anggota lain saat menghadiri variety show mingguan. Tingkah lakunya berhasil mengocok perut para penonton." },
    { title: "Alasan Renjun Hiatus: Fokus Pemulihan Kesehatan Akibat Gejala Kecemasan", category: "Kesehatan", content: "SM Entertainment mengungkapkan alasan Renjun hiatus karena mengalami penurunan kondisi kesehatan dan gejala kecemasan fisik yang parah. Dokter menyarankan agar Renjun mendapatkan istirahat yang cukup dan fokus pada pemulihan total." },
    { title: "Renjun Menyapa Penggemar Lewat Siaran Langsung Instagram, Sampaikan Rindu pada NCTzen", category: "Media Sosial", content: "Melalui siaran langsung di akun Instagram pribadinya, Renjun mengobrol santai dengan penggemar, merekomendasikan lagu favorit, dan mengungkapkan rasa rindunya yang mendalam." },
    { title: "Koleksi Foto Teaser Terbaru Renjun untuk Album ISTJ Tuai Pujian Netizen", category: "Musik", content: "SM Entertainment merilis foto teaser individu Renjun untuk konsep album ISTJ. Dengan visual yang karismatik dan konsep retro, Renjun langsung memuncaki trending topik." },
    { title: "Cerita di Balik Persahabatan Renjun NCT dan Jun SEVENTEEN yang Menggemaskan", category: "Hiburan", content: "Interaksi antara Renjun and Jun SEVENTEEN di belakang panggung acara penghargaan musik menjadi sorotan. Keduanya dikenal sebagai sahabat dekat sesama idol asal Tiongkok." },
    { title: "Aksi Renjun NCT Dream Belajar Bahasa Indonesia Bikin Penggemar Lokal Meleyot", category: "Hiburan", content: "Dalam sebuah konten video pendek, Renjun dengan fasih mengucapkan beberapa kalimat dalam bahasa Indonesia seperti 'Aku cinta kamu' yang langsung memicu kehebohan NCTzen lokal." },
    { title: "Eksplorasi Bakat Melukis Renjun NCT yang Mengagumkan di Waktu Luang", category: "Fashion", content: "Selain ahli dalam dunia tarik suara, Renjun sering membagikan hobi melukisnya. Hasil karya seninya dinilai memiliki estetika tinggi dan mencerminkan perasaan mendalam." },
    { title: "Harapan Penggemar untuk Solo Album Renjun Mendatang Menggema di Media Sosial", category: "Musik", content: "NCTzen global menaikkan tren diskusi mengenai potensi debut solo album untuk Renjun. Penggemar menilai karakter vokal ballad dan emosional milik Renjun sangat siap untuk proyek album solo individu." }
];

// 2. Variasi kata pelengkap untuk disisipkan secara acak agar konten antar dokumen berbeda
const lokasiVariasi = ["Jakarta", "Seoul", "Tokyo", "Bangkok", "Shanghai", "Paris", "London", "Los Angeles", "Kuala Lumpur", "Manila"];
const mediaVariasi = ["Media Musik", "Berita K-Pop", "Harian Idols", "Info Selebriti", "Jurnal Vokal", "Kritikus Seni", "Koran Internasional", "Buletin Musik"];

// 3. Fungsi Generator Otomatis untuk menghasilkan 1.000 Dokumen Berita
function generateRibuanDataset(targetJumlah) {
    const hasilGen = [];
    let counterId = 1;

    while (counterId <= targetJumlah) {
        // Ambil data cetakan secara bergiliran menggunakan operasi modulus
        const master = masterData[(counterId - 1) % masterData.length];
        
        // Buat variasi dinamis menggunakan data acak (Spasi sudah diperbaiki)
        const lokasiAcak = lokasiVariasi[counterId % lokasiVariasi.length];
        const mediaAcak = mediaVariasi[counterId % mediaVariasi.length];

        // Modifikasi judul dan isi agar bervariasi secara struktural
        const modTitle = `[Edisi #${counterId}] ${master.title} - Liputan Khusus ${lokasiAcak}`;
        const modContent = `${mediaAcak} melaporkan: ${master.content} Berita ini diambil langsung dari pemantauan aktivitas global di kota ${lokasiAcak} untuk pembaruan terkini.`;

        hasilGen.push({
            id: counterId,
            title: modTitle,
            category: master.category,
            content: modContent
        });

        counterId++;
    }
    return hasilGen;
}

// 4. Eksekusi pembuatan 1.000 dokumen berita Renjun secara instan
const dataset = generateRibuanDataset(1000);