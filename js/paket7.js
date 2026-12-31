// TIU Paket 7 (35 soal): banyak data cukup, tabel angka, dan figural. Alat gambarnya dari js/paket6.js.
// Opsi pertama selalu kunci, kecuali soal dengan fixed: true. Semua kunci dihitung ulang di tes/paket7.js.
(function (root) {
  const { bx, rantai, PK, LAMA, pasangan, bagi, kali, persen, cukup, putar, gambar, tanya, baris, kisi, cincin, pisah, panah, soalGambar, serial, deret5, analogi, beda } = root.ALAT_TIU;

  // Tabel angka sebagai gambar; '?' diberi warna.
  function tabel(isi, lebar) {
    const L = lebar || 56, T = 32, n = isi[0].length;
    const sel = isi.flatMap((b, r) => b.map((x, c) => `<rect x="${1 + c * L}" y="${1 + r * T}" width="${L}" height="${T}" fill="${x === '?' ? '#fbfaf7' : '#fff'}" stroke="#1d2433" stroke-width="1.2"/><text x="${1 + c * L + L / 2}" y="${r * T + 22}" text-anchor="middle" font-size="15" font-family="system-ui,sans-serif" ${x === '?' ? 'font-weight="700" fill="#8a1c1c"' : 'fill="#1d2433"'}>${x}</text>`));
    return `<svg viewBox="0 0 ${n * L + 2} ${isi.length * T + 2}" width="${n * L + 2}" height="${isi.length * T + 2}" role="img" aria-label="tabel: ${isi.map((b) => b.join(' | ')).join(' / ')}">${sel.join('')}</svg>`;
  }

  root.ALAT_TIU.tabel = tabel; // dipakai juga oleh js/paket8.js dan js/paket9.js

  // ---------- Verbal ----------
  const verbal = [
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua peserta magang yang menulis jurnal harian mendapat umpan balik. Semua yang mendapat umpan balik boleh memperbaiki laporannya. Simpulan yang pasti benar adalah ....',
      o: ['Semua peserta magang yang menulis jurnal harian boleh memperbaiki laporannya.', 'Semua yang boleh memperbaiki laporan adalah peserta magang yang menulis jurnal harian.', 'Peserta magang yang tidak menulis jurnal harian tidak boleh memperbaiki laporannya.', 'Sebagian peserta yang menulis jurnal harian tidak mendapat umpan balik.', 'Semua yang mendapat umpan balik menulis jurnal harian.'],
      e: 'Menulis jurnal → mendapat umpan balik → boleh memperbaiki laporan. Rantainya hanya berlaku ke satu arah. Orang yang boleh memperbaiki laporan belum tentu menulis jurnal, karena bisa saja ada alasan lain.',
      t: 'Tulis panahnya: jurnal → umpan balik → perbaikan. Ambil ujung ke ujung, dan coret opsi yang membalik arah panah.',
      v: [rantai('Sambungkan ujung ke ujung', [bx('Menulis jurnal'), bx('Umpan balik'), bx('Boleh memperbaiki', 'key')], ['pasti', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME', fixed: true, k: 1,
      q: 'Semua berkas yang lolos pemeriksaan diberi nomor registrasi. Semua berkas yang diberi nomor registrasi disimpan di arsip digital.\nSimpulan:\n(1) Semua berkas di arsip digital lolos pemeriksaan.\n(2) Semua berkas yang tidak disimpan di arsip digital tidak lolos pemeriksaan.',
      o: ['Hanya simpulan (1) yang tepat', 'Hanya simpulan (2) yang tepat', 'Simpulan (1) dan (2) sama-sama tepat', 'Simpulan (1) dan (2) sama-sama tidak tepat', 'Simpulan (1) tepat hanya jika simpulan (2) salah'],
      e: 'Lolos → bernomor → di arsip digital. Simpulan (1) membalik panah, jadi tidak pasti. Simpulan (2) adalah kontraposisi: tidak di arsip → tidak bernomor → tidak lolos. Itu pasti benar.',
      t: 'Dibalik saja = salah. Dibalik sekaligus diberi "tidak" di kedua sisi = benar.',
      v: [rantai('Kontraposisi', [bx('Tidak di arsip'), bx('Tidak bernomor'), bx('Tidak lolos', 'key')], ['pasti', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua kendaraan operasional memiliki stiker izin. Sebagian kendaraan di halaman kantor tidak memiliki stiker izin. Simpulan yang pasti benar adalah ....',
      o: ['Sebagian kendaraan di halaman kantor bukan kendaraan operasional.', 'Semua kendaraan di halaman kantor bukan kendaraan operasional.', 'Sebagian kendaraan di halaman kantor adalah kendaraan operasional.', 'Semua kendaraan yang memiliki stiker izin adalah kendaraan operasional.', 'Sebagian kendaraan operasional tidak berada di halaman kantor.'],
      e: 'Kendaraan tanpa stiker pasti bukan kendaraan operasional. Karena sebagian kendaraan di halaman tidak berstiker, sebagian kendaraan itu pasti bukan operasional. Kendaraan sisanya tidak diketahui.',
      t: 'Kalau premisnya "sebagian tidak", simpulannya juga "sebagian bukan". Jangan menebak nasib sebagian yang lain.',
      v: [rantai('Ikuti yang tanpa stiker', [bx('Sebagian di halaman'), bx('Tanpa stiker'), bx('Bukan operasional', 'key')], ['adalah', 'pasti'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Kantor kecamatan memperpanjang jam layanan sampai pukul 18.00. Kepala kecamatan berpendapat bahwa antrean pagi pasti akan berkurang karena warga dapat datang sore hari.\nPernyataan yang paling MEMPERLEMAH pendapat itu adalah ....',
      o: ['Sebagian besar warga yang mengantre pagi membutuhkan surat yang harus dipakai pada pagi itu juga.', 'Petugas yang bertugas sampai sore menerima uang lembur sesuai dengan aturan kantor.', 'Jumlah kursi di ruang tunggu sudah ditambah dua kali lipat sejak awal tahun ini.', 'Beberapa kecamatan lain juga membuka layanan sampai sore pada hari tertentu.', 'Warga yang bekerja mengaku lebih mudah datang ke kecamatan pada sore hari.'],
      e: 'Pendapat itu bergantung pada anggapan bahwa warga pagi mau pindah ke sore. Kalau sebagian besar membutuhkan suratnya pagi itu juga, mereka tidak bisa pindah, sehingga antrean pagi tetap panjang. Opsi tentang warga yang bekerja justru memperkuat pendapat.',
      t: 'Cari anggapan yang tidak disebut di antara alasan dan simpulan ("warga pagi mau pindah"), lalu pilih opsi yang merobohkannya.',
      st: ['Tandai alasan dan simpulannya.', 'Tanyakan: apa yang harus benar supaya alasan itu berhasil?', 'Coret opsi yang tidak terkait, lalu yang memperkuat.', 'Pilih opsi yang merobohkan anggapan tadi.'],
      v: [rantai('Mata rantai yang diputus', [bx('Jam sore dibuka'), bx('Warga pagi pindah ke sore', 'q'), bx('Antrean pagi berkurang')], ['anggapan', 'maka'])],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF', fixed: true, k: 3,
      q: 'Argumen 1: Menanam tanaman peneduh di halaman sekolah menurunkan suhu ruang kelas.\nArgumen 2: Mengecat atap sekolah dengan warna putih menurunkan suhu ruang kelas.\nFakta: Tiga sekolah mengecat atapnya menjadi putih tanpa mengubah hal lain. Setelah dua bulan dengan cuaca yang serupa, suhu ruang kelasnya tetap sama.\nFakta tersebut ....',
      o: ['memperkuat argumen 1', 'memperkuat argumen 2', 'memperlemah argumen 1', 'memperlemah argumen 2', 'tidak berkaitan dengan kedua argumen'],
      e: 'Fakta hanya membahas atap putih, jadi kaitannya dengan argumen 2. Suhu yang tetap sama bertentangan dengan perkiraan argumen 2, sehingga argumen itu melemah. Tanaman peneduh tidak disinggung, jadi argumen 1 tidak terpengaruh.',
      t: 'Dua langkah: fakta ini membahas argumen yang mana, lalu hasilnya searah atau berlawanan? Melemahnya argumen 2 tidak otomatis menguatkan argumen 1.',
      v: [{ k: 'check', cap: 'Cek dua hal', items: [{ ok: true, t: 'Topik fakta: atap putih, sama dengan argumen 2' }, { ok: false, t: 'Hasil: suhu tidak turun, berlawanan dengan argumen 2' }] }],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'TANGGUL : BANJIR = ....',
      o: ['Sekat bakar : kebakaran', 'Payung : hujan', 'Selang : air', 'Sirene : bahaya', 'Pelampung : perahu'],
      e: 'Tanggul menahan banjir supaya tidak meluas ke wilayah lain. Sekat bakar menahan kebakaran supaya tidak meluas. Payung hanya melindungi pemakainya, bukan menahan hujannya. Sirene memberi peringatan, bukan menahan bahaya.' + LAMA,
      t: 'Perketat kalimatnya: "A menahan B supaya tidak meluas". Kalau hanya "A melindungi dari B", payung ikut lolos.',
      v: [rantai('Hubungan pasangan pertama', [bx('TANGGUL'), bx('BANJIR')], ['menahan agar tidak meluas']), rantai('Pasangan yang sama', [bx('Sekat bakar', 'key'), bx('kebakaran', 'key')], ['menahan agar tidak meluas'])],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'Perpustakaan memakai pemindai untuk mengubah buku menjadi berkas digital dan server untuk menyimpannya.\nHubungan ini sama dengan ....',
      o: ['Pabrik memakai penggiling untuk mengubah gandum menjadi tepung dan silo untuk menyimpannya.', 'Sepeda memakai pedal untuk memutar roda dan rem untuk menghentikannya.', 'Kantor memakai genset untuk menghasilkan listrik dan kabel untuk menyalurkannya.', 'Bengkel memakai dongkrak untuk mengangkat mobil dan kunci untuk membuka rodanya.', 'Kebun memakai pompa untuk menaikkan air dan pipa untuk membagikannya.'],
      e: 'Alat pertama mengubah bentuk bahan, alat kedua menyimpan hasilnya. Penggiling mengubah gandum menjadi tepung, silo menyimpannya. Genset dan kabel mirip, tetapi kabel menyalurkan, bukan menyimpan.' + LAMA,
      t: 'Ringkas tugas tiap alat menjadi satu kata: "ubah, simpan". Lalu ringkas juga tiap opsi: "putar, henti", "hasilkan, salurkan", "angkat, buka".',
      v: [rantai('Pola tugasnya', [bx('Bahan'), bx('Bentuk baru', 'q', 'alat 1'), bx('Tersimpan', 'key', 'alat 2')], ['mengubah', 'menyimpan'])],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Radio kampus menyusun enam siaran berurutan. Tiap siaran bertopik kesehatan, pajak, atau pendidikan.\n- Siaran pertama dan keempat bertopik sama.\n- Tepat dua siaran bertopik pajak.\n- Dua siaran yang berurutan tidak boleh bertopik sama.\nSusunan topik yang memenuhi semua ketentuan adalah ....',
      o: ['kesehatan, pajak, pendidikan, kesehatan, pajak, pendidikan', 'pajak, kesehatan, pendidikan, pajak, kesehatan, pajak', 'pendidikan, pajak, kesehatan, pajak, pendidikan, kesehatan', 'kesehatan, pajak, pajak, kesehatan, pendidikan, kesehatan', 'pendidikan, kesehatan, pajak, pendidikan, kesehatan, pendidikan'],
      e: 'Susunan yang diawali "pajak, kesehatan" memuat tiga siaran pajak. Yang diawali "pendidikan, pajak" gagal karena siaran pertama dan keempat berbeda. Yang memuat "pajak, pajak" melanggar ketentuan ketiga. Yang diawali "pendidikan, kesehatan" hanya memuat satu siaran pajak.',
      t: 'Uji opsi, jangan menyusun sendiri. Mulai dari ketentuan yang paling cepat dilihat: siaran 1 = siaran 4, lalu hitung jumlah pajak.',
      st: ['Bandingkan siaran 1 dan 4 di tiap opsi, coret yang berbeda.', 'Hitung siaran pajak, coret yang bukan dua.', 'Cek apakah ada topik yang berdempetan.'],
      v: [{ k: 'slots', cap: 'Susunan yang lolos', items: ['kesehatan', 'pajak', 'pendidikan', 'kesehatan', 'pajak', 'pendidikan'].map((x, i) => bx(x, i % 3 ? '' : 'key', 'ke-' + (i + 1))) }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Arif, Bela, Candra, Dewi, Erna, dan Fauzan duduk mengelilingi meja bundar dengan jarak yang sama dan menghadap ke meja.\n- Arif duduk tepat di sebelah kiri Bela.\n- Candra berhadapan dengan Bela.\n- Dewi bersebelahan dengan Candra, tetapi tidak dengan Arif.\n- Erna tidak bersebelahan dengan Bela.\nSiapa yang duduk tepat di sebelah kanan Bela?',
      o: ['Fauzan', 'Arif', 'Dewi', 'Erna', 'Candra'],
      e: 'Beri nomor kursi 1 sampai 6 ke arah kanan. Bela di kursi 1, Arif di kursi 6 (kirinya), Candra di kursi 4 (seberangnya). Dewi di kursi 3 atau 5, tetapi kursi 5 bersebelahan dengan Arif, jadi Dewi di kursi 3. Erna tidak boleh di kursi 2, jadi Erna di kursi 5. Kursi 2 untuk Fauzan.',
      t: 'Letakkan orang yang paling sering disebut (Bela) di kursi 1, lalu urutkan kursi ke arah kanan. Seberang = tambah tiga kursi.',
      st: ['Taruh Bela di kursi 1.', 'Isi Arif (kursi 6) dan Candra (kursi 4).', 'Coba Dewi di kiri dan kanan Candra, coret yang dekat Arif.', 'Tempatkan Erna, lalu sisanya Fauzan.'],
      v: [{ k: 'slots', cap: 'Kursi 1 sampai 6 ke arah kanan (kursi 6 bertemu kursi 1)', items: [bx('Bela', '', '1'), bx('Fauzan', 'key', '2'), bx('Dewi', '', '3'), bx('Candra', '', '4'), bx('Erna', '', '5'), bx('Arif', '', '6')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Pembangunan taman terdiri atas enam tahap: Anggaran, Desain, Izin, Lelang, Sosialisasi, dan Survei.\n- Desain dikerjakan sesudah Survei.\n- Izin selesai sebelum Desain.\n- Sosialisasi dikerjakan sebelum Survei.\n- Anggaran dikerjakan sesudah Desain.\n- Lelang dikerjakan sesudah Anggaran.\nTahap yang pasti berada pada urutan keempat adalah ....',
      o: ['Desain', 'Survei', 'Izin', 'Anggaran', 'Sosialisasi'],
      e: 'Yang pasti sebelum Desain ada tiga: Survei, Izin, dan Sosialisasi. Yang pasti sesudahnya ada dua: Anggaran dan Lelang. Jadi Desain pasti keempat, walaupun urutan tiga tahap awal bisa berbeda.',
      t: 'Tidak perlu mencari urutan lengkap. Hitung saja berapa yang pasti di depan tahap itu: tiga di depan berarti urutan keempat.',
      v: [{ k: 'slots', cap: 'Letak tiap tahap', items: [bx('Survei, Izin, Sosialisasi', 'q', 'ke-1 sampai ke-3'), bx('Desain', 'key', 'ke-4'), bx('Anggaran', '', 'ke-5'), bx('Lelang', '', 'ke-6')] }],
    },
  ];

  // ---------- Numerik ----------
  const numerik = [
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Perkiraan terdekat dari hasil 802 × 63 ÷ 41 adalah ....',
      o: ['1.200', '1.000', '1.400', '1.600', '1.800'],
      e: 'Bulatkan: 800 × 60 ÷ 40 = 800 ÷ 40 × 60 = 20 × 60 = 1.200. Hasil sebenarnya sekitar 1.232, dan pilihan terdekatnya 1.200.',
      t: 'Bulatkan semuanya, lalu bagi dulu sebelum mengalikan: 800 ÷ 40 = 20. Lihat jarak antaropsi: di sini 200, jadi pembulatan kasar sudah aman.',
      v: [rantai('Bulatkan, bagi, lalu kali', [bx('800 ÷ 40'), bx(20), bx('1.200', 'key')], ['=', '× 60'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Setiap angka pada kolom Y diperoleh dari kolom X dengan aturan yang sama. Angka yang menggantikan tanda tanya adalah ....',
      fig: tabel([['X', 'Y'], [3, 11], [5, 27], [6, 38], [9, '?']]),
      o: ['83', '81', '79', '62', '99'],
      e: 'Y = X² + 2. Buktinya 3² + 2 = 11, 5² + 2 = 27, dan 6² + 2 = 38. Jadi 9² + 2 = 83.',
      t: 'Kalau Y naik jauh lebih cepat daripada X, bandingkan dengan kuadratnya: 9, 25, 36. Selisihnya selalu 2.',
      v: [rantai('Kuadratkan, lalu tambah 2', [bx(9), bx(81), bx(83, 'key')], ['dikuadratkan', '+ 2'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Dua kotak pertama memakai aturan yang sama dengan kotak ketiga. Angka yang menggantikan tanda tanya adalah ....',
      fig: baris([tabel([[6, 4], [5, 19]], 44), pisah, tabel([[7, 3], [8, 13]], 44), pisah, tabel([[9, 5], [12, '?']], 44)]),
      o: ['33', '45', '57', '26', '31'],
      e: 'Kanan bawah = kiri atas × kanan atas − kiri bawah. Kotak pertama 6 × 4 − 5 = 19. Kotak kedua 7 × 3 − 8 = 13. Kotak ketiga 9 × 5 − 12 = 33.',
      t: 'Mulai dari perkalian baris atas: 24, 21, 45. Bandingkan dengan angka yang dicari: 24 ke 19 kurang 5, dan 5 ada di kiri bawah.',
      st: ['Kalikan dua angka baris atas.', 'Cari selisihnya dengan angka kanan bawah.', 'Cocokkan selisih itu dengan angka kiri bawah.', 'Uji di kotak kedua, baru pakai di kotak ketiga.'],
      v: [rantai('Kotak ketiga', [bx('9 × 5'), bx(45), bx(33, 'key')], ['=', '− 12'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Pada tiap baris, angka ketiga diperoleh dari dua angka sebelumnya dengan aturan yang sama. Angka yang menggantikan tanda tanya adalah ....',
      fig: tabel([[4, 6, '?'], [5, 3, 20], [7, 8, 63]]),
      o: ['28', '24', '30', '34', '22'],
      e: 'Angka ketiga = angka pertama × angka kedua + angka pertama. Baris kedua 5 × 3 + 5 = 20. Baris ketiga 7 × 8 + 7 = 63. Baris pertama 4 × 6 + 4 = 28.',
      t: 'Cari aturannya dari baris yang lengkap. Perhatikan 20 dan 63 habis dibagi angka pertamanya: 20 ÷ 5 = 4 (3 + 1) dan 63 ÷ 7 = 9 (8 + 1). Jadi 4 × 7 = 28.',
      st: ['Tutup baris yang memuat tanda tanya.', 'Kalikan dua angka pertama, lalu lihat kurangnya berapa.', 'Uji aturan itu pada baris lengkap yang lain.', 'Terapkan pada baris yang ditanya.'],
      v: [rantai('Baris pertama', [bx('4 × 6'), bx(24), bx(28, 'key')], ['=', '+ 4'])],
    },
    pasangan('Sebuah percetakan mencatat banyak dus dikali isi tiap dus. Pasangan yang jumlah bukunya sama adalah ....',
      [kali(48, 225, 60, 180), kali(36, 150, 45, 130), kali(64, 125, 50, 150), kali(72, 135, 81, 125), kali(56, 175, 49, 210)],
      'Bandingkan perubahannya. 48 ke 60 naik 5/4 kali. Supaya hasilnya sama, 225 harus menjadi 4/5-nya: 225 ÷ 5 × 4 = 180, cocok.',
      ['Lihat angka depan: berapa kali naiknya?', 'Angka belakang harus turun dengan kebalikannya.', 'Kalau cocok, itulah pasangannya.']),
    pasangan('Pasangan operasi hitung yang hasilnya sama adalah ....',
      [kali(36, 45, 27, 60), bagi(1512, 36, 1764, 49), bagi(2160, 48, 1980, 45), kali(28, 55, 35, 42), bagi(1350, 27, 1472, 32)],
      'Perkalian: 36 ke 27 menjadi 3/4-nya, 45 ke 60 menjadi 4/3-nya, jadi hasilnya sama. Pembagian: hitung sisi kiri, lalu kalikan dengan pembagi kanan (42 × 49 bukan 1.764).',
      ['Pisahkan opsi perkalian dan pembagian.', 'Untuk perkalian, bandingkan kelipatannya.', 'Untuk pembagian, balik menjadi perkalian.']),
    pasangan('Pasangan hitungan yang nilainya sama adalah ....',
      [persen(40, 315, 3, 7, 294), persen(15, 360, 2, 9, 234), persen(65, 180, 5, 8, 184), persen(35, 260, 3, 4, 124), persen(55, 140, 4, 5, 95)],
      'Persen: cari 10% dulu. 10% × 315 = 31,5, kali 4 = 126. Pecahan: bagi dulu, 294 ÷ 7 = 42, kali 3 = 126.',
      ['Hitung sisi persen lewat 10% atau 5%.', 'Hitung sisi pecahan: bagi penyebut, lalu kali pembilang.', 'Berhenti saat ada yang sama.']),
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Sebuah tangki berisi air 20% dari kapasitasnya. Setelah ditambah 360 liter, isinya menjadi 50%. Berapa liter air yang diperlukan untuk menaikkan isi tangki dari 20% menjadi 85%?',
      o: ['780 liter', '420 liter', '600 liter', '1.020 liter', '1.200 liter'],
      e: 'Kenaikan 20% ke 50% adalah 30%, setara 360 liter. Jadi 10% = 120 liter. Kenaikan 20% ke 85% adalah 65%, yaitu 6,5 × 120 = 780 liter.',
      t: 'Cari nilai 10% dari selisih persennya. Yang ditanya kenaikan dari 20%, bukan dari 50% (420 liter) dan bukan isi totalnya (1.020 liter).',
      v: [rantai('Lewat nilai 10%', [bx('360 liter', '', '30%'), bx('120 liter', '', '10%'), bx('780 liter', 'key', '65%')], ['÷ 3', '× 6,5'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Sebuah kantor membeli kotak untuk menyimpan 150 map. Semua map harus tertampung, dan sisa tempat kosong tidak boleh lebih dari 10 map. Pilihan yang memenuhi syarat dengan biaya paling rendah adalah ....',
      fig: tabel([['Kotak', 'Kapasitas', 'Harga'], ['P', '25 map', 'Rp18.000'], ['Q', '30 map', 'Rp21.000'], ['R', '40 map', 'Rp27.000'], ['S', '60 map', 'Rp42.000']], 92),
      o: ['1 kotak Q dan 3 kotak R', '1 kotak P dan 3 kotak R', '5 kotak Q', '4 kotak R', '1 kotak P, 2 kotak R, dan 1 kotak S'],
      e: '1 Q + 3 R: 150 map, Rp102.000 (memenuhi). 1 P + 3 R: 145 map, tidak cukup walaupun hanya Rp99.000. 5 Q: 150 map, Rp105.000. 4 R: 160 map, Rp108.000. 1 P + 2 R + 1 S: 165 map, tempat kosongnya 15. Yang termurah di antara yang memenuhi adalah 1 Q + 3 R.',
      t: 'Hitung kapasitas dulu, baru harga. Dua opsi langsung gugur (145 dan 165), jadi harga cukup dihitung untuk tiga opsi. Opsi termurah sering sengaja dibuat tidak memenuhi syarat.',
      st: ['Hitung kapasitas tiap opsi.', 'Coret yang kurang dari 150 atau lebih dari 160.', 'Hitung harga opsi yang tersisa.', 'Pilih yang paling murah.'],
      v: [{ k: 'check', cap: 'Kapasitas 150 sampai 160?', items: [{ ok: true, t: '1 Q + 3 R: 150 map, Rp102.000' }, { ok: false, t: '1 P + 3 R: 145 map' }, { ok: true, t: '5 Q: 150 map, Rp105.000' }, { ok: true, t: '4 R: 160 map, Rp108.000' }, { ok: false, t: '1 P + 2 R + 1 S: 165 map' }] }],
    },
    cukup('Berapakah nilai 4a − 6b?\n(1) a + b = 9\n(2) 10a − 15b = 35', 1,
      'Pernyataan (1) punya banyak pasangan a dan b, jadi nilainya berubah-ubah. Pernyataan (2): dibagi 5 menjadi 2a − 3b = 7, lalu dikali 2 menjadi 4a − 6b = 14 (cukup).',
      'Bandingkan perbandingan angkanya: 4 : 6 sama dengan 10 : 15. Kalau sama, bentuk yang ditanya langsung ketemu tanpa mencari a dan b.',
      [[false, 'a dan b bisa bermacam-macam'], [true, '4a − 6b = 35 ÷ 5 × 2 = 14']]),
    Object.assign(cukup('Rani dan Seno memindai arsip dengan kecepatan tetap seperti pada tabel. Berapa jam Seno bekerja?\n(1) Jumlah berkas yang dipindai keduanya 186.\n(2) Rani bekerja selama 3 jam.', 2,
      'Pernyataan (1) memuat dua hal yang belum diketahui, yaitu jam Rani dan jam Seno. Pernyataan (2) tidak menyebut pekerjaan Seno. Digabung: Rani 3 × 30 = 90 berkas, Seno 186 − 90 = 96 berkas, jadi 96 ÷ 24 = 4 jam.',
      'Tulis yang belum diketahui: jam Rani dan jam Seno. (1) menghubungkan keduanya, (2) memberi salah satunya. Baru cukup kalau bersama.',
      [[false, 'jam Rani belum diketahui'], [false, 'tidak ada data Seno'], [true, '(186 − 90) ÷ 24 = 4 jam']]), { fig: tabel([['Pegawai', 'Kecepatan'], ['Rani', '30 berkas/jam'], ['Seno', '24 berkas/jam']], 116) }),
    Object.assign(cukup('Tim A dan Tim B mengerjakan pekerjaan yang sama banyak. Kecepatan kerja setiap petugas sama. Apakah Tim B selesai dalam waktu paling lama 10 hari?\n(1) Tim B terdiri atas 20 petugas.\n(2) Jumlah petugas Tim B lebih dari satu setengah kali jumlah petugas Tim A.', 3,
      'Pekerjaannya 12 × 15 = 180 hari-orang. Supaya selesai paling lama 10 hari, Tim B butuh paling sedikit 18 petugas. Pernyataan (1): 20 petugas, selesai 9 hari, jawabannya "ya". Pernyataan (2): lebih dari 1,5 × 12 = 18 petugas, jawabannya juga pasti "ya". Masing-masing cukup.',
      'Soal "apakah" tidak perlu angka pasti, cukup jawaban ya atau tidak yang pasti. Cari dulu batasnya: 180 ÷ 10 = 18 petugas.',
      [[true, '20 petugas, 9 hari, pasti ya'], [true, 'lebih dari 18 petugas, pasti ya']]), { fig: tabel([['Tim', 'Petugas', 'Lama'], ['A', '12 orang', '15 hari'], ['B', '?', '?']], 84) }),
    cukup('Aula Melati memiliki 24 baris dengan 15 kursi tiap baris. Aula Kenanga memiliki m baris dengan n kursi tiap baris. Berapa jumlah kursi di Aula Kenanga?\n(1) Aula Kenanga memiliki 6 baris lebih sedikit daripada Aula Melati.\n(2) Perbandingan kursi tiap baris di Aula Melati dan Aula Kenanga adalah 3 : 4.', 2,
      'Pernyataan (1) hanya memberi m = 18. Pernyataan (2) hanya memberi n = 15 ÷ 3 × 4 = 20. Jumlah kursi m × n baru diketahui kalau keduanya dipakai: 18 × 20 = 360.',
      'Yang ditanya hasil kali m × n. Satu pernyataan memberi m, satunya memberi n, jadi harus digabung.',
      [[false, 'hanya m = 18'], [false, 'hanya n = 20'], [true, '18 × 20 = 360 kursi']]),
    cukup('Berapa karung beras yang disimpan Koperasi Tani?\n(1) Koperasi Nelayan menyimpan 340 karung beras.\n(2) Koperasi Tani menyimpan paling sedikit 120 karung lebih banyak daripada Koperasi Nelayan.', 4,
      'Digabung pun hasilnya hanya "paling sedikit 460 karung". Isinya bisa 460, 500, atau lebih, jadi jumlah pastinya tidak dapat ditentukan.',
      'Waspadai kata "paling sedikit", "lebih dari", dan "kurang dari". Kata itu memberi batas, bukan angka pasti. Kalau yang ditanya "berapa", belum cukup.',
      [[false, 'tidak menyebut Koperasi Tani'], [false, 'hanya batas bawah'], [false, 'paling sedikit 460, bukan angka pasti']]),
    cukup('Berapa harga 2 tiket dewasa dan 2 tiket anak?\n(1) Harga 5 tiket dewasa dan 5 tiket anak adalah Rp400.000.\n(2) Tiket dewasa Rp20.000 lebih mahal daripada tiket anak.', 0,
      'Pernyataan (1): 1 dewasa + 1 anak = Rp400.000 ÷ 5 = Rp80.000, jadi 2 + 2 tiket = Rp160.000 (cukup). Pernyataan (2) hanya memberi selisih, sedangkan harga masing-masing bisa berapa saja.',
      'Harga satuan tidak perlu dicari. Anggap satu dewasa dan satu anak sebagai satu paket: 5 paket Rp400.000, jadi 2 paket Rp160.000.',
      [[true, '5 paket Rp400.000, 2 paket Rp160.000'], [false, 'hanya selisih harga']]),
    cukup('Apakah bilangan bulat positif n habis dibagi 12?\n(1) n habis dibagi 6.\n(2) n habis dibagi 8.', 2,
      'Pernyataan (1): n = 6 tidak habis dibagi 12, tetapi n = 12 habis. Pernyataan (2): n = 8 tidak, tetapi n = 24 habis. Digabung, n kelipatan 24 (KPK dari 6 dan 8), jadi pasti habis dibagi 12.',
      'Uji tiap pernyataan dengan dua angka. Kalau jawabannya bisa "ya" dan bisa "tidak", belum cukup. Untuk gabungan, pakai KPK.',
      [[false, '6 tidak, 12 ya'], [false, '8 tidak, 24 ya'], [true, 'kelipatan 24, pasti ya']]),
  ];

  // ---------- Figural ----------
  const PUTAR90 = [2, 5, 8, 1, 4, 7, 0, 3, 6]; // petak i pindah ke PUTAR90[i], searah jarum jam
  const urutkan = (a) => a.slice().sort((x, y) => x - y);
  const cw = (c, n = 1) => { let h = c; for (let i = 0; i < n; i++) h = h.map((x) => PUTAR90[x]); return urutkan(h); };
  const cermin = (c) => urutkan(c.map((x) => Math.floor(x / 3) * 3 + 2 - (x % 3)));
  const TEPI = [0, 1, 2, 5, 8, 7, 6, 3]; // petak tepi searah jarum jam mulai dari kiri atas
  const ular = (mulai, n) => ({ c: urutkan(Array.from({ length: n }, (_, i) => TEPI[(mulai + i) % 8])) });
  const BM = 'FIGURAL - MATRIKS', QM = 'Perhatikan matriks gambar berikut. Gambar manakah yang menggantikan tanda tanya?';
  const matriks = (sel, salah, e, t, st) => soalGambar(BM, QM, kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), tanya(54)]), [sel[8], ...salah], e, t, st, kisi([...sel.slice(0, 8).map((s) => gambar(s, 54)), cincin(gambar(sel[8], 54))]));

  const A1 = [0, 1, 4, 5], D1 = [0, 3, 5, 6, 7], K1 = cw(D1, 3);
  const F = [1, 2, 3, 4, 7];
  const LING = ['segitiga', 'persegi', 'lingkaran', 'lingkaran hitam'];
  const geser = (a, n) => a.map((_, i) => a[(i + n) % 4]);
  const figural = [
    serial(deret5((i) => ular(i * 2, i + 1)), [ular(0, 4), ular(1, 5), ular(7, 5), ular(2, 5)],
      'Ada dua aturan. Jumlah petak hitam bertambah satu: 1, 2, 3, 4, lalu 5. Petak pertamanya maju dua petak searah jarum jam di tepi: kiri atas, kanan atas, kanan bawah, kiri bawah, lalu kembali ke kiri atas. Jadi gambar kelima berisi lima petak mulai dari kiri atas searah jarum jam.',
      'Hitung petaknya dulu: opsi yang bukan 5 petak langsung gugur. Setelah itu cek dari sudut mana rangkaiannya dimulai.',
      ['Hitung petak hitam di tiap gambar.', 'Coret opsi yang jumlahnya salah.', 'Tandai petak awal tiap gambar, lalu lihat perpindahannya.', 'Pilih opsi yang petak awalnya cocok.'], ['+1 petak', '+1 petak', '+1 petak', '+1 petak']),
    serial(deret5((i) => ({ b: i % 2 ? 'lingkaran' : 'segitiga', isi: i % 3 === 2, g: i + 1 })), [{ b: 'lingkaran' }, { isi: true }, { g: 4 }, { b: 'lingkaran', isi: true, g: 4 }],
      'Ada tiga aturan. Bentuk bergantian segitiga dan lingkaran, jadi gambar kelima segitiga. Isinya berulang tiap tiga gambar: kosong, kosong, berisi, kosong, lalu kosong. Garis kecil bertambah satu, jadi menjadi 5.',
      'Pecah menjadi tiga pertanyaan kecil: bentuknya apa, isinya apa, garisnya berapa. Coret opsi setelah tiap jawaban.',
      ['Tentukan bentuk gambar kelima.', 'Tentukan kosong atau berisi (berulang tiap tiga).', 'Hitung garis kecilnya.'], ['3 aturan', '3 aturan', '3 aturan', '3 aturan']),
    soalGambar('FIGURAL - ANALOGI', 'Gambar pertama berhubungan dengan gambar kedua, seperti gambar ketiga dengan gambar keempat. Gambar manakah yang menggantikan tanda tanya?',
      baris([gambar({ c: A1 }), panah(), gambar({ c: cw(A1) }), pisah, tanya(), panah(), gambar({ c: D1 })]),
      [{ c: K1 }, { c: cw(D1) }, { c: cw(D1, 2) }, { c: cermin(K1) }, { c: cermin(D1) }],
      'Gambar kedua adalah gambar pertama yang diputar 90° searah jarum jam. Gambar keempat juga hasil putaran itu, jadi gambar ketiga diperoleh dengan memutar gambar keempat 90° berlawanan arah jarum jam.',
      'Kalau yang hilang gambar sebelum perubahan, kerjakan mundur: arah putarnya dibalik. Jebakannya adalah memutar searah jarum jam lagi.',
      ['Tentukan putaran dari gambar 1 ke 2.', 'Sadari yang ditanya gambar sebelum diputar.', 'Putar gambar 4 ke arah sebaliknya.', 'Cocokkan satu petak sudut yang mudah dikenali.'],
      baris([gambar({ c: A1 }, 52), panah('90°'), gambar({ c: cw(A1) }, 52), pisah, cincin(gambar({ c: K1 }, 52)), panah('90°'), gambar({ c: D1 }, 52)])),
    analogi({ p: 0, t: 1, o: 4 }, (s) => ({ p: putar(s.p, 2), t: putar(s.t, -1), o: putar(s.o, 3) }), { p: 5, t: 7, o: 2 },
      [{ p: 7, t: 0, o: 5 }, { p: 3, t: 6, o: 5 }, { p: 7, t: 6, o: 7 }, { p: 5, t: 6, o: 5 }],
      'Tiap benda punya perubahan sendiri. Panah berputar 90° searah jarum jam: kiri bawah menjadi kiri atas. Titik hitam mundur 45°: kiri atas menjadi kiri. Titik putih maju 135°: kanan menjadi kiri bawah.',
      'Kerjakan satu benda, coret opsi, baru benda berikutnya. Setelah panah dicek, dua opsi sudah gugur.',
      ['Bandingkan panah di gambar 1 dan 2, terapkan pada gambar 3.', 'Coret opsi yang panahnya salah.', 'Ulangi untuk titik hitam, lalu titik putih.'], 'tiga benda, tiga aturan'),
    beda([{ k: [LING[1], LING[0], LING[2], LING[3]] }, ...[0, 1, 2, 3].map((n) => ({ k: geser(LING, n) }))],
      'Pada empat gambar, urutan searah jarum jam selalu segitiga, persegi, lingkaran putih, lingkaran hitam. Pada satu gambar urutannya segitiga, lingkaran putih, lingkaran hitam, persegi.',
      'Mulai selalu dari segitiga, lalu baca searah jarum jam. Letak awalnya boleh berbeda, yang penting urutannya.',
      ['Cari segitiga di tiap gambar.', 'Baca bentuk berikutnya searah jarum jam.', 'Pilih gambar yang urutannya berbeda.']),
    beda([{ c: cermin(F) }, ...[0, 1, 2, 3].map((n) => ({ c: cw(F, n) }))],
      'Empat gambar adalah pola yang sama dan hanya diputar 90°, 180°, atau 270°. Satu gambar adalah pantulan cerminnya, sehingga tidak bisa disamakan dengan putaran apa pun.',
      'Cari petak yang menonjol ke samping, lalu lihat menonjolnya ke kiri atau ke kanan dari batang tiga petak. Yang arahnya terbalik adalah hasil cermin.',
      ['Temukan garis tiga petak yang lurus.', 'Putar di pikiran sampai garis itu tegak.', 'Bandingkan letak dua petak lainnya.', 'Pilih yang terbalik.']),
    matriks([['segitiga', 'segitiga'], ['segitiga', 'persegi'], ['persegi', 'persegi'], ['segitiga', 'segilima'], ['persegi', 'segilima'], ['segilima', 'segilima'], ['persegi', 'segienam'], ['segilima', 'segienam'], ['segienam', 'segienam']].map(([b, d]) => ({ b, isi: false, d })),
      [{ b: 'segienam', isi: false, d: 'segilima' }, { b: 'persegi', isi: false, d: 'segienam' }, { b: 'segitiga', isi: false, d: 'segienam' }, { b: 'segilima', isi: false, d: 'segilima' }],
      'Jumlahkan sisi bentuk luar dan dalam. Baris pertama 6, 7, 8. Baris kedua 8, 9, 10. Baris ketiga 10, 11, jadi berikutnya 12: segienam di dalam segienam (6 + 6).',
      'Kalau bentuknya campur aduk tanpa putaran yang jelas, hitung jumlah sisinya. Opsi lain di sini berjumlah 11, 10, 9, dan 10.',
      ['Hitung sisi luar + dalam pada baris pertama.', 'Pastikan baris kedua juga naik satu.', 'Hitung jumlah yang dibutuhkan baris ketiga.', 'Pilih opsi yang jumlah sisinya 12.']),
    matriks([[0, 3], [5, 0], [3, 6]].flatMap(([p, t]) => [{ p, t }, { p: putar(p, 2), t }, { p: putar(p, 2), t: putar(t, -2) }]),
      [{ p: 5, t: 6 }, { p: 7, t: 4 }, { p: 3, t: 4 }, { p: 5, t: 0 }],
      'Baca tiap baris. Dari kolom 1 ke 2 hanya panah yang berputar 90° searah jarum jam. Dari kolom 2 ke 3 hanya titik yang mundur 90°. Baris ketiga: panah tetap ke kiri bawah, dan titik pindah dari kiri ke bawah.',
      'Pada setiap langkah, tanyakan dulu "apa yang diam?". Di langkah terakhir panahnya diam, jadi opsi dengan panah berbeda langsung gugur.',
      ['Bandingkan kolom 1 dan 2: apa yang berubah?', 'Bandingkan kolom 2 dan 3: apa yang berubah?', 'Uji pada baris kedua.', 'Terapkan pada baris ketiga.']),
    matriks([[0, 4, 8], [0, 2, 6, 8], [1, 3, 4, 5, 7], [0, 2, 4, 6, 8], [1, 3, 5], [1, 3, 5, 7], [0, 1, 7, 8], [0, 1, 4, 7, 8], [2, 4, 6]].map((c) => ({ c })),
      [{ c: [3, 5] }, { c: [0, 1, 3, 4] }, { c: [0, 1, 2, 4, 7] }, { c: [0, 1, 2, 6, 7, 8] }],
      'Tiap baris memuat gambar dengan 3, 4, dan 5 petak hitam dalam urutan bebas. Baris pertama 3, 4, 5. Baris kedua 5, 3, 4. Baris ketiga 4, 5, jadi yang kurang adalah gambar dengan 3 petak hitam.',
      'Kalau posisinya tampak acak, berhenti mencari putaran dan hitung petaknya. Setiap baris berisi jumlah yang sama, hanya urutannya berbeda.',
      ['Hitung petak hitam pada dua baris pertama.', 'Lihat bahwa kumpulannya sama: 3, 4, 5.', 'Cari jumlah yang belum ada di baris ketiga.']),
  ];

  const semua = [...verbal, ...numerik, ...figural].map((x) => Object.assign({ k: 0 }, x));
  // Latihan pendek (21 soal): 3 verbal, 13 numerik, 5 figural, seperti paket lain.
  const PENDEK = [0, 3, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 23, 24, 26, 28, 30, 32, 33];
  root.TIU_KHUSUS[7] = { semua, pendek: PENDEK };
})(window);
