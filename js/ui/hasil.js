// Layar hasil: skor per tes, kuat/lemah, dan daftar yang perlu diulang.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { app } = A;
  const { skor: score, maks } = window.DRILL;
  const { UJIAN, BUKAN_PAKET, MAX_TOTAL, selisih } = window.NILAI;

  const detikTotal = () => state.pakai.reduce((x, y) => x + (y || 0), 0) / 1000;
  function simpan(by, bad, parsial) {
    const waktu = { total: Math.round(detikTotal()), sub: Object.fromEntries(window.WAKTU.rataRata(state.qs, state.ans, state.pakai).map(({ sub, n, rata, saran }) => [sub, { n, rata, saran }])) };
    const weak = {}; bad.forEach(({ q }) => { weak[q.bab] = (weak[q.bab] || 0) + 1; });
    const rec = { ...A.hasilPerSoal(), t: Date.now(), paket: state.paket, materi: state.materi, ...(state.materi === 'topik' && { bab: state.qs[0].bab }), by: Object.fromEntries(Object.keys(by).map((k) => [k, { s: by[k].s, m: by[k].m, n: by[k].n }])), weak, waktu, ...(state.ujian && { mode: 'ujian' }), ...(parsial && { parsial: true }) };
    window.RIWAYAT.tambah(rec);
  }

  // Waktu total dan rata-rata per soal dibanding anjuran.
  function waktuBox() {
    const { batas, lama, rataRata } = window.WAKTU;
    const b = el('section', 'card'), total = detikTotal(), jatah = batas(state.materi, state.qs);
    b.append(el('h2', null, 'Waktu'), el('p', 'waktu-total' + (total > jatah ? ' kl-no' : ''), lama(total) + ' dari ' + lama(jatah)));
    rataRata(state.qs, state.ans, state.pakai).forEach((x) => {
      const r = el('div', 'waktu-baris');
      r.append(el('b', null, NAMA[x.sub]), el('span', x.rata > x.saran ? 'kl-no' : '', x.rata + ' detik per soal'), el('span', 'waktu-ket', 'anjuran ' + x.saran + ', ' + x.lewat + ' dari ' + x.n + ' soal lewat'));
      b.append(r);
    });
    b.append(el('p', 'muted', 'Rata-rata dihitung dari soal yang dijawab. Anjuran detik per soal bukan aturan resmi; yang resmi hanya 100 menit untuk 110 soal.'));
    const d = el('details', 'rinci'), isi = el('div', 'tiap');
    d.append(el('summary', null, 'Waktu tiap soal'), el('p', 'muted', 'Merah bergaris bawah = lewat anjuran. Tekan untuk membuka soalnya.'), isi);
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
    A.arah.tutup(); A.arah.masuk();
    A.timer.berhenti();
    // Mode ujian: soal kosong dihitung dilewati, supaya pembahasannya terbuka saat ditinjau.
    if (A.sedangUjian()) state.qs.forEach((q, i) => { if (!state.ans[i]) state.ans[i] = { pick: -1 }; });
    app.dataset.view = 'result';
    document.title = 'Hasil · Siap Tes';
    app.replaceChildren();
    const hd = el('header', 'hero'); hd.append(el('h1', null, state.materi === 'lama' ? 'Hasil Materi Lama' : state.materi === 'tambahan' ? 'Hasil Materi Tambahan' : state.materi === 'salah' ? 'Hasil Ulang Soal Salah' : state.materi === 'topik' ? 'Hasil Latihan Topik' : state.materi === 'sim' ? 'Hasil Simulasi Paket ' + state.paket : 'Hasil Paket ' + state.paket)); app.append(hd);
    // Mode belajar yang berhenti di tengah: soal kosong tidak dihitung salah dan tidak ada putusan lulus.
    const by = {}, bad = [], dijawab = state.ans.filter(Boolean).length, parsial = dijawab < state.qs.length;
    state.qs.forEach((q, i) => {
      const a = state.ans[i], sc = score(q, a), mx = maks(q);
      const s = by[q.sub] = by[q.sub] || { s: 0, m: 0, n: 0, skip: 0, kosong: 0 };
      s.s += sc; s.m += mx; s.n++; if (!a) s.kosong++; else if (a.pick < 0) s.skip++;
      if (a && sc < mx) bad.push({ q, a, i });
    });
    const skala = !parsial && !BUKAN_PAKET.includes(state.materi), tes = Object.keys(by);
    const nilai = (k) => Math.round((by[k].s / by[k].m) * (skala ? UJIAN[k].max : 100));
    const sum = el('section', 'card nilai-akhir');
    // Putusan: satu kalimat dan satu angka besar. Rinciannya per tes di bawah.
    const kurang = tes.filter((k) => skala && nilai(k) < UJIAN[k].pass), satu = tes.length === 1;
    const angka = satu ? nilai(tes[0]) : skala ? tes.reduce((x, k) => x + nilai(k), 0) : Math.round((state.qs.length - bad.length) / state.qs.length * 100);
    const besar = el('div', 'angka-akhir'); besar.append(el('b', null, parsial ? dijawab : angka + (skala ? '' : '%')), el('span', null, parsial ? 'dari ' + state.qs.length + ' soal dijawab' : skala ? 'dari ' + (satu ? UJIAN[tes[0]].max : MAX_TOTAL) : satu && tes[0] === 'tkp' ? 'dari poin penuh' : 'benar'));
    sum.append(besar);
    if (parsial) {
      const p = el('strong', 'putusan', 'Belum tuntas');
      p.append(el('span', null, ', nilainya tidak masuk Nilai saya')); sum.append(p);
    }
    if (skala) {
      const p = el('strong', 'putusan ' + (kurang.length ? 'bad' : 'good'), kurang.length ? 'Belum lulus' : 'Lulus');
      p.append(el('span', null, ', ' + (satu ? selisih(nilai(tes[0]), UJIAN[tes[0]].pass) : kurang.length ? kurang.map((k) => NAMA[k]).join(' dan ') + ' di bawah batas' : 'semua tes di atas batas')));
      sum.append(p);
    }
    tes.forEach((k) => {
      const s = by[k], r = el('div', 'res' + (satu ? ' satu' : '')), isi = el('div');
      if (!satu) { const n = el('div', 'res-nilai'); n.append(el('span', null, NAMA[k]), el('b', null, parsial ? (s.n - s.kosong) + '/' + s.n : nilai(k) + (skala ? '' : '%'))); r.append(n); }
      if (skala) isi.append(A.nilai.penggaris(k, nilai(k)));
      isi.append(el('div', 'muted', s.kosong === s.n ? 'Belum ada yang dijawab' : (k === 'tkp' ? s.s + ' dari ' + (s.m - 5 * s.kosong) + ' poin' : s.s + ' dari ' + (s.n - s.kosong) + ' benar') + (s.skip ? ', ' + s.skip + ' dilewati' : '') + (s.kosong ? ', ' + s.kosong + ' belum dijawab' : '')));
      r.append(isi); sum.append(r);
    });
    if (skala) sum.append(el('p', 'muted', 'Ini perkiraan: persentase benar dikali nilai maksimal tiap tes. Soalnya buatan sendiri, jadi hanya untuk gambaran.'));

    // Dicatat sebelum lembar jawaban digambar, supaya Mode ujian langsung menampilkan benar dan salahnya.
    if (!state.saved) { state.saved = true; simpan(by, bad, parsial); A.sesi.hapus(); }
    const lembar = el('section', 'card lembar');
    lembar.append(el('h2', null, 'Lembar jawabanmu'), el('p', 'muted', 'Bulat = benar, kotak = belum tepat, garis putus = dilewati. Tekan nomor untuk membuka soalnya.'), A.numberMap());
    app.append(sum, lembar);

    const kl = el('section', 'card');
    kl.append(el('h2', null, 'Kuat dan lemah di latihan ini'), A.nilai.babBox(state.qs.map((q, i) => ({ sub: q.sub, bab: q.bab, benar: score(q, state.ans[i]) === maks(q) })).filter((x, i) => state.ans[i]), 2));
    kl.lastChild.className = 'deret';
    if (dijawab) app.append(kl);
    app.append(waktuBox());

    const rv = el('section', 'card');
    rv.append(el('h2', null, bad.length ? 'Yang perlu diulang (' + bad.length + ')' : !dijawab ? 'Belum ada jawaban' : parsial ? 'Yang dijawab benar semua' : 'Semua benar'));
    const ulasan = ({ q, a, i }) => {
      const d = el('details', 'rev');
      const keyIdx = q.opts.findIndex((o) => (q.sub === 'tkp' ? o.score === 5 : o.ok)), pick = a ? a.pick : -1;
      const warna = q.sub === 'tkp' ? 'mid' : 'wrong', bulat = (idx) => { const x = el('span', 'ltr', idx < 0 ? '–' : A.LETTERS[idx]); x.setAttribute('aria-hidden', 'true'); return x; };
      const kepala = el('summary'), judul = el('span', 'rev-judul'), tanda = el('span', 'opt rev-tanda ' + (pick < 0 ? '' : warna));
      judul.append(el('b', null, (i + 1) + '. ' + A.judul(q.bab)), el('span', null, q.q.split('\n')[0]));
      tanda.append(bulat(pick)); kepala.append(judul, tanda); d.append(kepala);
      d.append(el('p', 'qtext', q.q));
      if (q.fig) { const fw = el('div', 'figwrap'); fw.innerHTML = q.fig; d.append(fw); }
      // Evaluasi: jawaban yang dipilih dan kuncinya, masing-masing dengan alasannya.
      const baris = (idx, cls, nama) => {
        const o = q.opts[idx], r = el('div', 'opt ' + cls), tx = el('div', 'otx'), t = el('div', 'teks');
        if (o.svg) t.innerHTML = o.svg; else t.textContent = o.t;
        tx.append(el('div', 'otag', nama), t);
        const al = A.bahas.alasan(q, o); if (al) tx.append(el('div', 'why', al));
        r.append(bulat(idx), tx); return r;
      };
      const opsi = el('div', 'opts');
      if (pick >= 0) opsi.append(baris(pick, warna, q.sub === 'tkp' ? 'Jawabanmu, skor ' + q.opts[pick].score : 'Jawabanmu')); else d.append(el('p', 'muted', 'Soal ini tidak kamu jawab.'));
      opsi.append(baris(keyIdx, 'right', q.sub === 'tkp' ? 'Skor 5' : 'Kunci')); d.append(opsi);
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

    // Tombol utama: mengulang yang salah, karena itu yang paling menaikkan nilai.
    const w = el('div', 'actions'), kaki = el('div', 'kaki sebaris'), sebagian = bad.length && bad.length < state.qs.length;
    const again = el('button', sebagian ? 'link' : 'primary half', state.materi === 'lama' ? 'Ulangi materi lama' : state.materi === 'tambahan' ? 'Ulangi materi tambahan' : state.materi === 'salah' ? 'Ulangi soal ini' : state.materi === 'topik' ? 'Latihan topik ini lagi' : 'Ulangi paket ini'); again.onclick = state.materi === 'salah' ? () => A.ulang(state.qs) : state.materi === 'topik' ? () => A.latihTopik(state.qs[0].sub, state.qs[0].bab) : A.mulai;
    kaki.append(w);
    if (sebagian) {
      const redo = el('button', 'primary half', 'Ulangi ' + bad.length + ' soal yang salah'); redo.onclick = () => A.ulang(bad.map((x) => x.q));
      w.append(redo); kaki.append(again);
    } else w.append(again);
    const menu = el('button', 'link tamat', 'Kembali ke menu'); menu.onclick = () => A.menu(); kaki.append(menu);
    app.append(kaki);
    window.scrollTo(0, 0);
  }

  A.hasil = hasil;
})();
