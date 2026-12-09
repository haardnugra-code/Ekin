import { RppHarianData } from '../types';
import {
  RppHarianPresetItem,
  mkStage,
  mkStep,
  buildRppPresetFromSpec,
  RPP_PENDEKATAN_OPTIONS,
  RPP_WAKTU_OPTIONS,
  RPP_SASARAN_OPTIONS,
  RPP_DURASI_OPTIONS,
  RPP_METODE_EVALUASI_OPTIONS,
  RPP_GAYA_BAHASA_OPTIONS,
  RPP_VARIABEL_PRESET_BY_RHK,
  scaleRppDuration,
} from './rppHarianBuilder';
import { RPP_CATALOG_RHK_1_TO_3 } from './rppHarianCatalogA';
import { RPP_CATALOG_RHK_4_TO_6 } from './rppHarianCatalogB';
import { buildMateriFromRpp } from './rppMateriGenerator';
import { getOfficialRhkTitle } from './thousandCasesMatrix';

export type { RppHarianPresetItem };
export {
  RPP_PENDEKATAN_OPTIONS,
  RPP_WAKTU_OPTIONS,
  RPP_SASARAN_OPTIONS,
  RPP_DURASI_OPTIONS,
  RPP_METODE_EVALUASI_OPTIONS,
  RPP_GAYA_BAHASA_OPTIONS,
  RPP_VARIABEL_PRESET_BY_RHK,
  scaleRppDuration,
  buildMateriFromRpp,
};

