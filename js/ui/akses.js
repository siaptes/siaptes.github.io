// Aksesibilitas: fokus tidak hilang saat layar digambar ulang, pintasan keyboard, dan pengumuman untuk pembaca layar.
(function () {
  const A = window.APP;
  const { app, el } = A;

  // Wilayah "live": teks yang ditaruh di sini dibacakan pembaca layar.
  const suara = el('div', 'sr'); suara.setAttribute('role', 'status'); suara.id = 'suara';
  document.body.append(suara);
  const ucap = A.ucap = (teks) => { suara.textContent = teks; };

  const nama = (x) => x.getAttribute('aria-label') || x.textContent;
  const kembar = (x) => [...app.querySelectorAll(x.tagName)].filter((y) => nama(y) === nama(x));
  const fokus = (x) => { if (x) x.focus({ preventScroll: true }); };
  const fokusBaca = (x) => { if (x) { x.tabIndex = -1; fokus(x); } };

  // Sesudah pop up atau swipe kembali: tidak ada tombol asal, jadi fokus ke judul layar yang baru.
  A.fokusJudul = () => { if (!app.contains(document.activeElement)) fokusBaca(app.querySelector(app.dataset.view === 'quiz' ? '.qtext' : 'h1')); };

  // Layar digambar ulang dari nol, jadi ingat tombol yang dipakai sebelum gambar ulang, lalu cari lagi sesudahnya.
  let jejak = null;
  function catat(e) {
    const x = e.target.closest('button, input, summary');
    jejak = x && app.contains(x) ? { x, tag: x.tagName, nama: nama(x), ke: kembar(x).indexOf(x), opsi: x.classList.contains('opt'), soal: A.state.i, layar: app.dataset.view } : null;
  }
  function pulihkan() {
    const j = jejak; jejak = null;
    if (!j) return;
    if (j.x.isConnected) return;
    if (app.contains(document.activeElement)) return; // penangan tombolnya sudah mengatur fokus sendiri
    const quiz = app.dataset.view === 'quiz', pindah = j.layar !== app.dataset.view || (quiz && j.soal !== A.state.i);
    const hasil = quiz && app.querySelector('.fb.show > strong');
    if (j.opsi && hasil) { // Baru menjawab: bacakan benar atau salah, lalu siap lanjut dengan Enter.
      ucap(hasil.textContent + '. ' + app.querySelector('.fb .ex').textContent);
      return fokus(app.querySelector('.actions .primary'));
    }
    if (pindah) return fokusBaca(app.querySelector(quiz ? '.qtext' : 'h1'));
    const sama = [...app.querySelectorAll(j.tag)].filter((y) => nama(y) === j.nama)[j.ke];
    if (sama && !sama.disabled) fokus(sama); else fokusBaca(app.querySelector(quiz ? '.qtext' : 'h1'));
  }
  // capture jalan sebelum penangan tombol, bubble sesudahnya.
  ['click', 'change'].forEach((t) => { document.addEventListener(t, catat, true); document.addEventListener(t, pulihkan); });

  // Pintasan huruf bisa dimatikan (WCAG 2.1.4): kontrol suara bisa mengetik huruf tanpa sengaja.
  // Di layar sentuh petunjuk dan tombolnya disembunyikan, jadi pintasannya juga mati.
  const LS = 'siapTesPintasan';
  let mati = false;
  try { mati = localStorage.getItem(LS) === 'mati'; } catch (e) { /* pakai bawaan */ }
  A.pintasan = {
    mati: () => mati,
    nyala: () => !mati && !matchMedia('(pointer: coarse)').matches,
    ubah: () => { mati = !mati; try { localStorage.setItem(LS, mati ? 'mati' : 'nyala'); } catch (e) { /* abaikan */ } },
  };

  // Layar soal: A sampai E menjawab, panah kiri dan kanan pindah soal.
  document.addEventListener('keydown', (e) => {
    if (app.dataset.view !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest('input, dialog')) return;
    const nomor = 'abcde'.indexOf(e.key.toLowerCase());
    const panah = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (nomor >= 0 && A.pintasan.nyala()) {
      const o = app.querySelectorAll('.opt')[nomor];
      if (o && !o.disabled && !o.hidden) { e.preventDefault(); o.click(); if (A.sedangUjian()) ucap('Pilihan ' + A.LETTERS[nomor] + ' dipilih'); }
    } else if (panah) {
      const ke = A.state.i + panah;
      if (e.target.closest('.map, .figwrap') || ke < 0 || ke >= A.state.qs.length) return;
      e.preventDefault();
      app.querySelectorAll('.map .mchip')[ke].click();
      fokusBaca(app.querySelector('.qtext'));
    }
  });
})();
