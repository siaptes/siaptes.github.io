// Layar soal: peta nomor, opsi, pembahasan, skor berjalan.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { app } = A;
  const { skor: score, maks } = window.DRILL;

  function buka(qs) { A.timer.berhenti(); A.sesi.lepas(); state.qs = qs; state.i = 0; state.ans = []; state.pakai = []; state.ragu = []; state.saved = false; kuis(); }
  function mulai() { buka(window.DRILL.build(state.paket, state.materi)); }
  function ulang(qs) { state.materi = 'salah'; buka(qs); }

  // Latihan satu bab: yang terakhir salah dulu, lalu yang belum pernah dijawab, lalu sisanya.
  function latihTopik(sub, bab) {
    const salah = window.RIWAYAT.belumBenar(), pernah = new Set(window.RIWAYAT.daftar().flatMap((r) => r.benar || []));
    const urut = (q) => (salah.has(q.id) ? 0 : pernah.has(q.id) ? 2 : 1);
    const qs = [...window.DRILL.semua().values()].filter((q) => q.sub === sub && q.bab === bab)
      .map((q) => [urut(q), Math.random(), q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, A.SOAL_TOPIK).map((x) => x[2]);
    // Bisa dimulai dari Nilai saya; keluarnya ke tab Latihan, tempat kartu Lanjutkan.
    state.tab = 'latihan'; state.materi = 'topik'; buka(qs);
  }

  function hasilPerSoal(s = state) {
    const salah = [], benar = [];
    s.qs.forEach((q, i) => { const a = s.ans[i]; if (a) (score(q, a) === maks(q) ? benar : salah).push(q.id); });
    return { salah, benar };
  }

  // Meninggalkan layar soal. false = masih ditanyakan atau pindah ke layar hasil, jadi belum sampai menu.
  function keluarKuis() {
    if (state.saved) { A.hasil(); return false; }
    const n = state.ans.filter(Boolean).length;
    if (!n) return true;
    A.tanya({
      judul: 'Berhenti dulu?', isi: n + ' dari ' + state.qs.length + ' soal sudah dijawab. Jawaban dan sisa waktumu disimpan, jadi bisa dilanjutkan dari menu.',
      batal: 'Tetap di sini', ya: 'Ke menu', aksi: () => A.menu(),
    });
    return false;
  }

  function kuis() {
    A.arah.masuk();
    A.timer.berhenti();
    app.dataset.view = 'quiz';
    document.title = 'Soal ' + (state.i + 1) + ' dari ' + state.qs.length + ' · Siap Tes';
    const ujian = A.sedangUjian();
    const q = state.qs[state.i];
    const done = state.ans[state.i];
    app.replaceChildren();

    const nav = el('div', 'nav');
    const menu = el('button', 'link', state.saved ? '‹ Hasil' : '‹ Menu'); menu.onclick = () => { if (keluarKuis()) A.menu(); };
    nav.append(menu, A.timer.kotak());
    app.append(nav, numberMap());
    { const cur = document.querySelector('.mchip.cur'); if (cur) { const m = cur.parentNode; m.scrollLeft = cur.offsetLeft - m.clientWidth / 2 + cur.offsetWidth / 2; m.scrollTop = cur.offsetTop - 4; } }
    if (!ujian) { const sj = skorJalan(q.sub); if (sj) app.append(sj); }

    const card = el('section', 'card');
    const kepala = el('div', 'soal-kepala'), ket = el('div');
    ket.append(el('h1', 'tag', NAMA[q.sub] + ' · ' + A.judul(q.bab)), el('div', 'count', 'Soal ' + (state.i + 1) + ' dari ' + state.qs.length));
    const no = el('span', 'soal-no', String(state.i + 1)); no.setAttribute('aria-hidden', 'true');
    kepala.append(no, ket); if (ujian) kepala.append(tombolRagu());
    card.append(kepala, el('p', 'qtext', q.q));
    if (q.fig) { const fw = el('div', 'figwrap'); fw.innerHTML = q.fig; card.append(fw); }
    const list = el('div', 'opts' + (q.opts[0].svg ? ' figopts' : ''));
    q.opts.forEach((o, i) => {
      const b = el('button', 'opt' + (o.svg ? ' figopt' : ''));
      const tx = el('span', 'otx'); if (o.svg) tx.innerHTML = o.svg; else tx.append(el('span', 'teks', o.t));
      b.append(el('span', 'ltr', A.LETTERS[i]), tx);
      if (ujian) b.setAttribute('aria-pressed', String(!!done && done.pick === i));
      b.onclick = () => (ujian ? pilih(i) : choose(i));
      list.append(b);
    });
    card.append(list);
    app.append(card);

    const fb = el('div', 'fb'); fb.id = 'fb'; app.append(fb);
    if (done && !ujian) paint();
    const kaki = controls();
    const pintas = el('p', 'pintasan'), mati = A.pintasan.mati();
    if (!mati) pintas.append(el('kbd', null, 'A'), ' sampai ', el('kbd', null, 'E'), ' menjawab', el('span', 'jeda'));
    const ubah = el('button', 'link', mati ? 'Nyalakan pintasan A sampai E' : 'Matikan pintasan huruf');
    ubah.onclick = () => { A.pintasan.ubah(); const y = scrollY; kuis(); window.scrollTo(0, y); app.querySelector('.pintasan .link').focus({ preventScroll: true }); };
    pintas.append(el('kbd', null, '←'), ' ', el('kbd', null, '→'), ' pindah soal', el('span', 'jeda'), ubah);
    kaki.append(pintas); app.append(kaki);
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
    d.append(A.nilai.penggaris(k, skor));
    return d;
  }

  // Mode ujian: menandai soal yang masih ragu, supaya mudah ditemukan lagi di daftar nomor.
  function tombolRagu() {
    const b = el('button', 'ragu', 'Ragu-ragu'); b.setAttribute('aria-pressed', String(!!state.ragu[state.i]));
    b.onclick = () => {
      const on = state.ragu[state.i] = !state.ragu[state.i], c = document.querySelector('.mchip.cur');
      b.setAttribute('aria-pressed', String(on)); c.classList.toggle('tanda', on); c.setAttribute('aria-label', namaNomor(state.i));
      A.sesi.simpan();
    };
    return b;
  }

  // Kaki layar: Sebelumnya, Buka jawabannya, dan Lewati satu kelompok; Selesai dan pintasan di bawahnya.
  function controls() {
    const w = el('div', 'actions'), kaki = el('div', 'kaki');
    const last = state.i + 1 === state.qs.length, siap = state.ans[state.i] || A.sedangUjian();
    if (state.i > 0) {
      const prev = el('button', 'ghost mundur', 'Sebelumnya');
      prev.onclick = () => { state.i--; kuis(); };
      w.append(prev);
    }
    if (!siap) { const skip = el('button', 'link buka', 'Buka jawabannya'); skip.onclick = () => choose(-1); w.append(skip); }
    // Biru hanya kalau soal ini sudah dijawab. Sebelum itu yang utama adalah opsinya.
    const next = el('button', (siap ? 'primary' : 'ghost') + ' half', last ? 'Lihat hasil' : siap ? 'Berikutnya, soal\u00a0' + (state.i + 2) : 'Lewati ke soal\u00a0' + (state.i + 2));
    next.onclick = () => { if (last) selesai(); else { state.i++; kuis(); } };
    w.append(next);
    // Setelah dijawab, tombolnya menempel di bawah layar selama pembahasan digulir.
    if (siap) { w.classList.add('dock'); app.append(w); } else kaki.append(w);
    if (!last) { const fin = el('button', 'link tamat', 'Selesai di sini, lihat hasil'); fin.onclick = selesai; kaki.append(fin); }
    return kaki;
  }

  // Di Mode ujian hasil tidak bisa dibatalkan, jadi ditanyakan dulu. Mode belajar hanya ditanya kalau masih ada soal kosong.
  function selesai() {
    const kosong = state.qs.filter((q, i) => !state.ans[i]).length;
    if (!A.sedangUjian()) {
      if (state.saved || !kosong) return A.hasil();
      return A.tanya({
        judul: 'Lihat hasil sekarang?', isi: kosong + ' soal belum dijawab, jadi nilainya tidak masuk Nilai saya. Setelah ini latihannya tidak bisa dilanjutkan.',
        batal: 'Kembali ke soal', ya: 'Lihat hasil', aksi: () => A.hasil(),
      });
    }
    const ragu = state.qs.filter((q, i) => state.ragu[i]).length;
    A.tanya({
      judul: 'Selesaikan ujian?', isi: (kosong ? kosong + ' soal belum dijawab. ' : 'Semua soal sudah dijawab. ') + (ragu ? ragu + ' soal masih ditandai ragu-ragu. ' : '') + 'Setelah ini jawaban tidak bisa diubah.',
      batal: ragu ? 'Cek yang ragu' : 'Kembali ke soal', aksiBatal: ragu ? () => { state.i = state.ragu.indexOf(true); kuis(); } : null, ya: 'Selesai', aksi: () => A.hasil(),
    });
  }

  // Nama tombol nomor memuat teks yang terlihat, misalnya "1 A", supaya bisa dipanggil lewat kontrol suara (WCAG 2.5.3).
  function namaNomor(i) {
    const q = state.qs[i], a = state.ans[i], ragu = A.sedangUjian() && state.ragu[i] ? ', ragu-ragu' : '';
    if (!a) return 'Soal ' + (i + 1) + ragu;
    const status = A.sedangUjian() ? 'dijawab' : a.pick < 0 ? 'dilewati' : q.sub === 'tkp' ? 'skor ' + score(q, a) : score(q, a) ? 'benar' : 'salah';
    return 'Soal ' + (i + 1) + ' ' + (a.pick < 0 ? '–' : A.LETTERS[a.pick]) + ', ' + status + ragu;
  }

  // Deretan nomor soal: klik untuk loncat ke soal mana pun (tanpa mengunci jawaban).
  function numberMap() {
    const m = el('div', 'map');
    state.qs.forEach((q, i) => {
      const a = state.ans[i];
      let cls = 'mchip';
      if (i === state.i) cls += ' cur';
      if (a && A.sedangUjian()) cls += ' isi'; else if (a) cls += a.pick < 0 ? ' sk' : score(q, a) === maks(q) ? ' ok' : q.sub === 'tkp' ? ' md' : ' no';
      if (state.ragu[i] && A.sedangUjian()) cls += ' tanda';
      if (i > 0 && state.qs[i - 1].sub !== q.sub) cls += ' gap';
      const b = el('button', cls); b.append(el('span', null, String(i + 1)), ' ', el('i', null, a ? (a.pick < 0 ? '–' : A.LETTERS[a.pick]) : ''));
      b.title = NAMA[q.sub] + ' · ' + A.judul(q.bab);
      b.setAttribute('aria-label', namaNomor(i));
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
    const c = document.querySelector('.mchip.cur'); c.classList.add('isi'); c.querySelector('i').textContent = A.LETTERS[i];
    c.setAttribute('aria-label', namaNomor(state.i));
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
      const tag = el('div', 'otag', mine && key ? 'Jawabanmu, ' + kunci.toLowerCase() : mine ? 'Jawabanmu' : kunci);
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
    const huruf = A.LETTERS[q.opts.findIndex((o) => (q.sub === 'tkp' ? o.score === 5 : o.ok))];
    fb.className = 'fb show ' + (a.pick >= 0 && sc === maks(q) ? 'good' : 'bad');
    const kepala = el('strong', null, head);
    if (sc !== maks(q)) kepala.append(el('span', null, (q.sub === 'tkp' ? ', terbaik ' : ', kuncinya ') + huruf));
    fb.append(kepala);
    fb.append(el('h2', 'lab', 'Pembahasan'), el('p', 'ex', q.e));
    { const vz = A.bahas.ilustrasi(q); if (vz) fb.append(vz); }
    fb.append(A.bahas.caraCepat(q));
  }

  A.kuis = kuis;
  A.numberMap = numberMap;
  A.keluarKuis = keluarKuis;
  A.mulai = mulai;
  A.ulang = ulang;
  A.latihTopik = latihTopik;
  A.hasilPerSoal = hasilPerSoal;
})();
