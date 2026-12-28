// Layar menu: tab Latihan dan Nilai saya.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { app } = A;
  const { UJIAN, terakhir, selisih, jepit } = window.NILAI;
  const INFO = {
    all: 'Urutan: TIU, TWK, lalu TKP. 13 dari 21 soal TIU adalah numerik.',
    tiu: 'Tes Intelegensi Umum. Fokus numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), plus penalaran induktif dan 6 soal figural (serial, analogi, matriks).',
    twk: 'Tes Wawasan Kebangsaan. Bela negara, integritas, empat konsensus kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), Bahasa Indonesia.',
    tkp: 'Tes Karakteristik Pribadi. Tiap opsi punya skor 1 sampai 5; pilih yang menuntaskan masalah.',
    sim: 'Seperti ujian asli: 110 soal (TIU 35, TWK 30, TKP 45). Semua soal berasal dari paket yang kamu pilih.',
    tambahan: 'Tipe soal tambahan di luar 7 paket. Isinya sama untuk semua paket.',
    lama: 'Materi yang dihapus dari kisi-kisi 2026 (analogi verbal, figural ketidaksamaan, dan data cukup), tetap ada untuk belajar. Isinya sama untuk semua paket, jadi pilihan paket diabaikan.',
  };

  // Paket 6 dan 7 mengikuti pola tryout, jadi isinya sedikit berbeda dari paket lain.
  const INFO_TO = {
    6: 'Paket 6 mengikuti pola tryout terbaru. 6 dari 35 soal TIU (analogi verbal, data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
    7: 'Paket 7 lebih berat di data cukup, tabel angka, dan figural. 11 dari 35 soal TIU (analogi verbal, data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
  };

  // Batas waktu paket dan anjuran detik per soal untuk materi yang dipilih.
  function infoWaktu(k) {
    const { rentang, batas, lama } = window.WAKTU;
    const saran = k === 'sim' ? SUBS.map((s) => NAMA[s] + ' ' + rentang(s)).join(', ') + ' detik' : rentang(k) + ' detik' + (k === 'tiu' ? ' tergantung tipe soal' : '');
    return 'Waktu ' + lama(batas(k, window.DRILL.build(state.paket, k))) + '. Anjuran per soal: ' + saran + '.';
  }

  function menu() {
    A.timer.berhenti();
    app.dataset.view = 'home';
    if (['all', 'lama', 'tambahan', 'salah'].includes(state.materi)) state.materi = 'sim';
    app.replaceChildren();
    const tm = el('div', 'tema'); tm.setAttribute('aria-label', 'Tema');
    [['sistem', 'Sistem'], ['terang', 'Terang'], ['gelap', 'Gelap']].forEach(([k, t]) => {
      const on = window.TEMA.pilihan() === k;
      const b = el('button', on ? 'on' : '', t); b.setAttribute('aria-pressed', String(on));
      b.onclick = () => { window.TEMA.pilih(k); menu(); }; tm.append(b);
    });
    const h = el('header', 'hero');
    h.append(el('h1', null, 'Siap Tes'), el('p', null, 'Tiap paket soalnya beda, tipenya mirip.'));
    const bilah = el('div', 'bilah'); bilah.append(h, tm);
    app.append(bilah);

    const runs = window.RIWAYAT.daftar().filter((r) => !r.parsial);
    const tabs = el('div', 'tabs');
    [['latihan', 'Latihan'], ['nilai', 'Nilai saya']].forEach(([k, t]) => {
      const b = el('button', 'tab' + (state.tab === k ? ' on' : ''), t); b.setAttribute('aria-pressed', String(state.tab === k));
      b.onclick = () => { state.tab = k; menu(); }; tabs.append(b);
    });
    app.append(tabs);
    if (state.tab === 'nilai') {
      app.append(A.nilai.targetBox(runs));
      [A.nilai.grafikBox(runs), A.nilai.waktuBox(runs), A.nilai.kuatLemahBox(runs), A.nilai.histBox(runs)].forEach((b) => { if (b) app.append(b); });
      return;
    }
    { const s = A.sesi.kartu(); if (s) app.append(s); }
    app.append(A.nilai.skorCard(runs));

    const utama = el('div'), samping = el('div'), kolom = el('div', 'kolom');
    kolom.append(utama, samping); app.append(kolom);

    const box = el('section', 'card');
    box.append(el('h2', null, 'Pilih paket'));
    const row = el('div', 'chips paket');
    for (let p = 1; p <= window.DRILL.JUMLAH_PAKET; p++) {
      const b = el('button', 'chip' + (state.paket === p ? ' on' : ''));
      const nama = el('span', 'chip-t'); nama.append(el('span', 'chip-awal', 'Paket '), String(p));
      b.setAttribute('aria-label', 'Paket ' + p);
      b.append(nama);
      b.onclick = () => { state.paket = p; menu(); };
      row.append(b);
    }
    box.append(row);
    utama.append(box);

    const m = el('section', 'card');
    m.append(el('h2', null, 'Pilih materi'));
    const mr = el('div', 'chips materi');
    [['sim', 'Simulasi', '110 soal'], ['tiu', 'TIU', '35 soal'], ['twk', 'TWK', '30 soal'], ['tkp', 'TKP', '45 soal']].forEach(([k, t, s]) => {
      const b = el('button', 'chip' + (state.materi === k ? ' on' : ''));
      b.append(el('span', 'chip-t', t), el('span', 'chip-s', s));
      b.onclick = () => { state.materi = k; menu(); };
      mr.append(b);
    });
    m.append(mr, el('p', 'muted', INFO_TO[state.paket] && state.materi === 'tiu' ? INFO_TO[state.paket] : INFO[state.materi]));
    if (INFO_TO[state.paket] && state.materi !== 'tiu') m.append(el('p', 'muted', INFO_TO[state.paket]));
    const k = state.materi;
    m.append(el('p', 'muted', infoWaktu(k)));
    if (UJIAN[k]) {
      const v = terakhir(runs, k), t = jepit(k, A.target[k]), pg = UJIAN[k].pass;
      const info = el('div', 'skormat');
      info.append(el('b', null, v == null ? 'Belum ada skor ' + NAMA[k] : 'Skor ' + NAMA[k] + ' terakhir: ' + v + ' dari ' + UJIAN[k].max));
      [['Passing grade', pg], ['Target kamu', t]].forEach(([nama, batas]) => {
        info.append(el('div', v == null ? '' : v >= batas ? 'kl-ok' : 'kl-no', nama + ' ' + batas + (v == null ? '' : ': ' + selisih(v, batas))));
      });
      m.append(info);
    }
    utama.append(m);

    const md = el('section', 'card'), mb = el('div', 'chips mode');
    [[false, 'Belajar', 'Jawaban langsung muncul'], [true, 'Ujian', 'Jawaban muncul di akhir']].forEach(([u, t, s]) => {
      const b = el('button', 'chip' + (state.ujian === u ? ' on' : '')); b.setAttribute('aria-pressed', String(state.ujian === u));
      b.append(el('span', 'chip-t', t), el('span', 'chip-s', s));
      b.onclick = () => { A.pilihMode(u); menu(); }; mb.append(b);
    });
    md.append(el('h2', null, 'Pilih mode'), mb, el('p', 'muted', state.ujian
      ? 'Jawaban boleh diganti sampai selesai. Timer jalan terus, dan latihan selesai sendiri saat waktu habis.'
      : 'Jawaban terkunci setelah dipilih. Timer berhenti saat kamu membaca pembahasan.'));
    utama.append(md);

    const go = el('button', 'primary mulai', 'Mulai Paket ' + state.paket);
    go.onclick = A.mulai;
    utama.append(go);
    const belum = window.RIWAYAT.belumBenar();
    const wrong = [...window.DRILL.semua().values()].filter((q) => belum.has(q.id));
    if (wrong.length) {
      const wc = el('section', 'card');
      wc.append(el('h2', null, 'Soal yang pernah salah'), el('p', 'muted', wrong.length + ' soal menunggu diulang. Soal keluar dari daftar setelah dijawab benar.'));
      const wb = el('button', 'ghost', 'Latih ' + wrong.length + ' soal'); wb.onclick = () => A.ulang(wrong);
      wc.append(wb); samping.append(wc);
    }
    const xtra = el('section', 'card');
    xtra.append(el('h2', null, 'Materi tambahan'), el('p', 'muted', 'Untung persen dari modal (10 soal), lalu perbandingan X dan Y: harga beli, kecepatan, harga per kodi, dan persamaan (10 soal).'));
    const xb = el('button', 'ghost', 'Mulai Materi Tambahan'); xb.onclick = () => { state.materi = 'tambahan'; A.mulai(); };
    xtra.append(xb);
    xtra.append(el('p', 'muted', 'Latihan pendek: 55 soal (TIU 21, TWK 17, TKP 17) dari Paket ' + state.paket + '. Semuanya bagian dari Simulasi paket itu, jadi bukan soal baru.'));
    const pb = el('button', 'ghost', 'Mulai Latihan Pendek'); pb.onclick = () => { state.materi = 'all'; A.mulai(); };
    xtra.append(pb); samping.append(xtra);
    const old = el('section', 'card');
    old.append(el('h2', null, 'Menu khusus: Materi lama'), el('p', 'muted', 'Analogi verbal, figural ketidaksamaan, dan soal data cukup sudah tidak ada di kisi-kisi 2026, tetapi tetap di sini untuk belajar. 35 soal, isinya sama untuk semua paket, lengkap dengan pembahasan dan cara cepat.'));
    const ob = el('button', 'ghost', 'Mulai Materi Lama'); ob.onclick = () => { state.materi = 'lama'; A.mulai(); };
    old.append(ob); samping.append(old);
    app.append(el('p', 'foot', 'Daftar materi mengikuti KepmenPANRB 674/2026 (Lampiran I huruf F). Soalnya buatan sendiri: figural memakai bentuk sederhana, jadi tetap latih juga dengan bank soal bimbel.'));
  }

  A.menu = menu;
})();
