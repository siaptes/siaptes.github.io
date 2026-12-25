// Hitungan untuk riwayat tes, target nilai, dan kuat/lemah. Tanpa DOM, supaya bisa dites.
(function () {
  // Skor ujian per tes: nilai maksimal dan batas lulus (formasi umum).
  const UJIAN = { twk: { max: 150, pass: 65 }, tiu: { max: 175, pass: 80 }, tkp: { max: 225, pass: 166 } };
  // Latihan yang terlalu pendek atau bukan paket (materi lama, tambahan, ulang salah) tidak dihitung sebagai nilai tes.
  const nilaiTes = (r, sub) => {
    const x = (r.by || {})[sub];
    if (!x || !x.m || x.n < 15 || ['lama', 'tambahan', 'salah'].includes(r.materi)) return null;
    return Math.round((x.s / x.m) * UJIAN[sub].max);
  };
  const jepit = (sub, v) => Math.min(UJIAN[sub].max, Math.max(UJIAN[sub].pass, Math.round(Number(v)) || UJIAN[sub].pass));

  // Perkiraan jumlah latihan lagi sampai target, dari kenaikan rata-rata 8 latihan terakhir (garis lurus).
  function butuh(runs, sub, target) {
    const v = [...runs].sort((a, b) => a.t - b.t).map((r) => nilaiTes(r, sub)).filter((x) => x != null).slice(-8);
    if (!v.length) return { status: 'kosong' };
    const akhir = v.slice(-3), rata = Math.round(akhir.reduce((a, b) => a + b, 0) / akhir.length);
    const d = { rata, jumlah: v.length };
    if (v.length < 3) return { ...d, status: 'kurang', lagi: 3 - v.length };
    if (rata >= target) return { ...d, status: 'tercapai' };
    const n = v.length, mx = (n - 1) / 2, my = v.reduce((a, b) => a + b, 0) / n;
    const naik = v.reduce((a, y, x) => a + (x - mx) * (y - my), 0) / v.reduce((a, y, x) => a + (x - mx) ** 2, 0);
    if (naik <= 0.5) return { ...d, status: 'datar' };
    return { ...d, status: 'perkiraan', kali: Math.ceil((target - rata) / naik) };
  }

  // Persentase benar per bab. daftar = [{ sub, bab, benar, total }], urut dari yang terlemah.
  function perBab(jawaban) {
    const m = new Map();
    jawaban.forEach(({ sub, bab, benar }) => {
      const k = sub + '|' + bab, x = m.get(k) || { sub, bab, benar: 0, total: 0 };
      x.total++; if (benar) x.benar++; m.set(k, x);
    });
    return [...m.values()].map((x) => ({ ...x, p: Math.round((x.benar / x.total) * 100) })).sort((a, b) => a.p - b.p);
  }
  // Kuat ≥ 75%, lemah < 60%. Bab dengan jawaban kurang dari min belum dinilai.
  const kuatLemah = (daftar, min) => {
    const cukup = daftar.filter((x) => x.total >= min);
    return { dinilai: cukup.length, lemah: cukup.filter((x) => x.p < 60), kuat: cukup.filter((x) => x.p >= 75).reverse() };
  };

  window.NILAI = { UJIAN, nilaiTes, jepit, butuh, perBab, kuatLemah };
})();
