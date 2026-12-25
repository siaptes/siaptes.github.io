// Teks pembahasan umum: cara cepat per bab, langkah, arti istilah, alasan umum TWK.
(function () {
  // Cara cepat per bab (soal numerik membawa cara cepatnya sendiri dari gen.js).
  const TIPS = {
    'BELA NEGARA': 'Cari dulu ancamannya (militer atau nonmiliter: hoaks, siber, pangan, bencana). Jawaban benar adalah tindakan nyata sesuai kemampuan warga lewat jalur resmi. Coret opsi yang main hakim sendiri, terlalu ekstrem (menolak semua asing), atau hanya soal untung pribadi.',
    'INTEGRITAS': 'Polanya hampir selalu: tolak + jelaskan + lapor lewat jalur resmi. Coret opsi yang diam, menyimpan, atau kompromi "sekali ini saja". Konflik kepentingan: ungkapkan, lalu jangan ikut memutuskan.',
    'KONSENSUS KEBANGSAAN': 'Cocokkan kata kunci soal ke sila: 1 ketuhanan/agama, 2 kemanusiaan/martabat, 3 persatuan, 4 musyawarah, 5 keadilan/kebutuhan. Jangan pilih opsi yang sekadar terdengar baik. Hafalan lembaga: MK uji UU terhadap UUD, MA uji aturan di bawah UU.',
    'BAHASA INDONESIA': 'Periksa satu aturan per opsi dan coret yang jelas salah: tanda baca, huruf kapital, kata baku, "di-" (kata kerja digabung, kata depan dipisah), dan pleonasme seperti "para" + bentuk jamak.',
    'NASIONALISME': 'Hafal tonggak waktunya: 1908 Budi Utomo, 1912 Indische Partij, 1928 Sumpah Pemuda, 1945 proklamasi. Soal sejarah biasanya menguji tujuan dan sifat gerakan, bukan nama saja.',
    'PELAYANAN PUBLIK': 'Skor 5 = empati + bantu sampai tuntas + tetap sesuai aturan. Skor rendah: menyuruh warga kembali, menolak tanpa solusi, atau melanggar prosedur. Cari opsi yang paling lengkap menyelesaikan urusan warga.',
    'PROFESIONALISME': 'Skor 5 biasanya menggabungkan komunikasi ke atasan + solusi nyata. Hindari opsi yang diam-diam, mengambil alih semuanya, atau melempar tanggung jawab.',
    'ANTI RADIKALISME': 'Urutannya: tegur dengan santun, lalu laporkan ke pihak berwenang jika berlanjut. Opsi yang hanya mengingatkan atau hanya diam berhenti setengah jalan.',
    'JEJARING KERJA': 'Skor 5 = komunikasi sopan + cari solusi bersama + eskalasi ke atasan bila perlu. Hindari mengeluh ke rekan atau jalan sendiri tanpa memberi tahu.',
    'ADAPTASI TIK': 'Utamakan keamanan data dan kanal resmi: verifikasi, lapor tim TI, cek kebijakan dulu. Hindari kanal pribadi, akun bersama, atau menghapus sebagian data lalu menganggap aman.',
    'SOSIAL BUDAYA': 'Skor 5 = menghargai perbedaan + menegur yang menyinggung dengan baik + merangkul pihak yang dirugikan. Mengalihkan topik atau ikut-ikutan itu skor rendah.',
    'VERBAL - SILOGISME': 'Gambar diagram lingkaran. "Semua A adalah B" berarti A di dalam B. Pilih simpulan yang tidak mungkin dibantah; kata "sebagian" hanya boleh dipakai bila premisnya menjamin.',
    'VERBAL - ANALOGI': 'Buat kalimat hubungan (misalnya "A adalah alat ukur B"), lalu uji di tiap opsi. Hubungan dan urutannya harus sama persis.',
    'VERBAL - PENALARAN INDUKTIF': 'Dari banyak kasus khusus ke simpulan umum yang bersifat kemungkinan. Pilih simpulan yang tidak melampaui bukti; coret yang memakai "pasti", "semua", atau "hanya".',
    'FIGURAL - MATRIKS': 'Cari aturan per baris dan per kolom, lalu terapkan ke sel yang kosong. Coret opsi yang hanya memenuhi sebagian aturan.',
    'VERBAL - ANALITIS': 'Gambar garis atau tabel posisi. Mulai dari petunjuk yang paling pasti (ujung, "tepat di sebelah"), baru isi sisanya.',
  };
  // Langkah umum per bab (ditampilkan sebagai daftar bernomor di kotak Cara cepat).
  const STEPS = {
    'VERBAL - SILOGISME': ['Tulis tiap premis dalam bentuk panah: "A → B".', 'Sambungkan premis yang punya unsur sama (A → B, B → C jadi A → C).', 'Ingat kontraposisi: A → B sama dengan bukan B → bukan A.', 'Waspadai "sebagian": premis yang memuat "sebagian" hanya menghasilkan simpulan "sebagian".', 'Coret opsi yang memakai "semua" atau "pasti" padahal premisnya tidak menjamin.'],
    'VERBAL - ANALOGI': ['Ubah pasangan kata jadi kalimat hubungan (mis. "X adalah alat untuk Y").', 'Cari opsi yang hubungannya persis sama, termasuk urutan kata.', 'Kalau dua opsi mirip, persempit hubungannya sampai tinggal satu.'],
    'VERBAL - ANALITIS': ['Buat slot atau tabel kosong sesuai jumlah orang/benda.', 'Isi dulu syarat yang pasti (paling depan, paling akhir, "tepat di depan").', 'Tempatkan syarat berpasangan, lalu isi sisanya dengan eliminasi.', 'Cocokkan hasil dengan opsi.'],
    'NUMERIK - PERBANDINGAN KUANTITATIF': ['Jangan hitung semuanya. Lihat angka satuan hasil tiap sisi.', 'Coret opsi yang angka satuannya sudah pasti beda.', 'Hitung penuh hanya untuk opsi yang tersisa.'],
    'NUMERIK - PERBANDINGAN KUANTITATIF (DATA CUKUP)': ['Selesaikan pernyataan (1) sendirian: apakah nilai yang dicari ketemu?', 'Selesaikan pernyataan (2) sendirian dengan cara yang sama.', 'Kalau masing-masing ketemu, jawabannya "salah satu SAJA cukup".', 'Kalau tidak ada yang ketemu sendirian, gabungkan (1) dan (2), baru pilih "bersama-sama cukup" atau "tidak cukup".'],
    'NUMERIK - DERET ANGKA': ['Hitung selisih antar suku. Kalau tidak tetap, coba pembagian atau perkalian.', 'Kalau naik-turun bergantian, pisahkan suku ganjil dan genap jadi dua deret.', 'Cari pola tiap deret, lanjutkan, lalu gabungkan kembali.', 'Cek pola dengan suku yang sudah ada sebelum memilih.'],
    'NUMERIK - SOAL CERITA': ['Tulis yang diketahui dan yang ditanya dengan angka.', 'Pilih rumus: rata-rata = total ÷ jumlah, jarak = kecepatan × waktu, dan seterusnya.', 'Hitung langkah demi langkah, jaga satuan.', 'Cek apakah jawaban masuk akal dibanding angka di soal.'],
    'NUMERIK - BERHITUNG': ['Ubah persen dan pecahan jadi pembagian (25% = ÷4, 50% = ÷2).', 'Kerjakan perkalian dan pembagian dulu, penjumlahan dan pengurangan belakangan.', 'Pembulatan bantu: 99 = 100 − 1, 48 = 50 − 2.'],
    'VERBAL - PENALARAN INDUKTIF': ['Tandai kasus-kasus yang diberikan dan apa yang sama di antara semuanya.', 'Tentukan jangkauan simpulan: untuk siapa atau apa yang boleh disimpulkan?', 'Pilih simpulan yang berupa kemungkinan dan tidak melampaui bukti.', 'Coret opsi yang memakai "pasti", "semua", "hanya", atau menyangkal bukti.'],
    'FIGURAL - MATRIKS': ['Lihat baris 1: apa yang berubah dari kolom ke kolom?', 'Lihat kolom 1: apa yang berubah dari baris ke baris?', 'Gabungkan dua aturan itu untuk sel yang kosong.', 'Coret opsi yang hanya memenuhi sebagian aturan.'],
    'FIGURAL - SERIAL': ['Pilih satu ciri gambar (ujung huruf F atau titik) dan ikuti perubahannya dari gambar ke gambar.', 'Tentukan aturannya: arah dan besar putaran, isi berganti, titik bertambah.', 'Terapkan aturan itu sekali lagi untuk gambar berikutnya.', 'Coret opsi yang salah putaran, lalu cek aturan lainnya.'],
    'FIGURAL - ANALOGI': ['Bandingkan gambar 1 dan 2: apa yang berubah (putar, cermin, isi, titik)?', 'Tulis semua perubahan, jangan hanya satu.', 'Terapkan perubahan yang sama ke gambar 3.', 'Coret opsi yang hanya menerapkan sebagian aturan.'],
    'FIGURAL - KETIDAKSAMAAN': ['Abaikan arah putaran dulu, lihat ciri lain: isi, jumlah titik, cermin.', 'Cari ciri yang sama pada empat gambar.', 'Gambar yang melanggar ciri itu adalah jawabannya.'],
    'BAHASA INDONESIA': ['Baca opsi satu per satu dan cek satu aturan per opsi (baku, koma, kapital, pleonasme, konjungsi).', 'Tandai kata atau tanda baca yang meragukan.', 'Coret yang jelas salah, lalu bandingkan sisanya.'],
    'NASIONALISME': ['Ingat tokoh, tahun, dan tempat peristiwanya.', 'Hubungkan peristiwa dengan tujuan (persatuan, kemerdekaan, perlawanan).', 'Coret opsi dengan tahun atau tokoh yang tertukar.'],
    'INTEGRITAS': ['Tandai pelanggaran dalam soal (penyalahgunaan, menutupi, menerima imbalan).', 'Pilih opsi yang menolak pelanggaran itu secara tegas dan sopan.', 'Utamakan yang menjelaskan alasan dan melapor lewat jalur resmi.', 'Coret yang berkompromi, membiarkan, atau menutupi.'],
    'BELA NEGARA': ['Cari unsur bela negara: kedaulatan, ketahanan, cinta tanah air, sumbangan nyata.', 'Pilih opsi yang memberi manfaat untuk bangsa, bukan hanya untuk diri sendiri.', 'Coret yang main hakim sendiri atau hanya mengejar keuntungan pribadi.'],
    'KONSENSUS KEBANGSAAN': ['Tentukan sila, pasal, atau nilai yang ditanyakan.', 'Cocokkan dengan hafalannya (mis. sila 1 = ketuhanan, sila 5 = keadilan sosial).', 'Untuk soal sikap, pilih yang menjamin hak semua pihak dan mengajak dialog.'],
    'PELAYANAN PUBLIK': ['Tenangkan atau sapa pemohon dengan sopan.', 'Jelaskan aturan atau prosedur dengan bahasa sederhana.', 'Tuntaskan masalahnya atau arahkan dengan pasti ke yang berwenang.', 'Hindari menolak tanpa solusi, menyalahkan, atau melanggar aturan demi kasihan.'],
    'JEJARING KERJA': ['Komunikasikan langsung dan sopan kepada orang yang bersangkutan.', 'Fokus pada tujuan bersama, bukan pada siapa yang salah.', 'Kalau belum selesai, naik bertahap ke atasan.', 'Hindari mengeluh ke orang lain atau mengerjakan sendiri diam-diam.'],
    'SOSIAL BUDAYA': ['Tanyakan: apakah pilihan ini menghormati perbedaan?', 'Pilih yang aktif belajar, merangkul, dan inklusif.', 'Hindari yang menghindar, mengejek, atau menganggap budaya lain tidak penting.'],
    'ADAPTASI TIK': ['Jangan membuka tautan atau memberi kata sandi kepada pihak yang tidak jelas.', 'Verifikasi lewat jalur resmi.', 'Laporkan kepada bagian TI atau atasan.', 'Untuk teknologi baru: pelajari dan bantu rekan, jangan menolak.'],
    'PROFESIONALISME': ['Kenali tanggung jawab Anda di soal ini.', 'Pilih opsi yang bertanya, memverifikasi, atau mengakui kesalahan lebih dulu.', 'Selesaikan sesuai standar dan tenggat.', 'Hindari menunda, menyalahkan, atau mengerjakan seadanya.'],
    'SEMANGAT PRESTASI': ['Lihat dulu sikap: berani mencoba atau menghindar?', 'Pilih opsi yang belajar, memperbaiki diri, dan membantu tim.', 'Hindari yang berhenti saat target tercapai atau menolak tantangan.'],
    'ANTI RADIKALISME': ['Tandai unsur yang memecah belah, memusuhi, atau mengajak kekerasan.', 'Pilih opsi yang menolak dan menjelaskan dengan santun.', 'Tambahkan dialog dan jalur resmi (lapor, sumber terpercaya).', 'Hindari ikut-ikutan, penasaran ikut, atau meneruskan konten itu.'],
  };
  // Arti istilah yang muncul di pembahasan atau cara cepat.
  const GLOSS = {
    kontraposisi: 'kalau "A → B" benar, maka "bukan B → bukan A" juga pasti benar',
    premis: 'pernyataan yang diketahui di soal dan dianggap benar',
    simpulan: 'kesimpulan yang pasti benar dari premis',
    eskalasi: 'naik bertahap ke pihak yang lebih berwenang',
    gratifikasi: 'pemberian yang berkaitan dengan jabatan; wajib ditolak atau dilaporkan',
    nonmiliter: 'ancaman yang bukan serangan senjata (hoaks, siber, pangan, bencana)',
    kedaulatan: 'kekuasaan tertinggi negara atas wilayah dan urusannya',
    'konflik kepentingan': 'kondisi saat kepentingan pribadi bisa memengaruhi keputusan jabatan',
    inklusif: 'melibatkan dan memberi tempat bagi semua orang',
    pleonasme: 'kata berlebihan karena maknanya sudah terkandung (naik ke atas)',
    yudikatif: 'lembaga peradilan (MA, MK)',
    'sebab-akibat': 'satu hal benar-benar menyebabkan hal lain, bukan sekadar terjadi bersamaan',
    radikalisme: 'paham yang memaksakan perubahan dengan cara kekerasan atau memecah belah',
    verifikasi: 'memeriksa kebenaran lewat sumber resmi',
  };
  // Alasan ringkas TWK per bab (umum, bukan khusus satu opsi): kunci dan pilihan lain.
  const WHY_T = {
    'NASIONALISME': ['Sesuai fakta sejarah: tokoh, tahun, dan peristiwanya cocok.', 'Salah: tokoh, tahun, atau peristiwanya tertukar atau tidak sesuai tujuan gerakan itu.'],
    'INTEGRITAS': ['Menolak pelanggaran dengan sopan dan memakai jalur resmi.', 'Salah: berkompromi, membiarkan, menutupi, atau bertindak di luar jalur resmi.'],
    'BELA NEGARA': ['Sesuai nilai dasar bela negara: tindakan nyata dan bermanfaat bagi bangsa.', 'Salah: tidak sesuai yang ditanyakan, pasif, main hakim sendiri, atau hanya untuk untung pribadi.'],
    'KONSENSUS KEBANGSAAN': ['Cocok dengan pasal, sila, atau nilai yang ditanyakan.', 'Salah: pasal, sila, atau nilai lain yang mirip tetapi bukan yang ditanyakan.'],
    'BAHASA INDONESIA': ['Memenuhi kaidah yang ditanyakan (baku, tanda baca, kapital, atau efektif).', 'Salah: melanggar kaidah, misalnya tidak baku, salah tanda baca, atau boros kata.'],
  };
  window.TEKS = { TIPS, STEPS, GLOSS, WHY_T };
})();
