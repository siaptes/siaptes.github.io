// TIU Paket 10 (35 soal). Alat gambarnya dari js/paket6.js dan tabelnya dari js/paket7.js.
// Opsi pertama selalu kunci, kecuali soal dengan fixed: true. Semua kunci dihitung ulang di tes/paket10.js.
(function (root) {
  const { bx, rantai, PK, pasangan, bagi, cukup, putar, gambar, tanya, baris, kisi, cincin, panah, soalGambar, serial, deret5, analogi, beda, tabel } = root.ALAT_TIU;

  // ---------- Verbal ----------
  const verbal = [
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua bus listrik bebas asap. Tidak ada kendaraan bebas asap yang memakai solar. Semua kendaraan di koridor 5 adalah bus listrik. Simpulan yang pasti benar adalah ....',
      o: ['Semua kendaraan di koridor 5 tidak memakai solar.', 'Semua kendaraan yang tidak memakai solar adalah bus listrik.', 'Sebagian kendaraan di koridor 5 memakai solar.', 'Semua bus listrik beroperasi di koridor 5.', 'Semua kendaraan bebas asap adalah bus listrik.'],
      e: 'Kendaraan di koridor 5 adalah bus listrik, bus listrik bebas asap, dan yang bebas asap tidak memakai solar. Jadi semua kendaraan di koridor 5 tidak memakai solar. Opsi lain membalik arah premis.',
      t: 'Mulai dari kelompok terkecil (koridor 5), lalu ikuti panahnya sampai habis. Opsi yang berjalan dari ujung ke pangkal langsung dicoret.',
      v: [rantai('Ikuti panah dari kelompok terkecil', [bx('Koridor 5'), bx('Bus listrik'), bx('Bebas asap'), bx('Tanpa solar', 'key')], ['pasti', 'pasti', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua anggota klub baca memiliki kartu perpustakaan. Sebagian anggota klub baca tinggal di asrama. Simpulan yang pasti benar adalah ....',
      o: ['Sebagian penghuni asrama memiliki kartu perpustakaan.', 'Semua penghuni asrama memiliki kartu perpustakaan.', 'Sebagian anggota klub baca tidak memiliki kartu perpustakaan.', 'Semua pemilik kartu perpustakaan adalah anggota klub baca.', 'Tidak ada penghuni asrama yang memiliki kartu perpustakaan.'],
      e: 'Ada anggota klub baca yang tinggal di asrama, dan semua anggota klub baca memiliki kartu. Jadi ada penghuni asrama yang memiliki kartu. Penghuni asrama di luar klub baca tidak diketahui.',
      t: 'Premis "semua" bertemu premis "sebagian" menghasilkan simpulan "sebagian". Coret dulu opsi yang diawali "semua" dan "tidak ada".',
      v: [rantai('Orang yang sama, dua sifat', [bx('Sebagian penghuni asrama'), bx('Anggota klub baca'), bx('Memiliki kartu', 'key')], ['adalah', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME', fixed: true, k: 0,
      q: 'Semua petugas malam mengikuti pelatihan keselamatan. Semua orang yang mengikuti pelatihan keselamatan mendapat rompi.\nSimpulan:\n(1) Semua petugas malam mendapat rompi.\n(2) Semua orang yang mendapat rompi adalah petugas malam.',
      o: ['Hanya simpulan (1) yang tepat', 'Hanya simpulan (2) yang tepat', 'Simpulan (1) dan (2) sama-sama tepat', 'Simpulan (1) dan (2) sama-sama tidak tepat', 'Simpulan (1) tepat hanya jika simpulan (2) salah'],
      e: 'Petugas malam → pelatihan → rompi, jadi simpulan (1) tepat. Simpulan (2) membalik arahnya: petugas siang yang mengikuti pelatihan juga mendapat rompi.',
      t: 'Untuk menguji simpulan (2), cukup bayangkan satu contoh pengganggu: petugas siang yang ikut pelatihan. Kalau contoh itu tidak melanggar premis, simpulannya gugur.',
      v: [rantai('Arah yang benar', [bx('Petugas malam'), bx('Pelatihan'), bx('Rompi', 'key')], ['pasti', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Hanya peserta yang lulus tes tertulis yang boleh mengikuti wawancara. Tidak semua peserta lulus tes tertulis. Simpulan yang pasti benar adalah ....',
      o: ['Sebagian peserta tidak boleh mengikuti wawancara.', 'Semua peserta yang lulus tes tertulis boleh mengikuti wawancara.', 'Semua peserta boleh mengikuti wawancara.', 'Sebagian peserta yang tidak lulus tes tertulis boleh mengikuti wawancara.', 'Semua peserta yang tidak boleh mengikuti wawancara tidak lulus tes tertulis.'],
      e: '"Hanya yang lulus yang boleh" berarti boleh wawancara → lulus. Peserta yang tidak lulus pasti tidak boleh, dan peserta seperti itu ada. Lulus saja belum tentu cukup karena bisa ada syarat lain.',
      t: 'Kata "hanya" membalik arah panah. "Hanya A yang boleh B" dibaca "kalau B, pasti A", bukan "kalau A, pasti B".',
      v: [rantai('Dibaca mundur', [bx('Sebagian peserta'), bx('Tidak lulus tertulis'), bx('Tidak boleh wawancara', 'key')], ['adalah', 'pasti'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Sebuah kantin memindahkan buah potong dari rak belakang ke samping kasir. Penjualannya naik. Ketika buah dikembalikan ke rak belakang dengan harga yang sama, penjualannya turun lagi. Simpulan yang paling tepat adalah ....',
      o: ['Letak buah potong kemungkinan ikut memengaruhi penjualannya.', 'Letak barang lebih berpengaruh terhadap penjualan daripada harganya.', 'Pembeli di kantin itu lebih menyukai buah daripada makanan lain.', 'Semua makanan yang diletakkan di samping kasir pasti lebih laris.', 'Penjualan buah potong bergantung pada jumlah pengunjung kantin.'],
      e: 'Yang berubah hanya letaknya, dan penjualan ikut naik lalu turun. Jadi letak kemungkinan berpengaruh. Harga tidak pernah diubah, sehingga pengaruhnya tidak dapat dibandingkan. Makanan lain juga tidak diuji.',
      t: 'Simpulan induktif hanya boleh menyebut hal yang benar-benar diubah dalam cerita. Coret opsi yang membandingkan dengan sesuatu yang tidak diuji.',
      st: ['Cari yang berubah: letak.', 'Cari yang tetap: harga.', 'Coret opsi tentang hal yang tidak diuji.', 'Pilih simpulan dengan kata "kemungkinan".'],
      v: [{ k: 'check', cap: 'Apa yang diuji?', items: [{ ok: true, t: 'Letak: dipindah, lalu dikembalikan' }, { ok: false, t: 'Harga: tetap, jadi tidak diuji' }, { ok: false, t: 'Makanan lain: tidak disebut' }] }],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Beberapa sekolah membagikan tablet kepada siswa, dan nilai membaca di sekolah-sekolah itu naik. Kenaikannya paling besar di sekolah yang juga melatih gurunya memakai tablet. Simpulan yang paling tepat adalah ....',
      o: ['Manfaat tablet bagi nilai membaca kemungkinan dipengaruhi oleh pelatihan guru.', 'Pelatihan guru lebih bermanfaat bagi nilai membaca daripada pembagian tablet.', 'Pembagian tablet tidak berguna di sekolah yang gurunya tidak dilatih.', 'Semua sekolah harus mendahulukan pelatihan guru sebelum membagikan tablet.', 'Nilai pelajaran lain juga naik di sekolah yang membagikan tablet.'],
      e: 'Nilai naik di semua sekolah itu, tetapi paling besar ketika ada pelatihan. Jadi pelatihan kemungkinan memperkuat manfaat tablet. Pelatihan tanpa tablet tidak pernah diuji, sehingga keduanya tidak dapat dibandingkan.',
      t: 'Pola "A membantu, dan paling besar kalau ada B" menghasilkan simpulan "pengaruh A kemungkinan dipengaruhi B". Bukan "B lebih penting daripada A".',
      v: [rantai('Pola dalam cerita', [bx('Tablet: naik'), bx('Tablet + pelatihan: naik paling besar'), bx('Pelatihan memperkuat', 'key')], ['dibanding', 'jadi'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Makan siang gratis di kantor membuat pegawai tidak perlu keluar gedung. Karena itu, makan siang gratis akan membuat pegawai kembali bekerja lebih cepat.\nPernyataan yang paling MELEMAHKAN argumen itu adalah ....',
      o: ['Antrean makan siang gratis lebih lama daripada waktu berjalan ke warung terdekat.', 'Sebagian pegawai lebih menyukai masakan warung daripada makanan kantor.', 'Biaya makan siang gratis lebih besar daripada anggaran rapat.', 'Pegawai merasa lebih akrab setelah makan siang bersama di kantor.', 'Beberapa kantor lain sudah menyediakan makan siang gratis sejak tahun lalu.'],
      e: 'Argumennya: tidak keluar gedung → lebih cepat kembali bekerja. Kalau antrean di dalam justru lebih lama, penghematan waktunya hilang. Selera, biaya, dan keakraban tidak menyentuh soal waktu.',
      t: 'Tulis ujung argumennya: "lebih cepat". Opsi yang melemahkan harus berbicara tentang waktu juga. Coret opsi tentang biaya dan selera.',
      v: [rantai('Mata rantai yang diputus', [bx('Tidak keluar gedung'), bx('Antre lama', 'key'), bx('Lebih cepat?', 'q')], ['tetapi', 'sehingga gugur'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF', fixed: true, k: 1,
      q: 'Argumen 1: Musik pelan di ruang baca membuat pengunjung membaca lebih lama.\nArgumen 2: Kursi yang nyaman membuat pengunjung membaca lebih lama.\nFakta: Sebuah perpustakaan mengganti kursi kayunya dengan kursi empuk. Musik di ruang baca tidak pernah diputar, sebelum atau sesudah pergantian itu. Lama membaca rata-rata naik dari 35 menjadi 52 menit.\nFakta tersebut ....',
      o: ['memperkuat argumen 1', 'memperkuat argumen 2', 'memperlemah argumen 1', 'memperlemah argumen 2', 'tidak memperkuat atau memperlemah kedua argumen'],
      e: 'Yang berubah hanya kursinya, dan lama membaca naik sesuai dengan isi argumen 2. Musik tidak pernah diputar, jadi argumen 1 tidak diuji.',
      t: 'Cari yang berubah untuk menentukan nomor argumennya. Lalu bandingkan arah hasilnya dengan isi argumen: searah berarti memperkuat.',
      v: [{ k: 'check', cap: 'Apa yang diuji oleh fakta?', items: [{ ok: false, t: 'Musik: tidak pernah ada, argumen 1 tidak diuji' }, { ok: true, t: 'Kursi: berubah, argumen 2 diuji' }, { ok: true, t: 'Hasil naik: searah, jadi memperkuat' }] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Lima pendaki sampai di puncak pada waktu yang berbeda.\n- Raka sampai lebih dahulu daripada Sita.\n- Umar sampai setelah Raka, tetapi sebelum Sita.\n- Tegar sampai tepat setelah Sita.\n- Vino sampai lebih dahulu daripada Raka.\nPendaki yang sampai pada urutan ketiga adalah ....',
      o: ['Umar', 'Raka', 'Sita', 'Tegar', 'Vino'],
      e: 'Vino sebelum Raka, Raka sebelum Umar, Umar sebelum Sita, dan Tegar tepat setelah Sita. Urutannya: Vino, Raka, Umar, Sita, Tegar. Urutan ketiga adalah Umar.',
      t: 'Tulis satu garis dan sisipkan nama satu per satu. Mulai dari ketentuan yang memuat tiga orang (Raka, Umar, Sita).',
      v: [{ k: 'slots', cap: 'Urutan sampai di puncak', items: [bx('Vino', '', '1'), bx('Raka', '', '2'), bx('Umar', 'key', '3'), bx('Sita', '', '4'), bx('Tegar', '', '5')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Lima toko (roti, buku, obat, kain, sepatu) berjajar dari barat ke timur.\n- Toko obat berada tepat di tengah.\n- Toko buku berada di ujung barat.\n- Toko kain berada di sebelah timur toko obat.\n- Toko sepatu bersebelahan dengan toko kain.\nPernyataan yang PASTI benar adalah ....',
      o: ['Toko roti berada di antara toko buku dan toko obat.', 'Toko sepatu berada di ujung timur.', 'Toko kain bersebelahan dengan toko obat.', 'Toko roti bersebelahan dengan toko kain.', 'Toko buku bersebelahan dengan toko obat.'],
      e: 'Buku di tempat 1 dan obat di tempat 3. Kain dan sepatu bersebelahan di sebelah timur obat, jadi mengisi tempat 4 dan 5. Sisanya, roti, di tempat 2. Urutan kain dan sepatu belum pasti, sehingga opsi kedua dan ketiga hanya mungkin benar.',
      t: 'Bedakan "pasti" dengan "mungkin". Kalau dua toko masih bisa bertukar tempat, coret semua opsi yang bergantung pada urutannya.',
      st: ['Tulis lima tempat, isi 1 dan 3.', 'Taruh kain dan sepatu di 4 dan 5.', 'Isi tempat 2 dengan sisanya.', 'Coret opsi yang bergantung pada urutan kain dan sepatu.'],
      v: [{ k: 'slots', cap: 'Dari barat ke timur', items: [bx('Buku', '', '1'), bx('Roti', 'key', '2'), bx('Obat', '', '3'), bx('Kain / sepatu', 'q', '4'), bx('Sepatu / kain', 'q', '5')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Nina, Oki, Putri, Rian, Sari, dan Tomi duduk mengelilingi meja bundar dengan jarak yang sama. Semuanya menghadap ke meja.\n- Nina duduk di antara Oki dan Putri.\n- Rian duduk tepat di sebelah kanan Oki.\n- Sari duduk berhadapan dengan Nina.\nTomi duduk di antara ....',
      o: ['Sari dan Putri', 'Rian dan Sari', 'Oki dan Rian', 'Putri dan Oki', 'Rian dan Putri'],
      e: 'Beri nomor kursi 1 sampai 6 ke arah kanan. Oki di 1 dan Rian di 2. Nina bersebelahan dengan Oki, tetapi bukan di 2, jadi di 6, dan Putri di 5. Sari berhadapan dengan Nina, jadi di 3. Sisanya kursi 4 untuk Tomi, di antara Sari (3) dan Putri (5).',
      t: 'Taruh orang yang paling sering disebut (Oki) di kursi 1. Pada meja enam kursi, "berhadapan" berarti selisih nomornya 3.',
      st: ['Oki 1, Rian 2.', 'Nina 6, Putri 5.', 'Sari berhadapan dengan Nina: 3.', 'Tomi mengisi kursi 4.'],
      v: [{ k: 'slots', cap: 'Kursi 1 sampai 6 ke arah kanan (kursi 6 bertemu kursi 1)', items: [bx('Oki', '', '1'), bx('Rian', '', '2'), bx('Sari', '', '3'), bx('Tomi', 'key', '4'), bx('Putri', '', '5'), bx('Nina', '', '6')] }],
    },
  ];

  // ---------- Numerik ----------
  const numerik = [
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Perkiraan terdekat dari hasil 481 × 57 ÷ 24 adalah ....',
      o: ['1.140', '1.040', '1.240', '1.340', '940'],
      e: '481 mendekati 480, dan 480 ÷ 24 = 20. Lalu 20 × 57 = 1.140. Hasil sebenarnya sekitar 1.142.',
      t: 'Jangan mengalikan dulu. Cari angka di atas yang hampir habis dibagi angka di bawah: 480 ÷ 24 = 20.',
      v: [rantai('Bagi dulu, baru kalikan', [bx('480 ÷ 24'), bx(20), bx('1.140', 'key')], ['=', '× 57'])],
    },
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Perkiraan terdekat dari hasil 24,8% × 3.196 + 61 × 4,9 adalah ....',
      o: ['1.100', '1.000', '1.200', '900', '1.300'],
      e: '24,8% mendekati 25% atau seperempat, jadi 3.200 ÷ 4 = 800. Lalu 60 × 5 = 300. Jumlahnya 1.100. Hasil sebenarnya sekitar 1.092.',
      t: 'Ubah persen yang dekat menjadi pecahan mudah: 25% = seperempat, 33% = sepertiga, 12,5% = seperdelapan.',
      v: [rantai('Dua bagian, lalu jumlahnya', [bx(800, '', '3.200 ÷ 4'), bx(300, '', '60 × 5'), bx('1.100', 'key')], ['ditambah', '='])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Pada tiap baris, angka di kolom 3 diperoleh dari kolom 1 dan kolom 2 dengan aturan yang sama. Angka yang menggantikan tanda tanya adalah ....',
      fig: tabel([['Kolom 1', 'Kolom 2', 'Kolom 3'], [5, 6, 25], [8, 4, 24], [7, 9, '?']], 76),
      o: ['56', '63', '54', '49', '70'],
      e: 'Kolom 3 = kolom 1 × kolom 2 − kolom 1. Buktinya 5 × 6 − 5 = 25 dan 8 × 4 − 8 = 24. Jadi 7 × 9 − 7 = 56.',
      t: 'Kalikan dulu dua kolom pertama: 30 dan 32. Selisihnya dengan kolom 3 adalah 5 dan 8, persis angka kolom 1.',
      v: [rantai('Baris terakhir', [bx('7 × 9'), bx(63), bx(56, 'key')], ['=', '− 7'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Tabel berikut memuat beberapa suku dari sebuah deret dengan beda yang tetap. Nilai yang menggantikan tanda tanya adalah ....',
      fig: tabel([['Suku ke-', 'Nilai'], [3, 17], [8, 42], [15, 77], [30, 152], [52, '?']], 84),
      o: ['262', '257', '267', '252', '272'],
      e: 'Dari suku ke-3 ke suku ke-8 ada 5 langkah, dan nilainya naik 25. Jadi bedanya 5. Dari suku ke-30 ke suku ke-52 ada 22 langkah: 152 + 22 × 5 = 262.',
      t: 'Berangkat dari baris terdekat (suku ke-30), tidak perlu dari suku pertama. Bagi kenaikan nilai dengan kenaikan nomor suku untuk mendapat bedanya.',
      v: [rantai('Dari suku ke-30', [bx(152), bx(110, '', '22 × 5'), bx(262, 'key')], ['ditambah', '='])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Perhatikan pola nilai pada tabel berikut. Nilai 163 terdapat pada suku ke-....',
      fig: tabel([['Suku ke-', 'Nilai'], [1, 13], [2, 19], [3, 25], [4, 31]], 84),
      o: ['26', '25', '27', '22', '28'],
      e: 'Bedanya 6. Dari 31 ke 163 selisihnya 132, dan 132 ÷ 6 = 22 langkah. Suku ke-4 ditambah 22 langkah adalah suku ke-26.',
      t: 'Setelah mendapat 22, jangan berhenti. Itu jumlah langkah, bukan nomor suku. Tambahkan nomor suku tempat Anda berangkat.',
      v: [rantai('Dari suku ke-4', [bx(132, '', '163 − 31'), bx(22, '', 'langkah'), bx(26, 'key', 'suku ke-')], ['÷ 6', '+ 4'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Bilangan berikutnya dari deret 7, 8, 10, 14, 22, 38, ... adalah ....',
      o: ['70', '54', '62', '68', '76'],
      e: 'Kenaikannya 1, 2, 4, 8, 16: selalu dua kali kenaikan sebelumnya. Berikutnya 32, jadi 38 + 32 = 70.',
      t: 'Tulis kenaikan di antara angka. Kalau kenaikannya juga naik cepat, periksa apakah menjadi dua kali lipat.',
      v: [rantai('Kenaikan dua kali lipat', [bx(14), bx(22), bx(38), bx(70, 'key')], ['+8', '+16', '+32'])],
    },
    pasangan('Gudang membagi botol ke dalam peti sama banyak. Pasangan pembagian yang menghasilkan isi peti sama adalah ....',
      [bagi(1350, 25, 1512, 28), bagi(1176, 24, 1350, 27), bagi(1411, 17, 1512, 18), bagi(1224, 36, 1365, 39), bagi(1312, 32, 1512, 36)],
      'Hitung sisi kiri, lalu kalikan ke sisi kanan. 1.350 ÷ 25 = 54, dan 28 × 54 = 1.512, cocok. Hasil pasangan lain sengaja berbeda satu.',
      ['Bagi sisi kiri sampai tepat.', 'Kalikan hasilnya dengan pembagi di kanan.', 'Kalau tidak sama persis, pindah ke opsi berikutnya.']),
    pasangan('Pasangan operasi yang menghasilkan nilai yang sama adalah ....',
      [['42 × 18', 756, '2.268 ÷ 3', 756], ['35 × 16', 560, '2.256 ÷ 4', 564], ['27 × 28', 756, '1.524 ÷ 2', 762], ['48 × 13', 624, '3.140 ÷ 5', 628], ['33 × 22', 726, '2.196 ÷ 3', 732]],
      'Kerjakan pembagiannya dulu karena pembaginya kecil. Setelah itu cek angka satuan perkaliannya: 2 × 8 berakhir 6, dan 756 juga berakhir 6.',
      ['Hitung sisi pembagian.', 'Cek angka satuan sisi perkalian.', 'Hitung penuh hanya kalau satuannya cocok.']),
    {
      bab: PK, q: 'Operasi yang hasilnya sama dengan 448 ÷ 16 adalah ....',
      o: ['644 ÷ 23', '638 ÷ 22', '702 ÷ 26', '750 ÷ 25', '494 ÷ 19'],
      e: '448 ÷ 16 = 28. Opsi yang benar 644 ÷ 23 = 28. Yang lain: 638 ÷ 22 = 29, 702 ÷ 26 = 27, 750 ÷ 25 = 30, dan 494 ÷ 19 = 26.',
      t: 'Hitung 448 ÷ 16 sekali saja (28), lalu kalikan 28 dengan pembagi tiap opsi. 28 × 23 = 644 langsung cocok.',
      st: ['Hitung nilai yang dicari: 28.', 'Kalikan 28 dengan pembagi tiap opsi.', 'Cocokkan dengan angka yang dibagi.'],
      v: [rantai('Kalikan, jangan membagi lima kali', [bx('448 ÷ 16'), bx(28), bx('28 × 23 = 644', 'key')], ['=', 'uji opsi'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Tabel berikut menunjukkan penjualan koperasi sekolah selama sepekan. Pernyataan yang benar adalah ....',
      fig: tabel([['Barang', 'Terjual', 'Harga'], ['Buku tulis', 40, 'Rp5.000'], ['Pensil', 65, 'Rp3.000'], ['Penggaris', 24, 'Rp8.000'], ['Map', 52, 'Rp4.000']], 92),
      o: ['Pendapatan dari map lebih besar daripada pendapatan dari buku tulis.', 'Barang yang paling banyak terjual memberi pendapatan paling besar.', 'Pendapatan dari penggaris lebih besar daripada pendapatan dari pensil.', 'Selisih pendapatan dari map dan pensil adalah Rp8.000.', 'Jumlah buku tulis dan penggaris yang terjual lebih banyak daripada pensil.'],
      e: 'Buku tulis 40 × 5.000 = Rp200.000, pensil 65 × 3.000 = Rp195.000, penggaris 24 × 8.000 = Rp192.000, dan map 52 × 4.000 = Rp208.000. Selisih map dan pensil Rp13.000. Buku tulis dan penggaris 40 + 24 = 64, kurang dari 65.',
      t: 'Hitung keempat pendapatan dulu dan tulis di samping tabel, cukup dalam ribuan: 200, 195, 192, 208. Setelah itu kelima opsi dapat diperiksa sekaligus.',
      st: ['Hitung pendapatan tiap barang dalam ribuan.', 'Periksa opsi tentang pendapatan.', 'Periksa opsi tentang jumlah barang.'],
      v: [{ k: 'slots', cap: 'Pendapatan (ribuan rupiah)', items: [bx('200', '', 'Buku'), bx('195', '', 'Pensil'), bx('192', '', 'Penggaris'), bx('208', 'key', 'Map')] }],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Harga sebuah tas dinaikkan 25%, lalu diberi diskon 20% dari harga yang baru. Pembeli membayar Rp240.000. Harga tas itu sebelum dinaikkan adalah ....',
      o: ['Rp240.000', 'Rp228.000', 'Rp252.000', 'Rp250.000', 'Rp300.000'],
      e: 'Naik 25% berarti dikali 1,25, dan diskon 20% berarti dikali 0,8. Karena 1,25 × 0,8 = 1, harga akhirnya sama dengan harga awal, Rp240.000.',
      t: 'Naik 25% lalu turun 20% tidak menjadi naik 5%, karena persennya dihitung dari angka yang berbeda. Kalikan 1,25 × 0,8.',
      st: ['Harga sebelum diskon: Rp240.000 ÷ 0,8 = Rp300.000.', 'Harga sebelum dinaikkan: Rp300.000 ÷ 1,25.', 'Hasilnya Rp240.000.'],
      v: [rantai('Hitung mundur', [bx('Rp240.000', '', 'dibayar'), bx('Rp300.000', '', 'sebelum diskon'), bx('Rp240.000', 'key', 'harga awal')], ['÷ 0,8', '÷ 1,25'])],
    },
    cukup('Berapakah nilai x?\n(1) x + y = 20\n(2) x adalah bilangan prima di antara 23 dan 30', 1,
      'Pernyataan (1) memberi banyak pasangan, misalnya 1 dan 19 atau 2 dan 18. Pernyataan (2): di antara 23 dan 30, bilangan primanya hanya 29. Jadi pernyataan (2) saja cukup.',
      'Setelah pernyataan (2) menghasilkan satu angka, berhenti. Banyak orang memilih "bersama-sama" karena melihat ada x dan y, padahal y tidak ditanyakan.',
      [[false, 'y tidak diketahui'], [true, 'hanya 29 yang prima']]),
    cukup('Berapa harga sebuah buku?\n(1) Harga 3 buku dan 2 pena adalah Rp42.000.\n(2) Harga 9 buku dan 6 pena adalah Rp126.000.', 4,
      'Pernyataan (2) hanyalah tiga kali pernyataan (1): 9 = 3 × 3, 6 = 3 × 2, dan 126 = 3 × 42. Informasinya sama, jadi digabung pun tidak menambah apa-apa. Harga buku bisa Rp10.000 dengan pena Rp6.000, atau Rp12.000 dengan pena Rp3.000.',
      'Dua persamaan belum tentu cukup untuk dua hal yang dicari. Cek dulu apakah yang satu hanya kelipatan yang lain.',
      [[false, 'dua harga belum diketahui'], [false, 'dua harga belum diketahui'], [false, 'isinya sama, hanya dikali 3']]),
    cukup('Berapa luas sebuah lantai berbentuk persegi?\n(1) Keliling lantai itu 36 meter.\n(2) Jika tiap sisinya ditambah 1 meter, luasnya menjadi 100 meter persegi.', 3,
      'Pernyataan (1): sisinya 36 ÷ 4 = 9 meter, luasnya 81 meter persegi. Pernyataan (2): sisi yang baru 10 meter, jadi sisi lamanya 9 meter dan luasnya 81 meter persegi. Masing-masing cukup.',
      'Persegi hanya membutuhkan satu ukuran. Tanyakan pada tiap pernyataan: "Apakah sisinya bisa dihitung?" Tutup pernyataan (1) ketika memeriksa pernyataan (2).',
      [[true, 'sisi 9 meter'], [true, 'sisi 10 − 1 = 9 meter']]),
    Object.assign(cukup('Sebuah taman menjual dua jenis tiket seperti pada tabel. Berapa seluruh pendapatannya?\n(1) Jumlah kedua jenis tiket yang terjual adalah 120.\n(2) Tiket dewasa yang terjual dua kali tiket anak.', 2,
      'Pernyataan (1): m + n = 120, pembagiannya belum diketahui. Pernyataan (2): m = 2n, jumlahnya belum diketahui. Digabung: n = 40 dan m = 80, jadi pendapatannya 80 × Rp25.000 + 40 × Rp15.000 = Rp2.600.000.',
      'Hitung yang belum diketahui: ada dua (m dan n), jadi perlu dua keterangan yang berbeda. Cukup pastikan nilainya bisa dicari, pendapatannya tidak perlu dihitung.',
      [[false, 'pembagiannya tidak diketahui'], [false, 'jumlahnya tidak diketahui'], [true, 'm = 80 dan n = 40']]), { fig: tabel([['Tiket', 'Harga', 'Terjual'], ['Dewasa', 'Rp25.000', 'm'], ['Anak', 'Rp15.000', 'n']], 92) }),
    cukup('Berapa persen diskon sebuah jaket?\n(1) Harga setelah diskon adalah tiga perempat dari harga awal.\n(2) Harga setelah diskon Rp45.000 lebih murah daripada harga awal.', 0,
      'Pernyataan (1): yang dibayar 75%, jadi diskonnya 25%. Pernyataan (2): Rp45.000 bisa 10% dari Rp450.000 atau 25% dari Rp180.000, jadi belum pasti.',
      'Yang ditanya persen, bukan rupiah. Perbandingan langsung cukup, sedangkan potongan dalam rupiah membutuhkan harga awal.',
      [[true, '100% − 75% = 25%'], [false, 'harga awal tidak diketahui']]),
    cukup('a dan b adalah bilangan bulat. Apakah a lebih besar daripada b?\n(1) a² > b²\n(2) a + b > 0', 2,
      'Pernyataan (1): a = 3 dan b = 2 menjawab "ya", sedangkan a = −3 dan b = 2 menjawab "tidak". Pernyataan (2): 3 dan 2 atau 2 dan 3 sama-sama jumlahnya positif. Digabung: (a − b)(a + b) positif dan a + b positif, jadi a − b juga positif.',
      'Pada soal kuadrat, selalu coba bilangan negatif. Ubah a² > b² menjadi (a − b)(a + b) > 0, lalu lihat apa yang ditambahkan pernyataan (2).',
      [[false, 'a bisa negatif'], [false, 'a dan b bisa ditukar'], [true, 'a − b pasti positif']]),
  ];

  // ---------- Figural ----------
  const warna = (b, h) => ({ k: b.map((x, i) => x + (h[i] ? ' hitam' : '')) });
  const bentuk = (s) => s.k.map((x) => x.replace(' hitam', ''));
  const hitam = (s) => s.k.map((x) => (x.endsWith(' hitam') ? 1 : 0));
  const maju = (a, n) => a.map((_, i) => a[(i - n + 8) % 4]);
  const balik = (h) => h.map((x) => 1 - x);
  const datar = (a) => [a[2], a[1], a[0], a[3]]; // cermin datar: atas dan bawah bertukar
  const tegak = (a) => [a[0], a[3], a[2], a[1]]; // cermin tegak: kanan dan kiri bertukar
  const matriks = (sel, salah, e, t, st) => soalGambar('FIGURAL - MATRIKS', 'Perhatikan matriks gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
    kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), tanya(54)]), [sel[8], ...salah], e, t, st, kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), cincin(gambar(sel[8], 54))]));

  const URUT = ['segitiga', 'persegi', 'lingkaran', 'segienam'];
  const A1 = warna(['segitiga', 'lingkaran', 'persegi', 'segilima'], [1, 0, 0, 1]), A3 = warna(['segienam', 'segitiga', 'lingkaran', 'persegi'], [1, 1, 0, 0]);
  const S1 = [0, 1, 2, 3, 4].map((i) => ({ b: ['segitiga', 'persegi', 'lingkaran'][i % 3], isi: i % 2 === 1, t: putar(0, -2 * i), o: i % 2 ? 3 : 1 }));
  const L1 = ['4 aturan', '4 aturan', '4 aturan', '4 aturan'];
  const S2 = deret5((i) => { const k = [0, 0, 0, 0]; k[1] = 'lingkaran' + (i % 2 ? ' hitam' : ''); ['segitiga hitam', 'persegi', 'segilima'].forEach((b, j) => { k[[0, 2, 3][(j + i) % 3]] = b; }); return { k }; });
  const barisPutar = (b, h) => [0, 1, 2].map((n) => warna(maju(b, n), n % 2 ? balik(maju(h, n)) : maju(h, n)));
  const M1 = [barisPutar(['segitiga', 'persegi', 'lingkaran', 'segilima'], [1, 0, 0, 0]), barisPutar(['segienam', 'lingkaran', 'segitiga', 'persegi'], [0, 1, 1, 0]), barisPutar(['persegi', 'segilima', 'segienam', 'lingkaran'], [1, 1, 0, 1])].flat();
  const turun = (s) => ({ p: putar(s.p, 3), t: putar(s.t, 2), o: putar(s.o, -1) });
  const ATAS = [{ p: 0, t: 1, o: 0 }, { p: 5, t: 0, o: 5 }, { p: 3, t: 4, o: 1 }];
  const M2 = [...ATAS, ...ATAS.map(turun), ...ATAS.map(turun).map(turun)];

  const figural = [
    beda([warna([...URUT].reverse(), [0, 1, 0, 0]), warna(URUT, [1, 0, 0, 0]), warna(maju(URUT, 1), [0, 1, 0, 0]), warna(maju(URUT, 2), [1, 0, 0, 0]), warna(maju(URUT, 3), [0, 1, 0, 0])],
      'Baca bentuknya searah jarum jam mulai dari segitiga. Empat gambar berurutan segitiga, persegi, lingkaran, segi enam, dan hanya berbeda putaran. Pada satu gambar urutannya segitiga, segi enam, lingkaran, persegi. Itu bayangan cermin, bukan hasil putaran.',
      'Isi gambarnya sama semua (empat bentuk, satu hitam). Mulai dari bentuk yang sama di tiap gambar, lalu sebut tetangganya searah jarum jam. Kalau tetangganya berbeda, gambar itu dicerminkan.',
      ['Cari segitiga di tiap gambar.', 'Sebut bentuk berikutnya searah jarum jam.', 'Pilih gambar yang tetangganya berbeda.']),
    analogi(A1, (s) => warna(datar(bentuk(s)), balik(datar(hitam(s)))), A3,
      [warna(datar(bentuk(A3)), datar(hitam(A3))), warna(tegak(bentuk(A3)), balik(tegak(hitam(A3)))), warna(bentuk(A3), balik(hitam(A3))), warna(maju(bentuk(A3), 2), balik(maju(hitam(A3), 2)))],
      'Dua perubahan: gambar dicerminkan terhadap garis mendatar, dan warnanya dibalik. Bentuk atas dan bawah bertukar tempat, sedangkan kanan dan kiri tetap. Setelah itu hitam menjadi putih dan putih menjadi hitam.',
      'Cermin mendatar hanya menukar atas dan bawah. Kalau kanan dan kiri ikut bertukar, itu putaran 180°. Periksa bentuk di kanan: tetap di kanan berarti cermin.',
      ['Lihat bentuk di kanan dan kiri: tetap di tempatnya.', 'Lihat bentuk di atas dan bawah: bertukar.', 'Balik semua warnanya.', 'Coret opsi yang hanya memenuhi satu perubahan.'], 'cermin mendatar + balik warna'),
    analogi({ p: 1, t: 4, o: 6 }, (s) => ({ p: putar(0, -s.p), t: putar(0, -s.o), o: putar(0, -s.t) }), { p: 6, t: 5, o: 0 },
      [{ p: 2, t: 3, o: 0 }, { p: 6, t: 0, o: 5 }, { p: 2, t: 0, o: 5 }, { p: 2, t: 4, o: 3 }],
      'Gambar dicerminkan terhadap garis tegak, lalu kedua titik bertukar warna. Panah kiri menjadi kanan. Titik di kiri bawah pindah ke kanan bawah dan menjadi putih. Titik di atas tetap di atas dan menjadi hitam.',
      'Pada cermin tegak, atas dan bawah tidak berubah, hanya kanan dan kiri yang bertukar. Kerjakan letaknya dulu, baru tukar warna titiknya.',
      ['Tukar kanan dan kiri untuk panah.', 'Tukar kanan dan kiri untuk kedua titik.', 'Tukar warna kedua titik.', 'Cocokkan dengan opsi.'], 'cermin tegak + tukar warna'),
    soalGambar('FIGURAL - SERIAL', 'Perhatikan rangkaian gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
      baris([gambar(S1[0]), gambar(S1[1]), gambar(S1[2]), tanya(), gambar(S1[4])]),
      [S1[3], { b: 'segitiga', isi: false, t: 2, o: 3 }, { b: 'lingkaran', isi: true, t: 2, o: 3 }, { b: 'segitiga', isi: true, t: 2, o: 1 }, { b: 'segitiga', isi: true, t: 6, o: 3 }],
      'Ada empat aturan. Bentuk berulang tiap tiga gambar: segitiga, persegi, lingkaran, lalu segitiga. Isinya bergantian putih dan hitam. Titik hitam berputar 90° berlawanan arah jarum jam: atas, kiri, bawah, lalu kanan. Titik putih bergantian di kanan atas dan kanan bawah.',
      'Kerjakan satu benda sampai selesai sebelum pindah ke benda lain. Gambar keempat bernomor genap, jadi isinya dan titik putihnya sama dengan gambar kedua.',
      ['Bentuk: berulang tiap tiga gambar.', 'Isi: bergantian putih dan hitam.', 'Titik hitam: 90° berlawanan arah jarum jam.', 'Titik putih: sama dengan gambar kedua.'],
      baris([...S1.slice(0, 4).flatMap((s, i) => [i === 3 ? cincin(gambar(s, 52)) : gambar(s, 52), panah(L1[i])]), gambar(S1[4], 52)])),
    serial(S2, [{ k: S2[1].k }, { k: maju(S2[4].k, 2) }, { k: S2[3].k }, { k: S2[2].k }],
      'Lingkaran selalu di kanan dan bergantian putih dan hitam, jadi gambar kelima putih. Tiga bentuk lain berpindah dari atas ke bawah, dari bawah ke kiri, dan dari kiri ke atas. Setelah tiga langkah semuanya kembali, sehingga letak pada gambar kelima sama dengan gambar kedua.',
      'Cari benda yang tidak berpindah dulu (lingkaran) dan amati warnanya. Untuk benda lain, ikuti segitiga hitam: atas, bawah, kiri, atas, bawah.',
      ['Lingkaran: tetap di kanan, warna bergantian.', 'Ikuti segitiga hitam sampai gambar kelima.', 'Coret opsi yang letaknya salah.', 'Pastikan lingkarannya putih.'], ['pindah + warna', 'pindah + warna', 'pindah + warna', 'pindah + warna']),
    matriks(M1, [warna(bentuk(M1[8]), balik(hitam(M1[8]))), M1[6], warna(tegak(bentuk(M1[8])), tegak(hitam(M1[8]))), warna(maju(bentuk(M1[7]), 3), hitam(M1[8]))],
      'Dari kiri ke kanan, gambar berputar 90° searah jarum jam dan warnanya dibalik. Dari kolom 2 ke kolom 3 pada baris terakhir, putar sekali lagi dan balik warnanya sekali lagi.',
      'Dua langkah berarti putaran 180° dan warna dibalik dua kali, jadi kembali seperti semula. Kolom 3 adalah kolom 1 yang diputar 180° dengan warna tiap bentuk tetap.',
      ['Ikuti satu bentuk di baris pertama.', 'Cek warnanya setelah setiap langkah.', 'Uji di baris kedua.', 'Putar kolom 1 baris ketiga sejauh 180°.']),
    matriks(M2, [{ p: 1, t: 0, o: 1 }, { p: 1, t: 4, o: 7 }, { p: 5, t: 0, o: 7 }, { p: 3, t: 0, o: 7 }],
      'Polanya dibaca dari atas ke bawah. Panah berputar 135° searah jarum jam, titik hitam maju 90° searah jarum jam, dan titik putih mundur 45°. Pada kolom ketiga baris kedua, panah menunjuk ke kiri, titik hitam di kiri, dan titik putih di atas. Berikutnya panah ke kanan atas, titik hitam di atas, dan titik putih di kiri atas.',
      'Kalau mendatar tidak cocok pada benda pertama, segera coba arah tegak. Pakai nomor arah 0 sampai 7 dari atas searah jarum jam: panah +3, titik hitam +2, titik putih −1.',
      ['Coba panah secara mendatar: putarannya tidak tetap.', 'Coba secara tegak: selalu 135°.', 'Cari langkah kedua titik di kolom pertama.', 'Terapkan ketiganya di kolom ketiga.']),
  ];

  const semua = [...verbal, ...numerik, ...figural].map((x) => Object.assign({ k: 0 }, x));
  // Latihan pendek (21 soal): 3 verbal, 13 numerik, 5 figural, seperti paket lain.
  const PENDEK = [1, 6, 10, 11, 13, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 27, 28, 29, 31, 32, 34];
  root.TIU_KHUSUS[10] = { semua, pendek: PENDEK };
})(window);
