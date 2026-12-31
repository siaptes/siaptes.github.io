// Layar hasil: skor per tes, kuat/lemah, dan daftar yang perlu diulang.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { app } = A;
  const { skor: score, maks } = window.DRILL;
  const { selisih, jepit } = window.NILAI;

  const detikTotal = () => state.pakai.reduce((x, y) => x + (y || 0), 0) / 1000;
  function simpan(by, bad) {
    const waktu = { total: Math.round(detikTotal()), sub: Object.fromEntries(window.WAKTU.rataRata(state.qs, state.ans, state.pakai).map(({ sub, n, rata, saran }) => [sub, { n, rata, saran }])) };
    const weak = {}; bad.forEach(({ q }) => { weak[q.bab] = (weak[q.bab] || 0) + 1; });
    const rec = { ...A.hasilPerSoal(), t: Date.now(), paket: state.paket, materi: state.materi, by: Object.fromEntries(Object.keys(by).map((k) => [k, { s: by[k].s, m: by[k].m, n: by[k].n }])), weak, waktu, ...(state.ujian && { mode: 'ujian' }) };
    window.RIWAYAT.tambah(rec);
  }

  // Waktu total dan rata-rata per soal dibanding anjuran.
  function waktuBox() {
    const { batas, lama, rataRata } = window.WAKTU;
    const b = el('section', 'card'), total = detikTotal(), jatah = batas(state.materi, state.qs);
    b.append(el('h2', null, 'Waktu pengerjaan'), el('div', total > jatah ? 'kl-no' : 'kl-ok', 'Terpakai ' + lama(total) + ' dari ' + lama(jatah)));
    rataRata(state.qs, state.ans, state.pakai).forEach((x) => {
      b.append(el('div', x.rata > x.saran ? 'kl-no' : 'kl-ok', NAMA[x.sub] + ': rata-rata ' + x.rata + ' detik per soal (anjuran ' + x.saran + '), ' + x.lewat + ' dari ' + x.n + ' soal lewat anjuran'));
    });
    b.append(el('p', 'muted', 'Rata-rata dihitung dari soal yang dijawab. Anjuran detik per soal bukan aturan resmi; yang resmi hanya 100 menit untuk 110 soal.'));
    const d = el('details', 'rinci'), isi = el('div', 'tiap');
    d.append(el('summary', null, 'Waktu tiap soal'), el('p', 'muted', 'Merah = lewat anjuran. Tekan untuk membuka soalnya.'), isi);
    state.qs.forEach((q, i) => {
      const detik = (state.pakai[i] || 0) / 1000;
      const c = el('button', 'mchip' + (detik > window.WAKTU.anjuran(q) ? ' no' : ''), (i + 1) + ' · ' + window.WAKTU.jam(detik));
      c.title = NAMA[q.sub] + ' · ' + A.judul(q.bab) + ', anjuran ' + window.WAKTU.jam(window.WAKTU.anjuran(q));
      c.onclick = () => { state.i = i; A.kuis(); }; isi.append(c);
    });
    b.append(d);
    return b;
  }

  function hasil() {
    A.timer.berhenti();
    // Mode ujian: soal kosong dihitung dilewati, supaya pembahasannya terbuka saat ditinjau.
    if (A.sedangUjian()) state.qs.forEach((q, i) => { if (!state.ans[i]) state.ans[i] = { pick: -1 }; });
    app.dataset.view = 'result';
    app.replaceChildren();
    const hd = el('header', 'hero'); hd.append(el('h1', null, state.materi === 'lama' ? 'Hasil Materi Lama' : state.materi === 'tambahan' ? 'Hasil Materi Tambahan' : state.materi === 'salah' ? 'Hasil Ulang Soal Salah' : state.materi === 'sim' ? 'Hasil Simulasi Paket ' + state.paket : 'Hasil Paket ' + state.paket)); app.append(hd);
    const by = {}; const bad = [];
    state.qs.forEach((q, i) => {
      const a = state.ans[i], sc = score(q, a), mx = maks(q);
      const s = by[q.sub] = by[q.sub] || { s: 0, m: 0, n: 0, skip: 0 };
      s.s += sc; s.m += mx; s.n++; if (!a || a.pick < 0) s.skip++;
      if (sc < mx) bad.push({ q, a, i });
    });
    const sum = el('section', 'card');
    Object.keys(by).forEach((k) => {
      const s = by[k], p = Math.round((s.s / s.m) * 100);
      const r = el('div', 'res');
      const EX = window.NILAI.UJIAN[k];
      const est = EX ? Math.round((s.s / s.m) * EX.max) : 0;
      const left = el('div'); left.append(el('b', null, NAMA[k]), el('div', 'muted', (k === 'tkp' ? s.s + ' dari ' + s.m + ' poin' : s.s + ' dari ' + s.n + ' benar') + (s.skip ? ', ' + s.skip + ' dilewati' : '')));
      if (EX && !['lama', 'tambahan', 'salah'].includes(state.materi)) { const ok = est >= EX.pass; left.append(el('div', 'ex-scale ' + (ok ? 'ok' : 'no'), 'Setara skor ujian ± ' + est + ' dari ' + EX.max + ' (batas lulus ' + EX.pass + '): ' + (ok ? 'di atas batas' : 'masih di bawah batas'))); const t = jepit(k, A.target[k]); left.append(el('div', 'ex-scale ' + (est >= t ? 'ok' : 'no'), 'Target kamu ' + t + ': ' + selisih(est, t))); }
      const bar = el('div', 'bar'); const f = el('div', 'bar-f'); f.style.width = p + '%'; bar.append(f);
      const skala = EX && !['lama', 'tambahan', 'salah'].includes(state.materi);
      const besar = el('div', 'pct', skala ? String(est) : p + '%'); besar.append(el('small', null, skala ? 'dari ' + EX.max : 'benar'));
      r.append(besar, left, bar);
      sum.append(r);
    });
    sum.append(el('p', 'muted', 'Skor ujian di atas hanya perkiraan: persentase benar dikali nilai maksimal tiap tes (TWK 150, TIU 175, TKP 225). Soal di sini buatan sendiri, jadi hanya untuk gambaran.'));
    app.append(sum, waktuBox());
    if (!state.saved) { state.saved = true; simpan(by, bad); A.sesi.hapus(); }

    const kl = el('section', 'card');
    kl.append(el('h2', null, 'Kuat dan lemah di latihan ini'), A.nilai.babBox(state.qs.map((q, i) => ({ sub: q.sub, bab: q.bab, benar: score(q, state.ans[i]) === maks(q) })), 2));
    app.append(kl);

    const rv = el('section', 'card');
    rv.append(el('h2', null, bad.length ? 'Yang perlu diulang (' + bad.length + ')' : 'Semua benar'));
    const ulasan = ({ q, a }) => {
      const d = el('details', 'rev');
      d.append(el('summary', null, NAMA[q.sub] + ' · ' + A.judul(q.bab) + ': ' + q.q.split('\n')[0].slice(0, 80) + '…'));
      d.append(el('p', 'qtext', q.q));
      if (q.fig) { const fw = el('div', 'figwrap'); fw.innerHTML = q.fig; d.append(fw); }
      const keyIdx = q.opts.findIndex((o) => (q.sub === 'tkp' ? o.score === 5 : o.ok));
      const viewOf = (idx) => { const p = el('p', null); const t = el('span'); if (q.opts[idx].svg) { t.innerHTML = q.opts[idx].svg; } else t.textContent = q.opts[idx].t; p.append(A.LETTERS[idx] + '. ', t); return p; };
      const mine = el('div', 'rv'); mine.append(el('div', 'lab', 'Jawabanmu'));
      if (a && a.pick >= 0) mine.append(viewOf(a.pick)); else mine.append(el('p', null, '(dilewati / belum dijawab)'));
      const kk = el('div', 'rv ok'); kk.append(el('div', 'lab', q.sub === 'tkp' ? 'Skor 5' : 'Kunci'), viewOf(keyIdx));
      // Evaluasi: alasan khusus untuk jawaban yang dipilih dan kuncinya.
      if (a && a.pick >= 0) { const al = A.bahas.alasan(q, q.opts[a.pick]); if (al) mine.append(el('div', 'why', al)); }
      { const al = A.bahas.alasan(q, q.opts[keyIdx]); if (al) kk.append(el('div', 'why', al)); }
      d.append(mine, kk);
      d.append(el('div', 'lab', 'Pembahasan'), el('p', 'ex', q.e));
      { const vz = A.bahas.ilustrasi(q); if (vz) d.append(vz); }
      d.append(A.bahas.caraCepat(q));
      return d;
    };
    // Simulasi bisa berisi 110 soal: tampilkan 10 dulu supaya halaman tidak terlalu panjang.
    rv.append(...bad.slice(0, 10).map(ulasan));
    if (bad.length > 10) {
      const lagi = el('button', 'ghost', 'Tampilkan ' + (bad.length - 10) + ' soal lainnya');
      lagi.onclick = () => { lagi.remove(); rv.append(...bad.slice(10).map(ulasan)); };
      rv.append(lagi);
    }
    app.append(rv);

    const w = el('div', 'actions');
    const back = el('button', 'ghost half', '‹ Kembali ke soal'); back.onclick = () => { state.i = state.qs.length - 1; A.kuis(); };
    const again = el('button', 'primary half', state.materi === 'lama' ? 'Ulangi materi lama' : state.materi === 'tambahan' ? 'Ulangi materi tambahan' : state.materi === 'salah' ? 'Ulangi soal ini' : 'Ulangi paket ini'); again.onclick = state.materi === 'salah' ? () => A.ulang(state.qs) : A.mulai;
    w.append(back, again); app.append(w);
    if (bad.length && bad.length < state.qs.length) {
      const redo = el('button', 'ghost', 'Ulangi ' + bad.length + ' soal yang salah saja');
      redo.onclick = () => A.ulang(bad.map((x) => x.q));
      app.append(redo);
    }
    const menu = el('button', 'link skip', 'Kembali ke menu'); menu.onclick = () => A.menu(); app.append(menu);
    window.scrollTo(0, 0);
  }

  A.hasil = hasil;
})();
