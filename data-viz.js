// Ilustrasi untuk 15 soal verbal TIU (urutan sama dengan DATA_VERBAL: silogisme, analogi, analitis per paket).
(function () {
  const b = (t, c, s) => ({ t, c, s });
  const ch = (cap, items, arr) => ({ k: 'chain', cap, items, arr });
  const sl = (cap, items) => ({ k: 'slots', cap, items });
  window.DATA_VIZ = {
    1: [
      [ch('Premis 1', [b('Lulus pelatihan'), b('Dapat sertifikat')], ['semua']), ch('Dibalik (kontraposisi)', [b('Tanpa sertifikat'), b('Tidak lulus')], ['pasti']), ch('Premis 2 + hasil', [b('Sebagian tanpa sertifikat'), b('Sebagian tidak lulus', 'key')], ['jadi'])],
      [ch('Hubungan pasangan pertama', [b('KOMPAS'), b('ARAH')], ['alat ukur']), ch('Pasangan yang sama', [b('Termometer', 'key'), b('suhu', 'key')], ['alat ukur'])],
      [sl('Urutan dari depan', [b('E', '', 'ke-1'), b('A', '', 'ke-2'), b('C', 'key', 'ke-3'), b('B', '', 'ke-4'), b('D', '', 'ke-5')])],
    ],
    2: [
      [ch('Premis 1', [b('Pegawai magang'), b('Tidak boleh akses data')], ['semua']), ch('Premis 2 + hasil', [b('Sebagian magang = mahasiswa'), b('Sebagian mahasiswa tidak boleh akses', 'key')], ['jadi'])],
      [ch('Hubungan pasangan pertama', [b('HAKIM'), b('PENGADILAN')], ['bekerja di']), ch('Pasangan yang sama', [b('Dokter', 'key'), b('rumah sakit', 'key')], ['bekerja di'])],
      [sl('Urutan finis (A > B > C > D)', [b('A', '', 'ke-1'), b('B', '', 'ke-2'), b('C', 'key', 'ke-3'), b('D', '', 'ke-4')])],
    ],
    3: [
      [ch('Premis 1', [b('Mobil dinas'), b('Wajib diservis')], ['semua']), ch('Premis 2 + hasil', [b('Sebagian kendaraan garasi = mobil dinas'), b('Sebagian kendaraan garasi wajib diservis', 'key')], ['jadi'])],
      [ch('Hubungan pasangan pertama', [b('BENIH'), b('POHON')], ['tumbuh jadi']), ch('Pasangan yang sama', [b('Telur', 'key'), b('ayam', 'key')], ['menetas jadi'])],
      [sl('Barat → timur', [b('P', '', 'barat'), b('Q'), b('R', 'key', 'tengah'), b('T'), b('S', '', 'timur')])],
    ],
    4: [
      [ch('Premis 1', [b('Pegawai keuangan'), b('Paham akuntansi')], ['semua']), ch('Premis 2 + hasil', [b('Rina tidak paham akuntansi'), b('Rina bukan pegawai keuangan', 'key')], ['pasti'])],
      [ch('Hubungan pasangan pertama', [b('SEPATU'), b('KAKI')], ['melindungi']), ch('Pasangan yang sama', [b('Helm', 'key'), b('kepala', 'key')], ['melindungi'])],
      [sl('Jadwal rapat', [b('Y', '', 'Senin'), b('Z', 'key', 'Selasa'), b('X', '', 'Rabu')])],
    ],
    5: [
      [ch('Rantai premis', [b('Sebagian honorer'), b('Lulusan diploma'), b('Ikut pelatihan')], ['adalah', 'semua']), ch('Simpulan', [b('Sebagian honorer'), b('Ikut pelatihan', 'key')], ['jadi'])],
      [ch('Hubungan pasangan pertama', [b('LAPAR'), b('MAKAN')], ['dipenuhi dengan']), ch('Pasangan yang sama', [b('Haus', 'key'), b('minum', 'key')], ['dipenuhi dengan'])],
      [sl('Kursi 1 sampai 5', [b('Fani', '', 'kursi 1'), b('?', 'q', 'kursi 2'), b('Dina', 'key', 'kursi 3'), b('Eko', '', 'kursi 4'), b('?', 'q', 'kursi 5')])],
    ],
  };
  // Ringkasan visual per bab TWK (acuan umum, bukan khusus satu soal).
  window.DATA_VIZ_BAB = {
    'KONSENSUS KEBANGSAAN': [{ k: 'slots', cap: 'Acuan: empat konsensus kebangsaan', items: [b('Pancasila', '', 'dasar negara'), b('UUD NRI 1945', '', 'konstitusi'), b('NKRI', '', 'bentuk negara'), b('Bhinneka Tunggal Ika', '', 'semboyan')] }],
    'NASIONALISME': [ch('Acuan: tonggak pergerakan nasional', [b('Budi Utomo', '', '1908'), b('Kongres Pemuda II', '', '1928'), b('Proklamasi', '', '1945'), b('Pertempuran Surabaya', '', '10 Nov 1945')], ['', '', ''])],
    'INTEGRITAS': [ch('Pola jawaban berintegritas', [b('Ada pelanggaran', 'q'), b('Tolak dengan sopan'), b('Jelaskan alasannya'), b('Lapor lewat jalur resmi', 'key')], ['', '', ''])],
    'BELA NEGARA': [ch('Pola jawaban bela negara', [b('Tindakan warga'), b('Manfaat nyata bagi bangsa'), b('Ketahanan nasional', 'key')], ['menghasilkan', 'memperkuat'])],
    'BAHASA INDONESIA': [ch('Acuan: kesalahan yang sering muncul', [b('merubah'), b('mentaati'), b('sistim'), b('aktifitas')], ['', '', '']), ch('Bentuk bakunya', [b('mengubah', 'key'), b('menaati', 'key'), b('sistem', 'key'), b('aktivitas', 'key')], ['', '', ''])],
  };
})();
