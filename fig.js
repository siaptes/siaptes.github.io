// Generator soal figural (gambar SVG). Kunci dihitung dari aturan, bukan ditulis tangan.
// Bentuk dasar: huruf "F" (tidak simetris, jadi putaran dan cermin bisa dibedakan).
(function (root) {
  const GLYPH = 'M18 10H44V18H27V28H38V36H27V50H18Z';
  const SLOTS = [[6, 6], [54, 6], [6, 54], [54, 54]];
  const INK = '#1d2433';

  // state = { rot: derajat searah jarum jam, flip: bool, fill: bool, dots: 0..4 }
  const key = (s) => [s.rot, s.flip ? 1 : 0, s.fill ? 1 : 0, s.dots].join('|');
  const describe = (s) => 'huruf F diputar ' + s.rot + ' derajat' + (s.flip ? ', dicerminkan' : '') + (s.fill ? ', berisi penuh' : ', kosong') + ', ' + s.dots + ' titik';

  function fig(s, size) {
    size = size || 64;
    const tr = 'rotate(' + s.rot + ' 30 30)' + (s.flip ? ' translate(60 0) scale(-1 1)' : '');
    let dots = '';
    for (let i = 0; i < s.dots; i++) dots += '<circle cx="' + SLOTS[i][0] + '" cy="' + SLOTS[i][1] + '" r="3.2" fill="' + INK + '"/>';
    return '<svg viewBox="0 0 60 60" width="' + size + '" height="' + size + '" role="img" aria-label="' + describe(s) + '">' +
      '<rect x=".75" y=".75" width="58.5" height="58.5" rx="4" fill="#fff" stroke="#c9c4b5"/>' +
      '<path d="' + GLYPH + '" transform="' + tr + '" fill="' + (s.fill ? INK : '#fff') + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + dots + '</svg>';
  }
  const box = (txt, size) => '<svg viewBox="0 0 60 60" width="' + (size || 64) + '" height="' + (size || 64) + '" role="img" aria-label="tanda tanya"><rect x=".75" y=".75" width="58.5" height="58.5" rx="4" fill="#fbfaf7" stroke="#8a1c1c" stroke-dasharray="4 3"/><text x="30" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="#8a1c1c" font-family="system-ui,sans-serif">' + txt + '</text></svg>';
  const arrow = '<svg viewBox="0 0 30 60" width="26" height="64" aria-hidden="true"><path d="M3 30H24M17 23L24 30L17 37" fill="none" stroke="#667085" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const aw = (l) => '<span class="varr"><i>' + l + '</i><b>→</b></span>';
  const RS = { rot90: 'putar 90°', rot180: 'putar 180°', flip: 'cermin', fill: 'balik isi', dot: '+1 titik', rot90fill: 'putar 90° + balik isi', rot90dot: 'putar 90° + 1 titik' };
  const ring = (h) => '<span class="vring">' + h + '</span>';
  const row = (parts) => '<div class="figrow">' + parts.join('') + '</div>';

  const RULES = {
    rot90: { txt: 'diputar 90° searah jarum jam', ok: () => true, ap: (s) => Object.assign({}, s, { rot: (s.rot + 90) % 360 }) },
    rot180: { txt: 'diputar 180°', ok: () => true, ap: (s) => Object.assign({}, s, { rot: (s.rot + 180) % 360 }) },
    flip: { txt: 'dicerminkan kiri-kanan', ok: () => true, ap: (s) => Object.assign({}, s, { rot: (360 - s.rot) % 360, flip: !s.flip }) },
    fill: { txt: 'warna isinya dibalik (kosong jadi penuh, penuh jadi kosong)', ok: () => true, ap: (s) => Object.assign({}, s, { fill: !s.fill }) },
    dot: { txt: 'bertambah satu titik', ok: (s) => s.dots < 4, ap: (s) => Object.assign({}, s, { dots: s.dots + 1 }) },
  };
  const COMBO = {
    rot90fill: { txt: 'diputar 90° searah jarum jam DAN warna isinya dibalik', parts: ['rot90', 'fill'] },
    rot90dot: { txt: 'diputar 90° searah jarum jam DAN bertambah satu titik', parts: ['rot90', 'dot'] },
  };
  const apply = (name, s) => {
    const parts = COMBO[name] ? COMBO[name].parts : [name];
    return parts.reduce((x, p) => RULES[p].ap(x), s);
  };
  const okFor = (name, s) => (COMBO[name] ? COMBO[name].parts : [name]).every((p) => RULES[p].ok(s));
  const ruleTxt = (name) => (COMBO[name] ? COMBO[name].txt : RULES[name].txt);

  function make(r, GEN) {
    const ri = (a, b) => a + Math.floor(r() * (b - a + 1));
    const pick = (arr) => arr[Math.floor(r() * arr.length)];
    const shuffle = (a) => GEN.shuffle(r, a);
    const base = () => ({ rot: pick([0, 90, 180, 270]), flip: false, fill: r() < 0.4, dots: 0 });

    function options(correct, cands, n) {
      const seen = new Set([key(correct)]);
      const out = [];
      shuffle(cands).forEach((c) => { const k = key(c); if (!seen.has(k) && out.length < n) { seen.add(k); out.push(c); } });
      return out;
    }
    function build(bab, q, figHtml, correct, wrongs, e, t, ev) {
      const all = [correct, ...wrongs];
      return { bab, q, fig: figHtml, ev: ev || '', o: all.map(describe), os: all.map((s) => fig(s, 64)), k: 0, e, t };
    }

    function serial(kind) {
      const s0 = base(), seq = [s0];
      let txt;
      const step = pick([90, -90, 45, -45, 135]);
      const stepTxt = Math.abs(step) + '° ' + (step > 0 ? 'searah' : 'berlawanan arah') + ' jarum jam';
      for (let k = 1; k < 5; k++) {
        const p = seq[k - 1];
        let n = Object.assign({}, p, { rot: (((p.rot + step) % 360) + 360) % 360 });
        if (kind === 'rotfill') n.fill = !p.fill;
        if (kind === 'rotdot') n.dots = p.dots + 1;
        seq.push(n);
      }
      if (kind === 'rot') txt = 'Pada tiap langkah, huruf F diputar ' + stepTxt + '.';
      if (kind === 'rotfill') txt = 'Pada tiap langkah ada dua aturan: huruf F diputar ' + stepTxt + ', dan warna isinya berganti kosong/penuh.';
      if (kind === 'rotdot') txt = 'Pada tiap langkah ada dua aturan: huruf F diputar ' + stepTxt + ', dan jumlah titik bertambah satu.';
      const ans = seq[4];
      const c = [
        Object.assign({}, ans, { rot: (ans.rot + 90) % 360 }), Object.assign({}, ans, { rot: (ans.rot + 270) % 360 }),
        Object.assign({}, ans, { rot: (ans.rot + 180) % 360 }), Object.assign({}, ans, { flip: true }),
        Object.assign({}, ans, { fill: !ans.fill }), Object.assign({}, ans, { dots: ans.dots > 0 ? ans.dots - 1 : ans.dots + 1 }),
        Object.assign({}, ans, { rot: (((seq[3].rot - step) % 360) + 360) % 360 }),
      ];
      const t = kind === 'rot'
        ? 'Ikuti satu ciri saja: ujung atas huruf F. Lihat ke mana ia bergeser tiap langkah (arah dan besar putarannya), lalu terapkan sekali lagi.'
        : 'Pisahkan aturannya. Selesaikan putaran dulu, coret opsi yang arah putarannya salah, baru cek aturan kedua (' + (kind === 'rotfill' ? 'isi' : 'titik') + ').';
      const sl = 'putar ' + Math.abs(step) + '°' + (step > 0 ? '' : ' (lawan)') + (kind === 'rotfill' ? ' + isi' : kind === 'rotdot' ? ' + titik' : '');
      const evS = row([...seq.slice(0, 4).flatMap((s, i) => [fig(s, 52), aw(sl)]), ring(fig(ans, 52))]);
      return build('FIGURAL - SERIAL', 'Perhatikan rangkaian gambar berikut. Gambar manakah yang menggantikan tanda tanya?', row([...seq.slice(0, 4).map((s) => fig(s, 64)), box('?')]), ans, options(ans, c, 4), txt + ' Maka gambar kelima adalah ' + describe(ans) + '.', t, evS);
    }

    function analogi(name) {
      let A, C;
      for (let g = 0; g < 100; g++) {
        A = base(); A.dots = ri(0, 2);
        C = base(); C.rot = pick([0, 90, 180, 270]); C.fill = r() < 0.5; C.dots = ri(0, 2); C.flip = r() < 0.35;
        if (okFor(name, A) && okFor(name, C) && key(A) !== key(C) && key(apply(name, C)) !== key(C)) break;
      }
      const B = apply(name, A), ans = apply(name, C);
      const others = Object.keys(RULES).filter((n) => n !== name && okFor(n, C)).map((n) => apply(n, C));
      const partial = COMBO[name] ? COMBO[name].parts.map((p) => apply(p, C)) : [];
      const c = [...partial, ...others, C];
      const t = 'Bandingkan gambar 1 dan 2 untuk menemukan perubahannya (putar, cermin, isi, atau titik). Pastikan itu satu-satunya perubahan, lalu terapkan persis ke gambar 3. Coret opsi yang hanya menerapkan sebagian aturan.';
      const evA = row([fig(A, 52), aw(RS[name]), fig(B, 52), '<span class="sep"></span>', fig(C, 52), aw(RS[name]), ring(fig(ans, 52))]);
      return build('FIGURAL - ANALOGI', 'Gambar pertama berhubungan dengan gambar kedua. Gambar manakah yang menggantikan tanda tanya agar hubungan gambar ketiga sama?', row([fig(A, 64), arrow, fig(B, 64), '<span class="sep"></span>', fig(C, 64), arrow, box('?')]), ans, options(ans, c, 4), 'Aturannya: gambar ' + ruleTxt(name) + '. Terapkan ke gambar ketiga, hasilnya ' + describe(ans) + '.', t, evA);
    }

    function beda(kind) {
      const rots = shuffle([0, 45, 90, 135, 180, 225, 270, 315]).slice(0, 5);
      const common = { fill: r() < 0.5, dots: ri(1, 2), flip: false };
      const oddDots = common.dots === 1 ? 3 : 1;
      const states = rots.map((rot) => Object.assign({ rot }, common));
      const odd = Object.assign({}, states[0]);
      let why;
      if (kind === 'flip') { odd.flip = true; why = 'empat gambar adalah huruf F yang hanya diputar, sedangkan satu gambar adalah F yang dicerminkan (tidak bisa didapat hanya dengan memutar).'; }
      if (kind === 'fill') { odd.fill = !common.fill; why = 'empat gambar berisi ' + (common.fill ? 'penuh' : 'kosong') + ', satu gambar berisi ' + (common.fill ? 'kosong' : 'penuh') + '.'; }
      if (kind === 'dots') { odd.dots = oddDots; why = 'empat gambar punya ' + common.dots + ' titik, satu gambar punya ' + oddDots + ' titik.'; }
      const rest = states.slice(1);
      const all = [odd, ...rest];
      const tt = { flip: 'Putar kepala secara mental: kalau sebuah F tidak bisa jadi sama dengan F lain walau diputar, itu bayangan cermin.', fill: 'Abaikan arah putaran. Hitung saja yang berisi penuh dan yang kosong.', dots: 'Abaikan arah putaran. Hitung jumlah titik di tiap gambar, cari satu yang jumlahnya beda.' }[kind];
      return { bab: 'FIGURAL - KETIDAKSAMAAN', q: 'Gambar manakah yang paling berbeda dari keempat gambar lainnya?', fig: '', o: all.map(describe), ev: row([ring(fig(all[0], 52)), ...all.slice(1).map((s) => fig(s, 52))]), os: all.map((s) => fig(s, 64)), k: 0, e: 'Aturannya: ' + why + ' Karena itu gambar yang berbeda adalah yang sendirian ini.', t: tt };
    }

    // Matriks 3x3: sel kanan bawah kosong. Aturan dihitung dari baris dan kolom.
    function matriks(kind) {
      const b0 = base(); b0.dots = 0;
      let cell, rule, tip;
      if (kind === 'rotcol') {
        const sc = pick([90, 180, 270]), sr = pick([0, 90, 180]);
        cell = (rr, cc) => Object.assign({}, b0, { rot: (b0.rot + cc * sc + rr * sr) % 360 });
        rule = 'Tiap kolom ke kanan, huruf F diputar ' + sc + '° searah jarum jam' + (sr ? ', dan tiap baris ke bawah diputar tambahan ' + sr + '°' : '') + '.';
        tip = 'Kerjakan per baris: lihat perubahan dari kolom 1 ke 2 ke 3. Lalu cek apakah baris berikutnya mulai dari putaran yang berbeda.';
      } else if (kind === 'dotsfill') {
        const sr = pick([90, 180]);
        cell = (rr, cc) => Object.assign({}, b0, { rot: (b0.rot + rr * sr) % 360, dots: cc, fill: rr % 2 === 1 });
        rule = 'Jumlah titik sama dengan nomor kolom (0, 1, 2), huruf F diputar ' + sr + '° tiap baris, dan isi bergantian kosong/penuh tiap baris.';
        tip = 'Pisahkan tiga ciri: titik (lihat kolom), putaran dan isi (lihat baris). Selesaikan satu ciri dulu, coret opsi yang salah.';
      } else {
        const S = [b0, Object.assign({}, b0, { rot: (b0.rot + 90) % 360, fill: !b0.fill }), Object.assign({}, b0, { rot: (b0.rot + 180) % 360 })];
        cell = (rr, cc) => S[(rr + cc) % 3];
        rule = 'Ada tiga gambar berbeda. Tiap baris dan tiap kolom memuat ketiganya tepat satu kali (pola kotak latin).';
        tip = 'Lihat baris ke-3 dan kolom ke-3: dua gambar sudah ada, jawabannya adalah gambar ketiga yang belum muncul di baris dan kolom itu.';
      }
      const ans = cell(2, 2);
      const cands = [Object.assign({}, ans, { rot: (ans.rot + 90) % 360 }), Object.assign({}, ans, { rot: (ans.rot + 270) % 360 }), Object.assign({}, ans, { fill: !ans.fill }), Object.assign({}, ans, { flip: true }), Object.assign({}, ans, { dots: ans.dots < 4 ? ans.dots + 1 : 0 }), cell(2, 1), cell(1, 2), cell(2, 0)];
      const grid = (last) => '<div class="figgrid">' + [0, 1, 2].flatMap((rr) => [0, 1, 2].map((cc) => (rr === 2 && cc === 2 ? last : fig(cell(rr, cc), 54)))).join('') + '</div>';
      return build('FIGURAL - MATRIKS', 'Perhatikan matriks gambar berikut. Gambar manakah yang menggantikan tanda tanya?', grid(box('?', 54)), ans, options(ans, cands, 4), rule + ' Maka gambar yang hilang adalah ' + describe(ans) + '.', tip, grid(ring(fig(ans, 54))));
    }

    return { serial, analogi, beda, matriks };
  }

  // 5 soal figural per paket: 2 serial, 2 analogi, 1 ketidaksamaan.
  function figuralPaket(paket) {
    const GEN = root.GEN;
    const r = GEN.mulberry32(5000 + paket * 31);
    const m = make(r, GEN);
    const serialKinds = [['rot', 'rotfill', 'rotdot'][paket % 3], ['rotdot', 'rot', 'rotfill'][paket % 3]];
    const ana = GEN.shuffle(r, ['rot90', 'rot180', 'flip', 'fill', 'dot', 'rot90fill', 'rot90dot']);
    const beda = ['flip', 'fill', 'dots'][paket % 3];
    const out = [m.serial(serialKinds[0]), m.serial(serialKinds[1]), m.analogi(ana[0]), m.analogi(ana[1])];
    out.push(m.matriks(['rotcol', 'dotsfill', 'latin'][(paket + 1) % 3]));
    return out;
  }

  // Materi lama (kisi-kisi 2024): figural ketidaksamaan, tiga jenis per paket.
  function figuralLama(paket) {
    const GEN = root.GEN;
    const m = make(GEN.mulberry32(7000 + paket * 13), GEN);
    return ['flip', 'fill', 'dots'].map((k) => m.beda(k));
  }

  root.FIG = { figuralPaket, figuralLama, fig };
  if (typeof module !== 'undefined') module.exports = root.FIG;
})(typeof window !== 'undefined' ? window : globalThis);
