// Generator soal TIU numerik. Kunci dihitung dari rumus, bukan ditulis tangan.
(function (root) {
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  function shuffle(r, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  // opts[0] selalu kunci; app.js mengacak urutan saat ditampilkan.
  function numOpts(r, ans, step, prefix, suffix) {
    prefix = prefix || ''; suffix = suffix || '';
    const set = new Set([ans]);
    const cand = [ans + step, ans - step, ans + 2 * step, ans - 2 * step, ans + 3 * step, ans - 3 * step, ans + step * 5];
    for (const c of shuffle(r, cand)) { if (set.size >= 5) break; if (c > 0 || ans <= 0) set.add(c); }
    let k = 7; while (set.size < 5) set.add(ans + step * k++);
    const rest = [...set].filter((x) => x !== ans);
    return [ans, ...rest].map((x) => prefix + fmt(x) + suffix);
  }

  const bx = (t, c, s) => ({ t: String(t), c, s });
  const CTX_KALI = [
    ['Sebuah perusahaan ekspedisi menentukan kombinasi jumlah perjalanan dan muatan tiap perjalanan (kg).', 'total muatan'],
    ['Sebuah pabrik mengatur jumlah mesin dan produksi per mesin (unit).', 'total produksi'],
    ['Sebuah dinas menyalurkan paket bantuan dengan jumlah wilayah dan jumlah paket tiap wilayah.', 'total paket'],
    ['Sebuah percetakan mengatur jumlah rim dan lembar tiap rim.', 'total lembar'],
  ];
  const CTX_BAGI = [
    ['Sebuah gudang akan menyusun kaleng ke dalam beberapa rak.', 'jumlah kaleng per rak'],
    ['Sebuah toko mengemas kelereng ke dalam beberapa kantong.', 'jumlah kelereng per kantong'],
    ['Sebuah panitia membagikan buku ke beberapa kelas.', 'jumlah buku per kelas'],
    ['Sebuah koperasi membagi hasil panen ke beberapa karung.', 'berat per karung'],
  ];

  function gKali(r, i) {
    const ctx = CTX_KALI[i % CTX_KALI.length];
    for (let tries = 0; tries < 500; tries++) {
      const a = ri(r, 16, 48), b = ri(r, 15, 40) * 10, P = a * b;
      const c = ri(r, 16, 56);
      if (c === a || P % c !== 0) continue;
      const d = P / c;
      if (d < 100 || d > 600 || d === b || d % 10 !== 0) continue;
      const show = (x, y, z, w) => `${x} × ${y} sama dengan ${z} × ${w}`;
      const opts = [{ t: show(a, b, c, d), s: `${a} × ${b} = ${P} dan ${c} × ${d} = ${c * d} (sama)` }];
      let guard = 0;
      while (opts.length < 5 && guard++ < 200) {
        const a2 = ri(r, 16, 48), b2 = ri(r, 15, 40) * 10, c2 = ri(r, 16, 56);
        let d2 = Math.round((a2 * b2) / c2 / 10) * 10 + pick(r, [-20, -10, 10, 20]);
        if (d2 < 100 || a2 * b2 === c2 * d2) continue;
        opts.push({ t: show(a2, b2, c2, d2), s: `${a2} × ${b2} = ${a2 * b2} dan ${c2} × ${d2} = ${c2 * d2} (tidak sama)` });
      }
      if (opts.length < 5) continue;
      return {
        bab: 'NUMERIK - PERBANDINGAN KUANTITATIF',
        q: `${ctx[0]} Kombinasi yang menghasilkan ${ctx[1]} yang sama adalah ....`,
        st: ['Buang nol di belakang angka tiga digit (mis. 350 jadi 35) supaya hitungannya kecil.', 'Kalikan kedua sisi pada tiap opsi dengan angka yang sudah kecil itu.', 'Pilih opsi yang hasil kedua sisinya sama.', 'Kalau ragu, kalikan lengkap sekali saja untuk opsi yang terpilih.'],
        v: [{ k: 'chain', cap: 'Kunci: kedua sisi menghasilkan angka yang sama', items: [bx(a + ' × ' + b), bx(P, 'key'), bx(c + ' × ' + d)], arr: ['hasilnya', 'hasilnya'] }, { k: 'chain', cap: 'Cara cepat: buang nol di belakang, hitung angka yang lebih kecil', items: [bx(a + ' × ' + b / 10, '', 'dari ' + a + ' × ' + b), bx(P / 10, 'key', 'lalu tambah satu nol'), bx(c + ' × ' + d / 10, '', 'dari ' + c + ' × ' + d)], arr: ['=', '='] }],
        o: opts.map((x) => x.t), k: 0,
        e: 'Hitung hasil kali tiap pasangan, lalu cari yang sama persis. Jangan menebak dari angka yang terlihat mirip.\n' + opts.map((x, n) => 'Opsi ' + (n === 0 ? '(kunci)' : n) + ': ' + x.s).join('\n'),
      };
    }
  }

  function gBagi(r, i) {
    const ctx = CTX_BAGI[i % CTX_BAGI.length];
    for (let tries = 0; tries < 500; tries++) {
      const q = ri(r, 20, 60), a = ri(r, 18, 45), b = ri(r, 18, 45);
      if (a === b) continue;
      const opts = [{ t: `${q * a} ÷ ${a} sama dengan ${q * b} ÷ ${b}`, s: `${q * a} ÷ ${a} = ${q} dan ${q * b} ÷ ${b} = ${q} (sama)` }];
      let guard = 0;
      while (opts.length < 5 && guard++ < 200) {
        const q1 = ri(r, 20, 60), q2 = q1 + pick(r, [-9, -5, -4, 4, 5, 9]);
        const a2 = ri(r, 18, 45), b2 = ri(r, 18, 45);
        if (a2 === b2 || q2 < 15) continue;
        opts.push({ t: `${q1 * a2} ÷ ${a2} sama dengan ${q2 * b2} ÷ ${b2}`, s: `${q1 * a2} ÷ ${a2} = ${q1} dan ${q2 * b2} ÷ ${b2} = ${q2} (tidak sama)` });
      }
      if (opts.length < 5) continue;
      return {
        bab: 'NUMERIK - PERBANDINGAN KUANTITATIF',
        q: `${ctx[0]} Kombinasi yang menghasilkan ${ctx[1]} yang sama adalah ....`,
        st: ['Bagi sisi kiri tiap opsi, catat hasilnya.', 'Bagi sisi kanan dan bandingkan dengan hasil kiri.', 'Pilih opsi yang hasil kiri dan kanannya sama.', 'Berhenti begitu ada satu opsi yang cocok, lalu cek sekali lagi.'],
        v: [{ k: 'chain', cap: 'Kunci: kedua pembagian menghasilkan angka yang sama', items: [bx(q * a + ' ÷ ' + a), bx(q, 'key'), bx(q * b + ' ÷ ' + b)], arr: ['hasilnya', 'hasilnya'] }],
        o: opts.map((x) => x.t), k: 0,
        e: 'Bagi dulu masing-masing pasangan, bandingkan hasil baginya.\n' + opts.map((x, n) => 'Opsi ' + (n === 0 ? '(kunci)' : n) + ': ' + x.s).join('\n'),
      };
    }
  }

  // Dua persen berbeda dengan hasil berselisih paling banyak 8%, atau sama persis bila diminta.
  function dekat(s, sama) {
    const PS = [12, 15, 24, 35, 45, 55, 65, 85];
    for (;;) {
      const a = pick(s, PS), b = pick(s, PS), x = ri(s, 6, 48) * 20, y = ri(s, 6, 48) * 20;
      const d = Math.abs(a * x - b * y);
      if (a !== b && (sama ? d === 0 : d > 0 && d <= 0.08 * Math.max(a * x, b * y))) return [a, b, x, y];
    }
  }

  function gLebih(r) {
    for (let tries = 0; tries < 500; tries++) {
      const pa = pick(r, [10, 15, 20, 25, 30, 40, 45, 60, 75]), pb = pick(r, [10, 15, 20, 25, 30, 40, 45, 60, 75]);
      const A = ri(r, 12, 60) * 20, B = ri(r, 12, 60) * 20;
      if ((pa * A) % 100 || (pb * B) % 100) continue;
      if (r() < 0.3 && (pa * A) !== (pb * B)) continue;
      const acak = mulberry32(pa * 977 + pb * 53 + A * 31 + B);
      // Angka yang dipakai dibuat berdekatan agar harus dihitung. Acaknya terpisah, supaya soal lain tidak berubah.
      const [a, b, x, y] = dekat(mulberry32(pa * 131 + pb * 7 + A * 4099 + B), acak() < 0.25);
      const P = (a * x) / 100, Q = (b * y) / 100;
      const key = P > Q ? 0 : P < Q ? 1 : 2;
      return {
        bab: 'NUMERIK - PERBANDINGAN KUANTITATIF',
        q: `Bandingkan dua kuantitas berikut.\nP = ${a}% dari ${x}\nQ = ${b}% dari ${y}\nHubungan yang benar antara P dan Q adalah ....`,
        st: ['Tulis P dan Q dengan angkanya.', 'Kalikan angka persen dengan angkanya untuk P, lalu untuk Q (tanpa dibagi 100).', 'Bandingkan dua hasil kali itu.', 'Pilih P > Q, P < Q, atau P = Q. Kedua nilai bisa dihitung pasti, jadi "tidak dapat ditentukan" salah.'],
        v: [{ k: 'bars', cap: 'Bandingkan panjang batangnya', items: [{ l: 'P', v: P, t: a + '% × ' + x + ' = ' + P, c: P >= Q ? 'key' : '' }, { l: 'Q', v: Q, t: b + '% × ' + y + ' = ' + Q, c: Q >= P ? 'key' : '' }] }],
        o: ['P > Q', 'P < Q', 'P = Q', 'Hubungan P dan Q tidak dapat ditentukan', 'Q = 2P'], k: key, fixed: true,
        e: `P = ${a}% × ${x} = ${P}. Q = ${b}% × ${y} = ${Q}. Jadi ${P > Q ? 'P > Q' : P < Q ? 'P < Q' : 'P = Q'}. Karena kedua nilai bisa dihitung pasti, "tidak dapat ditentukan" tidak pernah benar di sini.`,
      };
    }
  }

  const SUF = [
    'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
    'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
    'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
    'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA juga cukup untuk menjawab pertanyaan.',
    'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
  ];
  function gCukup(r, type) {
    const x = ri(r, 4, 15), y = ri(r, 2, 12), S = x + y, D = x - y;
    let given, s1, s2, key, e;
    if (type === 0) {
      given = `x + y = ${S}`; s1 = `x − y = ${D}`; s2 = `${2}x + ${2}y = ${2 * S}`; key = 0;
      e = `Pernyataan (1): x + y = ${S} dan x − y = ${D}, dijumlahkan 2x = ${S + D}, jadi x = ${x} (cukup). Pernyataan (2): 2x + 2y = ${2 * S} hanya mengulang x + y = ${S}, jadi x tidak bisa dipastikan.`;
    } else if (type === 1) {
      given = `x + y = ${S}`; s1 = `3x + 3y = ${3 * S}`; s2 = `x − y = ${D}`; key = 1;
      e = `Pernyataan (1) hanya mengulang x + y = ${S} (dikali 3), jadi tidak cukup. Pernyataan (2): x − y = ${D} bersama x + y = ${S} memberi x = ${x} (cukup).`;
    } else if (type === 2) {
      given = `x dan y adalah bilangan real`; s1 = `x + y = ${S}`; s2 = `x − y = ${D}`; key = 2;
      e = `Satu persamaan dengan dua variabel tidak cukup untuk menentukan x. Digabung: 2x = ${S + D}, jadi x = ${x} (cukup bersama-sama).`;
    } else if (type === 3) {
      const M = 2 * x - y;
      given = `x + y = ${S}`; s1 = `y = ${y}`; s2 = `2x − y = ${M}`; key = 3;
      e = `Pernyataan (1): y = ${y}, maka x = ${S} − ${y} = ${x} (cukup). Pernyataan (2): 2x − y = ${M} dijumlah x + y = ${S} memberi 3x = ${S + M}, x = ${x} (cukup). Jadi salah satu pernyataan SAJA sudah cukup.`;
    } else {
      given = `x + y = ${S}`; s1 = `2x + 2y = ${2 * S}`; s2 = `5x + 5y = ${5 * S}`; key = 4;
      e = `Kedua pernyataan hanya kelipatan dari x + y = ${S}. Tidak ada informasi baru, jadi x tetap tidak bisa ditentukan, bahkan jika digabung.`;
    }
    const CH = [
      [[true, 'x + y dan x − y: x ketemu'], [false, 'hanya mengulang x + y']],
      [[false, 'hanya mengulang x + y'], [true, 'x + y dan x − y: x ketemu']],
      [[false, 'satu persamaan, dua variabel'], [false, 'satu persamaan, dua variabel'], [true, 'digabung: dua persamaan berbeda']],
      [[true, 'y diketahui, x ketemu'], [true, 'digabung dengan x + y, x ketemu']],
      [[false, 'kelipatan x + y, tanpa info baru'], [false, 'kelipatan x + y, tanpa info baru'], [false, 'digabung pun tetap sama']],
    ][type];
    const names = ['Pernyataan (1) sendiri', 'Pernyataan (2) sendiri', 'Gabungan (1) + (2)'];
    return {
      v: [{ k: 'check', cap: 'Cek satu per satu', items: CH.map((x, i) => ({ ok: x[0], t: names[i] + ': ' + x[1] })) }],
      bab: 'NUMERIK - PERBANDINGAN KUANTITATIF (DATA CUKUP)',
      q: `Diketahui ${given}.\nBerapakah nilai x?\n(1) ${s1}\n(2) ${s2}\nPilihlah informasi yang cukup untuk menjawab pertanyaan.`,
      o: SUF, k: key, fixed: true,
      e: 'Cek pernyataan (1) sendiri, lalu (2) sendiri. Hanya jika keduanya belum cukup, coba gabungkan.\n' + e,
    };
  }

  function gDeret(r, type) {
    let seq = [], ans, e, vz;
    if (type === 0) {
      const a = ri(r, 2, 9), d = ri(r, 1, 4), s = ri(r, 1, 3);
      let t = a, df = d; seq.push(t);
      for (let n = 0; n < 6; n++) { t += df; df += s; seq.push(t); }
      ans = seq.pop();
      const df2 = seq.slice(1).map((v, n) => v - seq[n]); const nx = df2[df2.length - 1] + s;
      vz = [{ k: 'chain', cap: 'Deretnya dan selisih tiap langkah', items: [...seq.map((x) => bx(x)), bx(ans, 'key')], arr: [...df2.map((x) => '+' + x), '+' + nx] }, { k: 'chain', cap: 'Selisihnya sendiri naik teratur', items: [...df2.map((x) => bx(x)), bx(nx, 'key')], arr: df2.map(() => '+' + s) }];
      e = `Selisih antar suku: ${seq.slice(1).map((v, n) => v - seq[n]).join(', ')}, lalu naik ${s} tiap langkah. Suku berikutnya = ${seq[seq.length - 1]} + ${seq[seq.length - 1] - seq[seq.length - 2] + s} = ${ans}.`;
    } else if (type === 1) {
      const a = ri(r, 2, 5), k = ri(r, 2, 3), c = ri(r, 1, 4); let t = a; seq.push(t);
      for (let n = 0; n < 5; n++) { t = t * k + c; seq.push(t); }
      ans = seq.pop();
      vz = [{ k: 'chain', cap: 'Tiap langkah: × ' + k + ' lalu + ' + c, items: [...seq.map((x) => bx(x)), bx(fmt(ans), 'key')], arr: seq.map(() => '× ' + k + ' + ' + c) }];
      e = `Polanya: suku berikutnya = suku sebelumnya × ${k} + ${c}. Maka setelah ${seq[seq.length - 1]} adalah ${seq[seq.length - 1]} × ${k} + ${c} = ${fmt(ans)}.`;
    } else if (type === 2) {
      const a = ri(r, 3, 12), p = ri(r, 2, 5), b = ri(r, 30, 50), q = ri(r, 2, 4);
      for (let n = 0; n < 7; n++) seq.push(n % 2 === 0 ? a + p * (n / 2) : b - q * ((n - 1) / 2));
      ans = seq.pop();
      const od = seq.filter((_, n) => n % 2 === 0), ev = seq.filter((_, n) => n % 2 === 1);
      vz = [{ k: 'chain', cap: 'Deret ganjil (suku 1, 3, 5, 7): naik ' + p, items: [...od.map((x) => bx(x)), bx(ans, 'key')], arr: [...od.map(() => '+' + p)] }, { k: 'chain', cap: 'Deret genap (suku 2, 4, 6): turun ' + q, items: ev.map((x) => bx(x)), arr: ev.slice(1).map(() => '−' + q) }];
      e = `Ini dua deret yang selang-seling. Suku ke-1, 3, 5 naik ${p} (${seq.filter((_, n) => n % 2 === 0).join(', ')}), suku ke-2, 4, 6 turun ${q}. Suku ke-7 mengikuti deret ganjil, yaitu ${ans}.`;
    } else if (type === 3) {
      const a = ri(r, 1, 4), b = ri(r, 2, 6); seq = [a, b];
      for (let n = 0; n < 5; n++) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
      ans = seq.pop();
      vz = [{ k: 'chain', cap: 'Tiap suku = jumlah dua suku sebelum itu', items: [...seq.map((x) => bx(x)), bx(ans, 'key')], arr: ['', ...seq.slice(1).map((x, n) => '+' + seq[n])] }];
      e = `Tiap suku adalah jumlah dua suku sebelumnya. ${seq[seq.length - 2]} + ${seq[seq.length - 1]} = ${ans}.`;
    } else {
      const c = ri(r, 1, 9), s = ri(r, 2, 4);
      for (let n = s; n < s + 6; n++) seq.push(n * n + c);
      ans = (s + 6) * (s + 6) + c;
      vz = [{ k: 'chain', cap: 'Tiap suku = n² + ' + c, items: [...seq.map((x, n) => bx(x, '', (s + n) + '² + ' + c)), bx(ans, 'key', (s + 6) + '² + ' + c)], arr: seq.map(() => '') }];
      e = `Suku-sukunya berbentuk n² + ${c}, mulai dari n = ${s}. Suku berikutnya: ${s + 6}² + ${c} = ${ans}.`;
    }
    return {
      bab: 'NUMERIK - DERET ANGKA',
      v: vz,
      q: `Tentukan angka berikutnya dari deret berikut.\n${seq.join(', ')}, ...`,
      o: numOpts(r, ans, ri(r, 1, 3), '', ''), k: 0,
      e: 'Cari pola: selisih, kelipatan, atau dua deret yang bergantian.\n' + e,
    };
  }

  const KERJA = [[12, 6], [10, 15], [20, 30], [12, 24], [15, 30], [18, 9], [40, 60], [30, 20], [24, 8], [45, 90]];
  function gCerita(r, type) {
    if (type === 0) {
      const [x, y] = pick(r, KERJA), ans = (x * y) / (x + y);
      return {
        bab: 'NUMERIK - SOAL CERITA',
        v: [{ k: 'bars', cap: 'Pekerjaan per hari (makin panjang = makin cepat)', items: [{ l: 'Pak Budi', v: 1 / x, t: '1/' + x + ' per hari' }, { l: 'Pak Candra', v: 1 / y, t: '1/' + y + ' per hari' }, { l: 'Berdua', v: 1 / x + 1 / y, t: (x + y) + '/' + (x * y) + ' per hari', c: 'key' }] }, { k: 'chain', cap: 'Waktu = dibalik', items: [bx((x + y) + '/' + (x * y) + ' per hari'), bx(ans + ' hari', 'key')], arr: ['dibalik'] }],
        q: `Pak Budi dapat mengecat sebuah gedung dalam ${x} hari, sedangkan Pak Candra dapat menyelesaikannya dalam ${y} hari. Jika keduanya bekerja bersama, berapa hari pekerjaan itu selesai?`,
        o: numOpts(r, ans, ri(r, 1, 3), '', ' hari'), k: 0,
        e: `Laju kerja per hari: 1/${x} + 1/${y} = ${x + y}/${x * y}. Waktu bersama = ${x * y}/${x + y} = ${ans} hari.`,
      };
    }
    if (type === 1) {
      const v1 = ri(r, 4, 9) * 10, v2 = ri(r, 3, 8) * 10, t = ri(r, 2, 5), D = (v1 + v2) * t;
      return {
        bab: 'NUMERIK - SOAL CERITA',
        v: [{ k: 'chain', cap: 'Dua bus saling mendekat', items: [bx('Kota A', '', v1 + ' km/jam'), bx(D + ' km', 'q', 'jarak'), bx('Kota B', '', v2 + ' km/jam')], arr: ['→', '←'] }, { k: 'chain', cap: 'Hitung', items: [bx(v1 + ' + ' + v2 + ' = ' + (v1 + v2), '', 'mendekat per jam'), bx(D + ' ÷ ' + (v1 + v2) + ' = ' + t + ' jam', 'key')], arr: ['jarak dibagi'] }],
        q: `Dua bus berangkat bersamaan dari dua kota yang berjarak ${D} km, saling menuju satu sama lain. Kecepatan bus pertama ${v1} km/jam dan bus kedua ${v2} km/jam. Setelah berapa jam keduanya bertemu?`,
        o: numOpts(r, t, 1, '', ' jam'), k: 0,
        e: `Kecepatan mendekat = ${v1} + ${v2} = ${v1 + v2} km/jam. Waktu = ${D} ÷ ${v1 + v2} = ${t} jam.`,
      };
    }
    if (type === 2) {
      for (let g = 0; g < 200; g++) {
        const H = pick(r, [200000, 250000, 400000, 500000, 600000, 800000]), d1 = pick(r, [10, 20, 25, 30, 40, 50]), d2 = pick(r, [10, 20, 25, 30, 40, 50]);
        const a1 = (H * (100 - d1)) / 100, a2 = (a1 * (100 - d2)) / 100;
        if (!Number.isInteger(a1) || !Number.isInteger(a2) || d1 === d2) continue;
        return {
          bab: 'NUMERIK - SOAL CERITA',
          v: [...pctBlocks(d1, H), { k: 'chain', cap: 'Diskon pertama: harga dikurangi potongannya', items: [bx('Rp' + fmt(H)), bx('Rp' + fmt(a1), 'key')], arr: ['− Rp' + fmt(H - a1)] }, ...pctBlocks(d2, a1), { k: 'chain', cap: 'Diskon kedua dihitung dari harga baru, bukan harga awal', items: [bx('Rp' + fmt(a1)), bx('Rp' + fmt(a2), 'key')], arr: ['− Rp' + fmt(a1 - a2)] }, { k: 'bars', cap: 'Harga turun bertahap', items: [{ l: 'Awal', v: H, t: 'Rp' + fmt(H) }, { l: '-' + d1 + '%', v: a1, t: 'Rp' + fmt(a1) }, { l: '-' + d2 + '% lagi', v: a2, t: 'Rp' + fmt(a2), c: 'key' }] }],
          q: `Sebuah jaket berharga Rp${fmt(H)}. Toko memberi diskon ${d1}%, lalu diskon tambahan ${d2}% dari harga setelah diskon pertama. Harga yang dibayar adalah ....`,
          o: numOpts(r, a2, H / 20, 'Rp', ''), k: 0,
          e: `Setelah diskon ${d1}%: Rp${fmt(a1)}. Diskon ${d2}% dari harga itu: Rp${fmt(a2)}. Diskon bertingkat tidak sama dengan ${d1 + d2}% langsung.`,
        };
      }
    }
    if (type === 3) {
      const m = ri(r, 2, 4), n = m + ri(r, 1, 3), T = (m + n) * ri(r, 6, 20) * 10000;
      const A = (T * m) / (m + n), B = (T * n) / (m + n);
      return {
        bab: 'NUMERIK - SOAL CERITA',
        v: [{ k: 'seg', cap: 'Uang dibagi menurut perbandingan', parts: [{ l: 'Rina ' + m, n: m }, { l: 'Sari ' + n, n: n, c: 'key' }] }, { k: 'chain', cap: 'Hitung', items: [bx('Rp' + fmt(T / (m + n)), '', '1 bagian'), bx((n - m) + ' bagian = Rp' + fmt(B - A), 'key', 'selisih')], arr: ['× selisih bagian'] }],
        q: `Uang Rina dan Sari berbanding ${m} : ${n}. Jika jumlah uang mereka Rp${fmt(T)}, selisih uang mereka adalah ....`,
        o: numOpts(r, B - A, 20000, 'Rp', ''), k: 0,
        e: `Total bagian = ${m + n}. Satu bagian = Rp${fmt(T / (m + n))}. Selisih = (${n} − ${m}) bagian = Rp${fmt(B - A)}.`,
      };
    }
    const n = ri(r, 4, 9), a = ri(r, 70, 85);
    for (let g = 0; g < 200; g++) {
      const k = ri(r, -3, 3), s = a + (n + 1) * k;
      if (k === 0 || s < 50 || s > 100) continue;
      return {
        bab: 'NUMERIK - SOAL CERITA',
        v: [{ k: 'chain', cap: 'Pakai total, bukan rata-rata', items: [bx(n * a, '', 'total lama'), bx((n + 1) * (a + k), '', 'total baru'), bx(s, 'key', 'nilai siswa baru')], arr: ['setelah bergabung', 'selisih']}],
        q: `Nilai rata-rata ${n} siswa adalah ${a}. Setelah satu siswa baru bergabung, rata-ratanya menjadi ${a + k}. Berapa nilai siswa yang baru bergabung?`,
        o: numOpts(r, s, 4, '', ''), k: 0,
        e: `Jumlah awal = ${n} × ${a} = ${n * a}. Jumlah baru = ${n + 1} × ${a + k} = ${(n + 1) * (a + k)}. Nilai siswa baru = ${(n + 1) * (a + k)} − ${n * a} = ${s}.`,
      };
    }
  }

  // Penjabaran cara hitung persen dan pecahan, selalu lewat langkah mudah.
  function pctBlocks(p, A) {
    const P = (p * A) / 100;
    if (p === 10) return [{ k: 'chain', cap: `Cara hitung ${p}% × ${fmt(A)}: 10% artinya bagi 10`, items: [bx(fmt(A)), bx(fmt(P), 'key')], arr: ['÷ 10'] }];
    if (p === 25) return [{ k: 'chain', cap: `Cara hitung ${p}% × ${fmt(A)}: 25% artinya bagi 4`, items: [bx(fmt(A)), bx(fmt(P), 'key')], arr: ['÷ 4'] }];
    if (p === 75) return [{ k: 'chain', cap: `Cara hitung ${p}% × ${fmt(A)}: 75% = 3 × 25%, 25% artinya bagi 4`, items: [bx(fmt(A)), bx(fmt(A / 4), '', '25%'), bx(fmt(P), 'key')], arr: ['÷ 4', '× 3'] }];
    if (p === 15) return [{ k: 'chain', cap: `Cara hitung ${p}% × ${fmt(A)}: 15% = 10% + 5%, dan 5% = setengah dari 10%`, items: [bx(fmt(A)), bx(fmt(A / 10), '', '10%'), bx(fmt(A / 20), '', '5%'), bx(fmt(P), 'key', '10% + 5%')], arr: ['÷ 10', '÷ 2', '+ 10%'] }];
    return [{ k: 'chain', cap: `Cara hitung ${p}% × ${fmt(A)}: cari 10% dulu (bagi 10), lalu kali ${p / 10}`, items: [bx(fmt(A)), bx(fmt(A / 10), '', '10%'), bx(fmt(P), 'key', p + '%')], arr: ['÷ 10', '× ' + p / 10] }];
  }
  function fracBlock(fn, fd, B) {
    const u = B / fd;
    return { k: 'chain', cap: `Cara hitung ${fn}/${fd} × ${B}: bagi ${fd} dulu (penyebut), lalu kali ${fn} (pembilang)`, items: [bx(B), bx(u, '', '1/' + fd), bx(u * fn, 'key', fn + '/' + fd)], arr: ['÷ ' + fd, '× ' + fn] };
  }

  function gHitung(r) {
    for (let g = 0; g < 300; g++) {
      const p = pick(r, [10, 15, 20, 25, 30, 40, 60, 75]), A = ri(r, 8, 40) * 20;
      const fn = ri(r, 1, 4), fd = pick(r, [3, 4, 5, 6, 8]), B = fd * ri(r, 10, 60);
      if (fn >= fd || (p * A) % 100) continue;
      const P = (p * A) / 100, F = (fn * B) / fd, plus = r() < 0.5;
      const ans = plus ? P + F : P - F;
      if (ans <= 0 || !Number.isInteger(ans)) continue;
      return {
        bab: 'NUMERIK - BERHITUNG',
        v: [...pctBlocks(p, A), fracBlock(fn, fd, B), { k: 'chain', cap: 'Hitung tiap bagian lalu gabungkan', items: [bx(P, '', p + '% × ' + A), bx(F, '', fn + '/' + fd + ' × ' + B), bx(ans, 'key')], arr: [plus ? '+' : '−', '=']}],
        q: `${p}% dari ${A} ${plus ? 'ditambah' : 'dikurangi'} ${fn}/${fd} dari ${B} adalah ....`,
        o: numOpts(r, ans, ri(r, 5, 12), '', ''), k: 0,
        e: `${p}% × ${A} = ${P}. ${fn}/${fd} × ${B} = ${F}. ${P} ${plus ? '+' : '−'} ${F} = ${ans}.`,
      };
    }
  }

  const TIP = {
    kali: 'Angka tiga digit di tiap opsi berakhir 0, jadi buang nol itu dulu supaya hitungannya kecil. Contoh: 24 × 350 dan 35 × 240 jadi 24 × 35 dan 35 × 24, hasilnya sama (840), lalu tambahkan lagi satu nol. Pilih opsi yang kedua sisinya sama.',
    bagi: 'Hitung hasil bagi sisi kiri, lalu sisi kanan, dan cari opsi yang hasilnya sama. Contoh: 180 ÷ 6 = 30 dan 210 ÷ 7 = 30, jadi sama. Begitu satu sisi sudah ketemu hasilnya, cukup cek apakah sisi lain menghasilkan angka itu.',
    lebih: 'Tidak perlu menghitung nilai P dan Q yang sebenarnya. Kalikan angka persen dengan angkanya (tanpa dibagi 100) untuk P dan untuk Q, lalu bandingkan hasil keduanya. Contoh: P = 20% dari 300 dan Q = 30% dari 150. Hitung 20 × 300 = 6.000 dan 30 × 150 = 4.500, jadi P > Q.',
    cukup: [
      'Tanya dua hal: apakah pernyataan itu memberi informasi BARU, atau hanya kelipatan dari yang sudah diketahui? Dua variabel butuh dua persamaan yang berbeda. Tidak perlu menghitung sampai ketemu angka.',
      'Tanya dua hal: apakah pernyataan itu memberi informasi BARU, atau hanya kelipatan dari yang sudah diketahui? Pernyataan yang cuma dikali angka tidak menambah apa pun.',
      'Satu persamaan dengan dua variabel tidak cukup. Dua persamaan yang berbeda (misalnya x + y dan x − y) baru cukup kalau digabung.',
      'Cek (1) sendiri sampai x ketemu, lalu cek (2) sendiri. Kalau keduanya bisa menghasilkan x, jawabannya "salah satu SAJA cukup", bukan "bersama-sama".',
      'Kalau kedua pernyataan hanya kelipatan dari persamaan yang sudah ada, tidak ada informasi baru. Jawabannya "tidak cukup", jangan terjebak hitung panjang.',
    ],
    deret: [
      'Hitung selisih antar suku. Kalau selisihnya tidak tetap, hitung selisih dari selisihnya (ketemu pola naik teratur).',
      'Kalau suku naik cepat, coba pola kali lalu tambah/kurang. Uji dua suku pertama, lalu cek di suku ketiga.',
      'Kalau naik-turun bergantian, pisahkan jadi dua deret: suku ganjil sendiri, suku genap sendiri.',
      'Coba jumlahkan dua suku sebelumnya. Kalau cocok untuk dua tempat, itu polanya.',
      'Kalau selisih makin besar secara teratur, curigai kuadrat (n²) plus angka tetap. Uji dengan suku pertama.',
    ],
    cerita: [
      'Kerja sama: kalikan dua waktu itu, lalu bagi dengan jumlah keduanya. Contoh: 12 hari dan 6 hari menjadi (12 × 6) ÷ (12 + 6) = 72 ÷ 18 = 4 hari. Tidak perlu pecahan.',
      'Dua benda saling mendekat: waktu = jarak ÷ (jumlah kecepatan).',
      'Diskon bertingkat: jangan dijumlah. Hitung bertahap: kurangi harga dengan diskon pertama, lalu diskon kedua dihitung dari harga yang baru itu. Contoh: diskon 20% lalu 10% bukan 30%, melainkan 80% × 90% = 72% dari harga awal.',
      'Rasio: cari nilai satu bagian (total ÷ jumlah bagian), lalu kalikan dengan selisih bagian.',
      'Rata-rata: nilai baru = total baru − total lama. Total = rata-rata × jumlah orang.',
    ],
    hitung: 'Ubah persen dan pecahan jadi pembagian dulu (25% = bagi 4, 3/5 = bagi 5 lalu kali 3), baru jumlahkan.',
  };
  const tip = (q, t) => { if (q) q.t = t; return q; };

  // 13 soal numerik per paket, urutan tipe berbeda tiap paket (seed berbeda).
  // Angka yang sama dikeluarkan: a×b + a×c − a×d = a×(b+c−d).
  function gFaktor(r) {
    const a = 4 * ri(r, 6, 24), b = ri(r, 21, 69), c = 100 - b, d = pick(r, [20, 25, 40, 50, 60, 75]);
    const n = 100 - d, ans = a * n;
    return {
      bab: 'NUMERIK - BERHITUNG',
      q: `Hasil dari ${a} × ${b} + ${a} × ${c} − ${a} × ${d} adalah ....`,
      o: numOpts(r, ans, a, '', ''), k: 0,
      st: ['Cari angka yang muncul di setiap perkalian.', 'Keluarkan angka itu, sisanya masuk dalam kurung.', 'Hitung isi kurung dulu, baru kalikan.'],
      v: [{ k: 'chain', cap: 'Keluarkan ' + a + ', hitung isi kurung dulu', items: [bx(n, '', b + ' + ' + c + ' − ' + d), bx(fmt(ans), 'key', a + ' × ' + n)], arr: ['×' + a] }],
      e: `${a} ada di setiap suku, jadi ${a} × (${b} + ${c} − ${d}) = ${a} × ${n} = ${fmt(ans)}.`,
    };
  }

  // Materi tambahan: untung persen dari modal. Persen diubah ke pecahan.
  function untungTambahan() {
    const r = mulberry32(8800);
    const F = { 10: '1/10', 20: '1/5', 25: '1/4', 50: '1/2' };
    const barang = ['karung beras', 'karung gula', 'dus minyak goreng', 'karung kopi', 'unit kipas angin', 'karung jagung', 'dus susu', 'unit sepeda', 'karung tepung', 'bal kain'];
    // [jumlah, harga per barang (juta), untung %]
    const data = [[12, 5, 20], [18, 10, 10], [16, 4, 25], [9, 2, 50], [23, 5, 20], [14, 20, 10], [11, 8, 25], [17, 4, 50], [26, 10, 20], [15, 8, 25]];
    return data.map(([n, h, p], i) => {
      const satu = (h * p) / 100, ans = n * satu;
      return {
        bab: 'NUMERIK - BERHITUNG',
        q: `Pedagang membeli ${n} ${barang[i]} seharga Rp${h} juta per ${barang[i].split(' ')[0]}. Seluruhnya terjual dan mendapat untung ${p}%. Besar keuntungan yang diperoleh adalah ....`,
        o: numOpts(r, ans, satu, 'Rp', ' juta'), k: 0,
        st: ['Ubah persen menjadi pecahan.', 'Hitung untung satu barang: pecahan × harganya.', 'Kalikan dengan jumlah barang. Modal total tidak perlu dihitung.'],
        v: [{ k: 'chain', cap: p + '% = ' + F[p], items: [bx(satu, '', F[p] + ' × ' + h + ' juta'), bx(ans, 'key', n + ' × ' + satu)], arr: ['×' + n] }],
        e: `${p}% = ${F[p]}, jadi untung per barang = ${F[p]} × Rp${h} juta = Rp${satu} juta. Untung seluruhnya = ${n} × ${satu} = Rp${ans} juta.`,
      };
    });
  }

  // Materi tambahan: perbandingan X dan Y dari beragam situasi.
  function bandingTambahan() {
    const O = ['X > Y', 'X < Y', 'X = Y', 'X = 2Y', 'Hubungan X dan Y tidak dapat ditentukan'];
    // [keterangan, X, Y, indeks kunci, pembahasan]
    return [
      ['', 'harga beli tas yang dijual Rp345.000 dengan untung 15%', 'Rp300.000', 2, 'Harga jual = 115% harga beli, jadi X = 345.000 ÷ 1,15 = Rp300.000. X = Y.'],
      ['', 'kecepatan mobil yang menempuh 180 km dalam 4 jam', 'kecepatan motor yang menempuh 100 km dalam 2 jam', 1, 'X = 180 ÷ 4 = 45 km/jam. Y = 100 ÷ 2 = 50 km/jam. X < Y.'],
      ['Empat lusin kaus dibeli seharga Rp1.440.000.', 'harga 1 kodi kaus', 'Rp580.000', 0, '4 lusin = 48 kaus, jadi per kaus Rp30.000. 1 kodi = 20 kaus, X = Rp600.000. X > Y.'],
      ['Seorang penjahit menyelesaikan 150 baju dalam 6 jam.', 'banyak baju yang selesai dalam 36 menit', '18', 1, '150 ÷ 6 = 25 baju per jam. 36 menit = 0,6 jam, X = 0,6 × 25 = 15. X < Y.'],
      ['Sebuah mobil memakai 8 liter bensin untuk 96 km.', 'jarak yang ditempuh dengan 5 liter', '60 km', 2, '96 ÷ 8 = 12 km per liter. X = 5 × 12 = 60 km. X = Y.'],
      ['Diketahui 3a = 84 dan 4b = 108.', 'a', 'b', 0, 'a = 84 ÷ 3 = 28. b = 108 ÷ 4 = 27. X > Y.'],
      ['Diketahui a² = 49 dan b² = 49.', 'a', 'b', 4, 'a dan b masing-masing bisa 7 atau −7. Hubungannya berubah-ubah, jadi tidak dapat ditentukan.'],
      ['Sepatu dibeli Rp250.000 lalu dijual Rp300.000.', 'persentase keuntungan', '25%', 1, 'Untung Rp50.000 dari modal Rp250.000 = 20%. Persen untung dihitung dari harga beli. X < Y.'],
      ['Diketahui a = 3b dan b bilangan positif.', 'a', '2b', 0, 'a = 3b, dan 3b lebih besar dari 2b karena b positif. X > Y.'],
      ['Diketahui a bilangan bulat dengan 5 < a < 9.', 'a', '7', 4, 'a bisa 6, 7, atau 8, sehingga X bisa lebih kecil, sama, atau lebih besar dari Y.'],
    ].map(([ket, x, y, k, e]) => ({
      bab: 'NUMERIK - PERBANDINGAN KUANTITATIF',
      q: `${ket ? ket + '\n' : ''}X = ${x}\nY = ${y}\nHubungan yang benar antara X dan Y adalah ....`,
      o: O, k, fixed: true, e,
      t: 'Hitung X dan Y sendiri-sendiri dengan satuan yang sama. Kalau ada huruf yang nilainya bisa lebih dari satu, coba dua nilai; hasil yang berubah berarti tidak dapat ditentukan.',
      st: ['Cari nilai X.', 'Cari nilai Y dengan satuan yang sama.', 'Bandingkan. Cek apakah ada nilai lain yang mungkin, misalnya bilangan negatif.'],
    }));
  }

  function numerikPaket(paket) {
    const r = mulberry32(1000 + paket * 77);
    const L = [];
    L.push(tip(gKali(r, paket), TIP.kali), tip(gBagi(r, paket + 1), TIP.bagi), tip(gKali(r, paket + 2), TIP.kali));
    L.push(tip(gLebih(r), TIP.lebih));
    L.push(tip(gLebih(r), TIP.lebih), tip(gLebih(r), TIP.lebih));
    gLebih(r); // dibuang, agar urutan acak soal sesudahnya tidak berubah
    L.push(gFaktor(mulberry32(9000 + paket * 53)));
    const d = shuffle(r, [0, 1, 2, 3, 4]);
    L.push(tip(gDeret(r, d[0]), TIP.deret[d[0]]), tip(gDeret(r, d[1]), TIP.deret[d[1]]), tip(gDeret(r, d[2]), TIP.deret[d[2]]));
    const c = shuffle(r, [0, 1, 2, 3, 4]);
    L.push(tip(gCerita(r, c[0]), TIP.cerita[c[0]]), tip(gCerita(r, c[1]), TIP.cerita[c[1]]));
    L.push(tip(gHitung(r), TIP.hitung));
    return L.filter(Boolean);
  }

  // Materi lama: soal data cukup (tidak ada di kisi-kisi 2026), 3 per paket.
  function cukupLama(paket) {
    const r = mulberry32(5000 + paket * 91);
    const t = shuffle(r, [0, 1, 2, 3, 4]);
    const L = [0, 1, 2].map((i) => tip(gCukup(r, t[i]), TIP.cukup[t[i]])).filter(Boolean);
    // Angka acaknya kebetulan sama dengan soal pertama Paket 1. Diganti dengan acakan sendiri, jadi soal lain tidak bergeser.
    if (paket === 5) L[0] = tip(gCukup(mulberry32(5908), t[0]), TIP.cukup[t[0]]);
    return L;
  }

  root.GEN = { numerikPaket, cukupLama, untungTambahan, bandingTambahan, mulberry32, shuffle };
  if (typeof module !== 'undefined') module.exports = root.GEN;
})(typeof window !== 'undefined' ? window : globalThis);
