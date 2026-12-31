// TIU Paket 9 (35 soal). Alat gambarnya dari js/paket6.js dan tabelnya dari js/paket7.js.
// Opsi pertama selalu kunci, kecuali soal dengan fixed: true. Semua kunci dihitung ulang di tes/paket9.js.
(function (root) {
  const { bx, rantai, LAMA, pasangan, bagi, kali, cukup, putar, gambar, tanya, baris, kisi, cincin, panah, soalGambar, serial, deret5, analogi, beda, tabel } = root.ALAT_TIU;

  // ---------- Verbal ----------
  const verbal = [
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Tidak semua peserta kursus hadir di sesi praktik. Setiap peserta kursus yang tidak hadir di sesi praktik harus mengulang modul. Simpulan yang pasti benar adalah ....',
      o: ['Sebagian peserta kursus harus mengulang modul.', 'Semua peserta kursus harus mengulang modul.', 'Tidak ada peserta kursus yang harus mengulang modul.', 'Peserta yang hadir di sesi praktik tidak perlu mengulang modul.', 'Sebagian besar peserta kursus tidak hadir di sesi praktik.'],
      e: '"Tidak semua hadir" berarti ada peserta yang tidak hadir. Peserta itu harus mengulang modul. Nasib peserta yang hadir tidak disebut: bisa saja mereka mengulang karena alasan lain. Kata "sebagian besar" juga tidak didukung premis.',
      t: 'Ganti "tidak semua A adalah B" dengan "sebagian A bukan B", lalu sambungkan ke premis kedua.',
      v: [rantai('Ubah dulu premis pertama', [bx('Sebagian peserta'), bx('Tidak hadir'), bx('Mengulang modul', 'key')], ['pasti', 'harus'])],
    },
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua relawan yang memakai rompi merah boleh masuk gudang. Tidak ada orang yang boleh masuk gudang dengan membawa tas. Simpulan yang pasti benar adalah ....',
      o: ['Relawan berompi merah tidak boleh membawa tas ke dalam gudang.', 'Relawan tanpa rompi merah tidak boleh masuk ke dalam gudang.', 'Semua orang yang tidak membawa tas boleh masuk ke dalam gudang.', 'Sebagian relawan berompi merah boleh membawa tas ke dalam gudang.', 'Semua orang yang boleh masuk gudang adalah relawan berompi merah.'],
      e: 'Larangan membawa tas berlaku untuk siapa pun yang masuk gudang, termasuk relawan berompi merah. Premis tidak menyebut relawan tanpa rompi, dan tidak menjanjikan bahwa orang tanpa tas boleh masuk.',
      t: 'Larangan "tidak ada" berlaku untuk semua anggota. Cari kelompok yang pasti termasuk di dalamnya, lalu coret opsi yang membalik arah premis.',
      v: [rantai('Aturan umum mengenai kelompok khusus', [bx('Rompi merah'), bx('Boleh masuk gudang'), bx('Tanpa tas', 'key')], ['pasti', 'syaratnya'])],
    },
    {
      bab: 'VERBAL - SILOGISME', fixed: true, k: 2,
      q: 'Semua kapal yang berlayar malam menyalakan lampu. Sebagian kapal nelayan tidak menyalakan lampu.\nSimpulan:\n(1) Sebagian kapal nelayan tidak berlayar malam.\n(2) Semua kapal yang tidak menyalakan lampu tidak berlayar malam.',
      o: ['Hanya simpulan (1) yang tepat', 'Hanya simpulan (2) yang tepat', 'Simpulan (1) dan (2) sama-sama tepat', 'Simpulan (1) dan (2) sama-sama tidak tepat', 'Simpulan (1) tepat hanya jika simpulan (2) salah'],
      e: 'Berlayar malam → menyalakan lampu. Dibaca mundur: tidak menyalakan lampu → tidak berlayar malam, jadi simpulan (2) benar. Sebagian kapal nelayan tidak menyalakan lampu, sehingga bagian itu tidak berlayar malam, jadi simpulan (1) juga benar.',
      t: 'Periksa simpulan (2) lebih dulu karena itu hanya premis pertama yang dibaca mundur. Setelah itu pakai untuk memeriksa simpulan (1).',
      v: [rantai('Premis pertama dibaca mundur', [bx('Sebagian kapal nelayan'), bx('Tanpa lampu', 'q'), bx('Tidak berlayar malam', 'key')], ['adalah', 'pasti'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Setelah perpustakaan memperpanjang jam buka sampai pukul 21.00, jumlah peminjaman buku naik 30%. Karena itu, jam buka yang lebih panjang membuat peminjaman bertambah.\nPernyataan yang paling MEMPERKUAT argumen itu adalah ....',
      o: ['Hampir semua tambahan peminjaman terjadi pada jam buka yang baru.', 'Pada bulan yang sama perpustakaan mendatangkan 500 novel baru.', 'Sebagian pengunjung datang pada malam hari untuk memakai internet.', 'Biaya listrik perpustakaan naik sejak jam bukanya diperpanjang.', 'Banyak warga menyatakan senang membaca buku pada akhir pekan.'],
      e: 'Argumennya menghubungkan jam baru dengan tambahan peminjaman. Kalau tambahan itu terjadi tepat pada jam yang baru, hubungannya makin kuat. Novel baru justru memberi penyebab lain, jadi memperlemah. Internet, listrik, dan akhir pekan tidak menyentuh hubungan itu.',
      t: 'Untuk memperkuat hubungan sebab dan akibat, cari bukti yang mempertemukan keduanya. Untuk memperlemah, cari penyebab lain.',
      st: ['Tulis sebab dan akibatnya.', 'Coret opsi yang tidak menyebut keduanya.', 'Coret opsi yang memberi penyebab lain.', 'Pilih bukti yang mempertemukan sebab dan akibat.'],
      v: [rantai('Hubungan yang harus didukung', [bx('Jam buka baru'), bx('Peminjaman terjadi di jam itu', 'key'), bx('Jumlahnya naik')], ['di sinilah', 'sehingga'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF', fixed: true, k: 3,
      q: 'Argumen 1: Pupuk organik meningkatkan hasil panen cabai.\nArgumen 2: Penyiraman dua kali sehari meningkatkan hasil panen cabai.\nFakta: Seorang petani mengubah penyiraman dari satu kali menjadi dua kali sehari. Jenis dan jumlah pupuknya tetap. Hasil panen cabainya turun dari 40 kg menjadi 31 kg karena banyak akar membusuk.\nFakta tersebut ....',
      o: ['memperkuat argumen 1', 'memperkuat argumen 2', 'memperlemah argumen 1', 'memperlemah argumen 2', 'tidak memperkuat atau memperlemah kedua argumen'],
      e: 'Yang berubah hanya penyiraman, jadi fakta ini menguji argumen 2. Hasilnya turun, berlawanan dengan isi argumen 2, sehingga argumen itu diperlemah. Pupuknya tetap, jadi argumen 1 tidak diuji.',
      t: 'Dua pertanyaan saja. Apa yang berubah? Itu menentukan nomor argumennya. Hasilnya searah atau berlawanan? Itu menentukan memperkuat atau memperlemah.',
      v: [{ k: 'check', cap: 'Apa yang diuji oleh fakta?', items: [{ ok: false, t: 'Pupuk: tetap, argumen 1 tidak diuji' }, { ok: true, t: 'Penyiraman: berubah, argumen 2 diuji' }, { ok: true, t: 'Hasil turun: berlawanan, jadi memperlemah' }] }],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'NELAYAN : JALA = PEMAHAT : ....',
      o: ['Tatah', 'Patung', 'Kayu', 'Sanggar', 'Ukiran'],
      e: 'Jala adalah alat kerja nelayan, dan tatah adalah alat kerja pemahat. Patung dan ukiran adalah hasilnya, kayu bahannya, dan sanggar tempatnya.' + LAMA,
      t: 'Buat kalimat "A bekerja memakai B". Hasil, bahan, dan tempat kerja terasa dekat, tetapi tidak cocok dengan kata "memakai".',
      v: [rantai('Orang dan alatnya', [bx('Nelayan'), bx('Jala')], ['bekerja memakai']), rantai('Pasangan yang sama', [bx('Pemahat'), bx('Tatah', 'key')], ['bekerja memakai'])],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'Sebuah payung memiliki gagang dan rangka.\nHubungan antarbenda dalam kalimat itu sama dengan ....',
      o: ['Sebuah sepeda memiliki pedal dan setang.', 'Seorang petani memiliki sawah dan kebun.', 'Sebuah garasi menyimpan mobil dan sepeda.', 'Sebuah mesin membutuhkan bensin dan oli.', 'Seorang sopir mengendarai bus dan truk.'],
      e: 'Gagang dan rangka adalah bagian dari payung, seperti pedal dan setang bagian dari sepeda. Sawah dan kebun dimiliki petani, tetapi bukan bagian tubuhnya. Garasi adalah tempat, bensin adalah kebutuhan, dan bus adalah benda yang dikendarai.' + LAMA,
      t: 'Kata "memiliki" bisa menipu. Uji dengan kalimat "B dan C adalah bagian dari A".',
      v: [rantai('Pola', [bx('Benda utuh'), bx('Dua bagiannya', 'key')], ['tersusun atas'])],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Tujuh kegiatan (J, K, L, M, N, P, R) dijadwalkan pada hari Senin, Selasa, dan Rabu. Setiap hari memuat dua atau tiga kegiatan.\n- J dan K pada hari yang sama.\n- L dan M pada hari yang berbeda.\n- N tepat satu hari sebelum P.\n- R tidak pada hari Senin.\nJadwal yang memenuhi semua ketentuan adalah ....',
      o: ['Senin: L, N. Selasa: J, K, P. Rabu: M, R.', 'Senin: L, N. Selasa: J, M, P. Rabu: K, R.', 'Senin: J, K. Selasa: L, M, N. Rabu: P, R.', 'Senin: M, N. Selasa: J, K, R. Rabu: L, P.', 'Senin: J, K, R. Selasa: L, N. Rabu: M, P.'],
      e: 'Opsi kedua memisahkan J dan K. Opsi ketiga menyatukan L dan M. Opsi keempat menaruh P dua hari sesudah N. Opsi kelima menaruh R pada hari Senin. Hanya opsi pertama yang lolos semua ketentuan.',
      t: 'Satu ketentuan biasanya mencoret satu opsi. Bacalah ketentuannya satu per satu sambil melihat kelima opsi, bukan sebaliknya.',
      st: ['Cari J dan K: harus sehari.', 'Cari L dan M: harus berbeda hari.', 'Cek N lalu P pada hari berikutnya.', 'Pastikan R bukan hari Senin.'],
      v: [{ k: 'slots', cap: 'Jadwal yang lolos', items: [bx('L, N', '', 'Senin'), bx('J, K, P', 'key', 'Selasa'), bx('M, R', '', 'Rabu')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Paket dikirim dari gudang P ke tujuan U melalui jalur satu arah berikut.\n- Dari P ke Q atau R.\n- Dari Q ke S atau T.\n- Dari R ke S.\n- Dari S ke T atau U.\n- Dari T ke U.\nBerapa banyak rute berbeda dari P ke U?',
      o: ['5 rute', '4 rute', '6 rute', '3 rute', '7 rute'],
      e: 'Lewat Q: P-Q-T-U, P-Q-S-U, dan P-Q-S-T-U. Lewat R: P-R-S-U dan P-R-S-T-U. Jumlahnya 3 + 2 = 5 rute.',
      t: 'Hitung mundur dari tujuan. Dari T ada 1 cara. Dari S: 1 (langsung) + 1 (lewat T) = 2. Dari R = 2. Dari Q = 2 + 1 = 3. Dari P = 3 + 2 = 5. Cara ini tidak perlu mendaftar rutenya.',
      st: ['Tulis 1 di T karena hanya bisa ke U.', 'Hitung S: ke U dan ke T.', 'Hitung R dan Q dari titik sesudahnya.', 'Jumlahkan Q dan R untuk P.'],
      v: [{ k: 'slots', cap: 'Banyak cara menuju U dari tiap titik', items: [bx('1', '', 'T'), bx('2', '', 'S'), bx('2', '', 'R'), bx('3', '', 'Q'), bx('5', 'key', 'P')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Dewi, Eko, Farah, Gilang, dan Hana duduk mengelilingi meja bundar yang memiliki enam kursi. Semuanya menghadap ke meja, dan satu kursi kosong.\n- Dewi berhadapan dengan Gilang.\n- Eko duduk tepat di sebelah kiri Dewi dan berhadapan dengan Farah.\n- Hana duduk di sebelah Gilang.\nPernyataan yang SALAH adalah ....',
      o: ['Hana duduk tepat di sebelah Dewi.', 'Hana berhadapan dengan kursi kosong.', 'Kursi kosong diapit oleh Dewi dan Farah.', 'Farah duduk tepat di sebelah kiri Gilang.', 'Eko diapit oleh Dewi dan Hana.'],
      e: 'Beri nomor kursi 1 sampai 6 ke arah kanan. Dewi di kursi 1, Gilang di kursi 4, Eko di kursi 6, dan Farah di kursi 3. Sisa kursi 2 dan 5. Hana di sebelah Gilang, jadi di kursi 5, dan kursi 2 kosong. Hana (5) tidak bersebelahan dengan Dewi (1) karena ada Eko di antaranya.',
      t: 'Lingkari kata SALAH. Setelah susunannya jadi, beri tanda benar pada tiap opsi. Yang tersisa adalah jawabannya.',
      st: ['Dewi di kursi 1, Gilang di kursi 4.', 'Eko di kursi 6, Farah di kursi 3.', 'Hana di kursi 5, kursi 2 kosong.', 'Uji kelima opsi, cari yang salah.'],
      v: [{ k: 'slots', cap: 'Kursi 1 sampai 6 ke arah kanan (kursi 6 bertemu kursi 1)', items: [bx('Dewi', '', '1'), bx('kosong', 'q', '2'), bx('Farah', '', '3'), bx('Gilang', '', '4'), bx('Hana', 'key', '5'), bx('Eko', '', '6')] }],
    },
  ];

  // ---------- Numerik ----------
  const numerik = [
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Perkiraan terdekat dari hasil (618 × 392) ÷ 206 adalah ....',
      o: ['1.200', '1.000', '1.100', '1.300', '1.400'],
      e: 'Kerjakan pembagiannya dulu: 618 ÷ 206 = 3. Lalu 3 × 392 = 1.176, paling dekat dengan 1.200.',
      t: 'Sebelum mengalikan, cari angka di atas yang bisa dibagi oleh angka di bawah. 206 × 3 = 618 tepat. Mengalikan 618 × 392 hanya membuang waktu.',
      v: [rantai('Coret dulu, baru kalikan', [bx('618 ÷ 206'), bx(3), bx('1.176', 'key')], ['=', '× 392'])],
    },
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Perkiraan terdekat dari hasil 7,98 × 151 − 5.970 ÷ 29,7 adalah ....',
      o: ['1.000', '900', '950', '1.050', '1.100'],
      e: 'Perkalian dan pembagian dikerjakan sebelum pengurangan. 8 × 150 = 1.200 dan 6.000 ÷ 30 = 200. Selisihnya 1.000. Hasil sebenarnya sekitar 1.004.',
      t: 'Beri kurung dulu pada perkalian dan pembagian, baru bulatkan: (8 × 150) − (6.000 ÷ 30).',
      v: [rantai('Dua bagian, lalu selisihnya', [bx('1.200', '', '8 × 150'), bx(200, '', '6.000 ÷ 30'), bx('1.000', 'key')], ['dikurangi', '='])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Setiap nilai Y diperoleh dari X dengan aturan yang sama. Nilai Y pada baris terakhir adalah ....',
      fig: tabel([['X', 'Y'], [3, 17], [5, 49], [6, 71], [8, '?']]),
      o: ['127', '129', '125', '113', '103'],
      e: 'Y = 2 × X² − 1. Buktinya 2 × 9 − 1 = 17, 2 × 25 − 1 = 49, dan 2 × 36 − 1 = 71. Jadi 2 × 64 − 1 = 127.',
      t: 'Kalau Y naik jauh lebih cepat daripada X, tulis kuadratnya di samping: 9, 25, 36. Bandingkan dengan 17, 49, 71: selalu dua kali lipat kurang satu.',
      st: ['Tulis kuadrat X di samping tabel.', 'Bandingkan Y dengan kuadrat itu.', 'Uji aturannya di ketiga baris.', 'Terapkan untuk X = 8.'],
      v: [rantai('Baris terakhir', [bx(8), bx(64), bx(128), bx(127, 'key')], ['dikuadratkan', '× 2', '− 1'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Pada tiap baris, angka di tengah diperoleh dari angka kiri dan kanan dengan aturan yang sama. Angka yang menggantikan tanda tanya adalah ....',
      fig: tabel([[4, 26, 9], [7, 30, 8], [11, '?', 5]]),
      o: ['32', '30', '34', '28', '55'],
      e: 'Angka tengah = (kiri + kanan) × 2. Baris pertama (4 + 9) × 2 = 26, baris kedua (7 + 8) × 2 = 30. Baris ketiga (11 + 5) × 2 = 32.',
      t: 'Coba operasi paling sederhana dulu: jumlahkan kiri dan kanan, 13 dan 15. Setelah itu bandingkan dengan angka tengah: 26 dan 30, tepat dua kalinya.',
      v: [rantai('Baris ketiga', [bx('11 + 5'), bx(16), bx(32, 'key')], ['=', '× 2'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Dua bilangan berikutnya dari deret 5, 48, 9, 24, 17, 12, 33, ..., ... adalah ....',
      o: ['6 dan 65', '8 dan 65', '6 dan 49', '6 dan 57', '8 dan 49'],
      e: 'Ada dua deret berselang-seling. Deret pertama 5, 9, 17, 33: kenaikannya 4, 8, 16, lalu 32, jadi 65. Deret kedua 48, 24, 12: selalu dibagi 2, jadi 6. Urutannya 6 dulu, baru 65.',
      t: 'Kalau angkanya naik turun, ambil angka berselang satu. Setelah itu perhatikan giliran siapa yang berikutnya.',
      v: [rantai('Deret pertama', [bx(5), bx(9), bx(17), bx(33), bx(65, 'key')], ['+4', '+8', '+16', '+32']), rantai('Deret kedua', [bx(48), bx(24), bx(12), bx(6, 'key')], ['÷ 2', '÷ 2', '÷ 2'])],
    },
    pasangan('Koperasi membagi beras ke dalam karung sama banyak. Pasangan pembagian yang menghasilkan isi karung sama adalah ....',
      [bagi(1302, 31, 1554, 37), bagi(1104, 24, 1316, 28), bagi(1377, 27, 1664, 32), bagi(1334, 29, 1575, 35), bagi(1863, 27, 2040, 30)],
      'Hasil tiap pasangan sengaja hanya berbeda satu, jadi jangan menaksir. Hitung sisi kiri (1.302 ÷ 31 = 42), lalu kalikan ke sisi kanan: 37 × 42 = 1.554, cocok.',
      ['Bagi sisi kiri sampai tepat.', 'Kalikan hasilnya dengan pembagi di kanan.', 'Cocok berarti kunci. Selisih sedikit pun berarti pindah opsi.']),
    pasangan('Dua kebun ditanami bibit: banyak baris dikali bibit tiap baris. Pasangan yang jumlah bibitnya sama adalah ....',
      [kali(28, 45, 36, 35), kali(26, 48, 39, 33), kali(34, 42, 28, 52), kali(22, 57, 38, 34), kali(32, 46, 44, 34)],
      'Cek angka satuannya dulu: 28 × 45 berakhir 0 dan 36 × 35 juga berakhir 0. Opsi 26 × 48 berakhir 8, sedangkan 39 × 33 berakhir 7, jadi langsung gugur. Yang satuannya sama dipastikan dengan faktor: 28 × 45 = 4 × 7 × 9 × 5 = 36 × 35.',
      ['Kalikan angka satuan di tiap sisi.', 'Coret pasangan yang angka terakhirnya berbeda.', 'Pecah yang tersisa menjadi faktor kecil.']),
    pasangan('Pasangan operasi yang menghasilkan nilai yang sama adalah ....',
      [['1.482 ÷ 19', 78, '13 × 6', 78], ['1.150 ÷ 23', 50, '17 × 3', 51], ['1.736 ÷ 28', 62, '16 × 4', 64], ['1.296 ÷ 24', 54, '11 × 5', 55], ['1.343 ÷ 17', 79, '16 × 5', 80]],
      'Mulai dari perkalian yang kecil, lalu kalikan dengan pembaginya. 78 × 19 = 78 × 20 − 78 = 1.482, cocok.',
      ['Hitung sisi perkalian.', 'Kalikan dengan pembagi di sisi pembagian.', 'Bandingkan dengan angka yang dibagi.']),
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Sebuah pagar direncanakan selesai dalam 28 hari oleh 20 pekerja. Setelah 10 hari bekerja, pekerjaan terhenti 3 hari karena hujan. Kemampuan semua pekerja sama. Berapa pekerja tambahan yang diperlukan supaya pagar selesai tepat waktu?',
      o: ['4 orang', '24 orang', '3 orang', '6 orang', '10 orang'],
      e: 'Sisa pekerjaan: 18 hari × 20 pekerja = 360. Sisa waktu: 28 − 10 − 3 = 15 hari. Pekerja yang dibutuhkan 360 ÷ 15 = 24 orang. Sudah ada 20, jadi tambahannya 4 orang.',
      t: 'Hitung sisa pekerjaan dengan rencana awal, lalu bagi dengan sisa waktu yang sebenarnya. Angka 24 sengaja ada di opsi; yang ditanya tambahannya.',
      st: ['Hitung sisa hari menurut rencana: 28 − 10.', 'Kalikan dengan jumlah pekerja.', 'Bagi dengan sisa hari setelah libur.', 'Kurangi dengan pekerja yang sudah ada.'],
      v: [rantai('Sisa pekerjaan ke tambahan pekerja', [bx(360, '', '18 × 20'), bx(24, '', 'yang dibutuhkan'), bx(4, 'key', 'tambahan')], ['÷ 15', '− 20'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Dua kurir menempuh rute yang sama sepanjang 84 km. Kurir A berangkat pukul 08.00 dengan kecepatan 42 km/jam. Kurir B berangkat pukul 08.20 dengan kecepatan 56 km/jam. Siapa yang tiba lebih dahulu?',
      o: ['Kurir B, 10 menit lebih dahulu', 'Kurir A, 10 menit lebih dahulu', 'Kurir B, 30 menit lebih dahulu', 'Kurir A, 20 menit lebih dahulu', 'Keduanya tiba pada waktu yang sama'],
      e: 'Kurir A menempuh 84 ÷ 42 = 2 jam dan tiba pukul 10.00. Kurir B menempuh 84 ÷ 56 = 1,5 jam dan tiba pukul 09.50. Jadi B tiba 10 menit lebih dahulu.',
      t: 'Bandingkan dua selisih: B lebih cepat 30 menit di jalan, tetapi berangkat 20 menit lebih lambat. 30 − 20 = 10 menit untuk B.',
      v: [rantai('Dua selisih', [bx('30 menit', '', 'B lebih cepat'), bx('20 menit', '', 'B berangkat belakangan'), bx('10 menit', 'key', 'B lebih dahulu')], ['dikurangi', '='])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Nilai akhir seleksi dihitung dari tes tertulis 50%, praktik 30%, dan wawancara 20%. Peserta dengan nilai akhir tertinggi adalah ....',
      fig: tabel([['Peserta', 'Tertulis', 'Praktik', 'Wawancara'], ['Ayu', 80, 70, 90], ['Beni', 78, 90, 75], ['Cici', 84, 72, 80], ['Dedi', 68, 90, 95], ['Eka', 82, 80, 70]], 92),
      o: ['Beni', 'Ayu', 'Cici', 'Dedi', 'Eka'],
      e: 'Ayu 40 + 21 + 18 = 79. Beni 39 + 27 + 15 = 81. Cici 42 + 21,6 + 16 = 79,6. Dedi 34 + 27 + 19 = 80. Eka 41 + 24 + 14 = 79. Jadi yang tertinggi Beni.',
      t: 'Bobotnya berbeda, jadi jangan menjumlahkan nilainya langsung. Dedi jumlah nilainya paling besar (253), tetapi nilai tertulisnya rendah, padahal bobotnya 50%.',
      st: ['Ambil setengah dari nilai tertulis.', 'Tambahkan 30% nilai praktik.', 'Tambahkan 20% nilai wawancara.', 'Bandingkan kelima hasilnya.'],
      v: [{ k: 'slots', cap: 'Nilai akhir', items: [bx('79', '', 'Ayu'), bx('81', 'key', 'Beni'), bx('79,6', '', 'Cici'), bx('80', '', 'Dedi'), bx('79', '', 'Eka')] }],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Pedagang membeli 40 payung seharga Rp1.200.000. Empat payung rusak dan tidak dapat dijual. Berapa harga jual tiap payung yang tersisa supaya ia untung 20% dari modal?',
      o: ['Rp40.000', 'Rp36.000', 'Rp33.500', 'Rp38.000', 'Rp42.000'],
      e: 'Uang yang harus diterima: 120% × Rp1.200.000 = Rp1.440.000. Payung yang dapat dijual 40 − 4 = 36. Harga tiap payung Rp1.440.000 ÷ 36 = Rp40.000.',
      t: 'Modalnya tetap untuk 40 payung, tetapi pembaginya 36. Jawaban Rp36.000 muncul kalau payung yang rusak ikut dihitung.',
      v: [rantai('Dari modal ke harga', [bx('Rp1.200.000'), bx('Rp1.440.000'), bx('Rp40.000', 'key')], ['× 120%', '÷ 36'])],
    },
    cukup('Persediaan pakan cukup untuk 12 sapi selama 20 hari. Sebagian sapi lalu dijual. Apakah pakan itu cukup untuk lebih dari 28 hari?\n(1) Sapi yang dijual 4 ekor.\n(2) Setiap sapi menghabiskan pakan yang sama banyak setiap hari.', 2,
      'Pernyataan (1) memberi jumlah sapi yang tersisa, tetapi belum tentu makannya sama banyak. Pernyataan (2) memberi kecepatan makannya, tetapi jumlah sapi yang tersisa belum diketahui. Digabung: 12 × 20 ÷ 8 = 30 hari, jadi pasti lebih dari 28.',
      'Untuk memakai cara "sapi × hari", Anda membutuhkan dua hal: jumlah sapi dan kepastian bahwa makannya sama. Kalau tiap pernyataan hanya memberi satu, jawabannya gabungan.',
      [[false, 'belum tentu makannya sama banyak'], [false, 'jumlah sapi yang tersisa tidak diketahui'], [true, '240 ÷ 8 = 30 hari']]),
    cukup('Berapakah nilai 3a + 3b?\n(1) a − b = 5\n(2) 2a + 2b = 14', 1,
      'Pernyataan (1) hanya memberi selisih, jadi a + b masih bisa berapa saja. Pernyataan (2) memberi a + b = 7, sehingga 3a + 3b = 21. Nilai a dan b masing-masing tidak perlu diketahui.',
      'Ubah yang ditanya menjadi 3(a + b). Jadi yang dicari hanya a + b. Jangan memilih "bersama-sama" hanya karena ada dua huruf.',
      [[false, 'hanya selisih a dan b'], [true, 'a + b = 7, jadi 3 × 7 = 21']]),
    cukup('n adalah bilangan bulat positif. Apakah n habis dibagi 6?\n(1) n habis dibagi 12.\n(2) n adalah hasil kali tiga bilangan bulat positif yang berurutan.', 3,
      'Pernyataan (1): 12 adalah kelipatan 6, jadi n pasti habis dibagi 6. Pernyataan (2): di antara tiga bilangan berurutan selalu ada kelipatan 2 dan kelipatan 3, misalnya 1 × 2 × 3 = 6 dan 4 × 5 × 6 = 120. Jadi n juga pasti habis dibagi 6.',
      'Uji tiap pernyataan dengan contoh terkecil: 12 dan 1 × 2 × 3. Setelah itu tanyakan apakah selalu begitu. Jangan membawa pernyataan (1) saat menguji pernyataan (2).',
      [[true, 'kelipatan 12 pasti kelipatan 6'], [true, 'selalu memuat faktor 2 dan 3']]),
    Object.assign(cukup('Dua mesin mencetak brosur dengan kecepatan tetap seperti pada tabel. Apakah Mesin B lebih cepat daripada Mesin A?\n(1) Mesin B selesai paling lama dalam 5 jam.\n(2) Mesin B bekerja lebih lama daripada Mesin A.', 0,
      'Mesin A mencetak 600 ÷ 4 = 150 lembar per jam. Pernyataan (1): paling lambat pun Mesin B mencetak 900 ÷ 5 = 180 lembar per jam, jadi pasti lebih cepat. Pernyataan (2): waktunya lebih dari 4 jam, bisa 5 jam (180 per jam) atau 9 jam (100 per jam), jadi belum pasti.',
      'Untuk kata "paling lama", hitung keadaan terburuknya. Kalau yang terburuk saja sudah menjawab "ya", pernyataan itu cukup. "Bekerja lebih lama" tidak sama dengan "lebih lambat" karena jumlah brosurnya berbeda.',
      [[true, 'paling sedikit 180 per jam, lebih dari 150'], [false, 'bisa 180 atau 100 per jam']]), { fig: tabel([['Mesin', 'Brosur', 'Waktu'], ['A', '600 lembar', '4 jam'], ['B', '900 lembar', '?']], 104) }),
  ];

  // ---------- Figural ----------
  const TEPI = [0, 1, 2, 5, 8, 7, 6, 3]; // petak tepi searah jarum jam mulai dari kiri atas
  const tepi = (i) => TEPI[putar(0, i)];
  const matriks = (sel, salah, e, t, st) => soalGambar('FIGURAL - MATRIKS', 'Perhatikan matriks gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
    kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), tanya(54)]), [sel[8], ...salah], e, t, st, kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), cincin(gambar(sel[8], 54))]));
  const LIMA = [0, 2, 4, 6, 8];
  const bulat = (hitam) => ({ z: { hitam, putih: LIMA.filter((x) => !hitam.includes(x)) } });
  const hitam = (...h) => ({ z: { hitam: h } });
  const hexa = (g, n) => [...g].map((x) => 'ABCDEF'[('ABCDEF'.indexOf(x) + n) % 6]).sort().join('');
  const keliling = (b, w) => ({ k: b.map((x, i) => x + (w[i] ? ' hitam' : '')) });
  const W1 = [1, 0, 0, 1], W3 = [0, 1, 1, 0], B3 = ['lingkaran', 'segienam', 'persegi', 'segitiga'];
  const geser = (b, n) => b.map((_, i) => b[(i - n + 4) % 4]);

  const S1 = deret5((i) => ({ m: { silang: tepi(i * 3), lingkaran: tepi([4, 6, 5, 7, 6][i]), segitiga: 4 }, r: putar(0, i * -3) }));
  const S2 = [0, 1, 3, 6, 10].map((k, i) => ({ p: putar(0, -k), t: putar(2, -k), o: putar(5, i * 2) }));
  const LABEL2 = ['45° lawan', '90° lawan', '135° lawan', '180° lawan'];

  const figural = [
    serial(S1, [{ r: 0 }, { m: { silang: 8, lingkaran: 0, segitiga: 4 } }, { m: { silang: 7, lingkaran: 6, segitiga: 4 } }, { m: { silang: 5, lingkaran: 6, segitiga: 4 }, r: 2 }],
      'Ada tiga aturan. Silang berjalan di petak tepi, tiga petak searah jarum jam setiap langkah. Lingkaran juga di tepi: maju dua petak, mundur satu petak, maju dua, lalu mundur satu. Segitiga tetap di tengah dan berputar 135° berlawanan arah jarum jam.',
      'Tepi kotak punya delapan petak. Beri nomor 1 sampai 8 searah jarum jam dari kiri atas. Silang: 1, 4, 7, 2, jadi berikutnya 5 (kanan bawah). Satu benda sudah mencoret dua opsi.',
      ['Ikuti silang saja, tulis nomor petaknya.', 'Ikuti lingkaran: +2, −1, +2, lalu −1.', 'Coret opsi yang letaknya salah.', 'Terakhir, putar segitiga di tengah.'], ['3 aturan', '3 aturan', '3 aturan', '3 aturan']),
    soalGambar('FIGURAL - SERIAL', 'Perhatikan rangkaian gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
      baris([gambar(S2[0]), gambar(S2[1]), gambar(S2[2]), tanya(), gambar(S2[4])]),
      [S2[3], { p: 3, t: 5, o: 3 }, { p: 6, t: 4, o: 3 }, { p: 2, t: 4, o: 5 }, { p: 2, t: 0, o: 3 }],
      'Panah dan titik hitam berputar bersama berlawanan arah jarum jam, dan putarannya membesar: 45°, 90°, 135°, lalu 180°. Titik putih selalu maju 90° searah jarum jam. Dari gambar ketiga, panah kiri bawah diputar 135° menjadi kanan, dan titik hitam dari kiri atas menjadi bawah. Titik putih dari kanan atas menjadi kanan bawah.',
      'Yang kosong di tengah, jadi ada dua cara memeriksa: maju dari gambar 3 atau mundur dari gambar 5. Panah gambar 5 menunjuk ke kiri. Mundurkan 180°, hasilnya kanan.',
      ['Hitung putaran 1 ke 2 dan 2 ke 3.', 'Tentukan putaran berikutnya: 135°.', 'Cocokkan dengan gambar kelima.', 'Cek titik putih dengan aturannya sendiri.'],
      baris([...S2.slice(0, 4).flatMap((s, i) => [i === 3 ? cincin(gambar(s, 52)) : gambar(s, 52), panah(LABEL2[i])]), gambar(S2[4], 52)])),
    analogi(keliling(['segitiga', 'persegi', 'lingkaran', 'segilima'], W1), (s) => { const b = s.k.map((x) => x.replace(' hitam', '')); return keliling(geser(b, 1), s.k.map((x) => x.endsWith(' hitam'))); }, keliling(B3, W3),
      [keliling(geser(B3, 1), geser(W3, 1)), keliling(geser(B3, 3), W3), keliling(geser(B3, 1), W1), keliling(B3, geser(W3, 1))],
      'Bentuknya pindah satu tempat searah jarum jam, tetapi warna tiap tempat tidak ikut pindah. Pada gambar ketiga, tempat kanan dan bawah berwarna hitam. Setelah bentuknya bergeser, tempat kanan dan bawah tetap hitam.',
      'Periksa bentuk dan warna secara terpisah. Kalau tempat yang hitam sama sebelum dan sesudah, berarti warnanya diam dan hanya bentuknya yang bergerak.',
      ['Tandai tempat yang hitam di gambar 1 dan 2.', 'Ikuti satu bentuk, misalnya segitiga: pindah berapa tempat?', 'Geser bentuk pada gambar 3.', 'Warnai tempat yang sama seperti gambar 3.'], 'bentuk pindah, warna diam'),
    analogi({ h: ['AC'], hp: ['BE'] }, (s) => ({ h: [hexa(s.h[0], 1)], hp: [hexa(s.hp[0], 2)] }), { h: ['BE'], hp: ['AC'] },
      [{ h: ['CF'], hp: ['BD'] }, { h: ['AD'], hp: ['CE'] }, { h: ['CF'], hp: ['AE'] }, { h: ['BE'], hp: ['CE'] }],
      'Garis tebal penuh bergeser satu sudut searah jarum jam: AC menjadi BD. Garis putus-putus bergeser dua sudut: BE menjadi DA. Pada gambar ketiga, garis penuh BE menjadi CF, dan garis putus-putus AC menjadi CE.',
      'Tulis hurufnya, jangan membayangkan putarannya. Garis penuh: tiap huruf maju satu. Garis putus-putus: tiap huruf maju dua. Setelah F kembali ke A.',
      ['Tulis huruf ujung garis penuh di gambar 1 dan 2.', 'Lakukan yang sama untuk garis putus-putus.', 'Terapkan kedua pergeseran pada gambar 3.'], 'penuh +1, putus-putus +2'),
    beda([{ n: [4, 6, 7, 3] }, { n: [4, 7, 5, 2] }, { n: [3, 7, 5, 1] }, { n: [8, 5, 3, 6] }, { n: [5, 9, 7, 3] }],
      'Pada empat gambar, jumlah angka kiri dan kanan sama dengan jumlah angka atas dan bawah: 2 + 7 = 4 + 5, 1 + 7 = 3 + 5, 6 + 5 = 8 + 3, dan 3 + 9 = 5 + 7. Pada satu gambar, 3 + 6 = 9 sedangkan 4 + 7 = 11.',
      'Pada soal angka, coba berurutan: banyak ganjil dan genap, jumlah semuanya, lalu jumlah yang berhadapan. Di sini banyak ganjilnya berbeda-beda, jadi lanjut ke jumlah yang berhadapan.',
      ['Hitung banyak angka ganjil: tidak membedakan.', 'Jumlahkan kiri dan kanan.', 'Jumlahkan atas dan bawah.', 'Pilih gambar yang kedua jumlahnya berbeda.']),
    beda([[[0, 4, 7], [2, 3]], [[0, 4, 8], [1, 6]], [[2, 5, 8], [0, 7]], [[0, 1, 2], [3, 8]], [[2, 4, 6], [0, 5]]].map(([h, p]) => ({ z: { hitam: h, putih: p } })),
      'Pada empat gambar, tiga bulatan hitam terletak pada satu garis lurus: miring, tegak, atau mendatar. Pada satu gambar, bulatan hitamnya berbelok. Bulatan putih hanya pengecoh.',
      'Jumlahnya sama semua (3 hitam, 2 putih), jadi pembedanya letak. Lihat satu warna dulu dan bayangkan garis yang menghubungkannya.',
      ['Hitung bulatan: semuanya 3 hitam dan 2 putih.', 'Hubungkan bulatan hitam dengan garis.', 'Pilih gambar yang garisnya tidak lurus.']),
    matriks([[0, 4], [0, 2], [0, 6, 8], [2, 4, 6], [4, 6, 8], [0, 4, 6], [0, 2, 8], [2, 4], [2, 6]].map(bulat), [[0, 4, 8], [2], [2, 4, 6], [0, 2, 4, 8]].map(bulat),
      'Bandingkan warna di tempat yang sama pada kolom 1 dan 2. Kalau warnanya sama, kolom 3 hitam. Kalau berbeda, kolom 3 putih. Baris ketiga: kanan atas hitam dan hitam, kiri bawah putih dan putih, jadi keduanya hitam. Tiga tempat lainnya berbeda warna, jadi putih.',
      'Ambil satu tempat saja, misalnya kiri bawah di baris pertama: putih dan putih menjadi hitam. Itu tandanya bukan penjumlahan biasa. Tulis aturannya: sama = hitam, beda = putih.',
      ['Bandingkan satu tempat di kolom 1, 2, dan 3.', 'Cari contoh untuk tiap pasangan warna.', 'Uji aturannya di baris kedua.', 'Terapkan ke lima tempat di baris ketiga.']),
    matriks([[0, 3, 8], [1, 4], [2, 4, 7], [3, 6], [4, 5, 8], [0, 4, 7], [0, 6, 8], [1, 5, 8], [0, 2]].map((h) => hitam(...h)), [hitam(0, 2, 4, 7), hitam(4, 7), hitam(0, 2, 4), hitam(2, 7)],
      'Polanya dibaca dari atas ke bawah. Gambar baris 3 adalah gabungan baris 1 dan 2, tetapi bulatan yang muncul di keduanya hilang. Kolom ketiga: tengah dan bawah tengah ada di keduanya, jadi hilang. Yang tersisa kiri atas dan kanan atas.',
      'Kalau aturan mendatar tidak cocok di baris pertama, segera coba arah tegak. Cari bulatan yang sama di baris 1 dan 2, lalu lihat nasibnya di baris 3.',
      ['Coba baca mendatar: tidak cocok.', 'Tumpuk baris 1 dan 2 di kolom pertama.', 'Uji di kolom kedua.', 'Terapkan di kolom ketiga.']),
    matriks([['segitiga', 1, 0], ['persegi', 3, 1], ['lingkaran', 5, 0], ['lingkaran', 3, 1], ['segitiga', 5, 0], ['persegi', 1, 0], ['persegi', 5, 0], ['lingkaran', 1, 0], ['segitiga', 3, 1]].map(([b, t, isi]) => ({ b, t, isi: !!isi })),
      [{ b: 'segitiga', t: 3, isi: false }, { b: 'segitiga', t: 5, isi: true }, { b: 'persegi', t: 3, isi: true }, { b: 'segitiga', t: 1, isi: false }],
      'Tiap baris memuat satu segitiga, satu persegi, dan satu lingkaran. Letak titiknya juga tiga macam: kanan atas, kanan bawah, dan kiri bawah. Di tiap baris hanya satu bentuk yang berisi hitam. Baris ketiga belum punya segitiga, titik kanan bawah, dan bentuk hitam.',
      'Kalau tidak ada yang berputar atau dijumlahkan, buat daftar "yang belum muncul" untuk tiap sifat: bentuk, titik, dan isi.',
      ['Daftar bentuk yang sudah ada di baris ketiga.', 'Daftar letak titiknya.', 'Cek apakah sudah ada bentuk hitam.', 'Gabungkan ketiga sifat yang belum muncul.']),
  ];

  const semua = [...verbal, ...numerik, ...figural].map((x) => Object.assign({ k: 0 }, x));
  // Latihan pendek (21 soal): 3 verbal, 13 numerik, 5 figural, seperti paket lain.
  const PENDEK = [0, 4, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 22, 23, 25, 27, 28, 30, 32, 33];
  root.TIU_KHUSUS[9] = { semua, pendek: PENDEK };
})(window);
