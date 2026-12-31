// Menyusun daftar soal dari bank di data/. Tanpa DOM.
(function () {
  const { TIPS } = window.TEKS;
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ID soal dari posisinya, sehingga typo boleh diperbaiki. Soal baru ditambahkan di akhir daftar.
  [['twk', window.DATA_TWK], ['tkp', window.DATA_TKP], ['twksim', window.DATA_TWK_SIM], ['tkpsim', window.DATA_TKP_SIM], ['verbal', window.DATA_VERBAL]]
    .forEach(([k, data]) => Object.keys(data).forEach((p) => data[p].forEach((it, i) => { it.id = k + '-' + p + '-' + i; })));
  Object.keys(window.DATA_INDUKTIF).forEach((p) => { window.DATA_INDUKTIF[p].id = 'induktif-' + p; });
  const JUMLAH_PAKET = 10;
  const beriId = (awalan, items) => items.map((it, i) => Object.assign({}, it, { id: awalan + '-' + i }));
  const numerik = (p) => beriId('num' + p, window.GEN.numerikPaket(p));
  const figural = (p) => beriId('fig' + p, window.FIG.figuralPaket(p));

  // Paket 6 sampai 10 punya daftar TIU sendiri (js/paket6.js sampai js/paket10.js); Paket 1 sampai 5 disusun dari bank dan generator.
  const khusus = Object.fromEntries(Object.entries(window.TIU_KHUSUS).map(([p, x]) => [p, { semua: beriId('tiu' + p, x.semua), pendek: x.pendek }]));

  function build(paket, materi) {
    const out = [];
    const add = (sub, items) => items.forEach((it) => {
      let opts;
      if (sub === 'tkp') opts = shuffle(it.o.map((t, i) => ({ t, idx: i, score: 5 - i })));
      else { opts = it.o.map((t, i) => ({ t, idx: i, svg: it.os ? it.os[i] : '', ok: i === it.k })); if (!it.fixed) opts = shuffle(opts); }
      out.push({ id: it.id, sub, bab: it.bab, q: it.q, fig: it.fig || '', v: it.v || [], ev: it.ev || '', evt: it.evt || '', st: it.st || null, opts, e: it.e, t: it.t || TIPS[it.bab] || '' });
    });
    const TP = window.DATA_TIPS || {};
    const tipped = (key, items, pk) => { pk = pk || paket; return items.map((it, i) => Object.assign({}, it, { v: key === 'verbal' ? ((window.DATA_VIZ || {})[pk] || [])[i] : undefined, t: it.t || (TP[key] && TP[key][pk] && TP[key][pk][i]) || '' })); };
    if (materi === 'lama') {
      const L = [];
      for (let p = 1; p <= 5; p++) {
        const tp = (key, items) => items.map((it, i) => Object.assign({}, it, { v: key === 'verbal' ? ((window.DATA_VIZ || {})[p] || [])[i] : undefined, t: ((window.DATA_TIPS || {})[key] || {})[p] ? window.DATA_TIPS[key][p][i] || '' : '' }));
        L.push(...tp('verbal', window.DATA_VERBAL[p]).filter((x) => x.bab === 'VERBAL - ANALOGI'), ...beriId('figlama' + p, window.FIG.figuralLama(p)), ...beriId('cukup' + p, window.GEN.cukupLama(p)));
      }
      add('tiu', L);
      return out;
    }
    if (materi === 'tambahan') { add('tiu', beriId('tambahan', [...window.GEN.untungTambahan(), ...window.GEN.bandingTambahan()])); return out; }
    if (materi !== 'all') {
      // Seperti ujian asli: TIU 35, TWK 30, TKP 45. Simulasi memuat ketiganya.
      const mau = (k) => materi === 'sim' || materi === k;
      // TWK dan TKP dilengkapi dari paket lain (soal sendiri dulu).
      const more = (key, data, n) => {
        const seen = new Set(data[paket].map((x) => x.q)); const pool = [];
        for (let p = 1; p <= 5; p++) if (p !== paket) tipped(key, data[p], p).forEach((x) => { if (!seen.has(x.q)) { seen.add(x.q); pool.push(x); } });
        return shuffle(pool).slice(0, n);
      };
      if (mau('tiu') && khusus[paket]) add('tiu', khusus[paket].semua);
      else if (mau('tiu')) {
        const vb = tipped('verbal', window.DATA_VERBAL[paket]).filter((x) => x.bab !== 'VERBAL - ANALOGI');
        vb.splice(1, 0, window.DATA_INDUKTIF[paket]);
        add('tiu', [...vb, ...numerik(paket), ...figural(paket), ...numerik(paket + 10), figural(paket + 10)[4]]);
      }
      if (mau('twk')) add('twk', shuffle([...tipped('twk', window.DATA_TWK[paket]), ...tipped('twk', window.DATA_TWK_SIM[paket])]));
      if (mau('tkp')) add('tkp', shuffle([...tipped('tkp', window.DATA_TKP[paket]), ...tipped('tkp', window.DATA_TKP_SIM[paket])]));
      return out;
    }
    if (khusus[paket]) add('tiu', khusus[paket].pendek.map((i) => khusus[paket].semua[i]));
    else {
      const vb = tipped('verbal', window.DATA_VERBAL[paket]).filter((x) => x.bab !== 'VERBAL - ANALOGI');
      vb.splice(1, 0, window.DATA_INDUKTIF[paket]);
      add('tiu', [...vb, ...numerik(paket), ...figural(paket)]);
    }
    add('twk', shuffle(tipped('twk', window.DATA_TWK[paket])));
    add('tkp', shuffle(tipped('tkp', window.DATA_TKP[paket])));
    return out;
  }

  // Semua soal yang bisa muncul, satu per ID.
  function semua() {
    const peta = new Map();
    const take = (qs) => qs.forEach((q) => { if (!peta.has(q.id)) peta.set(q.id, q); });
    for (let p = 1; p <= JUMLAH_PAKET; p++) { take(build(p, 'all')); take(build(p, 'sim')); }
    take(build(1, 'lama')); take(build(1, 'tambahan'));
    return peta;
  }
  const skor = (q, a) => (!a || a.pick < 0 ? 0 : q.sub === 'tkp' ? q.opts[a.pick].score : q.opts[a.pick].ok ? 1 : 0);
  const maks = (q) => (q.sub === 'tkp' ? 5 : 1);

  window.DRILL = { JUMLAH_PAKET, build, semua, skor, maks };
})();
