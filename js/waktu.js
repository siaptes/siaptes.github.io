// Hitungan timer paket dan anjuran detik per soal. Tanpa DOM, supaya bisa dites.
(function () {
  // Anjuran, bukan aturan resmi: tengah dari saran beberapa situs persiapan SKD (TWK 40-50, TIU 60-80, TKP 30-47 detik).
  // Untuk 110 soal totalnya 93 menit, jadi tersisa hampir 7 menit dari 100 menit ujian.
  const ANJURAN = { twk: 45, tiu: 70, tkp: 40 };
  const UJIAN_DETIK = 100 * 60;
  // Batas paket: simulasi 100 menit seperti ujian; latihan lain dijumlah dari anjuran tiap soal.
  const batas = (materi, qs) => (materi === 'sim' ? UJIAN_DETIK : qs.reduce((a, q) => a + ANJURAN[q.sub], 0));
  const jam = (detik) => { const d = Math.floor(Math.abs(detik)); return Math.floor(d / 60) + ':' + String(d % 60).padStart(2, '0'); };
  const lama = (detik) => { const d = Math.round(detik), m = Math.floor(d / 60), s = d % 60; return [m && m + ' menit', (s || !m) && s + ' detik'].filter(Boolean).join(' '); };
  // Rata-rata detik per soal untuk tiap tes, hanya dari soal yang dijawab. pakai[i] dalam milidetik.
  function rataRata(qs, ans, pakai) {
    const by = {};
    qs.forEach((q, i) => {
      if (!ans[i] || ans[i].pick < 0) return;
      const x = by[q.sub] = by[q.sub] || { n: 0, ms: 0, lewat: 0 }, ms = pakai[i] || 0;
      x.n++; x.ms += ms; if (ms / 1000 > ANJURAN[q.sub]) x.lewat++;
    });
    return Object.keys(by).map((sub) => ({ sub, n: by[sub].n, lewat: by[sub].lewat, rata: Math.round(by[sub].ms / by[sub].n / 1000) }));
  }
  window.WAKTU = { ANJURAN, batas, jam, lama, rataRata };
})();
