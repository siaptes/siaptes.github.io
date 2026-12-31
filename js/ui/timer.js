// Timer di layar soal.
// Mode belajar: jalan hanya selama soal belum dijawab, jadi membaca pembahasan tidak memakan waktu.
// Mode ujian: jalan terus, juga saat tab ditutupi, dan latihan selesai sendiri saat waktu habis.
(function () {
  const A = window.APP;
  const { el, state, app } = A;
  const { anjuran, batas, jam } = window.WAKTU;
  let detak = null, hitung = 0, sejak = 0, nomor = 0, paketEl, soalEl, garisEl;

  function catat() {
    const kini = Date.now();
    // Laptop tidur bisa membuat jeda panjang; di Mode belajar itu bukan waktu mengerjakan.
    const jeda = Math.max(0, kini - sejak);
    state.pakai[nomor] = (state.pakai[nomor] || 0) + (A.sedangUjian() ? jeda : Math.min(jeda, 3000));
    sejak = kini;
  }
  function berhenti() {
    if (!detak) return;
    clearInterval(detak); detak = null; catat(); A.sesi.simpan();
  }
  const sisaWaktu = () => batas(state.materi, state.qs) - state.pakai.reduce((a, b) => a + (b || 0), 0) / 1000;
  function tulis() {
    const sisa = sisaWaktu();
    const ms = state.pakai[state.i] || 0, saran = anjuran(state.qs[state.i]);
    paketEl.textContent = sisa > 0 ? 'Sisa ' + jam(Math.ceil(sisa)) : 'Waktu habis, lewat ' + jam(sisa);
    paketEl.classList.toggle('lewat', sisa <= 0);
    soalEl.textContent = (state.ans[state.i] && !A.sedangUjian() ? 'Selesai ' : 'Soal ini ') + jam(ms / 1000) + ' / ' + jam(saran);
    soalEl.classList.toggle('lewat', ms / 1000 > saran);
    garisEl.style.width = Math.min(100, ms / 10 / saran) + '%'; garisEl.classList.toggle('lewat', ms / 1000 > saran);
  }
  function jalan() {
    if (detak || app.dataset.view !== 'quiz') return;
    if (!A.sedangUjian() && (document.hidden || state.ans[state.i])) return;
    nomor = state.i; sejak = Date.now();
    detak = setInterval(() => { catat(); if (++hitung % 10 === 0) A.sesi.simpan(); if (A.sedangUjian() && sisaWaktu() <= 0) { A.hasil(); A.fokusJudul(); A.ucap('Waktu habis. Ujian selesai, ini hasilnya.'); } else tulis(); }, 500);
  }
  function kotak() {
    const d = el('div', 'waktu'); d.setAttribute('role', 'timer');
    paketEl = el('b'); soalEl = el('span'); soalEl.title = 'Waktu soal ini / waktu yang dianjurkan';
    // Garis di bawah timer: waktu soal ini terhadap anjuran.
    garisEl = el('i', 'waktu-garis');
    d.append(paketEl, soalEl, garisEl); tulis();
    return d;
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) jalan();
    else if (!A.sedangUjian()) berhenti();
    // HP bisa membuang halaman yang ditinggal, jadi waktunya disimpan sebelum itu.
    else if (detak) { catat(); A.sesi.simpan(); }
  });

  A.timer = { kotak, jalan, berhenti };
})();
