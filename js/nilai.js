// Hitungan untuk riwayat tes, target nilai, dan kuat/lemah. Tanpa DOM, supaya bisa dites.
(function () {
  // Skor ujian per tes: nilai maksimal dan batas lulus (formasi umum).
  const UJIAN = { twk: { max: 150, pass: 65 }, tiu: { max: 175, pass: 80 }, tkp: { max: 225, pass: 166 } };
  const BUKAN_PAKET = ['lama', 'tambahan', 'salah', 'topik'];
  // Latihan yang terlalu pendek atau bukan paket (materi lama, tambahan, ulang salah, topik) tidak dihitung sebagai nilai tes.
  const nilaiTes = (r, sub) => {
    const x = (r.by || {})[sub];
    if (!x || !x.m || x.n < 15 || BUKAN_PAKET.includes(r.materi)) return null;
    return Math.round((x.s / x.m) * UJIAN[sub].max);
  };
  // Latihan Mode belajar yang berhenti di tengah tidak dihitung sebagai nilai. Catatan sebelum ada penanda parsial
  // dikenali dari jumlah jawabannya; Mode ujian selalu mencatat semua soal.
  const tuntas = (r) => !r.parsial && !(r.salah && r.benar && r.by && r.salah.length + r.benar.length < Object.values(r.by).reduce((n, x) => n + x.n, 0));
  const jepit = (sub, v) => Math.min(UJIAN[sub].max, Math.max(UJIAN[sub].pass, Math.round(Number(v)) || UJIAN[sub].pass));

  const SUBS = ['twk', 'tiu', 'tkp'];
  const MIN_TOTAL = SUBS.reduce((a, k) => a + UJIAN[k].pass, 0), MAX_TOTAL = SUBS.reduce((a, k) => a + UJIAN[k].max, 0);
  // Bagi target total ke tiap tes: mulai dari batas lulus, kelebihannya sebanding ruang menuju nilai maksimal.
  function bagi(total) {
    const t = Math.min(MAX_TOTAL, Math.max(MIN_TOTAL, Math.round(Number(total)) || MIN_TOTAL));
    const jatah = SUBS.map((k) => ((t - MIN_TOTAL) * (UJIAN[k].max - UJIAN[k].pass)) / (MAX_TOTAL - MIN_TOTAL));
    const bulat = jatah.map(Math.floor);
    let sisa = t - MIN_TOTAL - bulat.reduce((a, b) => a + b, 0);
    jatah.map((x, i) => [x - bulat[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (sisa > 0) { bulat[i]++; sisa--; } });
    return Object.fromEntries(SUBS.map((k, i) => [k, UJIAN[k].pass + bulat[i]]));
  }

  // Di ujian asli: TWK 30 soal dan TIU 35 soal (benar = 5), TKP 45 soal (tiap jawaban 1 sampai 5).
  function butuhSoal(sub, target) {
    if (sub !== 'tkp') return 'Butuh benar ' + Math.ceil(target / 5) + ' dari ' + UJIAN[sub].max / 5 + ' soal.';
    const n = UJIAN.tkp.max / 5, dasar = target >= 4 * n ? 4 : 3, naik = Math.max(0, target - dasar * n);
    return 'Butuh ' + target + ' poin dari ' + n + ' soal, misalnya ' + naik + ' soal skor ' + (dasar + 1) + ' dan ' + (n - naik) + ' soal skor ' + dasar + '.';
  }

  // "kurang 12" atau "sudah lewat 5" terhadap suatu batas.
  const selisih = (skor, batas) => (skor >= batas ? (skor > batas ? 'sudah lewat ' + (skor - batas) : 'pas tercapai') : 'kurang ' + (batas - skor));
  const terakhir = (runs, sub) => [...runs].sort((a, b) => b.t - a.t).map((r) => nilaiTes(r, sub)).find((v) => v != null);

  // Nilai tertinggi satu paket untuk materi yang dipilih, atau null kalau belum pernah. Satu tes juga diambil dari Simulasinya, karena soalnya sama.
  function terbaik(runs, paket, materi) {
    const subs = materi === 'sim' ? SUBS : [materi];
    const v = runs.filter((r) => r.paket === paket && (r.materi === 'sim' || r.materi === materi)).map((r) => subs.map((k) => nilaiTes(r, k))).filter((x) => x.every((n) => n != null));
    if (!v.length) return null;
    const jumlah = (x) => x.reduce((a, b) => a + b, 0), lulus = (x) => subs.every((k, i) => x[i] >= UJIAN[k].pass);
    return { nilai: Math.max(...v.map(jumlah)), kali: v.length, lulus: v.some(lulus) };
  }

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

  window.NILAI = { UJIAN, BUKAN_PAKET, MIN_TOTAL, MAX_TOTAL, bagi, selisih, terakhir, terbaik, butuhSoal, nilaiTes, tuntas, jepit, butuh, perBab, kuatLemah };
})();
