const dataset = [
    {
        id: 1,
        title: "Renjun NCT Dream Tampil Memukau di Konser TDS 3 Jakarta",
        category: "Konser",
        content: "Renjun kembali menyapa penggemar Indonesia dalam konser NCT Dream bertajuk TDS 3 di Jakarta. Vokal indahnya memukau ribuan NCTzen yang memadati stadion."
    },
    {
        id: 2,
        title: "Analisis Vokal Renjun dalam Lagu Terbaru NCT Dream 'Smoothie'",
        category: "Musik",
        content: "Dalam comeback terbaru Smoothie, Renjun menunjukkan kemampuan vokal yang luar biasa dengan nada tinggi yang stabil dan warna suara yang unik."
    },
    {
        id: 3,
        title: "Gaya Fashion Renjun NCT Menjadi Sorotan di Bandara Incheon",
        category: "Fashion",
        content: "Renjun terlihat mengenakan pakaian kasual namun elegan saat berada di Bandara Incheon menuju Paris. Artikel fashion memuji selera berpakaian Renjun."
    },
    {
        id: 4,
        title: "Keseruan Renjun NCT Dream Menjadi Bintang Tamu di Variety Show Populer",
        category: "Hiburan",
        content: "Renjun menunjukkan sisi humoris dan kedekatannya dengan anggota lain saat menghadiri variety show mingguan. Tingkah lakunya berhasil mengocok perut para penonton."
    },
    {
        id: 5,
        title: "Alasan Renjun Hiatus: Fokus Pemulihan Kesehatan Akibat Gejala Kecemasan",
        category: "Kesehatan",
        content: "SM Entertainment mengungkapkan alasan Renjun hiatus karena mengalami penurunan kondisi kesehatan dan gejala kecemasan fisik yang parah. Dokter menyarankan agar Renjun mendapatkan istirahat yang cukup dan fokus pada pemulihan total."
    },
    {
        id: 6,
        title: "Renjun Menyapa Penggemar Lewat Siaran Langsung Instagram, Sampaikan Rindu pada NCTzen",
        category: "Media Sosial",
        content: "Melalui siaran langsung di akun Instagram pribadinya, Renjun mengobrol santai dengan penggemar, merekomendasikan lagu favorit, dan mengungkapkan rasa rindunya yang mendalam."
    },
    {
        id: 7,
        title: "Koleksi Foto Teaser Terbaru Renjun untuk Album ISTJ Tuai Pujian Netizen",
        category: "Musik",
        content: "SM Entertainment merilis foto teaser individu Renjun untuk konsep album ISTJ. Dengan visual yang karismatik dan konsep retro, Renjun langsung memuncaki trending topik."
    },
    {
        id: 8,
        title: "Cerita di Balik Persahabatan Renjun NCT dan Jun SEVENTEEN yang Menggemaskan",
        category: "Hiburan",
        content: "Interaksi antara Renjun dan Jun SEVENTEEN di belakang panggung acara penghargaan musik menjadi sorotan. Keduanya dikenal sebagai sahabat dekat sesama idol asal Tiongkok."
    },
    {
        id: 9,
        title: "Aksi Renjun NCT Dream Belajar Bahasa Indonesia Bikin Penggemar Lokal Meleyot",
        category: "Hiburan",
        content: "Dalam sebuah konten video pendek, Renjun dengan fasih mengucapkan beberapa kalimat dalam bahasa Indonesia seperti 'Aku cinta kamu' yang langsung memicu kehebohan NCTzen lokal."
    },
    {
        id: 10,
        title: "Eksplorasi Bakat Melukis Renjun NCT yang Mengagumkan di Waktu Luang",
        category: "Fashion",
        content: "Selain ahli dalam dunia tarik suara, Renjun sering membagikan hobi melukisnya. Hasil karya seninya dinilai memiliki estetika tinggi dan mencerminkan perasaan mendalam."
    },
    {
        id: 11,
        title: "NCT Dream Umumkan Tur Dunia Terbaru, Renjun Dikonfirmasi Ikut Serta",
        category: "Konser",
        content: "Tur dunia baru NCT Dream resmi diumumkan. Manajemen memastikan Renjun berpartisipasi penuh dalam seluruh rangkaian konser setelah masa pemulihannya selesai."
    },
    {
        id: 12,
        title: "Harapan Penggemar untuk Solo Album Renjun Mendatang Menggema di Media Sosial",
        category: "Musik",
        content: "NCTzen global menaikkan tren diskusi mengenai potensi debut solo album untuk Renjun. Penggemar menilai karakter vokal ballad dan emosional milik Renjun sangat siap untuk proyek album solo individu."
    },
    {
        id: 13,
        title: "Sikap Ramah Renjun NCT ke Staf Bandara Menuai Pujian Luar Biasa",
        category: "Hiburan",
        content: "Sebuah video amatir memperlihatkan Renjun membungkuk sopan dan menyapa para staf bandara dengan senyuman hangat, menuai pujian atas kepribadiannya yang rendah hati."
    },
    {
        id: 14,
        title: "Tips Hidup Sehat ala Renjun NCT Dream untuk Menjaga Kebugaran Fisik",
        category: "Kesehatan",
        content: "Dalam wawancara majalah fashion, Renjun membagikan rutinitas minum air putih hangat di pagi hari dan menjaga pola makan seimbang demi menjaga imunitas tubuh."
    },
    {
        id: 15,
        title: "Renjun Tembus 10 Juta Pengikut di Instagram, Bukti Popularitas Global yang Kuat",
        category: "Media Sosial",
        content: "Akun Instagram resmi milik Renjun menembus angka sepuluh juta pengikut. Penggemar merayakan pencapaian ini dengan menaikkan tagar apresiasi di media sosial."
    },
    {
        id: 16,
        title: "Daftar Lagu Solo Rekomendasi Renjun NCT yang Wajib Didengar Saat Hujan",
        category: "Musik",
        content: "Melalui sebuah platform musik, Renjun membagikan daftar putar lagu favoritnya yang didominasi oleh musik akustik dan ballad lambat yang menenangkan pikiran."
    },
    {
        id: 17,
        title: "Momen Haru Renjun Menangis Bahagia Saat Menerima Penghargaan Daesang",
        category: "Hiburan",
        content: "NCT Dream berhasil membawa pulang piala Daesang malam ini. Saat pidato kemenangan, Renjun terlihat berkaca-kaca sambil mengucapkan terima kasih yang mendalam kepada NCTzen."
    },
    {
        id: 18,
        title: "Gaya Rambut Terbaru Renjun NCT Dream Jadi Tren di Kalangan Remaja",
        category: "Fashion",
        content: "Tampil dengan potongan rambut baru berwarna ash-blonde pada penampilan panggung terakhirnya, gaya rambut Renjun langsung ditiru oleh banyak penggemar fashion global."
    },
    {
        id: 19,
        title: "Renjun NCT Bagikan Tips Skincare Sederhana untuk Menjaga Kulit Tetap Sehat",
        category: "Kesehatan",
        content: "Memiliki kulit yang tampak selalu segar dan glowing, Renjun membocorkan bahwa kunci utamanya adalah hidrasi yang cukup, rajin memakai toner, dan menjaga skin barrier."
    },
    {
        id: 20,
        title: "Interaksi Hangat Renjun dan Jeno NCT Dream di Panggung Bikin Fans Gemas",
        category: "Hiburan",
        content: "Penggemar menangkap momen manis saat Jeno membantu merapikan mikrofon Renjun yang longgar di tengah-tengah koreografi lagu berenergi tinggi."
    },
    {
        id: 21,
        title: "Keseruan Renjun Memasak Makanan Tradisional Tiongkok dalam Konten Log Video",
        category: "Hiburan",
        content: "Melalui saluran YouTube resmi grup, Renjun mengunggah mini vlog saat dirinya sedang sibuk di dapur memasak hotpot dan pangsit untuk dinikmati bersama member NCT Dream."
    },
    {
        id: 22,
        title: "Renjun Ceritakan Pengalaman Menantang Saat Syuting Video Klip di Gurun Pasir",
        category: "Musik",
        content: "Dalam siaran radio, Renjun mengungkapkan tantangan berat saat syuting video klip terbaru di mana cuaca sangat panas dan badai debu sempat mengganggu proses menari."
    },
    {
        id: 23,
        title: "Kemeriahan Ulang Tahun Renjun NCT, Tagar Perayaan Puncaki Trending Dunia",
        category: "Media Sosial",
        content: "Merayakan hari lahir Renjun, jutaan NCTzen dari berbagai belahan dunia serentak menaikkan tagar khusus hingga mendominasi daftar topik terhangat di platform X selama 24 jam."
    },
    {
        id: 24,
        title: "Renjun Ditunjuk Menjadi Brand Ambassador Merek Pakaian Mewah Internasional",
        category: "Fashion",
        content: "Citra Renjun yang elegan dan modis berhasil menarik perhatian desainer dunia. Hari ini ia resmi diumumkan sebagai wajah baru untuk kampanye global musim gugur merek fashion mewah."
    },
    {
        id: 25,
        title: "Review Konser Kenangan NCT Dream, Solo Stage Renjun Paling Banyak Dibicarakan",
        category: "Konser",
        content: "Kritikus musik memuji penampilan solo stage Renjun yang membawakan lagu ballad secara akustik. Penjiwaan yang mendalam membuat seluruh stadion terhanyut dalam emosi."
    },
    {
        id: 26,
        title: "Pentingnya Istirahat Cukup, Renjun Ingatkan Penggemar untuk Tidak Sering Begadang",
        category: "Kesehatan",
        content: "Melalui pesan singkat di aplikasi komunikasi penggemar, Renjun menuliskan pesan hangat agar para NCTzen selalu menjaga pola tidur demi mempertahankan kesehatan fisik dan mental."
    },
    {
        id: 27,
        title: "Renjun Ungkap Keinginan Menggelar Pameran Hasil Lukisan Prbadi di Masa Depan",
        category: "Hiburan",
        content: "Dalam sesi wawancara eksklusif, Renjun menceritakan impian terpendamnya untuk membuat sebuah galeri seni kecil yang memamerkan seluruh karya lukisannya kepada publik."
    },
    {
        id: 28,
        title: "Pesona Renjun Memakai Pakaian Tradisional Hanbok dalam Edisi Ucapan Chuseok",
        category: "Fashion",
        content: "NCT Dream merilis foto ucapan hari raya Chuseok. Visual Renjun yang terlihat sangat anggun dan menawan mengenakan pakaian tradisional Hanbok langsung panen pujian netizen."
    },
    {
        id: 29,
        title: "Renjun NCT Dream Beri Kejutan dengan Melakukan Dance Challenge Bersama Grup Junior",
        category: "Media Sosial",
        content: "Video kolaborasi dance challenge terbaru Renjun bersama member grup pendatang baru mendadak viral di TikTok. Netizen memuji kelenturan gerakan dan keramahan Renjun."
    },
    {
        id: 30,
        title: "Antusiasme Tinggi, Tiket Konser Solo Stage yang Menampilkan Vokal Renjun Ludes dalam 1 Menit",
        category: "Konser",
        content: "Sistem penjualan tiket sempat mengalami gangguan akibat membeludaknya permintaan. Seluruh kursi untuk sesi penampilan vokal spesial Renjun dilaporkan habis terjual dalam sekejap."
    },
    {
        id: 31,
        title: "Pernyataan SM Entertainment Mengenai Tindakan Hukum untuk Melindungi Privasi Renjun",
        category: "Kesehatan",
        content: "Menanggapi gangguan sasaeng fans yang mengacaukan waktu istirahat selama masa hiatus, agensi memperingatkan tindakan hukum pidana yang tegas demi melindungi privasi dan kesehatan mental Renjun."
    },
    {
        id: 32,
        title: "Cover Lagu Ballad oleh Renjun NCT Dream Capai Jutaan Penonton di YouTube",
        category: "Musik",
        content: "Video cover lagu legendaris yang dinyanyikan ulang oleh Renjun dengan aransemen piano minimalis sukses memikat jutaan pemirsa dan masuk jajaran video terpopuler."
    },
    {
        id: 33,
        title: "Gaya OOTD Musim Dingin Renjun yang Terlihat Estetik dan Hangat",
        category: "Fashion",
        content: "Melalui unggahan foto terbaru, Renjun memamerkan perpaduan mantel panjang rajut dan syal wol tebal yang langsung menjadi inspirasi berbusana musim dingin para penggemar."
    },
    {
        id: 34,
        title: "Kesan Anggota NCT Dream Tentang Renjun: Sosok yang Penuh Perhatian dan Hangat",
        category: "Hiburan",
        content: "Dalam sesi bincang dokumenter, Mark dan Haechan mengungkapkan betapa berartinya kehadiran Renjun yang selalu peka mendengarkan keluh kesah anggota lain di balik panggung."
    },
    {
        id: 35,
        title: "Pesan Haru Renjun Saat Hiatus: Berjanji Kembali dengan Kondisi Jauh Lebih Kuat",
        category: "Kesehatan",
        content: "Lewat surat tulisan tangan digital, Renjun menenangkan kekhawatiran NCTzen dengan menjelaskan perkembangan terapi kesehatannya yang berjalan sangat positif selama masa hiatus."
    },
    {
        id: 36,
        title: "Kombinasi Karakter Suara Renjun dan Chenle yang Menghidupkan Bridge Lagu NCT Dream",
        category: "Musik",
        content: "Pengamat musik mengulas bahwa perpaduan harmoni vokal utama antara Renjun dan Chenle di bagian penutup lagu selalu berhasil menciptakan klimaks lagu yang megah."
    },
    {
        id: 37,
        title: "Renjun Berbagi Foto Hasil Jepretan Kamera Analog Miliknya yang Sangat Sinematik",
        category: "Media Sosial",
        content: "Selain melukis, Renjun ternyata gemar membawa kamera analog saat tur konser dunia. Foto pemandangan kota dan potret candid para member dipuji bernilai seni tinggi."
    },
    {
        id: 38,
        title: "Aksi Menggemaskan Renjun Menolak Makanan Pedas Saat Syuting Konten Kuliner",
        category: "Hiburan",
        content: "Tidak kuat menahan rasa pedas yang menyengat, ekspresi lucu Renjun saat menyerah memakan sup cabai mengundang tawa dari seluruh kru produksi dan member."
    },
    {
        id: 39,
        title: "Wawancara Eksklusif: Pandangan Renjun Mengenai Makna Kebahagiaan Sederhana",
        category: "Hiburan",
        content: "Bagi Renjun, kebahagiaan sejati tidak melulu soal kesuksesan album besar, melainkan momen menikmati teh hangat di kamar sambil memandang rintik hujan turun."
    },
    {
        id: 40,
        title: "Renjun Tampil Sebagai Model Sampul Utama Majalah Fashion Populer Tiongkok",
        category: "Fashion",
        content: "Pemotretan terbaru edisi khusus menampilkan transformasi Renjun dengan gaya high-fashion maskulin yang edgy, membuktikan pengaruh visualnya di kancah internasional."
    },
    {
        id: 41,
        title: "Momen Kedekatan Renjun NCT dan Winwin WayV yang Terlihat Seperti Kakak Adik",
        category: "Hiburan",
        content: "Netizen dibuat gemas dengan kiriman truk kopi makanan dari Winwin ke lokasi syuting NCT Dream sebagai bentuk dukungan penuh bagi kesembuhan dan aktivitas Renjun."
    },
    {
        id: 42,
        title: "Prediksi Konsep Solo Album Renjun Jika Resmi Melangsungkan Debut Individu",
        category: "Musik",
        content: "Banyak kritikus memperkirakan solo album Renjun akan mengusung genre pop indie melankolis bercampur orkestra klasik yang menonjolkan kekuatan rintihan vokal murninya."
    },
    {
        id: 43,
        title: "Renjun Kirim Pesan Selamat Ulang Tahun Spesial untuk NCTzen Lewat Bubble",
        category: "Media Sosial",
        content: "Tepat pada perayaan hari jadi komunitas penggemar, Renjun mengirimkan pesan suara eksklusif menyanyikan lagu selamat ulang tahun dengan nada yang sangat manis."
    },
    {
        id: 44,
        title: "Terapi Seni: Cara Renjun Mengatasi Stres Kerja Lewat Goresan Kanvas melukis",
        category: "Kesehatan",
        content: "Dalam sebuah siniar, terungkap bahwa melukis abstrak menjadi salah satu metode terapi relaksasi pikiran terbaik bagi Renjun untuk meredakan kepenatan industri hiburan."
    },
    {
        id: 45,
        title: "Analisis Koreografi Tajam Renjun NCT Dream dalam Formasi Lagu Berdurasi Cepat",
        category: "Musik",
        content: "Meskipun dikenal sebagai vokalis utama, kemampuan menari Renjun dinilai sangat presisi dalam mengeksekusi detail perpindahan formasi tari yang rumit dan konstan."
    },
    {
        id: 46,
        title: "Pesona Renjun Memakai Aksesoris Kacamata yang Membuat Tampilannya Sangat Cerdas",
        category: "Fashion",
        content: "Kemunculan Renjun di siaran publik mengenakan kacamata berbingkai bulat perak seketika memicu tren pencarian barang fashion serupa di kalangan komunitas pencinta fashion."
    },
    {
        id: 47,
        title: "Kompilasi Momen Lucu Renjun Menggunakan Logat Daerah Saat Mengobrol Bersama Keluarga",
        category: "Hiburan",
        content: "Potongan rekaman telepon memperlihatkan sisi kasual Renjun yang spontan menggunakan dialek lokalnya yang khas, membuat penggemar merasa semakin dekat dengannya."
    },
    {
        id: 48,
        title: "Dukungan Penuh Penggemar Indonesia Sambut Kembalinya Renjun dari Masa Hiatus Panjang",
        category: "Konser",
        content: "Menjelang penutupan tahun, komunitas fans Indonesia menyiapkan proyek spanduk besar di pusat kota Jakarta untuk menyambut kepulangan fisik Renjun ke atas panggung musik."
    },
    {
        id: 49,
        title: "Lagu Ciptaan yang Diharapkan Masuk ke Dalam Daftar Trek Solo Album Renjun",
        category: "Musik",
        content: "Rumor beredar bahwa Renjun sempat menulis lirik lagu melodi sedih buatan sendiri. Komunitas berharap karya personal tersebut bisa diproduksi masuk ke mini solo album."
    },
    {
        id: 50,
        title: "Renjun NCT Dream Berbagi Playlist Lagu Pengantar Tidur yang Sangat Menenangkan",
        category: "Media Sosial",
        content: "Membantu penggemar yang menderita insomnia, Renjun menyusun daftar putar musik instrumen alam dan petikan gitar lembut yang biasa ia dengarkan sebelum tidur malam."
    }
];