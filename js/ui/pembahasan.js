// Isi pembahasan: alasan skor, ilustrasi, cara cepat, arti istilah.
(function () {
  const A = window.APP;
  const { el } = A;
  const { STEPS, GLOSS, WHY_T } = window.TEKS;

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
      h += '<div class="vblk"><div class="vcap">Peta skor tiap opsi</div><div class="vcols">' + q.opts.map((o, i) => '<div class="vc"><span class="vcn">' + o.score + '</span><span class="vcb s' + o.score + '" data-h="' + o.score * 14 + '"></span><span class="vcl">' + A.LETTERS[i] + '</span></div>').join('') + '</div></div>';
    }
    if (q.ev) h += '<div class="vblk"><div class="vcap">' + (q.evt || 'Ilustrasi (huruf F diputar, dicerminkan, diisi, atau diberi titik)') + '</div>' + q.ev + '</div>';
    const vv = (q.v && q.v.length) ? q.v : (q.sub === 'twk' ? (window.DATA_VIZ_BAB || {})[q.bab] : null);
    if (vv) h += window.VIZ.render(vv);
    if (!h) return null;
    const d = el('div', 'viz'); d.innerHTML = h;
    d.querySelectorAll('[data-w]').forEach((x) => { x.style.width = x.dataset.w + '%'; });
    d.querySelectorAll('[data-h]').forEach((x) => { x.style.height = x.dataset.h + 'px'; });
    d.querySelectorAll('[data-f]').forEach((x) => { x.style.flex = x.dataset.f; });
    return d;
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

  A.bahas = { alasan: alasanOf, pola: whyOf, polaTwk: whyT, ilustrasi: VIZBOX, caraCepat: TIPBOX };
})();
