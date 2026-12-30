// Layar soal: peta nomor, opsi, pembahasan, skor berjalan.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { app } = A;
  const { skor: score, maks } = window.DRILL;
  const { UJIAN, selisih, jepit } = window.NILAI;

  function buka(qs) { A.timer.berhenti(); A.sesi.lepas(); state.qs = qs; state.i = 0; state.ans = []; state.pakai = []; state.saved = false; kuis(); }
  function mulai() { buka(window.DRILL.build(state.paket, state.materi)); }
  function ulang(qs) { state.materi = 'salah'; buka(qs); }

  function hasilPerSoal() {
    const salah = [], benar = [];
    state.qs.forEach((q, i) => { const a = state.ans[i]; if (a) (score(q, a) === maks(q) ? benar : salah).push(q.id); });
    return { salah, benar };
  }

  function kuis() {
    A.timer.berhenti();
    app.dataset.view = 'quiz';
    const ujian = A.sedangUjian();
    const q = state.qs[state.i];
    const done = state.ans[state.i];
    app.replaceChildren();

    const nav = el('div', 'nav');
    const menu = el('button', 'link', '‹ Menu'); menu.onclick = () => {
      if (state.saved || !state.ans.some(Boolean)) return A.menu();
      // Dua kali tekan: tanpa dialog confirm(), yang bisa diblokir di dalam bingkai artifact.
      if (!menu.dataset.yakin) { menu.dataset.yakin = '1'; menu.textContent = 'Jawaban belum selesai. Tekan lagi untuk keluar'; return; }
      A.timer.berhenti(); A.sesi.hapus();
      window.RIWAYAT.tambah({ t: Date.now(), parsial: true, ...hasilPerSoal() });
      A.menu();
    };
    nav.append(menu, el('div', 'count', 'Soal ' + (state.i + 1) + ' dari ' + state.qs.length));
    const top = el('div', 'top'); top.append(el('div', 'tag', NAMA[q.sub] + ' · ' + q.bab));
    const prog = el('div', 'prog'); const pb = el('div', 'prog-b'); pb.style.width = ((state.i + (done ? 1 : 0)) / state.qs.length) * 100 + '%'; prog.append(pb);
    app.append(nav, A.timer.kotak(), top, prog);
    if (!ujian) { const sj = skorJalan(q.sub); if (sj) app.append(sj); }
    app.append(numberMap());
    { const cur = document.querySelector('.mchip.cur'); if (cur && cur.scrollIntoView) { const m = cur.parentNode; m.scrollLeft = cur.offsetLeft - m.clientWidth / 2 + cur.offsetWidth / 2; } }

    const card = el('section', 'card');
    card.append(el('p', 'qtext', q.q));
    if (q.fig) { const fw = el('div', 'figwrap'); fw.innerHTML = q.fig; card.append(fw); }
    const list = el('div', 'opts' + (q.opts[0].svg ? ' figopts' : ''));
    q.opts.forEach((o, i) => {
      const b = el('button', 'opt' + (o.svg ? ' figopt' : ''));
      const tx = el('span', 'otx'); if (o.svg) tx.innerHTML = o.svg; else tx.textContent = o.t;
      b.append(el('span', 'ltr', A.LETTERS[i]), tx);
      if (ujian) b.setAttribute('aria-pressed', String(!!done && done.pick === i));
      b.onclick = () => (ujian ? pilih(i) : choose(i));
      list.append(b);
    });
    card.append(list);
    app.append(card);

    const fb = el('div', 'fb'); fb.id = 'fb'; app.append(fb);
    if (done && !ujian) paint(); else if (!ujian) {
      const skip = el('button', 'link skip', 'Menyerah, tampilkan jawaban'); skip.onclick = () => choose(-1);
      app.append(skip);
    }
    app.append(controls());
    app.append(el('p', 'pintasan', 'Keyboard: A sampai E menjawab, panah kiri dan kanan pindah soal.'));
    A.timer.jalan();
    A.sesi.simpan();
    window.scrollTo(0, 0);
  }

  // Skor ujian yang sudah terkumpul untuk tes dari soal yang sedang dibuka.
  function skorJalan(k) {
    if (!['sim', 'tiu', 'twk', 'tkp'].includes(state.materi)) return null;
    let skor = 0;
    state.qs.forEach((q, i) => { if (q.sub === k) skor += score(q, state.ans[i]) * (k === 'tkp' ? 1 : 5); });
    const d = el('div', 'skorjalan'); d.append(el('b', null, 'Skor ' + NAMA[k] + ': ' + skor));
    [['Passing grade', UJIAN[k].pass], ['Target', jepit(k, A.target[k])]].forEach(([nama, batas]) => {
      d.append(el('span', skor >= batas ? 'kl-ok' : '', nama + ' ' + batas + ': ' + selisih(skor, batas)));
    });
    return d;
  }

  function controls() {
    const w = el('div', 'actions');
    const prev = el('button', 'ghost half', '‹ Sebelumnya');
    prev.disabled = state.i === 0;
    prev.onclick = () => { state.i--; kuis(); };
    const last = state.i + 1 === state.qs.length;
    const next = el('button', 'primary half', last ? 'Lihat hasil' : 'Berikutnya ›');
    next.onclick = () => { if (last) selesai(next); else { state.i++; kuis(); } };
    w.append(prev, next);
    if (state.ans[state.i] || A.sedangUjian()) w.classList.add('dock');
    const wrap = document.createDocumentFragment();
    const fin = el('button', 'link skip', 'Selesai, lihat hasil sekarang'); fin.onclick = () => selesai(fin);
    wrap.append(w, fin);
    return wrap;
  }

  // Di Mode ujian hasil tidak bisa dibatalkan, jadi perlu dua kali tekan.
  function selesai(tombol) {
    if (!A.sedangUjian() || tombol.dataset.yakin) return A.hasil();
    const kosong = state.qs.filter((q, i) => !state.ans[i]).length;
    tombol.dataset.yakin = '1'; tombol.textContent = (kosong ? kosong + ' soal belum dijawab. ' : '') + 'Tekan lagi untuk selesai';
  }

  // Deretan nomor soal: klik untuk loncat ke soal mana pun (tanpa mengunci jawaban).
  function numberMap() {
    const m = el('div', 'map');
    state.qs.forEach((q, i) => {
      const a = state.ans[i];
      let cls = 'mchip';
      if (i === state.i) cls += ' cur';
      if (a && A.sedangUjian()) cls += ' isi'; else if (a) cls += a.pick < 0 ? ' sk' : score(q, a) === maks(q) ? ' ok' : q.sub === 'tkp' ? ' md' : ' no';
      if (i > 0 && state.qs[i - 1].sub !== q.sub) cls += ' gap';
      const b = el('button', cls, String(i + 1));
      b.title = NAMA[q.sub] + ' · ' + q.bab;
      b.setAttribute('aria-label', 'Soal ' + (i + 1) + (a ? ', sudah dijawab' : ''));
      if (i === state.i) b.setAttribute('aria-current', 'true'); else b.tabIndex = -1;
      b.onclick = () => { state.i = i; kuis(); };
      m.append(b);
    });
    m.setAttribute('role', 'group'); m.setAttribute('aria-label', 'Daftar nomor soal');
    m.onkeydown = (e) => {
      const ke = e.key === 'ArrowLeft' ? e.target.previousElementSibling : e.key === 'ArrowRight' ? e.target.nextElementSibling : null;
      if (ke) { e.preventDefault(); ke.focus(); }
    };
    return m;
  }

  // Mode ujian: menandai pilihan tanpa memberi tahu benar atau salah; boleh diganti kapan saja.
  function pilih(i) {
    state.ans[state.i] = { pick: i };
    document.querySelectorAll('.opt').forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    document.querySelector('.mchip.cur').classList.add('isi');
    A.sesi.simpan();
  }

  function choose(i) {
    if (state.ans[state.i]) return;
    A.timer.berhenti();
    state.ans[state.i] = { pick: i };
    kuis();
  }

  // Menandai opsi dan menampilkan pembahasan untuk soal yang sudah dijawab/dilewati.
  function paint() {
    const q = state.qs[state.i], a = state.ans[state.i];
    const btns = [...document.querySelectorAll('.opt')];
    const sc = score(q, a);
    btns.forEach((b, k) => {
      b.disabled = true;
      if (q.sub === 'tkp') {
        b.querySelector('.otx').prepend(el('span', 's s' + q.opts[k].score, q.opts[k].score + ' poin'));
        { const tx = b.querySelector('.otx'); if (tx) { const al = A.bahas.alasan(q, q.opts[k]); tx.append(el('div', 'why', al ? 'Skor ' + q.opts[k].score + ': ' + al : 'Pola skor ' + q.opts[k].score + ': ' + A.bahas.pola(q.bab, q.opts[k].score))); } }
        if (k === a.pick) b.classList.add(sc === 5 ? 'right' : 'mid'); else if (q.opts[k].score === 5) b.classList.add('right');
      } else {
        if (q.sub === 'twk') { const al = A.bahas.alasan(q, q.opts[k]), wt = al || A.bahas.polaTwk(q.bab, q.opts[k].ok), tx = b.querySelector('.otx'); if (wt && tx) tx.append(el('div', 'why', wt)); }
        if (q.opts[k].ok) b.classList.add('right'); else if (k === a.pick) b.classList.add('wrong');
      }
    });
    // Hanya jawaban sendiri dan kunci yang terbuka; opsi lain dilipat.
    const others = [];
    btns.forEach((b, k) => {
      const mine = k === a.pick, key = q.sub === 'tkp' ? q.opts[k].score === 5 : q.opts[k].ok;
      if (!mine && !key) { b.hidden = true; others.push(b); return; }
      const kunci = q.sub === 'tkp' ? 'Skor tertinggi' : 'Kunci';
      const tag = el('div', 'otag', mine && key ? '✓ Jawaban Anda · ' + kunci.toLowerCase() : mine ? '✗ Jawaban Anda' : '✓ ' + kunci);
      const poin = b.querySelector('.otx .s'); if (poin) tag.append(' ', poin);
      b.querySelector('.otx').prepend(tag);
    });
    if (others.length) {
      const label = 'Lihat ' + others.length + ' opsi lain';
      const more = el('button', 'link', label); more.setAttribute('aria-expanded', 'false');
      more.onclick = () => {
        const open = others[0].hidden;
        others.forEach((b) => { b.hidden = !open; });
        more.textContent = open ? 'Tutup opsi lain' : label; more.setAttribute('aria-expanded', String(open));
      };
      document.querySelector('.opts').after(more);
    }

    const fb = document.getElementById('fb');
    const head = a.pick < 0 ? 'Dilewati' : q.sub === 'tkp' ? (sc === 5 ? 'Skor 5: pilihan terbaik' : 'Kamu dapat skor ' + sc + ' dari 5') : sc ? 'Benar' : 'Salah';
    fb.className = 'fb show ' + (a.pick >= 0 && sc === maks(q) ? 'good' : 'bad');
    fb.append(el('strong', null, head));
    fb.append(el('div', 'lab', 'Pembahasan'), el('p', 'ex', q.e));
    { const vz = A.bahas.ilustrasi(q); if (vz) fb.append(vz); }
    fb.append(A.bahas.caraCepat(q));
  }

  A.kuis = kuis;
  A.mulai = mulai;
  A.ulang = ulang;
  A.hasilPerSoal = hasilPerSoal;
})();
