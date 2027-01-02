// Menyimpan latihan yang sedang dikerjakan di peramban ini, supaya tidak hilang saat halaman dimuat ulang.
(function () {
  const A = window.APP;
  const { el, state, app } = A;
  const LS = 'siapTesSesi';
  // Sesi tersimpan milik latihan yang sedang dibuka. Latihan baru tidak menghapus sesi lama sebelum ada jawaban.
  let milik = false;

  function simpan() {
    if (state.saved || app.dataset.view !== 'quiz' || !state.ans.some(Boolean)) return;
    // Latihan lama yang ditinggal akan tertimpa: catat dulu soal yang salah.
    if (!milik) catatSalah(baca());
    milik = true;
    const isi = {
      t: Date.now(), ujian: state.ujian, paket: state.paket, materi: state.materi, i: state.i,
      // Urutan opsi diacak tiap latihan, jadi ikut disimpan.
      soal: state.qs.map((q) => [q.id, q.opts.map((o) => o.idx)]),
      pick: state.qs.map((q, i) => (state.ans[i] ? state.ans[i].pick : null)),
      pakai: state.qs.map((q, i) => Math.round(state.pakai[i] || 0)),
      ragu: state.qs.map((q, i) => i).filter((i) => state.ragu[i]),
    };
    try { localStorage.setItem(LS, JSON.stringify(isi)); } catch (e) { /* abaikan */ }
  }
  function catatSalah(s) { if (s) window.RIWAYAT.tambah({ t: Date.now(), parsial: true, ...A.hasilPerSoal(s) }); }
  function hapus() { if (milik) buang(); }
  function buang() { milik = false; try { localStorage.removeItem(LS); } catch (e) { /* abaikan */ } }
  function lepas() { milik = false; }

  // Mengembalikan sesi yang siap dilanjutkan, atau null kalau tidak ada atau isinya tidak cocok lagi dengan bank soal.
  function baca() {
    try {
      const s = JSON.parse(localStorage.getItem(LS));
      if (!s) return null;
      const bank = window.DRILL.semua();
      const qs = s.soal.map(([id, urut]) => {
        const q = bank.get(id), opts = urut.map((k) => q.opts.find((o) => o.idx === k));
        if (opts.length !== q.opts.length || opts.includes(undefined)) throw 0;
        return { ...q, opts };
      });
      const ans = qs.map((q, i) => (Number.isInteger(s.pick[i]) && s.pick[i] < q.opts.length ? { pick: s.pick[i] } : undefined));
      return { t: s.t, ujian: s.ujian === true, paket: s.paket, materi: s.materi, i: qs[s.i] ? s.i : 0, qs, ans, pakai: qs.map((q, i) => Number(s.pakai[i]) || 0), ragu: qs.map((q, i) => (s.ragu || []).includes(i)) };
    } catch (e) { return null; }
  }
  function lanjut(s) {
    const { ujian, paket, materi, i, qs, ans, pakai, ragu } = s;
    Object.assign(state, { ujian, paket, materi, i, qs, ans, pakai, ragu, saved: false });
    milik = true; A.kuis();
  }

  // Kartu di menu untuk melanjutkan latihan yang terputus.
  function kartu() {
    const s = baca();
    if (!s) return null;
    const { batas, jam } = window.WAKTU;
    const sisa = Math.max(0, batas(s.materi, s.qs) - s.pakai.reduce((a, b) => a + b, 0) / 1000);
    const nama = { sim: 'Simulasi Paket ' + s.paket, all: 'Latihan pendek Paket ' + s.paket, lama: 'Materi lama', tambahan: 'Materi tambahan', salah: 'Ulang soal salah', topik: 'Topik ' + A.judul(s.qs[0].bab) }[s.materi] || A.NAMA[s.materi] + ' Paket ' + s.paket;
    const c = el('section', 'card sesi'), w = el('div', 'actions');
    c.append(el('h2', null, 'Latihan belum selesai'), el('p', 'muted', nama + ' · Mode ' + (s.ujian ? 'ujian' : 'belajar') + '. Terjawab ' + s.ans.filter(Boolean).length + ' dari ' + s.qs.length + ', sisa waktu ' + jam(sisa) + '.'));
    const b = el('button', 'ghost half', 'Hapus'), l = el('button', 'primary half', 'Lanjutkan');
    b.onclick = () => A.tanya({
      judul: 'Hapus latihan ini?', isi: nama + ' tidak bisa dilanjutkan lagi. Soal yang salah tetap masuk daftar untuk diulang.',
      batal: 'Batal', ya: 'Hapus', bahaya: true, aksi: () => { catatSalah(s); buang(); A.menu(); },
    });
    l.onclick = () => lanjut(s);
    w.append(b, l); c.append(w);
    return c;
  }

  A.sesi = { simpan, hapus, lepas, kartu };
})();
