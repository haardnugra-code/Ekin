import { IceBreakingData } from '../types';

export interface IceBreakingPresetItem {
  id: string;
  kategori:
    | 'Energi & Gerak'
    | 'Fokus & Konsentrasi'
    | 'Kompak & Tim'
    | 'Adab & Emosi'
    | 'Kepemimpinan';
  targetRhk: string;
  data: IceBreakingData;
}

export const ICE_BREAKING_KATEGORI_LIST = [
  'Energi & Gerak',
  'Fokus & Konsentrasi',
  'Kompak & Tim',
  'Adab & Emosi',
  'Kepemimpinan',
] as const;

export const ICE_BREAKING_PRESETS: IceBreakingPresetItem[] = [
  // ===================== 1. ENERGI & GERAK (6 ITEM) =====================
  {
    id: 'ib_tepuk_semangat_berantai',
    kategori: 'Energi & Gerak',
    targetRhk: '1',
    data: {
      presetId: 'ib_tepuk_semangat_berantai',
      kategori: 'Energi & Gerak',
      targetRhk: '1',
      judul: 'Tepuk Semangat Berantai & Senyum Pagi',
      durasi: '5 Menit',
      jumlahPeserta: '10–40 Siswa (Bisa di Kamar maupun Aula)',
      tujuan: 'Mengusir kantuk sebelum belajar atau apel pagi dan membangun antusiasme bersama.',
      alatBahan: 'Tanpa alat khusus (cukup ruang berdiri melingkar atau berbaris).',
      langkahPelaksanaan: [
        'Wali asuh mengajak seluruh siswa berdiri rapi dalam lingkaran atau saf dengan jarak lengan yang nyaman.',
        'Wali asuh memandu pola: 2x tepuk tangan, 2x tepuk bahu sendiri, lalu menunjuk teman di sebelah kanan sambil mengucap "Semangat Pagi!".',
        'Kecepatan pola tepukan dinaikkan bertahap setiap 3 putaran sampai suasana hangat dan ceria.',
        'Akhiri dengan tarik napas dalam bersama dan duduk tertib kembali dalam hitungan ketiga.',
      ],
      variasiSeru: 'Ganti kata "Semangat Pagi" dengan slogan kamar masing-masing atau ucapan "Siap Belajar!".',
    },
  },
  {
    id: 'ib_hujan_badai_asrama',
    kategori: 'Energi & Gerak',
    targetRhk: '2',
    data: {
      presetId: 'ib_hujan_badai_asrama',
      kategori: 'Energi & Gerak',
      targetRhk: '2',
      judul: 'Simfoni Hujan & Angin Tenang',
      durasi: '7 Menit',
      jumlahPeserta: '15–60 Siswa',
      tujuan: 'Mengubah suasana jenuh atau gaduh menjadi kompak mengikuti irama bersama tanpa teriakan.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Peserta duduk atau berdiri menghadap wali asuh tanpa bersuara.',
        'Wali asuh memberi aba-aba "Gerimis": semua siswa menggosokkan kedua telapak tangan pelan.',
        'Saat disebut "Hujan Sedang": siswa menepuk paha kanan-kiri bergantian; saat "Hujan Deras": mengentakkan kaki pelan di tempat.',
        'Turunkan kembali secara berurutan ke gerimis lalu "Matahari Terbit" (hening penuh dan tangan di atas pangkuan).',
      ],
      variasiSeru: 'Tunjuk satu siswa memimpin pergantian cuaca untuk melatih kepekaan ritme kelompok.',
    },
  },
  {
    id: 'ib_cermin_gerak',
    kategori: 'Energi & Gerak',
    targetRhk: '4',
    data: {
      presetId: 'ib_cermin_gerak',
      kategori: 'Energi & Gerak',
      targetRhk: '4',
      judul: 'Cermin Gerak Berpasangan',
      durasi: '8 Menit',
      jumlahPeserta: 'Berpasangan (10–30 Siswa)',
      tujuan: 'Melatih kepekaan mengamati teman serta mencairkan kekakuan antar siswa yang jarang berinteraksi.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Pasangkan siswa saling berhadapan dalam jarak sekitar satu langkah.',
        'Satu anak berperan sebagai "Orang", satu anak lagi sebagai "Cermin" yang meniru gerakan secara serempak.',
        'Gerakan harus pelan dan sopan (mengangkat tangan, merapikan kerah, tersenyum, atau menoleh kanan-kiri).',
        'Setelah 2 menit, tukar peran agar kedua anak sama-sama belajar mengamati dan diikuti.',
      ],
      variasiSeru: 'Wali asuh berkeliling mencari pasangan yang paling kompak hingga sulit ditebak siapa pemandunya.',
    },
  },
  {
    id: 'ib_lompat_arah_lawan',
    kategori: 'Energi & Gerak',
    targetRhk: '5',
    data: {
      presetId: 'ib_lompat_arah_lawan',
      kategori: 'Energi & Gerak',
      targetRhk: '5',
      judul: 'Lompat Arah Kebalikan',
      durasi: '7 Menit',
      jumlahPeserta: '10–35 Siswa',
      tujuan: 'Mengembalikan kesiagaan fisik dan melatih fokus mendengarkan instruksi sebelum kegiatan luar ruangan.',
      alatBahan: 'Area datar yang aman dari benda tajam atau licin.',
      langkahPelaksanaan: [
        'Siswa berdiri berjajar dengan ruang aman sekitar setengah meter di sisi kiri dan kanan.',
        'Aturan awal: jika wali asuh menyebut "Kanan", siswa melompat kecil ke kiri; jika disebut "Maju", melompat ke belakang.',
        'Lakukan uji coba lambat 3 kali agar seluruh anak paham aturan kebalikan.',
        'Tingkatkan tempo aba-aba dengan jeda acak selama 3 menit sambil tetap menjaga tawa yang sportif.',
      ],
      variasiSeru: 'Peserta yang salah arah tidak dihukum berat, cukup memimpin satu tepukan penyemangat.',
    },
  },
  {
    id: 'ib_angin_bertiup',
    kategori: 'Energi & Gerak',
    targetRhk: '3',
    data: {
      presetId: 'ib_angin_bertiup',
      kategori: 'Energi & Gerak',
      targetRhk: '3',
      judul: 'Angin Bertiup Bertukar Tempat',
      durasi: '10 Menit',
      jumlahPeserta: '12–30 Siswa',
      tujuan: 'Menghidupkan suasana aula saat sore atau malam hari sekaligus mengenal kebiasaan baik teman.',
      alatBahan: 'Kursi melingkar sejumlah peserta dikurangi satu (atau penanda lantai).',
      langkahPelaksanaan: [
        'Siswa duduk membentuk lingkaran dengan satu pemandu berdiri di tengah tanpa kursi.',
        'Pemandu mengucap: "Angin bertiup kepada siapa saja yang... (misal: sudah melipat selimut pagi ini / memakai kaus kaki bersih)".',
        'Semua yang memenuhi kriteria harus bangkit dan bertukar kursi secara tertib tanpa mendorong.',
        'Anak yang tidak kebagian kursi menjadi pemandu berikutnya dengan kalimat kriteria positif yang baru.',
      ],
      variasiSeru: 'Gunakan kriteria tentang sopan santun, misalnya "yang hari ini sudah mengucap terima kasih".',
    },
  },
  {
    id: 'ib_patung_gaya_bebas',
    kategori: 'Energi & Gerak',
    targetRhk: '6',
    data: {
      presetId: 'ib_patung_gaya_bebas',
      kategori: 'Energi & Gerak',
      targetRhk: '6',
      judul: 'Patung Siap Tugas (Freeze Pose)',
      durasi: '6 Menit',
      jumlahPeserta: '10–40 Siswa',
      tujuan: 'Melatih kendali tubuh dan kesiapan berhenti seketika saat ada tanda komando.',
      alatBahan: 'Peluit atau tepukan tangan pemandu.',
      langkahPelaksanaan: [
        'Siswa berjalan santai di tempat atau bergerak ringan sesuai tema yang disebut wali asuh.',
        'Begitu peluit berbunyi atau pemandu berucap "Siap Tugas!", semua langsung membeku membentuk pose hormat/siap.',
        'Pertahankan pose membeku tanpa berkedip berlebihan atau tertawa selama 10 detik.',
        'Beri apresiasi pada kelompok atau saf yang paling cepat diam dan rapi.',
      ],
      variasiSeru: 'Sebutkan tema pose seperti "sedang menyapu kamar", "sedang membaca buku", atau "hormat bendera".',
    },
  },

  // ===================== 2. FOKUS & KONSENTRASI (6 ITEM) =====================
  {
    id: 'ib_gajah_semut',
    kategori: 'Fokus & Konsentrasi',
    targetRhk: '1',
    data: {
      presetId: 'ib_gajah_semut',
      kategori: 'Fokus & Konsentrasi',
      targetRhk: '1',
      judul: 'Gajah Besar Semut Kecil',
      durasi: '5 Menit',
      jumlahPeserta: '8–40 Siswa',
      tujuan: 'Melatih konsentrasi mendengarkan dan kesesuaian antara ucapan dengan gerakan tangan sebelum belajar malam.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Wali asuh menunjuk satu siswa atau memberi aba-aba bergiliran sambil menyebut kata "Gajah" atau "Semut".',
        'Aturannya terbalik: saat mengucap "Gajah", kedua tangan membentuk lingkaran kecil; saat mengucap "Semut", kedua tangan merentang lebar.',
        'Siswa yang ditunjuk harus menjawab cepat dengan gerak dan ucap yang sesuai aturan dalam 2 detik.',
        'Ulangi beberapa putaran dengan variasi kata "Panjang-Pendek" atau "Tinggi-Rendah".',
      ],
      variasiSeru: 'Mainkan dalam 2 baris berhadapan sehingga dua siswa saling mengetes fokus pasangannya.',
    },
  },
  {
    id: 'ib_tujuh_dor',
    kategori: 'Fokus & Konsentrasi',
    targetRhk: '1',
    data: {
      presetId: 'ib_tujuh_dor',
      kategori: 'Fokus & Konsentrasi',
      targetRhk: '1',
      judul: 'Hitung Berantai Tujuh "Dor!"',
      durasi: '8 Menit',
      jumlahPeserta: '10–30 Siswa',
      tujuan: 'Mengasah ketelitian berhitung cepat dan kesiapan giliran tanpa melamun.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Peserta duduk melingkar dan mulai berhitung berurutan dari angka 1 searah jarum jam.',
        'Setiap angka kelipatan 7 atau angka yang mengandung digit 7 (7, 14, 17, 21, 27, 28...) tidak boleh diucapkan, diganti dengan tepuk tangan sambil mengucap "Dor!".',
        'Jika ada yang keceplosan menyebut angkanya, putaran diulang dari angka 1 mulai dari anak sebelah kirinya.',
        'Targetkan kelompok berhasil menembus angka 35 tanpa putus sebagai pencapaian bersama.',
      ],
      variasiSeru: 'Ubah angka larangan menjadi kelipatan 3 ("Sip!") untuk siswa jenjang SD/SMP awal.',
    },
  },
  {
    id: 'ib_warna_bukan_tulisan',
    kategori: 'Fokus & Konsentrasi',
    targetRhk: '1',
    data: {
      presetId: 'ib_warna_bukan_tulisan',
      kategori: 'Fokus & Konsentrasi',
      targetRhk: '1',
      judul: 'Sebut Warna Tinta, Bukan Tulisannya',
      durasi: '6 Menit',
      jumlahPeserta: '10–40 Siswa',
      tujuan: 'Melatih ketajaman pengamatan visual dan pengendalian impuls tergesa-gesa saat membaca.',
      alatBahan: 'Kertas besar/papan tulis dengan tulisan nama warna memakai spidol berwarna berbeda.',
      langkahPelaksanaan: [
        'Tulis di papan beberapa kata seperti "MERAH" (tinta biru), "HIJAU" (tinta hitam), "KUNING" (tinta merah).',
        'Instruksikan siswa menyebutkan warna tintanya saja, bukan membaca teks hurufnya.',
        'Pemandu menunjuk kata satu per satu secara perlahan lalu makin cepat.',
        'Refleksikan singkat: pentingnya membaca dan mengamati secara cermat sebelum mengambil keputusan.',
      ],
      variasiSeru: 'Bagi jadi lomba adu cepat antar regu meja belajar.',
    },
  },
  {
    id: 'ib_pegang_hidung_telinga',
    kategori: 'Fokus & Konsentrasi',
    targetRhk: '3',
    data: {
      presetId: 'ib_pegang_hidung_telinga',
      kategori: 'Fokus & Konsentrasi',
      targetRhk: '3',
      judul: 'Tantangan Ikuti Suara, Bukan Tangan',
      durasi: '5 Menit',
      jumlahPeserta: '10–50 Siswa',
      tujuan: 'Membiasakan siswa menyimak ucapan pembicara dengan saksama meski ada gangguan visual.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Wali asuh meminta siswa menyimak ucapan: "Pegang dagu!", tetapi tangan wali asuh sengaja memegang telinga.',
        'Aturan tegasnya adalah siswa wajib mengikuti apa yang DIUCAPKAN, bukan gerakan tangan pemandu.',
        'Mulai dari bagian wajah/tubuh sopan: dahi, bahu, dagu, siku, lutut.',
        'Berikan pujian pada siswa yang tetap tenang dan tidak terkecoh oleh gerakan pengecoh.',
      ],
      variasiSeru: 'Pemenang putaran sebelumnya boleh maju memimpin 3 instruksi berikutnya.',
    },
  },
  {
    id: 'ib_sambung_kata_akhir',
    kategori: 'Fokus & Konsentrasi',
    targetRhk: '1',
    data: {
      presetId: 'ib_sambung_kata_akhir',
      kategori: 'Fokus & Konsentrasi',
      targetRhk: '1',
      judul: 'Estafet Kata Baik dari Huruf Akhir',
      durasi: '8 Menit',
      jumlahPeserta: '8–25 Siswa',
      tujuan: 'Melatih kosakata positif, konsentrasi menyimak teman, dan kecepatan berpikir santun.',
      alatBahan: 'Tanpa alat (bisa ditambah bola kertas lembut yang dioper).',
      langkahPelaksanaan: [
        'Wali asuh memulai dengan satu kata benda atau sifat baik, misalnya "SANTUN" (berakhir huruf N).',
        'Siswa berikutnya harus menyebut kata positif baru berawalan huruf N, misalnya "NIAT", dilanjutkan teman sebelah berawalan huruf T ("TOLONG").',
        'Beri batas waktu 4 detik per anak; kata tidak boleh diulang dan harus kata yang sopan.',
        'Putaran ditutup dengan merangkum kata-kata baik yang muncul.',
      ],
      variasiSeru: 'Khusus tema kebersihan/asrama, semua kata harus berkaitan dengan benda atau aktivitas di asrama.',
    },
  },
  {
    id: 'ib_dua_menit_hening_suara',
    kategori: 'Fokus & Konsentrasi',
    targetRhk: '5',
    data: {
      presetId: 'ib_dua_menit_hening_suara',
      kategori: 'Fokus & Konsentrasi',
      targetRhk: '5',
      judul: 'Detektif Lima Suara di Sekitar',
      durasi: '5 Menit',
      jumlahPeserta: '10–35 Siswa',
      tujuan: 'Menenangkan suasana ramai sebelum pembinaan atau konseling malam agar pikiran siap menerima materi.',
      alatBahan: 'Stopwatch/jam tangan.',
      langkahPelaksanaan: [
        'Minta siswa duduk nyaman, letakkan tangan di atas paha, dan pejamkan mata sejenak dengan tenang.',
        'Dalam 60 detik hening total, setiap siswa menghitung suara apa saja yang terdengar (kipas, jangkrik, langkah jauh, detak jam, napas sendiri).',
        'Buka mata perlahan atas aba-aba wali asuh lalu tanyakan 3–4 anak tentang suara terjauh yang berhasil ditangkap.',
        'Arahkan fokus tenang tersebut langsung ke materi pembinaan inti.',
      ],
      variasiSeru: 'Cocok dilakukan tepat sebelum sesi brainstorming atau refleksi konflik.',
    },
  },

  // ===================== 3. KOMPAK & TIM (6 ITEM) =====================
  {
    id: 'ib_simpul_tangan_persahabatan',
    kategori: 'Kompak & Tim',
    targetRhk: '4',
    data: {
      presetId: 'ib_simpul_tangan_persahabatan',
      kategori: 'Kompak & Tim',
      targetRhk: '4',
      judul: 'Mengurai Simpul Persahabatan (Human Knot)',
      durasi: '12 Menit',
      jumlahPeserta: '6–10 Siswa per Regu',
      tujuan: 'Melatih kesabaran berkoordinasi, komunikasi tanpa marah, dan kerja sama menyelesaikan masalah rumit.',
      alatBahan: 'Tanpa alat (kelompok putra dan putri dipisah sesuai adab pergaulan asrama).',
      langkahPelaksanaan: [
        'Setiap regu terdiri dari 6–8 siswa (terpisah putra/putri) berdiri rapat dalam lingkaran kecil.',
        'Semua menjulurkan tangan kanan ke tengah dan memegang tangan acak teman yang bukan di sampingnya, lalu lakukan hal sama dengan tangan kiri.',
        'Tanpa melepaskan pegangan tangan, regu bekerja sama melangkah, merunduk, atau memutar badan hingga terbentuk lingkaran utuh kembali.',
        'Diskusikan singkat: mengapa saling menyalahkan justru membuat simpul makin macet.',
      ],
      variasiSeru: 'Putaran kedua dilakukan tanpa bersuara (hanya mengandalkan isyarat mata dan anggukan sopan).',
    },
  },
  {
    id: 'ib_menara_kertas_bisu',
    kategori: 'Kompak & Tim',
    targetRhk: '2',
    data: {
      presetId: 'ib_menara_kertas_bisu',
      kategori: 'Kompak & Tim',
      targetRhk: '2',
      judul: 'Menara Kertas Bisu 5 Menit',
      durasi: '10 Menit',
      jumlahPeserta: '3–5 Siswa per Kelompok',
      tujuan: 'Menumbuhkan kreativitas, ketelitian tangan, dan pembagian tugas tanpa saling mendominasi.',
      alatBahan: '5 lembar kertas bekas/koran dan sedikit selotip untuk tiap kelompok.',
      langkahPelaksanaan: [
        'Bagikan 5 lembar kertas bekas kepada setiap kelompok kecil.',
        'Beri waktu 5 menit untuk mendirikan menara kertas setinggi mungkin yang mampu berdiri mandiri selama 10 detik.',
        'Aturannya: selama 3 menit pertama, kelompok dilarang berbicara keras (hanya berbisik atau isyarat sopan).',
        'Ukur tinggi tiap menara dan beri tepuk tangan atas usaha kerja sama seluruh tim.',
      ],
      variasiSeru: 'Tambahkan syarat menara harus mampu menahan beban ringan seperti sebuah penghapus di puncaknya.',
    },
  },
  {
    id: 'ib_kertas_satu_pijakan',
    kategori: 'Kompak & Tim',
    targetRhk: '4',
    data: {
      presetId: 'ib_kertas_satu_pijakan',
      kategori: 'Kompak & Tim',
      targetRhk: '4',
      judul: 'Pulau Kertas Kebersamaan',
      durasi: '10 Menit',
      jumlahPeserta: '4–6 Siswa per Tim',
      tujuan: 'Menanamkan rasa saling melindungi agar tidak ada satu pun teman kelompok yang tersisih.',
      alatBahan: '1 lembar kertas koran atau karton bekas per kelompok.',
      langkahPelaksanaan: [
        'Bentangkan selembar koran di lantai sebagai "Pulau Aman" bagi satu kelompok beranggotakan 4–5 siswa.',
        'Putaran pertama: seluruh anggota kelompok harus berdiri di atas koran selama 5 detik tanpa ada kaki menyentuh lantai luar.',
        'Lipat koran menjadi separuh, lalu seperempat, dan minta kelompok mencari strategi saling bertumpu yang aman dan sopan agar semua tetap termuat.',
        'Tanyakan kepada siswa pelajaran apa yang didapat tentang solidaritas antar teman sekamar.',
      ],
      variasiSeru: 'Putaran penentu memakai potongan kertas seukuran buku tulis untuk menguji strategi keseimbangan tim.',
    },
  },
  {
    id: 'ib_kalimat_sepotong',
    kategori: 'Kompak & Tim',
    targetRhk: '3',
    data: {
      presetId: 'ib_kalimat_sepotong',
      kategori: 'Kompak & Tim',
      targetRhk: '3',
      judul: 'Merangkai Satu Kalimat Satu Kata',
      durasi: '7 Menit',
      jumlahPeserta: '8–16 Siswa per Lingkaran',
      tujuan: 'Melatih mendengarkan gagasan teman sebelumnya dan menyambungnya menjadi pesan utuh.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Siswa duduk melingkar; wali asuh menentukan tema kalimat, misalnya "Kegiatan Pagi di Asrama".',
        'Anak pertama hanya boleh mengucapkan SATU kata (misal: "Setiap"), anak kedua menyambung SATU kata ("pagi"), anak ketiga ("kami"), dst.',
        'Kalimat harus mengalir masuk akal hingga mencapai tanda titik pada ucapan "Selesai!".',
        'Ulangi dengan tema sopan santun atau menjaga kebersihan kamar.',
      ],
      variasiSeru: 'Jika kalimat menjadi lucu, tertawalah bersama lalu susun ulang satu kalimat yang paling menginspirasi.',
    },
  },
  {
    id: 'ib_oper_pesan_berbisik',
    kategori: 'Kompak & Tim',
    targetRhk: '5',
    data: {
      presetId: 'ib_oper_pesan_berbisik',
      kategori: 'Kompak & Tim',
      targetRhk: '5',
      judul: 'Pesan Berantai Anti-Hoaks',
      durasi: '10 Menit',
      jumlahPeserta: '6–12 Siswa per Baris',
      tujuan: 'Membuktikan betapa mudahnya berita berubah jika hanya diteruskan dari mulut ke mulut tanpa cek ulang.',
      alatBahan: 'Kartu kalimat singkat berisi informasi rinci.',
      langkahPelaksanaan: [
        'Siswa berbaris ke belakang dalam 2–3 regu yang berjarak cukup agar tidak saling mengintip.',
        'Siswa paling depan membaca kartu kalimat rinci selama 10 detik, misalnya: "Besok pukul 06.30 siswa kelas 8 membawa sapu lidi ke halaman depan."',
        'Pesan dibisikkan berantai ke belakang (hanya sekali bisik tanpa diulang).',
        'Siswa paling belakang menyebutkan versi akhirnya di depan forum dan bandingkan dengan kartu asli.',
      ],
      variasiSeru: 'Kaitkan refleksi dengan aturan tabayyun/cek kebenaran sebelum menyebarkan kabar di asrama maupun media sosial.',
    },
  },
  {
    id: 'ib_tebak_angka_kelompok',
    kategori: 'Kompak & Tim',
    targetRhk: '2',
    data: {
      presetId: 'ib_tebak_angka_kelompok',
      kategori: 'Kompak & Tim',
      targetRhk: '2',
      judul: 'Berdiri Berhitung Tanpa Janjian',
      durasi: '8 Menit',
      jumlahPeserta: '10–20 Siswa',
      tujuan: 'Melatih rasa tenang, menahan ego berebut giliran, dan memberi ruang bagi teman lain.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Semua siswa duduk menunduk atau menatap tengah lingkaran tanpa membuat kode suara/tangan.',
        'Tugas kelompok adalah berdiri satu per satu sambil menyebut angka berurutan mulai 1 sampai 10.',
        'Jika dua orang berdiri dan bersuara bersamaan, hitungan batal dan seluruh kelompok duduk kembali mengulang dari angka 1.',
        'Evaluasi bersama strategi sabar menunggu momen agar target angka 10 tercapai mulus.',
      ],
      variasiSeru: 'Lanjutkan target hingga angka 15 setelah kelompok berhasil menaklukkan angka 10.',
    },
  },

  // ===================== 4. ADAB & EMOSI (6 ITEM) =====================
  {
    id: 'ib_tepuk_tiga_kata_ajaib',
    kategori: 'Adab & Emosi',
    targetRhk: '3',
    data: {
      presetId: 'ib_tepuk_tiga_kata_ajaib',
      kategori: 'Adab & Emosi',
      targetRhk: '3',
      judul: 'Tepuk Tolong, Maaf, Terima Kasih',
      durasi: '6 Menit',
      jumlahPeserta: '10–40 Siswa',
      tujuan: 'Membiasakan refleks lisan mengucap tiga kata santun dengan ekspresi ramah sebelum sesi adab dimulai.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Wali asuh mencontohkan irama tepuk 3x diikuti teriakan lembut: "Tolong! (tangan meminta), Maaf! (tangan di dada), Terima Kasih! (anggukan hormat)".',
        'Ulangi bersama 3 kali dengan intonasi hangat, tidak membentak.',
        'Lempar kuis cepat: "Kalau tidak sengaja menyenggol gelas teman?" — semua serentak memeragakan gerak & kata "Maaf!".',
        'Tutup dengan janji menghitung berapa kali ketiga kata itu terucap nyata hingga malam.',
      ],
      variasiSeru: 'Tambahkan kata keempat "Permisi!" sambil menunduk sopan saat simulasi lewat di depan guru.',
    },
  },
  {
    id: 'ib_rantai_pujian_tulus',
    kategori: 'Adab & Emosi',
    targetRhk: '4',
    data: {
      presetId: 'ib_rantai_pujian_tulus',
      kategori: 'Adab & Emosi',
      targetRhk: '4',
      judul: 'Kalimat Apresiasi Sebelah Kanan',
      durasi: '8 Menit',
      jumlahPeserta: '10–30 Siswa',
      tujuan: 'Membangun keakraban emosional dan membiasakan anak melihat sisi baik teman sekamarnya.',
      alatBahan: 'Bola lembut atau gulungan kertas sebagai tanda giliran bicara.',
      langkahPelaksanaan: [
        'Siswa duduk melingkar rapi dengan suasana santai dan penuh penerimaan.',
        'Pemegang bola menatap teman di sebelah kanannya dengan senyum lalu mengucap satu kebaikan nyata yang pernah dilihatnya (misal: "Kamu rapi menata sandal di rak").',
        'Teman yang dipuji menjawab "Terima kasih", lalu mengoper bola ke sisi kanannya lagi.',
        'Pastikan pujian bersifat tulus, bukan ejekan terselubung.',
      ],
      variasiSeru: 'Dapat ditulis singkat di secarik kertas kecil ("Surat Apresiasi Mini") untuk disimpan di loker masing-masing.',
    },
  },
  {
    id: 'ib_kartu_cuaca_hati',
    kategori: 'Adab & Emosi',
    targetRhk: '4',
    data: {
      presetId: 'ib_kartu_cuaca_hati',
      kategori: 'Adab & Emosi',
      targetRhk: '4',
      judul: 'Cek Cuaca Hati Hari Ini',
      durasi: '7 Menit',
      jumlahPeserta: '8–25 Siswa',
      tujuan: 'Membantu siswa mengenali perasaannya (cerah, berawan, gerimis, atau badai) secara sehat sebelum pembinaan.',
      alatBahan: '4 gambar simbol cuaca sederhana di papan/kertas (Cerah, Berawan, Gerimis, Angin Kencang).',
      langkahPelaksanaan: [
        'Tunjukkan 4 simbol cuaca hati di depan kelompok dan jelaskan maknanya secara ringan.',
        'Minta setiap anak menunjukkan jumlah jari 1–4 sesuai perasaan hatinya saat ini tanpa merasa malu.',
        'Beri kesempatan 2–3 anak yang bersedia bercerita singkat alasan cuaca hatinya hari ini.',
        'Siswa lain merespons dengan tepuk dukungan empati untuk teman yang sedang "gerimis" atau rindu rumah.',
      ],
      variasiSeru: 'Wali asuh mencatat anak yang memilih "Gerimis/Badai" untuk diajak ngobrol ringan empat mata selepas sesi.',
    },
  },
  {
    id: 'ib_napas_balon_tenang',
    kategori: 'Adab & Emosi',
    targetRhk: '4',
    data: {
      presetId: 'ib_napas_balon_tenang',
      kategori: 'Adab & Emosi',
      targetRhk: '4',
      judul: 'Napas Balon Pereda Marah (4-2-6)',
      durasi: '5 Menit',
      jumlahPeserta: 'Seluruh Peserta',
      tujuan: 'Memberikan teknik praktis menenangkan detak jantung saat siswa hendak terpancing emosi atau panik.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Ajak siswa membayangkan perut seperti balon kempes dan kedua telapak tangan diletakkan ringan di perut.',
        'Tarik napas pelan lewat hidung selama 4 hitungan sambil merasakan balon mengembang.',
        'Tahan napas nyaman 2 hitungan, lalu hembuskan pelan melalui bibir selama 6 hitungan seperti meniup lilin tanpa memadamkannya.',
        'Ulangi 4 siklus dan tanyakan perubahan rasa tegang di bahu serta dada siswa.',
      ],
      variasiSeru: 'Pakai jari sebagai "lilin khayalan" yang ditiup pelan satu per satu untuk peserta usia SD.',
    },
  },
  {
    id: 'ib_tebak_ekspresi_sopan',
    kategori: 'Adab & Emosi',
    targetRhk: '3',
    data: {
      presetId: 'ib_tebak_ekspresi_sopan',
      kategori: 'Adab & Emosi',
      targetRhk: '3',
      judul: 'Tebak Ekspresi & Respons Santun',
      durasi: '9 Menit',
      jumlahPeserta: '10–30 Siswa',
      tujuan: 'Melatih siswa membaca raut wajah orang lain dan memilih tanggapan yang empatik serta sopan.',
      alatBahan: 'Kartu kata emosi (Kelelahan, Bingung, Kecewa, Bangga, Grogi).',
      langkahPelaksanaan: [
        'Satu relawan siswa maju dan memeragakan ekspresi wajah sesuai kartu tanpa bersuara.',
        'Teman-teman menebak perasaan apa yang sedang digambarkan.',
        'Setelah terjawab benar, kelompok menyebutkan satu kalimat yang tepat diucapkan bila melihat teman dengan ekspresi tersebut.',
        'Ulangi 4–5 kartu ekspresi yang paling sering muncul di asrama.',
      ],
      variasiSeru: 'Bandingkan kalimat yang menyakitkan vs kalimat yang menenangkan hati pada tiap situasi.',
    },
  },
  {
    id: 'ib_tukar_barang_syukur',
    kategori: 'Adab & Emosi',
    targetRhk: '2',
    data: {
      presetId: 'ib_tukar_barang_syukur',
      kategori: 'Adab & Emosi',
      targetRhk: '2',
      judul: 'Satu Benda Sejuta Syukur',
      durasi: '8 Menit',
      jumlahPeserta: '10–30 Siswa',
      tujuan: 'Menumbuhkan rasa syukur dan kepedulian merawat barang pribadi maupun fasilitas sekolah.',
      alatBahan: 'Barang sederhana milik masing-masing (sandal, buku, pulpen, botol minum).',
      langkahPelaksanaan: [
        'Minta setiap anak memegang satu benda sederhana yang ada di dekatnya (misal pulpen atau botol minum).',
        'Dalam 30 detik, tiap anak memikirkan siapa saja yang berjasa sampai benda itu bisa dipakainya hari ini.',
        'Pilih 4–5 siswa menceritakan singkat rasa syukurnya serta cara mereka merawat benda tersebut agar tidak cepat rusak atau hilang.',
        'Tutup dengan komitmen menjaga barang sendiri dan tidak mengambil barang teman.',
      ],
      variasiSeru: 'Gunakan objek fasilitas bersama asrama seperti sapu atau kipas kamar untuk menumbuhkan rasa memiliki.',
    },
  },

  // ===================== 5. KEPEMIMPINAN & LAPANGAN (6 ITEM) =====================
  {
    id: 'ib_komando_nakhoda',
    kategori: 'Kepemimpinan',
    targetRhk: '6',
    data: {
      presetId: 'ib_komando_nakhoda',
      kategori: 'Kepemimpinan',
      targetRhk: '6',
      judul: 'Komando Nakhoda & Awak Kapal',
      durasi: '10 Menit',
      jumlahPeserta: '15–45 Siswa',
      tujuan: 'Melatih kejelasan instruksi pemimpin regu, kekompakan respons, dan ketangkasan bergerak rapi.',
      alatBahan: 'Area aula/lapangan datar.',
      langkahPelaksanaan: [
        'Wali asuh berperan sebagai Nakhoda (kemudian digilir ke ketua kamar) di depan barisan.',
        'Kenalkan 4 komando: "Siap Dek!" (sikap sempurna), "Haluan Kanan!" (hadap kanan serentak), "Cek Ombak!" (berbaris 3 orang rapi), "Bersihkan Dek!" (pura-pura menyapu rapi).',
        'Uji kecepatan tiap komando; regu yang berbaris tidak lengkap atau gaduh mendapat tantangan yel-yel kompak.',
        'Diskusikan pentingnya memberi arahan yang jelas dan tidak membingungkan anggota.',
      ],
      variasiSeru: 'Tambahkan komando "Zona Aman!" di mana semua siswa langsung berdiri tenang di sisi tepi lapangan.',
    },
  },
  {
    id: 'ib_briefing_60_detik',
    kategori: 'Kepemimpinan',
    targetRhk: '6',
    data: {
      presetId: 'ib_briefing_60_detik',
      kategori: 'Kepemimpinan',
      targetRhk: '6',
      judul: 'Estafet Briefing Tugas 60 Detik',
      durasi: '10 Menit',
      jumlahPeserta: '3–5 Siswa per Kelompok',
      tujuan: 'Membiasakan kader/ketua kamar menyampaikan poin tugas 5W+1H secara singkat, runtut, dan sopan.',
      alatBahan: 'Kartu skenario tugas ringan (Piket Taman, Apel Sore, Cek Area Dokumentasi) & stopwatch.',
      langkahPelaksanaan: [
        'Setiap kelompok memilih 1 Ketua Regu untuk menerima kartu skenario tugas lapangan.',
        'Ketua diberi waktu 30 detik memahami isi kartu, lalu tepat 60 detik menyampaikan briefing kepada timnya.',
        'Tim harus mampu mengulang kembali lokasi, waktu, alat, dan aturan keselamatan tugas dengan tepat.',
        'Wali asuh memberi umpan balik singkat soal kejelasan suara dan sopan santun penyampaian.',
      ],
      variasiSeru: 'Sertakan satu skenario persiapan pengawasan drone/dokumentasi sekolah untuk kelas lanjutan (RHK 6).',
    },
  },
  {
    id: 'ib_kode_peluit_lapangan',
    kategori: 'Kepemimpinan',
    targetRhk: '6',
    data: {
      presetId: 'ib_kode_peluit_lapangan',
      kategori: 'Kepemimpinan',
      targetRhk: '6',
      judul: 'Siaga Tiga Kode Peluit Lapangan',
      durasi: '8 Menit',
      jumlahPeserta: '12–40 Siswa',
      tujuan: 'Mempersiapkan ketertiban koordinasi di area terbuka yang luas atau saat pendampingan dokumentasi.',
      alatBahan: 'Peluit pembina.',
      langkahPelaksanaan: [
        'Sepakati 3 arti tiupan peluit: 1x pendek = "Berhenti & Dengarkan", 2x pendek = "Kumpul Baris Per Kamar", 1x panjang = "Mundur ke Area Aman".',
        'Ajak siswa berjalan bebas dan berbincang santai di lapangan.',
        'Tiup peluit secara acak dan hitung berapa detik seluruh peserta berhasil menuntaskan instruksi tanpa gaduh.',
        'Ulangi 3 kali hingga waktu respons seluruh kelompok turun di bawah 5 detik.',
      ],
      variasiSeru: 'Sangat efektif dipakai sebelum kegiatan outbound, upacara, maupun pengawasan lapangan Sentra.',
    },
  },
  {
    id: 'ib_rambu_lampu_lalu_lintas',
    kategori: 'Kepemimpinan',
    targetRhk: '5',
    data: {
      presetId: 'ib_rambu_lampu_lalu_lintas',
      kategori: 'Kepemimpinan',
      targetRhk: '5',
      judul: 'Lampu Merah, Kuning, Hijau Tata Tertib',
      durasi: '7 Menit',
      jumlahPeserta: '10–35 Siswa',
      tujuan: 'Mengajarkan disiplin patuh aturan lalu lintas aktivitas dan menjaga jarak aman saat bergerak bersama.',
      alatBahan: '3 kertas warna (Merah, Kuning, Hijau) atau cukup isyarat suara.',
      langkahPelaksanaan: [
        'Siswa bergerak di garis lintasan: "Hijau" = jalan tegap wajar, "Kuning" = jalan pelan siap berhenti, "Merah" = berhenti total tanpa menyentuh teman depan.',
        'Variasikan perubahan warna secara tiba-tiba.',
        'Siswa yang tetap melaju saat "Merah" belajar berhenti sejenak dan mengecek jarak aman.',
        'Tutup dengan kaitan pada aturan antre makan dan tertib pulang ke asrama.',
      ],
      variasiSeru: 'Minta siswa pengawas piket bergantian memegang kartu warna.',
    },
  },
  {
    id: 'ib_peta_koordinasi_buta',
    kategori: 'Kepemimpinan',
    targetRhk: '6',
    data: {
      presetId: 'ib_peta_koordinasi_buta',
      kategori: 'Kepemimpinan',
      targetRhk: '6',
      judul: 'Navigasi Aman Tanpa Melihat',
      durasi: '12 Menit',
      jumlahPeserta: 'Berpasangan / Kelompok 3 Orang',
      tujuan: 'Menguji kepercayaan antara pemberi arahan dan pelaksana tugas dengan bahasa instruksi yang presisi.',
      alatBahan: 'Penutup mata bersih/kain bersih dan beberapa botol plastik kosong sebagai penanda jalur aman.',
      langkahPelaksanaan: [
        'Susun lintasan pendek sepanjang 5 meter dengan 4–5 botol plastik kosong sebagai batas jalur aman.',
        'Satu siswa menutup mata, satu rekan menjadi Pemandu Suara dari tepi garis.',
        'Pemandu memberi arahan terukur ("maju dua langkah pendek, geser kiri setengah langkah") tanpa menyentuh badan.',
        'Tukar peran setelah mencapai garis akhir lalu refleksikan pentingnya komunikasi jujur dan tenang.',
      ],
      variasiSeru: 'Gunakan aturan suara berbisik agar tiap tim fokus hanya pada suara pemandunya sendiri.',
    },
  },
  {
    id: 'ib_ceklist_siaga_30_detik',
    kategori: 'Kepemimpinan',
    targetRhk: '6',
    data: {
      presetId: 'ib_ceklist_siaga_30_detik',
      kategori: 'Kepemimpinan',
      targetRhk: '6',
      judul: 'Adu Cepat Kerapian & Cek Siap Regu',
      durasi: '6 Menit',
      jumlahPeserta: '10–40 Siswa',
      tujuan: 'Membangun kebiasaan mengecek kesiapan diri, atribut, dan peralatan sebelum bertugas atau apel.',
      alatBahan: 'Tanpa alat.',
      langkahPelaksanaan: [
        'Wali asuh menyebut 5 item pengecekan cepat: kerah baju, tali sepatu, kerapian rambut/jilbab, kebersihan kuku, dan buku catatan.',
        'Dalam 30 detik, tiap anggota regu saling memeriksa kerapian rekan di kanan-kirinya secara sopan.',
        'Ketua regu mengangkat tangan dan melapor lantang: "Regu [Nama] siap dan lengkap!" setelah memastikan seluruh anggota siap.',
        'Wali asuh memberi acungan jempol pada regu tercepat yang benar-benar rapi.',
      ],
      variasiSeru: 'Cocok dijadikan rutinitas pembuka sebelum keberangkatan upacara atau tugas lapangan.',
    },
  },
];

export function buildDefaultIceBreaking(rhk?: string): IceBreakingData {
  const matched =
    (rhk && rhk !== 'custom'
      ? ICE_BREAKING_PRESETS.find((item) => item.targetRhk === rhk)
      : undefined) || ICE_BREAKING_PRESETS[0];
  return {
    ...matched.data,
    langkahPelaksanaan: [...matched.data.langkahPelaksanaan],
  };
}

export function cloneIceBreakingData(data: IceBreakingData): IceBreakingData {
  return {
    ...data,
    langkahPelaksanaan: [...data.langkahPelaksanaan],
  };
}

export function getRandomIceBreakingPreset(
  kategoriOrAll?: string,
  excludeId?: string
): IceBreakingPresetItem {
  const pool =
    kategoriOrAll && kategoriOrAll !== 'all'
      ? ICE_BREAKING_PRESETS.filter((p) => p.kategori === kategoriOrAll)
      : ICE_BREAKING_PRESETS;
  const activePool = pool.length > 0 ? pool : ICE_BREAKING_PRESETS;
  const filtered =
    excludeId && activePool.length > 1
      ? activePool.filter((p) => p.id !== excludeId)
      : activePool;
  return filtered[Math.floor(Math.random() * filtered.length)] || activePool[0];
}
