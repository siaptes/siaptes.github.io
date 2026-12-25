// Ilustrasi pembahasan: blok data -> HTML sederhana (kotak, panah, batang, centang).
(function (root) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const box = (it) => '<span class="vbox ' + (it.c || '') + '">' + (it.s ? '<small>' + esc(it.s) + '</small>' : '') + '<b>' + esc(it.t) + '</b></span>';
  const arr = (l) => '<span class="varr"><i>' + esc(l || '') + '</i><b>→</b></span>';
  function chain(b) {
    let h = '<div class="vrow">';
    b.items.forEach((it, i) => { h += box(it); if (i < b.items.length - 1) h += arr(b.arr && b.arr[i]); });
    return h + '</div>';
  }
  function slots(b) { return '<div class="vrow">' + b.items.map(box).join('') + '</div>'; }
  function bars(b) {
    const mx = Math.max(...b.items.map((x) => x.v));
    return '<div class="vbars">' + b.items.map((x) => '<div class="vb"><span class="vl">' + esc(x.l) + '</span><span class="vt"><span class="vf ' + (x.c || '') + '" style="width:' + Math.max(4, (x.v / mx) * 100) + '%"></span></span><span class="vv">' + esc(x.t) + '</span></div>').join('') + '</div>';
  }
  function seg(b) {
    const tot = b.parts.reduce((a, p) => a + p.n, 0);
    return '<div class="vseg">' + b.parts.map((p) => '<span class="' + (p.c || '') + '" style="flex:' + p.n + '">' + esc(p.l) + '</span>').join('') + '</div><div class="vnote">' + tot + ' bagian semuanya</div>';
  }
  function check(b) { return '<div class="vchk">' + b.items.map((x) => '<div class="' + (x.ok ? 'y' : 'n') + '"><b>' + (x.ok ? '✓' : '✗') + '</b><span>' + esc(x.t) + '</span></div>').join('') + '</div>'; }
  const K = { chain, slots, bars, seg, check };
  function render(blocks) {
    return (blocks || []).map((b) => '<div class="vblk">' + (b.cap ? '<div class="vcap">' + esc(b.cap) + '</div>' : '') + K[b.k](b) + '</div>').join('');
  }
  root.VIZ = { render, esc, arr };
})(typeof window !== 'undefined' ? window : globalThis);
