// Dasar antarmuka: ruang nama APP, keadaan bersama, dan pembuat elemen.
(function () {
  const app = document.querySelector('#app');
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const LS_TARGET = 'siapTesTarget';
  const LS_MODE = 'siapTesMode';
  let target = {}, ujian = false;
  try { ujian = localStorage.getItem(LS_MODE) === 'ujian'; } catch (e) { /* pakai bawaan */ }
  try { target = JSON.parse(localStorage.getItem(LS_TARGET) || '{}') || {}; } catch (e) { /* pakai bawaan */ }

  // ans[i] = { pick: indeks opsi atau -1 jika dilewati }; pakai[i] = milidetik mengerjakan soal i
  // ragu[i] = true kalau soal i ditandai ragu-ragu (hanya Mode ujian)
  // ujian: Mode ujian (jawaban bisa diganti, pembahasan setelah selesai); selain itu Mode belajar.
  const state = { ujian, paket: 1, materi: 'sim', qs: [], i: 0, ans: [], pakai: [], ragu: [], saved: false, tab: 'latihan', semuaRiwayat: false };

  window.APP = {
    app, el, state, target,
    NAMA: { tiu: 'TIU', twk: 'TWK', tkp: 'TKP' },
    SUBS: ['twk', 'tiu', 'tkp'],
    LETTERS: 'ABCDE',
    SOAL_TOPIK: 10,
    // Nama bab untuk dibaca: 'NUMERIK - DERET ANGKA' menjadi 'Numerik: deret angka'.
    judul: (bab) => (bab[0] + bab.slice(1).toLowerCase()).replace(' - ', ': ').replace(/\btik\b/, 'TIK').replace('indonesia', 'Indonesia'),
    // Sedang mengerjakan dalam Mode ujian. Setelah selesai, layar soal kembali menampilkan pembahasan.
    sedangUjian: () => state.ujian && !state.saved,
    pilihMode: (u) => { state.ujian = u; try { localStorage.setItem(LS_MODE, u ? 'ujian' : 'belajar'); } catch (e) { /* abaikan */ } },
    simpanTarget: () => { try { localStorage.setItem(LS_TARGET, JSON.stringify(window.APP.target)); } catch (e) { /* abaikan */ } },
  };
})();
