// Tambahan sesuai kisi-kisi 2026: TWK konsensus kebangsaan (1 soal per paket) dan TKP adaptasi TIK (1 soal per paket).
(function () {
  const T = (q, o, e, t) => ({ bab: 'KONSENSUS KEBANGSAAN', q, o, k: 0, e, t });
  const TW = {
    1: T('Sebuah daerah merasa pembangunan di wilayahnya tidak adil dan sebagian warga menyerukan pemisahan diri. Sikap yang sesuai dengan konsensus NKRI adalah ....',
      ['menyalurkan aspirasi lewat jalur konstitusional dan dialog dengan pemerintah, tanpa memisahkan diri', 'mendukung seruan pemisahan diri agar daerah itu dapat mengatur pembangunannya sendiri sepenuhnya', 'menutup diri dari program pemerintah pusat sampai tuntutan daerah dipenuhi secara menyeluruh', 'membiarkan perselisihan itu karena urusan pembangunan bukan tanggung jawab warga biasa di daerah', 'meminta bantuan pihak luar negeri untuk menekan pemerintah agar segera memenuhi tuntutan daerah'],
      'NKRI adalah bentuk negara yang final. Ketidakadilan pembangunan diselesaikan lewat aspirasi, dialog, dan jalur hukum, bukan dengan memisahkan diri.',
      'NKRI = final. Pilih opsi yang menyalurkan aspirasi secara konstitusional. Coret opsi memisahkan diri, mengisolasi diri, atau melibatkan pihak asing.'),
    2: T('Panitia lomba di sebuah sekolah hanya mengizinkan lagu daerah dari satu suku. Sikap yang sesuai dengan Bhinneka Tunggal Ika adalah ....',
      ['membuka kesempatan yang setara bagi lagu daerah dari semua suku yang ada di sekolah', 'tetap memakai lagu satu suku karena suku itu paling banyak jumlah siswanya di sekolah', 'melarang lagu daerah dan hanya mengizinkan lagu nasional agar tidak terjadi perbedaan', 'memberi hadiah khusus bagi suku yang tampil paling sering memenangkan lomba sebelumnya', 'menyerahkan keputusan kepada siswa dari suku terbesar karena mereka paling memahami lomba'],
      'Bhinneka Tunggal Ika berarti berbeda-beda tetapi tetap satu. Semua suku diberi ruang yang setara, bukan hanya yang terbanyak.',
      'Kata kunci "setara". Pilih yang memberi ruang bagi semua suku. Coret opsi yang menyeragamkan atau mengutamakan yang terbesar.'),
    3: T('Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar. Ketentuan itu tercantum dalam ....',
      ['Pasal 1 ayat (2) UUD NRI 1945', 'Pasal 1 ayat (1) UUD NRI 1945', 'Pasal 1 ayat (3) UUD NRI 1945', 'Pasal 2 ayat (1) UUD NRI 1945', 'Pasal 3 ayat (1) UUD NRI 1945'],
      'Pasal 1 ayat (1): negara kesatuan berbentuk republik. Ayat (2): kedaulatan di tangan rakyat. Ayat (3): negara hukum.',
      'Hafalan Pasal 1: ayat (1) bentuk negara, ayat (2) kedaulatan rakyat, ayat (3) negara hukum.'),
    4: T('Semboyan negara Bhinneka Tunggal Ika tercantum dalam UUD NRI 1945 pada ....',
      ['Pasal 36A', 'Pasal 35', 'Pasal 36', 'Pasal 36B', 'Pasal 36C'],
      'Pasal 36A: lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika. Pasal 35 bendera, Pasal 36 bahasa, Pasal 36B lagu kebangsaan.',
      'Hafalan: Pasal 35 bendera, 36 bahasa, 36A lambang dan semboyan, 36B lagu kebangsaan.'),
    5: T('Bahasa negara adalah Bahasa Indonesia. Ketentuan itu tercantum dalam UUD NRI 1945 pada ....',
      ['Pasal 36', 'Pasal 35', 'Pasal 36A', 'Pasal 36B', 'Pasal 31'],
      'Pasal 36 UUD NRI 1945: bahasa negara ialah Bahasa Indonesia. Pasal 35 mengatur bendera.',
      'Hafalan: Pasal 35 bendera, 36 bahasa negara, 36A lambang negara dan semboyan, 36B lagu kebangsaan.'),
  };
  const K = (q, o, e, t) => ({ bab: 'ADAPTASI TIK', q, o, e, t });
  const TK = {
    1: K('Kantor beralih ke sistem arsip digital, padahal Anda terbiasa mengelola arsip kertas. Anda ....',
      ['mengikuti pelatihan dan berlatih di sistem baru lalu membantu rekan yang masih kesulitan', 'mengikuti pelatihan dan memakai sistem baru, sambil tetap menyimpan salinan kertas sebagai cadangan', 'memakai sistem baru bila diwajibkan atasan dan bertanya kepada rekan jika menemui kesulitan', 'menyerahkan pekerjaan arsip digital kepada rekan yang lebih paham dan mengerjakan arsip kertas', 'meminta kantor tetap memakai arsip kertas karena sistem lama terbukti berjalan tanpa masalah'],
      'Skor 5: belajar dan berbagi ilmu mendukung adaptasi.', 'Kunci: belajar teknologi baru dan bantu rekan. Skor rendah: menolak atau menghindar.'),
    2: K('Atasan menyarankan memakai aplikasi AI untuk meringkas dokumen kantor, tetapi sebagian dokumen bersifat rahasia. Anda ....',
      ['memeriksa kebijakan kantor dan memakai aplikasi yang disetujui lalu tidak memasukkan data rahasia', 'memakai aplikasi itu untuk dokumen yang tidak rahasia saja dan memeriksa hasil ringkasannya', 'meminta atasan memastikan keamanan aplikasi lebih dulu sebelum Anda memakainya untuk pekerjaan apa pun', 'menghapus bagian rahasia secara manual lalu memasukkan sisanya ke aplikasi tanpa bertanya siapa pun', 'memasukkan seluruh dokumen ke aplikasi karena atasan sudah menyarankan dan hasilnya tentu lebih cepat'],
      'Skor 5: mengikuti kebijakan, memakai alat yang disetujui, dan menjaga kerahasiaan.', 'Kunci: manfaatkan teknologi dengan aman dan sesuai kebijakan. Skor rendah: mengabaikan kerahasiaan.'),
    3: K('Rapat penting dilakukan secara daring, tetapi sebagian rekan memiliki koneksi yang tidak stabil. Anda ....',
      ['menyarankan rekaman dan ringkasan bagi yang terputus lalu serta menyiapkan jadwal alternatif', 'menyarankan rapat direkam dan meminta rekan yang terputus membaca hasilnya setelah rapat selesai', 'meminta rekan yang koneksinya buruk mencari tempat dengan sinyal lebih baik sebelum rapat dimulai', 'tetap menjalankan rapat sesuai jadwal dan menyampaikan hasilnya kepada yang tidak sempat bergabung', 'meminta rapat dibatalkan dan dilakukan langsung bertatap muka agar semua orang dapat mengikuti'],
      'Skor 5: solusi inklusif dengan alternatif cadangan.', 'Kunci: siapkan solusi inklusif untuk semua. Skor rendah: mengabaikan atau membatalkan.'),
    4: K('Aplikasi layanan kantor diperbarui dan tampilannya berubah, sehingga banyak warga kebingungan. Anda ....',
      ['mempelajari perubahannya dan menyiapkan panduan singkat lalu membantu warga memakai tampilan baru', 'mempelajari perubahannya dan menjelaskan kepada warga secara lisan setiap kali mereka bertanya', 'meminta bagian teknologi informasi menyampaikan keluhan warga kepada pengembang aplikasi lebih dulu', 'menyarankan warga memakai layanan langsung di loket sampai mereka terbiasa dengan tampilan baru', 'menjelaskan bahwa perubahan itu keputusan kantor pusat sehingga warga harus menyesuaikan diri'],
      'Skor 5: memahami perubahan dan membantu pengguna beradaptasi.', 'Kunci: pelajari perubahan, siapkan panduan, bantu pengguna. Skor rendah: melempar atau menyalahkan.'),
    5: K('Anda menemukan alat digital baru yang dapat mempercepat pekerjaan tim, tetapi belum pernah dipakai di kantor. Anda ....',
      ['mencobanya dalam skala kecil dan mencatat manfaat dan risikonya lalu mengusulkannya kepada atasan', 'mencobanya sendiri untuk pekerjaan Anda dan menceritakan hasilnya kepada rekan bila ada yang bertanya', 'mengusulkannya kepada atasan tanpa mencoba lebih dulu agar atasan yang menilai kelayakannya', 'menunggu kantor memperkenalkan alat itu secara resmi sebelum Anda mempelajari cara memakainya', 'tidak memakainya karena alat yang belum dipakai di kantor dapat menimbulkan masalah yang tidak terduga'],
      'Skor 5: uji coba terukur, pertimbangkan risiko, dan usulkan lewat jalur resmi.', 'Kunci: berinisiatif dengan uji coba dan lapor. Skor rendah: pasif atau menolak.'),
  };
  Object.keys(TW).forEach((p) => { window.DATA_TWK[p].push(TW[p]); window.DATA_TKP[p].push(TK[p]); });
})();
