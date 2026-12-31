// Tema: 'sistem' (bawaan, mengikuti perangkat), 'terang', atau 'gelap'. Dimuat di <head> supaya tidak berkedip.
// Pilihan terang atau gelap hanya berlaku di tab yang sedang dibuka. Setiap membuka web lagi, tema kembali mengikuti perangkat.
(function () {
  const LS = 'siapTesTema';
  const sistem = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let pilihan = 'sistem';
  try { localStorage.removeItem(LS); pilihan = sessionStorage.getItem(LS) || 'sistem'; } catch (e) { /* abaikan */ }
  const pasang = () => {
    const gelap = pilihan === 'gelap' || (pilihan === 'sistem' && !!sistem && sistem.matches);
    document.documentElement.classList.toggle('gelap', gelap);
    // Bilah peramban di HP dan Safari ikut warna latar (--bg di tokens.css).
    document.querySelector('meta[name=theme-color]').content = gelap ? '#0f1115' : '#f4f5f7';
  };
  if (sistem && sistem.addEventListener) sistem.addEventListener('change', pasang);
  pasang();
  window.TEMA = {
    pilihan: () => pilihan,
    pilih: (p) => { pilihan = p; try { sessionStorage.setItem(LS, p); } catch (e) { /* abaikan */ } pasang(); },
  };
})();
