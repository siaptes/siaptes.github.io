// Riwayat latihan: disimpan per orang lewat db artifact; di luar artifact memakai localStorage.
(function () {
  const LS = 'drillRuns', BATAS = 1000;
  let db = null, id = null, runs = [];
  async function muat(selesai) {
    try {
      if (!window.claude || !window.claude.use) throw 0;
      const d = await window.claude.use('db'); const user = await window.claude.use('user');
      if (!d || !user) throw 0;
      id = await user.id(); db = d;
      try {
        // Tanpa orderBy, db mengurutkan menurut id (terlama dulu), sehingga yang baru terpotong.
        const snap = await db.collection('data/users/' + id).orderBy('t', 'desc').limit(BATAS).get();
        runs = snap.docs.map((x) => x.data()).sort((x, y) => y.t - x.t);
        selesai();
      } catch (e) { /* abaikan */ }
    } catch (e) {
      // Di luar artifact (mis. hosting biasa): simpan di peramban ini saja.
      try { const isi = JSON.parse(localStorage.getItem(LS) || '[]'); runs = Array.isArray(isi) ? isi.filter((r) => r && typeof r === 'object') : []; selesai(); } catch (e2) { runs = []; }
    }
  }
  function tambah(rec) {
    if (!db) {
      try { runs = [rec, ...runs].slice(0, BATAS); localStorage.setItem(LS, JSON.stringify(runs)); } catch (e) { /* abaikan */ }
      return;
    }
    // Langsung masuk daftar, supaya menu sudah benar sebelum penyimpanan selesai.
    runs = [rec, ...runs];
    try { db.doc('data/users/' + id + '/r' + rec.t).set(rec).catch(() => {}); } catch (e) { /* abaikan */ }
  }
  // Soal yang terakhir kali dijawab salah atau dilewati.
  function belumBenar(sumber) {
    const set = new Set();
    [...(sumber || runs)].sort((a, b) => a.t - b.t).forEach((r) => {
      (r.benar || []).forEach((x) => set.delete(x));
      (r.salah || []).forEach((x) => set.add(x));
    });
    return set;
  }
  window.RIWAYAT = { muat, tambah, belumBenar, daftar: () => runs };
})();
