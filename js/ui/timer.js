// Timer di layar soal. Jalan hanya selama soal belum dijawab, jadi membaca pembahasan tidak memakan waktu.
(function () {
  const A = window.APP;
  const { el, state, app } = A;
  const { ANJURAN, batas, jam } = window.WAKTU;
  let detak = null, sejak = 0, nomor = 0, paketEl, soalEl;

  function catat() {
    const kini = Date.now();
    // Laptop tidur bisa membuat jeda panjang; itu bukan waktu mengerjakan.
    state.pakai[nomor] = (state.pakai[nomor] || 0) + Math.min(Math.max(0, kini - sejak), 3000);
    sejak = kini;
  }
  function berhenti() {
    if (!detak) return;
    clearInterval(detak); detak = null; catat();
  }
  function tulis() {
    const sisa = batas(state.materi, state.qs) - state.pakai.reduce((a, b) => a + (b || 0), 0) / 1000;
    const ms = state.pakai[state.i] || 0, saran = ANJURAN[state.qs[state.i].sub];
    paketEl.textContent = sisa > 0 ? 'Sisa ' + jam(Math.ceil(sisa)) : 'Waktu habis, lewat ' + jam(sisa);
    paketEl.classList.toggle('lewat', sisa <= 0);
    soalEl.textContent = (state.ans[state.i] ? 'Selesai ' : 'Soal ini ') + jam(ms / 1000) + ' / ' + jam(saran);
    soalEl.classList.toggle('lewat', ms / 1000 > saran);
  }
  function jalan() {
    if (detak || document.hidden || app.dataset.view !== 'quiz' || state.ans[state.i]) return;
    nomor = state.i; sejak = Date.now();
    detak = setInterval(() => { catat(); tulis(); }, 500);
  }
  function kotak() {
    const d = el('div', 'waktu'); d.setAttribute('role', 'timer');
    paketEl = el('b'); soalEl = el('span'); soalEl.title = 'Waktu soal ini / waktu yang dianjurkan';
    d.append(paketEl, soalEl); tulis();
    return d;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) berhenti(); else jalan(); });

  A.timer = { kotak, jalan, berhenti };
})();
