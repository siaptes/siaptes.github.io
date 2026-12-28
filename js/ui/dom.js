// Dasar antarmuka: ruang nama APP, keadaan bersama, dan pembuat elemen.
(function () {
  const app = document.querySelector('#app');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const LS_TARGET = 'siapTesTarget';
  let target = {};
  try { target = JSON.parse(localStorage.getItem(LS_TARGET) || '{}') || {}; } catch (e) { /* pakai bawaan */ }

  // ans[i] = { pick: indeks opsi atau -1 jika dilewati }; pakai[i] = milidetik mengerjakan soal i
  const state = { paket: 1, materi: 'sim', qs: [], i: 0, ans: [], pakai: [], saved: false, tab: 'latihan', semuaRiwayat: false };

  window.APP = {
    app, el, state, target,
    NAMA: { tiu: 'TIU', twk: 'TWK', tkp: 'TKP' },
    SUBS: ['twk', 'tiu', 'tkp'],
    LETTERS: 'ABCDE',
    simpanTarget: () => { try { localStorage.setItem(LS_TARGET, JSON.stringify(window.APP.target)); } catch (e) { /* abaikan */ } },
  };
})();
