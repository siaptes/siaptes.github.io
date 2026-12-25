// Titik masuk: muat riwayat lalu tampilkan menu.
(function () {
  const A = window.APP;
  window.RIWAYAT.muat(() => { if (A.app.dataset.view === 'home') A.menu(); });
  A.menu();
})();