const FLAGSHIP_RPP_PRESETS: RppHarianPresetItem[] = [
  {
    id: 'rpp_adab_sopan_santun',
    targetRhk: '3',
    label: 'Sopan Santun, 3 Kata Ajaib & Adab Berbicara Sehari-Hari',
    ringkasan: 'Membina kebiasaan mengucapkan tolong, maaf, terima kasih serta sikap santun kepada orang tua, guru, dan teman asrama.',
    sumberReferensi: 'Ki Hajar Dewantara (Taman Siswa) & Panduan Karakter Kemensos RI',
    pendekatanPembinaan: 'Gamifikasi & Tantangan Tim',
    data: {
      presetId: 'rpp_adab_sopan_santun',
      targetRhk: '3',
      sumberReferensi: 'Ki Hajar Dewantara (Taman Siswa) & Panduan Karakter Kemensos RI',
      pendekatanPembinaan: 'Gamifikasi & Tantangan Tim',
      waktuPelaksanaan: 'Sore di Aula / Lapangan',
      metodeEvaluasi: 'Observasi Kebiasaan Harian (3 Hari)',
      gayaBahasaRpp: 'Hangat & Kekeluargaan',
      durasiMenit: 60,
      tampilkanSkema: true,
      tampilkanBrainstorming: true,
      tampilkanGame: true,
      variabelKustom: [],
      topikPembinaan: 'Pembiasaan Sopan Santun, Adab Berbicara & Tiga Kata Ajaib',
      fokusAdabDanKehidupan: 'Pola perilaku santun, etika tutur kata, serta empati dalam kehidupan asrama',
      alokasiWaktu: "60 Menit (Sesi Sore / Malam Asrama)",
      sasaranPeserta: "Seluruh Peserta Didik Kamar Bina Asuh",
      tujuanPengasuhan:
        "Menumbuhkan kesadaran anak untuk menghormati orang lebih tua, menghargai sesama teman sekamar, dan membiasakan sikap rendah hati dalam pergaulan asrama sehari-hari.",
      tujuanPembelajaranTerukur:
        "Minimal 85% siswa mampu mempraktikkan ucapan 'Tolong, Maaf, Terima Kasih' secara tepat, mengetuk pintu sebelum masuk ruangan, serta menggunakan nada bicara tenang dalam simulasi peran.",
      skemaTahapan: [
        mkStage("Tahap 1", "Orientasi & Niat", "Doa pembuka & pengenalan tujuan pengasuhan", "10 Menit"),
        mkStage("Tahap 2", "Brainstorming", "Menggali contoh ucapan kasar vs santun di asrama", "12 Menit"),
        mkStage("Tahap 3", "Game Edukatif", "Estafet Kartu Situasi 3 Kata Ajaib", "18 Menit"),
        mkStage("Tahap 4", "Praktik Nyata", "Simulasi ketuk pintu, sapa guru & adab minta tolong", "12 Menit"),
        mkStage("Tahap 5", "Refleksi & Janji", "Evaluasi harian & komitmen bersama", "8 Menit")
      ],
      langkahKegiatan: [
        mkStep(
          "adab-1",
          "Tahap 1 (Orientasi)",
          "Salam Hangat & Penghubungan Tujuan Pengasuhan",
          "10 Menit",
          "Membuka sesi dengan salam, menyapa kondisi fisik siswa, dan menyampaikan tujuan mengapa sopan santun menjaga kenyamanan satu asrama.",
          "Duduk melingkar rapi, menjawab salam serentak, dan menyebutkan satu kebaikan yang ditemui hari ini.",
          "Seluruh peserta hadir duduk tertib dan menyimak tanpa menyela pembicaraan."
        ),
        mkStep(
          "adab-2",
          "Tahap 2 (Brainstorming)",
          "Curah Pendapat Masalah Bahasa & Perilaku Harian",
          "12 Menit",
          "Melempar pertanyaan pemantik tentang situasi nyata di ruang makan maupun lorong kamar, lalu mencatat jawaban siswa tanpa menghakimi.",
          "Berbagi pengalaman saat merasa tersinggung oleh ucapan kasar dan merumuskan ucapan pengganti yang menyejukkan.",
          "Tercatat minimal 4 contoh situasi sehari-hari dan 4 kalimat santun kesepakatan bersama."
        ),
        mkStep(
          "adab-3",
          "Tahap 3 (Permainan)",
          "Game Edukatif: Estafet Kartu Situasi & 3 Kata Ajaib",
          "18 Menit",
          "Memfasilitasi jalannya permainan antar regu kamar, membacakan kartu kasus singkat, dan memberi skor sikap santun.",
          "Berlomba secara sportif memeragakan respons cepat dengan intonasi lembut, kontak mata sopan, dan kata kunci tepat.",
          "Setiap regu menyelesaikan minimal 3 kartu skenario adab dengan ketepatan sikap minimal 80%."
        ),
        mkStep(
          "adab-4",
          "Tahap 4 (Praktik)",
          "Simulasi Adab Bertamu, Menyapa & Meminta Bantuan",
          "12 Menit",
          "Mencontohkan langsung cara mengetuk pintu 3 kali, mengucap permisi saat lewat di depan orang tua/guru, dan cara menerima teguran.",
          "Mempraktikkan berpasangan satu per satu dengan penuh kesungguhan tanpa bercanda berlebihan.",
          "100% siswa mampu melakukan simulasi ketuk pintu dan ungkapan permisi dengan postur hormat."
        ),
        mkStep(
          "adab-5",
          "Tahap 5 (Penutup)",
          "Evaluasi Terukur, Refleksi & Tindak Lanjut 24 Jam",
          "8 Menit",
          "Menyimpulkan poin kesepakatan adab, menempel papan pengingat harian, dan menutup dengan doa bersama.",
          "Menuliskan satu komitmen sopan santun yang akan diterapkan langsung mulai malam ini hingga esok sore.",
          "Terisinya catatan komitmen harian setiap anak untuk dipantau pada apel malam berikutnya."
        )
      ],
      brainstormingTopik: "Mengapa Kata Sederhana Mengubah Suasana Hati di Asrama?",
      brainstormingPemantik: [
        "Apa yang kalian rasakan ketika seseorang menyuruh kalian tanpa kata 'tolong' atau berterima kasih setelah dibantu?",
        "Di tempat mana saja di sekolah dan asrama kita paling sering lupa mengetuk pintu atau mengucapkan permisi?",
        "Bagaimana cara menegur teman yang keliru berbicara kasar tanpa mempermalukannya di depan orang banyak?"
      ],
      brainstormingPoinNilai: [
        "Ucapan 'Tolong', 'Maaf', dan 'Terima Kasih' adalah tanda kehormatan diri, bukan kelemahan.",
        "Nada bicara yang tenang menyelesaikan masalah lebih cepat daripada teriakan.",
        "Menghormati petugas dapur, kebersihan, guru, dan adik kelas sama mulianya."
      ],
      gameNama: "Estafet Kartu Situasi 'Cermin Budi Pekerti'",
      gameTujuan: "Melatih gerak refleks sopan santun, kontrol nada suara, dan kerja sama tim dalam situasi nyata asrama.",
      gameAlat: "Kartu situasi kertas warna, stopwatch/jam, dan papan skor sederhana.",
      gameAturanLangkah: [
        "Siswa dibagi menjadi 3–4 kelompok kecil berisi 4–5 orang per kelompok.",
        "Perwakilan pertama mengambil satu kartu situasi (misal: menumpahkan air di meja teman atau berpapasan dengan guru membawa buku berat).",
        "Dalam 20 detik, anggota kelompok wajib memeragakan tindakan yang benar disertai kalimat santun lengkap (Tolong/Maaf/Permisi/Terima Kasih).",
        "Kelompok pengamat memberi jempol penilaian atas tiga aspek: isi kalimat, nada suara, dan sikap tubuh.",
        "Regu dengan skor ketulusan dan ketertiban tertinggi menjadi Duta Adab Kamar selama satu pekan."
      ],
      evaluasiTerukur:
        "Observasi langsung selama 3 hari berikutnya di ruang makan, koridor kamar, dan kelas: frekuensi penggunaan 3 kata ajaib meningkat dan laporan konflik verbal kamar menurun.",
      catatanPersetujuan:
        "Disetujui untuk dilaksanakan sebagai panduan pembinaan harian terarah dan dilaporkan hasil capaiannya pada evaluasi mingguan sekolah."
    }
  },
  {
    id: "rpp_disiplin_belajar_akademik",
    targetRhk: "1",
    label: "Disiplin Belajar, Kerapian Seragam & Tanggung Jawab Kelas",
    ringkasan: "Menghubungkan tujuan disiplin pagi dengan langkah menyiapkan perlengkapan sekolah serta kebiasaan belajar fokus tanpa mencontek.",
    sumberReferensi: "Kemendikbudristek Penguatan Pendidikan Karakter & Permensos RI No. 8 Tahun 2022",
    pendekatanPembinaan: "Praktik Langsung & Simulasi",
    data: {
      presetId: "rpp_disiplin_belajar_akademik",
      targetRhk: "1",
      sumberReferensi: "Kemendikbudristek Penguatan Pendidikan Karakter & Permensos RI No. 8 Tahun 2022",
      pendekatanPembinaan: "Praktik Langsung & Simulasi",
      waktuPelaksanaan: "Malam Sebelum Belajar Mandiri",
      metodeEvaluasi: "Daftar Periksa Kamar & Apel Pagi",
      gayaBahasaRpp: "Hangat & Kekeluargaan",
      durasiMenit: 55,
      tampilkanSkema: true,
      tampilkanBrainstorming: true,
      tampilkanGame: true,
      variabelKustom: [],
      topikPembinaan: "Kemandirian Belajar Malam, Kejujuran Akademik & Siap Apel Pagi",
      fokusAdabDanKehidupan: "Tanggung jawab pribadi, integritas belajar, dan etos menuntut ilmu",
      alokasiWaktu: "55 Menit (Pembinaan Sore Pra-Belajar Malam)",
      sasaranPeserta: "Siswa Binaan Asrama Tingkat Sekolah Rakyat",
      tujuanPengasuhan:
        "Membentuk karakter anak yang mandiri menyiapkan keperluan sekolahnya sejak malam hari, jujur dalam mengerjakan tugas, dan tertib mengikuti jadwal pendidikan formal.",
      tujuanPembelajaranTerukur:
        "Minimal 90% siswa menyusun tas sekolah dan seragam lengkap sebelum pukul 21.00 WIB serta mampu memecah satu tugas belajar menjadi langkah kecil mandiri.",
      skemaTahapan: [
        mkStage("Tahap 1", "Cek Kesiapan", "Mengulas hambatan bangun & tugas kelas", "8 Menit"),
        mkStage("Tahap 2", "Brainstorming", "Membedah penyebab telat & lupa bawa buku", "12 Menit"),
        mkStage("Tahap 3", "Game Edukatif", "Lomba Cek Cepat Tas & Atribut Besok", "15 Menit"),
        mkStage("Tahap 4", "Susun Jadwal", "Praktik daftar periksa 5 menit sebelum tidur", "12 Menit"),
        mkStage("Tahap 5", "Komitmen Jujur", "Ikrar kerja mandiri & pantauan wali asuh", "8 Menit")
      ],
      langkahKegiatan: [
        mkStep(
          "belajar-1",
          "Tahap 1 (Pembukaan)",
          "Refleksi Kesiapan Sekolah Pekan Berjalan",
          "8 Menit",
          "Mengajak siswa mengingat kembali kejadian paling merepotkan saat berangkat sekolah pagi hari.",
          "Mengangkat tangan jujur bila pernah ketinggalan buku, dasi, atau mengantuk di jam belajar pertama.",
          "Minimal 3 hambatan utama pagi hari teridentifikasi langsung dari pengakuan siswa."
        ),
        mkStep(
          "belajar-2",
          "Tahap 2 (Brainstorming)",
          "Mengurai Akar Masalah Menunda Tugas & Atribut",
          "12 Menit",
          "Memandu diskusi kelompok tentang beda hasil antara menyiapkan barang malam hari versus pagi hari.",
          "Mengusulkan cara paling praktis menaruh jadwal pelajaran dan menggantung seragam di dalam lemari.",
          "Tersusun urutan kerja malam 3 langkah yang disetujui seluruh penghuni kamar."
        ),
        mkStep(
          "belajar-3",
          "Tahap 3 (Permainan)",
          "Game Edukatif: Misi 90 Detik Siap Sekolah",
          "15 Menit",
          "Memberi daftar acak jadwal hari Selasa/Rabu, lalu menghitung waktu tiap tim menyusun buku dan atribut lengkap.",
          "Bekerja cepat dan rapi mencocokkan buku paket, alat tulis, dan kelengkapan seragam tanpa tertukar.",
          "Seluruh kelompok mampu menyusun perlengkapan tepat sasaran di bawah 90 detik tanpa barang tercecer."
        ),
        mkStep(
          "belajar-4",
          "Tahap 4 (Pembiasaan)",
          "Praktik Fokus 25 Menit & Adab Bertanya ke Guru",
          "12 Menit",
          "Melatih sikap duduk tegak di meja belajar dan cara mengangkat tangan santun ketika menanyakan soal sulit.",
          "Mengerjakan satu latihan soal pendek secara mandiri penuh tanpa melirik jawaban teman sebelah.",
          "Minimal 85% siswa menyelesaikan latihan singkat dengan usaha sendiri dalam ketenangan."
        ),
        mkStep(
          "belajar-5",
          "Tahap 5 (Penutup)",
          "Penetapan Jadwal Pantau & Doa Ilmu Bermanfaat",
          "8 Menit",
          "Membagikan kartu periksa malam dan menutup sesi dengan penguatan motivasi.",
          "Menempel kartu daftar periksa di bagian dalam pintu lemari masing-masing.",
          "Semua lemari siswa memiliki kartu jadwal belajar dan kelengkapan seragam terpasang rapi."
        )
      ],
      brainstormingTopik: "Pagi Tenang Dimulai dari Kerapian Malam Hari",
      brainstormingPemantik: [
        "Mengapa menyalin pekerjaan rumah teman justru merugikan diri kita sendiri saat ujian tiba?",
        "Barang apa yang paling sering tertinggal saat terburu-buru keluar kamar pukul 06.30 pagi?",
        "Bagaimana cara mengingatkan teman sekamar agar tidak mengobrol ketika sudah masuk jam tidur?"
      ],
      brainstormingPoinNilai: [
        "Kejujuran dalam mengerjakan tugas membangun kecerdasan dan kepercayaan guru.",
        "Menyiapkan seragam dan tas sebelum tidur menghemat energi dan menjaga ketenangan pagi.",
        "Berani bertanya dengan santun adalah ciri pelajar yang ingin maju."
      ],
      gameNama: "Misi 90 Detik 'Siap Tempur Ilmu'",
      gameTujuan: "Mengasah ketelitian, ketertiban barang pribadi, dan kesigapan transisi sekolah.",
      gameAlat: "Tas sekolah, jadwal pelajaran tiruan, buku catatan, dasi, topi, dan stopwatch.",
      gameAturanLangkah: [
        "Setiap regu berdiri di depan meja masing-masing yang berisi berbagai buku dan atribut sekolah.",
        "Pembina menyebutkan hari tertentu (misalnya: Hari Senin Upacara & Pelajaran IPA-IPS).",
        "Dalam 90 detik, regu memilih barang yang benar, memasukkan ke tas dengan rapi, serta memasang atribut tanpa terbalik.",
        "Pengurangan poin berlaku jika ada barang salah masuk atau pakaian diletakkan kusut.",
        "Regu tercepat dan paling teliti memimpin yel-yel semangat belajar malam."
      ],
      evaluasiTerukur:
        "Pemeriksaan inspeksi pagi selama 5 hari berturut-turut menunjukkan nol keterlambatan apel kamar dan peningkatan ketuntasan tugas mandiri.",
      catatanPersetujuan:
        "Mendukung sasaran RHK 1 ketepatan mengikuti pendidikan formal dan pembinaan disiplin pelajar asrama."
    }
  },
  {
    id: "rpp_kemandirian_kebersihan_hidup",
    targetRhk: "2",
    label: "Kemandirian Kamar, Adab Makan & Kebersihan Sehari-Hari",
    ringkasan: "Membiasakan pola makan secukupnya tanpa sisa, antre tertib, merapikan kasur, mencuci peralatan makan, dan merawat barang pribadi.",
    sumberReferensi: "Kemenkes RI Pedoman PHBS Asrama & Standar Pengasuhan Anak Kemensos RI",
    pendekatanPembinaan: "Praktik Langsung & Simulasi",
    data: {
      presetId: "rpp_kemandirian_kebersihan_hidup",
      targetRhk: "2",
      sumberReferensi: "Kemenkes RI Pedoman PHBS Asrama & Standar Pengasuhan Anak Kemensos RI",
      pendekatanPembinaan: "Praktik Langsung & Simulasi",
      waktuPelaksanaan: "Akhir Pekan (Sabtu / Minggu)",
      metodeEvaluasi: "Unjuk Praktik Langsung di Tempat",
      gayaBahasaRpp: "Hangat & Kekeluargaan",
      durasiMenit: 60,
      tampilkanSkema: true,
      tampilkanBrainstorming: true,
      tampilkanGame: true,
      variabelKustom: [],
      topikPembinaan: "Bina Diri Asrama: Adab Ruang Makan, Kerapian Kamar & PHBS",
      fokusAdabDanKehidupan: "Kemandirian hidup harian, kebersihan diri, dan tanggung jawab fasilitas bersama",
      alokasiWaktu: "60 Menit (Sesi Akhir Pekan / Sore Asrama)",
      sasaranPeserta: "Seluruh Penghuni Blok Kamar Asrama",
      tujuanPengasuhan:
        "Menumbuhkan rasa memiliki terhadap lingkungan asrama melalui kebiasaan merawat diri, makan sehat secukupnya tanpa menyisakan nasi, dan menjaga kebersihan ruang bersama.",
      tujuanPembelajaranTerukur:
        "Siswa mampu merapikan tempat tidur dalam 3 menit, mencuci peralatan makan hingga kesat bersih, serta menerapkan urutan antre dan adab makan tanpa suara gaduh.",
      skemaTahapan: [
        mkStage("Tahap 1", "Peta Kebiasaan", "Mengamati kondisi kamar & ruang makan", "10 Menit"),
        mkStage("Tahap 2", "Brainstorming", "Diskusi adab makan & bahaya mubazir", "12 Menit"),
        mkStage("Tahap 3", "Game Edukatif", "Lomba Estafet Lipat Selimut & Pilah Barang", "18 Menit"),
        mkStage("Tahap 4", "Praktik Nyata", "Simulasi ambil lauk secukupnya & cuci piring", "12 Menit"),
        mkStage("Tahap 5", "Piket Terjadwal", "Pembagian tugas adil & inspeksi bintang", "8 Menit")
      ],
      langkahKegiatan: [
        mkStep(
          "mandiri-1",
          "Tahap 1 (Pengamatan)",
          "Sidak Ramah Kondisi Kamar & Meja Makan",
          "10 Menit",
          "Mengajak perwakilan siswa mengamati dua contoh kondisi meja/kasur rapi dan kurang rapi di asrama.",
          "Menyebutkan secara jujur hal apa yang membuat kamar terasa nyaman atau sebaliknya pengap.",
          "Siswa mampu menyebutkan minimal 3 ciri kamar sehat dan ruang makan bersih."
        ),
        mkStep(
          "mandiri-2",
          "Tahap 2 (Brainstorming)",
          "Curah Gagasan Adab Makan, Antre & Hemat Sumber Daya",
          "12 Menit",
          "Memantik diskusi tentang perjuangan petani menanam padi serta dampak membuang sisa nasi ke saluran air.",
          "Berpendapat mengenai porsi makan ideal dan cara menegur teman yang menyerobot antrean dengan baik.",
          "Disepakatinya 3 aturan emas ruang makan (antre tertib, ambil secukupnya, cuci sendiri)."
        ),
        mkStep(
          "mandiri-3",
          "Tahap 3 (Permainan)",
          "Game Edukatif: Raja Rapi Lemari & Estafet Lipat Cepat",
          "18 Menit",
          "Menyiapkan selimut, handuk, dan pakaian acak untuk tiap regu lalu menilai kerapian sudut lipatan.",
          "Melipat baju, handuk, dan merapikan bantal selimut secara bergantian dengan cermat dan kompak.",
          "Setiap siswa berhasil melipat 1 setel baju dan 1 selimut rata siku dalam waktu maksimal 2 menit."
        ),
        mkStep(
          "mandiri-4",
          "Tahap 4 (Praktik)",
          "Latihan Cuci Tangan 6 Langkah & Bersih Mandiri",
          "12 Menit",
          "Memandu langsung gerakan cuci tangan pakai sabun, penempatan label nama baju, serta pembersihan sisa tumpahan meja.",
          "Mempraktikkan langsung di wastafel dan rak sandal depan kamar hingga posisi sejajar rapi.",
          "100% sandal penghuni kamar tertata berpasangan di rak dan langkah cuci tangan dikuasai benar."
        ),
        mkStep(
          "mandiri-5",
          "Tahap 5 (Evaluasi)",
          "Penetapan Jadwal Piket Adil & Apresiasi Kebersihan",
          "8 Menit",
          "Membantu menyusun roda piket kamar mingguan agar beban merata dan menutup sesi dengan apresiasi.",
          "Menandatangani daftar piket kamar dan berjanji saling mengingatkan tanpa bertengkar.",
          "Terbitnya jadwal piket kamar terbaru dengan pembagian tugas pagi-sore yang seimbang."
        )
      ],
      brainstormingTopik: "Kamar Rapi Pikiran Jernih, Makan Cukup Hati Bersyukur",
      brainstormingPemantik: [
        "Apa dampak nyatanya bagi satu kamar kalau satu orang membiarkan handuk basah menumpuk di atas kasur?",
        "Mengapa mengambil makanan sedikit lalu menambah jika kurang jauh lebih bijak daripada mengambil penuh tapi bersisa?",
        "Bagaimana perasaan kita saat masuk ke toilet asrama yang bersih dibandingkan yang kotor tak disiram?"
      ],
      brainstormingPoinNilai: [
        "Kebersihan ruang bersama dimulai dari tanggung jawab atas barang dan sisa diri sendiri.",
        "Menghabiskan makanan adalah wujud syukur kepada Tuhan dan penghargaan bagi petugas dapur.",
        "Menjaga fasilitas air, listrik, dan kamar mandi berarti merawat rumah kedua kita bersama."
      ],
      gameNama: "Estafet Lipat Kilat & Tebak Label Bersih",
      gameTujuan: "Melatih keterampilan bina diri motorik halus, kerapian ruang pribadi, dan kerja sama kamar.",
      gameAlat: "Selimut asrama, kaus seragam, keranjang pakaian kotor, dan timer.",
      gameAturanLangkah: [
        "Tiap kamar menunjuk 4 peserta berbaris di depan meja tumpukan pakaian acak.",
        "Peserta ke-1 melipat seragam rapi, peserta ke-2 mengelompokkan baju kotor ke keranjang, peserta ke-3 merapikan selimut, peserta ke-4 menata sepatu sejajar.",
        "Penilaian utama adalah kerapian sudut lipatan dan ketepatan pemilahan, bukan semata cepat asal jadi.",
        "Kamar pemenang memperoleh Bintang Kamar Bersih di papan utama asrama."
      ],
      evaluasiTerukur:
        "Penurunan sisa makanan terbuang di bak ruang makan sebesar 70% dalam sepekan serta skor kerapian kamar pagi mencapai rata-rata baik.",
      catatanPersetujuan:
        "Ditetapkan sebagai panduan pembiasaan kemandirian makan, sandang, papan, dan PHBS penghuni asrama."
    }
  },
  {
    id: "rpp_emosi_empati_pergaulan",
    targetRhk: "4",
    label: "Mengelola Amarah, Empati Sosial & Anti-Perundungan",
    ringkasan: "Membekali anak cara meredakan marah tanpa memukul, membangun empati, dan menghentikan ejekan antar teman.",
    sumberReferensi: "Permendikbudristek No. 46 Tahun 2023 (PPKSP) & Daniel Goleman - Kecerdasan Emosional",
    pendekatanPembinaan: "Pendekatan Humanis & Pemulihan",
    data: {
      presetId: "rpp_emosi_empati_pergaulan",
      targetRhk: "4",
      sumberReferensi: "Permendikbudristek No. 46 Tahun 2023 (PPKSP) & Daniel Goleman - Kecerdasan Emosional",
      pendekatanPembinaan: "Pendekatan Humanis & Pemulihan",
      waktuPelaksanaan: "Sore di Aula / Lapangan",
      metodeEvaluasi: "Refleksi Teman Sebaya & Jurnal Harian",
      gayaBahasaRpp: "Hangat & Kekeluargaan",
      durasiMenit: 60,
      tampilkanSkema: true,
      tampilkanBrainstorming: true,
      tampilkanGame: true,
      variabelKustom: [],
      topikPembinaan: "Pengelolaan Emosi Sehat, Empati Sebaya & Pergaulan Inklusif",
      fokusAdabDanKehidupan: "Kecerdasan emosional, kesabaran, pengendalian lisan, dan persahabatan sehat",
      alokasiWaktu: "60 Menit (Lingkar Refleksi Sore Asrama)",
      sasaranPeserta: "Seluruh Siswa Binaan Lintas Kamar",
      tujuanPengasuhan:
        "Membantu anak mengenali perasaan sedih, rindu rumah, maupun kecewa sehingga mampu menyalurkannya secara aman tanpa menyakiti diri maupun teman.",
      tujuanPembelajaranTerukur:
        "Siswa mampu mempraktikkan teknik jeda napas tenang 5 detik saat marah, menyebutkan perbedaan bercanda sehat vs mengejek, dan merespons teman yang sedih dengan kalimat empati.",
      skemaTahapan: [
        mkStage("Tahap 1", "Cek Perasaan", "Kartu cuaca hati (cerah, mendung, badai)", "10 Menit"),
        mkStage("Tahap 2", "Brainstorming", "Membedakan candaan akrab vs perundungan", "15 Menit"),
        mkStage("Tahap 3", "Game Edukatif", "Detektif Empati & Pantomim Emosi", "15 Menit"),
        mkStage("Tahap 4", "Latihan Jeda", "Teknik Napas Balon 5-5 & Kalimat Aku", "12 Menit"),
        mkStage("Tahap 5", "Ikatan Damai", "Saling memaafkan & kotak curhat aman", "8 Menit")
      ],
      langkahKegiatan: [
        mkStep(
          "emosi-1",
          "Tahap 1 (Koneksi Hati)",
          "Pengecekan Cuaca Perasaan Hari Ini",
          "10 Menit",
          "Mengajak anak menunjuk simbol cuaca hati masing-masing hari ini tanpa memaksa bercerita di depan umum jika masih malu.",
          "Mengenali suasana batin dirinya (senang, lelah, rindu keluarga, atau kesal) dengan jujur.",
          "Seluruh peserta terlibat aktif mengenali kondisi emosinya pada awal kegiatan."
        ),
        mkStep(
          "emosi-2",
          "Tahap 2 (Brainstorming)",
          "Batas Tegas Bercanda Menyenangkan vs Menyakiti",
          "15 Menit",
          "Menulis dua kolom di papan: ciri candaan yang membuat semua tertawa versus ejekan fisik/nama orang tua yang melukai.",
          "Menyumbangkan pendapat mengenai hal-hal yang sebaiknya dihentikan di kamar agar semua merasa aman.",
          "Tercatat daftar 5 larangan ejekan kamar yang lahir dari suara anak sendiri."
        ),
        mkStep(
          "emosi-3",
          "Tahap 3 (Permainan)",
          "Game Edukatif: Tebak Ekspresi & Detektif Empati",
          "15 Menit",
          "Menampilkan skenario ekspresi wajah teman yang dikucilkan atau kalah lomba lalu menanyakan respons terbaik.",
          "Menebak emosi yang diperagakan dan berlomba mengucapkan kalimat penguat yang tulus kepada teman.",
          "Setiap anak mampu mengucapkan minimal 1 kalimat empati yang tulus tanpa menertawakan."
        ),
        mkStep(
          "emosi-4",
          "Tahap 4 (Keterampilan)",
          "Praktik Teknik 'Stop-Tarik Napas-Ucap Kalimat Aku'",
          "12 Menit",
          "Membimbing latihan menghirup napas 4 hitungan, tahan sejenak, hembuskan pelan, dan mengganti tuduhan dengan kalimat 'Aku merasa kecewa saat...'.",
          "Memeragakan dialog penyelesaian salah paham menggunakan suara datar dan tatapan tenang.",
          "Minimal 85% siswa mampu mengulang teknik jeda tenang dan pola 'Kalimat Aku' secara tepat."
        ),
        mkStep(
          "emosi-5",
          "Tahap 5 (Penguatan)",
          "Pembukaan Kotak Pesan Damai & Salam Persahabatan",
          "8 Menit",
          "Menunjukkan kotak curhat aman di ruang pengasuhan bagi anak yang rindu rumah atau butuh teman bicara.",
          "Berjabat tangan hangat dengan seluruh anggota kelompok sebelum kembali ke kamar.",
          "Terciptanya kesepakatan jalur aman melapor apabila terjadi gangguan psikologis atau perselisihan."
        )
      ],
      brainstormingTopik: "Kuat Bukan Karena Memukul, Hebat Karena Mampu Mengendalikan Diri",
      brainstormingPemantik: [
        "Kapan sebuah gurauan berubah menjadi perundungan meskipun pelakunya bilang 'cuma bercanda'?",
        "Apa hal positif yang boleh kita lakukan saat amarah naik agar tidak sampai melempar barang atau memukul?",
        "Jika ada teman sekamar yang menangis karena rindu ibunya, sikap apa yang paling membuatnya merasa ditemani?"
      ],
      brainstormingPoinNilai: [
        "Semua perasaan seperti marah dan sedih itu manusiawi, namun perilaku menyakiti orang lain tidak dibenarkan.",
        "Mengakui perasaan rindu atau kecewa kepada wali asuh lebih menenangkan daripada meledak.",
        "Asrama adalah keluarga kedua tempat setiap anak berhak merasa aman dari ejekan."
      ],
      gameNama: "Detektif Empati & Tantangan Kalimat Dingin",
      gameTujuan: "Membangun kepekaan membaca perasaan teman dan melatih respons kepala dingin saat diprovokasi.",
      gameAlat: "Kartu ekspresi emosi dan lembar skenario perselisihan ringan.",
      gameAturanLangkah: [
        "Satu relawan memeragakan situasi emosional tanpa suara (misal: duduk sedih di pojok atau kesal bukunya terinjak).",
        "Kelompok Detektif Empati menebak perasaan apa yang sedang dialami dan alasan kemungkinannya.",
        "Selanjutnya tiap kelompok menyusun satu tindakan pertolongan dan satu 'Kalimat Dingin' penenang suasana.",
        "Pembina memberi apresiasi pada solusi paling manusiawi dan bebas dari balasan kasar."
      ],
      evaluasiTerukur:
        "Catatan konseling bulanan menunjukkan menurunnya kasus pertengkaran fisik serta bertambahnya inisiatif siswa melaporkan perasaan rindu/stres lebih dini.",
      catatanPersetujuan:
        "Menjadi pedoman resmi pendampingan sosial-emosional dan pencegahan kekerasan di lingkungan asrama."
    }
  },
  {
    id: "rpp_keamanan_tata_tertib",
    targetRhk: "5",
    label: "Keselamatan Diri, Anti-Minggat, Anti-Rokok & Aturan Gawai",
    ringkasan: "Membina kesadaran menjaga keamanan diri, menjauhi rokok serta kabur dari asrama, dan etika keselamatan lingkungan.",
    sumberReferensi: "UNICEF Life Skills Education & Pedoman Sekolah Ramah Anak KemenPPPA",
    pendekatanPembinaan: "Lingkar Dialog & Refleksi",
    data: {
      presetId: "rpp_keamanan_tata_tertib",
      targetRhk: "5",
      sumberReferensi: "UNICEF Life Skills Education & Pedoman Sekolah Ramah Anak KemenPPPA",
      pendekatanPembinaan: "Lingkar Dialog & Refleksi",
      waktuPelaksanaan: "Malam Sebelum Belajar Mandiri",
      metodeEvaluasi: "Observasi Kebiasaan Harian (3 Hari)",
      gayaBahasaRpp: "Lugas & Operasional",
      durasiMenit: 55,
      tampilkanSkema: true,
      tampilkanBrainstorming: true,
      tampilkanGame: true,
      variabelKustom: [],
      topikPembinaan: "Kesadaran Keselamatan Diri, Taat Aturan & Berani Berkata Tidak",
      fokusAdabDanKehidupan: "Perlindungan diri, disiplin batasan aman, dan integritas menjaga amanah",
      alokasiWaktu: "55 Menit (Pembinaan Malam Keamanan Terpadu)",
      sasaranPeserta: "Seluruh Siswa Binaan Asrama",
      tujuanPengasuhan:
        "Menumbuhkan pemahaman dari kesadaran dalam diri anak bahwa aturan pagar, larangan rokok, batasan gawai, dan jam malam hadir semata untuk melindungi keselamatan masa depan mereka.",
      tujuanPembelajaranTerukur:
        "Siswa mampu menjelaskan minimal 3 risiko keselamatan keluar asrama tanpa izin, mempraktikkan cara menolak ajakan teman melanggar aturan, dan menguasai langkah evakuasi dasar.",
      skemaTahapan: [
        mkStage("Tahap 1", "Peta Zona Aman", "Mengenali batas aman & jalur darurat", "10 Menit"),
        mkStage("Tahap 2", "Brainstorming", "Mengapa aturan bukan untuk mengekang?", "12 Menit"),
        mkStage("Tahap 3", "Game Edukatif", "Simulasi 'Tolak Tegas Tanpa Bermusuhan'", "15 Menit"),
        mkStage("Tahap 4", "Tanggap Risiko", "Cek bahaya listrik, api & barang terlarang", "10 Menit"),
        mkStage("Tahap 5", "Ikrar Pelindung", "Komitmen saling menjaga keselamatan kamar", "8 Menit")
      ],
      langkahKegiatan: [
        mkStep(
          "aman-1",
          "Tahap 1 (Pengenalan)",
          "Membaca Peta Zona Aman dan Jalur Evakuasi Gedung",
          "10 Menit",
          "Menunjukkan area aman bebas beraktivitas, batas akses kamar malam, titik kumpul darurat, serta letak APAR/kotak P3K.",
          "Mengamati rute jalur keluar aman terdekat dari kamar masing-masing jika terjadi keadaan darurat.",
          "100% siswa mampu menunjuk letak titik kumpul lapangan dan rute aman keluar gedung."
        ),
        mkStep(
          "aman-2",
          "Tahap 2 (Brainstorming)",
          "Diskusi Terbuka: Melindungi Diri dari Ajakan Keliru",
          "12 Menit",
          "Mengajak siswa membandingkan alasan sesaat melompat pagar/merokok dengan dampak jangka panjang kesehatan dan kepercayaan keluarga.",
          "Mengungkapkan kekhawatiran atau tekanan teman sebaya bila diajak mencoba barang terlarang.",
          "Terpetakannya minimal 3 strategi menghindari ajakan negatif tanpa rasa takut dikucilkan."
        ),
        mkStep(
          "aman-3",
          "Tahap 3 (Permainan)",
          "Game Edukatif: Perisai Kawan 'Berani Bilang Tidak'",
          "15 Menit",
          "Membagikan kartu godaan (ajakan keluar malam beli jajan, sembunyikan HP, atau coba sebatang rokok) untuk diperagakan penolakannya.",
          "Berlatih menjawab tegas, ramah, dan segera mengalihkan ajakan menuju kegiatan aman atau melapor pengasuh.",
          "Setiap siswa mampu mempraktikkan 2 kalimat penolakan asertif yang tegas namun tetap bersahabat."
        ),
        mkStep(
          "aman-4",
          "Tahap 4 (Simulasi)",
          "Pemeriksaan Keamanan Listrik, Loker & Privasi Digital",
          "10 Menit",
          "Mencontohkan bahaya colokan listrik bertumpuk di kasur serta pentingnya mengunci lemari dan menjaga jejak foto teman.",
          "Memeriksa kembali kondisi kabel, jendela, dan gembok di kamar masing-masing.",
          "Nol kabel longgar di area ranjang dan seluruh kunci lemari berfungsi baik."
        ),
        mkStep(
          "aman-5",
          "Tahap 5 (Peneguhan)",
          "Peneguhan Prosedur Izin Resmi & Penutup",
          "8 Menit",
          "Menegaskan bahwa siswa yang butuh keluar atau menelpon rumah selalu bisa lewat prosedur izin resmi yang dibantu wali asuh.",
          "Mengikuti pengucapan komitmen menjaga nama baik diri, kamar, dan sekolah.",
          "Siswa memahami alur surat izin resmi tanpa ada lagi niat keluar diam-diam."
        )
      ],
      brainstormingTopik: "Aturan Ada Sebagai Pagar Pelindung Masa Depan Kita",
      brainstormingPemantik: [
        "Apa bedanya teman sejati yang melindungi masa depan kita dengan teman yang mengajak melanggar aturan diam-diam?",
        "Bahaya apa saja yang mengintai seorang anak jika nekat keluar kompleks asrama sendirian di malam hari?",
        "Bagaimana cara yang aman menyampaikan kepada wali asuh jika ada barang mencurigakan di kamar tanpa dicap tukang adu?"
      ],
      brainstormingPoinNilai: [
        "Berani berkata tidak kepada pelanggaran adalah tanda kedewasaan dan kepemimpinan diri.",
        "Keselamatan fisik dan martabat teman sekamar jauh lebih bernilai daripada tantangan sesaat.",
        "Melaporkan ancaman keselamatan adalah tindakan kepedulian dan keberanian."
      ],
      gameNama: "Tantangan Asertif 'Perisai Kawan Aman'",
      gameTujuan: "Melatih ketegasan menolak ajakan berbahaya seperti merokok, kabur malam, atau penyalahgunaan gawai.",
      gameAlat: "Kartu skenario tekanan teman sebaya dan bel waktu 15 detik.",
      gameAturanLangkah: [
        "Dua siswa maju: satu memerankan teman yang membujuk melanggar aturan (dengan ucapan umum seperti 'ayo sebentar saja, tidak ketahuan'), satu lagi sebagai Pembela Diri.",
        "Pembela Diri harus merespons dalam maksimal 15 detik dengan langkah: tatap tenang, tolak tegas tanpa menghina, tawarkan alternatif aman, dan tinggalkan lokasi.",
        "Teman-teman penonton memberi tepuk tangan apresiasi setiap keberhasilan penolakan yang elegan dan tidak terpancing emosi."
      ],
      evaluasiTerukur:
        "Nol pelanggaran keluar asrama tanpa izin dan rokok dalam evaluasi bulanan, disertai peningkatan ketertiban penitipan gawai dan kabel kamar.",
      catatanPersetujuan:
        "Disahkan sebagai materi pembinaan preventif keamanan dan tata tertib siswa Sekolah Rakyat."
    }
  },
  {
    id: "rpp_kepemimpinan_tugas_khusus",
    targetRhk: "6",
    label: "Kepemimpinan Harian, Etika Tugas Khusus & Keterampilan Hidup",
    ringkasan: "Melatih kemampuan memimpin barisan kamar, menjaga etika saat kegiatan luar/penugasan khusus, dan komunikasi laporan rapi.",
    sumberReferensi: "SOP Penugasan Kepala Sekolah Sentra Budi Perkasa & Modul Kepemimpinan Pelajar",
    pendekatanPembinaan: "Kepemimpinan & Proyek Lapangan",
    data: {
      presetId: "rpp_kepemimpinan_tugas_khusus",
      targetRhk: "6",
      sumberReferensi: "SOP Penugasan Kepala Sekolah Sentra Budi Perkasa & Modul Kepemimpinan Pelajar",
      pendekatanPembinaan: "Kepemimpinan & Proyek Lapangan",
      waktuPelaksanaan: "Pagi Sebelum Apel Sekolah",
      metodeEvaluasi: "Laporan Serah Terima Ketua Kamar",
      gayaBahasaRpp: "Semi-Formal Kedinasan",
      durasiMenit: 60,
      tampilkanSkema: true,
      tampilkanBrainstorming: true,
      tampilkanGame: true,
      variabelKustom: [],
      topikPembinaan: "Kepemimpinan Amanah, Ketelitian Tugas & Kecakapan Hidup Modern",
      fokusAdabDanKehidupan: "Tanggung jawab kepemimpinan, keselamatan kerja lapangan, dan kerja sama tim",
      alokasiWaktu: "60 Menit (Sesi Penguatan Karakter & Keterampilan)",
      sasaranPeserta: "Ketua Kamar, Petugas Piket & Siswa Binaan Terpilih",
      tujuanPengasuhan:
        "Menyiapkan peserta didik menjadi pribadi yang teliti menjalankan amanah tugas pimpinan, adil dalam memimpin teman, dan peka menjaga keselamatan lingkungan bersama.",
      tujuanPembelajaranTerukur:
        "Siswa mampu menyusun daftar periksa tugas sederhana berurutan 5 langkah, memimpin diskusi singkat 3 menit dengan adil, dan menyampaikan laporan lisan runtut.",
      skemaTahapan: [
        mkStage("Tahap 1", "Panggil Amanah", "Memahami makna tugas sebagai kepercayaan", "8 Menit"),
        mkStage("Tahap 2", "Brainstorming", "Ciri pemimpin adil vs pemimpin egois", "12 Menit"),
        mkStage("Tahap 3", "Game Edukatif", "Estafet Komando Buta & Misi Ketelitian", "18 Menit"),
        mkStage("Tahap 4", "Susun Rencana", "Latihan membagi tugas piket & dokumentasi", "12 Menit"),
        mkStage("Tahap 5", "Laporan Singkat", "Simulasi lapor hasil ke wali asuh/kepsek", "10 Menit")
      ],
      langkahKegiatan: [
        mkStep(
          "pimpin-1",
          "Tahap 1 (Pembukaan)",
          "Refleksi Makna Kepercayaan & Tugas Bersama",
          "8 Menit",
          "Mengapresiasi peran kecil anak seperti petugas piket, pengibar bendera, hingga pembantu dokumentasi acara sekolah.",
          "Menceritakan satu tugas yang paling berkesan pernah mereka jalankan di sekolah atau asrama.",
          "Siswa mampu menyebutkan minimal 2 alasan mengapa tugas kecil sekalipun berdampak bagi orang banyak."
        ),
        mkStep(
          "pimpin-2",
          "Tahap 2 (Brainstorming)",
          "Membedah Sikap Pemimpin Adil dan Ketelitian Lapangan",
          "12 Menit",
          "Mengajak diskusi tentang pentingnya rencana langkah sebelum bekerja, mulai dari pra-persiapan hingga evaluasi akhir.",
          "Merumuskan daftar sikap pemimpin kamar yang disenangi (mendengarkan, ikut bekerja, tidak membentak).",
          "Tersusunnya 5 prinsip kepemimpinan ramah anak yang disepakati bersama."
        ),
        mkStep(
          "pimpin-3",
          "Tahap 3 (Permainan)",
          "Game Edukatif: Misi Rute Aman & Estafet Ketelitian",
          "18 Menit",
          "Mengatur lintasan rintangan sederhana di halaman dimana satu pemimpin memandu rekannya dengan arahan jelas, santun, dan terukur.",
          "Menjalankan instruksi langkah demi langkah secara tepat tanpa panik maupun saling menyalahkan saat terjadi kekeliruan.",
          "Seluruh tim mencapai titik akhir lintasan dengan selamat serta mampu mengevaluasi komunikasi mereka."
        ),
        mkStep(
          "pimpin-4",
          "Tahap 4 (Kecakapan)",
          "Latihan Pencatatan Fakta & Pelaporan Santun",
          "12 Menit",
          "Membimbing cara melaporkan kegiatan secara urut: siapa bertugas, apa langkahnya, kendala apa yang ditemui, dan apa tindak lanjutnya.",
          "Menuliskan catatan singkat hasil permainan tim dalam 4 poin padat dan menyampaikannya secara lisan.",
          "Setiap kelompok mempresentasikan laporan singkat berdurasi 2 menit dengan runtut."
        ),
        mkStep(
          "pimpin-5",
          "Tahap 5 (Penutup)",
          "Apresiasi & Pengesahan Rencana Aksi Pekanan",
          "10 Menit",
          "Menyimpulkan hasil pembelajaran dan memfasilitasi pengesahan rencana aksi kegiatan kamar pekan depan.",
          "Menyiapkan laporan mini yang siap diajukan dan diketahui oleh pembina serta pimpinan sekolah.",
          "Tersusunnya rencana kegiatan pekanan lengkap dengan penanggung jawab per tahapan."
        )
      ],
      brainstormingTopik: "Memimpin Dengan Keteladanan, Bekerja Dengan Ketelitian",
      brainstormingPemantik: [
        "Mengapa seorang pemimpin tim wajib ikut turun membantu tugas sebelum menyuruh teman-temannya?",
        "Apa risiko yang muncul di lapangan bila kita langsung bekerja atau menerbangkan alat tanpa pemeriksaan awal?",
        "Bagaimana cara menyampaikan laporan kekurangan atau kesalahan agar diterima baik oleh pimpinan dan kawan?"
      ],
      brainstormingPoinNilai: [
        "Kepemimpinan sejati dimulai dari kemampuan melayani dan menjadi teladan disiplin.",
        "Ketelitian pra-pelaksanaan mencegah kecelakaan dan kegagalan tugas di lapangan.",
        "Pelaporan jujur serta terstruktur memudahkan perbaikan bagi seluruh lingkungan sekolah."
      ],
      gameNama: "Estafet Pandu Aman & Laporan Kilat",
      gameTujuan: "Melatih komunikasi instruksi terarah, kepercayaan antar anggota tim, dan ketelitian kerja bertahap.",
      gameAlat: "Penutup mata kain bersih, beberapa kerucut/botol penanda aman, dan papan tulis kecil.",
      gameAturanLangkah: [
        "Tim beranggotakan 3 orang: 1 Pemandu Suara, 1 Pelaksana (mata tertutup aman), 1 Pencatat Hasil.",
        "Pemandu memberi arahan langkah terukur ('maju dua langkah pelan, geser kanan satu langkah') melewati jalur aman tanpa menyentuh rintangan.",
        "Pemandu dilarang berteriak marah; komunikasi harus tenang, jelas, dan memberi semangat.",
        "Setelah sampai garis akhir, Pencatat menyusun 3 kalimat laporan keberhasilan dan membacakannya dengan sopan."
      ],
      evaluasiTerukur:
        "Ketua kamar dan petugas piket mampu memimpin briefing pagi 3 menit secara tertib serta menyusun catatan serah terima kegiatan tepat waktu.",
      catatanPersetujuan:
        "Diajukan untuk mendukung penguatan kecakapan kepemimpinan siswa dan tertib pelaksanaan tugas kedinasan sekolah."
    }
  }
];

