// Pop up tanya, dan arah "kembali" (swipe di Mac, tombol kembali di HP dan peramban).
(function () {
  const A = window.APP;
  const { el, state, app } = A;

  // Pop up dengan satu pertanyaan. Bukan confirm(), yang bisa diblokir di dalam bingkai artifact.
  // Esc, klik di luar, dan tombol batal sama-sama menutup tanpa melakukan apa-apa.
  let kotak = null;
  const tutup = () => { if (kotak) { const k = kotak; kotak = null; k.close(); k.remove(); } };
  // aksiBatal: opsional, dijalankan hanya kalau tombol batalnya yang ditekan.
  function tanya({ judul, isi, ya, batal, bahaya, aksi, aksiBatal }) {
    tutup();
    const d = kotak = el('dialog', 'tanya'), h = el('h2', null, judul), p = el('p', null, isi), w = el('div', 'actions');
    h.id = 'tanya-judul'; p.id = 'tanya-isi'; d.setAttribute('aria-labelledby', h.id); d.setAttribute('aria-describedby', p.id);
    const tidak = el('button', 'ghost half', batal), jadi = el('button', 'primary half' + (bahaya ? ' bahaya' : ''), ya);
    tidak.onclick = () => { tutup(); if (aksiBatal) { aksiBatal(); A.fokusJudul(); } };
    jadi.onclick = () => { tutup(); aksi(); A.fokusJudul(); };
    d.oncancel = (e) => { e.preventDefault(); tutup(); };
    d.onclick = (e) => { if (e.target === d) tutup(); };
    w.append(tidak, jadi); d.append(h, p, w); document.body.append(d);
    d.showModal(); tidak.focus();
  }

  // Menu utama adalah satu entri riwayat peramban; layar lain adalah satu entri di atasnya.
  const didalam = () => !!(history.state && history.state.dalam);
  let pulang = false;
  // Peramban tidak ikut mengatur gulungan: menu selalu dibuka dari atas, tempat kartu Lanjutkan.
  history.scrollRestoration = 'manual';
  function masuk() { if (!pulang && !didalam()) try { history.pushState({ dalam: true }, ''); } catch (e) { /* bingkai menolak: tombol di layar tetap jalan */ } }
  function keluar() { if (!pulang && didalam()) { pulang = true; window.scrollTo(0, 0); history.back(); } }
  const diMenu = () => app.dataset.view === 'home' && state.tab === 'latihan';

  window.addEventListener('popstate', () => {
    if (didalam()) return;
    // Kembali yang diminta aplikasi sendiri. Kalau layar lain sudah terbuka lagi sebelum selesai, catat ulang.
    if (pulang) { pulang = false; if (!diMenu()) masuk(); return; }
    if (diMenu()) return;
    if (kotak) { tutup(); history.forward(); return; }
    if (app.dataset.view === 'home') state.tab = 'latihan';
    else if (app.dataset.view === 'quiz' && !A.keluarKuis()) { history.forward(); return; }
    A.menu(); window.scrollTo(0, 0);
    A.fokusJudul();
  });

  A.tanya = tanya;
  A.arah = { masuk, keluar, tutup };
})();
