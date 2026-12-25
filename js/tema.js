// Tema: 'sistem' (bawaan, mengikuti perangkat), 'terang', atau 'gelap'. Dimuat di <head> supaya tidak berkedip.
(function () {
  const LS = 'siapTesTema';
  const sistem = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let pilihan = 'sistem';
  try { pilihan = localStorage.getItem(LS) || 'sistem'; } catch (e) { /* abaikan */ }
  const pasang = () => document.documentElement.classList.toggle('gelap', pilihan === 'gelap' || (pilihan === 'sistem' && !!sistem && sistem.matches));
  if (sistem && sistem.addEventListener) sistem.addEventListener('change', pasang);
  pasang();
  window.TEMA = {
    pilihan: () => pilihan,
    pilih: (p) => { pilihan = p; try { localStorage.setItem(LS, p); } catch (e) { /* abaikan */ } pasang(); },
  };
})();