export const RPP_HARIAN_PRESETS: RppHarianPresetItem[] = [
  ...FLAGSHIP_RPP_PRESETS.map((preset) => ({
    ...preset,
    data: {
      ...preset.data,
      tampilkanMateri: preset.data.tampilkanMateri ?? true,
      materiAjar: preset.data.materiAjar || buildMateriFromRpp(preset.data),
    },
  })),
  ...RPP_CATALOG_RHK_1_TO_3.map(buildRppPresetFromSpec),
  ...RPP_CATALOG_RHK_4_TO_6.map(buildRppPresetFromSpec),
];

export function cloneRppData(source: RppHarianData): RppHarianData {
  const mat = source.materiAjar || buildMateriFromRpp(source);
  return {
    ...source,
    tampilkanMateri: source.tampilkanMateri ?? true,
    skemaTahapan: source.skemaTahapan.map((s) => ({ ...s })),
    langkahKegiatan: source.langkahKegiatan.map((l) => ({ ...l })),
    brainstormingPemantik: [...source.brainstormingPemantik],
    brainstormingPoinNilai: [...source.brainstormingPoinNilai],
    gameAturanLangkah: [...source.gameAturanLangkah],
    variabelKustom: Array.isArray(source.variabelKustom)
      ? source.variabelKustom.map((v) => ({ ...v }))
      : [],
    materiAjar: {
      ...mat,
      poinIntiMateri: [...mat.poinIntiMateri],
      contohNyataDialog: mat.contohNyataDialog.map((c) => ({ ...c })),
    },
  };
}

