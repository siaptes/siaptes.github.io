// Hitungan timer paket dan anjuran detik per soal. Tanpa DOM, supaya bisa dites.
(function () {
  // Anjuran detik per soal, bukan aturan resmi: berangkat dari saran situs persiapan SKD (TWK 40-50, TIU 60-80, TKP 30-47),
  // lalu digeser ke TIU. Untuk 110 soal totalnya sekitar 92 menit dari 100 menit ujian.
  const ANJURAN = { twk: 40, tkp: 35 };
  // TIU dibedakan per bab, karena soal cerita wajar lebih lama daripada analogi. Rata-rata satu paket sekitar 80 detik.
  const ANJURAN_TIU = {
    'VERBAL - ANALOGI': 40, 'VERBAL - SILOGISME': 50, 'VERBAL - PENALARAN INDUKTIF': 70, 'VERBAL - ANALITIS': 100,
    'NUMERIK - BERHITUNG': 60, 'NUMERIK - DERET ANGKA': 70, 'NUMERIK - PERBANDINGAN KUANTITATIF': 85,
    'NUMERIK - PERBANDINGAN KUANTITATIF (DATA CUKUP)': 100, 'NUMERIK - SOAL CERITA': 110,
    'FIGURAL - ANALOGI': 60, 'FIGURAL - KETIDAKSAMAAN': 60, 'FIGURAL - SERIAL': 70, 'FIGURAL - MATRIKS': 80,
  };
  const anjuran = (q) => (q.sub === 'tiu' ? ANJURAN_TIU[q.bab] : ANJURAN[q.sub]);
  // Untuk keterangan di menu: satu angka, atau rentang untuk TIU.
  const rentang = (sub) => { const v = Object.values(ANJURAN_TIU); return sub === 'tiu' ? Math.min(...v) + '–' + Math.max(...v) : String(ANJURAN[sub]); };
  const UJIAN_DETIK = 100 * 60;
  // Batas paket: simulasi 100 menit seperti ujian; latihan lain dijumlah dari anjuran tiap soal.
  const batas = (materi, qs) => (materi === 'sim' ? UJIAN_DETIK : qs.reduce((a, q) => a + anjuran(q), 0));
  const jam = (detik) => { const d = Math.floor(Math.abs(detik)); return Math.floor(d / 60) + ':' + String(d % 60).padStart(2, '0'); };
  const lama = (detik) => { const d = Math.round(detik), m = Math.floor(d / 60), s = d % 60; return [m && m + ' menit', (s || !m) && s + ' detik'].filter(Boolean).join(' '); };
  // Rata-rata detik per soal untuk tiap tes, hanya dari soal yang dijawab. pakai[i] dalam milidetik.
  function rataRata(qs, ans, pakai) {
    const by = {};
    qs.forEach((q, i) => {
      if (!ans[i] || ans[i].pick < 0) return;
      const x = by[q.sub] = by[q.sub] || { n: 0, ms: 0, lewat: 0, saran: 0 }, ms = pakai[i] || 0;
      x.n++; x.ms += ms; x.saran += anjuran(q); if (ms / 1000 > anjuran(q)) x.lewat++;
    });
    return Object.keys(by).map((sub) => ({ sub, n: by[sub].n, lewat: by[sub].lewat, rata: Math.round(by[sub].ms / by[sub].n / 1000), saran: Math.round(by[sub].saran / by[sub].n) }));
  }
  // Menggabungkan rata-rata beberapa latihan, ditimbang menurut jumlah soal yang dijawab.
  function gabung(daftar) {
    const n = daftar.reduce((a, x) => a + x.n, 0), timbang = (k) => Math.round(daftar.reduce((a, x) => a + x[k] * x.n, 0) / n);
    return n ? { n, rata: timbang('rata'), saran: timbang('saran') } : null;
  }
  window.WAKTU = { anjuran, rentang, batas, jam, lama, rataRata, gabung };
})();
