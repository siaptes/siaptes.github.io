(function () {
  const NAMA = { tiu: 'TIU', twk: 'TWK', tkp: 'TKP' };
  const INFO = {
    all: 'Urutan: TIU, TWK, lalu TKP. 13 dari 21 soal TIU adalah numerik.',
    tiu: 'Tes Intelegensi Umum. Fokus numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), plus penalaran induktif dan 6 soal figural (serial, analogi, matriks).',
    twk: 'Tes Wawasan Kebangsaan. Bela negara, integritas, empat konsensus kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), Bahasa Indonesia.',
    tkp: 'Tes Karakteristik Pribadi. Tiap opsi punya skor 1 sampai 5; pilih yang menuntaskan masalah.',
    sim: 'Seperti ujian asli: 110 soal (TIU 35, TWK 30, TKP 45), tanpa timer. Semua soal berasal dari paket yang kamu pilih.',
    tambahan: 'Tipe soal tambahan di luar 5 paket. Isinya sama untuk semua paket.',
    lama: 'Materi yang dihapus dari kisi-kisi 2026 (analogi verbal, figural ketidaksamaan, dan data cukup), tetap ada untuk belajar. Isinya sama untuk semua paket, jadi pilihan paket diabaikan.',
  };
  const { TIPS, STEPS, GLOSS, WHY_T } = window.TEKS;
  const LETTERS = 'ABCDE';
  const $ = (s) => document.querySelector(s);
  const app = $('#app');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  // ans[i] = { pick: indeks opsi atau -1 jika dilewati }
  const state = { paket: 1, materi: 'sim', qs: [], i: 0, ans: [] };

  // ID soal dari posisinya, sehingga typo boleh diperbaiki. Soal baru ditambahkan di akhir daftar.
  [['twk', window.DATA_TWK], ['tkp', window.DATA_TKP], ['twksim', window.DATA_TWK_SIM], ['tkpsim', window.DATA_TKP_SIM], ['verbal', window.DATA_VERBAL]]
    .forEach(([k, data]) => Object.keys(data).forEach((p) => data[p].forEach((it, i) => { it.id = k + '-' + p + '-' + i; })));
  Object.keys(window.DATA_INDUKTIF).forEach((p) => { window.DATA_INDUKTIF[p].id = 'induktif-' + p; });
  const beriId = (awalan, items) => items.map((it, i) => Object.assign({}, it, { id: awalan + '-' + i }));
  const numerik = (p) => beriId('num' + p, window.GEN.numerikPaket(p));
  const figural = (p) => beriId('fig' + p, window.FIG.figuralPaket(p));

  function build(paket, materi) {
    const out = [];
    const add = (sub, items) => items.forEach((it) => {
      let opts;
      if (sub === 'tkp') opts = shuffle(it.o.map((t, i) => ({ t, idx: i, score: 5 - i })));
      else { opts = it.o.map((t, i) => ({ t, idx: i, svg: it.os ? it.os[i] : '', ok: i === it.k })); if (!it.fixed) opts = shuffle(opts); }
      out.push({ id: it.id, sub, bab: it.bab, q: it.q, fig: it.fig || '', v: it.v || [], ev: it.ev || '', st: it.st || null, opts, e: it.e, t: it.t || TIPS[it.bab] || '' });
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
      const vb = tipped('verbal', window.DATA_VERBAL[paket]).filter((x) => x.bab !== 'VERBAL - ANALOGI');
      vb.splice(1, 0, window.DATA_INDUKTIF[paket]);
      if (mau('tiu')) add('tiu', [...vb, ...numerik(paket), ...figural(paket), ...numerik(paket + 10), figural(paket + 10)[4]]);
      if (mau('twk')) add('twk', shuffle([...tipped('twk', window.DATA_TWK[paket]), ...tipped('twk', window.DATA_TWK_SIM[paket])]));
      if (mau('tkp')) add('tkp', shuffle([...tipped('tkp', window.DATA_TKP[paket]), ...tipped('tkp', window.DATA_TKP_SIM[paket])]));
      return out;
    }
    const vb = tipped('verbal', window.DATA_VERBAL[paket]).filter((x) => x.bab !== 'VERBAL - ANALOGI');
    vb.splice(1, 0, window.DATA_INDUKTIF[paket]);
    add('tiu', [...vb, ...numerik(paket), ...figural(paket)]);
    add('twk', shuffle(tipped('twk', window.DATA_TWK[paket])));
    add('tkp', shuffle(tipped('tkp', window.DATA_TKP[paket])));
    return out;
  }

  // Pola alasan skor TKP per bab (umum, bukan khusus satu opsi).
  const WHY_G = { 5: 'Paling lengkap: sopan, sesuai aturan, dan tuntas.', 4: 'Hampir tepat, tetapi ada langkah penting yang belum dilakukan.', 3: 'Baru separuh jalan: masalah belum benar-benar selesai.', 2: 'Pasif: menunggu, melempar, atau menyerahkan ke orang lain.', 1: 'Merugikan: mengabaikan, melanggar aturan, atau memperburuk keadaan.' };
  const WHY_B = {
    'PELAYANAN PUBLIK': { 5: 'Ramah, menjelaskan, dan menuntaskan urusan warga sesuai aturan.', 1: 'Mengabaikan warga atau melanggar prosedur.' },
    'JEJARING KERJA': { 5: 'Komunikasi langsung dan fokus pada tujuan bersama.', 1: 'Mengeluh ke orang lain atau jalan sendiri.' },
    'SOSIAL BUDAYA': { 5: 'Menghargai perbedaan dan merangkul semua pihak.', 1: 'Mengejek, mengabaikan, atau menganggap budaya lain tidak penting.' },
    'ADAPTASI TIK': { 5: 'Belajar, memakai dengan aman, dan membantu orang lain.', 1: 'Menolak teknologi atau memakainya tanpa memperhatikan keamanan.' },
    'PROFESIONALISME': { 5: 'Bertanggung jawab, bertanya, dan menyelesaikan sesuai standar.', 1: 'Menunda, menyalahkan, atau mengerjakan seadanya.' },
    'SEMANGAT PRESTASI': { 5: 'Berinisiatif belajar dan meningkatkan hasil.', 1: 'Menyerah atau tidak mau berusaha.' },
    'ANTI RADIKALISME': { 5: 'Menolak dengan santun, meluruskan, dan melapor bila perlu.', 1: 'Ikut-ikutan atau menyebarkan paham yang memecah belah.' },
  };
  const whyT = (bab, ok) => { const w = WHY_T[bab]; return w ? w[ok ? 0 : 1] : null; };
  const alasanOf = (q, o) => ((window.DATA_ALASAN || {})[q.id] || [])[o.idx];
  const whyOf = (bab, sc) => (WHY_B[bab] && WHY_B[bab][sc]) || WHY_G[sc];
  const VIZBOX = (q) => {
    let h = '';
    if (q.sub === 'tkp') {
      const mx = 5;
      h += '<div class="vblk"><div class="vcap">Peta skor tiap opsi</div><div class="vcols">' + q.opts.map((o, i) => '<div class="vc"><span class="vcn">' + o.score + '</span><span class="vcb s' + o.score + '" style="height:' + o.score * 14 + 'px"></span><span class="vcl">' + LETTERS[i] + '</span></div>').join('') + '</div></div>';
    }
    if (q.ev) h += '<div class="vblk"><div class="vcap">Ilustrasi (huruf F diputar, dicerminkan, diisi, atau diberi titik)</div>' + q.ev + '</div>';
    const vv = (q.v && q.v.length) ? q.v : (q.sub === 'twk' ? (window.DATA_VIZ_BAB || {})[q.bab] : null);
    if (vv) h += window.VIZ.render(vv);
    if (!h) return null;
    const d = el('div', 'viz'); d.innerHTML = h; return d;
  };
  const glossBox = (q) => {
    const txt = ((q.t || '') + ' ' + (q.e || '')).toLowerCase();
    const hit = Object.keys(GLOSS).filter((k) => txt.includes(k));
    if (!hit.length) return null;
    const d = el('div', 'gloss'); d.append(el('div', 'lab', 'Arti istilah'));
    hit.forEach((k) => { const p = el('p', null); p.append(el('b', null, k), ' = ' + GLOSS[k]); d.append(p); });
    return d;
  };
  const TIPBOX = (q) => {
    const t = el('div', 'tip');
    t.append(el('div', 'lab', 'Cara cepat'));
    if (q.t) t.append(el('p', 'ex', q.t));
    const st = q.st || STEPS[q.bab];
    if (st) {
      t.append(el('div', 'lab sub', 'Langkah-langkah'));
      const ol = el('ol', 'steps');
      st.forEach((x, n) => { const li = el('li', null); li.append(el('span', 'num', String(n + 1)), el('span', 'stx', x)); ol.append(li); });
      t.append(ol);
    }
    const gl = glossBox(q); if (gl) t.append(gl);
    return t;
  };

  function startRun() { state.qs = build(state.paket, state.materi); state.i = 0; state.ans = []; state.saved = false; show(); }

  function pendingQs(ids) {
    const found = new Map();
    const take = (qs) => qs.forEach((q) => { if (ids.has(q.id) && !found.has(q.id)) found.set(q.id, q); });
    for (let p = 1; p <= 5; p++) { take(build(p, 'all')); take(build(p, 'sim')); }
    take(build(1, 'lama')); take(build(1, 'tambahan'));
    return [...found.values()];
  }
  function startWrong(qs) { state.materi = 'salah'; state.qs = qs; state.i = 0; state.ans = []; state.saved = false; show(); }

  function hasilPerSoal() {
    const salah = [], benar = [];
    state.qs.forEach((q, i) => { const a = state.ans[i]; if (a) (score(q, a) === maxOf(q) ? benar : salah).push(q.id); });
    return { salah, benar };
  }
  function saveRun(by, bad) {
    const weak = {}; bad.forEach(({ q }) => { weak[q.bab] = (weak[q.bab] || 0) + 1; });
    const rec = { ...hasilPerSoal(), t: Date.now(), paket: state.paket, materi: state.materi, by: Object.fromEntries(Object.keys(by).map((k) => [k, { s: by[k].s, m: by[k].m, n: by[k].n }])), weak };
    window.RIWAYAT.tambah(rec);
  }
  const { UJIAN, MIN_TOTAL, MAX_TOTAL, bagi, selisih, terakhir, butuhSoal, nilaiTes, jepit, butuh, perBab, kuatLemah } = window.NILAI;
  const SUBS = ['twk', 'tiu', 'tkp'];
  const LS_TARGET = 'siapTesTarget';
  let target = {};
  try { target = JSON.parse(localStorage.getItem(LS_TARGET) || '{}') || {}; } catch (e) { /* pakai bawaan */ }
  let semuaRiwayat = false, petaSoal = null, tab = 'latihan';

  function soalById() {
    if (petaSoal) return petaSoal;
    petaSoal = new Map();
    const take = (qs) => qs.forEach((q) => petaSoal.set(q.id, q));
    for (let p = 1; p <= 5; p++) { take(build(p, 'all')); take(build(p, 'sim')); }
    take(build(1, 'lama')); take(build(1, 'tambahan'));
    return petaSoal;
  }
  // Daftar bab kuat dan lemah per tes, dari jawaban yang diberikan.
  function babBox(jawaban, min) {
    const d = el('div');
    const daftar = perBab(jawaban);
    SUBS.forEach((k) => {
      const x = kuatLemah(daftar.filter((b) => b.sub === k), min);
      if (!daftar.some((b) => b.sub === k)) return;
      const blok = el('div', 'kl'); blok.append(el('b', null, NAMA[k]));
      const tulis = (cls, judul, list) => { if (list.length) blok.append(el('div', cls, judul + ': ' + list.slice(0, 3).map((b) => b.bab + ' (' + b.benar + '/' + b.total + ')').join(', '))); };
      tulis('kl-no', 'Lemah', x.lemah);
      tulis('kl-ok', 'Kuat', x.kuat);
      if (!x.dinilai) blok.append(el('div', 'muted', 'Belum cukup jawaban untuk dinilai.'));
      else if (!x.lemah.length && !x.kuat.length) blok.append(el('div', 'muted', 'Bab yang sudah dinilai masih sedang (60 sampai 74%).'));
      d.append(blok);
    });
    return d;
  }
  const simpanTarget = () => { try { localStorage.setItem(LS_TARGET, JSON.stringify(target)); } catch (e) { /* abaikan */ } };
  // Ringkasan nilai sekarang (rata-rata 3 latihan terakhir tiap tes) terhadap target.
  function ringkas(runs) {
    const sub = SUBS.map((k) => { const t = jepit(k, target[k]); return { k, t, h: butuh(runs, k, t) }; });
    const total = sub.reduce((a, x) => a + x.t, 0);
    const lengkap = sub.every((x) => x.h.rata != null);
    const kini = lengkap ? sub.reduce((a, x) => a + x.h.rata, 0) : null;
    const ada = (st) => sub.filter((x) => x.h.status === st);
    const nama = (l) => l.map((x) => NAMA[x.k]).join(', ');
    let pesan;
    if (ada('kosong').length) pesan = 'Kerjakan 1 Simulasi 110 soal untuk melihat nilaimu.';
    else if (ada('kurang').length) pesan = 'Butuh ' + Math.max(...ada('kurang').map((x) => x.h.lagi)) + ' latihan lagi supaya bisa diperkirakan.';
    else if (ada('tercapai').length === 3) pesan = 'Target tercapai. Pertahankan!';
    else if (ada('datar').length) pesan = nama(ada('datar')) + ' belum naik. Ulang bab yang lemah dulu.';
    else { const n = Math.max(...ada('perkiraan').map((x) => x.h.kali)); pesan = 'Kira-kira ' + (n > 30 ? 'lebih dari 30' : n) + ' latihan lagi menuju target.'; }
    return { sub, total, kini, pesan };
  }
  function cincin(r) {
    const c = el('div', 'ring'); c.style.setProperty('--p', r.kini == null ? 0 : Math.min(100, Math.round((r.kini / r.total) * 100)));
    const isi = el('div', 'ring-in'); isi.append(el('b', null, r.kini == null ? '–' : String(r.kini)), el('span', null, 'target ' + r.total));
    c.append(isi); return c;
  }
  function skorCard(runs) {
    const r = ringkas(runs);
    const b = el('button', 'card skor'); b.onclick = () => { tab = 'nilai'; home(); };
    const teks = el('div'); teks.append(el('div', 'lab', 'Target ' + r.total), el('p', null, r.pesan), el('span', 'skor-go', 'Lihat nilai dan atur target ›'));
    b.append(cincin(r), teks); return b;
  }
  function angka(label, nilai, min, max, simpan) {
    const inp = el('input'); inp.type = 'number'; inp.value = nilai; inp.min = min; inp.max = max; inp.setAttribute('aria-label', label);
    inp.onchange = () => { simpan(inp.value); simpanTarget(); home(); };
    return inp;
  }
  function targetBox(runs) {
    const r = ringkas(runs);
    const box = el('section', 'card');
    const atas = el('div', 'skor');
    const kanan = el('div'); kanan.append(el('div', 'lab', 'Target total'), angka('Target total', r.total, MIN_TOTAL, MAX_TOTAL, (v) => { target = bagi(v); }), el('p', null, r.pesan));
    atas.append(cincin(r), kanan);
    box.append(atas, el('p', 'muted', 'Lingkaran: rata-rata 3 latihan terakhir. Target total ' + MIN_TOTAL + ' (batas lulus) sampai ' + MAX_TOTAL + ', otomatis dibagi ke tiap materi. Angka per materi boleh kamu ubah sendiri.'));
    r.sub.forEach(({ k, t, h }) => {
      const row = el('div', 'trg');
      const lab = el('div'); lab.append(el('b', null, NAMA[k]), ' ' + (h.rata == null ? '–' : h.rata) + ' dari target ' + t);
      // Bar selebar nilai maksimal; garis = batas lulus, segitiga = target.
      const bar = el('div', 'mbar'); const isi = el('div', 'mbar-f' + (h.rata >= t ? ' ok' : '')); isi.style.width = ((h.rata || 0) / UJIAN[k].max) * 100 + '%';
      const lulus = el('i', 'garis'); lulus.style.left = (UJIAN[k].pass / UJIAN[k].max) * 100 + '%';
      const tuju = el('i', 'tuju'); tuju.style.left = (t / UJIAN[k].max) * 100 + '%';
      bar.append(isi, lulus, tuju);
      const pesan = h.status === 'kosong' ? 'Belum ada nilai.' : h.status === 'kurang' ? h.lagi + ' latihan lagi supaya bisa diperkirakan.' : h.status === 'tercapai' ? 'Tercapai.' : 'Kurang ' + (t - h.rata) + (h.status === 'datar' ? ', belum naik.' : ', kira-kira ' + (h.kali > 30 ? '30+' : h.kali) + ' latihan lagi.');
      row.append(lab, angka('Target ' + NAMA[k], t, UJIAN[k].pass, UJIAN[k].max, (v) => { r.sub.forEach((x) => { target[x.k] = x.t; }); target[k] = jepit(k, v); }), bar, el('div', 'trg-p trg-soal', butuhSoal(k, t)), el('div', 'trg-p' + (h.status === 'tercapai' ? ' kl-ok' : ''), pesan));
      box.append(row);
    });
    box.append(el('p', 'muted', 'Garis = batas lulus (TWK 65, TIU 80, TKP 166), segitiga = target. Perkiraan kasar, bukan jaminan; mengulang paket yang sama membuat nilai naik karena hafal.'));
    return box;
  }
  function histBox(runs) {
    const box = el('section', 'card');
    box.append(el('h2', null, 'Riwayat tes (' + runs.length + ')'));
    if (!runs.length) { box.append(el('p', 'muted', 'Belum ada. Riwayat muncul di sini setelah kamu menekan "Lihat hasil" di akhir latihan.')); return box; }
    runs.slice(0, semuaRiwayat ? runs.length : 5).forEach((r) => {
      const d = new Date(r.t);
      const lab = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' · ' + (r.materi === 'lama' ? 'Materi lama' : r.materi === 'tambahan' ? 'Materi tambahan' : r.materi === 'salah' ? 'Soal salah' : 'Paket ' + r.paket + ' ' + ({ sim: 'Simulasi 110', all: 'Latihan pendek', tiu: 'TIU', twk: 'TWK', tkp: 'TKP' }[r.materi] || ''));
      const nilai = SUBS.map((k) => nilaiTes(r, k));
      const sc = Object.keys(r.by || {}).map((k) => { const v = nilaiTes(r, k); return NAMA[k] + ' ' + (v == null ? Math.round((r.by[k].s / r.by[k].m) * 100) + '%' : v); }).join(' · ');
      const row = el('div', 'hrow', lab + ': ' + sc);
      if (nilai.every((v) => v != null)) {
        const lulus = SUBS.every((k, i) => nilai[i] >= UJIAN[k].pass);
        row.append(el('div', lulus ? 'kl-ok' : 'kl-no', 'Total ' + nilai.reduce((a, b) => a + b, 0) + ' dari 550: ' + (lulus ? 'lulus passing grade' : 'belum lulus passing grade')));
      }
      box.append(row);
    });
    if (runs.length > 5) {
      const more = el('button', 'link', semuaRiwayat ? 'Tampilkan 5 terbaru' : 'Lihat semua');
      more.onclick = () => { semuaRiwayat = !semuaRiwayat; home(); }; box.append(more);
    }
    box.append(el('p', 'muted', 'Angka adalah perkiraan skor ujian. Latihan di bawah 15 soal per tes ditulis dalam persen.'));
    return box;
  }
  function kuatLemahBox(runs) {
    const peta = soalById(), jawaban = [];
    window.RIWAYAT.daftar().forEach((r) => {
      [['benar', true], ['salah', false]].forEach(([k, ok]) => (r[k] || []).forEach((id) => { const q = peta.get(id); if (q) jawaban.push({ sub: q.sub, bab: q.bab, benar: ok }); }));
    });
    if (!jawaban.length) return null;
    const box = el('section', 'card');
    box.append(el('h2', null, 'Kuat dan lemah'), el('p', 'muted', 'Dari semua jawabanmu. Untuk TKP, benar berarti dapat skor 5.'), babBox(jawaban, 5));
    return box;
  }

  function home() {
    app.dataset.view = 'home';
    if (['all', 'lama', 'tambahan', 'salah'].includes(state.materi)) state.materi = 'sim';
    app.replaceChildren();
    const tm = el('div', 'tema'); tm.setAttribute('aria-label', 'Tema');
    [['sistem', 'Sistem'], ['terang', 'Terang'], ['gelap', 'Gelap']].forEach(([k, t]) => {
      const on = window.TEMA.pilihan() === k;
      const b = el('button', on ? 'on' : '', t); b.setAttribute('aria-pressed', String(on));
      b.onclick = () => { window.TEMA.pilih(k); home(); }; tm.append(b);
    });
    app.append(tm);
    const h = el('header', 'hero');
    h.append(el('h1', null, 'Siap Tes'), el('p', null, 'Tiap paket soalnya beda, tipenya mirip.'));
    app.append(h);

    const runs = window.RIWAYAT.daftar().filter((r) => !r.parsial);
    const tabs = el('div', 'tabs');
    [['latihan', 'Latihan'], ['nilai', 'Nilai saya']].forEach(([k, t]) => {
      const b = el('button', 'tab' + (tab === k ? ' on' : ''), t); b.setAttribute('aria-pressed', String(tab === k));
      b.onclick = () => { tab = k; home(); }; tabs.append(b);
    });
    app.append(tabs);
    if (tab === 'nilai') {
      app.append(targetBox(runs));
      [kuatLemahBox(runs), histBox(runs)].forEach((b) => { if (b) app.append(b); });
      return;
    }
    app.append(skorCard(runs));

    const box = el('section', 'card');
    box.append(el('h2', null, 'Pilih paket'));
    const row = el('div', 'chips');
    for (let p = 1; p <= 5; p++) {
      const b = el('button', 'chip' + (state.paket === p ? ' on' : ''));
      b.append(el('span', 'chip-t', 'Paket ' + p));
      b.onclick = () => { state.paket = p; home(); };
      row.append(b);
    }
    box.append(row);
    app.append(box);

    const m = el('section', 'card');
    m.append(el('h2', null, 'Pilih materi'));
    const mr = el('div', 'chips');
    [['sim', 'Simulasi', '110 soal'], ['tiu', 'TIU', '35 soal'], ['twk', 'TWK', '30 soal'], ['tkp', 'TKP', '45 soal']].forEach(([k, t, s]) => {
      const b = el('button', 'chip' + (state.materi === k ? ' on' : ''));
      b.append(el('span', 'chip-t', t), el('span', 'chip-s', s));
      b.onclick = () => { state.materi = k; home(); };
      mr.append(b);
    });
    m.append(mr, el('p', 'muted', INFO[state.materi]));
    const k = state.materi;
    if (UJIAN[k]) {
      const v = terakhir(runs, k), t = jepit(k, target[k]), pg = UJIAN[k].pass;
      const info = el('div', 'skormat');
      info.append(el('b', null, v == null ? 'Belum ada skor ' + NAMA[k] : 'Skor ' + NAMA[k] + ' terakhir: ' + v + ' dari ' + UJIAN[k].max));
      [['Passing grade', pg], ['Target kamu', t]].forEach(([nama, batas]) => {
        info.append(el('div', v == null ? '' : v >= batas ? 'kl-ok' : 'kl-no', nama + ' ' + batas + (v == null ? '' : ': ' + selisih(v, batas))));
      });
      m.append(info);
    }
    app.append(m);

    const go = el('button', 'primary', 'Mulai Paket ' + state.paket);
    go.onclick = startRun;
    app.append(go);
    const wrong = pendingQs(window.RIWAYAT.belumBenar());
    if (wrong.length) {
      const wc = el('section', 'card');
      wc.append(el('h2', null, 'Soal yang pernah salah'), el('p', 'muted', wrong.length + ' soal menunggu diulang. Soal keluar dari daftar setelah dijawab benar.'));
      const wb = el('button', 'ghost', 'Latih ' + wrong.length + ' soal'); wb.onclick = () => startWrong(wrong);
      wc.append(wb); app.append(wc);
    }
    const xtra = el('section', 'card');
    xtra.append(el('h2', null, 'Materi tambahan'), el('p', 'muted', 'Untung persen dari modal (10 soal), lalu perbandingan X dan Y: harga beli, kecepatan, harga per kodi, dan persamaan (10 soal).'));
    const xb = el('button', 'ghost', 'Mulai Materi Tambahan'); xb.onclick = () => { state.materi = 'tambahan'; startRun(); };
    xtra.append(xb);
    xtra.append(el('p', 'muted', 'Latihan pendek: 55 soal (TIU 21, TWK 17, TKP 17) dari Paket ' + state.paket + '. Semuanya bagian dari Simulasi paket itu, jadi bukan soal baru.'));
    const pb = el('button', 'ghost', 'Mulai Latihan Pendek'); pb.onclick = () => { state.materi = 'all'; startRun(); };
    xtra.append(pb); app.append(xtra);
    const old = el('section', 'card');
    old.append(el('h2', null, 'Menu khusus: Materi lama'), el('p', 'muted', 'Analogi verbal, figural ketidaksamaan, dan soal data cukup sudah tidak ada di kisi-kisi 2026, tetapi tetap di sini untuk belajar. 35 soal, isinya sama untuk semua paket, lengkap dengan pembahasan dan cara cepat.'));
    const ob = el('button', 'ghost', 'Mulai Materi Lama'); ob.onclick = () => { state.materi = 'lama'; startRun(); };
    old.append(ob); app.append(old);
    app.append(el('p', 'foot', 'Daftar materi mengikuti KepmenPANRB 674/2026 (Lampiran I huruf F). Soalnya buatan sendiri: figural memakai bentuk sederhana (huruf F), jadi tetap latih juga dengan bank soal bimbel.'));
  }

  function show() {
    app.dataset.view = 'quiz';
    const q = state.qs[state.i];
    const done = state.ans[state.i];
    app.replaceChildren();

    const nav = el('div', 'nav');
    const menu = el('button', 'link', '‹ Menu'); menu.onclick = () => {
      if (state.saved || !state.ans.some(Boolean)) return home();
      // Dua kali tekan: tanpa dialog confirm(), yang bisa diblokir di dalam bingkai artifact.
      if (!menu.dataset.yakin) { menu.dataset.yakin = '1'; menu.textContent = 'Jawaban belum selesai. Tekan lagi untuk keluar'; return; }
      window.RIWAYAT.tambah({ t: Date.now(), parsial: true, ...hasilPerSoal() });
      home();
    };
    nav.append(menu, el('div', 'count', 'Soal ' + (state.i + 1) + ' dari ' + state.qs.length));
    const top = el('div', 'top'); top.append(el('div', 'tag', NAMA[q.sub] + ' · ' + q.bab));
    const prog = el('div', 'prog'); const pb = el('div', 'prog-b'); pb.style.width = ((state.i + (done ? 1 : 0)) / state.qs.length) * 100 + '%'; prog.append(pb);
    app.append(nav, top, prog);
    { const sj = skorJalan(q.sub); if (sj) app.append(sj); }
    app.append(numberMap());
    { const cur = document.querySelector('.mchip.cur'); if (cur && cur.scrollIntoView) { const m = cur.parentNode; m.scrollLeft = cur.offsetLeft - m.clientWidth / 2 + cur.offsetWidth / 2; } }

    const card = el('section', 'card');
    card.append(el('p', 'qtext', q.q));
    if (q.fig) { const fw = el('div', 'figwrap'); fw.innerHTML = q.fig; card.append(fw); }
    const list = el('div', 'opts' + (q.opts[0].svg ? ' figopts' : ''));
    q.opts.forEach((o, i) => {
      const b = el('button', 'opt' + (o.svg ? ' figopt' : ''));
      const tx = el('span', 'otx'); if (o.svg) tx.innerHTML = o.svg; else tx.textContent = o.t;
      b.append(el('span', 'ltr', LETTERS[i]), tx);
      b.onclick = () => choose(i);
      list.append(b);
    });
    card.append(list);
    app.append(card);

    const fb = el('div', 'fb'); fb.id = 'fb'; app.append(fb);
    if (done) paint(); else {
      const skip = el('button', 'link skip', 'Menyerah, tampilkan jawaban'); skip.onclick = () => choose(-1);
      app.append(skip);
    }
    app.append(controls());
    window.scrollTo(0, 0);
  }

  // Skor ujian yang sudah terkumpul untuk tes dari soal yang sedang dibuka.
  function skorJalan(k) {
    if (!['sim', 'tiu', 'twk', 'tkp'].includes(state.materi)) return null;
    let skor = 0;
    state.qs.forEach((q, i) => { if (q.sub === k) skor += score(q, state.ans[i]) * (k === 'tkp' ? 1 : 5); });
    const d = el('div', 'skorjalan'); d.append(el('b', null, 'Skor ' + NAMA[k] + ': ' + skor));
    [['Passing grade', UJIAN[k].pass], ['Target', jepit(k, target[k])]].forEach(([nama, batas]) => {
      d.append(el('span', skor >= batas ? 'kl-ok' : '', nama + ' ' + batas + ': ' + selisih(skor, batas)));
    });
    return d;
  }

  function controls() {
    const w = el('div', 'actions');
    const prev = el('button', 'ghost half', '‹ Sebelumnya');
    prev.disabled = state.i === 0;
    prev.onclick = () => { state.i--; show(); };
    const last = state.i + 1 === state.qs.length;
    const next = el('button', 'primary half', last ? 'Lihat hasil' : 'Berikutnya ›');
    next.onclick = () => { if (last) result(); else { state.i++; show(); } };
    w.append(prev, next);
    if (state.ans[state.i]) w.classList.add('dock');
    const wrap = document.createDocumentFragment();
    const fin = el('button', 'link skip', 'Selesai, lihat hasil sekarang'); fin.onclick = result;
    wrap.append(w, fin);
    return wrap;
  }

  // Deretan nomor soal: klik untuk loncat ke soal mana pun (tanpa mengunci jawaban).
  function numberMap() {
    const m = el('div', 'map');
    state.qs.forEach((q, i) => {
      const a = state.ans[i];
      let cls = 'mchip';
      if (i === state.i) cls += ' cur';
      if (a) cls += a.pick < 0 ? ' sk' : score(q, a) === maxOf(q) ? ' ok' : q.sub === 'tkp' ? ' md' : ' no';
      if (i > 0 && state.qs[i - 1].sub !== q.sub) cls += ' gap';
      const b = el('button', cls, String(i + 1));
      b.title = NAMA[q.sub] + ' · ' + q.bab;
      b.onclick = () => { state.i = i; show(); };
      m.append(b);
    });
    return m;
  }

  function choose(i) {
    if (state.ans[state.i]) return;
    state.ans[state.i] = { pick: i };
    show();
  }

  function score(q, a) {
    if (!a || a.pick < 0) return 0;
    return q.sub === 'tkp' ? q.opts[a.pick].score : q.opts[a.pick].ok ? 1 : 0;
  }
  const maxOf = (q) => (q.sub === 'tkp' ? 5 : 1);

  // Menandai opsi dan menampilkan pembahasan untuk soal yang sudah dijawab/dilewati.
  function paint() {
    const q = state.qs[state.i], a = state.ans[state.i];
    const btns = [...document.querySelectorAll('.opt')];
    const sc = score(q, a);
    btns.forEach((b, k) => {
      b.disabled = true;
      if (q.sub === 'tkp') {
        b.querySelector('.otx').prepend(el('span', 's s' + q.opts[k].score, q.opts[k].score + ' poin'));
        { const tx = b.querySelector('.otx'); if (tx) { const al = alasanOf(q, q.opts[k]); tx.append(el('div', 'why', al ? 'Skor ' + q.opts[k].score + ': ' + al : 'Pola skor ' + q.opts[k].score + ': ' + whyOf(q.bab, q.opts[k].score))); } }
        if (k === a.pick) b.classList.add(sc === 5 ? 'right' : 'mid'); else if (q.opts[k].score === 5) b.classList.add('right');
      } else {
        if (q.sub === 'twk') { const al = alasanOf(q, q.opts[k]), wt = al || whyT(q.bab, q.opts[k].ok), tx = b.querySelector('.otx'); if (wt && tx) tx.append(el('div', 'why', wt)); }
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

    const fb = $('#fb');
    const head = a.pick < 0 ? 'Dilewati' : q.sub === 'tkp' ? (sc === 5 ? 'Skor 5: pilihan terbaik' : 'Kamu dapat skor ' + sc + ' dari 5') : sc ? 'Benar' : 'Salah';
    fb.className = 'fb show ' + (a.pick >= 0 && sc === maxOf(q) ? 'good' : 'bad');
    fb.append(el('strong', null, head));
    fb.append(el('div', 'lab', 'Pembahasan'), el('p', 'ex', q.e));
    { const vz = VIZBOX(q); if (vz) fb.append(vz); }
    fb.append(TIPBOX(q));
  }

  function result() {
    app.dataset.view = 'result';
    app.replaceChildren();
    const hd = el('header', 'hero'); hd.append(el('h1', null, state.materi === 'lama' ? 'Hasil Materi Lama' : state.materi === 'tambahan' ? 'Hasil Materi Tambahan' : state.materi === 'salah' ? 'Hasil Ulang Soal Salah' : state.materi === 'sim' ? 'Hasil Simulasi Paket ' + state.paket : 'Hasil Paket ' + state.paket)); app.append(hd);
    const by = {}; const bad = [];
    state.qs.forEach((q, i) => {
      const a = state.ans[i], sc = score(q, a), mx = maxOf(q);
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
      if (EX && !['lama', 'tambahan', 'salah'].includes(state.materi)) { const ok = est >= EX.pass; left.append(el('div', 'ex-scale ' + (ok ? 'ok' : 'no'), 'Setara skor ujian ± ' + est + ' dari ' + EX.max + ' (batas lulus ' + EX.pass + '): ' + (ok ? 'di atas batas' : 'masih di bawah batas'))); const t = jepit(k, target[k]); left.append(el('div', 'ex-scale ' + (est >= t ? 'ok' : 'no'), 'Target kamu ' + t + ': ' + selisih(est, t))); }
      const bar = el('div', 'bar'); const f = el('div', 'bar-f'); f.style.width = p + '%'; bar.append(f);
      r.append(left, el('div', 'pct', p + '%'), bar);
      sum.append(r);
    });
    sum.append(el('p', 'muted', 'Skor ujian di atas hanya perkiraan: persentase benar dikali nilai maksimal tiap tes (TWK 150, TIU 175, TKP 225). Soal di sini buatan sendiri, jadi hanya untuk gambaran.'));
    app.append(sum);
    if (!state.saved) { state.saved = true; saveRun(by, bad); }

    const kl = el('section', 'card');
    kl.append(el('h2', null, 'Kuat dan lemah di latihan ini'), babBox(state.qs.map((q, i) => ({ sub: q.sub, bab: q.bab, benar: score(q, state.ans[i]) === maxOf(q) })), 2));
    app.append(kl);

    const rv = el('section', 'card');
    rv.append(el('h2', null, bad.length ? 'Yang perlu diulang (' + bad.length + ')' : 'Semua benar'));
    bad.forEach(({ q, a }) => {
      const d = el('details', 'rev');
      d.append(el('summary', null, NAMA[q.sub] + ' · ' + q.bab + ': ' + q.q.split('\n')[0].slice(0, 80) + '…'));
      d.append(el('p', 'qtext', q.q));
      if (q.fig) { const fw = el('div', 'figwrap'); fw.innerHTML = q.fig; d.append(fw); }
      const keyIdx = q.opts.findIndex((o) => (q.sub === 'tkp' ? o.score === 5 : o.ok));
      const viewOf = (idx) => { const p = el('p', null); const t = el('span'); if (q.opts[idx].svg) { t.innerHTML = q.opts[idx].svg; } else t.textContent = q.opts[idx].t; p.append(LETTERS[idx] + '. ', t); return p; };
      const mine = el('div', 'rv'); mine.append(el('div', 'lab', 'Jawabanmu'));
      if (a && a.pick >= 0) mine.append(viewOf(a.pick)); else mine.append(el('p', null, '(dilewati / belum dijawab)'));
      const kk = el('div', 'rv ok'); kk.append(el('div', 'lab', q.sub === 'tkp' ? 'Skor 5' : 'Kunci'), viewOf(keyIdx));
      // Evaluasi: alasan khusus untuk jawaban yang dipilih dan kuncinya.
      if (a && a.pick >= 0) { const al = alasanOf(q, q.opts[a.pick]); if (al) mine.append(el('div', 'why', al)); }
      { const al = alasanOf(q, q.opts[keyIdx]); if (al) kk.append(el('div', 'why', al)); }
      d.append(mine, kk);
      d.append(el('div', 'lab', 'Pembahasan'), el('p', 'ex', q.e));
      { const vz = VIZBOX(q); if (vz) d.append(vz); }
      d.append(TIPBOX(q));
      rv.append(d);
    });
    app.append(rv);

    const w = el('div', 'actions');
    const back = el('button', 'ghost half', '‹ Kembali ke soal'); back.onclick = () => { state.i = state.qs.length - 1; show(); };
    const again = el('button', 'primary half', state.materi === 'lama' ? 'Ulangi materi lama' : state.materi === 'tambahan' ? 'Ulangi materi tambahan' : state.materi === 'salah' ? 'Ulangi soal ini' : 'Ulangi paket ini'); again.onclick = state.materi === 'salah' ? () => startWrong(state.qs) : startRun;
    w.append(back, again); app.append(w);
    if (bad.length && bad.length < state.qs.length) {
      const redo = el('button', 'ghost', 'Ulangi ' + bad.length + ' soal yang salah saja');
      redo.onclick = () => startWrong(bad.map((x) => x.q));
      app.append(redo);
    }
    const menu = el('button', 'link skip', 'Kembali ke menu'); menu.onclick = home; app.append(menu);
    window.scrollTo(0, 0);
  }

  window.DRILL = { build };
  window.RIWAYAT.muat(() => { if (app.dataset.view === 'home') home(); });
  home();
})();
