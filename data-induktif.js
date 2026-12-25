// TIU verbal baru (kisi-kisi 2026): penalaran induktif, 1 soal per paket. o[0] = kunci.
(function () {
  const b = (t, c, s) => ({ t, c, s });
  const I = (q, o, e, t, v) => ({ bab: 'VERBAL - PENALARAN INDUKTIF', q, o, k: 0, e, t, v });
  window.DATA_INDUKTIF = {
    1: I('Lima kantor cabang pertama yang memakai aplikasi antrean daring mencatat waktu tunggu warga turun. Cabang keenam, ketujuh, dan kedelapan yang memakainya juga mencatat penurunan. Simpulan induktif yang paling kuat adalah ....',
      ['Aplikasi antrean daring kemungkinan besar mempersingkat waktu tunggu di cabang lain.', 'Aplikasi antrean daring pasti mempersingkat waktu tunggu di setiap kantor pelayanan.', 'Waktu tunggu warga hanya dipengaruhi oleh aplikasi antrean daring di kantor cabang.', 'Kantor cabang yang belum memakai aplikasi pasti memiliki waktu tunggu yang sangat lama.', 'Penurunan waktu tunggu di delapan cabang itu terjadi hanya secara kebetulan belaka.'],
      'Induktif = dari banyak kasus khusus ke simpulan umum yang bersifat kemungkinan. Delapan cabang sama-sama turun, jadi simpulan yang kuat adalah "kemungkinan besar" berlaku di cabang lain. Kata "pasti" dan "hanya" terlalu kuat untuk bukti sebanyak itu.',
      'Hindari kata "pasti", "semua", "hanya". Simpulan induktif yang kuat memakai "kemungkinan" dan tidak melampaui bukti.',
      [{ k: 'chain', cap: 'Dari kasus ke simpulan', items: [b('Cabang 1-5: turun'), b('Cabang 6-8: turun'), b('Kemungkinan besar turun di cabang lain', 'key')], arr: ['+', 'jadi']}]),
    2: I('Dalam empat tahun berturut-turut, jumlah pemohon paspor naik sekitar 30% setiap bulan Maret. Simpulan induktif yang paling masuk akal tentang bulan Maret tahun ini adalah ....',
      ['Jumlah pemohon paspor kemungkinan besar naik lagi, jadi kantor perlu menambah loket.', 'Jumlah pemohon paspor pasti naik tepat 30% sehingga tambahan loket wajib disediakan.', 'Jumlah pemohon paspor tidak akan naik karena kenaikan sudah terjadi pada empat tahun lalu.', 'Kenaikan jumlah pemohon paspor disebabkan oleh pegawai kantor yang bekerja lebih lambat.', 'Jumlah pemohon paspor akan sama dengan bulan lain sehingga persiapan khusus tidak diperlukan.'],
      'Pola berulang empat tahun menjadi dasar untuk memprediksi tahun ini, tetapi tetap berupa kemungkinan, bukan kepastian angka.',
      'Ada pola berulang: prediksinya "kemungkinan besar terulang". Coret yang menyebut angka pasti atau menyangkal pola.',
      [{ k: 'chain', cap: 'Pola yang berulang', items: [b('Maret tahun ke-1: naik'), b('Maret tahun ke-2, 3, 4: naik'), b('Maret tahun ini: kemungkinan naik', 'key')], arr: ['pola sama', 'jadi']}]),
    3: I('Survei kepuasan layanan hanya dibagikan kepada pemohon yang datang pagi hari, dan 90% dari mereka menyatakan puas. Simpulan induktif yang paling hati-hati adalah ....',
      ['Sebagian besar pemohon pagi puas, tetapi belum cukup untuk menyimpulkan semua pemohon.', 'Seluruh pemohon di kantor itu puas karena sembilan dari sepuluh responden menyatakan puas.', 'Pemohon yang datang siang hari pasti tidak puas karena tidak ikut disurvei oleh petugas.', 'Layanan kantor itu sudah sempurna sehingga tidak perlu ada perbaikan pada waktu mendatang.', 'Survei itu tidak berguna sama sekali karena hanya dibagikan kepada sebagian pemohon.'],
      'Sampel hanya pemohon pagi, jadi simpulannya terbatas pada kelompok itu. Menggeneralisasi ke semua pemohon melampaui bukti, sedangkan menolak survei sepenuhnya juga berlebihan.',
      'Periksa sampelnya: siapa yang disurvei? Simpulan yang aman hanya berlaku untuk kelompok itu, bukan untuk semua orang.',
      [{ k: 'chain', cap: 'Jangkauan simpulan', items: [b('Sampel: pemohon pagi', '', '90% puas'), b('Berlaku untuk: pemohon pagi', 'key'), b('Belum tentu: semua pemohon', 'q')], arr: ['cukup untuk', 'belum cukup untuk']}]),
    4: I('Tiga rapat terakhir yang dipimpin Bu Sari selesai kurang dari satu jam. Simpulan induktif yang paling kuat tentang rapat berikutnya yang dipimpin Bu Sari adalah ....',
      ['Rapat itu kemungkinan juga selesai kurang dari satu jam, walau belum tentu demikian.', 'Rapat itu pasti selesai kurang dari satu jam karena Bu Sari selalu memimpin dengan singkat.', 'Rapat itu akan selesai lebih dari satu jam agar jumlah rapat singkat tidak terlalu banyak.', 'Semua rapat di kantor itu selesai kurang dari satu jam jika dipimpin oleh pimpinan unit.', 'Rapat itu tidak dapat diperkirakan sama sekali karena hanya tiga rapat yang pernah diamati.'],
      'Tiga pengamatan konsisten mendukung perkiraan, tetapi bukan jaminan. Opsi yang paling kuat mengakui kemungkinan sekaligus ketidakpastiannya.',
      'Tiga kasus sama = dugaan yang masuk akal, bukan kepastian. Pilih yang memakai "kemungkinan" dan tidak berlebihan.',
      [{ k: 'chain', cap: 'Dari kasus ke dugaan', items: [b('Rapat 1: < 1 jam'), b('Rapat 2: < 1 jam'), b('Rapat 3: < 1 jam'), b('Rapat 4: kemungkinan < 1 jam', 'key')], arr: ['+', '+', 'jadi']}]),
    5: I('Di sepuluh desa yang diteliti, desa yang memiliki perpustakaan memiliki rata-rata nilai ujian siswa yang lebih tinggi. Simpulan induktif yang paling hati-hati adalah ....',
      ['Perpustakaan berhubungan dengan nilai yang lebih tinggi, tetapi sebab-akibatnya belum terbukti.', 'Perpustakaan adalah satu-satunya penyebab nilai ujian siswa di desa itu menjadi lebih tinggi.', 'Membangun perpustakaan di desa mana pun pasti langsung menaikkan nilai ujian seluruh siswanya.', 'Desa tanpa perpustakaan pasti memiliki siswa yang malas belajar dan kurang berprestasi.', 'Nilai ujian siswa tidak ada hubungannya dengan fasilitas yang tersedia di desa mereka.'],
      'Dua hal yang berjalan bersamaan belum tentu sebab-akibat; bisa jadi ada faktor lain (misalnya ekonomi desa). Simpulan hati-hati: ada hubungan, sebabnya belum terbukti.',
      'Waspadai "berhubungan" dibaca menjadi "menyebabkan". Pilih yang mengakui hubungan tetapi tidak melompat ke sebab-akibat.',
      [{ k: 'chain', cap: 'Hubungan, bukan otomatis sebab', items: [b('Ada perpustakaan'), b('Nilai lebih tinggi'), b('Sebabnya belum terbukti', 'key')], arr: ['berhubungan dengan', 'tetapi']}]),
  };
})();
