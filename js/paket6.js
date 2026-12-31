// TIU Paket 6 (35 soal): tipe campuran dari kisi-kisi 2026 dan pola tryout terbaru.
// Opsi pertama selalu kunci, kecuali soal dengan fixed: true. Semua kunci dihitung ulang di tes/paket6.js.
(function (root) {
  const bx = (t, c, s) => ({ t: String(t), c, s });
  const rantai = (cap, items, arr) => ({ k: 'chain', cap, items, arr });
  const LAMA = ' Catatan: tipe ini tidak tercantum di kisi-kisi 2026, tetapi masih muncul di tryout.';

  // ---------- Verbal ----------
  const verbal = [
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Semua petugas lapangan membawa alat pelindung. Tidak ada tamu yang membawa alat pelindung. Sebagian peserta kunjungan adalah tamu. Simpulan yang pasti benar adalah ....',
      o: ['Sebagian peserta kunjungan bukan petugas lapangan.', 'Semua peserta kunjungan bukan petugas lapangan.', 'Sebagian peserta kunjungan membawa alat pelindung.', 'Semua yang membawa alat pelindung adalah petugas lapangan.', 'Sebagian petugas lapangan adalah tamu.'],
      e: 'Tamu tidak membawa alat pelindung, sedangkan semua petugas lapangan membawanya. Jadi tamu pasti bukan petugas lapangan. Karena sebagian peserta adalah tamu, sebagian peserta pasti bukan petugas lapangan. Peserta yang bukan tamu tidak diketahui, jadi "semua peserta" terlalu jauh.',
      t: 'Sambungkan lewat unsur yang sama (alat pelindung): tamu → tanpa alat → bukan petugas. Premis terakhir memakai "sebagian", jadi simpulannya juga "sebagian".',
      v: [rantai('Dari tamu ke simpulan', [bx('Sebagian peserta'), bx('Tamu'), bx('Tanpa alat pelindung'), bx('Bukan petugas lapangan', 'key')], ['adalah', 'pasti', 'pasti'])],
    },
    {
      bab: 'VERBAL - SILOGISME',
      q: 'Jika hujan deras turun, jalur pendakian ditutup. Jika jalur pendakian ditutup, uang tiket dikembalikan. Hari ini uang tiket tidak dikembalikan. Simpulan yang pasti benar adalah ....',
      o: ['Hari ini hujan deras tidak turun dan jalur pendakian tidak ditutup.', 'Hari ini hujan deras turun, tetapi jalur pendakian tidak ditutup.', 'Hari ini jalur pendakian ditutup karena alasan selain hujan deras.', 'Hari ini hujan deras turun, tetapi uang tiket belum sempat dikembalikan.', 'Hari ini hujan deras tidak turun, tetapi jalur pendakian ditutup.'],
      e: 'Mundur dari fakta terakhir. Uang tidak dikembalikan, jadi jalur tidak ditutup. Jalur tidak ditutup, jadi hujan deras tidak turun. Keduanya memakai kontraposisi.',
      t: 'Kalau faktanya menyangkal ujung rantai, jalan mundur: bukan C → bukan B → bukan A.',
      v: [rantai('Aturan', [bx('Hujan deras'), bx('Jalur ditutup'), bx('Uang kembali')], ['maka', 'maka']), rantai('Dibaca mundur', [bx('Uang tidak kembali', 'q'), bx('Jalur tidak ditutup', 'key'), bx('Tidak hujan deras', 'key')], ['maka', 'maka'])],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Enam pegawai (Ani, Bayu, Citra, Dodi, Eka, Fajar) presentasi bergiliran dari urutan 1 sampai 6.\n- Citra tampil pertama atau terakhir.\n- Fajar tampil tepat sebelum Citra.\n- Dodi tampil pada urutan keempat.\n- Bayu tampil tepat sesudah Eka.\n- Ani tidak tampil pertama.\nSiapa yang tampil pada urutan ketiga?',
      o: ['Ani', 'Bayu', 'Eka', 'Fajar', 'Citra'],
      e: 'Fajar tepat sebelum Citra, jadi Citra tidak mungkin pertama: Citra ke-6 dan Fajar ke-5. Dodi ke-4. Sisa urutan 1, 2, 3 untuk Ani dan pasangan Eka-Bayu. Ani bukan pertama, jadi Eka ke-1, Bayu ke-2, Ani ke-3.',
      t: 'Isi dulu yang pasti (Dodi ke-4), lalu ujungnya (Citra ke-6, Fajar ke-5). Pasangan yang berdempetan dipasang terakhir.',
      v: [{ k: 'slots', cap: 'Urutan tampil', items: [bx('Eka', '', 'ke-1'), bx('Bayu', '', 'ke-2'), bx('Ani', 'key', 'ke-3'), bx('Dodi', '', 'ke-4'), bx('Fajar', '', 'ke-5'), bx('Citra', '', 'ke-6')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Enam orang (P, Q, R, S, T, U) duduk mengelilingi meja bundar dengan jarak yang sama.\n- P berhadapan dengan S.\n- Q duduk tepat di antara P dan R.\n- T tidak bersebelahan dengan P.\nSiapa yang duduk berhadapan dengan Q?',
      o: ['T', 'U', 'R', 'S', 'P'],
      e: 'Beri nomor kursi 1 sampai 6. P di kursi 1, S di kursi 4 (berhadapan). Q di antara P dan R, jadi Q di kursi 2 dan R di kursi 3. Tersisa kursi 5 dan 6. Kursi 6 bersebelahan dengan P, jadi T di kursi 5 dan U di kursi 6. Kursi 2 berhadapan dengan kursi 5, yaitu T.',
      t: 'Pada meja enam kursi, yang berhadapan selisihnya tiga kursi. Tempatkan satu orang di kursi 1, lalu isi sisanya. Arah putarnya tidak mengubah jawaban.',
      v: [{ k: 'slots', cap: 'Kursi 1 sampai 6 (kursi 6 kembali bertemu kursi 1)', items: [bx('P', '', '1'), bx('Q', 'q', '2'), bx('R', '', '3'), bx('S', '', '4'), bx('T', 'key', '5'), bx('U', '', '6')] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Tim tiga orang dipilih dari Gita, Hadi, Indra, Joko, dan Kirana.\n- Jika Gita dipilih, Hadi juga harus dipilih.\n- Indra dan Joko tidak boleh dipilih bersama.\n- Kirana hanya boleh dipilih jika Joko dipilih.\nSusunan tim yang memenuhi semua syarat adalah ....',
      o: ['Gita, Hadi, Indra', 'Gita, Joko, Kirana', 'Hadi, Indra, Joko', 'Hadi, Indra, Kirana', 'Gita, Indra, Kirana'],
      e: 'Gita, Joko, Kirana gagal karena Gita tanpa Hadi. Hadi, Indra, Joko gagal karena Indra bersama Joko. Hadi, Indra, Kirana gagal karena Kirana tanpa Joko. Gita, Indra, Kirana gagal karena Gita tanpa Hadi dan Kirana tanpa Joko. Yang lolos hanya Gita, Hadi, Indra.',
      t: 'Jangan menyusun tim dari nol. Ambil satu syarat, coret semua opsi yang melanggarnya, lalu lanjut ke syarat berikutnya.',
      st: ['Syarat Gita: coret opsi yang memuat Gita tanpa Hadi.', 'Syarat Indra dan Joko: coret opsi yang memuat keduanya.', 'Syarat Kirana: coret opsi yang memuat Kirana tanpa Joko.', 'Opsi yang tersisa adalah jawabannya.'],
      v: [{ k: 'check', cap: 'Cek tiap tim', items: [{ ok: true, t: 'Gita, Hadi, Indra: semua syarat terpenuhi' }, { ok: false, t: 'Gita, Joko, Kirana: Hadi tidak ada' }, { ok: false, t: 'Hadi, Indra, Joko: Indra dan Joko bersama' }, { ok: false, t: 'Hadi, Indra, Kirana: Joko tidak ada' }, { ok: false, t: 'Gita, Indra, Kirana: Hadi dan Joko tidak ada' }] }],
    },
    {
      bab: 'VERBAL - ANALITIS',
      q: 'Rudi, Sinta, Tono, dan Umi bertugas di empat kota berbeda: Medan, Palu, Solo, dan Ambon.\n- Rudi tidak bertugas di Medan maupun Palu.\n- Sinta bertugas di Palu atau Solo.\n- Tono tidak bertugas di Medan.\nJika Tono bertugas di Ambon, pernyataan yang pasti benar adalah ....',
      o: ['Sinta di Palu dan Umi di Medan', 'Sinta di Solo dan Umi di Medan', 'Sinta di Palu dan Rudi di Medan', 'Rudi di Solo dan Umi di Palu', 'Rudi di Palu dan Sinta di Solo'],
      e: 'Tono di Ambon, jadi Rudi yang hanya bisa di Solo atau Ambon pasti di Solo. Sinta tinggal Palu. Kota yang tersisa untuk Umi adalah Medan.',
      t: 'Buat tabel orang dan kota. Mulai dari informasi "jika", lalu cari orang yang pilihannya tinggal satu.',
      v: [{ k: 'slots', cap: 'Hasil penempatan', items: [bx('Ambon', '', 'Tono'), bx('Solo', '', 'Rudi'), bx('Palu', 'key', 'Sinta'), bx('Medan', 'key', 'Umi')] }],
    },
    {
      bab: 'VERBAL - PENALARAN INDUKTIF',
      q: 'Lima kelurahan memasang jadwal pengangkutan sampah di tiap gang, dan dalam enam bulan tumpukan sampah liar di kelimanya berkurang. Pada masa yang sama, dua kelurahan tetangga yang tidak memasang jadwal tidak mengalami perubahan. Simpulan induktif yang paling kuat adalah ....',
      o: ['Memasang jadwal kemungkinan membantu mengurangi sampah liar di kelurahan yang serupa.', 'Memasang jadwal pasti menghilangkan sampah liar di setiap kelurahan yang mencobanya.', 'Sampah liar hanya disebabkan oleh warga yang tidak mengetahui jadwal pengangkutan.', 'Dua kelurahan tetangga itu tidak akan pernah berhasil mengurangi sampah liarnya.', 'Perubahan di lima kelurahan itu tidak ada kaitannya dengan pemasangan jadwal.'],
      e: 'Lima kasus yang sama-sama membaik, ditambah dua pembanding yang tidak berubah, menguatkan dugaan bahwa jadwal membantu. Buktinya tetap terbatas, jadi simpulannya berupa kemungkinan untuk kelurahan yang serupa.',
      t: 'Adanya kelompok pembanding membuat dugaan lebih kuat, tetapi tetap "kemungkinan". Coret "pasti", "hanya", dan "tidak akan pernah".',
      v: [rantai('Dari kasus ke simpulan', [bx('5 kelurahan berjadwal: berkurang'), bx('2 tanpa jadwal: tetap'), bx('Jadwal kemungkinan membantu', 'key')], ['dibanding', 'jadi'])],
    },
    {
      bab: 'VERBAL - ANALOGI',
      q: 'REM : LAJU = ....',
      o: ['Peredam : bunyi', 'Bensin : mesin', 'Lampu : terang', 'Pedal : sepeda', 'Kompas : arah'],
      e: 'Rem berfungsi mengurangi laju. Peredam berfungsi mengurangi bunyi. Lampu justru menghasilkan terang, pedal adalah bagian sepeda, dan kompas menunjukkan arah.' + LAMA,
      t: 'Buat kalimat yang spesifik: "rem gunanya mengurangi laju". Kalimat "rem berhubungan dengan laju" terlalu longgar dan membuat semua opsi tampak cocok.',
      v: [rantai('Hubungan pasangan pertama', [bx('REM'), bx('LAJU')], ['mengurangi']), rantai('Pasangan yang sama', [bx('Peredam', 'key'), bx('bunyi', 'key')], ['mengurangi'])],
    },
  ];

  // ---------- Numerik ----------
  const PK = 'NUMERIK - PERBANDINGAN KUANTITATIF';
  const rb = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  // Pasangan hitungan: isi = [teks kiri, hasil kiri, teks kanan, hasil kanan]; baris pertama kuncinya.
  function pasangan(q, isi, t, st) {
    return {
      bab: PK, q, t, st,
      o: isi.map((x) => `${x[0]} dan ${x[2]}`),
      e: 'Hitung kedua sisi tiap opsi, lalu cari yang hasilnya sama persis.\n' + isi.map((x, i) => `Opsi ${i ? i : '(kunci)'}: ${x[0]} = ${rb(x[1])} dan ${x[2]} = ${rb(x[3])} (${x[1] === x[3] ? 'sama' : 'tidak sama'})`).join('\n'),
      v: [rantai('Kunci: kedua hitungan bertemu di angka yang sama', [bx(isi[0][0]), bx(rb(isi[0][1]), 'key'), bx(isi[0][2])], ['hasilnya', 'hasilnya'])],
    };
  }
  const bagi = (a, b, c, d) => [`${rb(a)} ÷ ${b}`, a / b, `${rb(c)} ÷ ${d}`, c / d];
  const kali = (a, b, c, d) => [`${a} × ${b}`, a * b, `${c} × ${d}`, c * d];
  const persen = (p, a, n, d, b) => [`${p}% × ${a}`, (p * a) / 100, `${n}/${d} × ${b}`, (n * b) / d];

  const CUKUP = [
    'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
    'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
    'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
    'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA juga cukup untuk menjawab pertanyaan.',
    'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
  ];
  const cukup = (q, k, e, t, cek) => ({
    bab: PK + ' (DATA CUKUP)', q: q + '\nPilihlah informasi yang cukup untuk menjawab pertanyaan.', o: CUKUP, k, fixed: true, e: e + LAMA, t,
    v: [{ k: 'check', cap: 'Cek satu per satu', items: cek.map(([ok, x], i) => ({ ok, t: ['Pernyataan (1) sendiri', 'Pernyataan (2) sendiri', 'Gabungan (1) + (2)'][i] + ': ' + x })) }],
  });
  const banding = (a, b) => [`${a} > ${b}`, `${a} < ${b}`, `${a} = ${b}`, `${a} = 2${b}`, `Hubungan ${a} dan ${b} tidak dapat ditentukan`];

  const numerik = [
    pasangan('Sebuah gudang membagi kaleng ke rak. Pasangan pembagian yang menghasilkan jumlah kaleng per rak yang sama adalah ....',
      [bagi(1344, 42, 1184, 37), bagi(1152, 36, 1254, 38), bagi(1445, 17, 1512, 18), bagi(1904, 34, 1995, 35), bagi(1173, 23, 1248, 24)],
      'Balik jadi perkalian. Hitung sisi kiri dulu (1.344 ÷ 42 = 32), lalu uji sisi kanan: 37 × 32 = 1.184, cocok. Mengalikan lebih cepat daripada membagi dua kali.',
      ['Bagi sisi kiri saja, catat hasilnya.', 'Kalikan hasil itu dengan pembagi di sisi kanan.', 'Kalau sama dengan angka yang dibagi di kanan, itulah kuncinya.', 'Kalau tidak, langsung pindah ke opsi berikutnya.']),
    pasangan('Pasangan hitungan yang hasilnya sama adalah ....',
      [persen(15, 480, 3, 8, 192), persen(25, 336, 2, 5, 205), persen(35, 240, 4, 7, 140), persen(12, 650, 3, 4, 108), persen(45, 160, 5, 6, 90)],
      'Ubah ke langkah mudah: 15% = 10% + 5%, jadi 48 + 24 = 72. Pecahan: bagi penyebut dulu, 192 ÷ 8 = 24, lalu kali 3 = 72.',
      ['Hitung sisi persen lewat 10%, 5%, atau 25%.', 'Hitung sisi pecahan: bagi penyebut, lalu kali pembilang.', 'Bandingkan keduanya dan berhenti saat ada yang sama.']),
    pasangan('Sebuah ekspedisi mencatat jumlah perjalanan dikali muatan tiap perjalanan (kg). Pasangan yang total muatannya sama adalah ....',
      [kali(36, 175, 28, 225), kali(24, 185, 37, 125), kali(45, 160, 32, 220), kali(48, 135, 54, 125), kali(26, 240, 39, 165)],
      'Sederhanakan kedua sisi dengan pembagi yang sama. 36 dan 28 dibagi 4 jadi 9 dan 7; 175 dan 225 dibagi 25 jadi 7 dan 9. Tinggal 9 × 7 dan 7 × 9, pasti sama.',
      ['Bagi angka depan kedua sisi dengan faktor yang sama.', 'Bagi angka belakang kedua sisi dengan faktor yang sama.', 'Bandingkan perkalian kecil yang tersisa.', 'Kalau ragu, kalikan penuh untuk opsi yang terpilih.']),
    {
      bab: PK, q: 'P = 3/7 dari 4.550\nQ = 65% dari 3.000\nHubungan yang benar antara P dan Q adalah ....', o: banding('P', 'Q'), k: 2, fixed: true,
      e: 'P = 4.550 ÷ 7 × 3 = 650 × 3 = 1.950. Q = 65 × 30 = 1.950. Jadi P = Q.',
      t: 'Pecahan: bagi penyebut dulu. Persen dari ribuan: buang dua nol, lalu kalikan (65 × 30).',
      st: ['Hitung P: bagi 7, lalu kali 3.', 'Hitung Q: buang dua nol dari 3.000, lalu kali 65.', 'Bandingkan hasilnya.'],
      v: [{ k: 'bars', cap: 'Panjang batangnya sama', items: [{ l: 'P', v: 1950, t: '650 × 3 = 1.950', c: 'key' }, { l: 'Q', v: 1950, t: '65 × 30 = 1.950', c: 'key' }] }],
    },
    {
      bab: PK, q: 'Diketahui 3a + 2b = 41 dan a = 7.\nP = a + b\nQ = 18\nHubungan yang benar antara P dan Q adalah ....', o: banding('P', 'Q'), k: 1, fixed: true,
      e: '3 × 7 = 21, jadi 2b = 41 − 21 = 20 dan b = 10. P = 7 + 10 = 17. Karena Q = 18, P < Q.',
      t: 'Masukkan nilai yang sudah diketahui, cari huruf kedua, baru hitung P. Jangan berhenti di b, karena yang ditanya a + b.',
      st: ['Ganti a dengan 7.', 'Selesaikan b.', 'Hitung a + b, lalu bandingkan dengan 18.'],
      v: [rantai('Cari b, lalu P', [bx('41 − 21 = 20', '', '2b'), bx('10', '', 'b'), bx('17', 'key', 'P = a + b')], ['÷ 2', '+ 7'])],
    },
    {
      bab: PK, q: 'Printer A mencetak 45 lembar dalam 3 menit. Printer B mencetak 64 lembar dalam 4 menit.\nX = lembar yang dicetak printer A dalam 12 menit\nY = lembar yang dicetak printer B dalam 11 menit\nHubungan yang benar antara X dan Y adalah ....', o: banding('X', 'Y'), k: 0, fixed: true,
      e: 'Printer A: 45 ÷ 3 = 15 lembar per menit, X = 15 × 12 = 180. Printer B: 64 ÷ 4 = 16 lembar per menit, Y = 16 × 11 = 176. Jadi X > Y, walaupun printer B lebih cepat.',
      t: 'Cari dulu hasil per satu menit, baru kalikan. Mesin yang lebih cepat belum tentu menang kalau waktunya lebih pendek.',
      st: ['Hitung lembar per menit untuk tiap printer.', 'Kalikan dengan lama mencetaknya.', 'Bandingkan X dan Y.'],
      v: [{ k: 'bars', cap: 'Bandingkan hasil cetaknya', items: [{ l: 'X', v: 180, t: '15 × 12 = 180', c: 'key' }, { l: 'Y', v: 176, t: '16 × 11 = 176' }] }],
    },
    {
      bab: PK, q: 'Diketahui p dan q bilangan bulat dengan p > q.\nX = p²\nY = q²\nHubungan yang benar antara X dan Y adalah ....', o: banding('X', 'Y'), k: 4, fixed: true,
      e: 'Coba dua contoh. p = 3 dan q = 2: X = 9, Y = 4, jadi X > Y. p = 1 dan q = −2: X = 1, Y = 4, jadi X < Y. Hubungannya berubah, sehingga tidak dapat ditentukan.',
      t: 'Kalau soal hanya menyebut "bilangan bulat", selalu coba angka negatif. Dua contoh dengan hasil berbeda sudah cukup untuk memilih "tidak dapat ditentukan".',
      st: ['Coba dua bilangan positif.', 'Coba lagi dengan salah satunya negatif.', 'Kalau hasilnya berbeda, hubungannya tidak dapat ditentukan.'],
      v: [{ k: 'check', cap: 'Apakah selalu X > Y?', items: [{ ok: true, t: 'p = 3, q = 2: 9 > 4' }, { ok: false, t: 'p = 1, q = −2: 1 < 4' }] }],
    },
    cukup('Berapakah nilai x + y?\n(1) 3x + 3y = 45\n(2) x − y = 5', 0,
      'Pernyataan (1): bagi 3, langsung ketemu x + y = 15 (cukup). Pernyataan (2): x − y = 5 punya banyak pasangan, misalnya 6 dan 1 (jumlah 7) atau 10 dan 5 (jumlah 15), jadi tidak cukup.',
      'Yang ditanya x + y, bukan x. Jadi x dan y tidak perlu dicari satu per satu. Lihat apakah bentuk yang ditanya bisa muncul langsung.',
      [[true, 'dibagi 3 menjadi x + y = 15'], [false, 'jumlahnya bisa berbeda-beda']]),
    cukup('Tim A dan Tim B mengemas 240 paket bantuan. Berapa paket yang dikemas Tim A?\n(1) Tim A mengemas 40 paket lebih banyak daripada Tim B.\n(2) Perbandingan paket Tim A dan Tim B adalah 7 : 5.', 3,
      'Totalnya sudah diketahui 240. Pernyataan (1): Tim A = (240 + 40) ÷ 2 = 140 (cukup). Pernyataan (2): 240 ÷ 12 = 20 per bagian, Tim A = 7 × 20 = 140 (cukup). Masing-masing cukup sendiri.',
      'Informasi di kalimat soal (total 240) ikut dipakai bersama tiap pernyataan. Total + selisih sudah cukup, total + perbandingan juga cukup.',
      [[true, 'total dan selisih, Tim A = 140'], [true, 'total dan perbandingan, Tim A = 140']]),
    cukup('Stok dua gudang (karung):\nGudang I: beras 120, gula 80\nGudang II: beras ?, gula ?\nBerapa karung beras di Gudang II?\n(1) Jumlah beras dan gula di Gudang II adalah 245 karung.\n(2) Beras di Gudang II 55 karung lebih banyak daripada gulanya.', 2,
      'Pernyataan (1) hanya memberi jumlah, pernyataan (2) hanya memberi selisih. Masing-masing belum menentukan beras. Digabung: beras = (245 + 55) ÷ 2 = 150 karung. Data Gudang I tidak dipakai.',
      'Hitung yang belum diketahui: ada dua (beras dan gula Gudang II). Dua hal yang belum diketahui butuh dua informasi berbeda. Abaikan baris tabel yang tidak ditanya.',
      [[false, 'hanya jumlah'], [false, 'hanya selisih'], [true, 'jumlah dan selisih, beras = 150']]),
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Hasil dari 0,125 × 640 + 37,5% × 240 − 2/3 × 96 adalah ....',
      o: ['106', '96', '116', '138', '234'],
      e: '0,125 = 1/8, jadi 640 ÷ 8 = 80. 37,5% = 3/8, jadi 240 ÷ 8 × 3 = 90. 2/3 × 96 = 64. Hasilnya 80 + 90 − 64 = 106.',
      t: 'Hafalkan keluarga seperdelapan: 0,125 = 1/8, 37,5% = 3/8, 62,5% = 5/8, 87,5% = 7/8.',
      v: [rantai('Hitung tiap bagian lalu gabungkan', [bx(80, '', '640 ÷ 8'), bx(90, '', '240 ÷ 8 × 3'), bx(64, '', '96 ÷ 3 × 2'), bx(106, 'key')], ['+', '−', '='])],
    },
    {
      bab: 'NUMERIK - BERHITUNG', q: 'Hasil dari (48² − 42²) ÷ 18 adalah ....',
      o: ['30', '2', '6', '36', '90'],
      e: 'a² − b² = (a − b) × (a + b). Jadi 48² − 42² = 6 × 90 = 540, lalu 540 ÷ 18 = 30.',
      t: 'Selisih dua kuadrat tidak perlu dikuadratkan: kalikan selisih dengan jumlahnya. 6 × 90 ÷ 18 = 6 × 5 = 30.',
      st: ['Hitung selisihnya: 48 − 42.', 'Hitung jumlahnya: 48 + 42.', 'Kalikan keduanya, lalu bagi 18.'],
      v: [rantai('Selisih × jumlah', [bx('6 × 90', '', '(48 − 42) × (48 + 42)'), bx(540), bx(30, 'key')], ['=', '÷ 18'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Tentukan angka berikutnya dari deret berikut.\n7, 10, 20, 23, 46, 49, ...',
      o: ['98', '52', '95', '72', '101'],
      e: 'Dua langkah bergantian: + 3, lalu × 2. 7 + 3 = 10, 10 × 2 = 20, 20 + 3 = 23, 23 × 2 = 46, 46 + 3 = 49. Berikutnya 49 × 2 = 98.',
      t: 'Kalau ada selisih kecil yang tetap berulang (di sini + 3) di antara lompatan besar, polanya dua operasi bergantian.',
      v: [rantai('+ 3 dan × 2 bergantian', [bx(7), bx(10), bx(20), bx(23), bx(46), bx(49), bx(98, 'key')], ['+ 3', '× 2', '+ 3', '× 2', '+ 3', '× 2'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Tentukan dua angka berikutnya dari deret berikut.\n3, 5, 9, 17, 33, ..., ...',
      o: ['65 dan 129', '65 dan 130', '49 dan 65', '66 dan 131', '64 dan 128'],
      e: 'Selisihnya 2, 4, 8, 16, selalu dikali 2. Selisih berikutnya 32 dan 64. Jadi 33 + 32 = 65 dan 65 + 64 = 129.',
      t: 'Selisih 2, 4, 8, 16 berarti berlipat dua. Kalau yang diminta dua angka, hitung keduanya, karena opsi sering benar di angka pertama saja.',
      v: [rantai('Selisih berlipat dua', [bx(3), bx(5), bx(9), bx(17), bx(33), bx(65, 'key'), bx(129, 'key')], ['+2', '+4', '+8', '+16', '+32', '+64'])],
    },
    {
      bab: 'NUMERIK - DERET ANGKA', q: 'Tentukan angka berikutnya dari deret berikut.\n5, 40, 3, 8, 36, 6, 11, 32, 12, ...',
      o: ['14', '28', '24', '15', '18'],
      e: 'Ada tiga deret yang bergiliran. Suku ke-1, 4, 7: 5, 8, 11 (naik 3). Suku ke-2, 5, 8: 40, 36, 32 (turun 4). Suku ke-3, 6, 9: 3, 6, 12 (dikali 2). Suku ke-10 milik deret pertama, 11 + 3 = 14.',
      t: 'Kalau dua deret selang-seling tidak cocok, coba kelompokkan per tiga angka: (5, 40, 3), (8, 36, 6), (11, 32, 12).',
      st: ['Kelompokkan deret per tiga angka.', 'Bandingkan angka pertama tiap kelompok, lalu kedua dan ketiga.', 'Tentukan suku yang ditanya milik deret yang mana.', 'Lanjutkan deret itu saja.'],
      v: [rantai('Deret pertama (suku 1, 4, 7, 10)', [bx(5), bx(8), bx(11), bx(14, 'key')], ['+3', '+3', '+3']), rantai('Deret kedua', [bx(40), bx(36), bx(32)], ['−4', '−4']), rantai('Deret ketiga', [bx(3), bx(6), bx(12)], ['×2', '×2'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Mesin A menyelesaikan satu pesanan cetak dalam 10 jam, mesin B dalam 15 jam. Mesin A bekerja sendiri selama 5 jam, lalu mesin B ikut membantu sampai selesai. Berapa jam seluruh pekerjaan itu berlangsung sejak mesin A mulai?',
      o: ['8 jam', '3 jam', '6 jam', '11 jam', '12,5 jam'],
      e: 'Dalam 5 jam mesin A menyelesaikan 5/10 = 1/2, sisa 1/2. Berdua per jam: 1/10 + 1/15 = 5/30 = 1/6. Sisa selesai dalam 1/2 ÷ 1/6 = 3 jam. Total 5 + 3 = 8 jam.',
      t: 'Misalkan pekerjaannya 30 bagian (kelipatan 10 dan 15): A 3 bagian per jam, B 2 bagian per jam. A selama 5 jam = 15 bagian, sisa 15 ÷ 5 = 3 jam. Jangan lupa menambah 5 jam awal.',
      v: [rantai('Pekerjaan = 30 bagian', [bx('15 bagian', '', 'A sendiri, 5 jam'), bx('15 bagian', '', 'sisa'), bx('3 jam', '', '15 ÷ (3 + 2)'), bx('8 jam', 'key', 'total')], ['', 'berdua', '+ 5 jam'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Rata-rata nilai 24 peserta kelas pagi adalah 72. Rata-rata nilai 16 peserta kelas sore adalah 77. Rata-rata nilai seluruh peserta adalah ....',
      o: ['74', '74,5', '75', '73', '76'],
      e: 'Total kelas pagi 24 × 72 = 1.728. Total kelas sore 16 × 77 = 1.232. Rata-rata gabungan (1.728 + 1.232) ÷ 40 = 2.960 ÷ 40 = 74.',
      t: 'Pakai selisih: kelas sore 5 poin lebih tinggi dan jumlahnya 16 dari 40. 72 + 5 × 16/40 = 72 + 2 = 74. Rata-rata biasa (74,5) salah karena jumlah pesertanya berbeda.',
      v: [rantai('Pakai total nilai', [bx('1.728', '', '24 × 72'), bx('1.232', '', '16 × 77'), bx('2.960', '', 'total'), bx('74', 'key')], ['+', '=', '÷ 40'])],
    },
    {
      bab: 'NUMERIK - SOAL CERITA', q: 'Sebuah motor berangkat pukul 07.00 dengan kecepatan 40 km/jam. Sebuah mobil berangkat dari tempat yang sama pukul 08.30 melalui jalan yang sama dengan kecepatan 60 km/jam. Pukul berapa mobil menyusul motor?',
      o: ['11.30', '10.00', '10.30', '11.00', '12.00'],
      e: 'Saat mobil berangkat, motor sudah menempuh 1,5 × 40 = 60 km. Selisih kecepatan 60 − 40 = 20 km/jam. Waktu menyusul 60 ÷ 20 = 3 jam, jadi pukul 08.30 + 3 jam = 11.30.',
      t: 'Menyusul: jarak ketinggalan ÷ selisih kecepatan. Tambahkan ke jam berangkat kendaraan kedua, bukan yang pertama.',
      v: [rantai('Hitung', [bx('60 km', '', 'jarak ketinggalan'), bx('3 jam', '', '60 ÷ 20'), bx('11.30', 'key', '08.30 + 3 jam')], ['÷ selisih kecepatan', '+ jam berangkat'])],
    },
  ];

  // ---------- Figural ----------
  // Arah 0 sampai 7: delapan arah mata angin, searah jarum jam mulai dari atas.
  const ARAH = ['atas', 'kanan atas', 'kanan', 'kanan bawah', 'bawah', 'kiri bawah', 'kiri', 'kiri atas'];
  const SISI = { segitiga: 3, persegi: 4, segilima: 5, segienam: 6 };
  const GARIS = { atas: 'M14 14H46', bawah: 'M14 46H46', kiri: 'M14 14V46', kanan: 'M46 14V46', 'miring turun': 'M14 14L46 46', 'miring naik': 'M14 46L46 14' };
  const INK = '#1d2433';
  const putar = (a, n) => (((a + n) % 8) + 8) % 8;
  const titikDi = (a, r) => { const x = (a * Math.PI) / 4; return [(30 + r * Math.sin(x)).toFixed(1), (30 - r * Math.cos(x)).toFixed(1)]; };

  const BENDA = {
    silang: () => `<path d="M-5 -5L5 5M5 -5L-5 5" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
    lingkaran: () => `<circle r="5.5" fill="#fff" stroke="${INK}" stroke-width="2"/>`,
    segitiga: (r) => `<path d="M0 -6.5L5.5 5H-5.5Z" transform="rotate(${r * 45})" fill="${INK}"/>`,
  };
  // s = { b: bentuk, isi, d: bentuk dalam, p: arah panah, t: arah titik hitam, o: arah titik putih, g: jumlah garis kecil, l: [garis],
  //       c: petak hitam pada kisi 3 × 3 (0 sampai 8), k: empat bentuk kecil dari atas searah jarum jam,
  //       m: benda di petak kisi 3 × 3 { silang, lingkaran, segitiga }, r: arah segitiga itu, h: garis di dalam segi enam ('AC'), hp: garis putus-putusnya,
  //       z: bulatan di kisi 3 × 3 { hitam: [petak], putih: [petak] }, n: empat angka [atas, kanan, bawah, kiri] }
  function teks(s) {
    const x = [];
    if (s.b) x.push(s.b + (s.isi ? ' berisi' : ' kosong'));
    if (s.d) x.push('di dalamnya ' + s.d);
    if (s.p != null) x.push('panah ke ' + ARAH[s.p]);
    if (s.t != null) x.push('titik hitam di ' + ARAH[s.t]);
    if (s.o != null) x.push('titik putih di ' + ARAH[s.o]);
    if (s.g) x.push(s.g + ' garis kecil');
    if (s.l) x.push('garis ' + s.l.join(', '));
    if (s.c) x.push('petak hitam ' + s.c.join(' '));
    if (s.k) x.push('keliling ' + s.k.join(', '));
    if (s.m) Object.keys(s.m).forEach((n) => x.push(n + ' di petak ' + (s.m[n] + 1) + (n === 'segitiga' ? ' menghadap ' + ARAH[s.r] : '')));
    if (s.h) x.push('segi enam dengan garis ' + s.h.join(' dan ') + (s.hp ? ' dan garis putus-putus ' + s.hp.join(' dan ') : ''));
    if (s.z) ['hitam', 'putih'].forEach((w) => { if ((s.z[w] || []).length) x.push('bulatan ' + w + ' di petak ' + s.z[w].map((i) => i + 1).join(' ')); });
    if (s.n) x.push('angka atas ' + s.n[0] + ', kanan ' + s.n[1] + ', bawah ' + s.n[2] + ', kiri ' + s.n[3]);
    return x.join(', ');
  }
  function bentuk(nama, r, cy, isi) {
    const gaya = `fill="${isi ? INK : '#fff'}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
    if (nama === 'lingkaran') return `<circle cx="30" cy="${cy}" r="${r}" ${gaya}/>`;
    const n = SISI[nama], geser = nama === 'persegi' ? Math.PI / 4 : 0;
    const p = Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n + geser; return (30 + r * Math.sin(a)).toFixed(1) + ',' + (cy - r * Math.cos(a)).toFixed(1); });
    return `<polygon points="${p.join(' ')}" ${gaya}/>`;
  }
  function gambar(s, u) {
    let h = `<svg viewBox="0 0 60 60" width="${u || 64}" height="${u || 64}" role="img" aria-label="${teks(s)}"><rect x=".75" y=".75" width="58.5" height="58.5" rx="4" fill="#fff" stroke="#c9c4b5"/>`;
    if (s.b) h += bentuk(s.b, s.d ? 21 : 14, s.g ? 24 : 30, s.isi);
    if (s.d) h += bentuk(s.d, 8, 30, !s.isi);
    if (s.p != null) h += `<path d="M30 42V19M24 25L30 18L36 25" transform="rotate(${s.p * 45} 30 30)" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    [['t', INK], ['o', '#fff']].forEach(([k, warna]) => { if (s[k] != null) { const [x, y] = titikDi(s[k], 23.5); h += `<circle cx="${x}" cy="${y}" r="3.4" fill="${warna}" stroke="${INK}" stroke-width="1.6"/>`; } });
    for (let i = 0; i < (s.g || 0); i++) h += `<path d="M${30 + (i - (s.g - 1) / 2) * 6} 45V54" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    if (s.l) h += `<path d="${s.l.map((x) => GARIS[x]).join('')}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    if (s.c) for (let i = 0; i < 9; i++) h += `<rect x="${9 + (i % 3) * 14}" y="${9 + Math.floor(i / 3) * 14}" width="14" height="14" fill="${s.c.includes(i) ? INK : '#fff'}" stroke="${INK}" stroke-width="1.4"/>`;
    if (s.k) s.k.forEach((nama, i) => { const [x, y] = titikDi(i * 2, 18); h += `<g transform="translate(${x - 30} ${y - 30})">${bentuk(nama.replace(' hitam', ''), 7.5, 30, nama.endsWith(' hitam'))}</g>`; });
    if (s.m) Object.keys(s.m).forEach((n) => { h += `<g transform="translate(${12 + (s.m[n] % 3) * 18} ${12 + Math.floor(s.m[n] / 3) * 18})">${BENDA[n](s.r)}</g>`; });
    if (s.h) {
      const P = [0, 1, 2, 3, 4, 5].map((i) => [30 + 18 * Math.sin((i * Math.PI) / 3), 30 - 18 * Math.cos((i * Math.PI) / 3)].map((x) => x.toFixed(1)));
      h += `<path d="M${P.map((x) => x.join(' ')).join('L')}Z${s.h.map((g) => [...g].map((x, i) => 'ML'[i] + P['ABCDEF'.indexOf(x)].join(' ')).join('')).join('')}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
      if (s.hp) h += `<path d="${s.hp.map((g) => [...g].map((x, i) => 'ML'[i] + P['ABCDEF'.indexOf(x)].join(' ')).join('')).join('')}" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="3 2.6"/>`;
      P.forEach((_, i) => { h += `<text x="${(30 + 24.5 * Math.sin((i * Math.PI) / 3)).toFixed(1)}" y="${(33 - 24.5 * Math.cos((i * Math.PI) / 3)).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="700" fill="${INK}" font-family="system-ui,sans-serif">${'ABCDEF'[i]}</text>`; });
    }
    if (s.z) [['hitam', INK], ['putih', '#fff']].forEach(([w, warna]) => (s.z[w] || []).forEach((i) => { h += `<circle cx="${13 + (i % 3) * 17}" cy="${13 + Math.floor(i / 3) * 17}" r="5" fill="${warna}" stroke="${INK}" stroke-width="1.6"/>`; }));
    if (s.n) s.n.forEach((x, i) => { h += `<text x="${[30, 48, 30, 12][i]}" y="${[20, 37, 54, 37][i]}" text-anchor="middle" font-size="19" font-weight="700" fill="${INK}" font-family="system-ui,sans-serif">${x}</text>`; });
    return h + '</svg>';
  }
  const tanya = (u) => `<svg viewBox="0 0 60 60" width="${u || 64}" height="${u || 64}" role="img" aria-label="tanda tanya"><rect x=".75" y=".75" width="58.5" height="58.5" rx="4" fill="#fbfaf7" stroke="#8a1c1c" stroke-dasharray="4 3"/><text x="30" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="#8a1c1c" font-family="system-ui,sans-serif">?</text></svg>`;
  const baris = (x) => '<div class="figrow">' + x.join('') + '</div>';
  const kisi = (x) => '<div class="figgrid">' + x.join('') + '</div>';
  const cincin = (h) => '<span class="vring">' + h + '</span>';
  const pisah = '<span class="sep"></span>';
  const panah = (l) => `<span class="varr"><i>${l || ''}</i><b>→</b></span>`;
  const soalGambar = (bab, q, fig, opsi, e, t, st, ev) => ({ bab, q, fig, o: opsi.map(teks), os: opsi.map((s) => gambar(s)), e, t, st, ev, evt: 'Ilustrasi jawaban' });

  function serial(urut, salah, e, t, st, label) {
    const depan = urut.slice(0, 4), kunci = urut[4];
    return soalGambar('FIGURAL - SERIAL', 'Perhatikan rangkaian gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
      baris([...depan.map((s) => gambar(s)), tanya()]), [kunci, ...salah.map((x) => Object.assign({}, kunci, x))], e, t, st,
      baris([...depan.flatMap((s, i) => [gambar(s, 52), panah(label[i])]), cincin(gambar(kunci, 52))]));
  }
  const deret5 = (f) => [0, 1, 2, 3, 4].map(f);
  const BENTUK3 = ['segitiga', 'persegi', 'lingkaran'];
  const kelipatan = [0, 1, 3, 6, 10]; // putaran 1, 2, 3, 4 langkah
  const analogi = (a, f, c, salah, e, t, st, label) => soalGambar('FIGURAL - ANALOGI', 'Gambar pertama berhubungan dengan gambar kedua. Gambar manakah yang menggantikan tanda tanya agar hubungan gambar ketiga sama?',
    baris([gambar(a), panah(), gambar(f(a)), pisah, gambar(c), panah(), tanya()]), [f(c), ...salah], e, t, st,
    baris([gambar(a, 52), panah(label), gambar(f(a), 52), pisah, gambar(c, 52), panah(label), cincin(gambar(f(c), 52))]));
  const beda = (opsi, e, t, st) => soalGambar('FIGURAL - KETIDAKSAMAAN', 'Gambar manakah yang paling berbeda dari keempat gambar lainnya?', '', opsi, e + LAMA, t, st,
    baris([cincin(gambar(opsi[0], 52)), ...opsi.slice(1).map((s) => gambar(s, 52))]));

  const tumpuk = (a, b) => Object.keys(GARIS).filter((x) => a.includes(x) || b.includes(x));
  const MAT = [[['atas', 'kiri'], ['kiri', 'bawah']], [['miring turun'], ['kanan', 'miring turun']], [['atas', 'miring naik'], ['miring naik', 'kanan']]];
  const matKunci = tumpuk(...MAT[2]);
  const sel = (l) => ({ l: Object.keys(GARIS).filter((x) => l.includes(x)) });

  const figural = [
    serial(deret5((i) => ({ b: 'persegi', isi: i % 2 === 1, t: putar(1, i * 3) })), [{ t: 7 }, { isi: true }, { t: 3 }, { t: 0, isi: true }],
      'Ada dua aturan. Titik pindah tiga langkah (135°) searah jarum jam: kanan atas, bawah, kiri atas, kanan, lalu kiri bawah. Isi persegi bergantian kosong dan berisi, jadi gambar kelima kosong.',
      'Beri nomor delapan arah searah jarum jam mulai dari atas (0 sampai 7). Titik ada di 1, 4, 7, 2: selalu + 3. Berikutnya 5, yaitu kiri bawah.',
      ['Abaikan persegi, ikuti titiknya saja dan hitung langkahnya.', 'Lanjutkan langkah titik sekali lagi, lalu coret opsi yang posisinya salah.', 'Cek giliran isi persegi: kosong atau berisi.'], ['135° + isi', '135° + isi', '135° + isi', '135° + isi']),
    serial(deret5((i) => ({ b: BENTUK3[i % 3], isi: false, t: putar(0, -i) })), [{ b: 'segitiga' }, { b: 'lingkaran' }, { t: 5 }, { b: 'segitiga', t: 3 }],
      'Bentuknya berulang tiap tiga gambar: segitiga, persegi, lingkaran, segitiga, lalu persegi. Titik mundur satu langkah (45°) berlawanan arah jarum jam: atas, kiri atas, kiri, kiri bawah, lalu bawah.',
      'Pisahkan bentuk dan titik. Gambar ke-4 kembali segitiga, jadi ke-5 sama bentuknya dengan ke-2.',
      ['Tulis urutan bentuknya dan cari kapan berulang.', 'Coret opsi yang bentuknya salah.', 'Ikuti titik: arah dan besar langkahnya, lalu pilih yang cocok.'], ['45° lawan', '45° lawan', '45° lawan', '45° lawan']),
    serial(deret5((i) => ({ p: putar(0, kelipatan[i]) })), [{ p: 1 }, { p: 7 }, { p: 4 }, { p: 0 }],
      'Putaran panah membesar: 45°, 90°, 135°, lalu 180°, semuanya searah jarum jam. Panah keempat menunjuk ke kiri. Diputar 180° menjadi ke kanan.',
      'Kalau besar putarannya tidak tetap, tulis langkahnya: 1, 2, 3. Berikutnya 4 langkah, artinya berbalik arah.',
      ['Hitung putaran dari gambar 1 ke 2, 2 ke 3, dan 3 ke 4.', 'Cari pola besar putarannya: tetap atau bertambah.', 'Terapkan putaran berikutnya pada gambar keempat.'], ['45°', '90°', '135°', '180°']),
    serial(deret5((i) => ({ b: 'lingkaran', isi: false, t: putar(0, i * 2), o: putar(5, -i) })), [{ t: 2 }, { o: 7 }, { t: 1, o: 0 }, { t: 4 }],
      'Dua titik bergerak sendiri-sendiri. Titik hitam maju 90° searah jarum jam: atas, kanan, bawah, kiri, kembali ke atas. Titik putih mundur 45°: kiri bawah, bawah, kanan bawah, kanan, lalu kanan atas.',
      'Selesaikan titik hitam dulu. Empat langkah 90° berarti kembali ke posisi awal. Setelah itu baru titik putih.',
      ['Ikuti titik hitam saja sampai gambar kelima.', 'Coret opsi yang titik hitamnya salah.', 'Ikuti titik putih, lalu pilih yang cocok.'], ['dua titik', 'dua titik', 'dua titik', 'dua titik']),
    analogi({ b: 'lingkaran', isi: false, d: 'segitiga' }, (s) => ({ b: s.d, isi: !s.isi, d: s.b }), { b: 'persegi', isi: true, d: 'lingkaran' },
      [{ b: 'lingkaran', isi: true, d: 'persegi' }, { b: 'persegi', isi: false, d: 'lingkaran' }, { b: 'segitiga', isi: false, d: 'persegi' }, { b: 'lingkaran', isi: false, d: 'segitiga' }],
      'Dua perubahan: bentuk luar dan dalam bertukar tempat, dan warnanya dibalik. Persegi berisi dengan lingkaran di dalam menjadi lingkaran kosong dengan persegi di dalam.',
      'Tulis perubahannya satu per satu: tukar tempat, lalu balik warna. Opsi jebakan biasanya hanya menerapkan salah satunya.',
      ['Bandingkan bentuk luar gambar 1 dan 2.', 'Bandingkan warnanya.', 'Terapkan kedua perubahan pada gambar 3.', 'Coret opsi yang hanya memenuhi satu perubahan.'], 'tukar + balik warna'),
    analogi({ p: 0, t: 2 }, (s) => ({ p: putar(s.p, 3), t: putar(s.t, 4) }), { p: 6, t: 1 },
      [{ p: 1, t: 1 }, { p: 3, t: 5 }, { p: 6, t: 5 }, { p: 1, t: 3 }],
      'Panah diputar 135° searah jarum jam dan titik pindah ke seberangnya. Panah kiri diputar 135° menjadi kanan atas. Titik kanan atas pindah ke kiri bawah.',
      'Pakai nomor arah 0 sampai 7. Panah + 3, titik + 4. Panah 6 + 3 = 9, dikurangi 8 menjadi 1 (kanan atas). Titik 1 + 4 = 5 (kiri bawah).',
      ['Hitung putaran panah dari gambar 1 ke 2.', 'Hitung perpindahan titik dari gambar 1 ke 2.', 'Terapkan keduanya pada gambar 3.'], 'panah 135°, titik ke seberang'),
    soalGambar('FIGURAL - MATRIKS', 'Perhatikan matriks gambar berikut. Gambar manakah yang menggantikan tanda tanya?',
      kisi(MAT.flatMap(([a, b], i) => [gambar(sel(a), 54), gambar(sel(b), 54), i < 2 ? gambar(sel(tumpuk(a, b)), 54) : tanya(54)])),
      [sel(matKunci), sel(['atas', 'kanan']), sel(['atas', 'miring naik']), sel(['atas', 'kanan', 'miring turun']), sel(['atas', 'kiri', 'miring naik'])],
      'Pada tiap baris, gambar ketiga adalah gabungan garis dari gambar pertama dan kedua. Garis yang muncul di keduanya tetap ada. Baris ketiga: garis atas dan miring naik digabung dengan miring naik dan kanan, menjadi atas, kanan, dan miring naik.',
      'Kalau tidak ada yang berputar, curigai penjumlahan gambar: kolom 1 + kolom 2 = kolom 3. Cek garis yang sama di kedua gambar: tetap ada atau hilang?',
      ['Tumpuk gambar 1 dan 2 pada baris pertama, cocokkan dengan gambar 3.', 'Periksa garis yang muncul dua kali: di sini tetap ada.', 'Uji aturan itu pada baris kedua.', 'Tumpuk dua gambar pada baris ketiga.'],
      kisi(MAT.flatMap(([a, b], i) => [gambar(sel(a), 54), gambar(sel(b), 54), i < 2 ? gambar(sel(tumpuk(a, b)), 54) : cincin(gambar(sel(matKunci), 54))]))),
    beda([{ p: 5, t: 3 }, { p: 0, t: 2 }, { p: 3, t: 5 }, { p: 6, t: 0 }, { p: 1, t: 3 }],
      'Pada empat gambar, titik berada 90° searah jarum jam dari arah panah. Pada satu gambar (panah ke kiri bawah, titik di kanan bawah), titiknya berada 90° berlawanan arah jarum jam.',
      'Jangan melihat arah panahnya, lihat letak titik terhadap panah. Bayangkan Anda berjalan searah panah: titiknya di kanan atau di kiri?',
      ['Bayangkan berjalan mengikuti arah panah.', 'Tentukan titiknya ada di sebelah kanan atau kiri.', 'Pilih satu gambar yang sisinya berbeda.']),
    beda([{ b: 'segilima', isi: false, g: 4 }, { b: 'segitiga', isi: true, g: 3 }, { b: 'persegi', isi: false, g: 4 }, { b: 'segilima', isi: true, g: 5 }, { b: 'segienam', isi: false, g: 6 }],
      'Pada empat gambar, jumlah garis kecil sama dengan jumlah sisi bentuknya: segitiga 3, persegi 4, segilima 5, segienam 6. Segilima dengan 4 garis tidak mengikuti aturan itu. Isi dan jenis bentuk hanya pengecoh.',
      'Kalau bentuk dan warnanya campur aduk, hitung sesuatu: jumlah sisi, sudut, garis, atau titik. Cari hubungan angkanya.',
      ['Hitung sisi tiap bentuk.', 'Hitung garis kecil di bawahnya.', 'Pilih gambar yang kedua angkanya tidak sama.']),
  ];

  const semua = [...verbal, ...numerik, ...figural].map((x) => Object.assign({ k: 0 }, x));
  // Latihan pendek (21 soal): 3 verbal, 13 numerik, 5 figural, seperti paket lain.
  const PENDEK = [0, 2, 6, 8, 9, 10, 11, 14, 15, 16, 17, 18, 20, 22, 23, 24, 26, 28, 30, 32, 33];
  root.TIU_KHUSUS = { 6: { semua, pendek: PENDEK } };
  // Dipakai juga oleh js/paket7.js sampai js/paket9.js.
  root.ALAT_TIU = { bx, rantai, PK, LAMA, pasangan, bagi, kali, persen, cukup, GARIS, putar, gambar, tanya, baris, kisi, cincin, pisah, panah, soalGambar, serial, deret5, analogi, beda };
})(window);