export function pickBestRppPresetForRhk(
  rhk: string,
  subtitle?: string,
  customTitle?: string
): RppHarianPresetItem {
  const pool =
    rhk && rhk !== 'custom' && rhk !== 'all'
      ? RPP_HARIAN_PRESETS.filter((item) => item.targetRhk === rhk)
      : RPP_HARIAN_PRESETS;
  const activePool = pool.length > 0 ? pool : RPP_HARIAN_PRESETS;

  const queryText = `${subtitle || ''} ${customTitle || ''}`
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ');
  const tokens = queryText
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !['siswa', 'anak', 'peserta', 'didik', 'asrama', 'tidak', 'dengan', 'untuk', 'dalam'].includes(w));

  if (tokens.length === 0) {
    return activePool[0];
  }

  let bestPreset = activePool[0];
  let bestScore = -1;
  for (const item of activePool) {
    const haystack = `${item.label} ${item.ringkasan} ${item.data.fokusAdabDanKehidupan} ${item.data.brainstormingTopik}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (haystack.includes(tok)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestPreset = item;
    }
  }
  return bestPreset;
}

export function buildDefaultRppHarian(
  rhk: string,
  subtitle?: string,
  customOrJudul?: string
): RppHarianData {
  const safeRhk = rhk || '1';
  const officialRhkJudul = getOfficialRhkTitle(safeRhk, customOrJudul);
  const matched = pickBestRppPresetForRhk(safeRhk, subtitle, customOrJudul);
  const cloned = cloneRppData(matched.data);
  const cleanSubtitle = subtitle
    ? subtitle.replace(/^Opsi\s+\d+:\s*/i, '').trim()
    : '';

  cloned.targetRhk = safeRhk;
  cloned.judulRhk = officialRhkJudul;

  if (safeRhk === 'custom' && customOrJudul && customOrJudul.trim().length > 2) {
    cloned.topikPembinaan =
      cleanSubtitle && cleanSubtitle.length > 4
        ? `${customOrJudul.trim()} — ${cleanSubtitle}`
        : customOrJudul.trim();
  } else if (cleanSubtitle && cleanSubtitle.length > 4) {
    cloned.topikPembinaan = `${matched.label} — ${cleanSubtitle}`;
  } else {
    cloned.topikPembinaan = `${matched.label} (${officialRhkJudul})`;
  }

  cloned.materiAjar = buildMateriFromRpp(cloned);
  return cloned;
}

export function syncRppWithInputs(
  currentRpp: RppHarianData | undefined,
  rhk: string,
  customOrJudul?: string,
  subtitle?: string,
  forceRebuild: boolean = false
): RppHarianData {
  const safeRhk = rhk || '1';
  const officialRhkJudul = getOfficialRhkTitle(safeRhk, customOrJudul);

  if (!currentRpp || forceRebuild || (safeRhk !== 'custom' && currentRpp.targetRhk !== safeRhk)) {
    return buildDefaultRppHarian(safeRhk, subtitle, customOrJudul);
  }

  const next = cloneRppData(currentRpp);
  next.targetRhk = safeRhk;

  if (safeRhk === 'custom' && next.judulRhk !== officialRhkJudul) {
    const cleanSubtitle = subtitle
      ? subtitle.replace(/^Opsi\s+\d+:\s*/i, '').trim()
      : '';
    next.judulRhk = officialRhkJudul;
    next.topikPembinaan =
      cleanSubtitle && cleanSubtitle.length > 4
        ? `${officialRhkJudul} — ${cleanSubtitle}`
        : officialRhkJudul;
    next.materiAjar = buildMateriFromRpp(next);
  } else {
    next.judulRhk = officialRhkJudul;
  }

  return next;
}

export function getRandomRppPreset(rhk?: string, excludeId?: string): RppHarianPresetItem {
  const pool =
    rhk && rhk !== 'all' && rhk !== 'custom'
      ? RPP_HARIAN_PRESETS.filter((item) => item.targetRhk === rhk)
      : RPP_HARIAN_PRESETS;
  const activePool = pool.length > 0 ? pool : RPP_HARIAN_PRESETS;
  const filtered =
    excludeId && activePool.length > 1
      ? activePool.filter((item) => item.id !== excludeId)
      : activePool;
  return filtered[Math.floor(Math.random() * filtered.length)] || activePool[0];
}

export function applyRppVariablePresetForRhk(cur: RppHarianData, rhk: string): RppHarianData {
  const rec = RPP_VARIABEL_PRESET_BY_RHK[rhk] || RPP_VARIABEL_PRESET_BY_RHK['1'];
  const scaled = scaleRppDuration(cur, rec.durasiMenit, rec.waktu);
  return {
    ...scaled,
    targetRhk: rhk,
    judulRhk: getOfficialRhkTitle(rhk, cur.judulRhk),
    pendekatanPembinaan: rec.pendekatan,
    metodeEvaluasi: rec.metodeEvaluasi,
    sasaranPeserta: rec.sasaran,
    sumberReferensi: cur.sumberReferensi || rec.referensiUtama,
  };
}
