// Kartu nilai, target, kuat/lemah, dan riwayat.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { UJIAN, MIN_TOTAL, MAX_TOTAL, bagi, nilaiTes, jepit, butuh, butuhSoal, selisih, perBab, kuatLemah } = window.NILAI;

  let petaSoal = null;
  const soalById = () => petaSoal || (petaSoal = window.DRILL.semua());

  // Daftar bab kuat dan lemah per tes, dari jawaban yang diberikan.
  function babBox(jawaban, min) {
    const d = el('div');
    const daftar = perBab(jawaban);
    SUBS.forEach((k) => {
      const x = kuatLemah(daftar.filter((b) => b.sub === k), min);
      if (!daftar.some((b) => b.sub === k)) return;
      const blok = el('div', 'kl'); blok.append(el('b', null, NAMA[k]));
      const tulis = (cls, judul, list) => { if (list.length) blok.append(el('div', cls, judul + ': ' + list.slice(0, 3).map((b) => A.judul(b.bab) + ' (' + b.benar + '/' + b.total + ')').join(', '))); };
      // Bab lemah: tiap baris langsung bisa dilatih.
      if (x.lemah.length) blok.append(el('div', 'kl-no', 'Lemah'));
      x.lemah.slice(0, 3).forEach((b) => {
        const r = el('div', 'kl-baris'), ket = el('span', null, A.judul(b.bab) + ' (' + b.benar + '/' + b.total + ')');
        const n = Math.min(A.SOAL_TOPIK, [...soalById().values()].filter((q) => q.sub === b.sub && q.bab === b.bab).length);
        const t = el('button', 'link', 'Latih ' + n + ' soal'); t.append(el('span', 'sr', ' ' + A.judul(b.bab)));
        t.onclick = () => A.latihTopik(b.sub, b.bab);
        r.append(ket, t); blok.append(r);
      });
      tulis('kl-ok', 'Kuat', x.kuat);
      if (!x.dinilai) blok.append(el('div', 'muted', 'Belum cukup jawaban untuk dinilai.'));
      else if (!x.lemah.length && !x.kuat.length) blok.append(el('div', 'muted', 'Bab yang sudah dinilai masih sedang (60 sampai 74%).'));
      d.append(blok);
    });
    return d;
  }
    // Ringkasan nilai sekarang (rata-rata 3 latihan terakhir tiap tes) terhadap target.
  function ringkas(runs) {
    const sub = SUBS.map((k) => { const t = jepit(k, A.target[k]); return { k, t, h: butuh(runs, k, t) }; });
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
  // Ornamen lembar jawaban: lima baris bulatan A sampai E, satu dihitamkan per baris.
  function lembarJawaban() {
    const l = el('span', 'ljk'); l.setAttribute('aria-hidden', 'true');
    [1, 3, 0, 2, 4].forEach((isi, n) => {
      l.append(el('span', 'ljk-no', String(n + 1)));
      for (let i = 0; i < 5; i++) l.append(el('span', 'ljk-o' + (i === isi ? ' isi' : ''), A.LETTERS[i]));
    });
    return l;
  }
  // Panel utama di menu: skor TWK, TIU, TKP, total (rata-rata 3 latihan terakhir), atau ajakan kalau belum ada.
  function skorCard(runs) {
    const r = ringkas(runs), ada = r.sub.some((x) => x.h.rata != null);
    const b = el('button', 'angka'); b.onclick = () => { state.tab = 'nilai'; A.menu(); A.app.querySelector('.tab.on').focus({ preventScroll: true }); };
    const isi = el('span', 'angka-isi');
    const baris = el('span', 'angka-baris');
    const kotak = (nama, nilai, ket) => { const k = el('span', 'angka-kotak'); k.append(el('span', 'nama', nama), el('b', null, nilai == null ? '–' : String(nilai)), el('span', null, ket)); return k; };
    if (ada) {
      r.sub.forEach(({ k, t, h }) => baris.append(kotak(NAMA[k], h.rata, 'target ' + t)));
      baris.append(kotak('Total', r.kini, 'target ' + r.total));
    } else {
      SUBS.forEach((k) => baris.append(kotak(NAMA[k], UJIAN[k].pass, 'batas lulus')));
    }
    isi.append(el('span', 'angka-judul', ada ? 'Nilai kamu sekarang' : 'Siap hadapi SKD?'), baris, el('span', 'angka-pesan', r.pesan), el('span', 'angka-go', 'Lihat nilai dan atur target ›'));
    b.append(isi, lembarJawaban());
    return b;
  }
  // Skor 10 latihan terakhir per tes, dengan garis batas lulus.
  function grafikBox(runs) {
    const box = el('section', 'blok');
    box.append(el('h2', null, 'Skor per latihan'));
    const deret = el('div', 'deret'); box.append(deret);
    const urut = [...runs].sort((a, b) => a.t - b.t);
    SUBS.forEach((k) => {
      const v = urut.map((x) => ({ t: x.t, s: nilaiTes(x, k) })).filter((x) => x.s != null).slice(-10);
      if (!v.length) return;
      const g = el('div', 'grafik');
      const judul = el('div', 'grafik-judul'); judul.append(el('b', null, NAMA[k]), el('span', null, 'lulus ' + UJIAN[k].pass + ' dari ' + UJIAN[k].max));
      const bidang = el('div', 'grafik-bidang'); bidang.setAttribute('role', 'img'); bidang.setAttribute('aria-label', 'Skor ' + NAMA[k] + ', terlama ke terbaru: ' + v.map((x) => x.s).join(', '));
      for (let i = 0; i < 10; i++) {
        const slot = el('div', 'grafik-slot'); const x = v[i];
        if (x) {
          const batang = el('div', 'grafik-batang'); batang.style.height = (x.s / UJIAN[k].max) * 100 + '%';
          batang.title = new Date(x.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ': ' + x.s;
          if (i === v.length - 1) batang.append(el('b', null, String(x.s)));
          slot.append(batang);
        }
        bidang.append(slot);
      }
      const garis = el('div', 'grafik-lulus'); garis.style.bottom = (UJIAN[k].pass / UJIAN[k].max) * 100 + '%'; bidang.append(garis);
      g.append(judul, bidang); deret.append(g);
    });
    return box.querySelector('.grafik') ? box : null;
  }
  function angka(label, nilai, min, max, simpan) {
    const inp = el('input'); inp.type = 'number'; inp.inputMode = 'numeric'; inp.autocomplete = 'off'; inp.value = nilai; inp.min = min; inp.max = max; inp.setAttribute('aria-label', label);
    inp.onchange = () => { simpan(inp.value); A.simpanTarget(); A.menu(); };
    return inp;
  }
  // Bar selebar nilai maksimal; garis = batas lulus, segitiga = target.
  function meter(nilai, lulus, target, maks) {
    const bar = el('div', 'mbar'); const isi = el('div', 'mbar-f' + (nilai >= target ? ' ok' : '')); isi.style.width = ((nilai || 0) / maks) * 100 + '%';
    const g = el('i', 'garis'); g.style.left = (lulus / maks) * 100 + '%';
    const t = el('i', 'tuju'); t.style.left = (target / maks) * 100 + '%';
    bar.append(isi, g, t); return bar;
  }
  // Penggaris skor satu tes: garis batas lulus (label di atas) dan target (label di bawah). nilai null = belum ada skor.
  function penggaris(k, nilai) {
    const { pass, max } = UJIAN[k], t = jepit(k, A.target[k]);
    const p = el('div', 'garisan');
    const isi = el('i', 'garisan-isi' + (nilai >= pass ? ' ok' : '')); isi.style.width = (Math.max(0, nilai || 0) / max) * 100 + '%';
    const tanda = (cls, nama, batas) => {
      const x = (batas / max) * 100, d = el('span', 'garisan-tanda ' + cls + (x > 50 ? ' kiri' : ''));
      d.style.left = x + '%';
      d.append(el('b', null, nama + ' ' + batas), nilai == null ? '' : ' ' + selisih(nilai, batas).replace('sudah ', ''));
      return d;
    };
    p.append(tanda('lulus', 'Lulus', pass), el('span', 'garisan-rel'), tanda('tuju', 'Target', t));
    p.querySelector('.garisan-rel').append(isi);
    return p;
  }
  function targetBox(runs) {
    const r = ringkas(runs);
    const box = el('section', 'blok');
    const atas = el('div', 'total');
    const kini = el('div'); const angkaKini = el('div', 'total-angka'); angkaKini.append(el('b', null, r.kini == null ? '–' : String(r.kini)), el('span', null, '/ ' + MAX_TOTAL));
    kini.append(el('div', 'lab', 'Total sekarang'), angkaKini);
    const tuju = el('label', 'total-target'); tuju.append(el('span', 'lab', 'Target total'), angka('Target total', r.total, MIN_TOTAL, MAX_TOTAL, (v) => { A.target = bagi(v); }));
    atas.append(kini, tuju);
    box.append(atas, meter(r.kini, MIN_TOTAL, r.total, MAX_TOTAL), el('p', 'total-pesan', r.pesan));
    r.sub.forEach(({ k, t, h }) => {
      const row = el('div', 'trg');
      const nama = el('div', 'trg-nama'); nama.append(el('b', null, NAMA[k]), el('span', 'trg-angka', h.rata == null ? '–' : String(h.rata)));
      const pesan = h.status === 'kosong' ? 'Belum ada nilai.' : h.status === 'kurang' ? h.lagi + ' latihan lagi supaya bisa diperkirakan.' : h.status === 'tercapai' ? 'Tercapai.' : 'Kurang ' + (t - h.rata) + (h.status === 'datar' ? ', belum naik.' : ', kira-kira ' + (h.kali > 30 ? '30+' : h.kali) + ' latihan lagi.');
      const tengah = el('div', 'trg-tengah'); tengah.append(meter(h.rata, UJIAN[k].pass, t, UJIAN[k].max), el('div', 'trg-soal', butuhSoal(k, t)), el('div', h.status === 'tercapai' ? 'kl-ok' : 'trg-ket', pesan));
      row.append(nama, tengah, angka('Target ' + NAMA[k], t, UJIAN[k].pass, UJIAN[k].max, (v) => { r.sub.forEach((x) => { A.target[x.k] = x.t; }); A.target[k] = jepit(k, v); }));
      box.append(row);
    });
    const cara = el('details', 'rinci');
    cara.append(el('summary', null, 'Cara membaca angka ini'),
      el('p', 'muted', 'Angka sekarang adalah rata-rata 3 latihan terakhir. Target total ' + MIN_TOTAL + ' (batas lulus) sampai ' + MAX_TOTAL + ', otomatis dibagi ke tiap materi dan boleh kamu ubah. Garis = batas lulus (TWK 65, TIU 80, TKP 166), segitiga = target.'),
      el('p', 'muted', 'Perkiraan kasar, bukan jaminan; mengulang paket yang sama membuat nilai naik karena hafal.'));
    box.append(cara);
    return box;
  }
  // Waktu baru dicatat sejak ada timer, jadi riwayat lama tidak punya.
  const waktuSub = (r) => (r.waktu && r.waktu.sub) || {};
  function waktuBox(runs) {
    const box = el('section', 'blok');
    box.append(el('h2', null, 'Rata-rata waktu per soal'));
    const urut = [...runs].sort((a, b) => b.t - a.t);
    SUBS.forEach((k) => {
      const x = window.WAKTU.gabung(urut.filter((r) => nilaiTes(r, k) != null && waktuSub(r)[k]).slice(0, 3).map((r) => waktuSub(r)[k]));
      if (x) box.append(el('div', 'wrow ' + (x.rata > x.saran ? 'kl-no' : 'kl-ok'), NAMA[k] + ': ' + x.rata + ' detik (anjuran ' + x.saran + ')'));
    });
    box.append(el('p', 'muted', box.querySelector('.wrow') ? 'Dari 3 latihan terakhir tiap tes, hanya soal yang dijawab.' : 'Belum ada. Waktu mulai dicatat dari latihan berikutnya; latihan sebelum ada timer tidak punya catatan waktu.'));
    return box;
  }
  function histBox(runs) {
    const box = el('section', 'blok');
    box.append(el('h2', null, 'Riwayat tes (' + runs.length + ')'));
    if (!runs.length) { box.append(el('p', 'muted', 'Belum ada. Riwayat muncul di sini setelah kamu menekan "Lihat hasil" di akhir latihan.')); return box; }
    runs.slice(0, state.semuaRiwayat ? runs.length : 5).forEach((r) => {
      const d = new Date(r.t);
      const lab = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' · ' + (r.materi === 'lama' ? 'Materi lama' : r.materi === 'tambahan' ? 'Materi tambahan' : r.materi === 'salah' ? 'Soal salah' : r.materi === 'topik' ? 'Topik ' + A.judul(r.bab || 'campuran') : 'Paket ' + r.paket + ' ' + ({ sim: 'Simulasi 110', all: 'Latihan pendek', tiu: 'TIU', twk: 'TWK', tkp: 'TKP' }[r.materi] || '')) + (r.mode === 'ujian' ? ' · Mode ujian' : '');
      const nilai = SUBS.map((k) => nilaiTes(r, k));
      const sc = Object.keys(r.by || {}).map((k) => { const v = nilaiTes(r, k); return NAMA[k] + ' ' + (v == null ? Math.round((r.by[k].s / r.by[k].m) * 100) + '%' : v); }).join(' · ');
      const row = el('div', 'hrow'), kiri = el('div');
      kiri.append(el('div', 'hjudul', lab), el('div', null, sc));
      row.append(kiri);
      if (nilai.every((v) => v != null)) {
        const lulus = SUBS.every((k, i) => nilai[i] >= UJIAN[k].pass);
        const kanan = el('div', 'htotal ' + (lulus ? 'kl-ok' : 'kl-no'));
        kanan.append(el('b', null, String(nilai.reduce((a, b) => a + b, 0))), el('span', null, lulus ? 'lulus' : 'belum lulus'));
        row.append(kanan);
      }
      const w = SUBS.filter((k) => waktuSub(r)[k]).map((k) => NAMA[k] + ' ' + waktuSub(r)[k].rata);
      if (w.length) kiri.append(el('div', 'hwaktu', 'Waktu ' + window.WAKTU.lama(r.waktu.total) + '. Rata-rata per soal: ' + w.join(', ') + ' detik'));
      box.append(row);
    });
    if (runs.length > 5) {
      const more = el('button', 'link', state.semuaRiwayat ? 'Tampilkan 5 terbaru' : 'Lihat semua');
      more.onclick = () => { state.semuaRiwayat = !state.semuaRiwayat; A.menu(); }; box.append(more);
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
    const box = el('section', 'blok');
    box.append(el('h2', null, 'Kuat dan lemah'), el('p', 'muted', 'Dari semua jawabanmu. Untuk TKP, benar berarti dapat skor 5.'), babBox(jawaban, 5));
    box.lastChild.className = 'deret';
    return box;
  }

  A.nilai = { babBox, penggaris, skorCard, grafikBox, targetBox, kuatLemahBox, waktuBox, histBox };
})();
