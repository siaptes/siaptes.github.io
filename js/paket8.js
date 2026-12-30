// TIU Paket 8 (35 soal). Alat gambarnya dari js/paket6.js dan tabelnya dari js/paket7.js.
// Opsi pertama selalu kunci, kecuali soal dengan fixed: true. Semua kunci dihitung ulang di tes/paket8.js.
(function (root) {
  const { bx, rantai, LAMA, pasangan, bagi, kali, cukup, GARIS, putar, gambar, tanya, baris, kisi, cincin, pisah, panah, soalGambar, serial, deret5, analogi, beda, tabel } = root.ALAT_TIU;

  // ---------- Verbal ----------
  const verbal = [
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua aplikasi yang lolos uji keamanan mendapat izin tayang. Sebagian aplikasi buatan pelajar lolos uji keamanan. Simpulan yang pasti benar adalah ....',
      o: ['Sebagian aplikasi buatan pelajar mendapat izin tayang.', 'Semua aplikasi buatan pelajar mendapat izin tayang.', 'Sebagian aplikasi buatan pelajar tidak mendapat izin tayang.', 'Semua aplikasi yang mendapat izin tayang lolos uji keamanan.', 'Aplikasi yang tidak lolos uji keamanan tidak mendapat izin tayang.'],
      e: 'Sebagian aplikasi pelajar lolos uji, dan semua yang lolos uji mendapat izin. Jadi bagian itu pasti mendapat izin. Nasib aplikasi pelajar yang lain tidak disebut, sehingga "sebagian tidak mendapat izin" hanya mungkin, belum pasti.',
      t: '"Sebagian A adalah B" tidak otomatis berarti "sebagian A bukan B". Jangan memilih opsi tentang kelompok yang tidak disebut di premis.',
      v: [rantai('Ikuti bagian yang disebut', [bx('Sebagian aplikasi pelajar'), bx('Lolos uji'), bx('Mendapat izin', 'key')], ['adalah', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME', fixed: true, k: 0,
      q: 'Semua ruang bawah tanah di kantor itu lembap. Tidak ada ruang lembap yang dipakai menyimpan arsip.\nSimpulan:\n(1) Tidak ada ruang bawah tanah yang dipakai menyimpan arsip.\n(2) Semua ruang yang tidak dipakai menyimpan arsip berada di bawah tanah.',
      o: ['Hanya simpulan (1) yang tepat', 'Hanya simpulan (2) yang tepat', 'Simpulan (1) dan (2) sama-sama tepat', 'Simpulan (1) dan (2) sama-sama tidak tepat', 'Simpulan (2) tepat hanya jika simpulan (1) salah'],
      e: 'Bawah tanah → lembap → tidak menyimpan arsip, jadi simpulan (1) pasti benar. Simpulan (2) membalik arahnya. Ruang rapat yang kering pun bisa tidak dipakai menyimpan arsip.',
      t: 'Uji simpulan dengan satu contoh tandingan. Satu ruang kering tanpa arsip sudah cukup untuk menjatuhkan simpulan (2).',
      v: [rantai('Arah yang pasti', [bx('Bawah tanah'), bx('Lembap'), bx('Bukan tempat arsip', 'key')], ['pasti', 'pasti'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Setelah pemerintah kota menambah lampu jalan, jumlah kecelakaan malam menurun. Karena itu, semakin banyak lampu dipasang, semakin sedikit kecelakaan malam yang terjadi.\nPernyataan yang paling MEMPERLEMAH argumen itu adalah ....',
      o: ['Di ruas yang lampunya terlalu rapat, silau membuat kecelakaan malam kembali naik.', 'Sebagian warga lebih suka berjalan kaki di jalan yang memiliki pohon peneduh.', 'Lampu jalan yang baru memakai listrik lebih sedikit daripada lampu yang lama.', 'Jumlah kecelakaan pada siang hari hampir tidak berubah selama dua tahun terakhir.', 'Pengendara mengaku lebih mudah melihat lubang di jalan yang diterangi lampu.'],
      e: 'Simpulannya memakai pola "semakin banyak, semakin sedikit". Pola itu runtuh kalau ada titik ketika tambahan lampu justru menaikkan kecelakaan. Opsi tentang siang hari dan hemat listrik tidak menyentuh pola itu, sedangkan opsi tentang lubang malah memperkuat.',
      t: 'Untuk simpulan "semakin ..., semakin ...", cari opsi yang menunjukkan kelebihan justru berakibat sebaliknya.',
      st: ['Garis bawahi simpulannya, bukan alasannya.', 'Coret opsi yang membahas hal lain.', 'Coret opsi yang searah dengan simpulan.', 'Pilih opsi yang membalik akibatnya.'],
      v: [rantai('Pola yang dipatahkan', [bx('Lampu terlalu rapat', 'q'), bx('Silau'), bx('Kecelakaan naik', 'key')], ['menimbulkan', 'akibatnya'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF', fixed: true, k: 4,
      q: 'Argumen 1: Jalur khusus sepeda menurunkan jumlah kecelakaan pesepeda.\nArgumen 2: Pelatihan bersepeda menurunkan jumlah kecelakaan pesepeda.\nFakta: Setelah jalur khusus sepeda dibuka, jumlah pesepeda di kota itu naik dua kali lipat. Data kecelakaannya belum dikumpulkan.\nFakta tersebut ....',
      o: ['memperkuat argumen 1', 'memperkuat argumen 2', 'memperlemah argumen 1', 'memperlemah argumen 2', 'tidak memperkuat atau memperlemah kedua argumen'],
      e: 'Kedua argumen berbicara tentang jumlah kecelakaan. Fakta hanya menyebut jumlah pesepeda, dan data kecelakaannya belum ada. Topiknya mirip dengan argumen 1, tetapi hasil yang dibicarakan berbeda.',
      t: 'Cocokkan dua hal: penyebabnya dan hasilnya. Kalau hanya penyebabnya yang sama (jalur sepeda), fakta itu belum mendukung apa pun.',
      v: [{ k: 'check', cap: 'Cek dengan argumen 1', items: [{ ok: true, t: 'Penyebab: jalur khusus sepeda, sama' }, { ok: false, t: 'Hasil: jumlah pesepeda, bukan jumlah kecelakaan' }] }],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'VALID : SAHIH = ....',
      o: ['Kontan : tunai', 'Sketsa : lukisan', 'Kritik : pujian', 'Dokter : resep', 'Hipotesis : pembuktian'],
      e: 'Valid dan sahih bermakna sama, begitu juga kontan dan tunai. Sketsa adalah tahap awal lukisan, kritik lawan dari pujian, dokter menulis resep, dan hipotesis diikuti pembuktian.' + LAMA,
      t: 'Uji dengan kalimat "A artinya B". Hanya pasangan bersinonim yang lolos; pasangan yang sekadar sering muncul bersama gugur.',
      v: [rantai('Hubungan pasangan pertama', [bx('VALID'), bx('SAHIH')], ['sama arti']), rantai('Pasangan yang sama', [bx('Kontan', 'key'), bx('tunai', 'key')], ['sama arti'])],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'Dari kelapa diperoleh santan dan sabut.\nHubungan antarbenda dalam kalimat itu sama dengan ....',
      o: ['Padi digiling menjadi beras dan sekam.', 'Kolak dibuat dari pisang dan santan.', 'Gerobak mengangkut beras dan jagung.', 'Hujan deras menyebabkan banjir dan longsor.', 'Juru masak memerlukan pisau dan wajan.'],
      e: 'Satu bahan dipisah menjadi dua hasil: kelapa menjadi santan dan sabut, padi menjadi beras dan sekam. Kolak arahnya terbalik, yaitu dua bahan menjadi satu hasil. Hujan dengan banjir adalah sebab dan akibat.' + LAMA,
      t: 'Rumuskan dengan arah: "satu bahan → dua hasil". Opsi kolak memakai unsur yang mirip, tetapi arahnya "dua bahan → satu hasil".',
      v: [rantai('Pola', [bx('Satu bahan'), bx('Dua hasil', 'key')], ['dipisah menjadi'])],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Lima siswa berpidato bergiliran dengan topik seperti pada tabel.\n- Pembicara pertama dan keempat membawakan topik yang sama.\n- Umar tampil kedua.\n- Toni tampil tepat sebelum Vina.\n- Sinta tampil lebih dahulu daripada Rafa.\nUrutan yang memenuhi semua ketentuan adalah ....',
      fig: tabel([['Siswa', 'Topik'], ['Rafa', 'sejarah'], ['Sinta', 'sains'], ['Toni', 'sejarah'], ['Umar', 'seni'], ['Vina', 'sains']], 92),
      o: ['Sinta – Umar – Toni – Vina – Rafa', 'Rafa – Umar – Sinta – Toni – Vina', 'Vina – Umar – Rafa – Sinta – Toni', 'Sinta – Toni – Umar – Vina – Rafa', 'Toni – Umar – Vina – Rafa – Sinta'],
      e: 'Umar kedua mencoret opsi yang menaruh Toni di urutan kedua. Toni tepat sebelum Vina mencoret opsi yang diawali Vina dan Toni. Tersisa dua: yang diawali Rafa gagal karena Sinta harus lebih dahulu daripada Rafa.',
      t: 'Jangan menyusun dari nol. Ambil satu ketentuan, coret opsi yang melanggar, lalu lanjut ke ketentuan berikutnya. Mulai dari yang tidak perlu melihat tabel.',
      st: ['Pakai "Umar kedua".', 'Pakai "Toni tepat sebelum Vina".', 'Pakai "Sinta sebelum Rafa".', 'Cocokkan topik urutan 1 dan 4 lewat tabel.'],
      v: [{ k: 'slots', cap: 'Urutan yang lolos', items: [bx('Sinta', 'key', 'sains'), bx('Umar', '', 'seni'), bx('Toni', '', 'sejarah'), bx('Vina', 'key', 'sains'), bx('Rafa', '', 'sejarah')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Gita, Hadi, Ira, Joko, Kiki, dan Lala duduk mengelilingi meja bundar dengan jarak yang sama dan menghadap ke meja.\n- Gita berhadapan dengan Joko.\n- Hadi duduk tepat di sebelah kanan Gita.\n- Ira duduk tepat di antara Joko dan Lala.\nSiapa yang berhadapan dengan Kiki?',
      o: ['Lala', 'Ira', 'Hadi', 'Joko', 'Gita'],
      e: 'Beri nomor kursi 1 sampai 6 ke arah kanan. Gita di kursi 1, Hadi di kursi 2, Joko di kursi 4. Ira bersebelahan dengan Joko dan Lala. Di kursi 3 Ira akan diapit Joko dan Hadi, jadi Ira di kursi 5 dan Lala di kursi 6. Kiki mengisi kursi 3, dan seberangnya kursi 6, yaitu Lala.',
      t: '"Tepat di antara" berarti butuh tiga kursi berurutan. Cari tempat yang masih punya tiga kursi berurutan termasuk Joko: hanya kursi 4, 5, 6.',
      st: ['Taruh Gita di kursi 1, Joko di kursi 4.', 'Hadi di kursi 2.', 'Pasang rangkaian Joko, Ira, Lala.', 'Kiki mengisi sisa kursi, lalu cari seberangnya.'],
      v: [{ k: 'slots', cap: 'Kursi 1 sampai 6 ke arah kanan (kursi 6 bertemu kursi 1)', items: [bx('Gita', '', '1'), bx('Hadi', '', '2'), bx('Kiki', 'q', '3'), bx('Joko', '', '4'), bx('Ira', '', '5'), bx('Lala', 'key', '6')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Lima pelari mencapai garis finis pada waktu yang berbeda.\n- Nadia lebih dahulu daripada Oki.\n- Putri lebih dahulu daripada Nadia.\n- Putri lebih dahulu daripada Rio.\n- Rio lebih dahulu daripada Siska.\nPernyataan yang pasti benar adalah ....',
      o: ['Putri finis lebih dahulu daripada Siska.', 'Nadia finis lebih dahulu daripada Rio.', 'Oki finis paling akhir di antara mereka.', 'Siska finis lebih dahulu daripada Oki.', 'Rio finis tepat sesudah Putri.'],
      e: 'Ada dua rantai: Putri → Nadia → Oki dan Putri → Rio → Siska. Putri ada di pangkal keduanya, jadi pasti mendahului Siska. Antara anggota rantai yang berbeda (Nadia dan Rio, Oki dan Siska) tidak ada keterangan.',
      t: 'Gambar rantainya. Dua nama hanya bisa dibandingkan kalau berada di rantai yang sama.',
      v: [rantai('Rantai pertama', [bx('Putri', 'key'), bx('Nadia'), bx('Oki')], ['lalu', 'lalu']), rantai('Rantai kedua', [bx('Putri', 'key'), bx('Rio'), bx('Siska', 'key')], ['lalu', 'lalu'])],
    },
  ];

  // ---------- Numerik ----------
  const numerik = [
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Hasil dari (3 + 2/5) + (4 + 9/15) − 24 × 1/8 adalah ....',
      o: ['5', '−2', '8', '4', '6'],
      e: '9/15 disederhanakan menjadi 3/5. Bilangan bulatnya 3 + 4 = 7 dan pecahannya 2/5 + 3/5 = 1, jadi 8. Perkalian dikerjakan lebih dulu: 24 × 1/8 = 3. Hasilnya 8 − 3 = 5.',
      t: 'Sederhanakan pecahan sebelum menjumlahkan. Di soal seperti ini pecahannya sering sengaja berjumlah 1. Jawaban −2 muncul kalau pengurangan dikerjakan sebelum perkalian.',
      v: [rantai('Tiga langkah', [bx('7 + 1'), bx(8), bx(5, 'key')], ['=', '− 3'])],
    },
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Perkiraan terdekat dari hasil 24,8% × 1.607 + 19,7 × 5,1 adalah ....',
      o: ['500', '400', '450', '550', '600'],
      e: 'Bulatkan: 25% × 1.600 = 400 dan 20 × 5 = 100. Jumlahnya 500. Hasil sebenarnya sekitar 499.',
      t: 'Bulatkan ke angka yang gampang: 25% berarti dibagi 4. Jarak antaropsi 50, jadi pembulatan sekecil ini aman.',
      v: [rantai('Bulatkan tiap bagian', [bx('1.600 ÷ 4'), bx(400), bx(500, 'key')], ['=', '+ 20 × 5'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Tabel berikut memuat beberapa suku dari sebuah deret. Nilai suku ke-46 adalah ....',
      fig: tabel([['Suku ke-', 'Nilai'], [3, 13], [7, 33], [12, 58], [20, 98], [46, '?']], 84),
      o: ['228', '230', '232', '223', '218'],
      e: 'Dari suku ke-3 ke ke-7 naik 20 dalam 4 langkah, jadi 5 tiap langkah. Rumusnya 5 × nomor suku − 2: 5 × 3 − 2 = 13 dan 5 × 7 − 2 = 33. Suku ke-46: 230 − 2 = 228.',
      t: 'Nomor sukunya melompat, jadi bagi selisih nilai dengan selisih nomor: 20 ÷ 4 = 5. Setelah itu cari sisanya: 13 − 15 = −2.',
      v: [rantai('Suku ke-46', [bx(46), bx(230), bx(228, 'key')], ['× 5', '− 2'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Setiap angka pada kolom B diperoleh dari kolom A dengan aturan yang sama. Angka yang menggantikan tanda tanya adalah ....',
      fig: tabel([['A', 'B'], [5, 15], [7, 35], [9, 63], [14, '?']]),
      o: ['168', '182', '196', '140', '154'],
      e: 'B = A × (A − 2). Buktinya 5 × 3 = 15, 7 × 5 = 35, 9 × 7 = 63. Jadi 14 × 12 = 168.',
      t: 'Bagi B dengan A: 15 ÷ 5 = 3, 35 ÷ 7 = 5, 63 ÷ 9 = 7. Hasil baginya selalu A dikurangi 2.',
      v: [rantai('Kalikan dengan dua angka di bawahnya', [bx(14), bx('14 × 12'), bx(168, 'key')], ['A − 2 = 12', '='])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Pada tiap baris, angka ketiga diperoleh dari dua angka sebelumnya dengan aturan yang sama. Angka yang menggantikan tanda tanya adalah ....',
      fig: tabel([[7, 4, 33], [9, 5, 56], [12, '?', 80]]),
      o: ['8', '6', '9', '7', '10'],
      e: 'Angka ketiga = kuadrat angka pertama − kuadrat angka kedua. Baris pertama 49 − 16 = 33, baris kedua 81 − 25 = 56. Baris ketiga 144 − ? = 80, jadi yang dikurangkan 64, yaitu 8 kuadrat.',
      t: 'Yang ditanya angka tengah, jadi aturannya dikerjakan mundur. Kalau hasilnya lebih kecil dari kuadrat angka pertama, cek selisihnya: 49 − 33 = 16 dan 81 − 56 = 25, keduanya bilangan kuadrat.',
      st: ['Cari aturan dari dua baris yang lengkap.', 'Kuadratkan angka pertama, lalu lihat kelebihannya.', 'Terapkan mundur di baris ketiga.', 'Periksa kembali: 144 − 64 = 80.'],
      v: [rantai('Baris ketiga dibaca mundur', [bx('144 − 80'), bx(64), bx(8, 'key')], ['=', 'akarnya'])],
    },
    pasangan('Petugas membagi botol ke dalam kardus secara merata. Pasangan pembagian yang menghasilkan isi kardus sama banyak adalah ....',
      [bagi(1368, 38, 1728, 48), bagi(1190, 34, 1512, 42), bagi(1564, 46, 1480, 40), bagi(1350, 27, 1428, 28), bagi(1554, 37, 1763, 41)],
      'Hitung sisi kiri saja: 1.368 ÷ 38 = 36. Lalu balik sisi kanan menjadi perkalian: 48 × 36 = 1.728, cocok.',
      ['Bagi sisi kiri, catat hasilnya.', 'Kalikan hasil itu dengan pembagi di kanan.', 'Kalau cocok, berhenti. Kalau tidak, pindah opsi.']),
    pasangan('Panitia menata kursi: banyak baris dikali kursi tiap baris. Pasangan yang jumlah kursinya sama adalah ....',
      [kali(24, 55, 33, 40), kali(26, 45, 39, 35), kali(32, 35, 28, 45), kali(42, 25, 35, 32), kali(18, 65, 27, 45)],
      'Pecah menjadi faktor: 24 × 55 = 8 × 3 × 5 × 11 dan 33 × 40 = 3 × 11 × 8 × 5. Faktornya sama, jadi hasilnya sama tanpa perlu dikalikan.',
      ['Pecah tiap angka menjadi faktor kecil.', 'Coret faktor yang sama di kedua sisi.', 'Kalau habis semua, itulah pasangannya.']),
    pasangan('Pasangan operasi yang menghasilkan nilai yang sama adalah ....',
      [['1.512 ÷ 21', 72, '12 × 6', 72], ['1.225 ÷ 25', 49, '16 × 3', 48], ['1.104 ÷ 23', 48, '7 × 7', 49], ['1.404 ÷ 26', 54, '9 × 7', 63], ['1.088 ÷ 17', 64, '6 × 11', 66]],
      'Hitung sisi perkalian dulu karena angkanya kecil, lalu kalikan dengan pembaginya: 72 × 21 = 1.512. Hasil 48 dan 49 sengaja dibuat berdekatan, jadi jangan dibulatkan.',
      ['Hitung sisi perkalian.', 'Kalikan dengan pembagi di sisi pembagian.', 'Cocokkan dengan angka yang dibagi.']),
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Keran A mengisi penuh sebuah bak kosong dalam 6 jam, keran B dalam 10 jam. Saluran buang mengosongkan bak penuh dalam 15 jam. Bak mula-mula kosong. Kedua keran dibuka, tetapi saluran buang lupa ditutup dan baru ditutup setelah 2 jam. Berapa lama bak terisi penuh sejak keran dibuka?',
      o: ['4 jam 15 menit', '2 jam 15 menit', '3 jam 45 menit', '5 jam', '4 jam 30 menit'],
      e: 'Misalkan bak 30 bagian. Tiap jam A mengisi 5, B mengisi 3, dan saluran buang mengurangi 2. Dua jam pertama: 2 × (5 + 3 − 2) = 12 bagian. Sisa 18 bagian diisi 8 bagian per jam, yaitu 2,25 jam. Totalnya 2 + 2,25 = 4,25 jam = 4 jam 15 menit.',
      t: 'Pakai kelipatan bersama (30) supaya tidak menghitung pecahan. Setelah itu pisahkan dua babak: saat saluran terbuka dan sesudah ditutup. 0,25 jam = 15 menit, bukan 25 menit.',
      st: ['Tentukan isi bak: kelipatan 6, 10, dan 15.', 'Hitung isi setelah 2 jam pertama.', 'Bagi sisanya dengan laju dua keran.', 'Jumlahkan kedua babak.'],
      v: [rantai('Bak = 30 bagian', [bx('12 bagian', '', '2 jam pertama'), bx('18 bagian', '', 'sisa'), bx('2,25 jam', '', '18 ÷ 8'), bx('4,25 jam', 'key', 'total')], ['', '÷ 8', '+ 2 jam'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Baterai mobil listrik turun dari 80% menjadi 35% setelah menempuh 270 km. Dengan pemakaian yang sama, berapa jarak yang dapat ditempuh dari 80% sampai baterai tersisa 10%?',
      o: ['420 km', '480 km', '150 km', '540 km', '360 km'],
      e: 'Turun 80% ke 35% adalah 45%, setara 270 km. Jadi 10% = 60 km. Dari 80% ke 10% turun 70%, yaitu 7 × 60 = 420 km.',
      t: 'Cari jarak untuk 10% dulu. Jebakannya: 480 km kalau baterai dihabiskan sampai 0%, dan 150 km kalau dihitung dari 35%.',
      v: [rantai('Lewat nilai 10%', [bx('270 km', '', '45%'), bx('60 km', '', '10%'), bx('420 km', 'key', '70%')], ['÷ 4,5', '× 7'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Peternak membutuhkan paling sedikit 240 kg pakan, dan kelebihannya tidak boleh lebih dari 15 kg. Pilihan yang memenuhi syarat dengan biaya paling rendah adalah ....',
      fig: tabel([['Kemasan', 'Berat', 'Harga'], ['P', '25 kg', 'Rp175.000'], ['Q', '40 kg', 'Rp264.000'], ['S', '60 kg', 'Rp390.000'], ['T', '75 kg', 'Rp480.000']], 92),
      o: ['4 kemasan S', '2 kemasan T dan 2 kemasan Q', '6 kemasan Q', '3 kemasan T dan 1 kemasan P', '3 kemasan T dan 1 kemasan Q'],
      e: '4 S: 240 kg, Rp1.560.000 (memenuhi). 2 T + 2 Q: 230 kg, kurang, walaupun hanya Rp1.488.000. 6 Q: 240 kg, Rp1.584.000. 3 T + 1 P: 250 kg, Rp1.615.000. 3 T + 1 Q: 265 kg, kelebihannya 25 kg. Yang termurah di antara yang memenuhi adalah 4 S.',
      t: 'Hitung beratnya dulu, coret yang di luar 240 sampai 255 kg, baru hitung harga. Dua opsi langsung gugur.',
      st: ['Hitung berat tiap opsi.', 'Coret yang di luar 240–255 kg.', 'Hitung harga yang tersisa.', 'Pilih yang paling murah.'],
      v: [{ k: 'check', cap: 'Berat 240 sampai 255 kg?', items: [{ ok: true, t: '4 S: 240 kg, Rp1.560.000' }, { ok: false, t: '2 T + 2 Q: 230 kg' }, { ok: true, t: '6 Q: 240 kg, Rp1.584.000' }, { ok: true, t: '3 T + 1 P: 250 kg, Rp1.615.000' }, { ok: false, t: '3 T + 1 Q: 265 kg' }] }],
    },
    Object.assign(cukup('Dua truk mengangkut pasir seperti pada tabel. Setiap truk selalu bermuatan penuh. Berapa kali Truk A mengangkut?\n(1) Truk A mulai bekerja satu jam lebih awal daripada Truk B.\n(2) Jumlah pasir yang diangkut kedua truk sama.', 1,
      'Pernyataan (1) berbicara tentang jam mulai, bukan jumlah pasir. Pernyataan (2): Truk B mengangkut 8 × 9 = 72 ton, jadi Truk A 72 ÷ 6 = 12 kali (cukup).',
      'Tulis yang kurang: total pasir Truk A. Cari pernyataan yang memberi total itu. Pernyataan tentang jam terdengar berguna, tetapi tabelnya tidak memuat waktu.',
      [[false, 'jam mulai tidak memberi jumlah angkutan'], [true, '8 × 9 ÷ 6 = 12 kali']]), { fig: tabel([['Truk', 'Muatan', 'Banyak angkutan'], ['A', '6 ton', '?'], ['B', '8 ton', '9 kali']], 124) }),
    cukup('Berapakah nilai x² − y²?\n(1) x + y = 12\n(2) x − y = 4', 2,
      'x² − y² = (x + y)(x − y). Pernyataan (1) memberi satu faktor, pernyataan (2) memberi faktor yang lain. Digabung: 12 × 4 = 48.',
      'Ubah bentuk yang ditanya sebelum menilai pernyataan. Di sini tidak perlu mencari x dan y.',
      [[false, 'faktor x − y belum diketahui'], [false, 'faktor x + y belum diketahui'], [true, '12 × 4 = 48']]),
    cukup('Sebuah kantor memindai formulir dengan beberapa mesin yang kecepatannya sama. Jika ditambah 3 mesin, apakah semua formulir selesai dipindai dalam waktu kurang dari 6 jam?\n(1) Saat ini ada 9 mesin, dan semua formulir selesai dipindai dalam 8 jam.\n(2) Ada 3.600 formulir yang harus dipindai.', 0,
      'Pernyataan (1): pekerjaannya 9 × 8 = 72 jam mesin. Dengan 12 mesin, selesai dalam tepat 6 jam, jadi jawabannya "tidak kurang dari 6 jam". Jawaban "tidak" yang pasti tetap berarti cukup. Pernyataan (2) tidak menyebut jumlah atau kecepatan mesin.',
      'Pada soal "apakah", jawaban "tidak" yang pasti sama nilainya dengan "ya". Yang dicari kepastian, bukan jawaban yang menyenangkan.',
      [[true, '72 ÷ 12 = 6 jam, pasti tidak kurang dari 6'], [false, 'jumlah dan kecepatan mesin tidak diketahui']]),
    cukup('Lima peserta mengikuti tes. Apakah rata-rata nilai mereka lebih dari 80?\n(1) Jumlah nilai kelima peserta 410.\n(2) Nilai terendah di antara mereka 81.', 3,
      'Pernyataan (1): 410 ÷ 5 = 82, jadi "ya". Pernyataan (2): kalau nilai terendahnya 81, semua nilai paling sedikit 81, sehingga rata-ratanya juga paling sedikit 81. Jawabannya pasti "ya".',
      'Nilai rata-rata selalu berada di antara nilai terendah dan tertinggi. Kalau terendahnya sudah lebih dari 80, rata-ratanya tidak perlu dihitung.',
      [[true, '410 ÷ 5 = 82'], [true, 'rata-rata paling sedikit 81']]),
    cukup('Berapa jumlah buku di rak A?\n(1) Perbandingan jumlah buku di rak A dan rak B adalah 3 : 5.\n(2) Jumlah buku di rak B dua pertiga lebih banyak daripada jumlah buku di rak A.', 4,
      'Pernyataan (2) berarti B = A + 2/3 A = 5/3 A, yaitu perbandingan 3 : 5. Isinya sama dengan pernyataan (1). Digabung pun hanya ada perbandingan, sehingga A bisa 3, 30, atau 300.',
      'Cek apakah kedua pernyataan sebenarnya kalimat yang sama. Kalau sama, digabung tidak menambah apa-apa. Perbandingan saja tidak pernah memberi jumlah.',
      [[false, 'hanya perbandingan'], [false, 'hanya perbandingan, 3 : 5 juga'], [false, 'informasinya sama, tidak ada jumlah']]),
    cukup('Berapa jumlah anggaran konsumsi dan anggaran cetak?\n(1) Anggaran konsumsi Rp1.500.000 lebih besar daripada anggaran cetak.\n(2) Anggaran cetak 40% lebih kecil daripada anggaran konsumsi.', 2,
      'Pernyataan (1) hanya memberi selisih. Pernyataan (2) hanya memberi perbandingan. Digabung: 40% anggaran konsumsi = Rp1.500.000, jadi konsumsi Rp3.750.000, cetak Rp2.250.000, dan jumlahnya Rp6.000.000.',
      'Dua hal yang belum diketahui butuh dua keterangan yang berbeda. Selisih + perbandingan = cukup. Selisih saja atau perbandingan saja = belum.',
      [[false, 'hanya selisih'], [false, 'hanya perbandingan'], [true, '40% = Rp1.500.000, jumlahnya Rp6.000.000']]),
  ];

  // ---------- Figural ----------
  const PUTAR90 = [2, 5, 8, 1, 4, 7, 0, 3, 6]; // petak i pindah ke PUTAR90[i], searah jarum jam
  const urutkan = (a) => a.slice().sort((x, y) => x - y);
  const cw = (c, n = 1) => { let h = c; for (let i = 0; i < n; i++) h = h.map((x) => PUTAR90[x]); return urutkan(h); };
  const cerminAB = (c) => urutkan(c.map((x) => (2 - Math.floor(x / 3)) * 3 + (x % 3))); // atas-bawah
  const balik = (c) => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((x) => !c.includes(x));
  const matriks = (sel, salah, e, t, st) => soalGambar('FIGURAL - MATRIKS', 'Perhatikan matriks gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
    kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), tanya(54)]), [sel[8], ...salah], e, t, st, kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), cincin(gambar(sel[8], 54))]));

  const pindah = (s) => ({ m: { silang: (s.m.silang + 3) % 9, lingkaran: s.m.lingkaran + 1, segitiga: s.m.segitiga - 3 }, r: putar(s.r, 2) });
  const G3 = { m: { silang: 3, lingkaran: 1, segitiga: 7 }, r: 4 };
  const ubahG = (m, r) => ({ m: Object.assign({}, pindah(G3).m, m), r: r == null ? pindah(G3).r : r });
  const P1 = [0, 1, 4, 8], P3 = [0, 1, 4, 5];
  const L = [0, 3, 6, 7], T = [0, 1, 2, 4], Z = [1, 2, 4, 7, 8, 5];
  const garis = (...l) => ({ l: Object.keys(GARIS).filter((x) => l.includes(x)) });

  const figural = [
    serial(deret5((i) => ({ m: { silang: [7, 4, 1, 7, 4][i], segitiga: i * 2 }, r: putar(0, i * 2) })),
      [{ r: 2 }, { m: { silang: 1, segitiga: 8 } }, { m: { silang: 4, segitiga: 6 } }, { m: { silang: 7, segitiga: 8 }, r: 4 }],
      'Ada tiga aturan. Silang naik satu baris, dan dari baris teratas kembali ke baris terbawah: bawah, tengah, atas, bawah, lalu tengah. Segitiga maju dua petak kalau petaknya dihitung dari kiri atas ke kanan bawah: 1, 3, 5, 7, lalu 9. Segitiga juga berputar 90° searah jarum jam, sehingga setelah empat putaran kembali menghadap ke atas.',
      'Beri nomor petak 1 sampai 9, lalu tulis nomornya untuk satu benda dulu. Silang: 8, 5, 2, 8, jadi berikutnya 5. Dua opsi langsung gugur.',
      ['Bagi kotak menjadi 9 petak bernomor.', 'Ikuti silang saja, lalu coret opsi yang salah.', 'Ikuti petak segitiga.', 'Terakhir, cek arah segitiga.'], ['3 aturan', '3 aturan', '3 aturan', '3 aturan']),
    serial(deret5((i) => ({ p: [0, 3, 2, 5, 4][i], t: putar(1, i * -2) })), [{ p: 7 }, { p: 6 }, { t: 7 }, { p: 7, t: 3 }],
      'Panah bergantian: maju 135°, lalu mundur 45°. Urutannya atas, kanan bawah, kanan, kiri bawah, lalu mundur 45° menjadi bawah. Titik mundur 90° setiap langkah: kanan atas, kiri atas, kiri bawah, kanan bawah, lalu kembali ke kanan atas.',
      'Kalau putarannya tidak tetap, tulis langkahnya: +3, −1, +3. Berikutnya −1. Jangan memaksa satu besaran putaran untuk semua langkah.',
      ['Tulis arah panah dengan nomor 0 sampai 7.', 'Catat selisihnya: +3, −1, +3.', 'Lanjutkan dengan −1.', 'Cek titik: selalu mundur 90°.'], ['+135°', '−45°', '+135°', '−45°']),
    analogi({ m: { silang: 1, lingkaran: 6, segitiga: 8 }, r: 0 }, pindah, G3,
      [ubahG({}, 4), ubahG({}, 2), ubahG({ silang: 0 }), ubahG({ lingkaran: 0 })],
      'Tiap benda punya aturan sendiri. Silang turun satu petak. Lingkaran bergeser satu petak ke kanan. Segitiga naik satu petak sambil berputar 90° searah jarum jam. Pada gambar ketiga, segitiga menghadap ke bawah, jadi hasilnya menghadap ke kiri.',
      'Kerjakan satu benda, coret opsi, lalu benda berikutnya. Arah segitiga diperiksa terakhir: dari bawah, 90° searah jarum jam menjadi kiri.',
      ['Bandingkan letak silang di gambar 1 dan 2, terapkan ke gambar 3.', 'Ulangi untuk lingkaran.', 'Pindahkan segitiga, lalu putar arahnya.'], 'tiga benda, tiga aturan'),
    analogi({ c: P1 }, (s) => ({ c: balik(cerminAB(s.c)) }), { c: P3 },
      [{ c: cerminAB(P3) }, { c: balik(P3) }, { c: balik(cw(P3, 2)) }, { c: balik(cw(P3)) }],
      'Ada dua perubahan: gambar dicerminkan atas-bawah, lalu petak hitam dan putih ditukar. Pada gambar ketiga, petak hitam dicerminkan ke baris bawah, lalu warnanya dibalik.',
      'Hitung petaknya dulu: 4 hitam menjadi 5 hitam. Itu tanda warnanya ditukar, karena 9 − 4 = 5. Setelah itu baru cari cermin atau putarannya.',
      ['Hitung petak hitam di gambar 1 dan 2.', 'Coret opsi yang petak hitamnya bukan 5.', 'Cari petak putih di gambar 2, lalu bandingkan dengan petak hitam di gambar 1.', 'Terapkan cermin yang sama pada gambar 3.'], 'cermin + tukar warna'),
    beda([{ h: ['CF', 'BD'] }, { h: ['AD', 'BE'] }, { h: ['BE', 'CF'] }, { h: ['AC', 'BD'] }, { h: ['AE', 'BF'] }],
      'Pada empat gambar, kedua garis di dalam segi enam sama panjang: dua garis panjang lewat tengah, atau dua garis pendek yang melompati satu sudut. Pada satu gambar, garis CF panjang sedangkan BD pendek.',
      'Semua garisnya berpotongan, jadi itu bukan pembeda. Bandingkan sifat lain: panjangnya, arahnya, atau titik ujungnya.',
      ['Catat kedua garis di tiap gambar.', 'Hitung berapa sudut yang dilompati tiap garis.', 'Pilih gambar yang kedua hitungannya berbeda.']),
    beda([{ c: [0, 1, 4, 7, 8] }, { c: [0, 1, 3, 6, 7] }, { c: [0, 3, 4, 5, 6] }, { c: [1, 2, 4, 7, 8] }, { c: [0, 2, 4, 6, 8] }],
      'Lipat tiap gambar pada garis mendatar di tengah. Pada empat gambar, baris atas dan baris bawah berimpit, jadi bagian bawah adalah cermin dari bagian atas. Pada satu gambar, bagian bawahnya hasil putaran 180°: atas mengisi kiri dan tengah, bawah mengisi tengah dan kanan.',
      'Cukup bandingkan baris atas dengan baris bawah. Kalau petak hitamnya di kolom yang sama, itu cermin. Jumlah petaknya sama semua (5), jadi menghitung tidak membantu.',
      ['Hitung petak: semuanya 5.', 'Bandingkan baris atas dan bawah di tiap gambar.', 'Pilih gambar yang kolomnya tidak sama.']),
    matriks([[L, T, Z], [T, Z, L], [Z, L, T]].flatMap((b, i) => b.map((x) => ({ c: cw(x, i) }))),
      [{ c: T }, { c: cw(T) }, { c: cw(L, 2) }, { c: cw(Z, 2) }],
      'Ada dua aturan. Tiap baris memuat tiga pola yang sama dengan urutan berbeda, dan pola yang belum ada di baris ketiga adalah pola berbentuk T. Setiap turun satu baris, semua pola berputar 90° searah jarum jam. Di baris ketiga putarannya 180°, jadi T-nya terbalik.',
      'Pertama tentukan bentuk yang belum muncul di baris itu, dan dua opsi gugur. Setelah itu lihat putarannya: bandingkan bentuk lain di baris yang sama dengan baris pertama.',
      ['Kenali tiga pola di baris pertama.', 'Cari pola yang belum ada di baris ketiga.', 'Ikuti satu pola dari baris 1 sampai 3 untuk menemukan putarannya.', 'Terapkan putaran itu.']),
    matriks([garis('atas', 'kiri', 'miring turun'), garis('kiri', 'bawah'), garis('atas', 'bawah', 'miring turun'), garis('kanan', 'miring naik'), garis('atas', 'kanan'), garis('atas', 'miring naik'), garis('kiri', 'bawah', 'miring naik'), garis('bawah', 'kanan'), garis('kiri', 'kanan', 'miring naik')],
      [garis('kiri', 'bawah', 'kanan', 'miring naik'), garis('bawah'), garis('kiri', 'kanan'), garis('kiri', 'kanan', 'miring turun')],
      'Gambar ketiga adalah gabungan dua gambar sebelumnya, tetapi garis yang muncul di keduanya hilang. Baris pertama: garis kiri ada di keduanya, jadi hilang. Baris ketiga: garis bawah ada di keduanya, jadi yang tersisa kiri, kanan, dan miring naik.',
      'Cari garis yang sama di kolom 1 dan 2, lalu lihat kolom 3: masih ada atau hilang? Di sini hilang. Opsi yang masih memuat garis bawah langsung gugur.',
      ['Tandai garis yang sama di kolom 1 dan 2.', 'Lihat nasib garis itu di kolom 3.', 'Uji di baris kedua.', 'Terapkan di baris ketiga.']),
    matriks([[0, 8], [1, 3, 7], [0, 2, 4, 6, 8], [4], [0, 2, 3, 5, 7], [0, 1, 2, 3, 5, 7], [2, 4, 6], [1, 3, 5, 7], [0, 1, 2, 4, 6, 7, 8]].map((c) => ({ c })),
      [{ c: [1, 3, 5, 7, 8, 0] }, { c: [0, 2, 4, 6, 8] }, { c: [0, 2, 6, 8] }, { c: [0, 1, 2, 3, 5, 6, 7, 8] }].map((s) => ({ c: urutkan(s.c) })),
      'Jumlah petak hitam kolom 1 ditambah kolom 2 sama dengan kolom 3. Baris pertama 2 + 3 = 5, baris kedua 1 + 5 = 6, jadi baris ketiga 3 + 4 = 7 petak hitam. Letak petaknya tidak mengikuti aturan apa pun.',
      'Coba tumpuk gambarnya dulu. Kalau letak petaknya tidak cocok, hitung jumlahnya. Opsi lain berisi 6, 5, 4, dan 8 petak.',
      ['Hitung petak hitam di baris pertama dan kedua.', 'Cari hubungan ketiga angkanya.', 'Hitung jumlah yang dibutuhkan baris ketiga.']),
  ];

  const semua = [...verbal, ...numerik, ...figural].map((x) => Object.assign({ k: 0 }, x));
  // Latihan pendek (21 soal): 3 verbal, 13 numerik, 5 figural, seperti paket lain.
  const PENDEK = [0, 2, 6, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 22, 24, 26, 28, 30, 32, 33];
  root.TIU_KHUSUS[8] = { semua, pendek: PENDEK };
})(window);
