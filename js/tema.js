// Tema: 'sistem' (bawaan, mengikuti perangkat), 'terang', atau 'gelap'. Dimuat di <head> supaya tidak berkedip.
// Pilihan terang atau gelap hanya berlaku di tab yang sedang dibuka. Setiap membuka web lagi, tema kembali mengikuti perangkat.
(function () {
  const LS = 'siapTesTema';
  const sistem = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let pilihan = 'sistem';
  try { localStorage.removeItem(LS); pilihan = sessionStorage.getItem(LS) || 'sistem'; } catch (e) { /* abaikan */ }
  const pasang = () => document.documentElement.classList.toggle('gelap', pilihan === 'gelap' || (pilihan === 'sistem' && !!sistem && sistem.matches));
  if (sistem && sistem.addEventListener) sistem.addEventListener('change', pasang);
  pasang();
  window.TEMA = {
    pilihan: () => pilihan,
    pilih: (p) => { pilihan = p; try { sessionStorage.setItem(LS, p); } catch (e) { /* abaikan */ } pasang(); },
  };
})();
