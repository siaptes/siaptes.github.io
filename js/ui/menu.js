// Layar menu: tab Latihan dan Nilai saya.
(function () {
  const A = window.APP;
  const { el, state, NAMA, SUBS } = A;
  const { app } = A;
  const { UJIAN, MAX_TOTAL, BUKAN_PAKET, terakhir, terbaik, butuhSoal, jepit } = window.NILAI;
  const INFO = {
    all: 'Urutan: TIU, TWK, lalu TKP. 13 dari 21 soal TIU adalah numerik.',
    tiu: 'Tes Intelegensi Umum. Fokus numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), plus penalaran induktif dan 6 soal figural (serial, analogi, matriks).',
    twk: 'Tes Wawasan Kebangsaan. Bela negara, integritas, empat konsensus kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), Bahasa Indonesia.',
    tkp: 'Tes Karakteristik Pribadi. Tiap opsi punya skor 1 sampai 5; pilih yang menuntaskan masalah.',
    sim: 'Jumlah soal dan waktunya seperti ujian asli. Semua soal berasal dari paket yang kamu pilih.',
    tambahan: 'Tipe soal tambahan di luar 10 paket. Isinya sama untuk semua paket.',
    lama: 'Materi yang dihapus dari kisi-kisi 2026 (analogi verbal, figural ketidaksamaan, dan data cukup), tetap ada untuk belajar. Isinya sama untuk semua paket, jadi pilihan paket diabaikan.',
  };

  // Paket 6 sampai 10 mengikuti pola tryout, jadi isinya sedikit berbeda dari paket lain.
  const INFO_TO = {
    6: 'Paket 6 mengikuti pola tryout terbaru. 6 dari 35 soal TIU (analogi verbal, data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
    7: 'Paket 7 lebih berat di data cukup, tabel angka, dan figural. 11 dari 35 soal TIU (analogi verbal, data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
    8: 'Paket 8 lebih berat di soal TWK bercerita, sosial budaya, adaptasi TIK, dan profesionalisme. 10 dari 35 soal TIU (analogi verbal, data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
    9: 'Paket 9 lebih berat di pasal UUD, bela negara, integritas, antiradikalisme, dan figural. 8 dari 35 soal TIU (analogi verbal, data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
    10: 'Paket 10 memakai cerita TKP yang panjang, sekitar dua kali paket lain, untuk melatih membaca cepat. 6 dari 35 soal TIU (data cukup, ketidaksamaan) tidak ada di kisi-kisi 2026, tetapi masih muncul di tryout.',
  };

  const kecil = (s) => s[0].toLowerCase() + s.slice(1);
  // Batas waktu paket dan anjuran detik per soal untuk materi yang dipilih.
  function infoWaktu(k) {
    const { rentang, batas, lama } = window.WAKTU;
    const saran = k === 'sim' ? SUBS.map((s) => NAMA[s] + ' ' + rentang(s)).join(', ') + ' detik' : rentang(k) + ' detik' + (k === 'tiu' ? ' tergantung tipe soal' : '');
    return 'Waktu ' + lama(batas(k, window.DRILL.build(state.paket, k))) + '. Anjuran per soal: ' + saran + '.';
  }

  // Ikon pilihan tema (buatan sendiri): layar, matahari, bulan.
  const svg = (isi) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + isi + '</svg>';
  const IKON = {
    sistem: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    terang: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    gelap: svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>'),
  };

  function menu() {
    A.timer.berhenti();
    app.dataset.view = 'home';
    document.title = state.tab === 'nilai' ? 'Nilai saya · Siap Tes' : 'Siap Tes';
    if (state.tab === 'latihan') A.arah.keluar(); else A.arah.masuk();
    if (['all', ...BUKAN_PAKET].includes(state.materi)) state.materi = 'sim';
    app.replaceChildren();
    const tm = el('div', 'tema'); tm.setAttribute('role', 'group'); tm.setAttribute('aria-label', 'Tema');
    [['sistem', 'Sistem'], ['terang', 'Terang'], ['gelap', 'Gelap']].forEach(([k, t]) => {
      const on = window.TEMA.pilihan() === k;
      const b = el('button', on ? 'on' : ''); b.setAttribute('aria-pressed', String(on)); b.title = 'Tema: ' + t;
      b.innerHTML = IKON[k]; b.append(el('span', 'sr', t));
      b.onclick = () => { window.TEMA.pilih(k); menu(); }; tm.append(b);
    });
    const h = el('header', 'hero');
    h.append(el('h1', null, 'Siap Tes'));
    const bilah = el('div', 'bilah'); bilah.append(h, tm);
    app.append(bilah);

    const runs = window.RIWAYAT.daftar().filter(window.NILAI.tuntas);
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

    const setelan = el('section', 'card setelan');
    utama.append(setelan);
    const box = el('div', 'langkah');
    box.append(el('h2', null, 'Pilih paket'));
    const row = el('div', 'chips paket');
    // Nilai tertinggi tiap paket untuk materi yang dipilih. Sebelum ada nilai, tombolnya cukup nomor saja.
    const top = Array.from({ length: window.DRILL.JUMLAH_PAKET }, (_, i) => terbaik(runs, i + 1, state.materi)), adaNilai = top.some(Boolean);
    for (let p = 1; p <= window.DRILL.JUMLAH_PAKET; p++) {
      const b = el('button', 'chip' + (state.paket === p ? ' on' : ''));
      const nama = el('span', 'chip-t'); nama.append(el('span', 'chip-awal', 'Paket '), String(p));
      const n = top[p - 1];
      b.setAttribute('aria-label', 'Paket ' + p + (!adaNilai ? '' : n ? ' ' + n.nilai + ' nilai tertinggi' : ' belum dikerjakan')); b.setAttribute('aria-pressed', String(state.paket === p));
      b.append(nama);
      if (adaNilai) b.append(' ', el('span', 'chip-s', n ? String(n.nilai) : '–'));
      b.onclick = () => { state.paket = p; menu(); };
      row.append(b);
    }
    box.append(row);
    if (adaNilai) {
      const n = top[state.paket - 1], materi = state.materi === 'sim' ? 'Simulasi' : NAMA[state.materi], semua = state.materi === 'sim';
      box.append(el('p', 'muted', 'Angka kecil = nilai ' + materi + ' tertinggi. Paket ' + state.paket + (n
        ? ': ' + n.nilai + ' dari ' + (semua ? MAX_TOTAL : UJIAN[state.materi].max) + ', ' + (n.lulus ? 'sudah lulus' : 'belum lulus') + ', dikerjakan ' + n.kali + ' kali.'
        : ' belum dikerjakan.')));
    }
    setelan.append(box);

    const m = el('div', 'langkah');
    m.append(el('h2', null, 'Pilih materi'));
    const mr = el('div', 'chips materi');
    [['sim', 'Simulasi', '110 soal'], ['tiu', 'TIU', '35 soal'], ['twk', 'TWK', '30 soal'], ['tkp', 'TKP', '45 soal']].forEach(([k, t, s]) => {
      const b = el('button', 'chip' + (state.materi === k ? ' on' : ''));
      b.append(el('span', 'chip-t', t), el('span', 'chip-s', s)); b.setAttribute('aria-pressed', String(state.materi === k));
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
      const kepala = el('div', 'skormat-kepala');
      if (v == null) kepala.append(el('strong', null, 'Belum ada skor ' + NAMA[k]));
      else kepala.append(el('b', null, String(v)), el('span', null, 'dari ' + UJIAN[k].max + ', skor ' + NAMA[k] + ' terakhir'));
      info.append(kepala, A.nilai.penggaris(k, v), el('p', 'muted', 'Untuk lulus ' + kecil(butuhSoal(k, pg)) + (t > pg ? ' Untuk target ' + kecil(butuhSoal(k, t)) : '')));
      m.append(info);
    }
    setelan.append(m);

    const md = el('div', 'langkah'), mb = el('div', 'chips mode');
    [[false, 'Belajar', 'Jawaban langsung muncul'], [true, 'Ujian', 'Jawaban muncul di akhir']].forEach(([u, t, s]) => {
      const b = el('button', 'chip' + (state.ujian === u ? ' on' : '')); b.setAttribute('aria-pressed', String(state.ujian === u));
      b.append(el('span', 'chip-t', t), el('span', 'chip-s', s));
      b.onclick = () => { A.pilihMode(u); menu(); }; mb.append(b);
    });
    md.append(el('h2', null, 'Pilih mode'), mb, el('p', 'muted', state.ujian
      ? 'Jawaban boleh diganti sampai selesai. Timer jalan terus, dan latihan selesai sendiri saat waktu habis.'
      : 'Jawaban terkunci setelah dipilih. Timer berhenti saat kamu membaca pembahasan.'));
    setelan.append(md);

    const go = el('button', 'primary mulai', 'Mulai Paket ' + state.paket);
    go.onclick = A.mulai;
    // Ringkasan pilihan hanya tampil di laptop, di samping tombol yang ringkas.
    const bilahMulai = el('div', 'bilah-mulai');
    bilahMulai.append(el('span', null, (k === 'sim' ? 'Simulasi' : NAMA[k]) + ', mode ' + (state.ujian ? 'ujian' : 'belajar')), go);
    utama.append(bilahMulai);
    const belum = window.RIWAYAT.belumBenar();
    const wrong = [...window.DRILL.semua().values()].filter((q) => belum.has(q.id));
    if (wrong.length) {
      const wc = el('section', 'card');
      wc.append(el('h2', null, 'Soal yang pernah salah'), el('p', 'muted', wrong.length + ' soal menunggu diulang. Soal keluar dari daftar setelah dijawab benar.'));
      const wb = el('button', 'ghost', 'Latih ' + wrong.length + ' soal'); wb.onclick = () => A.ulang(wrong);
      wc.append(wb); samping.append(wc);
    }
    const lain = el('section', 'card lain');
    lain.append(el('h2', null, 'Latihan lain'));
    [['tambahan', 'Materi tambahan', '20 soal: untung persen dari modal, lalu perbandingan X dan Y.'],
      ['all', 'Latihan pendek', '55 soal dari Paket ' + state.paket + ', bagian dari Simulasinya (bukan soal baru).'],
      ['lama', 'Materi lama', '35 soal yang tidak ada di kisi-kisi 2026. Sama untuk semua paket.'],
    ].forEach(([k, t, ket]) => {
      const x = el('button', 'baris');
      x.append(el('span', 'chip-t', t), el('span', 'chip-s', ket));
      x.onclick = () => { state.materi = k; A.mulai(); };
      lain.append(x);
    });
    samping.append(lain);
    app.append(el('p', 'foot', 'Daftar materi mengikuti KepmenPANRB 674/2026 (Lampiran I huruf F). Soalnya buatan sendiri: figural memakai bentuk sederhana, jadi tetap latih juga dengan bank soal bimbel.'));
  }

  A.menu = menu;
})();
