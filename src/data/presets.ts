import { DailyPreset, RhkCategory } from "../types";
import { expandRhkDataToThousandCases, OFFICIAL_RHK_TITLES } from "./thousandCasesMatrix";
export { TRAINING_MODULES } from "./trainingModules";

export const DEFAULT_DASAR_HUKUM = `Keputusan Sekretaris Jenderal Nomor 1111/1/HM.01.03/4/2026 tentang Perubahan Kedua atas Keputusan Sekretaris Jenderal Nomor 425/1/HM.01.03/2/2026 tentang Penetapan Tenaga Kependidikan di Sekolah Rakyat Tahun Ajaran 2025/2026.`;

export const DASAR_HUKUM_LIST = [
  "Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional.",
  "Undang-Undang Nomor 35 Tahun 2014 tentang Perlindungan Anak.",
  "Undang-Undang Nomor 11 Tahun 2009 tentang Kesejahteraan Sosial.",
  "Peraturan Menteri Sosial Republik Indonesia Nomor 8 Tahun 2022 tentang Tata Naskah Dinas di Lingkungan Kementerian Sosial.",
  "Peraturan Presiden tentang Penyelenggaraan Sekolah Rakyat.",
  "Pedoman Operasional Penyelenggaraan Sekolah Rakyat.",
  "Tata Tertib Sekolah Rakyat.",
  "Informasi Jabatan Penata Layanan Operasional (Wali Asuh)."
];

export const DASAR_PELAKSANAAN_LIST = [
  "Instruksi Presiden Republik Indonesia Nomor 8 Tahun 2025 tentang Optimalisasi Pelaksanaan Pengentasan Kemiskinan dan Penghapusan Kemiskinan Ekstrem.",
  "Keputusan Menteri Sosial Republik Indonesia Nomor 49/HUK/2025 tentang Tim Formatur Penyelenggaraan Sekolah Rakyat.",
  "Keputusan Menteri Sosial Republik Indonesia Nomor 110/HUK/2025 tentang Perlengkapan Penyelenggaraan Sekolah Rakyat.",
  "Peraturan Menteri Sosial Republik Indonesia Nomor 7 Tahun 2025 tentang Organisasi dan Tata Kerja Sekolah Rakyat.",
  "Pedoman Operasional Pengelolaan Asrama Sekolah Rakyat Tahun 2025.",
  "Peraturan internal dan tata tertib Sekolah Rakyat yang berlaku."
];

export const DAILY_PRESETS: Record<string, DailyPreset> = {
  tidak_mau_sekolah: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Siswa menolak berangkat ke kelas di pagi hari (mogok sekolah / school refusal), mengunci diri di kamar asrama, dan mengeluhkan keengganan mengikuti pelajaran akibat kecemasan akademik maupun adaptasi sosial di kelas.",
    solusi: "Melakukan pendekatan konseling empatik pagi hari (Motivational Interviewing & CBT), mengidentifikasi akar penyebab penolakan sekolah bersama wali kelas (Psikologi Pendidikan & Pedagogi), memberikan penguatan bertahap (graded exposure), serta mengantar siswa hingga masuk ke ruang kelas sesuai standar kinerja Pekerja Sosial."
  },
  atribut_tidak_lengkap: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Ditemukan siswa yang berangkat sekolah dengan atribut seragam tidak lengkap (tidak memakai topi, dasi, ikat pinggang hitam, kaos kaki sesuai ketentuan, atau papan nama) saat apel pagi di asrama.",
    solusi: "Melaksanakan inspeksi kerapian seragam pagi sebelum berangkat sekolah, menerapkan metode Self-Management Checklist (Bandura) & Behavioral Modification (Kazdin) perlengkapan seragam di lemari sejak malam hari, serta membina kesadaran disiplin tata tertib sekolah."
  },
  tidak_mau_upacara: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Siswa menolak atau bersembunyi di kamar asrama/UKS karena tidak mau mengikuti upacara bendera hari Senin dengan alasan malas berdiri lama dan kurang memahami pentingnya upacara kebangsaan.",
    solusi: "Melakukan pendekatan persuasif dan psikoedukasi wawasan kebangsaan (Civic Pedagogy), memastikan kesiapan fisiologis sarapan dan hidrasi siswa (Kesehatan Masyarakat), mendampingi langsung siswa menuju barisan peleton, serta memberikan penguatan positif (Positive Reinforcement) atas kepatuhan mengikuti upacara."
  },
  tidak_mau_makan: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa menolak makan pada jam makan asrama (tidak mau makan / mogok makan), membiarkan porsi makanan utuh, atau hanya memilih jajanan ringan sehingga berisiko mengalami penurunan daya tahan tubuh dan kekurangan gizi.",
    solusi: "Melakukan asesmen biopsikososial penyebab penolakan makan (Model Biopsikososial Engel & Ilmu Gizi Kesehatan Masyarakat), mendampingi siswa makan secara hangat di ruang makan komunal (Task-Centered Model), memberikan edukasi gizi seimbang, serta berkoordinasi dengan petugas dapur/kesehatan asrama."
  },
  baju_hilang: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa melaporkan pakaian seragam atau baju hariannya hilang/tertukar di area jemuran dan lemari kamar asrama akibat belum tertib memberi label nama serta lupa mengangkat jemuran tepat waktu.",
    solusi: "Melakukan penelusuran bersama di area jemuran dan kamar asrama, menerapkan sistem pelabelan nama permanen (Name Tagging System) pada seluruh pakaian siswa, menetapkan jadwal angkat jemuran sore, serta melatih kemandirian pengelolaan barang pribadi berbasis Task-Centered Casework (Reid & Epstein) dan Behavioral Chaining (ADL)."
  },
  shalat: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    permasalahan: "Siswa kerap terlambat mengikuti shalat berjamaah di musala/masjid asrama dan menunjukkan kecenderungan menunda-nunda panggilan azan.",
    solusi: "Melakukan pembiasaan dan bimbingan spiritual secara konsisten melalui metode Social Group Work (Toseland & Rivas) dan Teori Perkembangan Moral (Kohlberg), pendampingan langsung menjelang waktu shalat, motivasi keagamaan, serta penjadwalan piket pengingat shalat."
  },
  mengaji: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    permasalahan: "Beberapa siswa belum lancar membaca Al-Qur'an/Iqro dan merasa kurang percaya diri saat kegiatan mengaji bersama di asrama.",
    solusi: "Menerapkan bimbingan mengaji secara privat/kelompok kecil (Peer Tutoring & Vygotsky Scaffolding) dengan metode iqro/tajwid yang suportif, serta memberikan penguatan positif (Positive Reinforcement) untuk meningkatkan self-efficacy spiritual siswa."
  },
  cuci: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa masih menumpuk pakaian kotor dan bergantung pada orang lain atau pengasuh dalam hal mencuci serta merawat pakaian pribadinya.",
    solusi: "Melakukan pendampingan dan pelatihan kecakapan hidup (Activities of Daily Living / ADL) cara mencuci, memeras, serta menjemur pakaian dengan benar melalui metode demonstrasi bertahap (Forward Chaining & Task-Centered Model) hingga siswa mandiri."
  },
  kamar: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa kurang peduli terhadap kerapian tempat tidur, membiarkan barang berserakan, dan enggan melaksanakan piket kebersihan kamar.",
    solusi: "Mengimplementasikan jadwal piket harian berbasis Task-Centered Casework & Ilmu Kesehatan Lingkungan (PHBS), mengajarkan teknik penataan kamar ergonomis, serta menerapkan kontrol sosial positif kelompok (Group Contingency) di asrama."
  },
  belajar: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Siswa mengalami kesulitan mengelola waktu belajar malam, mudah terdistraksi, dan bingung menyelesaikan tugas/PR sekolah.",
    solusi: "Menyediakan ekosistem belajar kondusif (Ecological Systems Theory Bronfenbrenner), memberikan metode scaffolding kognitif (Vygotsky) saat mengerjakan tugas, serta melatih manajemen waktu belajar harian (Pomodoro & Self-Regulated Learning)."
  },
  keseharian: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa sering bangun terlambat di pagi hari yang berdampak pada ketergesaan persiapan sekolah dan terlewatnya jam piket pagi.",
    solusi: "Melakukan pengaturan higienitas tidur malam (Sleep Hygiene & Neurosains Ritme Sirkadian), digital detox malam hari, pendampingan bangun pagi dengan komunikasi empatik Peksos, serta pembentukan habituasi kemandirian pagi (ADL)."
  },
  hygiene: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa belum terbiasa menjaga kebersihan diri (mandi tidak teratur, lupa sikat gigi, kurang memperhatikan penampilan rapi).",
    solusi: "Memberikan psikoedukasi kesehatan diri dan Perilaku Hidup Bersih Sehat (PHBS Kesehatan Masyarakat), menyusun ceklis perawatan diri harian (Self-Monitoring ADL), serta memberikan motivasi positif untuk meningkatkan harga diri siswa."
  },
  sosialisasi: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    permasalahan: "Siswa kerap terlibat kesalahpahaman saat berinteraksi dengan sesama teman asrama karena nada bicara kasar atau candaan melampaui batas.",
    solusi: "Melakukan intervensi Pekerjaan Sosial dengan Kelompok (Social Group Work), melatih keterampilan komunikasi asertif nir-kekerasan (Non-Violent Communication), dan menginternalisasi norma sosiologis kehidupan berasrama."
  },
  upacara: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Siswa asrama menunjukkan kecenderungan kurang fokus, mengobrol di barisan, dan beberapa atribut seragam upacara (topi/dasi) belum tertib saat upacara bendera.",
    solusi: "Melakukan pengawalan langsung peleton barisan, menerapkan modifikasi perilaku kedisiplinan (Behavioral Modification), menginspeksi kelengkapan atribut seragam, serta menanamkan nilai nasionalisme dan kepatuhan tata upacara bendera."
  },
  upacara_phbn: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Siswa kurang menghayati makna historis momentum peringatan hari besar nasional dan cenderung pasif saat mengikuti prosesi upacara kenegaraan.",
    solusi: "Memberikan psikoedukasi wawasan kebangsaan dan pedagogi sejarah nasional, memandu sikap khidmat saat mengheningkan cipta dan pengibaran Sang Merah Putih, serta menumbuhkan kebanggaan identitas sosial sebagai pelajar Sekolah Rakyat."
  },
  upacara_petugas: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    permasalahan: "Siswa yang ditunjuk menjadi petugas upacara (pemimpin upacara, pengibar bendera, pembaca UUD 1945) mengalami kegugupan (stage fright) dan keraguan tempo baris-berbaris.",
    solusi: "Melakukan gladi bersih simulasi intensif (Behavioral Rehearsal), melatih teknik pernapasan regulasi otonom dan restrukturisasi kognitif (CBT) untuk meredakan kecemasan panggung, serta membangun self-efficacy (Bandura) tim petugas."
  },
  kunjungan_ortu: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    permasalahan: "Orang tua berkunjung ke asrama untuk mengetahui perkembangan belajar dan penyesuaian perilaku anak, di mana siswa sempat mengalami kecemasan perpisahan (separation anxiety) dan perbedaan persepsi pola asuh antara keluarga dan asrama.",
    solusi: "Melaksanakan bimbingan kasus keluarga (Family Casework & Family Systems Theory Bowen), memaparkan catatan perkembangan anak secara objektif dengan pendekatan Person-in-Environment (PIE), serta menyepakati penyelarasan pola asuh (Parenting Alignment) demi keberfungsian sosial anak."
  },
  kesehatan_anak: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    permasalahan: "Siswa asrama mengalami keluhan kesehatan fisik (demam/pusing/kelelahan psikosomatis) serta belum optimal dalam menerapkan pola hidup bersih, sehat, dan higiene mandiri.",
    solusi: "Memberikan pertolongan pertama dan observasi tanda vital di ruang UKS, menerapkan intervensi dukungan biopsikososial (Biopsychosocial Model Engel & Health Advocacy), berkoordinasi dengan tenaga medis/Puskesmas, serta mengedukasi PHBS."
  },
  konsultasi_perkembangan: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    permasalahan: "Dibutuhkan penyelarasan evaluasi perkembangan belajar, kemandirian harian (ADL), serta dinamika emosional anak antara lingkungan asrama dan ekspektasi orang tua siswa.",
    solusi: "Mengadakan sesi konsultasi tatap muka menggunakan teknik komunikasi terapeutik OARS (Motivational Interviewing), memaparkan rekam jejak pengasuhan berbasis bukti (Evidence-Based Social Work), menyusun kontrak perilaku bersama (Behavioral Contract), dan merumuskan tindak lanjut pengasuhan terintegrasi."
  },

  // ============================================================================
  // 20 TEMPLATE RHK KHUSUS: BANGUN TIDUR, SHOLAT, MAKAN, MINGGAT/BOLOS ASRAMA & MEROKOK
  // Lengkap dengan Variasi Permasalahan, Solusi Teori Peksos & Mekanisme Pelaksanaan (Tahap 1-5)
  // ============================================================================

  // --- KATEGORI 1: PERMASALAHAN BANGUN TIDUR (TEMPLATE RHK 2) ---
  tpl_bangun_1: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 1: Sulit Bangun Pagi & Tidur Kembali Saat Dibangunkan Subuh",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 1] Siswa sangat sulit dibangunkan pada pukul 04.30 WIB menjelang waktu subuh, sering menarik selimut kembali dan tertidur lagi setelah wali asuh berlalu ke kamar berikutnya, sehingga berdampak pada keterlambatan mandi pagi, terlewatnya piket kamar, serta ketergesaan saat bersiap berangkat sekolah.",
    solusi: "Menerapkan intervensi Pekerjaan Sosial berbasis Task-Centered Model (Reid & Epstein), Behavioral Activation, serta Neurosains Ritme Sirkadian (Sleep Hygiene). Mekanisme yang dilakukan: (1) Deteksi & Asesmen Awal: Memetakan pola jam tidur malam dan riwayat kelelahan fisik siswa; (2) Pendekatan & Pembangungan Bertahap: Melakukan pembangungan langsung secara humanis (menyapa nama, menyalakan lampu kamar, membuka ventilasi udara segar) dan memastikan siswa duduk tegak hingga kesadaran pulih penuh; (3) Tindakan Intervensi & Pembiasaan ADL: Membimbing siswa langsung menuju kamar mandi untuk berwudhu/cuci muka dan merapikan tempat tidur dalam 3 menit pertama; (4) Kontrak Perilaku & Sistem Buddy: Menetapkan teman sekamar sebagai Wake-Up Buddy serta menerapkan jam wajib matikan lampu (lights-out) pukul 21.30 WIB; (5) Monitoring & Evaluasi: Mencatat ketepatan waktu bangun pagi pada Kartu Kendali Kemandirian (ADL Logbook) selama 14 hari berturut-turut.",
    mekanisme: [
      "1. Deteksi & Asesmen Awal: Mengidentifikasi penyebab sulit bangun pagi (jam tidur larut, kelelahan fisik, atau adaptasi ritme sirkadian).",
      "2. Pendekatan Pembangungan Bertahap: Membangunkan secara persuasif pukul 04.30 WIB, menyalakan lampu kamar, dan memastikan siswa duduk serta berdiri meninggalkan kasur.",
      "3. Tindakan Intervensi ADL Pagi: Mengarahkan siswa langsung mencuci muka/berwudhu dan menerapkan aturan '2 Menit Merapikan Tempat Tidur'.",
      "4. Kontrak Perilaku & Sleep Hygiene: Menetapkan disiplin tidur malam pukul 21.30 WIB serta menunjuk teman sekamar sebagai pendamping bangun pagi (Wake-Up Buddy).",
      "5. Monitoring & Evaluasi Harian: Mengevaluasi grafik ketepatan bangun pagi pada buku log kemandirian asrama disertai penguatan positif (Positive Reinforcement)."
    ]
  },
  tpl_bangun_2: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 2: Kesiangan Persiapan Sekolah Akibat Begadang Mengobrol di Kamar",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 2] Beberapa siswa dalam satu kamar bangun kesiangan melewati pukul 05.30 WIB dan tampak mengantuk berat saat apel pagi akibat begadang mengobrol serta bercanda larut malam hingga lewat pukul 23.00 WIB setelah jam lampu dipadamkan.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Social Group Work (Toseland & Rivas), Modifikasi Perilaku Komunal (Group Contingency), dan Kesehatan Tidur Remaja. Mekanisme yang dilakukan: (1) Inspeksi & Identifikasi: Melakukan patroli jam malam pukul 21.30–22.00 WIB dan mengidentifikasi kelompok kamar yang masih mengobrol; (2) Konseling Kelompok Kamar: Mengadakan briefing reflektif pagi hari mengenai dampak kurang tidur terhadap penurunan konsentrasi otak dan kesiapan sekolah; (3) Rekayasa Lingkungan Tidur: Menetapkan aturan Zona Hening Malam (Quiet Hours) pukul 21.30 WIB, penertiban perangkat elektronik/gawai, dan pengawasan ketua kamar; (4) Kontrak Disiplin Kolektif: Menyusun kesepakatan kamar untuk saling mengingatkan tidur tepat waktu dan bangun serentak pukul 04.30 WIB; (5) Evaluasi & Apresiasi: Memberikan poin penghargaan 'Kamar Disiplin Pagi' pada evaluasi mingguan asrama.",
    mekanisme: [
      "1. Patroli & Deteksi Jam Malam: Memeriksa ketertiban jam tidur asrama pukul 21.30 WIB untuk mencegah aktivitas begadang dan mengobrol larut malam.",
      "2. Konseling Kelompok (Social Group Work): Memberikan edukasi neurosains tidur mengenai dampak begadang terhadap memori belajar dan kebugaran fisik.",
      "3. Rekayasa Lingkungan (Quiet Hours): Memberlakukan pemadaman lampu utama pukul 21.30 WIB dan penitipan gawai di loker wali asuh.",
      "4. Kontrak Perilaku Kamar (Group Contingency): Melibatkan ketua kamar untuk memimpin doa tidur malam dan membangunkan anggota kamar pukul 04.30 WIB.",
      "5. Evaluasi & Penguatan Positif: Memantau kesiapan apel pagi pukul 06.15 WIB dan memberikan apresiasi bagi kamar yang nihil keterlambatan."
    ]
  },
  tpl_bangun_3: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 3: Menolak Bangun Pagi karena Kelelahan Fisik & Keluhan Psikosomatis",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 3] Siswa menolak bangun dari tempat tidur di pagi hari dengan keluhan badan pegal, pusing ringan, dan merasa tidak berenergi (lethargy/psikosomatis pagi) akibat belum terbiasa dengan jadwal kegiatan fisik dan akademik asrama yang padat.",
    solusi: "Mengintegrasikan pendekatan Model Biopsikososial Pekerjaan Sosial (Engel), Komunikasi Terapeutik OARS, dan Manajemen Kebugaran Fisik (Kesehatan Masyarakat). Mekanisme yang dilakukan: (1) Pemeriksaan Fisik & Tanda Vital: Memeriksa suhu tubuh dan kondisi fisik siswa di kamar untuk memastikan ada/tidaknya demam atau gangguan medis; (2) Komunikasi Empatik OARS: Mendengarkan keluhan kelelahan siswa tanpa menghakimi sambil memberikan motivasi afirmatif pagi hari; (3) Aktivasi Fisik Ringan: Membimbing peregangan otot ringan (morning stretching), minum air putih hangat, dan menghirup udara pagi di teras asrama; (4) Penataan Manajemen Energi: Menyesuaikan jadwal istirahat siang (power nap 20 menit) dan asupan multivitamin bersama petugas UKS; (5) Pemantauan Berkelanjutan: Memantau vitalitas siswa hingga jam keberangkatan sekolah.",
    mekanisme: [
      "1. Pemeriksaan Biologis Awal: Mengecek suhu tubuh dan tanda vital siswa di tempat tidur guna membedakan sakit medis dengan kelelahan adaptasi.",
      "2. Pendekatan Terapeutik OARS: Melakukan dialog empatik untuk memvalidasi rasa lelah siswa sekaligus membangkitkan motivasi pagi.",
      "3. Aktivasi Fisiologis Bertahap: Memandu siswa minum air hangat, melakukan peregangan ringan (stretching), dan mandi pagi menyegarkan.",
      "4. Koordinasi Gizi & UKS: Memberikan suplemen multivitamin serta mengatur jadwal istirahat sore yang seimbang.",
      "5. Monitoring Keberfungsian Harian: Memastikan siswa mengikuti sarapan pagi dan berangkat ke kelas dalam kondisi bugar."
    ]
  },
  tpl_bangun_4: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 4: Bangun Terlambat hingga Mengabaikan Merapikan Kasur & Piket Pagi",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 4] Siswa bangun terlambat menjelang pukul 06.00 WIB sehingga langsung bergegas mandi dan berangkat sarapan dengan meninggalkan kasur dalam keadaan berantakan, sprei terlepas, selimut tidak dilipat, serta mengabaikan jadwal piket menyapu kamar.",
    solusi: "Menerapkan metode Behavioral Chaining (Skinner), Self-Management ADL, dan Task-Centered Casework. Mekanisme yang dilakukan: (1) Observasi & Peneguran Konstruktif: Memeriksa kondisi kamar pukul 06.00 WIB dan mendokumentasikan tempat tidur yang belum dirapikan; (2) Demonstrasi & Modeling: Membimbing siswa mempraktikkan rantai perilaku pagi secara berurutan (Bangun Pukul 04.30 → Lipat Selimut & Kencangkan Sprei → Mandi → Piket Kamar); (3) Visualisasi Rutinitas: Menempelkan Poster Alur Pagi Mandiri di dinding kamar dan jadwal rotasi piket harian; (4) Pelaksanaan Konsekuensi Edukatif: Mengarahkan siswa merapikan kembali tempat tidurnya sebelum apel keberangkatan sekolah; (5) Inspeksi & Evaluasi Harian: Melakukan penilaian kerapian kamar setiap pagi pukul 06.30 WIB bersama ketua kamar.",
    mekanisme: [
      "1. Inspeksi Kamar Pagi: Melakukan pengecekan kerapian tempat tidur dan kebersihan lantai kamar setiap pukul 06.00 WIB.",
      "2. Pelatihan Behavioral Chaining: Melatih urutan kebiasaan bangun tidur (merapikan bantal, melipat selimut, mengencangkan sprei sebelum keluar kamar).",
      "3. Penerapan Visual Checklist: Memasang daftar periksa (checklist) piket pagi di pintu kamar yang diparaf oleh ketua kamar dan wali asuh.",
      "4. Konsekuensi Edukatif Restoratif: Mewajibkan siswa yang meninggalkan kasur berantakan untuk menata ulang kasurnya secara rapi.",
      "5. Evaluasi Mingguan ADL: Memberikan umpan balik kemajuan kemandirian merawat kamar pada rapat evaluasi akhir pekan."
    ]
  },

  // --- KATEGORI 2: PERMASALAHAN SHOLAT & IBADAH (TEMPLATE RHK 3) ---
  tpl_sholat_1: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 1: Terlambat & Menunda-nunda Sholat Fardhu Berjamaah di Musala",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 1] Siswa kerap menunda-nunda panggilan azan, masih bersantai atau mengobrol di kamar saat jamaah sudah mulai iqamah, sehingga sering terlambat (masbuq) mengikuti sholat fardhu berjamaah di musala/masjid asrama.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Social Group Work (Toseland & Rivas), Teori Perkembangan Moral-Spiritual (Kohlberg & Fowler), serta Positive Behavioral Support. Mekanisme yang dilakukan: (1) Pengingat Pra-Azan (Early Prompting): Mengaktifkan lonceng/pengingat persiapan ibadah 15 menit sebelum masuk waktu sholat fardhu; (2) Pendampingan Langsung (Therapeutic Presence): Wali asuh berkeliling menyapa kamar untuk memastikan seluruh siswa telah berwudhu dan bergerak menuju musala sebelum azan berkumandang; (3) Bimbingan Rohani & Refleksi: Memberikan kultum singkat mengenai keutamaan sholat tepat waktu sebagai fondasi disiplin hidup dan ketenangan jiwa; (4) Penunjukan Penggerak Ibadah Sebaya: Membentuk piket Muazin dan Duta Ibadah Kamar untuk mengajak teman sekamar berangkat bersama; (5) Pencatatan & Evaluasi: Memantau presensi sholat berjamaah lima waktu dalam buku jurnal pembinaan spiritual asrama.",
    mekanisme: [
      "1. Early Prompting (Persiapan 15 Menit Sebelum Azan): Mengingatkan siswa menghentikan aktivitas kamar dan segera mengambil air wudhu.",
      "2. Pendampingan Mobilitas ke Musala: Wali asuh memandu pergerakan siswa dari lorong kamar menuju musala asrama secara tertib.",
      "3. Internalisasi Nilai Spiritual: Menyampaikan motivasi keagamaan dialogis pasca-sholat mengenai makna disiplin waktu ibadah.",
      "4. Pemberdayaan Sebaya (Peer Leadership): Menjadwalkan giliran muazin dan koordinator ibadah di setiap kamar asrama.",
      "5. Monitoring Presensi Ibadah: Mencatat kehadiran sholat berjamaah harian dan memberikan apresiasi bagi siswa yang konsisten tepat waktu."
    ]
  },
  tpl_sholat_2: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 2: Bersembunyi di Kamar / Kamar Mandi Saat Waktu Sholat Berjamaah",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 2] Ditemukan siswa yang sengaja bersembunyi di dalam lemari/kamar mandi atau pura-pura tidur sakit saat waktu sholat Maghrib, Isya, dan Subuh berjamaah agar tidak ikut ke musala asrama.",
    solusi: "Mengaplikasikan pendekatan Casework Individual (Motivational Interviewing), Konseling Spiritual Humanistik, dan Pengawasan Ekologis Asrama (Ecological Perspective). Mekanisme yang dilakukan: (1) Sweeping & Penjemputan Persuasif: Melakukan pemeriksaan menyeluruh ke seluruh kamar dan area kamar mandi saat jamaah berkumpul, serta mengajak siswa secara santun tanpa kekerasan verbal; (2) Asesmen Akar Penghindaran: Menggali secara empatik alasan siswa menghindar (apakah karena belum hafal bacaan sholat, malu, kelelahan, atau belum terbiasa sholat di rumah); (3) Bimbingan Privat Ibadah: Memberikan pendampingan khusus tata cara wudhu dan bacaan sholat bagi siswa yang belum lancar agar tumbuh rasa percaya diri; (4) Penguncian Kamar Selama Jam Ibadah: Menetapkan SOP penguncian pintu kamar tidur selama pelaksanaan sholat berjamaah di musala; (5) Kontrak Perilaku & Pendampingan: Memasangkan siswa dengan mentor sebaya untuk berangkat ke musala bersama-sama.",
    mekanisme: [
      "1. Penyisiran Kamar (Sweeping Humanis): Memeriksa kamar tidur dan kamar mandi menjelang iqamah serta mengajak siswa ke musala secara persuasif.",
      "2. Asesmen Diagnostik Spiritual: Melakukan wawancara empatik (Motivational Interviewing) untuk mengetahui hambatan siswa mengikuti sholat berjamaah.",
      "3. Bimbingan Praktik Sholat (Scaffolding): Membimbing bacaan dan gerakan sholat secara personal tanpa mempermalukan siswa di depan teman.",
      "4. Penataan SOP Lingkungan: Mengunci pintu kamar asrama selama jam sholat berjamaah berlangsung agar seluruh siswa terfokus di musala.",
      "5. Evaluasi & Kontrak Perilaku: Menyepakati target kehadiran sholat berjamaah 5 waktu yang dipantau bersama wali asuh."
    ]
  },
  tpl_sholat_3: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 3: Kurang Tertib Gerakan/Bacaan Sholat & Bercanda di Shaf Belakang",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 3] Saat pelaksanaan sholat berjamaah di musala asrama, beberapa siswa di shaf paling belakang terlihat bercanda, saling menyenggol teman, terburu-buru dalam gerakan ruku'/sujud (tidak tuma'ninah), serta belum fasih melafalkan bacaan sholat.",
    solusi: "Menerapkan metode Pedagogi Keagamaan Terapan, Modeling & Coaching Ibadah, serta Pengaturan Dinamika Kelompok (Social Group Work). Mekanisme yang dilakukan: (1) Penataan Shaf Strategis: Mengatur posisi shaf dengan menempatkan wali asuh atau siswa senior yang tertib di sela-sela shaf belakang untuk menjaga kekhusyukan; (2) Edukasi Adab Masjid & Tuma'ninah: Memberikan pembinaan khusus seusai sholat mengenai adab menghadap Tuhan dan pentingnya tuma'ninah (ketenangan gerakan) dalam sholat; (3) Klinik Praktik Ibadah (Tahsin Sholat): Menyelenggarakan sesi praktik gerakan dan bacaan sholat yang benar dalam kelompok kecil; (4) Refleksi & Muhasabah Singkat: Memandu dzikir dan doa bersama dengan suara teduh untuk melatih regulasi diri dan kefokusan spiritual; (5) Evaluasi Berkala: Melakukan observasi ketertiban shaf dan peningkatan kualitas ibadah siswa setiap pekan.",
    mekanisme: [
      "1. Rekayasa Penataan Shaf: Menempatkan pendamping/wali asuh di barisan shaf belakang untuk mencegah siswa mengobrol atau bercanda saat sholat.",
      "2. Pembinaan Adab & Tuma'ninah: Menjelaskan makna filosofis dan adab kekhusyukan gerakan sholat secara komunikatif seusai salam.",
      "3. Praktik Bengkel Sholat (Hands-on Coaching): Membimbing ketepatan takbir, ruku', i'tidal, dan sujud serta hafalan bacaan sholat dalam kelompok kecil.",
      "4. Pembiasaan Dzikir Penenang: Memimpin wirid dan doa singkat pasca-sholat untuk melatih ketenangan emosi dan fokus spiritual.",
      "5. Evaluasi Kualitas Ibadah: Memberikan umpan balik positif atas perubahan sikap siswa yang semakin khusyuk dan tertib di musala."
    ]
  },
  tpl_sholat_4: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 4: Enggan Bangun Sholat Subuh Berjamaah & Pasif Mengaji/Tadarus",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 4] Siswa menunjukkan keengganan bangun untuk melaksanakan sholat Subuh berjamaah serta cenderung pasif, mengantuk, atau menghindar saat sesi tadarus Al-Qur'an/Iqro ba'da Subuh dan ba'da Maghrib karena merasa belum lancar membaca huruf hijaiyah.",
    solusi: "Mengintegrasikan pendekatan Scaffolding Vygotsky, Peer Tutoring (Tutor Sebaya), dan Penguatan Efikasi Diri Spiritual (Bandura Self-Efficacy). Mekanisme yang dilakukan: (1) Pendampingan Bangun & Wudhu Subuh: Membangunkan siswa pukul 04.30 WIB dengan pendekatan hangat dan memastikan siswa berwudhu dengan air segar agar kantuk hilang; (2) Pemetaan Kemampuan Mengaji (Placement Test): Mengelompokkan siswa berdasarkan tingkat kelancaran bacaan (kelompok Iqro dasar, tahsin, dan tadarus Al-Qur'an) agar siswa tidak merasa minder; (3) Bimbingan Halaqah Kelompok Kecil: Melaksanakan bimbingan membaca Iqro/Al-Qur'an secara sabar dengan metode tutor sebaya dan bimbingan wali asuh; (4) Afirmasi & Penguatan Positif: Memberikan pujian tulus atas setiap halaman/ayat yang berhasil dibaca siswa; (5) Evaluasi Kartu Prestasi Mengaji: Mencatat progres kenaikan halaman Iqro/juz Al-Qur'an secara rutin setiap hari.",
    mekanisme: [
      "1. Pendampingan Wudhu & Sholat Subuh: Memastikan siswa bangun pukul 04.30 WIB, berwudhu secara tertib, dan mengikuti sholat Subuh berjamaah.",
      "2. Asesmen Tingkat Literasi Qur'ani: Memetakan kemampuan bacaan siswa (Iqro Jilid 1-6 atau Al-Qur'an) secara privat tanpa menimbulkan rasa malu.",
      "3. Halaqah & Peer Tutoring: Membagi siswa ke dalam kelompok belajar mengaji kecil (5-6 siswa) dengan pendampingan tutor sebaya dan wali asuh.",
      "4. Penguatan Motivasi (Positive Reinforcement): Memberikan apresiasi perkembangan bacaan dan menumbuhkan rasa percaya diri siswa.",
      "5. Pencatatan Kartu Kendali Mengaji: Memonitor kelancaran bacaan dan kehadiran tadarus ba'da Maghrib & Subuh setiap hari."
    ]
  },

  // --- KATEGORI 3: PERMASALAHAN MAKAN (TEMPLATE RHK 2) ---
  tpl_makan_1: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 1: Mogok Makan / Menolak Makan di Ruang Makan Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 1] Siswa menolak hadir atau mogok makan pada jadwal makan di ruang makan asrama, membiarkan porsi nasi dan lauk di nampan tetap utuh karena kehilangan nafsu makan akibat rindu rumah (homesick), stres adaptasi, atau keluhan lambung, sehingga berisiko mengalami lemas dan hipoglikemia.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Model Biopsikososial (Engel), Task-Centered Casework (Reid & Epstein), serta Ilmu Gizi & Kesehatan Masyarakat. Mekanisme yang dilakukan: (1) Deteksi & Asesmen Biopsikososial: Memeriksa kehadiran siswa di ruang makan dan menggali penyebab mogok makan (apakah ada mual/nyeri lambung atau kesedihan emosional); (2) Pendampingan Makan Terapeutik: Wali asuh duduk menemani siswa secara hangat di meja makan, membangun suasana kekeluargaan yang nyaman, dan menyuapi/membujuk makan sedikit demi sedikit (porsi kecil tapi sering); (3) Penyesuaian Menu & Koordinasi Dapur/UKS: Menyajikan makanan hangat bertekstur lembut (bubur/sup hangat) serta memberikan teh manis hangat bila siswa tampak lemas; (4) Edukasi Kesehatan Tubuh: Menjelaskan secara komunikatif pentingnya asupan energi bagi kesehatan lambung dan konsentrasi belajar; (5) Monitoring Asupan Gizi: Memantau ketuntasan makan siswa pada jam makan berikutnya hingga nafsu makan pulih normal.",
    mekanisme: [
      "1. Deteksi & Asesmen Biopsikososial: Mengidentifikasi siswa yang tidak mengambil jatah makan dan memeriksa kondisi fisik (lambung/mulut) serta kondisi emosinya.",
      "2. Pendampingan Makan Suportif: Menemani siswa makan di ruang makan dengan komunikasi hangat tanpa paksaan yang menekan.",
      "3. Modifikasi Porsi & Koordinasi Dapur: Memberikan porsi makan bertahap dalam kondisi hangat atau menu alternatif lembut bekerja sama dengan petugas dapur.",
      "4. Psikoedukasi Gizi & Kesehatan: Mengedukasi siswa mengenai fungsi nutrisi bagi daya tahan tubuh dan pencegahan penyakit maag.",
      "5. Monitoring Log Gizi Harian: Mencatat perkembangan porsi makan siswa selama 7 hari serta berkoordinasi dengan petugas UKS."
    ]
  },
  tpl_makan_2: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 2: Pilih-Pilih Makanan (Picky Eater) & Menolak Konsumsi Sayur/Lauk Bergizi",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 2] Siswa menunjukkan perilaku sangat pemilih makanan (picky eater) saat jam makan asrama, secara konsisten menyisihkan atau menolak memakan sayuran hijau, ikan, maupun tempe/tahu, dan hanya mau makan nasi dengan kuah atau kerupuk sehingga asupan protein dan mikronutrien tidak tercukupi.",
    solusi: "Menerapkan teknik Gradual Exposure (Psikologi Perilaku), Psikoedukasi Pedoman Gizi Seimbang (Isi Piringku Kemenkes RI), serta Modeling Komunal. Mekanisme yang dilakukan: (1) Pemetaan Preferensi & Hambatan Sensorik: Mengidentifikasi jenis sayur/lauk yang ditolak siswa beserta alasannya (tekstur, aroma, atau belum pernah mencoba di rumah); (2) Pengenalan Bertahap (Gradual Exposure): Membimbing siswa mencicipi porsi kecil sayur dan protein (1-2 sendok makan) yang dipadukan dengan lauk yang disukai; (3) Role Modeling & Dukungan Sebaya: Wali asuh makan bersama siswa di ruang makan untuk memberi contoh kenikmatan mengonsumsi sayur dan lauk bergizi; (4) Edukasi Visual 'Isi Piringku': Menjelaskan manfaat protein dan vitamin sayuran untuk pertumbuhan tinggi badan, kekuatan fisik, dan kecerdasan; (5) Penguatan Positif: Memberikan apresiasi verbal setiap kali siswa berhasil menghabiskan porsi sayur dan lauk di nampannya.",
    mekanisme: [
      "1. Asesmen Pola Makan (Dietary History): Memetakan kebiasaan makan siswa dari rumah dan jenis makanan bergizi yang sering dihindari.",
      "2. Teknik Gradual Exposure: Memperkenalkan porsi kecil sayuran dan protein secara bertahap tanpa menimbulkan trauma makan.",
      "3. Role Modeling Ruang Makan: Wali asuh dan teman sebaya makan bersama-sama untuk menciptakan iklim sosial positif terhadap menu sehat.",
      "4. Edukasi Gizi Seimbang: Menyampaikan materi ringan tentang manfaat sayur, ikan, dan protein nabati bagi pertumbuhan remaja.",
      "5. Evaluasi & Apresiasi Habituasi: Memantau peningkatan variasi makanan yang dikonsumsi siswa setiap pekan."
    ]
  },
  tpl_makan_3: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 3: Menyisakan/Membuang Makanan & Lebih Memilih Jajanan Instan",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 3] Siswa sering mengambil porsi nasi dan lauk berlebihan namun tidak dihabiskan dan dibuang ke tempat sampah sisa makanan (food waste), karena perutnya sudah kenyang mengonsumsi mi instan atau jajanan ringan berpengawet sebelum jam makan utama asrama.",
    solusi: "Mengaplikasikan metode Behavioral Modification (Kazdin), Pengendalian Lingkungan Pangan (Ecological Control), dan Pembinaan Karakter Syukur & Anti-Mubazir. Mekanisme yang dilakukan: (1) Audit & Pengawasan Ruang Makan: Memantau antrean pengambilan porsi makan dan tempat pembuangan sisa makanan di ruang makan; (2) Pembatasan Jam Jajan (Feeding Schedule Regulation): Menetapkan aturan larangan mengonsumsi jajanan kemasan/mi instan minimal 2 jam sebelum jadwal makan pagi, siang, dan malam; (3) Bimbingan Pengambilan Porsi Terukur: Membimbing siswa mengambil porsi nasi dan lauk secukupnya terlebih dahulu (boleh menambah bila habis) agar tidak ada makanan terbuang; (4) Edukasi Keamanan Pangan & Etika Syukur: Memberikan pemahaman tentang bahaya zat aditif jajanan berlebih serta nilai menghargai rezeki makanan; (5) Monitoring Kebersihan Nampan: Melakukan gerakan 'Nampan Bersih Tanpa Sisa' yang diawasi oleh piket ruang makan.",
    mekanisme: [
      "1. Observasi Ruang Makan: Mengawasi porsi pengambilan makanan dan mendata siswa yang sering membuang sisa makanan.",
      "2. Regulasi Jadwal Jajan & Uang Saku: Melarang konsumsi makanan ringan/instan menjelang jam makan utama asrama.",
      "3. Kebijakan Porsi Terukur: Mengarahkan siswa mengambil porsi sesuai kapasitas lambung dan menghabiskan seluruh makanan di nampan.",
      "4. Psikoedukasi Gizi & Nilai Moral: Mengedukasi dampak buruk konsumsi MSG/jajanan instan berlebih serta menanamkan rasa syukur.",
      "5. Gerakan Nampan Bersih: Memeriksa ketuntasan makan sebelum siswa mencuci nampan/piring di area pencucian."
    ]
  },
  tpl_makan_4: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 4: Tidak Tertib Antre Makan, Berebut Lauk & Lupa Mencuci Alat Makan",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 4] Saat jam makan di ruang makan komunal asrama, ditemukan siswa yang menyerobot antrean pengambilan makanan, mengambil jatah lauk melebihi ketentuan hingga teman di belakang tidak kebagian, serta meninggalkan nampan/piring kotor di meja tanpa dicuci.",
    solusi: "Menerapkan intervensi Pekerjaan Sosial berbasis Social Group Work, Pelatihan Kemandirian ADL (Behavioral Chaining), dan Internalisasi Norma Keadilan Sosial. Mekanisme yang dilakukan: (1) Penertiban Barisan Antrean: Mengatur sistem antrean makan bergilir per kelompok kamar dengan pengawasan wali asuh dan petugas piket makan; (2) Pembagian Porsi Berkeadilan: Menugaskan petugas piket/dapur membagikan porsi lauk utama secara merata agar setiap siswa mendapatkan hak gizi yang sama; (3) Pembiasaan Adab Makan Komunal: Memimpin doa bersama sebelum dan sesudah makan serta melatih etika makan tenang tanpa gaduh; (4) Pelatihan Rantai Mandiri Pasca-Makan: Mewajibkan alur 'Makan Tuntas → Buang Tulang/Sisa → Cuci Nampan & Gelas Sendiri → Susun di Rak Pengering'; (5) Evaluasi Ketertiban: Memberikan teguran edukatif dan kewajiban piket tambahan bagi siswa yang meninggalkan piring kotor di meja.",
    mekanisme: [
      "1. Pengaturan Antrean Berbasis Kamar: Menertibkan barisan antrean masuk ruang makan secara teratur dan membudayakan antre dengan sabar.",
      "2. Distribusi Lauk Berkeadilan: Mengawasi pembagian lauk protein dan buah agar merata bagi seluruh peserta didik.",
      "3. Internalisasi Adab & Doa Makan: Memandu doa makan bersama dan menjaga ketenangan selama berada di ruang makan.",
      "4. Pelaksanaan Chaining Cuci Alat Makan: Mendampingi siswa mencuci piring, sendok, dan gelas masing-masing di wastafel seusai makan.",
      "5. Evaluasi Piket Ruang Makan: Memastikan meja makan dan nampan bersih sempurna sebelum siswa kembali ke kamar asrama."
    ]
  },

  // --- KATEGORI 4: PERMASALAHAN MINGGAT ATAU BOLOS KELUAR ASRAMA (TEMPLATE RHK 3 & RHK 4) ---
  tpl_minggat_1: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 1: Keluar Area Asrama Tanpa Izin (Bolos Jam Malam / Panjat Pagar)",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 1] Siswa kedapatan keluar meninggalkan lingkungan asrama tanpa izin wali asuh pada malam hari (memanjat pagar belakang / menyelinap lewat pintu samping) untuk nongkrong di warung luar area Sekolah Rakyat, yang melanggar tata tertib keamanan dan membahayakan keselamatan peserta didik.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Crisis Intervention, Restorative Discipline, Ecological Security Control, serta Behavioral Contracting. Mekanisme yang dilakukan: (1) Deteksi Cepat & Penjemputan Lapangan: Melakukan apel cek kehadiran malam (bed-check pukul 21.00 WIB), berkoordinasi dengan petugas keamanan (Satpam) untuk menelusuri titik keluar, dan menjemput siswa kembali ke asrama dalam keadaan aman; (2) Pemeriksaan Kondisi & Konfrontasi Empatik: Memeriksa kondisi fisik siswa dan melakukan wawancara khusus (Motivational Interviewing) untuk menggali motif keluar tanpa izin serta pihak luar yang ditemui; (3) Bimbingan Kesadaran Hukum & Risiko Keselamatan: Memberikan edukasi tegas mengenai bahaya pergaulan malam di luar asrama dan konsekuensi pelanggaran tata tertib Sekolah Rakyat; (4) Penyusunan Kontrak Perilaku & Sanksi Edukatif: Menandatangani Surat Perjanjian/Kontrak Perilaku tidak mengulangi perbuatan disertai penugasan pembinaan karakter di asrama; (5) Penguatan Sistem Pengawasan & Koordinasi: Memperketat patroli titik rawan pagar asrama bersama petugas keamanan serta melaporkan pembinaan kepada Kepala Asrama dan orang tua.",
    mekanisme: [
      "1. Deteksi Apel Malam & Penjemputan: Mengidentifikasi ketidakhadiran siswa saat bed-check, berkoordinasi dengan Satpam, dan menjemput siswa kembali ke asrama.",
      "2. Asesmen & Wawancara Krisis: Memeriksa kondisi fisik siswa serta menggali motif, kronologi, dan teman yang terlibat secara objektif.",
      "3. Konseling Restoratif & Edukasi Risiko: Menyadarkan siswa akan risiko keselamatan diri dan dampak pelanggaran disiplin asrama.",
      "4. Penandatanganan Kontrak Perilaku (Behavioral Contract): Menyusun komitmen tertulis bermaterai/berparaf dengan konsekuensi pembinaan terukur.",
      "5. Pengawasan Intensif & Koordinasi: Meningkatkan frekuensi kontrol kamar malam hari serta berkoordinasi dengan pimpinan asrama dan orang tua/wali."
    ]
  },
  tpl_minggat_2: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Minggat/Bolos 2: Minggat Pulang ke Rumah Tanpa Prosedur Izin Akibat Homesickness",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 2] Siswa nekat minggat (kabur) meninggalkan asrama menuju rumah orang tuanya tanpa surat izin resmi pengasuh akibat mengalami kerinduan mendalam pada keluarga (acute homesickness), kecemasan perpisahan (separation anxiety), dan perasaan belum betah tinggal di asrama.",
    solusi: "Menerapkan intervensi Pekerjaan Sosial Klinis berbasis Trauma-Informed Care (Bath), Family Casework (Bowen), serta Psychological First Aid (PFA). Mekanisme yang dilakukan: (1) Tanggap Cepat & Koordinasi Keluarga: Segera menghubungi orang tua/wali siswa begitu siswa terdeteksi tidak berada di asrama untuk memastikan keberadaan dan keselamatan siswa di perjalanan/rumah; (2) Mediasi Keluarga & Penjemputan Kembali: Melakukan komunikasi terapeutik OARS dengan orang tua agar mendukung kembalinya anak ke asrama secara persuasif tanpa kekerasan fisik; (3) Konseling Stabilisasi Emosi: Menyambut kembalinya siswa di ruang konseling asrama secara hangat (non-judgmental), memfasilitasi ventilasi emosi atas rasa rindu rumah, dan mengidentifikasi pemicu ketidaknyamanan di kamar; (4) Rekayasa Dukungan Sosial (Buddy System): Memasangkan siswa dengan teman sekamar yang suportif, melibatkan dalam kegiatan ekstrakurikuler yang menyenangkan, serta menjadwalkan waktu komunikasi telepon keluarga secara teratur; (5) Penyelarasan Pola Asuh (Parenting Alignment): Menyepakati kontrak dukungan bersama antara anak, orang tua, dan wali asuh.",
    mekanisme: [
      "1.Pelacakan & Komunikasi Darurat Keluarga: Menghubungi orang tua/wali secara cepat untuk memverifikasi posisi dan keselamatan siswa.",
      "2. Mediasi Persuasif (Family Casework): Bekerja sama dengan orang tua untuk menenangkan anak dan mengantarkan kembali ke asrama secara baik-baik.",
      "3. Konseling Emosional (Psychological First Aid): Menggali akar perasaan homesick atau ketidaknyamanan di asrama dalam suasana aman.",
      "4. Penguatan Integrasi Sosial (Peer Support): Menunjuk teman pendamping (buddy) di kamar dan menjadwalkan komunikasi video/telepon rutin dengan orang tua.",
      "5. Kontrak Penyelarasan Pengasuhan: Menyusun kesepakatan bersama orang tua dan siswa mengenai prosedur izin resmi dan ketahanan mental di asrama."
    ]
  },
  tpl_minggat_3: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 3: Bolos Kegiatan Asrama & Keluyuran di Luar Lingkungan Sekolah Rakyat",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 3] Siswa membolos dari kegiatan pembinaan sore/malam asrama dan diketahui keluyuran di luar kompleks Sekolah Rakyat tanpa kartu izin keluar (exit pass), sehingga melewatkan jadwal belajar mandiri dan pembinaan karakter.",
    solusi: "Mengintegrasikan pendekatan Modifikasi Perilaku (Kazdin), Manajemen Tata Tertib Berbasis Kartu Kendali (Gate Pass System), dan Konseling Tanggung Jawab Sosial (Reality Therapy Glasser). Mekanisme yang dilakukan: (1) Verifikasi Presensi Kegiatan: Mencocokkan daftar hadir kegiatan sore asrama dengan buku log pos penjagaan gerbang utama; (2) Penjemputan & Klarifikasi Faktual: Memanggil siswa ke ruang pembinaan wali asuh untuk mengklarifikasi lokasi yang dikunjungi menggunakan pendekatan Reality Therapy (WDEP: Wants, Doing, Evaluation, Planning); (3) Penegakan SOP Kartu Izin Keluar: Menjelaskan kembali prosedur resmi perizinan keluar asrama yang wajib menggunakan Surat Izin Tertulis dan kartu pengenal; (4) Pemberian Tugas Restoratif: Menugaskan siswa mengejar ketertinggalan materi kegiatan serta melaksanakan tugas kebersihan fasilitas umum asrama; (5) Monitoring Gerbang Terpadu: Mengintegrasikan buku izin wali asuh dengan pos Satpam gerbang depan.",
    mekanisme: [
      "1. Audit Presensi & Pos Gerbang: Memeriksa absensi kegiatan sore/malam dan mencocokkan dengan catatan keluar-masuk pos keamanan.",
      "2. Konseling Reality Therapy (Glasser): Memfasilitasi siswa mengevaluasi tindakannya sendiri dan merencanakan perilaku disiplin yang bertanggung jawab.",
      "3. Penertiban SOP Exit Pass: Mewajibkan penggunaan Kartu Izin Keluar Asrama resmi yang ditandatangani Wali Asuh untuk setiap keperluan mendesak.",
      "4. Tindak Lanjut Restoratif: Membimbing siswa menyelesaikan tugas belajar/kegiatan yang ditinggalkan selama membolos.",
      "5. Evaluasi & Koordinasi Keamanan: Memperkuat sinergi pengawasan antara Wali Asuh, Guru Piket, dan Satpam Sekolah Rakyat."
    ]
  },
  tpl_minggat_4: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 4: Menyelinap Keluar Asrama Bersama Kelompok Sebaya Saat Jam Istirahat",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 4] Sekelompok siswa (3–4 orang) saling memengaruhi untuk menyelinap keluar asrama pada jam istirahat siang/sore tanpa sepengetahuan pengasuh akibat dorongan konformitas teman sebaya (negative peer pressure) dan rasa jenuh di asrama.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial dengan Kelompok (Social Group Work Toseland & Rivas), Restrukturisasi Dinamika Sebaya, dan Pengalihan Aktivitas Positif (Positive Youth Development). Mekanisme yang dilakukan: (1) Identifikasi Jaringan Sebaya: Memetakan peran masing-masing siswa dalam kelompok (inisiator/pengajak vs pengikut) secara adil; (2) Konseling Kelompok Terarah (Group Confrontation & Reflection): Mengumpulkan kelompok siswa tersebut untuk membedah risiko konformitas negatif dan membangun solidaritas yang positif; (3) Kanalisasi Energi Remaja: Mengarahkan kebutuhan rekreasi dan kebersamaan kelompok ke kegiatan olahraga sore, musik, atau berkebun di dalam area asrama; (4) Kontrak Perilaku Kelompok & Individu: Membuat komitmen tertulis bagi setiap anggota kelompok untuk saling menjaga agar tidak keluar tanpa izin; (5) Pemantauan Jam Istirahat: Melakukan patroli keliling area perbatasan asrama pada jam rawan istirahat siang dan sore.",
    mekanisme: [
      "1. Pemetaan Dinamika Kelompok (Peer Assessment): Mengidentifikasi aktor penggerak (leader) dan anggota pengikut dalam aksi keluar asrama.",
      "2. Intervensi Social Group Work: Mengadakan sesi diskusi kelompok terfokus untuk mengubah solidaritas pelanggaran menjadi solidaritas prestasi.",
      "3. Pengalihan Aktivitas Rekreatif: Menyediakan sarana olahraga dan kegiatan kreatif sore hari di dalam asrama untuk mengatasi kejenuhan.",
      "4. Kontrak Disiplin Sebaya: Mewajibkan kelompok tersebut melapor kepada wali asuh pada jam istirahat siang dan sore selama 7 hari.",
      "5. Monitoring & Evaluasi Perilaku: Memantau kepatuhan kelompok dan memberikan penguatan positif saat menunjukkan perubahan disiplin."
    ]
  },

  // --- KATEGORI 5: PERMASALAHAN MEROKOK (TEMPLATE RHK 3 & RHK 4) ---
  tpl_merokok_1: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 1: Kedapatan Merokok Sembunyi-sembunyi di Kamar Mandi / Belakang Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 1] Siswa kedapatan sedang merokok secara sembunyi-sembunyi di bilik kamar mandi ujung / sudut belakang gedung asrama pada malam hari, meninggalkan bau asap tembakau dan puntung rokok yang melanggar keras ketentuan Kawasan Tanpa Rokok (KTR) Sekolah Rakyat.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Motivational Interviewing (Miller & Rollnick), Cognitive Behavioral Therapy (CBT Cessation), serta Edukasi Kesehatan Paru & Kawasan Tanpa Rokok (Kesehatan Masyarakat). Mekanisme yang dilakukan: (1) Penindakan Langsung & Penyitaan Barang Bukti: Mengamankan siswa di lokasi secara tenang dan tegas, menyita sisa batang rokok serta korek api, dan mendokumentasikan temuan pada berita acara pembinaan; (2) Asesmen & Konseling Motivational Interviewing: Menggali riwayat perilaku merokok, sumber perolehan rokok, serta frekuensi merokok tanpa memicu resistensi defensif siswa; (3) Psikoedukasi Bahaya Merokok & Regulasi KTR: Menjelaskan dampak klinis nikotin/tar terhadap paru-paru dan otak remaja serta aturan mutlak Kawasan Tanpa Rokok di lingkungan Kementerian Sosial; (4) Penyusunan Kontrak Berhenti Merokok & Konsekuensi Restoratif: Menandatangani Surat Pernyataan tidak merokok lagi disertai sanksi edukatif membersihkan area kamar mandi/taman asrama; (5) Pengawasan Area Rawan & Monitoring Berkala: Melakukan inspeksi mendadak (sidak) rutin di area kamar mandi dan belakang asrama.",
    mekanisme: [
      "1. Penindakan & Penyitaan Barang Bukti: Menghentikan aktivitas merokok di tempat, menyita rokok/korek api, dan mencatat dalam Berita Acara Pembinaan.",
      "2. Wawancara Motivational Interviewing: Menggali asal-usul perolehan rokok dan pemicu perilaku merokok dengan komunikasi tegas namun empatik.",
      "3. Edukasi Kesehatan & KTR: Memberikan edukasi visual bahaya zat toksik rokok bagi kesehatan remaja serta penegakan aturan Kawasan Tanpa Rokok.",
      "4. Kontrak Perilaku & Sanksi Restoratif: Menandatangani kontrak bebas rokok dan memberikan tugas edukatif pemeliharaan kebersihan lingkungan asrama.",
      "5. Patroli Titik Rawan (Blind-Spot Monitoring): Mengintensifkan pengawasan kamar mandi dan sudut belakang asrama pada jam malam."
    ]
  },
  tpl_merokok_2: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 2: Menyimpan Rokok, Vape, atau Korek Api di Dalam Lemari Kamar Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 2] Saat pelaksanaan inspeksi kerapian dan keamanan kamar asrama, ditemukan bungkusan rokok, perangkat rokok elektrik (vape), dan korek api gas yang disembunyikan di bawah tumpukan pakaian dalam lemari pribadi siswa.",
    solusi: "Menerapkan pendekatan Environmental Safety Control, Behavioral Modification (Kazdin), serta Bimbingan Kepatuhan Tata Tertib Asrama. Mekanisme yang dilakukan: (1) Inspeksi Kamar & Pengamanan Barang Terlarang: Melaksanakan razia/pemeriksaan lemari secara transparan disaksikan ketua kamar, menyita rokok/vape/korek api untuk mencegah bahaya kebakaran dan penyalahgunaan; (2) Klarifikasi & Penelusuran Jalur Masuk: Meminta keterangan jujur dari siswa mengenai cara barang tersebut masuk ke dalam asrama untuk menutup celah keamanan; (3) Konseling Modifikasi Perilaku: Membimbing siswa mengenali konsekuensi kepemilikan benda terlarang di asrama dan melatih kontrol diri (self-control); (4) Pemanggilan & Informasi kepada Orang Tua/Wali: Mengomunikasikan temuan secara konstruktif kepada orang tua agar turut mengawasi uang saku dan barang bawaan anak saat kembali dari libur; (5) Sidak Berkala: Menjadwalkan pemeriksaan lemari secara acak setiap pekan untuk memastikan asrama 100% bebas rokok dan benda berbahaya.",
    mekanisme: [
      "1. Inspeksi & Pengamanan Barang Bukti: Menyita rokok, vape, dan korek api dari lemari siswa disaksikan saksi pengurus kamar serta membuat berita acara.",
      "2. Penelusuran Sumber Barang (Supply Tracing): Mengidentifikasi jalur masuknya rokok/vape ke asrama untuk memperketat pemeriksaan barang di gerbang.",
      "3. Konseling Kontrol Diri & Bahaya Kebakaran: Mengedukasi siswa tentang risiko kesehatan serta bahaya kebakaran akibat menyimpan korek api di kamar.",
      "4. Koordinasi Pengawasan dengan Orang Tua: Menghubungi orang tua/wali untuk menyelaraskan pengawasan barang bawaan dan penggunaan uang saku.",
      "5. Pemeriksaan Lemari Berkala: Melakukan sidak kamar secara berkala guna menjamin lingkungan asrama tetap steril dari rokok dan vape."
    ]
  },
  tpl_merokok_3: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Merokok 3: Merokok Akibat Konformitas Teman Sebaya & Pelampiasan Stres Emosional",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH MEROKOK 3] Siswa mengaku ikut-ikutan merokok karena takut dikucilkan oleh teman pergaulannya (konformitas sebaya) serta menjadikan rokok sebagai pelampiasan semu saat mengalami tekanan emosi, kecemasan akademik, dan masalah keluarga.",
    solusi: "Mengintegrasikan pendekatan Cognitive Behavioral Therapy (CBT Coping Skills), Assertiveness Refusal Training (Pelatihan Menolak Ajakan Negatif), dan Regulasi Emosi Sehat. Mekanisme yang dilakukan: (1) Asesmen Psikososial Mendalam: Mengidentifikasi pemicu emosional (emotional triggers) dan tekanan sosial yang mendorong siswa merokok melalui sesi konseling privat; (2) Restrukturisasi Kognitif (CBT): Membantu siswa mengubah keyakinan keliru bahwa 'merokok dapat menghilangkan stres atau membuat keren' menjadi pemahaman berbasis fakta kesehatan; (3) Latihan Keterampilan Menolak (Refusal Skills Roleplay): Melatih siswa mempraktikkan kalimat penolakan yang tegas dan asertif ketika ditawari rokok oleh teman sebaya; (4) Substitusi Koping Sehat (Healthy Coping Substitution): Mengajarkan teknik pernapasan relaksasi, olahraga futsal/lari sore, dan konsumsi permen mint/air putih saat muncul keinginan merokok (craving); (5) Pendampingan & Evaluasi Emosi: Memantau kestabilan emosi dan pergaulan siswa selama 30 hari.",
    mekanisme: [
      "1. Asesmen Pemicu Psikologis (Trigger Identification): Menggali beban stres, masalah keluarga, atau tekanan teman sebaya yang memicu perilaku merokok.",
      "2. Konseling CBT & Edukasi Adiksi: Meluruskan persepsi keliru tentang rokok sebagai pereda stres dan menjelaskan mekanisme adiksi nikotin.",
      "3. Pelatihan Asertivitas (Refusal Skills): Melakukan simulasi (roleplay) cara menolak ajakan merokok dari teman secara tegas tanpa rasa takut.",
      "4. Pengalihan Koping Sehat (Behavioral Substitution): Mengalihkan dorongan merokok ke aktivitas olahraga sore, teknik relaksasi napas, dan hobi positif.",
      "5. Monitoring Pemulihan & Dukungan Emosi: Mendampingi perkembangan regulasi emosi siswa secara berkala di ruang konseling asrama."
    ]
  },
  tpl_merokok_4: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 4: Membawa Masuk Rokok dari Luar Asrama & Mengajak Teman Sekamar Merokok",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 4] Siswa terbukti membeli dan menyelundupkan rokok dari warung luar saat pulang sekolah/kegiatan luar, kemudian membagikan serta membujuk teman-teman sekamarnya yang semula tidak merokok untuk ikut mencoba merokok di asrama.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Social Group Work, Pemutusan Rantai Penularan Perilaku Berisiko, serta Kontrak Disiplin Berjenjang. Mekanisme yang dilakukan: (1) Pemisahan & Klarifikasi Kasus: Memanggil siswa pembawa rokok dan teman-teman sekamarnya secara terpisah untuk memetakan kronologi dan melindungi siswa lain dari intimidasi/ajakan negatif; (2) Konseling Tanggung Jawab Sosial & Kepemimpinan: Membina siswa yang membawa rokok menggunakan pendekatan Restorative Justice agar menyadari dampak buruk mengajak teman melanggar aturan; (3) Penguatan Imunitas Kelompok Kamar (Peer Group Strengthening): Mengadakan sesi Social Group Work di kamar tersebut untuk membangun kesepakatan bersama menolak rokok dan saling mengingatkan dalam kebaikan; (4) Pengetatan Pemeriksaan Gerbang & Warung Sekitar: Berkoordinasi dengan Satpam untuk memeriksa tas saat kembali ke asrama serta memberikan imbauan kepada warung sekitar sekolah agar tidak menjual rokok kepada siswa berseragam; (5) Kontrak Perilaku & Pengawasan Khusus: Memberlakukan wajib lapor harian dan pemantauan uang saku bagi siswa bersangkutan.",
    mekanisme: [
      "1. Investigasi & Perlindungan Sebaya: Memisahkan pemeriksaan antara siswa penyelundup rokok dan teman sekamar yang diajak untuk menghentikan penyebaran.",
      "2. Konseling Restoratif Individu: Menanamkan kesadaran tanggung jawab moral atas dampak buruk memengaruhi teman sebaya.",
      "3. Intervensi Kelompok Kamar (Social Group Work): Memfasilitasi deklarasi kamar bebas asap rokok dan memperkuat daya tolak kelompok terhadap perilaku negatif.",
      "4. Pengendalian Ekologis & Gerbang: Memperketat pemeriksaan barang bawaan di pos gerbang serta mengedukasi lingkungan sekitar Sekolah Rakyat.",
      "5. Kontrak Disiplin & Wajib Lapor: Menetapkan pembinaan khusus, pengelolaan uang saku terarah, dan evaluasi berkala bersama orang tua/wali."
    ]
  },

  // --- TAMBAHAN 18 VARIASI BARU PERMASALAHAN BANGUN TIDUR (tpl_bangun_5 s.d. tpl_bangun_22) ---
  tpl_bangun_5: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 5: Mematikan Alarm Kamar Secara Sepihak & Kembali Tidur Pulas",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 5] Siswa sering mematikan bunyi jam beker/alarm komunal kamar pukul 04.30 WIB secara sepihak lalu kembali tidur pulas, sehingga seluruh anggota kamar ikut terlambat bangun pagi.",
    solusi: "Menerapkan metode Group Contingency (Kazdin), Penempatan Alarm Jarak Jauh (Environmental Engineering), dan Task-Centered ADL. Mekanisme yang dilakukan: (1) Identifikasi Pola: Mengevaluasi penyebab keterlambatan bangun satu kamar; (2) Rekayasa Posisi Alarm: Meletakkan alarm di meja dekat pintu kamar sehingga siswa harus berdiri dan berjalan untuk mematikannya; (3) Rotasi Penanggung Jawab Alarm: Menunjuk jadwal piket penjaga alarm harian per siswa; (4) Pembiasaan Aktivasi Pagi: Mewajibkan siswa yang mematikan alarm langsung menyalakan lampu utama kamar; (5) Evaluasi Harian: Memantau ketepatan bangun kamar pada logbook pagi.",
    mekanisme: [
      "1. Identifikasi penyebab keterlambatan bangun kolektif di kamar asrama.",
      "2. Menempatkan jam alarm jauh dari jangkauan tempat tidur agar siswa wajib berdiri saat mematikan alarm.",
      "3. Menetapkan rotasi piket 'Penjaga Alarm & Lampu Pagi' di setiap kamar.",
      "4. Membimbing siswa langsung menyalakan lampu dan membangunkan rekan sekamar pukul 04.30 WIB.",
      "5. Mencatat konsistensi waktu bangun kamar dalam kartu kendali kemandirian harian."
    ]
  },
  tpl_bangun_6: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 6: Marah / Tantrum Emosional Saat Dibangunkan Pagi oleh Ketua Kamar",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 6] Siswa menunjukkan respons emosional negatif (menggerutu kasar, membentak ketua kamar, atau melempar bantal) ketika dibangunkan pada pukul 04.30 WIB akibat inersia tidur (sleep inertia) dan regulasi emosi pagi yang belum matang.",
    solusi: "Mengintegrasikan pendekatan Neurosains Sleep Inertia, Komunikasi Asertif Nir-Kekerasan, dan Regulasi Emosi CBT. Mekanisme yang dilakukan: (1) Asesmen Inersia Tidur: Mengamati respons bangun siswa dan durasi tidur malamnya; (2) Teknik Pembangungan Gradual: Membimbing ketua kamar menggunakan pencahayaan bertahap dan sapaan tenang 5 menit sebelum dibangunkan penuh; (3) Konseling Regulasi Emosi: Melatih siswa mengenali emosi pagi dan meminta maaf kepada ketua kamar; (4) Latihan Pernapasan Pagi: Membiasakan tarik napas dalam dan doa bangun tidur di atas kasur selama 1 menit; (5) Monitoring Relasi Kamar: Mengevaluasi keharmonisan interaksi pagi di kamar.",
    mekanisme: [
      "1. Mengidentifikasi pemicu kemarahan saat bangun tidur (sleep inertia & kurang tidur malam).",
      "2. Menerapkan teknik pembangungan bertahap dengan pencahayaan lampu kamar sebelum sapaan verbal.",
      "3. Melakukan konseling CBT agar siswa mampu mengendalikan impuls marah saat dibangunkan.",
      "4. Membiasakan doa bangun tidur dan peregangan napas 1 menit di tempat tidur.",
      "5. Memantau sikap santun siswa terhadap ketua kamar setiap pagi."
    ]
  },
  tpl_bangun_7: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 7: Pindah Tidur ke Kasur Teman yang Kosong Saat Jam Bangun Subuh",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 7] Saat teman sekamarnya sudah berangkat ke kamar mandi atau musala pukul 04.40 WIB, siswa justru berpindah tidur ke kasur temannya yang berada di sudut kamar agar tidak terlihat oleh wali asuh yang berpatroli.",
    solusi: "Menerapkan pengawasan Ecological Room Sweep, Behavioral Contracting, dan Task-Centered Casework. Mekanisme yang dilakukan: (1) Sweeping Menyeluruh: Memeriksa seluruh sudut ranjang bertingkat saat patroli subuh; (2) Konfrontasi Empatik: Mengajak siswa bangun dan mengklarifikasi perilaku menghindarinya secara persuasif; (3) Aturan Kerapian Kasur: Mewajibkan setiap siswa melipat selimut sebelum keluar kamar sehingga kasur yang terpakai kembali mudah terdeteksi; (4) Kontrak Disiplin Pagi: Menyepakati target bangun serentak bersama wali asuh; (5) Evaluasi Berkala: Memantau kepatuhan siswa selama 14 hari.",
    mekanisme: [
      "1. Melakukan pemeriksaan menyeluruh ke seluruh ranjang atas dan bawah saat patroli pukul 04.40 WIB.",
      "2. Melakukan pendekatan persuasif OARS untuk membangunkan siswa yang bersembunyi di kasur teman.",
      "3. Menetapkan aturan wajib lipat selimut sebelum meninggalkan kamar.",
      "4. Menyusun kontrak perilaku bangun pagi tepat waktu bersama siswa.",
      "5. Mengevaluasi kehadiran siswa pada apel subuh setiap hari."
    ]
  },
  tpl_bangun_8: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 8: Mengantuk Berat Pagi Hari Akibat Membaca Komik/Novel dengan Senter Malam Hari",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 8] Siswa sangat sulit bangun pagi dan mengeluh mata perih karena diam-diam membaca buku cerita/komik di balik selimut menggunakan lampu senter kecil hingga lewat tengah malam.",
    solusi: "Menerapkan intervensi Sleep Hygiene Education, Self-Regulation Training (Bandura), dan Penjadwalan Waktu Literasi. Mekanisme yang dilakukan: (1) Deteksi Aktivitas Malam: Menemukan kebiasaan membaca larut malam saat patroli kamar; (2) Edukasi Kesehatan Mata & Tidur: Menjelaskan bahaya membaca di tempat gelap dan dampaknya terhadap hormon melatonin; (3) Kanalisasi Minat Baca: Mengalokasikan waktu khusus membaca buku cerita pada jam istirahat sore pukul 16.00–17.00 WIB; (4) Penitipan Senter/Buku Non-Pelajaran: Menyimpan buku bacaan di rak pojok literasi sebelum pukul 21.30 WIB; (5) Evaluasi Kesegaran Pagi: Memantau kesiapan bangun pagi siswa.",
    mekanisme: [
      "1. Mengidentifikasi kebiasaan membaca di balik selimut saat patroli malam.",
      "2. Memberikan psikoedukasi kesehatan mata dan ritme sirkadian tidur remaja.",
      "3. Mengarahkan hobi membaca siswa ke jadwal Pojok Literasi sore hari.",
      "4. Menertibkan penyimpanan buku non-pelajaran di rak kamar sebelum lampu dipadamkan pukul 21.30 WIB.",
      "5. Memantau ketepatan bangun pagi dan kebugaran siswa di kelas."
    ]
  },
  tpl_bangun_9: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 9: Tidur Kembali di Lantai / Karpet Kamar Seusai Sholat Subuh hingga Terlambat Mandi",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 9] Siswa sudah bangun untuk mengikuti sholat Subuh, namun sekembalinya dari musala pukul 05.15 WIB justru berbaring dan tertidur kembali di karpet/kasur kamar sehingga terlambat antre mandi dan terlambat sarapan pagi.",
    solusi: "Menerapkan metode Morning Activity Chaining, Behavioral Activation, dan Senam Pagi Komunal. Mekanisme yang dilakukan: (1) Pemetaan Titik Rawan Kantuk: Mengidentifikasi jam kritis pukul 05.15–05.45 WIB pasca-subuh; (2) Aktivasi Fisik Ba'da Subuh: Mengisi waktu seusai sholat Subuh dengan tadarus singkat dan senam peregangan pagi di halaman asrama selama 15 menit; (3) Larangan Tidur Ba'da Subuh: Menetapkan aturan kamar tidak boleh digunakan tidur kembali antara pukul 05.00–07.00 WIB; (4) Penjadwalan Giliran Mandi: Mengatur urutan mandi per anggota kamar secara efisien; (5) Monitoring Kesiapan Sekolah: Memeriksa kesiapan seragam siswa pukul 06.15 WIB.",
    mekanisme: [
      "1. Mengawasi kepulangan siswa dari musala pukul 05.15 WIB agar tidak kembali tidur di kamar.",
      "2. Mengadakan peregangan/senam pagi ringan di halaman asrama untuk memacu sirkulasi oksigen otak.",
      "3. Menerapkan aturan larangan tidur kembali setelah waktu Subuh (Morning Active Zone).",
      "4. Mengatur jadwal antrean mandi dan piket kebersihan kamar pukul 05.30–06.10 WIB.",
      "5. Memverifikasi kesiapan apel pagi keberangkatan sekolah tepat pukul 06.20 WIB."
    ]
  },
  tpl_bangun_10: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 10: Sulit Bangun Pagi karena Mengalami Insomnia / Cemas Memikirkan Keluarga",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 10] Siswa terlambat bangun pagi karena baru bisa tertidur pukul 02.00 dini hari akibat mengalami kesulitan tidur (insomnia awal) yang dipicu kecemasan memikirkan kondisi orang tua di rumah.",
    solusi: "Mengintegrasikan pendekatan Cognitive Behavioral Therapy for Insomnia (CBT-I), Relaksasi Otot Progresif (Jacobson), dan Konseling Empatik Peksos. Mekanisme yang dilakukan: (1) Asesmen Psikologis Tidur: Menggali beban pikiran siswa melalui wawancara konseling sore hari; (2) Ventilasi Emosi & Jurnal Malam: Membimbing siswa menuliskan kekhawatiran dan doa di buku jurnal sebelum tidur agar pikiran tenang; (3) Teknik Relaksasi Sebelum Tidur: Melatih pernapasan diafragma 4-7-8 dan relaksasi otot di tempat tidur pukul 21.15 WIB; (4) Fasilitasi Kabar Keluarga: Mengizinkan komunikasi terjadwal dengan orang tua di akhir pekan untuk meredakan kecemasan; (5) Evaluasi Kualitas Tidur: Memantau durasi tidur dan kemudahan bangun pagi siswa.",
    mekanisme: [
      "1. Melakukan asesmen faktor psikologis pemicu insomnia (rindu rumah atau kecemasan keluarga).",
      "2. Memfasilitasi sesi konseling ventilasi emosi dan penulisan jurnal syukur sebelum tidur malam.",
      "3. Melatih teknik relaksasi napas 4-7-8 dan relaksasi otot progresif pukul 21.15 WIB.",
      "4. Memberikan kepastian kabar kondisi keluarga melalui komunikasi terjadwal wali asuh.",
      "5. Memantau perbaikan jam tidur malam dan ketepatan bangun pagi siswa."
    ]
  },
  tpl_bangun_11: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 11: Bangun Pagi Namun Duduk Melamun Lama di Kasur (Lambat Inisiasi Gerak)",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 11] Siswa sudah membuka mata dan duduk di tepi kasur saat dibangunkan pukul 04.30 WIB, namun hanya melamun pasif selama 20–30 menit tanpa segera mengambil handuk atau ke kamar mandi sehingga seluruh jadwal paginya mundur.",
    solusi: "Menerapkan metode Prompting & Fading (Modifikasi Perilaku), Verbal & Visual Cueing, serta Task-Centered ADL. Mekanisme yang dilakukan: (1) Observasi Fungsi Eksekutif Pagi: Mengamati hambatan inisiasi aktivitas siswa saat bangun tidur; (2) Penyiapan Perlengkapan Malam Hari: Membimbing siswa menyiapkan handuk, keranjang mandi, dan pakaian ganti di ujung ranjang sebelum tidur malam; (3) Instruksi Langkah Tunggal (Single-Step Prompting): Memberikan arahan konkret bertahap ('Ambil handuk sekarang, lalu jalan ke wastafel'); (4) Pendampingan Wake-Up Buddy: Menugaskan teman sebelah ranjang mengajak jalan bersama ke kamar mandi; (5) Evaluasi Kecepatan Respons: Mengukur pengurangan waktu melamun pagi setiap hari.",
    mekanisme: [
      "1. Mengidentifikasi hambatan inisiasi gerak (executive dysfunction pagi) pada siswa.",
      "2. Mewajibkan penyiapan handuk dan alat mandi di ujung kasur sejak malam sebelum tidur.",
      "3. Memberikan instruksi konkret bertahap (prompting) saat membangunkan siswa.",
      "4. Mengaktifkan pendamping sebaya (buddy) untuk mengajak siswa langsung mencuci muka.",
      "5. Mengevaluasi peningkatan kecepatan transisi dari bangun tidur ke aktivitas mandi pagi."
    ]
  },
  tpl_bangun_12: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 12: Pura-pura Sakit Perut / Pusing Saat Dibangunkan agar Bisa Tidur Lagi",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 12] Siswa berulang kali mengeluh sakit perut atau pusing setiap kali dibangunkan pukul 04.30 WIB agar diizinkan tetap tidur di kamar, namun keluhan tersebut hilang dan siswa tampak sehat ceria ketika jam pelajaran pagi sudah terlewat.",
    solusi: "Menerapkan pendekatan Functional Behavior Assessment (FBA - Analisis ABC), Pemeriksaan Objektif UKS, dan Differential Reinforcement. Mekanisme yang dilakukan: (1) Pemeriksaan Tanda Vital Objektif: Mengukur suhu tubuh dan nadi menggunakan termometer/tensimeter untuk memastikan kondisi medis secara akurat; (2) Analisis Fungsi Perilaku (ABC): Mengidentifikasi bahwa keluhan sakit digunakan sebagai fungsi penghindaran (escape behavior) dari rutinitas pagi; (3) Protokol Observasi UKS: Menetapkan bahwa siswa yang mengeluh sakit tetap harus bangun, berpakaian rapi, dan diobservasi duduk di ruang UKS (bukan tidur bebas di kamar); (4) Konseling Motivasi Pagi: Menggali hal yang dihindari siswa di pagi hari; (5) Penguatan Positif: Memberikan pujian saat siswa bangun jujur dan semangat.",
    mekanisme: [
      "1. Melakukan pengecekan suhu tubuh dan tanda vital secara objektif saat siswa mengeluh sakit pagi hari.",
      "2. Menganalisis pola perilaku penghindaran (escape behavior) menggunakan kerangka ABC.",
      "3. Menerapkan aturan bahwa observasi kesehatan dilakukan di ruang UKS, bukan melanjutkan tidur di kamar.",
      "4. Melakukan konseling Motivational Interviewing untuk membangun kejujuran dan motivasi pagi.",
      "5. Memberikan apresiasi positif setiap kali siswa bangun pagi secara mandiri tanpa keluhan semu."
    ]
  },
  tpl_bangun_13: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 13: Terlambat Bangun karena Kamar Pengap & Ventilasi Jendela Tertutup Rapat",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 13] Seluruh penghuni salah satu kamar asrama sering bangun dalam kondisi kepala berat, lemas, dan kesiangan akibat kebiasaan menutup rapat seluruh ventilasi udara dan jendela kamar sepanjang malam sehingga kadar oksigen kamar menurun.",
    solusi: "Mengintegrasikan Ilmu Kesehatan Lingkungan (Sanitasi & Sirkulasi Udara Asrama) dengan Pembiasaan Kemandirian ADL (RHK 2). Mekanisme yang dilakukan: (1) Audit Sanitasi Kamar: Memeriksa suhu, kelembapan, dan bukaan ventilasi kamar tidur siswa; (2) Edukasi Kesehatan Pernapasan: Menjelaskan hubungan penumpukan CO2 di kamar tertutup dengan rasa kantuk berat dan pusing saat bangun tidur; (3) Penataan Bukaan Ventilasi Aman: Mengatur kisi-kisi ventilasi atas tetap terbuka untuk sirkulasi oksigen malam hari; (4) SOP Buka Jendela Subuh: Menugaskan piket kamar membuka jendela lebar-lebar tepat pukul 04.30 WIB agar udara segar pagi masuk; (5) Monitoring Kualitas Kamar: Memeriksa kesegaran udara kamar setiap pagi.",
    mekanisme: [
      "1. Menginspeksi sistem ventilasi dan sirkulasi udara di kamar asrama yang penghuninya sering kesiangan.",
      "2. Memberikan edukasi kesehatan lingkungan mengenai pentingnya oksigen segar bagi kualitas tidur.",
      "3. Memastikan lubang ventilasi atas kamar tidak ditutup kain/kardus oleh siswa.",
      "4. Mewajibkan piket pagi membuka jendela kamar tepat pukul 04.30 WIB.",
      "5. Memantau peningkatan kebugaran siswa saat bangun tidur pagi."
    ]
  },
  tpl_bangun_14: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 14: Sulit Bangun Pagi Akibat Makan Malam/Mi Instan Terlalu Larut",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 14] Siswa mengalami gangguan tidur malam (perut begah/refluks asam lambung) dan sulit bangun pagi karena kebiasaan menyeduh mi instan atau makan camilan berat pukul 22.00 WIB tepat sebelum tidur.",
    solusi: "Menerapkan pendekatan Ilmu Gizi & Fisiologi Pencernaan, Sleep Hygiene Regulation, dan Pengendalian Lingkungan Kamar. Mekanisme yang dilakukan: (1) Identifikasi Pola Konsumsi Malam: Mendata kebiasaan makan larut malam siswa di kamar; (2) Edukasi Fisiologi Tidur: Menjelaskan bahwa makan berat tepat sebelum tidur mengganggu fase tidur dalam (deep sleep) dan memicu kantuk berat di pagi hari; (3) Aturan Batas Jam Makan Malam: Menetapkan makan malam maksimal pukul 19.30 WIB dan melarang menyeduh mi instan di atas pukul 20.30 WIB; (4) Penyediaan Air Putih Hangat: Mengarahkan siswa minum air putih hangat sebelum tidur; (5) Evaluasi Bangun Pagi: Memantau ketepatan bangun subuh siswa.",
    mekanisme: [
      "1. Mengidentifikasi hubungan kebiasaan makan larut malam dengan kesulitan bangun pagi siswa.",
      "2. Mengedukasi siswa tentang dampak pencernaan malam terhadap kualitas tidur (deep sleep).",
      "3. Menertibkan larangan konsumsi mi instan/makanan berat setelah pukul 20.30 WIB di asrama.",
      "4. Membimbing siswa memenuhi porsi makan malam bergizi tepat waktu pukul 18.30–19.30 WIB.",
      "5. Mengevaluasi perbaikan kualitas tidur dan ketepatan bangun pagi siswa."
    ]
  },
  tpl_bangun_15: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 15: Ketergantungan Dibangunkan Berulang Kali (3-5 Kali) oleh Wali Asuh",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 15] Siswa memiliki tingkat ketergantungan tinggi terhadap pengasuh, di mana siswa baru mau beranjak dari kasur setelah dipanggil dan diguncang bahunya hingga 4–5 kali oleh wali asuh setiap pagi.",
    solusi: "Menerapkan metode Fading Prompts (Pengurangan Bantuan Bertahap), Empowerment Kemandirian Diri, dan Token Economy. Mekanisme yang dilakukan: (1) Baseline Measurement: Mencatat jumlah panggilan yang dibutuhkan siswa untuk bangun setiap pagi; (2) Kontrak Target Panggilan Pertama: Menyepakati target 'Bangun pada Panggilan Pertama' dengan sistem poin bintang kemandirian; (3) Teknik Fading Supervision: Mengurangi intervensi fisik menjadi ketukan pintu dan panggilan nama satu kali disertai alarm kamar; (4) Penguatan Positif: Memberikan poin reward setiap kali siswa sudah duduk/berdiri pada kunjungan pertama wali asuh; (5) Evaluasi Kemandirian: Menilai kemandirian bangun tidur setelah 2 pekan.",
    mekanisme: [
      "1. Mencatat frekuensi panggilan bangun pagi siswa sebagai data awal (baseline).",
      "2. Menyusun kontrak perilaku 'Bangun pada Panggilan Pertama' bersama siswa.",
      "3. Menerapkan teknik Fading Supervision (mengurangi bantuan membangunkan secara bertahap).",
      "4. Memberikan poin apresiasi (Token Economy) saat siswa bangun mandiri pada panggilan pertama.",
      "5. Mengevaluasi kemandirian bangun tidur dalam rapat evaluasi kamar mingguan."
    ]
  },
  tpl_bangun_16: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 16: Kesiangan di Hari Sabtu/Minggu hingga Melewatkan Sholat Subuh & Senam Pagi",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 16] Siswa beranggapan bahwa hari libur akhir pekan (Sabtu/Minggu) bebas bangun siang, sehingga tetap tidur hingga pukul 07.30 WIB dan melewatkan sholat Subuh berjamaah serta kegiatan senam kebugaran dan kerja bakti asrama.",
    solusi: "Menerapkan prinsip Konsistensi Ritme Sirkadian (Sleep Consistency) dan Pembinaan Karakter Disiplin Akhir Pekan. Mekanisme yang dilakukan: (1) Sosialisasi Jadwal Akhir Pekan: Menegaskan bahwa waktu bangun pagi pukul 04.30 WIB dan sholat Subuh berlaku konsisten setiap hari termasuk hari libur; (2) Edukasi Social Jetlag: Menjelaskan bahwa bangun terlalu siang di akhir pekan merusak jam biologis tubuh untuk hari Senin; (3) Pengemasan Kegiatan Pagi Menarik: Menyelenggarakan senam musik kreatif, jalan pagi bersama, dan sarapan spesial akhir pekan pukul 06.00 WIB; (4) Absensi Senam & Kerja Bakti: Memeriksa kehadiran seluruh siswa di lapangan asrama; (5) Evaluasi Disiplin Libur: Memberikan apresiasi kamar teraktif di akhir pekan.",
    mekanisme: [
      "1. Mensosialisasikan konsistensi jam bangun pukul 04.30 WIB pada hari akhir pekan di asrama.",
      "2. Mengedukasi siswa tentang fenomena 'Social Jetlag' jika pola tidur akhir pekan berantakan.",
      "3. Mengadakan kegiatan senam pagi dan olahraga rekreatif pukul 05.45 WIB setiap Sabtu dan Minggu.",
      "4. Melakukan presensi kehadiran sholat Subuh dan kerja bakti pagi akhir pekan.",
      "5. Memberikan penghargaan bagi kamar yang tetap disiplin dan kompak di hari libur."
    ]
  },
  tpl_bangun_17: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 17: Berebut Kamar Mandi Pagi Hari Akibat Bangun Serentak di Menit Terakhir",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 17] Terjadi penumpukan antrean dan keributan berebut kamar mandi pada pukul 06.00 WIB karena sebagian besar siswa di lorong tersebut menunda bangun dan baru bergegas mandi di menit-menit terakhir sebelum apel pagi.",
    solusi: "Menerapkan Manajemen Waktu Komunal (Staggered Morning Schedule), Social Group Work, dan Disiplin Durasi Mandi. Mekanisme yang dilakukan: (1) Pemetaan Kapasitas Kamar Mandi: Menghitung rasio jumlah siswa dengan bilik kamar mandi per lorong; (2) Pembagian Gelombang Mandi: Membagi jadwal mandi menjadi 2 gelombang (Gelombang I pukul 04.30–04.50 sebelum Subuh, Gelombang II pukul 05.15–05.45 ba'da Subuh); (3) Batas Durasi Mandi 7 Menit: Menetapkan standar efisiensi waktu mandi maksimal 7 menit per siswa; (4) Pengawasan Koordinator Lorong: Menunjuk petugas ketertiban antrean mandi pagi; (5) Evaluasi Ketepatan Apel: Memastikan seluruh siswa sudah rapi berpakaian pukul 06.00 WIB.",
    mekanisme: [
      "1. Menganalisis penyebab kemacetan antrean kamar mandi pagi di lorong asrama.",
      "2. Membagi jadwal mandi anggota kamar menjadi dua sif (sebelum Subuh dan sesudah Subuh).",
      "3. Menetapkan budaya mandi bersih-efisien maksimal 7 menit per siswa.",
      "4. Menugaskan ketua kamar mengatur ketertiban giliran mandi tanpa saling menyerobot.",
      "5. Memantau ketuntasan persiapan mandi seluruh siswa sebelum pukul 06.00 WIB."
    ]
  },
  tpl_bangun_18: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 18: Siswa Ranjang Atas (Bunk Bed) Malas Turun Saat Dibangunkan Pagi",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 18] Siswa yang menempati ranjang tingkat bagian atas (upper bunk bed) cenderung lebih sulit dibangunkan dan malas menuruni tangga ranjang di pagi hari karena posisi ranjang atas yang kurang terjangkau pandangan langsung.",
    solusi: "Menerapkan teknik Environmental Accessibility Adjustment, Penataan Pasangan Ranjang (Bunk-Mate Pairing), dan Pengawasan Aktif. Mekanisme yang dilakukan: (1) Pemeriksaan Langsung Ranjang Atas: Wali asuh menggunakan pijakan/tangga ranjang untuk menyapa langsung siswa di ranjang atas; (2) Sistem Bunk-Mate Accountability: Memasangkan penghuni ranjang bawah dan ranjang atas sebagai pasangan saling membangunkan; (3) Rotasi Posisi Ranjang: Melakukan rotasi atau memindahkan siswa yang sangat sulit bangun ke ranjang bawah dekat pintu agar lebih mudah dipantau; (4) Aturan Turun Ranjang Pukul 04.35 WIB: Mewajibkan penghuni ranjang atas sudah turun ke lantai kamar pukul 04.35 WIB; (5) Evaluasi Harian: Memantau kepatuhan pasangan ranjang.",
    mekanisme: [
      "1. Melakukan pemeriksaan visual langsung ke seluruh ranjang tingkat atas saat membangunkan siswa.",
      "2. Menerapkan sistem tanggung jawab berpasangan (Bunk-Mate System) antara ranjang atas dan bawah.",
      "3. Menata ulang penempatan kasur (memindahkan siswa yang kronis sulit bangun ke ranjang bawah).",
      "4. Mewajibkan siswa ranjang atas turun dari tangga kasur maksimal pukul 04.35 WIB.",
      "5. Mengevaluasi ketepatan waktu bangun pasangan ranjang tingkat setiap pekan."
    ]
  },
  tpl_bangun_19: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 19: Tertidur di Dalam Kamar Mandi Pagi Hari karena Masih Mengantuk",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 19] Siswa berada di dalam bilik kamar mandi terlalu lama (lebih dari 20 menit) saat pagi hari dan ketika diketuk ternyata duduk mengantuk/tertidur di dalam kamar mandi sehingga menghambat antrean teman lainnya.",
    solusi: "Menerapkan intervensi Keselamatan Kamar Mandi (Bathroom Safety Monitoring), Sleep Hygiene, dan Aktivasi Kesadaran Pagi. Mekanisme yang dilakukan: (1) Pengawasan Durasi Kamar Mandi: Mengetuk pintu bilik kamar mandi jika siswa berada di dalam lebih dari 8 menit demi keselamatan; (2) Aktivasi Sebelum Masuk Kamar Mandi: Mewajibkan siswa melakukan peregangan ringan dan minum air putih di kamar sebelum berjalan ke kamar mandi agar tidak linglung/mengantuk; (3) Evaluasi Jam Tidur Malam: Memastikan siswa mendapatkan tidur malam cukup 7–8 jam sejak pukul 21.30 WIB; (4) Edukasi Bahaya Terpeleset: Mengingatkan risiko jatuh di kamar mandi jika masih setengah tertidur; (5) Monitoring Harian: Memantau kelancaran aktivitas mandi pagi.",
    mekanisme: [
      "1. Memantau durasi penggunaan bilik kamar mandi pagi dan mengetuk pintu bila melebihi 8 menit.",
      "2. Membimbing siswa melakukan peregangan tubuh 2 menit di kamar sebelum menuju kamar mandi.",
      "3. Mengevaluasi kecukupan jam tidur malam siswa agar tidak mengalami kantuk ekstrem di pagi hari.",
      "4. Mengedukasi siswa tentang keselamatan diri di kamar mandi dan tenggang rasa antrean.",
      "5. Memastikan kelancaran rotasi mandi pagi di seluruh lorong asrama."
    ]
  },
  tpl_bangun_20: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 20: Sulit Bangun Pagi Pasca Kembali dari Libur Panjang di Rumah",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 20] Pada minggu pertama kembali ke asrama seusai masa libur semester di rumah, banyak siswa mengalami keterlambatan bangun pagi karena terbiasa tidur larut malam dan bangun siang selama berada di rumah.",
    solusi: "Menerapkan program Re-Orientasi Habituasi Asrama (Circadian Reset Program), Parenting Alignment, dan Behavioral Shaping. Mekanisme yang dilakukan: (1) Briefing Penyesuaian Kembali: Mengadakan apel malam penyambutan untuk menyegarkan kembali jadwal disiplin tidur pukul 21.30 WIB dan bangun pukul 04.30 WIB; (2) Penyesuaian Bertahap & Olahraga Sore: Mengadakan olahraga sore hari agar tubuh siswa lelah secara sehat dan mudah tertidur tepat waktu di malam hari; (3) Penguatan Alarm & Patroli Pagi: Mengintensifkan pendampingan bangun pagi oleh seluruh wali asuh selama 7 hari pertama pasca-libur; (4) Evaluasi Buku Pantau Liburan: Meninjau catatan jadwal tidur siswa selama di rumah; (5) Apresiasi Adaptasi Cepat: Memberikan pujian bagi kamar yang langsung tertib sejak hari pertama.",
    mekanisme: [
      "1. Mengadakan briefing re-orientasi jadwal harian asrama pada hari pertama siswa kembali dari liburan.",
      "2. Menyelenggarakan aktivitas fisik/olahraga sore untuk membantu percepatan adaptasi jam tidur malam.",
      "3. Mengintensifkan patroli lampu malam pukul 21.30 WIB dan pembangungan pagi pukul 04.30 WIB.",
      "4. Mengevaluasi buku pantau kegiatan liburan siswa bersama orang tua/wali.",
      "5. Memantau pemulihan ritme bangun pagi siswa selama pekan pertama masuk asrama."
    ]
  },
  tpl_bangun_21: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 21: Bangun Tepat Waktu Namun Berlama-lama Mengobrol hingga Terlambat Berpakaian Seragam",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 21] Siswa sebenarnya sudah bangun pagi pukul 04.30 WIB, namun setelah mandi pagi justru berlama-lama mengobrol santai dan bercermin di kamar sehingga terlambat mengenakan seragam sekolah dan terlambat turun sarapan.",
    solusi: "Menerapkan metode Time-Boxing Management, Task-Centered ADL, dan Visual Countdown Timer. Mekanisme yang dilakukan: (1) Analisis Kebocoran Waktu Pagi: Mengidentifikasi aktivitas mengobrol yang menghabiskan waktu antara pukul 05.30–06.10 WIB; (2) Penerapan Time-Boxing: Menetapkan batas waktu tegas (Pukul 05.45 WIB seluruh siswa wajib sudah berseragam lengkap, Pukul 06.00 WIB bergerak ke ruang makan); (3) Pengingat Lonceng Transisi: Membunyikan bel pengingat 10 menit sebelum waktu sarapan; (4) Peran Ketua Kamar: Menugaskan ketua kamar memastikan seluruh anggota mengenakan seragam sebelum mengobrol; (5) Evaluasi Ketepatan Waktu: Memantau kehadiran kamar di ruang makan tepat pukul 06.00 WIB.",
    mekanisme: [
      "1. Mengidentifikasi titik kebocoran waktu persiapan pagi seusai mandi di kamar asrama.",
      "2. Menerapkan metode Time-Boxing (batas waktu berseragam lengkap maksimal pukul 05.45 WIB).",
      "3. Menggunakan pengingat waktu (bel transisi) 10 menit sebelum jadwal sarapan pagi.",
      "4. Memberdayakan ketua kamar untuk memverifikasi kerapian seragam anggota kamar sebelum pukul 06.00 WIB.",
      "5. Mencatat ketepatan kehadiran sarapan dan apel pagi setiap hari."
    ]
  },
  tpl_bangun_22: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Bangun Tidur 22: Mengigau / Gelisah Tidur Malam & Bangun Pagi dalam Kondisi Lelah Emosional",
    isTemplateRhk: true,
    kategoriTemplate: "bangun_tidur",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH BANGUN TIDUR 22] Siswa sering mengalami tidur gelisah, mengigau, atau terbangun karena mimpi buruk di malam hari, sehingga saat waktu bangun pagi pukul 04.30 WIB tampak pucat, kelelahan emosional, dan sulit berkonsentrasi.",
    solusi: "Mengintegrasikan pendekatan Trauma-Informed Sleep Support (Bath), Konseling Relaksasi Malam, dan Pembiasaan Adab Tidur Spiritual. Mekanisme yang dilakukan: (1) Observasi & Konseling Empatik: Menggali pengalaman stres atau ketakutan yang memicu mimpi buruk siswa; (2) Rutinitas Penenang Sebelum Tidur (Wind-Down Routine): Membimbing siswa berwudhu sebelum tidur, membersihkan kasur, dan membaca doa/dzikir pelindung diri; (3) Penataan Pencahayaan Tidur: Memasang lampu tidur redup yang memberikan rasa aman psikologis (psychological safety) di kamar; (4) Pendampingan Bangun Pagi Lembut: Membangunkan siswa dengan sapaan menenangkan dan memberi air putih hangat; (5) Koordinasi Psikolog/UKS: Melakukan rujukan konseling lanjutan bila gangguan tidur berlanjut.",
    mekanisme: [
      "1. Melakukan asesmen psikososial terhadap pemicu mimpi buruk dan kegelisahan tidur siswa.",
      "2. Membimbing rutinitas relaksasi dan adab tidur (berwudhu, merapikan kasur, dan berdoa sebelum tidur).",
      "3. Menyesuaikan pencahayaan lampu tidur malam yang redup dan menenangkan di kamar.",
      "4. Membangunkan siswa secara lembut di pagi hari disertai afirmasi rasa aman.",
      "5. Memantau kualitas tidur malam dan kebugaran emosional siswa bersama tim konselor."
    ]
  },

  // --- TAMBAHAN 18 VARIASI BARU PERMASALAHAN SHOLAT & IBADAH (tpl_sholat_5 s.d. tpl_sholat_22) ---
  tpl_sholat_5: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 5: Berwudhu Terburu-buru / Tidak Sempurna & Bermain Air di Tempat Wudhu",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 5] Saat menjelang waktu sholat berjamaah, beberapa siswa terlihat berwudhu secara terburu-buru tanpa memperhatikan basuhan anggota wudhu yang sempurna, serta saling mencipratkan air dan bercanda di area keran wudhu musala.",
    solusi: "Menerapkan metode Direct Modeling & Demonstration, Pengawasan Area Wudhu, dan Edukasi Fiqih Thaharah (Bersuci). Mekanisme yang dilakukan: (1) Pengawasan Langsung Area Wudhu: Wali asuh berdiri mendampingi di area tempat wudhu 10 menit sebelum azan; (2) Praktik Simulasi Wudhu Sempurna: Mendemonstrasikan urutan rukun dan sunnah wudhu secara benar serta hemat air; (3) Pengaturan Antrean Keran: Mengatur barisan antrean wudhu agar tidak berdesakan dan tidak saling mencipratkan air; (4) Pembiasaan Doa Setelah Wudhu: Memandu siswa melafalkan doa selesai berwudhu sebelum melangkah masuk ke musala; (5) Evaluasi Ketertiban: Memantau kerapian dan kesempurnaan wudhu siswa setiap hari.",
    mekanisme: [
      "1. Mengawasi langsung aktivitas siswa di area tempat wudhu menjelang waktu sholat berjamaah.",
      "2. Memberikan bimbingan praktik (modeling) tata cara berwudhu yang sempurna sesuai rukun thaharah.",
      "3. Menertibkan antrean keran wudhu dan mengedukasi penghematan air bersih.",
      "4. Membiasakan siswa membaca doa selesai wudhu dan berjalan tenang memasuki musala.",
      "5. Mengevaluasi ketertiban thaharah siswa dalam jurnal pembinaan ibadah harian."
    ]
  },
  tpl_sholat_6: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 6: Belum Hafal Bacaan Sholat Fardhu & Merasa Malu/Minder dengan Teman Sebaya",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 6] Siswa tampak hanya mengikuti gerakan sholat secara diam dan ragu-ragu karena belum hafal bacaan doa iftitah, ruku', sujud, serta tahiyat, namun merasa malu untuk mengakui hal tersebut di hadapan teman sebayanya.",
    solusi: "Mengintegrasikan pendekatan Vygotsky Scaffolding, Konseling Spiritual Non-Shaming, dan Bimbingan Privat Ibadah. Mekanisme yang dilakukan: (1) Asesmen Privat Ramah Anak: Memetakan hafalan bacaan sholat siswa secara personal di ruang bimbingan tanpa diketahui teman lain; (2) Penyediaan Buku Saku & Kartu Hafalan: Memberikan kartu panduan bacaan sholat bertahap yang mudah dihafalkan per bagian; (3) Sesi Coaching Privat 15 Menit: Membimbing pelafalan bacaan sholat secara intensif setiap sore selama 15 menit; (4) Penguatan Self-Efficacy (Bandura): Memberikan apresiasi atas setiap satu bacaan rukun sholat yang berhasil dihafal; (5) Evaluasi Bertahap: Memantau kelancaran bacaan sholat siswa hingga mandiri penuh.",
    mekanisme: [
      "1. Melakukan asesmen hafalan bacaan sholat secara privat dengan menjaga privasi dan harga diri siswa.",
      "2. Membagikan kartu saku panduan bacaan sholat terstruktur (metode chunking per rukun sholat).",
      "3. Melaksanakan bimbingan privat (coaching) pelafalan bacaan sholat 15 menit setiap hari.",
      "4. Memberikan penguatan positif (affirmation) untuk meningkatkan kepercayaan diri spiritual siswa.",
      "5. Mengevaluasi ketuntasan hafalan bacaan sholat dari takbiratul ihram hingga salam."
    ]
  },
  tpl_sholat_7: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 7: Terburu-buru Keluar Musala Seusai Salam Tanpa Mengikuti Dzikir & Doa Bersama",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 7] Begitu imam mengucapkan salam terakhir sholat fardhu berjamaah, sejumlah siswa di barisan belakang langsung berdiri dan bergegas keluar pintu musala tanpa mengikuti rangkaian wirid, dzikir, dan doa bersama.",
    solusi: "Menerapkan metode Social Group Work, Pembiasaan Regulasi Diri Spiritual (Mindfulness Dzikir), dan Penataan Barisan Pintu Musala. Mekanisme yang dilakukan: (1) Edukasi Makna Dzikir Ba'da Sholat: Menjelaskan manfaat dzikir dan doa pasca-sholat bagi ketenangan batin serta adab berjamaah; (2) Penempatan Wali Asuh di Shaf Belakang: Wali asuh duduk di shaf paling belakang dekat pintu untuk memberi teladan ketenangan berdzikir; (3) Pelibatan Siswa Memimpin Doa: Menjadwalkan siswa secara bergilir untuk memimpin bacaan istighfar, tasbih, tahmid, takbir, dan doa singkat setelah sholat; (4) Pembiasaan Salam Mushafahah: Membudayakan bersalaman tertib antar-jamaah setelah doa selesai sebelum keluar musala; (5) Evaluasi Ketertiban: Memantau kekhidmatan penutupan sholat berjamaah.",
    mekanisme: [
      "1. Memberikan bimbingan mengenai adab berdzikir dan berdoa seusai sholat fardhu berjamaah.",
      "2. Menempatkan wali asuh di shaf belakang untuk menjaga ketenangan jamaah hingga doa selesai.",
      "3. Melibatkan siswa secara bergiliran memimpin wirid dan doa singkat ba'da sholat.",
      "4. Membiasakan tradisi bersalaman (mushafahah) secara tertib setelah doa penutup.",
      "5. Memantau kedisiplinan siswa mengikuti rangkaian sholat hingga tuntas."
    ]
  },
  tpl_sholat_8: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 8: Mengenakan Pakaian Tidak Rapi / Kaos Kotor Berbau Keringat Saat Sholat Berjamaah",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 8] Siswa berangkat ke musala untuk sholat Maghrib/Isya masih mengenakan kaos olahraga yang basah oleh keringat atau pakaian tidur yang kusut serta tidak memakai peci/sarung yang bersih, sehingga mengganggu kekhusyukan jamaah di sebelahnya.",
    solusi: "Mengintegrasikan Pembinaan Adab Berpakaian Ibadah (RHK 3) dengan Kemandirian Higiene Pakaian (ADL RHK 2). Mekanisme yang dilakukan: (1) Inspeksi Kerapian Pra-Musala: Memeriksa kelayakan dan kebersihan pakaian ibadah siswa di lorong asrama sebelum berangkat ke musala; (2) Penyiapan Gantungan Khusus Alat Sholat: Mewajibkan setiap siswa memiliki gantungan khusus berisi baju koko/pakaian bersih, sarung, sajadah, dan peci/mukena bersih di lemari; (3) Jadwal Cuci Perlengkapan Ibadah: Menetapkan jadwal mencuci sarung/mukena dan sajadah setiap hari Jumat/Sabtu; (4) Edukasi Adab Menghadap Tuhan: Menanamkan kesadaran mengenakan pakaian terbaik dan harum saat beribadah; (5) Evaluasi Mingguan: Memberikan apresiasi bagi kamar dengan perlengkapan ibadah paling bersih.",
    mekanisme: [
      "1. Melakukan pengecekan kerapian dan kebersihan pakaian sholat siswa sebelum menuju musala.",
      "2. Mewajibkan penataan kompartemen khusus perlengkapan ibadah (sarung, baju bersih, peci/mukena) di lemari.",
      "3. Menjadwalkan pencucian rutin perlengkapan sholat setiap akhir pekan.",
      "4. Memberikan edukasi nilai kesucian pakaian (thaharah pakaian) dan kenyamanan jamaah.",
      "5. Mengevaluasi kerapian berbusana ibadah siswa setiap waktu sholat berjamaah."
    ]
  },
  tpl_sholat_9: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 9: Mengantuk & Tertidur Saat Mendengarkan Kultum / Tausiyah Ba'da Maghrib",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 9] Saat sesi kultum dan bimbingan pembinaan karakter keagamaan ba'da sholat Maghrib di musala, banyak siswa tampak menyandarkan badan ke dinding, menguap berulang kali, hingga tertidur sehingga materi tidak terserap.",
    solusi: "Menerapkan metode Interactive Spiritual Pedagogy, Dialogis Dua Arah, dan Manajemen Posisi Duduk Jamaah. Mekanisme yang dilakukan: (1) Penataan Posisi Duduk: Mengarahkan seluruh siswa duduk merapat di tengah ruang musala (tidak bersandar di tembok/tiang belakang); (2) Metode Kultum Interaktif 10 Menit: Mengemas tausiyah secara singkat, padat, menggunakan kisah inspiratif dan tanya-jawab langsung (active learning); (3) Pelibatan Siswa Kultum Sebaya: Memberikan kesempatan siswa menyampaikan kultum singkat 5 menit secara bergilir; (4) Catatan Intisari Kultum: Membimbing siswa mencatat 2 poin hikmah kultum di buku saku ibadah; (5) Apresiasi Kuis Hikmah: Memberikan pujian bagi siswa yang mampu menjawab pertanyaan refleksi kultum.",
    mekanisme: [
      "1. Menertibkan posisi duduk jamaah siswa agar merapat ke depan dan tidak bersandar di dinding belakang.",
      "2. Mengubah metode penyampaian kultum menjadi dialogis, interaktif, dan berdurasi efektif (10-12 menit).",
      "3. Menjadwalkan program latihan kultum sebaya (peer preaching) secara bergilir antar-kamar.",
      "4. Mewajibkan pencatatan 2 poin hikmah tausiyah pada buku jurnal ibadah siswa.",
      "5. Mengadakan tanya-jawab reflektif di akhir kultum untuk menjaga fokus dan antusiasme siswa."
    ]
  },
  tpl_sholat_10: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 10: Menolak Menjadi Muazin atau Imam/Pemimpin Doa karena Gugup & Kurang Percaya Diri",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 10] Siswa menolak dan menghindar ketika mendapat giliran jadwal mengumandangkan azan atau memimpin doa di musala asrama karena mengalami kecemasan tampil (performance anxiety) dan takut ditertawakan jika salah lafal.",
    solusi: "Menerapkan pendekatan Behavioral Rehearsal (Simulasi Terarah), Self-Efficacy Building (Bandura), dan Iklim Jamaah Suportif. Mekanisme yang dilakukan: (1) Latihan Simulasi di Luar Jam Sholat: Melatih siswa melafalkan azan dan iqamah di musala saat kosong bersama wali asuh; (2) Menciptakan Psychological Safety: Menegaskan aturan dilarang keras menertawakan teman yang sedang belajar azan atau memimpin doa; (3) Pendampingan Bertahap (Gradual Exposure): Memulai dari memimpin iqamah, lalu azan sholat Ashar/Dzuhur, hingga sholat Maghrib/Subuh; (4) Penguatan Positif: Memberikan apresiasi hangat seusai siswa berani tampil mengumandangkan azan; (5) Evaluasi Keberanian: Memantau jadwal rotasi muazin seluruh siswa.",
    mekanisme: [
      "1. Melaksanakan latihan privat pelafalan azan, iqamah, dan doa bersama wali asuh.",
      "2. Membangun kesepakatan jamaah ramah belajar (melarang ejekan/tertawaan saat teman bertugas).",
      "3. Menerapkan eksposur bertahap (mulai dari iqamah, doa pendek, hingga mengumandangkan azan).",
      "4. Memberikan afirmasi positif segera setelah siswa menyelesaikan tugasnya di musala.",
      "5. Memantau pemerataan jadwal petugas ibadah mingguan di asrama."
    ]
  },
  tpl_sholat_11: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 11: Meninggalkan Sholat Ashar atau Isya karena Kelelahan Setelah Bermain/Belajar",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 11] Siswa tertidur di kamar pada sore hari menjelang waktu Ashar atau langsung tidur malam seusai belajar mandiri pukul 20.30 WIB sebelum menunaikan sholat Isya berjamaah.",
    solusi: "Menerapkan Manajemen Jadwal Transisi Asrama, Pengawasan Presensi Kamar-ke-Musala, dan Pembinaan Tanggung Jawab Ibadah. Mekanisme yang dilakukan: (1) Sinkronisasi Jadwal Belajar & Sholat Isya: Mengatur jadwal sholat Isya berjamaah dilaksanakan terlebih dahulu sebelum sesi belajar malam selesai atau memastikan tidak ada siswa tidur sebelum sholat Isya; (2) Larangan Tidur Sore Menjelang Ashar: Membatasi waktu istirahat siang hanya pukul 13.30–14.45 WIB agar pukul 15.00 WIB siswa siap berwudhu sholat Ashar; (3) Cek Kehadiran Per Kamar: Ketua kamar mencocokkan jumlah anggota kamar di shaf musala; (4) Pendampingan Qadha/Sholat Segera: Membimbing siswa yang tertidur untuk segera berwudhu dan menunaikan sholat; (5) Evaluasi Jurnal 5 Waktu: Memeriksa kelengkapan sholat harian siswa.",
    mekanisme: [
      "1. Menata jadwal istirahat siang dan belajar malam agar tidak berbenturan dengan waktu sholat Ashar dan Isya.",
      "2. Membunyikan pengingat persiapan wudhu Ashar pukul 15.00 WIB dan memeriksa seluruh kamar.",
      "3. Melakukan verifikasi kehadiran anggota kamar di musala oleh ketua kamar dan wali asuh.",
      "4. Membimbing siswa yang sempat tertidur agar segera berwudhu dan melaksanakan sholat.",
      "5. Memantau ketuntasan ibadah sholat 5 waktu dalam kartu kendali spiritual harian."
    ]
  },
  tpl_sholat_12: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 12: Kurang Menjaga Kebersihan Musala & Meninggalkan Sarung/Sajadah Berserakan",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 12] Seusai pelaksanaan sholat berjamaah dan mengaji di musala asrama, ditemukan beberapa sarung, sajadah, dan Al-Qur'an ditinggalkan berserakan di karpet musala tanpa dilipat dan dikembalikan ke rak penyimpanan.",
    solusi: "Mengintegrasikan Pembinaan Adab Memuliakan Rumah Ibadah & Mushaf dengan Task-Centered Responsibility. Mekanisme yang dilakukan: (1) Edukasi Adab Mushaf & Musala: Menanamkan rasa hormat dalam merawat Al-Qur'an dan menjaga kerapian musala; (2) Aturan 'Lipat & Simpan Sebelum Keluar': Mewajibkan setiap siswa melipat sajadah sendiri dan menyusun kembali Al-Qur'an di rak sesuai urutan sebelum meninggalkan musala; (3) Penjadwalan Piket Takmir Siswa: Membentuk tim piket kebersihan dan kerapian musala harian per kamar; (4) Pelabelan Sarung & Sajadah: Memberi label nama pada perlengkapan sholat agar pemiliknya bertanggung jawab penuh; (5) Inspeksi Pasca-Ibadah: Wali asuh memeriksa kerapian musala setiap selesai kegiatan.",
    mekanisme: [
      "1. Memberikan bimbingan adab memuliakan Al-Qur'an dan menjaga kesucian ruang musala asrama.",
      "2. Menerapkan kebiasaan wajib melipat sajadah dan mengembalikan mushaf Al-Qur'an ke rak seusai mengaji.",
      "3. Membentuk jadwal piket Takmir Musala Siswa secara bergilir antar-kamar.",
      "4. Memberi identitas nama pada setiap sarung, mukena, dan sajadah milik siswa.",
      "5. Melakukan pemeriksaan kerapian musala bersama petugas piket seusai sholat berjamaah."
    ]
  },
  tpl_sholat_13: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 13: Terlambat Berangkat Sholat Jumat Berjamaah & Mengobrol Saat Khutbah Jumat",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 13] Pada hari Jumat siang, beberapa siswa putra lambat bersiap mandi/ganti baju koko sehingga berangkat ke masjid menjelang khutbah dimulai, serta terlihat mengobrol dengan teman di sampingnya saat khatib sedang menyampaikan khutbah Jumat.",
    solusi: "Menerapkan Pembinaan Fiqih & Adab Sholat Jumat, Apel Persiapan Jumat Pukul 11.15 WIB, serta Tugas Refleksi Khutbah. Mekanisme yang dilakukan: (1) Apel Persiapan Sholat Jumat: Mengumpulkan seluruh siswa putra pukul 11.15 WIB dalam pakaian muslim bersih untuk berangkat bersama ke masjid sebelum pukul 11.30 WIB; (2) Edukasi Hukum Menyimak Khutbah: Menjelaskan ketentuan agama bahwa berbicara saat khutbah Jumat berlangsung dapat menggugurkan pahala Jumat; (3) Penyebaran Posisi Duduk & Pengawasan: Wali asuh mendampingi di beberapa baris shaf masjid; (4) Tugas Rangkuman Khutbah Jumat: Mewajibkan siswa mencatat tema dan 3 pesan inti khatib seusai sholat Jumat; (5) Evaluasi & Diskusi: Membahas pesan khutbah Jumat saat apel sore asrama.",
    mekanisme: [
      "1. Melaksanakan apel kesiapan keberangkatan Sholat Jumat tepat pukul 11.15 WIB di halaman asrama.",
      "2. Mengedukasi siswa mengenai adab hari Jumat dan kewajiban diam menyimak khutbah Jumat.",
      "3. Mendampingi siswa di dalam masjid untuk memastikan ketenangan dan kekhusyukan shaf.",
      "4. Memberikan tugas merangkum intisari khutbah Jumat di buku jurnal keagamaan siswa.",
      "5. Mengevaluasi hasil catatan khutbah Jumat pada sesi bimbingan sore hari."
    ]
  },
  tpl_sholat_14: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 14: Siswa Putri yang Sedang Berhalangan (Haid) Tidak Mengikuti Pembinaan Keputrian/Dzikir",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 14] Siswa putri yang sedang mengalami masa haid (menstruasi) memanfaatkan waktu sholat berjamaah untuk tidur-tiduran atau bermain di kamar tanpa mengikuti sesi pembinaan keputrian, dzikir, dan kajian akhlak yang telah disiapkan.",
    solusi: "Menerapkan program Bimbingan Keputrian Terstruktur (Social Group Work Putri), Pencatatan Buku Siklus Kesehatan Reproduksi, dan Pembinaan Spiritual Alternatif. Mekanisme yang dilakukan: (1) Pencatatan & Verifikasi Buku Haid: Wali asuh putri mencatat siswa yang berhalangan pada buku pemantauan kesehatan reproduksi secara tertib; (2) Penyelenggaraan Halaqah Keputrian: Mengumpulkan siswa yang berhalangan di serambi musala/ruang bimbingan untuk mengikuti dzikir pagi/petang, kajian fiqih wanita, dan edukasi kebersihan menstruasi (PHBS); (3) Pelibatan Tugas Sosial: Menugaskan siswa membantu kerapian serambi musala atau menyimak hafalan doa; (4) Konseling Kesehatan Reproduksi: Memberikan edukasi manajemen nyeri haid (dismenore) dan kebersihan pembalut; (5) Evaluasi Kehadiran: Memastikan seluruh siswa putri tetap produktif dan terbina.",
    mekanisme: [
      "1. Mencatat dan memverifikasi jadwal siklus menstruasi siswa putri pada buku kendali wali asuh putri.",
      "2. Mengarahkan siswa yang berhalangan sholat untuk mengikuti Halaqah Keputrian di serambi musala/aula.",
      "3. Mengisi sesi keputrian dengan dzikir, doa, kajian akhlak, serta edukasi fiqih dan higiene kewanitaan.",
      "4. Memberikan pendampingan kesehatan UKS bagi siswa putri yang mengalami nyeri haid (dismenore).",
      "5. Mengevaluasi ketertiban dan partisipasi aktif seluruh siswa putri pada jam pembinaan ibadah."
    ]
  },
  tpl_sholat_15: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 15: Saling Dorong & Berebut Shaf atau Tempat Duduk Favorit di Musala",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 15] Siswa terlibat aksi saling dorong dan berebut tempat duduk di dekat kipas angin atau tiang musala menjelang iqamah, yang memicu keributan suara dan merusak kekhidmatan suasana musala asrama.",
    solusi: "Menerapkan metode Pengaturan Shaf Tertib (Structured Seating Queue), Pembinaan Akhlak Mengutamakan Sahabat (Itsar), dan Social Group Work. Mekanisme yang dilakukan: (1) Aturan Mengisi Shaf dari Depan: Mewajibkan siswa yang masuk musala terlebih dahulu mengisi shaf terdepan secara berurutan dari tengah ke samping (tidak membooking tempat di dekat kipas angin); (2) Pemerataan Arah Kipas Angin: Mengatur osilasi kipas angin musala agar udara sejuk merata ke seluruh shaf; (3) Bimbingan Adab Keutamaan Shaf Pertama: Menjelaskan hadis dan keutamaan mengisi shaf bagian depan secara rapi dan rapat; (4) Pengawasan Iqamah: Wali asuh meluruskan dan merapatkan shaf sebelum takbiratul ihram dimulai; (5) Evaluasi Ketertiban: Memberikan teguran edukatif bagi siswa yang membuat kegaduhan di musala.",
    mekanisme: [
      "1. Menerapkan aturan wajib mengisi shaf musala dari barisan paling depan secara berurutan.",
      "2. Menata arah kipas angin dan ventilasi musala agar seluruh area shaf terasa sejuk merata.",
      "3. Memberikan edukasi keutamaan merapatkan shaf dan adab ketenangan di dalam rumah ibadah.",
      "4. Memandu pelurusan dan kerapatan shaf secara langsung sebelum imam memulai takbiratul ihram.",
      "5. Memantau ketertiban jamaah dan mengapresiasi kamar yang paling tertib memasuki musala."
    ]
  },
  tpl_sholat_16: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 16: Malas Mengikuti Hafalan Surat Pendek (Juz Amma) & Doa Harian Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 16] Siswa kurang bersemangat dan sering tidak menyetorkan target hafalan surat-surat pendek Al-Qur'an (Juz Amma) serta doa-doa harian pada sesi pembinaan rohani malam karena merasa sulit menghafal.",
    solusi: "Mengintegrasikan metode Audio-Visual Repetition (Murattal Berjamaah), Peer Pairing (Setoran Berpasangan), dan Positive Reinforcement. Mekanisme yang dilakukan: (1) Pembacaan Bersama (Choral Recitation): Memandu pembacaan 1 surat pendek secara bersama-sama berulang 3 kali setiap selesai sholat fardhu sehingga siswa hafal secara alami melalui pendengaran; (2) Target Mikro Terukur (1 Hari 2 Ayat): Memecah target hafalan menjadi 2–3 ayat pendek per hari agar tidak membebani memori siswa; (3) Sistem Setoran Sebaya: Memasangkan siswa dengan teman sekamar untuk saling menyimak hafalan sebelum disetorkan ke wali asuh; (4) Kartu Bintang Tahfidz: Memberikan paraf dan bintang apresiasi pada kartu setoran hafalan; (5) Evaluasi Akhir Pekan: Mengadakan murajaah (pengulangan hafalan) bersama setiap malam Jumat.",
    mekanisme: [
      "1. Membiasakan pelafalan surat pendek Juz Amma secara berjamaah seusai sholat lima waktu.",
      "2. Menerapkan metode chunking hafalan (target ringan 2-3 ayat per hari sesuai kemampuan siswa).",
      "3. Memfasilitasi latihan simak-menyimak hafalan secara berpasangan dengan teman sekamar.",
      "4. Mencatat capaian setoran hafalan pada Kartu Kendali Tahfidz & Doa Harian.",
      "5. Menyelenggarakan sesi murajaah bersama dan pemberian apresiasi setiap akhir pekan."
    ]
  },
  tpl_sholat_17: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 17: Beralasan Sarung/Mukena Basah Dicuci untuk Tidak Mengikuti Sholat Berjamaah",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 17] Siswa tidak hadir di musala saat waktu sholat berjamaah dengan alasan satu-satunya sarung atau mukena miliknya sedang basah dicuci dan belum kering di jemuran.",
    solusi: "Menerapkan Manajemen Logistik Perlengkapan Ibadah Cadangan, Kemandirian Jadwal Cuci (ADL), dan Pengawasan Kehadiran Ibadah. Mekanisme yang dilakukan: (1) Penyediaan Lemari Wakaf/Pinjaman Musala: Menyediakan stok sarung, mukena, dan peci bersih cadangan di lemari musala sehingga tidak ada alasan meninggalkan sholat berjamaah; (2) Pengaturan Jadwal Cuci Pagi Hari: Membimbing siswa mencuci perlengkapan ibadah pada pagi hari yang cerah (bukan sore menjelang Maghrib) atau bergantian dengan celana panjang/pakaian muslim bersih; (3) Verifikasi Alasan di Kamar: Memeriksa kebenaran alasan siswa dan langsung meminjamkan perlengkapan cadangan untuk ikut sholat berjamaah; (4) Edukasi Prioritas Ibadah: Menanamkan pemahaman bahwa kewajiban sholat tidak boleh gugur karena kendala teknis sepele; (5) Monitoring Kehadiran: Memastikan kehadiran siswa 100% di musala.",
    mekanisme: [
      "1. Menyediakan stok sarung, mukena, dan peci bersih cadangan di lemari inventaris musala asrama.",
      "2. Membimbing siswa mengatur jadwal pencucian alat sholat pada pagi hari saat cuaca cerah.",
      "3. Mengarahkan siswa yang sarungnya basah untuk mengenakan celana panjang muslim rapi atau meminjam sarung cadangan.",
      "4. Memberikan edukasi tanggung jawab persiapan perlengkapan ibadah sebelum waktu sholat tiba.",
      "5. Memantau kehadiran penuh siswa dalam setiap pelaksanaan sholat berjamaah."
    ]
  },
  tpl_sholat_18: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Sholat 18: Kehilangan Motivasi Beribadah & Merasa Doanya Tidak Dikabulkan Saat Mengalami Masalah Keluarga",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH SHOLAT 18] Siswa tampak murung, malas melaksanakan sholat dan berdoa, serta mengungkapkan kekecewaan spiritual (spiritual distress) karena merasa keadaannya dan kesulitan ekonomi keluarganya tidak kunjung berubah.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial Klinis berbasis Spiritual Counseling, Cognitive Restructuring (CBT), dan Logotherapy (Frankl - Pemaknaan Hidup). Mekanisme yang dilakukan: (1) Mendengarkan Empatik Tanpa Menghakimi (OARS): Menerima curahan hati dan kesedihan siswa di ruang konseling dengan penuh kehangatan tanpa langsung menceramahi secara dogmatis; (2) Konseling Pemaknaan Spiritual (Spiritual Reframing): Membantu siswa memaknai ibadah dan doa sebagai sumber kekuatan batin, ketenangan jiwa, serta ikhtiar menuntut ilmu di Sekolah Rakyat untuk mengangkat derajat keluarga; (3) Kisah Keteladanan & Harapan (Instilling Hope): Membagikan kisah tokoh sukses yang bangkit dari keterbatasan melalui ketekunan ibadah dan belajar; (4) Pendampingan Muhasabah & Doa Personal: Menemani siswa berdoa dengan bahasa hati yang menenangkan; (5) Monitoring Kesejahteraan Emosional: Memantau pemulihan semangat ibadah dan suasana hati siswa.",
    mekanisme: [
      "1. Melakukan sesi konseling empatik OARS untuk memvalidasi perasaan sedih dan beban keluarga yang dialami siswa.",
      "2. Menerapkan teknik Spiritual Reframing (CBT) untuk membangun kembali harapan dan makna positif ibadah.",
      "3. Menumbuhkan optimisme (Instilling Hope) bahwa pendidikan di Sekolah Rakyat adalah jalan perubahan masa depan keluarga.",
      "4. Mendampingi siswa dalam kegiatan muhasabah dan dzikir penenang hati secara suportif.",
      "5. Memantau perkembangan regulasi emosi dan konsistensi ibadah siswa secara berkala."
    ]
  },
  tpl_sholat_19: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 19: Menertawakan Teman yang Salah Melafalkan Tajwid Saat Kegiatan Tadarus Mengaji",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 19] Saat kegiatan tadarus Al-Qur'an bergilir di musala, beberapa siswa spontan tertawa dan mengejek teman yang terbata-bata atau salah melafalkan makhraj huruf, sehingga teman tersebut merasa dipermalukan dan menangis/menolak mengaji lagi.",
    solusi: "Menerapkan metode Restorative Circle (Social Group Work), Edukasi Adab Majelis Ilmu, dan Mediasi Empati Sebaya. Mekanisme yang dilakukan: (1) Intervensi Langsung & Penghentian Ejekan: Menghentikan tawa jamaah secara tegas dan bijaksana saat kejadian berlangsung; (2) Edukasi Pahala Belajar Mengaji: Menjelaskan hadis bahwa orang yang belajar membaca Al-Qur'an dengan terbata-bata karena berusaha keras justru mendapatkan dua pahala; (3) Mediasi & Permintaan Maaf Restoratif: Memfasilitasi siswa yang menertawakan untuk meminta maaf secara tulus dan memberikan semangat kepada temannya; (4) Pemulihan Kepercayaan Diri Korban: Mendampingi siswa yang terbata-bata secara suportif hingga berani melanjutkan bacaannya; (5) Pakta Adab Halaqah: Menetapkan aturan mutlak saling menghormati dalam majelis mengaji.",
    mekanisme: [
      "1. Menghentikan perilaku menertawakan teman secara langsung dan menenangkan suasana halaqah mengaji.",
      "2. Memberikan edukasi adab majelis ilmu dan kemuliaan orang yang berjuang belajar membaca Al-Qur'an.",
      "3. Memfasilitasi permintaan maaf restoratif dari siswa yang mengejek kepada temannya.",
      "4. Memberikan penguatan psikologis (affirmation) kepada siswa yang terbata-bata agar kembali percaya diri.",
      "5. Menegakkan komitmen bersama 'Halaqah Ramah & Bebas Ejekan' di musala asrama."
    ]
  },
  tpl_sholat_20: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 20: Melewatkan Sholat Dzuhur Berjamaah karena Langsung Tidur Siang Seusai Pulang Sekolah",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 20] Siswa yang belum melaksanakan sholat Dzuhur di masjid sekolah langsung masuk ke kamar asrama untuk tidur siang saat jam istirahat pukul 12.30 WIB hingga terlewat waktu sholat Dzuhur.",
    solusi: "Menerapkan Protokol Transisi Pulang Sekolah (School-to-Dormitory Transition Protocol), Verifikasi Sholat Dzuhur, dan Task-Centered Routine. Mekanisme yang dilakukan: (1) Checkpoint Siang Hari: Menetapkan alur wajib 'Sholat Dzuhur Berjamaah → Makan Siang → Istirahat Kamar' bagi seluruh siswa; (2) Koordinasi Wali Kelas & Masjid Sekolah: Memastikan jadwal sholat Dzuhur berjamaah terintegrasi sebelum siswa kembali ke kamar asrama; (3) Pemeriksaan Kamar Pukul 12.30 WIB: Wali asuh mengecek kamar untuk memastikan tidak ada siswa yang langsung tidur sebelum sholat Dzuhur dan makan siang; (4) Pengisian Kartu Presensi Dzuhur: Ketua kamar memparaf bukti pelaksanaan sholat Dzuhur anggota kamarnya; (5) Evaluasi Harian: Memantau kedisiplinan ibadah siang hari.",
    mekanisme: [
      "1. Menetapkan alur baku siang hari: Sholat Dzuhur Berjamaah terlebih dahulu sebelum makan siang dan istirahat kamar.",
      "2. Berkoordinasi dengan pihak sekolah dalam pengawalan rombongan siswa menuju musala/masjid.",
      "3. Melakukan pemeriksaan kamar pukul 12.30 WIB untuk mencegah siswa tidur siang sebelum sholat Dzuhur.",
      "4. Mencatat kehadiran sholat Dzuhur pada lembar kendali ketua kamar.",
      "5. Mengevaluasi kelengkapan sholat 5 waktu siswa pada apel malam."
    ]
  },
  tpl_sholat_21: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 21: Tidak Membawa Al-Qur'an / Buku Iqro dan Buku Catatan Kultum ke Musala",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 21] Siswa berangkat ke musala dengan tangan kosong tanpa membawa mushaf Al-Qur'an/buku Iqro maupun buku catatan rohani miliknya, sehingga saat sesi tadarus dan kultum hanya duduk diam atau mengganggu teman di sebelahnya.",
    solusi: "Menerapkan metode Self-Management Checklist Ibadah, Penyediaan Tas Perlengkapan Musala, dan Pengawasan Pra-Keberangkatan. Mekanisme yang dilakukan: (1) Pemeriksaan Perlengkapan di Pintu Lorong: Wali asuh dan Duta Ibadah memeriksa kelengkapan buku Iqro/Al-Qur'an dan buku catatan kultum sebelum siswa turun ke musala; (2) Penggunaan Tas/Map Khusus Musala: Membimbing siswa menyimpan buku Iqro, buku catatan kultum, dan pena dalam satu map/kantong khusus di gantungan alat sholat; (3) Pemanfaatan Mushaf Rak Musala: Menyediakan mushaf cadangan di rak musala bagi yang membutuhkan; (4) Pemeriksaan Paraf Catatan Harian: Memeriksa dan memparaf buku catatan kultum setiap selesai sholat Isya; (5) Evaluasi Mingguan: Memberikan poin kerapian administrasi ibadah siswa.",
    mekanisme: [
      "1. Memeriksa kelengkapan bawaan ibadah (Iqro/Al-Qur'an & buku catatan kultum) sebelum siswa berangkat ke musala.",
      "2. Membimbing siswa menata kantong khusus perlengkapan mengaji di lemari masing-masing.",
      "3. Mewajibkan setiap siswa menyimak mushaf masing-masing selama sesi tadarus berlangsung.",
      "4. Memberikan paraf evaluasi harian pada buku catatan kultum dan kartu mengaji siswa.",
      "5. Mengapresiasi siswa yang tertib dan lengkap membawa perlengkapan ibadah setiap hari."
    ]
  },
  tpl_sholat_22: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Sholat 22: Sikap KurangToleran & Kurang Menghargai Ketertiban Jam Ibadah Antar-Siswa",
    isTemplateRhk: true,
    kategoriTemplate: "sholat",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH SHOLAT 22] Terdapat siswa yang masih membuat suara bising atau memutar musik/berbicara keras di lorong kamar ketika teman-teman lainnya sedang melaksanakan ibadah atau doa, yang menunjukkan kurangnya kepekaan dan penghormatan terhadap kekhusyukan ibadah.",
    solusi: "Menerapkan Pembinaan Moderasi Beragama & Toleransi Sosial, Social Group Work, serta Penegakan Zona Hening Jam Ibadah. Mekanisme yang dilakukan: (1) Penetapan Zona Hening Ibadah: Menetapkan aturan seluruh area kamar dan lorong asrama wajib hening penuh selama waktu pelaksanaan ibadah berlangsung; (2) Konseling Kepekaan Sosial & Toleransi: Membimbing siswa memahami nilai saling menghormati, tenggang rasa, dan menjaga kekhusyukan ibadah sesama penghuni asrama; (3) Dialog Harmoni Kamar: Mengadakan sesi lingkaran kamar untuk memperkuat sikap saling mendukung dalam ketaatan beribadah; (4) Konsekuensi Edukatif: Memberikan teguran konstruktif dan komitmen tertulis menjaga ketenangan asrama; (5) Monitoring Iklim Asrama: Memantau terciptanya suasana ibadah yang damai dan kondusif.",
    mekanisme: [
      "1. Memberlakukan aturan Zona Hening Asrama selama jam pelaksanaan ibadah pagi, sore, dan malam.",
      "2. Melakukan bimbingan nilai toleransi, adab bertetangga kamar, dan penghormatan waktu ibadah.",
      "3. Memfasilitasi dialog harmoni antar-siswa melalui metode Social Group Work.",
      "4. Menyusun kesepakatan ketertiban lorong asrama pada jam-jam ibadah.",
      "5. Memantau suasana kondusif dan kekhidmatan ibadah di seluruh lingkungan asrama."
    ]
  },

  // --- TAMBAHAN 18 VARIASI BARU PERMASALAHAN MAKAN (tpl_makan_5 s.d. tpl_makan_22) ---
  tpl_makan_5: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 5: Membawa Makanan Berkuah dari Ruang Makan ke Kamar Tidur hingga Mengundang Semut",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 5] Siswa diam-diam membawa piring makan berisi nasi dan lauk berkuah dari ruang makan ke dalam kamar tidur asrama, lalu makan di atas kasur hingga kuah tumpah mengotori sprei dan mengundang kerumunan semut.",
    solusi: "Menerapkan kebijakan Zoning Sanitasi Asrama (Eating Zone Restriction), Task-Centered ADL, dan Kesehatan Lingkungan (PHBS). Mekanisme yang dilakukan: (1) Penertiban Pintu Ruang Makan: Mengawasi pintu keluar ruang makan agar tidak ada piring/nampan inventaris dapur yang dibawa ke gedung kamar tidur (kecuali siswa sakit di UKS); (2) Pembersihan Kasur & Sanitasi Kamar: Membimbing siswa mencuci sprei yang terkena tumpahan kuah dan membersihkan sarang semut di kamar; (3) Edukasi Sanitasi & Vektor Penyakit: Menjelaskan bahaya remah makanan di kasur yang mengundang semut, kecoa, dan tikus; (4) Pembiasaan Makan Komunal: Memastikan seluruh siswa makan bersama dengan tertib di meja ruang makan; (5) Inspeksi Kamar Harian: Memeriksa kamar dari keberadaan piring kotor dapur.",
    mekanisme: [
      "1. Menegakkan aturan larangan membawa piring/nampan makanan dari ruang makan ke kamar tidur asrama.",
      "2. Membimbing siswa membersihkan tumpahan makanan dan mencuci sprei yang kotor.",
      "3. Memberikan edukasi kesehatan lingkungan (PHBS) mengenai pencegahan hama semut, kecoa, dan tikus di kamar.",
      "4. Mendampingi seluruh siswa menyelesaikan makan secara komunal di ruang makan asrama.",
      "5. Melakukan inspeksi kamar seusai jam makan untuk memastikan tidak ada alat makan dapur di dalam kamar."
    ]
  },
  tpl_makan_6: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 6: Melewatkan Sarapan Pagi karena Terburu-buru Berangkat Sekolah hingga Lemas di Kelas",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 6] Siswa sengaja melewatkan jadwal sarapan pagi di ruang makan asrama pukul 06.00 WIB dengan alasan belum lapar atau takut terlambat ke sekolah, sehingga pada jam pelajaran kedua mengalami pusing, gemetar, dan lemas di kelas.",
    solusi: "Mengintegrasikan Manajemen Waktu Pagi (ADL), Ilmu Gizi Kognitif Sekolah, dan Pengawasan Presensi Sarapan Wajib. Mekanisme yang dilakukan: (1) Penanganan Awal Energi: Memberikan asupan teh manis hangat dan roti/nasi hangat kepada siswa yang lemas; (2) Wajib Ceklis Presensi Sarapan: Menetapkan aturan bahwa seluruh siswa wajib masuk ruang makan dan sarapan pukul 06.00 WIB sebelum diizinkan berangkat ke gedung sekolah; (3) Edukasi Glukosa Otak: Menjelaskan pentingnya sarapan pagi sebagai bahan bakar glukosa otak untuk konsentrasi belajar dan mencegah pingsan; (4) Penertiban Persiapan Pagi: Memastikan siswa sudah selesai mandi dan berseragam pukul 05.45 WIB sehingga memiliki waktu 20 menit sarapan dengan tenang; (5) Monitoring Harian: Memantau kehadiran sarapan per kamar.",
    mekanisme: [
      "1. Memberlakukan sistem presensi wajib sarapan pagi pukul 06.00 WIB bagi seluruh siswa sebelum berangkat sekolah.",
      "2. Mengedukasi siswa mengenai fungsi sarapan pagi bagi suplai glukosa otak dan ketahanan fisik di kelas.",
      "3. Menertibkan jadwal mandi dan berpakaian pagi selesai pukul 05.45 WIB agar waktu sarapan tidak terburu-buru.",
      "4. Mendampingi siswa yang kurang nafsu makan pagi untuk tetap mengonsumsi porsi sarapan hangat dan air/susu.",
      "5. Memantau ketuntasan sarapan pagi seluruh kamar bersama petugas ruang makan."
    ]
  },
  tpl_makan_7: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 7: Makan Terlalu Cepat / Tergesa-gesa tanpa Mengunyah dengan Baik hingga Tersedak",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 7] Siswa memiliki kebiasaan makan sangat terburu-buru dalam suapan besar tanpa mengunyah makanan dengan baik agar cepat selesai dan bisa bermain, sehingga sering tersedak, cegukan, dan mengeluh nyeri ulu hati (dispepsia).",
    solusi: "Menerapkan pelatihan Mindful Eating, Edukasi Fisiologi Pencernaan, dan Pengaturan Waktu Ruang Makan. Mekanisme yang dilakukan: (1) Pertolongan & Penenangan: Memberikan air putih hangat dan membimbing siswa mengatur napas saat tersedak/cegukan; (2) Edukasi Enzim Pencernaan: Menjelaskan pentingnya mengunyah makanan 20–30 kali agar kerja lambung ringan dan penyerapan gizi optimal; (3) Aturan Waktu Minimum di Ruang Makan: Menetapkan bahwa seluruh siswa duduk tenang di ruang makan minimal selama 15 menit (tidak boleh langsung berlari keluar setelah 3 menit makan); (4) Modeling Adab Makan: Wali asuh mencontohkan cara menyuap porsi sedang dan minum air secara tertib; (5) Evaluasi Perilaku Makan: Memantau kebiasaan makan tenang siswa setiap hari.",
    mekanisme: [
      "1. Mengidentifikasi siswa yang makan tergesa-gesa dan sering mengalami tersedak atau keluhan lambung.",
      "2. Mengedukasi siswa tentang teknik Mindful Eating dan fungsi mengunyah makanan bagi kesehatan pencernaan.",
      "3. Menetapkan aturan duduk tenang di ruang makan minimal 15 menit bersama kelompok kamar.",
      "4. Memberikan contoh (modeling) adab menyuap makanan secara perlahan dan sopan.",
      "5. Memantau perubahan pola makan siswa agar lebih tenang dan sehat."
    ]
  },
  tpl_makan_8: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 8: Mengeluh Sakit Maag/Gastritis Akibat Suka Menunda Makan & Konsumsi Sambal/Pedas Berlebih",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 8] Siswa sering mengalami kambuh nyeri lambung (gastritis/maag akut), mual, dan keringat dingin akibat kebiasaan menunda jadwal makan asrama serta sangat gemar menambahkan sambal/bubuk cabai pedas berlebihan pada makanannya.",
    solusi: "Mengintegrasikan pendekatan Biopsychosocial Medical Social Work, Diet Lambung Sehat, dan Pengawasan Konsumsi Pedas. Mekanisme yang dilakukan: (1) Penanganan Medis UKS: Memberikan obat antasida/pelindung mukosa lambung sesuai arahan medis UKS serta kompres hangat di perut; (2) Pembatasan Bubuk Cabai & Sambal: Menertibkan kepemilikan bubuk cabai kemasan instan yang dibawa siswa dan membatasi porsi sambal bagi siswa dengan riwayat gastritis; (3) Jadwal Makan Tepat Waktu: Memastikan siswa makan tepat pukul 06.00, 12.30, dan 18.30 WIB tanpa terlambat; (4) Koordinasi Menu Ramah Lambung: Menyediakan nasi lunak/sayur bening bagi siswa yang sedang masa pemulihan maag; (5) Edukasi Kesehatan Pencernaan: Membimbing siswa mengenali pemicu asam lambung.",
    mekanisme: [
      "1. Memberikan pertolongan pertama penanganan gastritis/maag di ruang UKS asrama.",
      "2. Menertibkan konsumsi bubuk cabai kemasan dan makanan pedas/asam berlebih pada siswa berisiko maag.",
      "3. Mengawasi kedisiplinan jam makan siswa secara ketat tiga kali sehari.",
      "4. Berkoordinasi dengan dapur asrama untuk penyediaan makanan ramah lambung selama masa pemulihan.",
      "5. Mengedukasi siswa tentang manajemen pencegahan kekambuhan gastritis secara mandiri."
    ]
  },
  tpl_makan_9: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 9: Tidak Mencuci Tangan Pakai Sabun (CTPS) Sebelum Makan di Ruang Makan",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 9] Sejumlah siswa langsung mengantre mengambil nampan makanan seusai beraktivitas olahraga atau bermain di lapangan tanpa mencuci tangan menggunakan sabun di wastafel ruang makan, sehingga berisiko terinfeksi bakteri diare dan cacingan.",
    solusi: "Menerapkan program Perilaku Hidup Bersih dan Sehat (PHBS - 6 Langkah CTPS WHO), Behavioral Chaining, dan Pengawasan Wastafel. Mekanisme yang dilakukan: (1) Penempatan Checkpoint Wastafel: Mengarahkan alur barisan masuk ruang makan melewati deretan wastafel cuci tangan terlebih dahulu sebelum meja pengambilan nampan; (2) Penyediaan Sabun Cair & Poster 6 Langkah CTPS: Memastikan seluruh dispenser sabun di wastafel ruang makan terisi penuh; (3) Praktik Bersama CTPS: Memandu siswa mempraktikkan 6 langkah cuci tangan pakai sabun dengan air mengalir selama 20 detik; (4) Pengawasan Duta Kesehatan Siswa: Menugaskan piket UKS/ruang makan memeriksa kebersihan tangan siswa; (5) Evaluasi Kesehatan: Memantau penurunan kasus sakit perut/diare di asrama.",
    mekanisme: [
      "1. Mengatur alur masuk ruang makan agar seluruh siswa wajib melewati stasiun wastafel cuci tangan.",
      "2. Memastikan ketersediaan sabun cuci tangan cair dan air bersih mengalir di seluruh wastafel ruang makan.",
      "3. Melatih dan memandu praktik 6 langkah Cuci Tangan Pakai Sabun (CTPS) standar kesehatan.",
      "4. Menugaskan petugas piket ruang makan mengawasi kepatuhan cuci tangan sebelum mengambil nampan.",
      "5. Mengevaluasi pembiasaan PHBS siswa dan memantau kesehatan saluran cerna peserta didik."
    ]
  },
  tpl_makan_10: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 10: Mengobrol Keras, Bercanda & Memainkan Sendok/Nasi Saat Jam Makan Berlangsung",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 10] Suasana ruang makan menjadi sangat gaduh karena beberapa kelompok meja makan bercanda berlebihan, tertawa keras dengan mulut penuh makanan, memukul-mukul sendok ke nampan, hingga butiran nasi berceceran di atas meja dan lantai.",
    solusi: "Menerapkan Pembinaan Table Manners (Adab & Etika Makan Komunal), Social Group Work, dan Pengawasan Meja Makan. Mekanisme yang dilakukan: (1) Pembiasaan Hening & Doa Sebelum Makan: Memimpin doa makan bersama dalam suasana tenang sebelum siswa mulai menyantap makanan; (2) Edukasi Adab Makan: Menjelaskan etika tidak berbicara saat mulut mengunyah, tidak membunyikan sendok, dan menjaga kebersihan meja; (3) Penunjukan Kepala Meja (Table Captain): Menunjuk satu siswa di setiap meja makan untuk menjaga ketertiban dan kebersihan mejanya; (4) Konsekuensi Restoratif: Mewajibkan siswa yang membuat nasi berceceran untuk mengelap meja dan menyapu lantai area mejanya seusai makan; (5) Evaluasi Ketertiban Ruang Makan: Memberikan apresiasi meja makan paling tertib.",
    mekanisme: [
      "1. Memimpin doa makan bersama dan menciptakan suasana tenang sebelum santap makan dimulai.",
      "2. Memberikan bimbingan etika makan (table manners) dan larangan berbicara saat mengunyah makanan.",
      "3. Menunjuk Ketua Meja Makan (Table Captain) di setiap kelompok meja untuk menjaga ketenangan.",
      "4. Mewajibkan setiap kelompok meja memastikan permukaan meja bersih dari ceceran nasi sebelum meninggalkan kursi.",
      "5. Mengevaluasi ketertiban dan kebersihan ruang makan pada setiap jadwal makan."
    ]
  },
  tpl_makan_11: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 11: Menolak Makan Ikan/Telur karena Mengaku Alergi Tanpa Riwayat Medis Jelas",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 11] Siswa menolak mengonsumsi lauk protein hewani (ikan/telur/ayam) di ruang makan dengan alasan alergi gatal, padahal dalam data rekam medis awal tidak tercatat riwayat alergi makanan dan siswa hanya tidak menyukai aroma amis ikan.",
    solusi: "Mengintegrasikan Verifikasi Medis UKS, Konseling Gizi, dan Substitusi Protein Setara. Mekanisme yang dilakukan: (1) Verifikasi Rekam Medis & Uji Observasi UKS: Memeriksa kartu kesehatan siswa bersama perawat UKS dan orang tua untuk memastikan apakah benar alergi klinis atau sekadar ketidaksukaan sensorik; (2) Penyediaan Kartu Diet Khusus (Bagi Alergi Medis Nyata): Jika terbukti alergi klinis, memberikan tanda khusus pada nampan untuk mendapatkan substitusi protein (tahu/tempe/daging/telur sesuai toleransi); (3) Desensitisasi Olahan Ikan (Bila Non-Alergi): Berkoordinasi dengan dapur menyajikan olahan ikan tanpa bau amis (bumbu kuning/crispy) dan membimbing siswa mencoba bertahap; (4) Edukasi Pentingnya Protein: Menjelaskan peran protein bagi perkembangan otot dan otak; (5) Monitoring Gizi: Memantau kecukupan protein harian siswa.",
    mekanisme: [
      "1. Memverifikasi kebenaran riwayat alergi makanan siswa bersama petugas medis UKS dan orang tua.",
      "2. Memberikan substitusi lauk protein setara bagi siswa yang terkonfirmasi memiliki alergi medis.",
      "3. Melakukan pendekatan Gradual Exposure pada siswa non-alergi yang hanya menghindari tekstur/aroma ikan.",
      "4. Berkoordinasi dengan tim juru masak dapur asrama terkait variasi pengolahan lauk protein.",
      "5. Memantau terpenuhinya angka kecukupan protein harian peserta didik."
    ]
  },
  tpl_makan_12: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 12: Menyembunyikan atau Membuang Sayur/Nasi Sisa ke Saluran Wastafel Cuci Piring",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 12] Siswa yang tidak menghabiskan porsi sayur atau nasinya langsung membuang sisa makanan tersebut ke lubang wastafel tempat cuci piring agar tidak ketahuan pengasuh, sehingga menyebabkan pipa saluran pembuangan air ruang makan tersumbat dan berbau.",
    solusi: "Menerapkan metode Environmental Sanitation Control, Behavioral Accountability, dan Edukasi Pemilahan Sampah Organik. Mekanisme yang dilakukan: (1) Pemasangan Saringan & Ember Sampah Organik: Menyediakan ember khusus sisa makanan organik (kompos) tepat di sebelah wastafel dengan pengawasan petugas piket; (2) Kerja Bakti Pembersihan Saluran: Melibatkan siswa dalam membersihkan saringan wastafel agar memahami dampak penyumbatan pipa; (3) Aturan Pengambilan Porsi Sesuai Kemampuan: Membimbing siswa mengambil porsi makan yang pasti sanggup dihabiskan di awal; (4) Alur Cuci Nampan 3 Tahap: Memisahkan tahap (a) Tuntaskan makan/buang tulang ke tempat sampah organik, (b) Sabuni nampan, (c) Bilas di air mengalir; (5) Pengawasan Piket Wastafel: Menempatkan petugas piket di area cuci piring.",
    mekanisme: [
      "1. Menyediakan wadah khusus pembuangan sisa tulang/sampah organik terpisah sebelum wastafel cuci piring.",
      "2. Memasang saringan pelindung pada seluruh lubang pembuangan wastafel ruang makan.",
      "3. Mengajarkan alur pencucian alat makan yang benar (Buang sisa padat -> Cuci sabun -> Bilas bersih -> Tiriskan).",
      "4. Menugaskan piket ruang makan mengawasi area wastafel setiap selesai jam makan.",
      "5. Memberikan edukasi pemeliharaan fasilitas sanitasi asrama dan pencegahan mubazir makanan."
    ]
  },
  tpl_makan_13: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 13: Meminta atau Mengambil Jatah Lauk Teman yang Lebih Kecil/Pendiam (Intimidasi Meja Makan)",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 13] Ditemukan siswa yang bersikap dominan di meja makan dengan meminta paksa atau mengambil potongan lauk ayam/ikan dan buah dari nampan teman sekamarnya yang pendiam dengan alasan temannya tidak sanggup menghabiskan.",
    solusi: "Melaksanakan intervensi Pekerjaan Sosial berbasis Anti-Bullying Protection, Restorative Justice, dan Pengawasan Distribusi Gizi Individu. Mekanisme yang dilakukan: (1) Intervensi Langsung & Perlindungan Hak Gizi: Menghentikan praktik pengambilan jatah lauk teman dan mengembalikan hak porsi makan siswa yang pendiam; (2) Konseling Empati & Batasan Hak: Membina siswa yang mengambil lauk teman agar menghormati hak gizi orang lain dan tidak melakukan intimidasi halus; (3) Pelatihan Asertivitas Siswa Pendiam: Melatih siswa yang pendiam untuk berani berkata 'Tidak, ini porsi makan saya' dan melapor ke wali asuh; (4) Penataan Ulang Posisi Duduk Meja Makan: Menempatkan wali asuh atau ketua kamar yang adil di meja tersebut; (5) Monitoring Ruang Makan: Mengawasi dinamika interaksi di setiap meja makan.",
    mekanisme: [
      "1. Mengawasi langsung meja makan untuk mencegah pengambilan paksa jatah lauk/buah milik siswa lain.",
      "2. Melakukan konseling tegas terhadap siswa yang meminta lauk teman tentang batasan hak dan anti-perundungan.",
      "3. Memberikan pelatihan komunikasi asertif kepada siswa yang pendiam agar berani mempertahankan hak gizinya.",
      "4. Menata ulang komposisi tempat duduk di meja makan di bawah pengawasan wali asuh.",
      "5. Memastikan setiap peserta didik mengonsumsi utuh 100% porsi gizi yang menjadi haknya."
    ]
  },
  tpl_makan_14: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 14: Tidak Mau Makan Buah-buahan Pencuci Mulut yang Disediakan Dapur Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 14] Siswa sering meninggalkan potongan buah segar (pisang/pepaya/jeruk/semangka) yang dibagikan saat makan siang dan malam di meja makan karena kurang menyukai buah dan belum memahami manfaat serat serta vitamin C.",
    solusi: "Menerapkan metode Nutrition Psychoeducation, Variasi Penyajian Buah, dan Gerakan Makan Buah Serentak. Mekanisme yang dilakukan: (1) Gerakan 'Makan Buah Bersama': Memandu seluruh siswa memakan buah pencuci mulut secara serentak di meja makan sebelum berdoa selesai makan; (2) Edukasi Manfaat Serat & Vitamin: Menjelaskan manfaat buah segar untuk mencegah sariawan, sembelit (susah BAB), dan menjaga kebugaran kulit serta imunitas tubuh; (3) Koordinasi Penyajian Dapur: Berkoordinasi dengan dapur asrama agar buah disajikan dalam potongan rapi, dingin/segar, dan bervariasi setiap hari; (4) Penguatan Positif: Memberikan apresiasi meja makan yang menuntaskan porsi nasi, sayur, lauk, dan buah; (5) Evaluasi Kesehatan: Memantau kelancaran pencernaan dan bebas sariawan pada siswa.",
    mekanisme: [
      "1. Memandu gerakan makan buah pencuci mulut secara serentak sebelum doa penutup makan.",
      "2. Memberikan edukasi gizi mengenai fungsi vitamin C dan serat buah bagi pencegahan sariawan serta sembelit.",
      "3. Berkoordinasi dengan petugas dapur dalam menjaga kesegaran dan kebersihan penyajian buah potong.",
      "4. Mengawasi agar buah dikonsumsi langsung di ruang makan dan tidak dibuang atau ditinggalkan di meja.",
      "5. Memantau peningkatan kebiasaan konsumsi buah segar pada seluruh peserta didik."
    ]
  },
  tpl_makan_15: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 15: Menyimpan Makanan Sisa di Loker Kamar hingga Basi & Berjamur",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 15] Siswa membungkus lauk atau nasi dari ruang makan/kiriman orang tua dan menyimpannya di dalam loker pakaian selama berhari-hari hingga makanan tersebut basi, berjamur, mengeluarkan bau busuk, dan berisiko dikonsumsi kembali.",
    solusi: "Mengintegrasikan Keamanan Pangan (Food Safety Kesehatan Masyarakat), Inspeksi Sanitasi Loker, dan Manajemen Makanan Kiriman. Mekanisme yang dilakukan: (1) Pemeriksaan & Pemusnahan Makanan Basi: Memeriksa loker kamar, membuang makanan yang sudah basi/berjamur, dan membersihkan loker dengan cairan disinfektan; (2) Edukasi Bahaya Keracunan Makanan (Foodborne Illness): Menjelaskan bahaya bakteri Salmonella dan E. coli pada makanan matang yang disimpan lebih dari 4–6 jam di suhu ruang; (3) Aturan Penitipan Makanan Kiriman: Menetapkan bahwa makanan basah kiriman orang tua wajib langsung dimakan bersama di ruang makan pada hari yang sama dan dilarang disimpan di lemari baju; (4) Penyediaan Wadah Kering Tertutup: Mengizinkan hanya camilan kering bersegel di loker khusus; (5) Sidak Loker Mingguan: Memeriksa kebersihan loker setiap akhir pekan.",
    mekanisme: [
      "1. Melaksanakan inspeksi kebersihan loker dan membuang makanan basah yang telah basi atau berjamur.",
      "2. Mengedukasi siswa tentang keamanan pangan (food safety) dan risiko keracunan bakteri makanan basi.",
      "3. Menetapkan aturan larangan menyimpan makanan basah/nasi/lauk di dalam lemari pakaian kamar.",
      "4. Mengarahkan makanan basah kiriman keluarga untuk langsung disantap di ruang makan pada hari yang sama.",
      "5. Melakukan pengecekan sanitasi loker secara rutin setiap pekan."
    ]
  },
  tpl_makan_16: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 16: Kurang Minum Air Putih Saat dan Setelah Makan hingga Mengalami Dehidrasi Ringan",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 16] Siswa jarang mengambil air putih di dispenser ruang makan dan malas mengisi botol minum (tumbler) pribadinya, sehingga asupan cairan harian kurang dari 1 liter dan siswa mengalami bibir pecah-pecah, urine pekat, serta mudah mengantuk.",
    solusi: "Menerapkan program Hydration Habit Tracking, Gerakan 8 Gelas Air Putih Sehari, dan Kesehatan Masyarakat. Mekanisme yang dilakukan: (1) Wajib 1 Gelas Air Putih Setiap Makan: Memastikan setiap siswa mengisi gelas air putih penuh saat makan pagi, siang, dan malam di ruang makan; (2) Gerakan Isi Penuh Tumbler Pagi: Mewajibkan siswa mengisi penuh botol minum (tumbler) berlabel nama dari dispenser asrama sebelum berangkat ke sekolah; (3) Edukasi Tanda Dehidrasi: Mengajarkan siswa mengenali indikator kecukupan cairan melalui warna urine dan kesegaran tubuh; (4) Pemeliharaan Dispenser Asrama: Memastikan ketersediaan galon air minum bersih di setiap lorong kamar dan ruang makan; (5) Monitoring Hidrasi: Memeriksa kepemilikan tumbler air minum siswa saat apel pagi.",
    mekanisme: [
      "1. Mewajibkan setiap siswa meminum minimal 1 gelas penuh air putih pada setiap jadwal makan di ruang makan.",
      "2. Melaksanakan pengecekan pengisian botol minum (tumbler) pribadi sebelum siswa berangkat sekolah.",
      "3. Memberikan edukasi kesehatan tentang pentingnya hidrasi 2 liter/hari bagi fungsi ginjal dan fokus otak.",
      "4. Memastikan ketersediaan galon air minum higienis di seluruh dispenser lorong asrama dan ruang makan.",
      "5. Memantau perbaikan status hidrasi dan kebugaran fisik peserta didik."
    ]
  },
  tpl_makan_17: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 17: Terlambat Datang ke Ruang Makan hingga Jam Makan Malam Hampir Selesai",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 17] Siswa sering datang terlambat ke ruang makan pada jadwal makan malam (baru datang pukul 19.25 WIB saat petugas dapur sudah mulai merapikan prasmanan) karena asyik mengobrol atau menunda turun dari kamar.",
    solusi: "Menerapkan metode Pergerakan Kolektif Kamar (Group Mobilization), Disiplin Waktu Ruang Makan, dan Task-Centered Routine. Mekanisme yang dilakukan: (1) Lonceng Panggilan Makan: Membunyikan tanda jam makan malam tepat pukul 18.30 WIB seusai sholat Maghrib/tadarus; (2) Pergerakan Bersama dari Musala ke Ruang Makan: Mengarahkan seluruh siswa bergerak langsung secara tertib dari musala menuju ruang makan tanpa singgah berlama-lama di kamar tidur; (3) Presensi Meja Makan per Kamar: Ketua kamar memastikan seluruh anggotanya hadir lengkap di meja makan pukul 18.35 WIB; (4) Konsekuensi Edukatif Keterlambatan: Siswa yang terlambat tanpa alasan jelas membantu petugas piket membersihkan meja ruang makan; (5) Evaluasi Ketepatan Waktu: Mencatat ketertiban jam makan malam setiap hari.",
    mekanisme: [
      "1. Mengarahkan pergerakan kolektif siswa langsung menuju ruang makan tepat pada jadwal makan pukul 18.30 WIB.",
      "2. Melarang siswa kembali tidur-tiduran di kamar pada jam transisi antara kegiatan ibadah dan jam makan malam.",
      "3. Melakukan pengecekan kelengkapan anggota kamar di meja makan oleh ketua kamar.",
      "4. Memberikan pembinaan tanggung jawab waktu dan bantuan piket ruang makan bagi siswa yang terlambat.",
      "5. Memantau ketepatan waktu mulai dan selesai makan malam agar tidak mengganggu jam belajar mandiri pukul 19.30 WIB."
    ]
  },
  tpl_makan_18: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 18: Mengeluh Bosan Menu Makanan Asrama & Memaksa Memesan Makanan Luar",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 18] Siswa mengeluhkan rasa bosan terhadap menu makanan harian asrama, memprovokasi teman sekamar untuk tidak makan di ruang makan, dan berusaha memesan makanan cepat saji dari luar tanpa izin pengasuh.",
    solusi: "Mengintegrasikan pendekatan Participatory Feedback (Kotak Saran Gizi), Konseling Rasa Syukur, dan Koordinasi Variasi Menu Dapur. Mekanisme yang dilakukan: (1) Konseling Empatik & Penyaluran Aspirasi: Mendengarkan masukan siswa secara konstruktif dan mengarahkan siswa mengisi Formulir Masukan Menu Mingguan (bukan memboikot makan); (2) Koordinasi Ahli Gizi & Juru Masak Dapur: Menyampaikan aspirasi variasi cara pengolahan bumbu kepada tim dapur asrama agar menu tetap bergizi namun menggugah selera remaja; (3) Penertiban Pemesanan Makanan Luar: Menegaskan aturan keamanan pangan yang melarang pemesanan makanan luar tanpa izin demi mencegah keracunan dan kesenjangan sosial antar-siswa; (4) Pembinaan Karakter Syukur: Mengajak siswa menghargai kerja keras petugas dapur dan nikmat makanan bergizi; (5) Evaluasi Kepuasan Makan: Memantau daya terima menu baru.",
    mekanisme: [
      "1. Menampung aspirasi siswa terkait variasi rasa menu melalui forum/kotak saran gizi asrama secara santun.",
      "2. Berkoordinasi dengan pengelola dapur asrama untuk merotasi teknik pengolahan menu agar variatif dan lezat.",
      "3. Menertibkan larangan memesan makanan luar tanpa izin demi menjaga keamanan pangan dan kesetaraan sosial siswa.",
      "4. Memberikan pembinaan karakter tentang rasa syukur dan empati terhadap penyedia layanan dapur.",
      "5. Memantau peningkatan tingkat kepuasan dan ketuntasan makan siswa di ruang makan."
    ]
  },
  tpl_makan_19: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 19: Tidak Tertib Melaksanakan Tugas Piket Kebersihan Ruang Makan Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 19] Siswa yang terjadwal sebagai petugas piket kebersihan ruang makan langsung meninggalkan ruang makan seusai selesai makan dan membebankan tugas mengelap meja serta menyapu lantai ruang makan kepada teman piket lainnya.",
    solusi: "Menerapkan metode Social Group Work (Keadilan Pembagian Tugas), Task-Centered Accountability, dan Pengawasan Serah Terima Piket. Mekanisme yang dilakukan: (1) Briefing Piket Pra-Makan: Mengumpulkan tim kamar yang bertugas piket ruang makan 5 menit sebelum jam makan untuk membagi tugas spesifik (2 orang mengelap meja, 2 orang menyapu/mengepel, 2 orang merapikan rak nampan); (2) Aturan Pulang Bersama Setelah Serah Terima: Menetapkan bahwa tim piket baru boleh meninggalkan ruang makan setelah diperiksa dan diizinkan oleh wali asuh/koordinator dapur; (3) Konsekuensi Restoratif: Siswa yang kabur dari jadwal piket diberikan jadwal piket pengganti pada sesi makan berikutnya; (4) Penguatan Gotong Royong: Menanamkan nilai kerja sama tim dan keadilan; (5) Evaluasi Kebersihan: Menilai kebersihan ruang makan setiap selesai sesi makan.",
    mekanisme: [
      "1. Membagi rincian tugas spesifik bagi setiap anggota tim piket ruang makan sebelum jadwal makan dimulai.",
      "2. Mengawasi pelaksanaan pembersihan meja makan, kursi, wastafel, dan lantai ruang makan seusai jam makan.",
      "3. Menerapkan sistem ceklis serah terima piket yang wajib diparaf wali asuh sebelum petugas piket kembali ke kamar.",
      "4. Memberikan konsekuensi piket pengganti bagi siswa yang melalaikan tanggung jawab piketnya.",
      "5. Mengapresiasi kelompok kamar yang melaksanakan piket ruang makan dengan bersih dan kompak."
    ]
  },
  tpl_makan_20: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 20: Makan Sambil Berdiri atau Berjalan-jalan di Sekitar Ruang Makan & Teras Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 20] Siswa terlihat membawa piring/makanan dan menyantapnya sambil berdiri atau berjalan-jalan di koridor teras ruang makan sambil mengobrol ke meja lain, yang tidak sesuai dengan adab sopan santun makan.",
    solusi: "Menerapkan Pembinaan Adab & Karakter Sopan Santun (RHK 2 & RHK 3), Pengaturan Kapasitas Kursi Ruang Makan, dan Direct Guidance. Mekanisme yang dilakukan: (1) Teguran Santun & Penempatan Duduk: Mengarahkan siswa yang berdiri untuk segera duduk di kursi meja makan yang tersedia; (2) Edukasi Kesehatan & Adab Makan Duduk: Menjelaskan manfaat medis dan nilai kesopanan budaya/agama mengenai makan dan minum sambil duduk tenang; (3) Penataan Kursi Meja Makan: Memastikan jumlah kursi di ruang makan selalu cukup dan tertata rapi sebelum jam makan; (4) Aturan Dilarang Berpindah Meja Sambil Membawa Nampan: Membiasakan siswa tetap di meja kelompoknya hingga selesai makan; (5) Monitoring Harian: Mengawasi ketertiban posisi duduk seluruh siswa saat jam makan.",
    mekanisme: [
      "1. Mengarahkan setiap siswa untuk duduk rapi di kursi meja makan sebelum mulai menyantap makanan.",
      "2. Memastikan ketersediaan dan keteraturan kursi di seluruh meja ruang makan asrama.",
      "3. Memberikan edukasi adab kesopanan dan manfaat kesehatan pencernaan dari makan/minum sambil duduk.",
      "4. Melarang siswa berjalan-jalan membawa nampan makanan setelah mendapatkan tempat duduk.",
      "5. Memantau ketertiban adab makan seluruh peserta didik setiap hari."
    ]
  },
  tpl_makan_21: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 21: Porsi Makan Berlebih & Kurang Aktivitas Fisik hingga Berisiko Obesitas/Kegemukan",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 21] Siswa memiliki kebiasaan menambah porsi nasi putih hingga 2–3 kali lipat pada setiap jam makan malam disertai konsumsi minuman manis kemasan dan minim bergerak (sedentary behavior), sehingga mengalami kenaikan berat badan berlebih dan cepat mengantuk saat belajar.",
    solusi: "Mengintegrasikan Konseling Gizi Seimbang (Pengaturan Proporsi Karbohidrat-Sayur-Protein), Aktivasi Olahraga Sore, dan Pemantauan IMT UKS. Mekanisme yang dilakukan: (1) Pengukuran Indeks Massa Tubuh (IMT): Memeriksa berat dan tinggi badan siswa di ruang UKS untuk memetakan status gizi secara objektif; (2) Penataan Proporsi 'Isi Piringku': Membimbing siswa memperbanyak porsi sayuran berserat dan protein serta menakar porsi nasi putih secara wajar tanpa membuat siswa merasa lapar; (3) Pengurangan Minuman Manis Kemasan: Mengganti minuman serbuk manis dengan air putih segar dan buah potong; (4) Pelibatan Olahraga Sore Rutin: Mengajak siswa aktif bermain futsal, bulu tangkis, atau jogging sore selama 45 menit; (5) Monitoring Bulanan: Memantau kebugaran dan berat badan sehat siswa secara suportif tanpa body-shaming.",
    mekanisme: [
      "1. Melakukan pengukuran berat badan, tinggi badan, dan IMT siswa secara berkala di ruang UKS.",
      "2. Membimbing pengaturan komposisi piring makan (memperbanyak porsi sayur dan protein, menakar karbohidrat seimbang).",
      "3. Mengedukasi pembatasan konsumsi minuman berpemanis buatan pada malam hari.",
      "4. Melibatkan siswa secara aktif dalam kegiatan olahraga dan kebugaran fisik setiap sore pukul 16.00 WIB.",
      "5. Memantau kebugaran fisik siswa dengan pendekatan positif yang menjaga harga diri (non-shaming)."
    ]
  },
  tpl_makan_22: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Makan 22: Siswa Sakit di Ruang UKS Menolak Makan Bubur / Makanan Pemulihan",
    isTemplateRhk: true,
    kategoriTemplate: "makan",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH MAKAN 22] Siswa yang sedang menjalani istirahat pemulihan sakit demam/flu di ruang UKS asrama menolak menyantap bubur hangat atau makanan lunak karena lidah terasa pahit, padahal siswa harus segera meminum obat setelah makan.",
    solusi: "Melaksanakan intervensi Biopsychosocial Caring Support (Engel), Pendampingan Makan Pasien UKS, dan Komunikasi Terapeutik OARS. Mekanisme yang dilakukan: (1) Pendampingan Penuh Kasih Sayang: Wali asuh mendampingi siswa di tempat tidur UKS dengan sikap keibuan/kebapakan yang menenangkan; (2) Penyajian Hangat & Penambah Selera: Menyajikan bubur ayam/sup hangat dengan kuah kaldu gurih serta teh manis hangat atau buah segar untuk mengurangi rasa pahit di mulut; (3) Pemberian Makan Porsi Kecil Bertahap: Membantu menyuapi siswa sedikit demi sedikit (5–7 suap) hingga perut terisi cukup untuk mengonsumsi obat medis; (4) Pengawasan Minum Obat Tepat Waktu: Memastikan siswa menelan obat sesuai dosis resep Puskesmas/UKS; (5) Pemantauan Pemulihan: Mencatat asupan makan dan penurunan suhu demam siswa di buku log UKS.",
    mekanisme: [
      "1. Mendampingi siswa yang sakit di ruang UKS dengan komunikasi terapeutik yang hangat dan menenangkan.",
      "2. Berkoordinasi dengan dapur untuk menyediakan bubur/sup kaldu hangat yang menggugah selera makan anak sakit.",
      "3. Membantu menyuapi siswa secara sabar dalam porsi kecil namun cukup sebagai alas lambung sebelum minum obat.",
      "4. Mengawasi langsung kepatuhan siswa meminum obat medis sesuai jadwal pemulihan.",
      "5. Mencatat perkembangan nafsu makan dan tanda vital siswa pada lembar observasi UKS."
    ]
  },

  // --- TAMBAHAN 18 VARIASI BARU PERMASALAHAN MINGGAT ATAU BOLOS KELUAR ASRAMA (tpl_minggat_5 s.d. tpl_minggat_22) ---
  tpl_minggat_5: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 5: Keluar Asrama Tanpa Izin untuk Bermain Rental PlayStation / Warnet",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 5] Siswa menyelinap keluar asrama pada sore/malam hari tanpa izin pengasuh untuk bermain game di rental PlayStation/warnet di luar lingkungan Sekolah Rakyat hingga melewati jam belajar malam.",
    solusi: "Menerapkan intervensi Behavioral Addiction Control, Reality Therapy (Glasser), dan Pengalihan Rekreasi Dalam Asrama. Mekanisme yang dilakukan: (1) Penjemputan & Pemetaan Lokasi: Menjemput siswa di lokasi rental bersama petugas keamanan dan mendata titik tempat bermain luar yang sering dikunjungi; (2) Konseling Kontrol Impuls & Manajemen Uang Saku: Membimbing siswa memahami dampak kecanduan game terhadap masa depan akademik serta mengatur penitipan uang saku harian; (3) Penyediaan Rekreasi Olahraga/Permainan Edukatif Asrama: Menyalurkan kebutuhan hiburan siswa ke kompetisi tenis meja, catur, futsal, dan pemutaran film edukatif akhir pekan di asrama; (4) Kontrak Perilaku & Wajib Lapor: Menandatangani komitmen tidak keluar ke tempat rental; (5) Koordinasi Lingkungan Sekitar: Mengimbau pemilik rental sekitar agar tidak menerima siswa asrama pada jam belajar/jam malam.",
    mekanisme: [
      "1. Menjemput siswa dari lokasi rental luar dan mencatat kronologi dalam buku pembinaan disiplin.",
      "2. Melakukan konseling Reality Therapy untuk mengendalikan adiksi bermain game dan manajemen uang saku.",
      "3. Menyediakan alternatif rekreasi sehat di dalam asrama (olahraga sore, catur, tenis meja, musik).",
      "4. Memberlakukan kontrak disiplin dan wajib lapor setiap pukul 16.30 dan 20.00 WIB kepada wali asuh.",
      "5. Berkoordinasi dengan aparat/pemilik usaha sekitar sekolah agar menolak siswa asrama tanpa surat izin."
    ]
  },
  tpl_minggat_6: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 6: Menyalahgunakan Izin Berobat Luar / Beli Alat Tulis untuk Keluyuran",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 6] Siswa mengajukan izin resmi keluar gerbang selama 30 menit dengan alasan membeli alat tulis sekolah di koperasi/toko depan, namun ternyata menyalahgunakan izin tersebut untuk jalan-jalan/nongkrong hingga 3 jam belum kembali ke asrama.",
    solusi: "Menerapkan sistem Time-Stamped Gate Pass Control, Konseling Integritas & Amanah (Kohlberg Moral Development), serta Pendampingan Belanja Kolektif. Mekanisme yang dilakukan: (1) Verifikasi Keterlambatan di Pos Gerbang: Memeriksa selisih jam keluar-masuk pada Kartu Izin Keluar (Exit Pass) bersama Satpam; (2) Klarifikasi Bukti Pembelian: Meminta siswa menunjukkan barang/alat tulis yang dibeli dan mengklarifikasi tempat yang disinggahi secara jujur; (3) Konseling Nilai Kejujuran (Trust Building): Menjelaskan bahwa penyalahgunaan izin merusak kepercayaan (trust) wali asuh terhadap siswa; (4) Program Belanja Alat Tulis Kolektif: Mengatur pemenuhan kebutuhan alat tulis melalui koperasi dalam sekolah atau belanja kolektif didampingi wali asuh setiap Sabtu; (5) Pembatasan Izin Mandiri: Menangguhkan izin keluar mandiri siswa selama 14 hari.",
    mekanisme: [
      "1. Memeriksa catatan jam keluar dan jam kembali siswa pada buku log pos keamanan gerbang.",
      "2. Melakukan klarifikasi faktual atas lokasi yang dikunjungi dan bukti keperluan siswa.",
      "3. Memberikan konseling pembinaan integritas diri dan tanggung jawab menjaga kepercayaan (amanah).",
      "4. Mengalihkan pembelian kebutuhan siswa secara kolektif melalui koperasi internal Sekolah Rakyat.",
      "5. Memberlakukan pembinaan disiplin dan evaluasi kejujuran siswa selama 2 pekan."
    ]
  },
  tpl_minggat_7: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Minggat/Bolos 7: Minggat dari Asrama Akibat Takut/Tertekan Setelah Berselisih dengan Teman Sekamar",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 7] Siswa meninggalkan asrama tanpa izin karena merasa takut, tertekan, atau dikucilkan setelah mengalami pertengkaran verbal/konflik dengan teman-teman sekamarnya.",
    solusi: "Mengintegrasikan pendekatan Trauma-Informed Protection (Bath), Mediasi Konflik Restoratif (Social Group Work), dan Jaminan Rasa Aman Kamar. Mekanisme yang dilakukan: (1) Penjemputan & Pemberian Ruang Aman: Menjemput siswa dengan pendekatan hangat dan menempatkannya sementara di ruang konseling yang aman; (2) Asesmen Konflik & Perlindungan Anti-Bullying: Menggali secara mendalam dinamika konflik kamar dan memastikan tidak ada intimidasi/perundungan terhadap siswa; (3) Mediasi Restoratif Kamar (Restorative Circle): Mempertemukan siswa dengan anggota kamar untuk saling memaafkan, meluruskan kesalahpahaman, atau melakukan penataan ulang kamar bila diperlukan; (4) Pelatihan Problem-Solving & Koping: Mengajarkan siswa agar melapor kepada wali asuh saat menghadapi masalah, bukan lari/minggat dari asrama; (5) Monitoring Iklim Kamar: Memantau keakraban kamar setiap hari.",
    mekanisme: [
      "1. Menjemput siswa secara empatik dan memberikan jaminan perlindungan rasa aman (psychological safety).",
      "2. Melakukan asesmen menyeluruh terkait konflik teman sebaya atau indikasi perundungan di kamar.",
      "3. Memfasilitasi mediasi restoratif (Restorative Justice Circle) antar-penghuni kamar asrama.",
      "4. Melatih keterampilan pemecahan masalah (problem-solving) agar siswa melapor ke wali asuh saat tertekan.",
      "5. Memantau keharmonisan relasi kamar secara intensif pasca-mediasi."
    ]
  },
  tpl_minggat_8: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 8: Tidak Kembali ke Asrama Tepat Waktu Seusai Masa Izin Bermalam / Libur Rumah",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 8] Siswa sengaja memperpanjang waktu tinggal di rumah dan tidak kembali ke asrama pada hari Minggu sore pukul 17.00 WIB sesuai batas waktu surat izin pulang/libur tanpa pemberitahuan resmi dari orang tua.",
    solusi: "Menerapkan intervensi Family Casework (Bowen), Komunikasi Kontrak Kepatuhan Orang Tua-Asrama, dan Pembinaan Disiplin Waktu. Mekanisme yang dilakukan: (1) Kontak Langsung Orang Tua/Wali: Menghubungi orang tua siswa pada Minggu pukul 17.15 WIB untuk menanyakan posisi siswa dan meminta kepastian jam keberangkatan kembali ke asrama; (2) Asesmen Hambatan Kepulangan: Mengidentifikasi apakah keterlambatan disebabkan kendala transportasi, keengganan anak kembali ke asrama, atau kelalaian keluarga; (3) Konseling Kedatangan & Motivasi Asrama: Menyambut siswa saat tiba di asrama, mengevaluasi alasan keterlambatan, dan memulihkan semangat belajarnya; (4) Penegasan Pakta Komitmen Orang Tua: Mengingatkan orang tua agar tidak membiarkan anak menambah hari libur di luar ketentuan akademik; (5) Pencatatan Buku Disiplin: Mencatat ketepatan waktu kembali dari izin pulang.",
    mekanisme: [
      "1. Menghubungi orang tua/wali siswa segera setelah batas waktu kembali ke asrama (pukul 17.00 WIB) terlewat.",
      "2. Memastikan keselamatan siswa dan memfasilitasi koordinasi kepulangan siswa kembali ke asrama.",
      "3. Melakukan sesi konseling adaptasi kembali saat siswa tiba di asrama agar siap mengikuti sekolah esok pagi.",
      "4. Menyelaraskan komitmen disiplin waktu kepulangan bersama orang tua (Parenting Alignment).",
      "5. Mencatat riwayat kepatuhan izin bermalam pada kartu evaluasi kedisiplinan siswa."
    ]
  },
  tpl_minggat_9: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    label: "[TEMPLATE RHK 1] Minggat/Bolos 9: Berangkat dari Asrama Pagi Hari Namun Bolos Tidak Masuk ke Ruang Kelas Sekolah",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 1 — VARIASI MASALAH MINGGAT/BOLOS 9] Siswa sudah keluar dari gedung asrama dengan seragam lengkap saat apel pagi pukul 06.30 WIB, namun berdasarkan laporan absensi guru piket ternyata siswa tidak sampai ke ruang kelas dan bersembunyi di belakang kantin/kebun sekolah.",
    solusi: "Mengintegrasikan Pengawalan Transisi Asrama-Sekolah (Escorted Handover), Konseling Akademik (School Social Work), dan Koordinasi Guru BK. Mekanisme yang dilakukan: (1) Sinkronisasi Presensi Pagi Pukul 07.15 WIB: Mencocokkan daftar siswa yang berangkat dari asrama dengan daftar hadir jam pertama di kelas bersama guru piket; (2) Penyisiran Area Sekolah & Pendampingan ke Kelas: Mencari siswa di titik persembunyian sekitar sekolah dan mengantarnya masuk ke kelas secara persuasif; (3) Asesmen Hambatan Akademik: Menggali mata pelajaran atau tugas yang ditakuti siswa pada hari tersebut; (4) Pendampingan Belajar Malam (Scaffolding): Membantu siswa menuntaskan tugas pelajaran yang belum dikuasai saat belajar malam di asrama; (5) Sistem Serah Terima Barisan: Mengawal barisan siswa dari asrama langsung hingga gerbang kelas.",
    mekanisme: [
      "1. Melakukan verifikasi silang daftar keberangkatan pagi asrama dengan presensi jam pertama di kelas sekolah.",
      "2. Menyisir area sekitar sekolah/asrama untuk menemukan siswa dan mendampinginya masuk ke kelas.",
      "3. Melaksanakan konseling bersama Guru BK untuk mengidentifikasi mata pelajaran yang memicu penghindaran siswa.",
      "4. Memberikan bimbingan belajar khusus (remedial/scaffolding) pada malam hari di asrama.",
      "5. Menerapkan pengawalan barisan keberangkatan pagi dari halaman asrama hingga area kelas."
    ]
  },
  tpl_minggat_10: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 10: Menyelinap Keluar Asrama Malam Hari untuk Membeli Jajanan / Kopi di Warung Luar",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 10] Siswa kedapatan menyelinap keluar melalui celah pagar samping asrama pukul 21.15 WIB seusai jam belajar malam hanya untuk membeli jajanan gorengan atau minuman kopi saset di warung luar kompleks sekolah.",
    solusi: "Menerapkan metode Environmental Perimeter Control, Edukasi Keamanan Malam, dan Penataan Kebutuhan Kudapan Malam. Mekanisme yang dilakukan: (1) Pengamanan Titik Celah Pagar: Menindaklanjuti temuan celah pagar bersama bagian sarana-prasarana dan Satpam agar ditutup permanen; (2) Pemeriksaan & Pembinaan Siswa: Memeriksa siswa yang kembali dari warung luar dan memberikan pemahaman risiko kecelakaan atau bahaya kriminalitas malam hari; (3) Evaluasi Kecukupan Makan Malam: Memastikan siswa sudah makan malam dengan porsi cukup di ruang makan pukul 18.30 WIB sehingga tidak kelaparan malam hari; (4) Larangan Konsumsi Kopi Malam Hari: Mengedukasi bahwa minum kopi malam hari merusak kualitas tidur dan memicu kesiangan bangun subuh; (5) Kontrak Disiplin Jam Malam: Mewajibkan siswa berada di dalam kamar pukul 21.00 WIB.",
    mekanisme: [
      "1. Mengidentifikasi dan menutup celah akses pagar samping/belakang asrama bersama tim keamanan.",
      "2. Memberikan pembinaan tegas mengenai larangan keluar kompleks asrama setelah pukul 18.00 WIB.",
      "3. Memastikan siswa mengonsumsi porsi makan malam secara utuh di ruang makan asrama.",
      "4. Mengedukasi bahaya konsumsi kafein/kopi pada malam hari terhadap gangguan tidur remaja.",
      "5. Melaksanakan apel cek kamar (bed-check) pukul 21.00 WIB secara konsisten."
    ]
  },
  tpl_minggat_11: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 11: Menutupi / Berbohong Saat Teman Sekamarnya Kabur Keluar Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 11] Anggota kamar bersekongkol menyembunyikan fakta bahwa salah satu teman sekamarnya telah keluar asrama tanpa izin (dengan menumpuk bantal di bawah selimut seolah-olah sedang tidur atau menjawab 'sedang di kamar mandi' saat ditanya wali asuh).",
    solusi: "Menerapkan intervensi Social Group Work (Restrukturisasi Norma Solidaritas Kamar), Pembinaan Kejujuran Kolektif, dan Verifikasi Fisik Apel Malam. Mekanisme yang dilakukan: (1) Verifikasi Wajah Saat Bed-Check: Wali asuh memeriksa kehadiran fisik setiap siswa secara langsung (tidak sekadar melihat gundukan selimut) saat apel malam pukul 21.00 WIB; (2) Konseling Kelompok Kamar: Mengumpulkan seluruh anggota kamar untuk meluruskan pemahaman bahwa 'solidaritas sejati adalah menyelamatkan teman dari pelanggaran dan bahaya, bukan menutupi kebohongan'; (3) Edukasi Risiko Keselamatan: Menjelaskan bahwa menyembunyikan teman yang kabur dapat membahayakan nyawa teman tersebut jika terjadi kecelakaan di luar; (4) Pakta Integritas Ketua & Anggota Kamar: Mewajibkan pelaporan segera dalam 5 menit jika ada anggota kamar yang tidak diketahui keberadaannya; (5) Evaluasi Tanggung Jawab Kamar: Memantau keterbukaan komunikasi kamar.",
    mekanisme: [
      "1. Menerapkan SOP verifikasi tatap muka langsung (face-to-face bed-check) pada setiap apel malam di kamar.",
      "2. Mengadakan sesi Social Group Work untuk mereformasi konsep solidaritas buta menjadi kepedulian yang bertanggung jawab.",
      "3. Mengedukasi anggota kamar tentang risiko fatal jika keterlambatan pelaporan membuat teman celaka di luar asrama.",
      "4. Menyusun komitmen wajib lapor cepat bagi ketua kamar dan seluruh penghuni kamar.",
      "5. Mengevaluasi kejujuran dan kohesivitas positif kamar secara berkala."
    ]
  },
  tpl_minggat_12: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 12: Bolos Mengikuti Kegiatan Kerja Bakti / Olahraga Pagi Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 12] Saat seluruh penghuni asrama berkumpul di lapangan untuk melaksanakan kegiatan kerja bakti kebersihan lingkungan dan olahraga pagi, ditemukan siswa yang membolos dengan bersembunyi di belakang gedung laundry atau lorong atas.",
    solusi: "Menerapkan metode Group Mobilization & Sweep, Task-Centered Participation, dan Penguatan Karakter Gotong Royong. Mekanisme yang dilakukan: (1) Penguncian Gedung Kamar & Penyisiran Area: Mengunci akses kamar tidur dan menyisir area belakang gedung sebelum kegiatan lapangan dimulai; (2) Pembagian Zona Kerja Bakti Spesifik: Memberikan tanggung jawab area kebersihan yang jelas dan terukur bagi setiap siswa sehingga ketidakhadiran satu anggota langsung terlihat; (3) Pendampingan Kerja Bersama: Wali asuh turut bekerja bakti bersama siswa untuk membangun keteladanan dan suasana gembira; (4) Konsekuensi Restoratif: Siswa yang membolos diberikan tugas tambahan merapikan peralatan kebersihan gudang asrama; (5) Apresiasi Kebersamaan: Menikmati kudapan sehat bersama seusai kerja bakti tuntas.",
    mekanisme: [
      "1. Melakukan penyisiran dan penguncian gedung kamar selama kegiatan komunal lapangan berlangsung.",
      "2. Membagi kapling tanggung jawab kerja bakti secara spesifik per individu/kamar.",
      "3. Melibatkan siswa secara aktif dengan keteladanan langsung dari wali asuh di lapangan.",
      "4. Memberikan tugas restoratif penataan alat kebersihan bagi siswa yang sempat menghindar.",
      "5. Mengevaluasi daftar hadir dan kekompakan kamar dalam kegiatan gotong royong asrama."
    ]
  },
  tpl_minggat_13: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 13: Keluar Asrama Tanpa Izin untuk Menemui Teman Luar / Kenalan Media Sosial",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 13] Siswa nekat keluar dari lingkungan asrama tanpa izin pada sore hari untuk menemui kenalan baru dari media sosial/teman luar di sekitar persimpangan jalan raya dekat Sekolah Rakyat, yang sangat berisiko terhadap keselamatan dan perlindungan anak.",
    solusi: "Mengintegrasikan pendekatan Child Safeguarding & Protection (Perlindungan Anak UU No. 35/2014), Literasi Keamanan Digital, dan Konseling Perilaku Berisiko. Mekanisme yang dilakukan: (1) Penjemputan & Pengamanan Anak: Segera menjemput siswa bersama petugas keamanan dan memastikan siswa tidak menjadi korban eksploitasi atau pengaruh buruk pihak luar; (2) Konseling Child Safeguarding: Memberikan pemahaman mendalam tentang bahaya menemui orang asing/kenalan daring tanpa pengawasan orang dewasa; (3) Penertiban Prosedur Tamu Asrama: Menegaskan bahwa setiap pihak yang ingin menemui siswa wajib memiliki hubungan keluarga yang jelas, melapor di pos Satpam, dan bertemu di Ruang Tamu Resmi Asrama; (4) Koordinasi Orang Tua: Menginformasikan kejadian kepada orang tua untuk bersama-sama memantau pergaulan anak; (5) Pengawasan Ketat: Memantau aktivitas sore dan penggunaan perangkat komunikasi siswa.",
    mekanisme: [
      "1. Mengamankan siswa kembali ke dalam lingkungan asrama sesuai protokol Perlindungan Anak (Child Safeguarding).",
      "2. Melakukan asesmen keamanan dan konseling mengenai bahaya pertemuan dengan kenalan luar/media sosial.",
      "3. Menegakkan SOP Penerimaan Tamu (hanya keluarga terdaftar yang boleh berkunjung di ruang tamu resmi asrama).",
      "4. Berkoordinasi dengan orang tua/wali siswa terkait pengawasan relasi pergaulan dan keamanan digital anak.",
      "5. Memperketat pengawasan area gerbang dan perbatasan asrama pada jam sore hari."
    ]
  },
  tpl_minggat_14: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 14: Bolos Jam Belajar Mandiri Malam di Aula & Nongkrong di Atap/Balkon Belakang",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 14] Saat jam belajar mandiri malam pukul 19.30–21.00 WIB berlangsung, beberapa siswa tidak berada di meja belajarnya dan ditemukan sedang nongkrong mengobrol di tangga darurat/balkon belakang gedung asrama.",
    solusi: "Menerapkan Pengawasan Zona Belajar Malam, Pembatasan Akses Area Berbahaya (Balkon/Atap), dan Konseling Motivasi Akademik. Mekanisme yang dilakukan: (1) Patroli & Penguncian Akses Balkon/Tangga Atap: Memastikan pintu akses menuju atap atau balkon belakang yang gelap terkunci aman demi keselamatan siswa; (2) Absensi Meja Belajar Pukul 19.35 WIB: Memeriksa kehadiran seluruh siswa di ruang belajar/meja belajar kamar masing-masing; (3) Asesmen Kendala Belajar: Mengidentifikasi apakah siswa membolos belajar malam karena jenuh atau mengalami kesulitan memahami PR sekolah; (4) Pendampingan Belajar Interaktif: Membantu siswa menyelesaikan tugas sekolah dengan metode diskusi kelompok terarah; (5) Kontrak Disiplin Belajar Malam: Mencatat kehadiran penuh siswa selama jam belajar.",
    mekanisme: [
      "1. Mengamankan dan membatasi akses ke area gelap/berisiko (balkon belakang atau tangga atap) pada malam hari.",
      "2. Melaksanakan presensi kehadiran siswa di meja belajar tepat pukul 19.35 WIB.",
      "3. Mengarahkan siswa yang nongkrong untuk kembali ke ruang belajar dan menggali kendala akademiknya.",
      "4. Memberikan bimbingan belajar (scaffolding) agar siswa produktif menyelesaikan tugas sekolah.",
      "5. Memantau ketertiban jam belajar malam setiap hari hingga pukul 21.00 WIB."
    ]
  },
  tpl_minggat_15: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Minggat/Bolos 15: Mencoba Kabur dari Asrama karena Merasa Tidak Sanggup Mengikuti Aturan Disiplin",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 15] Siswa baru tampak mengemasi pakaiannya ke dalam tas ransel dan berniat kabur meninggalkan asrama karena merasa kaget budaya (culture shock) serta kewalahan mengikuti jadwal disiplin asrama yang teratur dari bangun subuh hingga malam.",
    solusi: "Melaksanakan intervensi Crisis Counseling, Gradual Adaptation Support, dan Cognitive Reframing (CBT). Mekanisme yang dilakukan: (1) Deteksi Dini & Pendekatan Menenangkan: Menghampiri siswa yang sedang mengemasi tas dengan sikap sabar, mengajak duduk minum air hangat di ruang konseling, dan mendengarkan keluh kesahnya (OARS); (2) Validasi Emosi Culture Shock: Menjelaskan bahwa rasa berat di minggu-minggu awal tinggal di asrama adalah hal wajar yang dialami hampir semua siswa baru sebelum akhirnya betah dan sukses; (3) Penyesuaian Bertahap & Pendampingan Kakak Asuh: Memasangkan siswa dengan kakak kelas/teman sekamar yang ramah untuk membimbing rutinitas harian tanpa terasa menekan; (4) Penguatan Visi Masa Depan: Mengajak siswa mengingat kembali cita-cita membanggakan orang tua melalui Sekolah Rakyat; (5) Monitoring Adaptasi Harian: Mendampingi siswa secara intensif selama masa transisi.",
    mekanisme: [
      "1. Melakukan deteksi dini terhadap tanda-tanda siswa ingin kabur (mengemasi pakaian/menarik diri) dan menenangkannya.",
      "2. Melaksanakan konseling Psychological First Aid (PFA) untuk mengurai beban culture shock kehidupan berasrama.",
      "3. Menunjuk mentor sebaya (Buddy System) yang suportif untuk membantu siswa beradaptasi dengan jadwal harian.",
      "4. Melakukan restrukturisasi kognitif (CBT) guna memperkuat motivasi intrinsik dan harapan masa depan siswa.",
      "5. Memantau perkembangan kebetahan dan kesejahteraan psikologis siswa setiap hari."
    ]
  },
  tpl_minggat_16: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 16: Memanjat Pagar / Tembok Belakang Asrama untuk Mengambil Bola atau Barang Tanpa Izin",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 16] Siswa nekat memanjat tembok/pagar besi pembatas belakang asrama yang tinggi tanpa melapor ke petugas keamanan/wali asuh dengan alasan ingin mengambil bola atau barang yang terjatuh di luar pagar, sehingga membahayakan keselamatan fisik (risiko jatuh/terluka).",
    solusi: "Menerapkan Pembinaan Keselamatan Fisik (Safety Education), Penegakan SOP Bantuan Keamanan Gerbang, dan Behavioral Modification. Mekanisme yang dilakukan: (1) Penghentian & Pemeriksaan Fisik: Memastikan siswa turun dengan selamat dan memeriksa ada/tidaknya luka гоresan akibat memanjat pagar; (2) Edukasi Risiko Kecelakaan Fatal: Menjelaskan bahaya cedera patah tulang atau luka besi tajam akibat memanjat pagar pembatas asrama; (3) Sosialisasi Prosedur Ambil Barang Lewat Pos Satpam: Menetapkan bahwa jika ada bola/barang keluar pagar, siswa cukup melapor kepada Satpam atau Wali Asuh untuk diambilkan melalui pintu akses resmi; (4) Pemasangan Jaring Pengaman Lapangan: Mengusulkan pemasangan jaring penahan bola di sisi pagar lapangan olahraga; (5) Kontrak Kepatuhan Keselamatan: Menyepakati larangan mutlak memanjat pagar dalam kondisi apa pun.",
    mekanisme: [
      "1. Mengamankan siswa dan memeriksa kondisi fisik dari risiko luka akibat memanjat pagar.",
      "2. Memberikan edukasi keselamatan kerja/fisik tentang bahaya fatal memanjat pagar besi/tembok asrama.",
      "3. Mensosialisasikan SOP resmi pengambilan barang di luar pagar melalui bantuan petugas Satpam.",
      "4. Menata pengaman area bermain/olahraga agar bola tidak mudah terlempar keluar pagar.",
      "5. Mengawasi kepatuhan siswa terhadap aturan larangan memanjat pagar pembatas asrama."
    ]
  },
  tpl_minggat_17: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 17: Keluar Asrama Tanpa Izin pada Siang Hari untuk Berenang di Sungai / Danau Sekitar",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 17] Sekelompok siswa diketahui menyelinap keluar lingkungan asrama pada jam istirahat siang/akhir pekan untuk bermain air atau berenang di aliran sungai/kolam luar kawasan sekolah tanpa pengawasan, yang berisiko sangat tinggi terhadap bahaya tenggelam.",
    solusi: "Melaksanakan intervensi High-Risk Safety Prevention, Crisis Discipline, dan Sosialisasi Bahaya Perairan Terbuka. Mekanisme yang dilakukan: (1) Penjemputan Darurat & Pengamanan Kelompok: Segera menjemput seluruh siswa dari lokasi sungai dan memastikan jumlah anggota lengkap dalam keadaan selamat; (2) Briefing Keselamatan Jiwa (Water Safety): Memberikan edukasi tegas mengenai bahaya arus sungai dan risiko tenggelam yang mengancam keselamatan nyawa; (3) Pemanggilan & Kontrak Perilaku Ketat: Menyusun Surat Perjanjian Disiplin Tingkat Tinggi bersama Kepala Asrama dan menginformasikan kepada orang tua; (4) Patroli Siang Hari & Absensi Istirahat: Memberlakukan pengecekan kehadiran kamar pada pukul 13.30 WIB saat jam istirahat siang; (5) Penyaluran Olahraga Aman: Mengadakan kegiatan olahraga terawasi di dalam kampus Sekolah Rakyat.",
    mekanisme: [
      "1. Menjemput dan mengamankan kelompok siswa dari area sungai/perairan luar secara cepat dan lengkap.",
      "2. Memberikan edukasi mitigasi bencana dan bahaya fatal berenang di sungai terbuka tanpa pengawasan.",
      "3. Menandatangani kontrak disiplin berat bersama Kepala Asrama serta mengomunikasikan kepada orang tua.",
      "4. Memberlakukan cek kehadiran wajib di kamar pada jam istirahat siang pukul 13.30 WIB.",
      "5. Memperketat patroli perbatasan asrama bersama petugas keamanan kampus."
    ]
  },
  tpl_minggat_18: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 18: Meminjamkan Seragam / Topi kepada Teman untuk Menyamar Keluar Gerbang",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 18] Siswa meminjamkan jaket, topi, atau kartu izin keluar miliknya kepada teman lain agar temannya tersebut dapat mengelabui petugas penjaga gerbang dan keluar dari kompleks asrama tanpa izin.",
    solusi: "Menerapkan Pembaruan Sistem Kartu Izin Berfoto (Photo-ID Exit Pass), Konseling Integritas & Tanggung Jawab Hukum, serta Restorative Discipline. Mekanisme yang dilakukan: (1) Penyitaan Kartu Izin yang Disalahgunakan: Mengamankan kartu izin di pos gerbang dan memanggil kedua siswa (peminjam dan pemilik kartu/atribut); (2) Konseling Etika & Kejujuran: Membina kedua siswa mengenai kesalahan membantu pelanggaran tata tertib dan pemalsuan identitas izin; (3) Penerapan Kartu Izin Keluar Berfoto & Nama Spesifik: Memperbarui format Surat Izin Keluar Asrama dengan mencantumkan nama lengkap, nomor kamar, jam berlaku, dan tanda tangan basah Wali Asuh Piket; (4) Sanksi Edukatif Bersama: Menugaskan kedua siswa melaksanakan piket kebersihan halaman pos keamanan; (5) Evaluasi SOP Gerbang: Melakukan briefing bersama petugas Satpam terkait verifikasi identitas siswa.",
    mekanisme: [
      "1. Mengamankan bukti kartu izin/atribut yang dipinjamkan dan mengklarifikasi kedua siswa yang terlibat.",
      "2. Melakukan konseling pembinaan karakter tentang larangan memfasilitasi kebohongan/pelanggaran aturan.",
      "3. Memperketat format Surat Izin Keluar dengan pencantuman nama spesifik, tujuan, durasi jam, dan paraf wali asuh.",
      "4. Memberikan tugas pembinaan restoratif kepada kedua siswa secara proporsional.",
      "5. Meningkatkan ketelitian verifikasi wajah dan identitas siswa di pos gerbang utama bersama Satpam."
    ]
  },
  tpl_minggat_19: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 19: Bolos Kegiatan Apel Malam Asrama & Bersembunyi di Ruang Laundry / Jemuran",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 19] Siswa tidak hadir dalam barisan apel malam evaluasi harian pukul 20.45 WIB dan sengaja bersembunyi di ruang jemuran/laundry belakang agar tidak mendengarkan arahan pengasuh dan tidak ikut piket malam.",
    solusi: "Menerapkan metode Accountability Roll-Call (Apel Berbasis Formasi Kamar), Sweeping Ruang Penunjang, dan Pembinaan Disiplin Komunal. Mekanisme yang dilakukan: (1) Laporan Presensi Formasi Ketua Kamar: Mewajibkan setiap ketua kamar menghitung dan melaporkan jumlah anggota kamarnya yang hadir dan kurang dalam 2 menit pertama apel malam; (2) Pemeriksaan Ruang Laundry/Jemuran: Mengunci ruang laundry dan area jemuran tepat pukul 18.00 WIB sehingga tidak dapat dijadikan tempat bersembunyi pada malam hari; (3) Penjemputan & Pembinaan di Depan Barisan: Mengarahkan siswa bergabung ke barisan kamar dan memberikan pembinaan tanggung jawab seusai apel; (4) Evaluasi Alasan Menghindar: Menggali apakah siswa menghindar karena belum menyelesaikan tugas piket kamar; (5) Monitoring Kehadiran Apel: Mencatat presensi apel pagi dan malam 100%.",
    mekanisme: [
      "1. Menerapkan sistem laporan presensi berjenjang oleh ketua kamar pada awal apel malam pukul 20.45 WIB.",
      "2. Menetapkan SOP penguncian ruang laundry dan area jemuran setelah pukul 18.00 WIB.",
      "3. Menjemput siswa yang bersembunyi dan membimbingnya mengikuti evaluasi apel malam hingga selesai.",
      "4. Melakukan konseling singkat terkait pentingnya apel malam sebagai sarana komunikasi dan keselamatan asrama.",
      "5. Memantau kehadiran apel malam siswa secara konsisten selama 14 hari."
    ]
  },
  tpl_minggat_20: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 20: Memaksa Pulang ke Rumah di Tengah Pekan dengan Alasan Rindu / Acara Keluarga Tidak Mendesak",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 20] Siswa merengek dan mendesak wali asuh untuk diizinkan pulang ke rumah pada hari efektif sekolah (Selasa/Rabu) dengan alasan ada acara keluarga biasa, serta mengancam akan pulang sendiri jika tidak diberi izin.",
    solusi: "Mengintegrasikan Komunikasi Terapeutik OARS, Mediasi Telepon Orang Tua (Family Casework), dan Penegakan Kalender Akademik Sekolah Rakyat. Mekanisme yang dilakukan: (1) De-eskalasi Emosi Siswa: Menenangkan siswa di ruang konseling dengan pendekatan empatik sambil menjelaskan aturan bahwa izin pulang pada hari efektif sekolah hanya diberikan untuk kondisi darurat (sakit keras/kedukaan); (2) Konfirmasi & Kolaborasi dengan Orang Tua: Menghubungi orang tua siswa agar memberikan penguatan kepada anaknya untuk tetap fokus bersekolah di asrama hingga jadwal libur resmi; (3) Fasilitasi Video Call Singkat: Mengizinkan siswa melakukan panggilan video 10 menit dengan keluarga agar rasa rindunya terobati tanpa harus membolos sekolah; (4) Pengawasan Pasca-Konseling: Memastikan siswa tidak melakukan aksi nekat keluar gerbang; (5) Evaluasi Ketahanan Emosi: Memantau fokus belajar siswa keesokan harinya.",
    mekanisme: [
      "1. Menenangkan siswa melalui komunikasi terapeutik OARS dan menjelaskan regulasi izin pulang hari efektif.",
      "2. Menghubungi orang tua/wali untuk menyamakan sikap agar tidak menjemput anak di luar jadwal libur resmi.",
      "3. Memfasilitasi komunikasi video/telepon singkat dengan keluarga di ruang wali asuh sebagai pengobat rindu.",
      "4. Mengarahkan siswa kembali ke kegiatan belajar dan ekstrakurikuler bersama teman sekamar.",
      "5. Memantau stabilitas emosi dan kehadiran sekolah siswa sepanjang pekan."
    ]
  },
  tpl_minggat_21: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    label: "[TEMPLATE RHK 1] Minggat/Bolos 21: Bolos Kegiatan Ekstrakurikuler Sore & Tidur Sembunyi di Kamar Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 1 — VARIASI MASALAH MINGGAT/BOLOS 21] Pada jadwal kegiatan ekstrakurikuler wajib sore hari (Pramuka/Olahraga/Kesenian) pukul 15.30 WIB, siswa tidak hadir di lapangan dan diam-diam kembali masuk ke kamar asrama untuk tidur sore.",
    solusi: "Menerapkan Sinkronisasi Pengawasan Asrama-Ekstrakurikuler, Pemetaan Minat Bakat (Positive Youth Development), dan Penguncian Kamar Jam Kegiatan. Mekanisme yang dilakukan: (1) Patroli Kosongkan Kamar Pukul 15.20 WIB: Wali asuh memeriksa seluruh kamar selepas sholat Ashar dan mengarahkan seluruh siswa turun mengikuti kegiatan ekstrakurikuler; (2) Koordinasi Pembina Ekstrakurikuler: Mencocokkan daftar hadir siswa asrama dengan daftar hadir pembina di lapangan; (3) Asesmen Minat & Kelelahan: Menggali apakah siswa kurang cocok dengan cabang ekstrakurikuler pilihannya atau mengalami kelelahan fisik; (4) Konseling Manfaat Ekstrakurikuler: Menumbuhkan semangat kepemimpinan, kebugaran, dan kerja sama tim; (5) Evaluasi Keaktifan Sore: Memantau partisipasi aktif siswa setiap sore.",
    mekanisme: [
      "1. Melakukan pemeriksaan dan pengosongan kamar tidur asrama pada jam kegiatan ekstrakurikuler sore pukul 15.25 WIB.",
      "2. Berkoordinasi dengan pelatih/pembina ekstrakurikuler terkait presensi kehadiran siswa asrama.",
      "3. Melakukan konseling motivasi dan pemetaan kesesuaian bakat-minat ekstrakurikuler siswa.",
      "4. Mendampingi siswa di lapangan kegiatan sore untuk membangun antusiasme dan kepercayaan diri.",
      "5. Mencatat keaktifan ekstrakurikuler siswa dalam laporan perkembangan mingguan."
    ]
  },
  tpl_minggat_22: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Minggat/Bolos 22: Merusak Gembok / Engsel Jendela Belakang Kamar untuk Akses Keluar Malam",
    isTemplateRhk: true,
    kategoriTemplate: "minggat_bolos",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MINGGAT/BOLOS ASRAMA 22] Saat inspeksi fasilitas kamar, ditemukan engsel atau teralis jendela belakang kamar sengaja dilonggarkan/dirusak oleh oknum penghuni kamar agar dapat dibuka sewaktu-waktu sebagai jalur menyelinap keluar asrama pada malam hari.",
    solusi: "Melaksanakan intervensi Facility Security Audit, Restorative Accountability (Tanggung Jawab Kerusakan Inventaris Negara), dan Pembinaan Disiplin Ketat. Mekanisme yang dilakukan: (1) Perbaikan Segera & Pengamanan Teralis: Berkoordinasi dengan teknisi sarana-prasarana untuk mengelas/memperkuat kembali teralis jendela dan memasang kunci pengaman permanen pada hari yang sama; (2) Investigasi Kamar & Klarifikasi Pelaku: Memeriksa penghuni kamar secara objektif hingga siswa yang merusak engsel mengakui perbuatannya; (3) Konseling Tanggung Jawab Fasilitas Negara: Memberikan pembinaan tegas mengenai larangan merusak fasilitas asrama dan bahaya keamanan jika jendela terbuka di malam hari (risiko pencurian/bahaya luar); (4) Kontrak Perilaku & Sanksi Restoratif: Menugaskan siswa membantu teknisi dalam pemeliharaan kebersihan fasilitas gedung; (5) Inspeksi Jendela Berkala: Memeriksa keutuhan teralis jendela seluruh kamar setiap pekan.",
    mekanisme: [
      "1. Melakukan perbaikan dan penguatan segera pada teralis/kunci jendela kamar bersama tim sarana prasarana.",
      "2. Mengidentifikasi siswa pelaku perusakan melalui wawancara investigatif yang objektif dan tegas.",
      "3. Memberikan konseling kesadaran hukum mengenai kewajiban menjaga aset fasilitas negara di Sekolah Rakyat.",
      "4. Menyusun kontrak perilaku tidak mengulangi perbuatan disertai sanksi restoratif pemeliharaan lingkungan.",
      "5. Melaksanakan audit keamanan pintu dan teralis jendela kamar secara rutin setiap pekan."
    ]
  },

  // --- TAMBAHAN 18 VARIASI BARU PERMASALAHAN MEROKOK & VAPE (tpl_merokok_5 s.d. tpl_merokok_22) ---
  tpl_merokok_5: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 5: Ditemukan Puntung Rokok & Bau Asap Tembakau di Saluran Pembuangan Kamar Mandi",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 5] Saat patroli pagi, petugas kebersihan dan wali asuh menemukan beberapa puntung rokok yang dibuang di lubang saringan air kamar mandi lorong putra serta masih tercium sisa bau asap tembakau di plafon kamar mandi.",
    solusi: "Menerapkan metode Environmental Forensics & Group Accountability, Social Group Work, serta Penegakan Kawasan Tanpa Rokok (KTR). Mekanisme yang dilakukan: (1) Pengamanan Bukti & Pertemuan Lorong Kamar: Mengamankan barang bukti puntung rokok dan mengumpulkan penghuni lorong kamar pengguna kamar mandi tersebut; (2) Pendekatan Kejujuran Restoratif: Memberikan kesempatan bagi siswa yang merokok untuk mengaku secara ksatria di ruang wali asuh dengan jaminan pembinaan edukatif; (3) Pemeriksaan Kuku/Aroma Tangan & Loker: Melakukan pemeriksaan kebersihan diri dan sidak loker di lorong tersebut hingga pelaku teridentifikasi; (4) Konseling Berhenti Merokok & Pembersihan Kamar Mandi: Membina siswa pelaku dengan Motivational Interviewing dan menugaskan pembersihan menyeluruh kamar mandi; (5) Pemasangan Stiker KTR & Patroli Acak: Memasang peringatan KTR dan mengacak jadwal patroli malam.",
    mekanisme: [
      "1. Mengamankan temuan puntung rokok di kamar mandi dan memetakan jam kejadian.",
      "2. Mengadakan pertemuan pembinaan penghuni lorong kamar serta melakukan pemeriksaan loker secara terarah.",
      "3. Melaksanakan konseling Motivational Interviewing terhadap siswa yang teridentifikasi merokok.",
      "4. Memberikan konsekuensi restoratif berupa pembersihan dan pengharuman kamar mandi lorong.",
      "5. Mengintensifkan patroli acak pada jam malam dan ba'da makan malam di area sanitasi asrama."
    ]
  },
  tpl_merokok_6: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 6: Menyembunyikan Rokok / Liquid Vape di Dalam Kotak Sepatu atau Lipatan Plafon/Kasur",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 6] Dalam kegiatan razia kebersihan dan ketertiban kamar, ditemukan bungkusan rokok batangan dan botol liquid vape yang disembunyikan secara rapi di bawah sol kotak sepatu serta di balik lipatan bawah kasur busa siswa.",
    solusi: "Menerapkan Deep Room Inspection Protocol, Behavioral Modification (Kazdin), dan Konseling Kepatuhan Aturan Asrama. Mekanisme yang dilakukan: (1) Sidak Menyeluruh & Penyitaan: Memeriksa titik-titik tersembunyi di kamar (bawah kasur, kotak sepatu, atas lemari) disaksikan ketua kamar dan menyita barang bukti rokok/vape; (2) Pembuatan Berita Acara Penyitaan: Mencatat rincian barang bukti yang ditandatangani oleh siswa bersangkutan dan wali asuh; (3) Konseling Bahaya Vape & Nikotin: Menjelaskan bahwa uap vape mengandung propilen glikol, logam berat, dan nikotin adiktif yang merusak jaringan paru-paru remaja (EVALI); (4) Pemusnahan Barang Bukti: Memusnahkan rokok/liquid yang disita di hadapan siswa agar tidak disalahgunakan kembali; (5) Kontrak Perilaku & Sidak Ulang: Melakukan pemeriksaan ulang tanpa pemberitahuan pada pekan berikutnya.",
    mekanisme: [
      "1. Melaksanakan inspeksi menyeluruh pada area bawah kasur, rak sepatu, dan sudut lemari kamar.",
      "2. Menyita dan memusnahkan barang bukti rokok/liquid vape disertai Berita Acara Pembinaan resmi.",
      "3. Memberikan psikoedukasi medis mengenai bahaya zat kimia liquid vape dan rokok bagi sistem pernapasan.",
      "4. Menyusun kontrak perilaku bebas rokok/vape yang ditandatangani siswa dan diketahui Kepala Asrama.",
      "5. Menjadwalkan pemeriksaan kamar berkala secara acak untuk memastikan kepatuhan."
    ]
  },
  tpl_merokok_7: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 7: Menyalahgunakan Uang Saku Bulanan / Uang Keperluan Sekolah untuk Membeli Rokok",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 7] Siswa kehabisan uang saku dalam waktu singkat dan bahkan menggunakan uang yang diberikan untuk membeli buku/keperluan pribadi guna membeli rokok eceran di luar sekolah.",
    solusi: "Mengintegrasikan Financial Custody & Literacy (Manajemen Penitipan Uang Saku), Konseling Kejujuran Keluarga, dan CBT Cessation. Mekanisme yang dilakukan: (1) Audit Pengeluaran Uang Saku: Memeriksa buku catatan pengeluaran uang saku siswa dan mengidentifikasi ketidakwajaran penggunaan uang; (2) Sistem Penitipan Uang Saku pada Wali Asuh: Mengambil alih penyimpanan uang saku siswa di brankas wali asuh dan mencairkannya secara nontunai/langsung berupa barang kebutuhan yang diperlukan (sabun, alat tulis); (3) Konseling Kejujuran & Empati Orang Tua: Menyadarkan siswa akan jerih payah orang tua/negara dalam membiayai pendidikannya; (4) Koordinasi Orang Tua/Wali: Meminta orang tua menyalurkan uang saku hanya melalui rekening/buku titipan resmi wali asuh; (5) Evaluasi Perilaku: Memantau berhentinya akses siswa membeli rokok.",
    mekanisme: [
      "1. Mengevaluasi penggunaan uang saku siswa yang habis tidak wajar akibat digunakan membeli rokok.",
      "2. Menerapkan sistem penitipan penuh uang saku siswa pada Wali Asuh (pencairan terarah sesuai kebutuhan riil).",
      "3. Melakukan konseling kesadaran moral mengenai tanggung jawab menghargai jerih payah orang tua.",
      "4. Berkoordinasi dengan orang tua/wali agar tidak memberikan uang tunai berlebih secara langsung kepada siswa.",
      "5. Memantau buku kas saku siswa dan memastikan tidak ada transaksi pembelian rokok."
    ]
  },
  tpl_merokok_8: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 8: Siswa Senior Memaksa / Menyuruh Siswa Junior Membelikan atau Menyimpan Rokok",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 8] Ditemukan kasus senioritas negatif di mana siswa kelas atas menyuruh atau mengintimidasi siswa adik kelas (junior) untuk menyimpankan bungkus rokok di lemarinya atau membelikan rokok di warung luar agar siswa senior tersebut lolos dari razia.",
    solusi: "Melaksanakan intervensi Child Protection & Anti-Bullying Enforcement, Pemisahan Kamar/Blok, serta Pembinaan Tegas Senioritas. Mekanisme yang dilakukan: (1) Perlindungan Saksi Siswa Junior: Memberikan jaminan perlindungan keamanan penuh kepada siswa junior yang melapor atau yang dipaksa menyimpan rokok, serta membebaskannya dari tuduhan kepemilikan; (2) Konfrontasi Tegas Siswa Senior: Memanggil siswa senior pelaku intimidasi ke hadapan Kepala Asrama dan Wali Asuh untuk pertanggungjawaban pelanggaran ganda (merokok + perundungan/eksploitasi adik kelas); (3) Konseling Restoratif & Kontrak Disiplin Berat: Mewajibkan siswa senior meminta maaf, menandatangani surat peringatan resmi, dan menjalani pembinaan khusus; (4) Pengawasan Blok Junior-Senior: Melarang siswa senior masuk ke kamar adik kelas tanpa izin wali asuh; (5) Evaluasi Iklim Aman Asrama: Memantau keamanan siswa junior setiap hari.",
    mekanisme: [
      "1. Melindungi siswa junior yang dijadikan tempat penitipan paksa rokok dan memulihkan rasa amannya.",
      "2. Memeriksa dan menindak tegas siswa senior pelaku pemaksaan atas pelanggaran KTR dan anti-perundungan.",
      "3. Menetapkan aturan larangan siswa senior memasuki kamar siswa junior tanpa pendampingan wali asuh.",
      "4. Memberikan surat peringatan pembinaan, kontrak perilaku, serta pemanggilan orang tua bagi pelaku.",
      "5. Memantau iklim keamanan asrama agar bebas dari intimidasi senioritas dan peredaran rokok."
    ]
  },
  tpl_merokok_9: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 9: Merokok Saat Jam Pulang Sekolah di Perjalanan Menuju Gerbang Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 9] Siswa terlihat oleh warga/guru sedang menghisap rokok sambil masih mengenakan pakaian seragam sekolah di gang/jalan samping saat perjalanan transisi pulang dari gedung sekolah menuju gerbang asrama.",
    solusi: "Menerapkan Pengawalan Jalur Transisi Sekolah-Asrama (Corridor Supervision), Pembinaan Citra & Kehormatan Pelajar Sekolah Rakyat, serta Pemeriksaan Aroma Saat Masuk Gerbang. Mekanisme yang dilakukan: (1) Pemeriksaan Fisik & Aroma Saat Masuk Asrama: Memanggil siswa yang dilaporkan, memeriksa bau asap rokok pada jari/mulut dan memeriksa saku seragam; (2) Konseling Etika & Martabat Pelajar: Membimbing siswa memahami bahwa merokok dengan seragam sekolah mencoreng kehormatan diri, keluarga, dan institusi Sekolah Rakyat Kemensos RI; (3) Patroli Jalur Transisi: Menempatkan petugas piket/wali asuh di titik belokan jalan antara gedung sekolah dan asrama pada jam pulang sekolah; (4) Kontrak Perilaku & Sanksi Edukatif: Mewajibkan siswa membuat refleksi tertulis dan mengikuti program kebugaran paru sore hari; (5) Koordinasi Guru BK & Masyarakat: Membuka saluran laporan warga sekitar.",
    mekanisme: [
      "1. Melakukan pemeriksaan saku tas dan indikasi bau asap rokok saat siswa memasuki gerbang asrama.",
      "2. Mengadakan sesi konseling mengenai menjaga kehormatan seragam dan citra pelajar Sekolah Rakyat.",
      "3. Menempatkan pengawasan di sepanjang jalur jalan antara ruang kelas dan gedung asrama pada jam pulang.",
      "4. Menandatangani kontrak perilaku disiplin dan melaksanakan pembinaan kebugaran fisik sore hari.",
      "5. Berkoordinasi dengan Guru BK sekolah dan warga sekitar untuk pengawasan terpadu."
    ]
  },
  tpl_merokok_10: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Merokok 10: Siswa Mengalami Gejala Gelisah / Sulit Konsentrasi Saat Berusaha Berhenti Merokok (Withdrawal)",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH MEROKOK 10] Siswa yang sebelumnya sudah terbiasa merokok sebelum masuk Sekolah Rakyat mengeluhkan rasa gelisah, mulut asam, mudah marah (irritability), dan sulit fokus belajar pada minggu-minggu awal menjalani aturan bebas rokok di asrama (gejala putus nikotin / nicotine withdrawal).",
    solusi: "Mengintegrasikan pendekatan Clinical Social Work for Addiction Recovery, Nicotine Craving Management (CBT), dan Dukungan Medis UKS. Mekanisme yang dilakukan: (1) Validasi & Edukasi Gejala Putus Nikotin: Menjelaskan secara empatik bahwa rasa gelisah dan mulut asam tersebut adalah tanda positif tubuh sedang membersihkan racun nikotin dan akan membaik dalam 7–14 hari; (2) Strategi 4D Mengatasi Craving: Melatih siswa mempraktikkan Delay (tunda 10 menit), Deep breath (tarik napas dalam), Drink water (minum air putih dingin), dan Do something else (alihkan ke olahraga/permen mint bebas gula); (3) Pemberian Vitamin C & Permen Mint UKS: Menyediakan vitamin C dan permen pelega tenggorokan di ruang UKS/wali asuh saat siswa merasa mulutnya tidak nyaman; (4) Olahraga Kardio Sore: Mengajak siswa berlari/futsal sore untuk memicu hormon endorfin alami pengganti dopamin nikotin; (5) Apresiasi Hari Bebas Rokok: Memberikan pujian atas setiap minggu keberhasilan siswa bertahan tidak merokok.",
    mekanisme: [
      "1. Memberikan konseling suportif dan psikoedukasi mengenai proses detoksifikasi alami tubuh dari nikotin.",
      "2. Melatih teknik 4D (Delay, Deep Breath, Drink Water, Distract) saat muncul dorongan ingin merokok (craving).",
      "3. Menyediakan air putih segar, suplemen vitamin C, dan permen mint di ruang UKS sebagai substitusi oral sehat.",
      "4. Melibatkan siswa dalam olahraga kardio sore hari untuk meningkatkan produksi hormon endorfin alami.",
      "5. Memantau dan mengapresiasi progres keberhasilan siswa berhenti merokok dari minggu ke minggu."
    ]
  },
  tpl_merokok_11: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 11: Melempar / Menerima Bungkusan Rokok Melalui Pagar Belakang Asrama dari Pihak Luar",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 11] Siswa terdeteksi berkomunikasi dengan teman luar sekolah dan menerima lemparan bungkusan rokok serta korek api melalui sela-sela pagar besi belakang asrama pada sore hari.",
    solusi: "Menerapkan Perimeter Security Hardening, Pemutusan Akses Transaksi Pagar, dan Konseling Kepatuhan Tata Tertib. Mekanisme yang dilakukan: (1) Penyitaan Langsung & Pengamanan Lokasi: Mengamankan bungkusan yang dilempar melalui pagar dan meminta petugas Satpam menegur pihak luar agar menjauh dari pagar asrama; (2) Penutupan Rapat Sela Pagar Belakang: Memasang lembaran fiber/kawat kasa rapat pada pagar bagian belakang yang berbatasan dengan jalan umum; (3) Larangan Berada di Zona Sabuk Hijau Pagar: Menetapkan jarak 3 meter dari pagar belakang sebagai zona terlarang nongkrong bagi siswa; (4) Pemeriksaan & Pembinaan Siswa: Menggali cara siswa menghubungi pihak luar dan menyusun kontrak disiplin; (5) Pemantauan CCTV / Patroli Sore: Mengawasi area pagar belakang secara rutin.",
    mekanisme: [
      "1. Mengamankan barang bukti di area pagar belakang dan menertibkan pihak luar bersama petugas Satpam.",
      "2. Memperkuat penutup pagar pembatas belakang (pemasangan fiber/jaring rapat) untuk menutup celah transaksi.",
      "3. Menetapkan area sepanjang pagar belakang sebagai zona steril yang dilarang untuk tempat berkumpul siswa.",
      "4. Melaksanakan konseling disiplin dan menyusun kontrak perilaku bersama siswa yang terlibat.",
      "5. Mengintensifkan pengawasan CCTV dan patroli keliling petugas keamanan pada jam rawan sore hari."
    ]
  },
  tpl_merokok_12: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 12: Menyemprotkan Parfum / Pengharum Ruangan Berlebihan di Kamar untuk Menutupi Bau Asap Rokok",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 12] Saat patroli malam, wali asuh mencium bau parfum menyengat yang disemprotkan secara berlebihan di salah satu kamar tidur serta jendela dibuka lebar pada pukul 22.00 WIB, yang setelah diperiksa ternyata dilakukan untuk menyamarkan bau asap rokok/vape di dalam kamar.",
    solusi: "Menerapkan Investigasi Kamar, Edukasi Bahaya Kebakaran Kasur & Asap Rokok Pasif (Secondhand Smoke), serta Sanksi Restoratif Kamar. Mekanisme yang dilakukan: (1) Pemeriksaan Fisik Kamar & Tempat Sampah: Memeriksa tempat sampah kamar, kolong ranjang, dan kusen jendela hingga ditemukan bukti abu/puntung rokok atau perangkat vape; (2) Konseling Bahaya Kebakaran & Perokok Pasif: Menjelaskan bahaya fatal merokok di dalam kamar tidur (risiko kebakaran kasur busa/sprei serta bahaya asap rokok pasif bagi teman sekamar yang punya asma/alergi); (3) Klarifikasi Tanggung Jawab Kolektif Kamar: Membina pelaku utama serta mengingatkan anggota kamar agar berani menolak dan melapor jika ada teman yang merokok di kamar; (4) Pembersihan & Penjemuran Kasur/Gorden: Mewajibkan pencucian gorden dan pembersihan kamar dari residu asap; (5) Pengawasan Malam Ketat: Memantau kamar tersebut setiap malam.",
    mekanisme: [
      "1. Melakukan pemeriksaan detail di dalam kamar (kusen jendela, tempat sampah, saku pakaian) saat terdeteksi aroma mencurigakan.",
      "2. Mengedukasi penghuni kamar mengenai risiko kebakaran gedung asrama dan bahaya asap rokok pasif (secondhand smoke).",
      "3. Mengidentifikasi siswa yang merokok di kamar dan melakukan sesi konseling modifikasi perilaku.",
      "4. Memberdayakan anggota kamar untuk berani menegur dan menolak aktivitas merokok di ruang tidur bersama.",
      "5. Mewajibkan sanitasi menyeluruh kamar dan melakukan patroli malam ekstra pada kamar tersebut."
    ]
  },
  tpl_merokok_13: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 13: Membawa Rokok dari Rumah Saat Kembali ke Asrama Seusai Libur Akhir Pekan",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 13] Saat pemeriksaan barang bawaan siswa yang baru kembali dari masa izin libur rumah di pintu masuk asrama, ditemukan beberapa batang rokok yang diselipkan di dalam bungkusan makanan kering/lipatan celana di tas ransel siswa.",
    solusi: "Menerapkan SOP Screening Barang Bawaan Pasca-Libur (Entry Gate Baggage Check), Family Casework (Edukasi Orang Tua), dan Konseling KTR. Mekanisme yang dilakukan: (1) Pemeriksaan Tas di Meja Registrasi Masuk: Memeriksa seluruh tas, kardus makanan, dan kantong pakaian siswa secara sopan dan teliti sebelum siswa masuk ke kamar asrama; (2) Penyitaan & Pencatatan Buku Gerbang: Menyita rokok yang ditemukan di pintu masuk sehingga rokok gagal beredar di dalam kamar asrama; (3) Komunikasi Langsung dengan Orang Tua: Menghubungi orang tua siswa untuk menginformasikan temuan tersebut dan meminta orang tua mengawasi anak agar tidak merokok selama berada di rumah (Parenting Alignment); (4) Konseling Penguatan Komitmen: Membimbing siswa agar tidak membawa kebiasaan buruk luar ke lingkungan Sekolah Rakyat; (5) Pemantauan Pasca-Libur: Mengawasi siswa selama sepekan.",
    mekanisme: [
      "1. Melaksanakan SOP pemeriksaan tas dan barang bawaan seluruh siswa di meja penerimaan saat kembali dari libur.",
      "2. Menyita rokok/korek api yang diselipkan di dalam barang bawaan sebelum masuk ke area kamar asrama.",
      "3. Menghubungi orang tua/wali siswa untuk menyelaraskan pengawasan bebas rokok selama anak berada di rumah.",
      "4. Melakukan konseling Motivational Interviewing untuk memperkuat komitmen berhenti merokok siswa.",
      "5. Memantau perilaku siswa secara intensif pada minggu pertama pasca-kepulangan libur."
    ]
  },
  tpl_merokok_14: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 14: Merokok Bersama Kelompok di Gudang / Bangunan Kosong Belakang Sekolah",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 14] Sekelompok siswa (3–5 orang) ditemukan berkumpul di area gudang penyimpanan barang/sudut bangunan belakang yang jarang dilalui orang pada jam istirahat sore untuk merokok secara bergantian (satu batang rokok dihisap bersama).",
    solusi: "Mengintegrasikan pendekatan Social Group Work, Eliminasi Titik Buta Gedung (CPTED - Crime Prevention Through Environmental Design), dan Edukasi Penyakit Menular. Mekanisme yang dilakukan: (1) Penguncian Permanen & Penerangan Gudang: Mengunci rapat seluruh ruang gudang/bangunan kosong, memasang lampu penerangan terang, dan memangkas semak yang menghalangi pandangan; (2) Pembubaran & Pembinaan Kelompok: Mengamankan kelompok siswa tersebut dan melakukan asesmen peran tiap individu; (3) Edukasi Medis Penularan Penyakit Mulut/Paru: Menjelaskan bahwa menghisap rokok/vape bergantian dari mulut ke mulut sangat berbahaya menularkan bakteri TBC, hepatitis, dan infeksi saluran napas; (4) Intervensi Kelompok & Olahraga Terarah: Mengalihkan waktu berkumpul sore kelompok tersebut ke kegiatan olahraga lapangan yang diawasi; (5) Kontrak Perilaku Kelompok: Mewajibkan deklarasi berhenti merokok bersama.",
    mekanisme: [
      "1. Mengunci rapat dan menerangi area gudang/sudut bangunan belakang asrama agar tidak menjadi titik buta (blind spot).",
      "2. Mengamankan kelompok siswa dan melakukan konseling kelompok (Social Group Work).",
      "3. Memberikan edukasi kesehatan masyarakat tentang bahaya kerusakan paru serta risiko penularan TBC akibat berbagi rokok.",
      "4. Mengalihkan kebiasaan nongkrong sore kelompok tersebut ke dalam jadwal olahraga lapangan terstruktur.",
      "5. Menandatangani kontrak perilaku bebas rokok bagi seluruh anggota kelompok dan memantaunya setiap hari."
    ]
  },
  tpl_merokok_15: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Merokok 15: Mencoba Merokok karena Rasa Ingin Tahu Remaja (Curiosity) & Meniru Tokoh/Konten Media",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH MEROKOK 15] Siswa kelas awal kedapatan mencoba menghisap rokok hingga batuk-batuk karena didorong rasa penasaran remaja (adolescent curiosity) dan ingin meniru gaya tokoh dewasa/konten media sosial yang dianggapnya tampak gagah.",
    solusi: "Menerapkan intervensi Media Literacy & Psychoeducation, Identity Development Counseling (Erikson), dan Penguatan Role Model Positif. Mekanisme yang dilakukan: (1) Konseling Perkembangan Identitas Diri: Membimbing siswa memahami bahwa ketangguhan dan kedewasaan sejati seorang pelajar diukur dari prestasi, kemandirian, dan kebugaran fisik, bukan dari menghisap asap rokok; (2) Literasi Kritis Iklan/Konten: Mengajak siswa membedah ilusi konten media dan menunjukkan fakta medis kerusakan organ akibat merokok sejak usia remaja; (3) Refleksi Pengalaman Fisik: Mengajak siswa menyadari reaksi batuk, pusing, dan sesak yang baru dialaminya sebagai sinyal penolakan alami tubuh terhadap racun; (4) Penyaluran Bakat Kepemimpinan/Olahraga: Melibatkan siswa dalam tim Paskibra, Pramuka, atau atlet sekolah sebagai identitas kebanggaan baru; (5) Evaluasi Berkala: Memantau pergaulan siswa agar tidak mencoba lagi.",
    mekanisme: [
      "1. Melakukan konseling psikologi perkembangan (Erikson) untuk mengarahkan pencarian jati diri remaja ke hal positif.",
      "2. Memberikan edukasi literasi media agar siswa tidak mudah terpengaruh pencitraan semu rokok di media sosial.",
      "3. Menunjukkan fakta ilmiah dampak nikotin terhadap penghambatan pertumbuhan fisik dan kapasitas VO2 max paru.",
      "4. Mengarahkan siswa bergabung dalam kegiatan Paskibra/olahraga prestasi untuk membangun kebanggaan diri yang sehat.",
      "5. Memantau komitmen siswa agar berhenti total sejak percobaan pertama."
    ]
  },
  tpl_merokok_16: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 16: Mengisi Daya (Charging) Baterai Vape / Pod Elektrik di Stopkontak Kamar hingga Membahayakan Listrik",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 16] Siswa kedapatan sedang mengisi daya (charging) perangkat rokok elektrik (pod/vape) secara sembunyi-sembunyi di balik bantal dekat stopkontak dinding kamar asrama, yang selain melanggar aturan KTR juga sangat berisiko memicu korsleting listrik dan ledakan baterai di atas kasur.",
    solusi: "MenerapkanElectrical & Fire Safety Enforcement, Penyitaan Perangkat Vape, dan Edukasi Bahaya Baterai Lithium & Nikotin Cair. Mekanisme yang dilakukan: (1) Pengamanan Perangkat & Pemeriksaan Stopkontak: Mencabut dan menyita perangkat vape beserta kabel pengisi dayanya serta memeriksa keamanan instalasi stopkontak kamar; (2) Edukasi Keselamatan Kebakaran (Fire Hazard): Menjelaskan kasus nyata ledakan baterai vape dan bahaya mengecas perangkat elektronik di atas kasur/bantal yang mudah terbakar; (3) Edukasi Bahaya Nikotin Sintetis Pod: Menjelaskan bahwa kadar nikotin dalam pod elektrik sering kali jauh lebih tinggi dan memicu adiksi cepat pada otak remaja; (4) Berita Acara & Panggilan Orang Tua: Membuat berita acara penyitaan perangkat vape dan menyerahkan penanganannya bersama orang tua/Kepala Asrama; (5) Inspeksi Instalasi Listrik Kamar: Memeriksa seluruh stopkontak kamar setiap malam.",
    mekanisme: [
      "1. Menyita perangkat rokok elektrik (vape/pod) beserta charger dari stopkontak kamar tidur siswa.",
      "2. Memberikan edukasi keselamatan kebakaran mengenai bahaya ledakan baterai dan korsleting listrik di atas kasur.",
      "3. Mengedukasi siswa tentang bahaya adiksi tinggi nikotin sintetis pada perangkat pod elektrik.",
      "4. Menyusun berita acara pembinaan disiplin dan mengomunikasikan pelanggaran kepada orang tua/wali.",
      "5. Melakukan pemeriksaan rutin penggunaan stopkontak listrik di seluruh kamar asrama."
    ]
  },
  tpl_merokok_17: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 17: Merokok di Kamar Mandi Umum / Masjid Luar Saat Mengikuti Kegiatan di Luar Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 17] Saat mengikuti kegiatan di luar kompleks asrama (seperti sholat Jumat di masjid luar atau kegiatan edutrip/olahraga luar), siswa memanfaatkan kelengahan pengawasan dengan memisahkan diri ke toilet umum untuk merokok.",
    solusi: "Menerapkan Protokol Pengawasan Kegiatan Luar (Buddy & Supervisor Escort), Pembinaan Integritas Tanpa Pengawasan (Self-Integrity), dan Evaluasi Pasca-Kegiatan. Mekanisme yang dilakukan: (1) Pengawasan Toilet & Titik Kumpul Luar: Wali asuh mendampingi dan mengawasi area sekitar toilet umum saat rombongan siswa berkegiatan di luar asrama; (2) Konseling Integritas Internal (Kohlberg): Membina siswa bahwa disiplin tidak merokok harus lahir dari kesadaran menjaga kesehatan dan kehormatan diri di mana pun berada, bukan hanya saat dilihat pengasuh di asrama; (3) Sistem Pasangan Kawal (Buddy Accountability): Mewajibkan siswa selalu bergerak berpasangan dengan ketua kamar/teman tertib saat izin ke toilet di lokasi luar; (4) Pemeriksaan Saat Kembali ke Bus/Asrama: Memeriksa kelengkapan dan ketertiban siswa sebelum kembali masuk asrama; (5) Kontrak Disiplin Kegiatan Luar: Menetapkan syarat kepatuhan penuh untuk ikut kegiatan luar berikutnya.",
    mekanisme: [
      "1. Memperketat pengawasan titik kumpul dan area toilet saat peserta didik mengikuti kegiatan di luar asrama.",
      "2. Menerapkan sistem berpasangan (buddy system) setiap kali siswa izin ke kamar kecil di lokasi luar.",
      "3. Melaksanakan konseling pembangunan integritas diri (tetap taat aturan meski di luar lingkungan asrama).",
      "4. Melakukan pemeriksaan saku dan kesiapan barisan saat rombongan kembali memasuki gerbang asrama.",
      "5. Menjadikan kepatuhan disiplin sebagai syarat keikutsertaan dalam agenda edutrip/kegiatan luar selanjutnya."
    ]
  },
  tpl_merokok_18: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 18: Menyimpan Korek Api Gas & Membakar Kertas/Plastik di Dalam Kamar Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 18] Siswa kedapatan menyimpan korek api gas (pemantik) di sakunya dan memainkannya dengan membakar kertas/ujung tali di dalam kamar asrama, yang merupakan indikasi kepemilikan atribut merokok sekaligus ancaman serius bahaya kebakaran gedung asrama.",
    solusi: "Menerapkan Zero-Lighter & Fire Hazard Policy, Sidak Benda Pemicu Api, dan Konseling Keselamatan Gedung Komunal. Mekanisme yang dilakukan: (1) Penyitaan Korek Api & Pemeriksaan Kamar: Menyita korek api gas saat itu juga dan memeriksa seluruh laci/lemari siswa untuk memastikan tidak ada rokok atau korek api cadangan; (2) Simulasi & Edukasi Bahaya Kebakaran Asrama: Menjelaskan betapa cepatnya api dari selembar kertas dapat menyambar kasur busa dan membahayakan ratusan nyawa teman satu gedung asrama; (3) Penegasan Larangan Benda Pemicu Api: Menegaskan aturan mutlak dilarang membawa korek api, lilin, obat nyamuk bakar, atau petasan ke dalam asrama; (4) Konsekuensi Edukatif Keselamatan: Menugaskan siswa mengecek posisi APAR (Alat Pemadam Api Ringan) bersama petugas keamanan dan membuat poster bahaya kebakaran; (5) Monitoring Ketat: Memeriksa kepemilikan barang siswa secara berkala.",
    mekanisme: [
      "1. Menyita korek api gas dan melakukan pemeriksaan menyeluruh terhadap potensi adanya rokok di lemari siswa.",
      "2. Memberikan edukasi mitigasi kebakaran gedung mengenai bahaya bermain api di dekat kasur busa dan pakaian.",
      "3. Menegaskan aturan Zero-Fire Hazard (larangan mutlak membawa korek api, lilin, atau obat nyamuk bakar di kamar).",
      "4. Memberikan tugas edukatif kampanye keselamatan kebakaran asrama kepada siswa bersangkutan.",
      "5. Melakukan razia benda tajam dan benda pemicu api secara rutin di seluruh kamar asrama."
    ]
  },
  tpl_merokok_19: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 19: Mengajak / Memaksa Teman Sekamar Patungan Uang Saku untuk Membeli Rokok",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 19] Siswa mengorganisir atau membujuk beberapa teman sekamarnya untuk mengumpulkan uang patungan (iuran Rp 2.000–Rp 5.000 per orang) guna membeli satu bungkus rokok secara sembunyi-sembunyi.",
    solusi: "Melaksanakan intervensi Social Group Work (Pemutusan Koalisi Negatif), Perlindungan Finansial Siswa, dan Restorative Counseling. Mekanisme yang dilakukan: (1) Pengungkapan & Pengembalian Uang Patungan: Menghentikan rencana/praktik patungan rokok, menyita rokok bila sudah terbeli, dan mewajibkan inisiator mengembalikan uang teman-teman yang dipungut; (2) Konseling Inisiator & Kelompok Kamar: Membina siswa pengajak secara khusus mengenai kesalahan menyeret teman dalam pelanggaran, serta melatih anggota kamar lainnya berani menolak iuran negatif (Assertive Refusal); (3) Edukasi Literasi Keuangan Positif: Mengarahkan siswa menyisihkan uang saku untuk tabungan pribadi atau kebutuhan bermanfaat; (4) Kontrak Perilaku & Pengawasan Uang Saku: Menitipkan pengelolaan uang saku siswa inisiator kepada wali asuh; (5) Evaluasi Dinamika Kamar: Memantau interaksi kamar agar bebas dari pungutan liar/patungan terlarang.",
    mekanisme: [
      "1. Mengidentifikasi praktik patungan pembelian rokok, menyita barang bukti, dan mengembalikan uang siswa yang dipungut.",
      "2. Melakukan konseling tegas kepada siswa inisiator agar menghentikan ajakan negatif di dalam kamar.",
      "3. Melatih seluruh anggota kamar menerapkan keterampilan menolak ajakan patungan barang terlarang (Refusal Skills).",
      "4. Menertibkan pengelolaan uang saku siswa melalui buku kendali tabungan wali asuh.",
      "5. Memantau dinamika kelompok kamar secara berkala agar tercipta budaya saling menjaga dalam kebaikan."
    ]
  },
  tpl_merokok_20: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 20: Residivisme / Mengulangi Pelanggaran Merokok Setelah Menandatangani Surat Perjanjian",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 20] Siswa kembali kedapatan merokok untuk kedua kalinya di lingkungan asrama meskipun sebelumnya telah diberikan bimbingan dan menandatangani Surat Perjanjian/Kontrak Perilaku Tahap I.",
    solusi: "Melaksanakan intervensi Multidisciplinary Case Conference (Wali Asuh, Peksos, Guru BK, Kepala Asrama, Petugas Medis & Orang Tua) serta Program Rehabilitasi Perilaku Intensif. Mekanisme yang dilakukan: (1) Sidang Kasus Terpadu (Case Conference): Mengadakan pertemuan resmi lintas profesi dengan menghadirkan orang tua/wali siswa untuk mengevaluasi faktor kambuhnya perilaku merokok (relapse); (2) Pemeriksaan & Konseling Adiksi Medis-Psikologis: Melibatkan tenaga kesehatan Puskesmas/Klinik Berhenti Merokok dan Psikolog untuk menangani ketergantungan nikotin siswa secara klinis; (3) Pemindahan Kamar & Pengawasan Melekat: Memindahkan siswa ke kamar yang paling dekat dengan ruang wali asuh bersama ketua kamar teladan; (4) Kontrak Perilaku Tahap Akhir & Pembinaan Khusus: Menyusun program pembinaan disiplin terstruktur selama 30 hari penuh dengan buku wajib lapor 3 kali sehari; (5) Evaluasi Mingguan Bersama Orang Tua: Melaporkan perkembangan kepatuhan siswa setiap akhir pekan.",
    mekanisme: [
      "1. Menyelenggarakan Case Conference bersama Kepala Asrama, Pekerja Sosial, Guru BK, dan Orang Tua/Wali siswa.",
      "2. Merujuk siswa ke layanan konseling adiksi/klinik berhenti merokok Puskesmas untuk penanganan gejala ketergantungan.",
      "3. Memindahkan penempatan kamar siswa ke kamar di dekat pos wali asuh dengan pengawasan melekat.",
      "4. Memberlakukan Kontrak Perilaku Tahap II disertai Kartu Wajib Lapor Harian dan tugas pembinaan karakter.",
      "5. Melakukan evaluasi mingguan secara intensif bersama keluarga hingga siswa benar-benar bebas dari perilaku merokok."
    ]
  },
  tpl_merokok_21: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 21: Merokok di Area Jemuran Pakaian / Tangga Darurat Saat Jam Istirahat Malam",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 21] Siswa memanfaatkan waktu jeda seusai belajar malam pukul 21.05 WIB untuk naik ke area jemuran pakaian lantai atas atau bawah tangga darurat guna menghisap rokok secara cepat sebelum apel tidur malam.",
    solusi: "Menerapkan Pengaturan Alur Transisi Belajar-ke-Tidur, Penutupan Akses Jemuran Malam, dan Patroli Tangga Darurat. Mekanisme yang dilakukan: (1) Penguncian Pintu Akses Jemuran Pukul 18.00 WIB: Memastikan pintu menuju balkon/lantai jemuran sudah dikunci sejak petang hari; (2) Pemasangan Lampu Sensor Gerak di Tangga Darurat: Memasang penerangan terang di seluruh sudut bawah tangga darurat agar tidak ada ruang gelap untuk bersembunyi; (3) Penindakan & Konseling Siswa: Mengamankan siswa yang merokok di tangga darurat, menyita sisa rokok, dan memberikan konseling bahaya abu rokok yang dapat membakar pakaian kering di jemuran; (4) Langsung Masuk Kamar Seusai Belajar Malam: Mengawal siswa langsung masuk ke kamar masing-masing tepat pukul 21.00 WIB untuk persiapan tidur; (5) Evaluasi Malam: Memastikan seluruh lorong dan tangga steril pukul 21.15 WIB.",
    mekanisme: [
      "1. Mengunci akses menuju area jemuran pakaian setelah pukul 18.00 WIB demi keamanan pakaian dan pencegahan merokok.",
      "2. Memastikan seluruh area bawah tangga dan koridor darurat memiliki pencahayaan lampu yang terang.",
      "3. Menindak dan membina siswa yang kedapatan merokok serta menyadarkan risiko kebakaran jemuran pakaian.",
      "4. Mengawal transisi siswa selesai belajar malam pukul 21.00 WIB langsung masuk ke dalam kamar tidur.",
      "5. Melaksanakan patroli penyisiran tangga dan lorong tepat pukul 21.15 WIB sebelum lampu kamar dipadamkan."
    ]
  },
  tpl_merokok_22: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Merokok 22: Menemukan Bungkus Rokok / Vape dan Tidak Melaporkannya kepada Wali Asuh",
    isTemplateRhk: true,
    kategoriTemplate: "merokok",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH MEROKOK 22] Siswa mengaku hanya menemukan atau dititipi bungkus rokok/vape di sekitar taman/kamar asrama, namun bukannya menyerahkan temuan tersebut kepada wali asuh, siswa justru menyimpannya di dalam saku/tasnya untuk dicoba.",
    solusi: "Menerapkan Edukasi SOP Barang Temuan Terlarang (Contraband Reporting Protocol), Konseling Kontrol Diri (Self-Control), dan Penguatan Integritas. Mekanisme yang dilakukan: (1) Pengamanan Barang & Klarifikasi Kronologi: Mengamankan bungkus rokok/vape tersebut dan menelusuri kebenaran lokasi penemuan maupun pemilik aslinya; (2) Penegasan SOP Barang Terlarang: Menjelaskan aturan bahwa siapa pun yang menyimpan rokok/vape di saku atau lemarinya tanpa segera melapor ke wali asuh tetap dianggap melakukan pelanggaran kepemilikan barang terlarang; (3) Konseling Pengendalian Godaan (Impulse Control): Melatih siswa mengambil keputusan yang tepat saat melihat barang terlarang (segera lapor dan serahkan ke pengasuh); (4) Kampanye Duta KTR Kamar: Melibatkan siswa dalam gerakan 'Lapor Cepat Asrama Bebas Rokok'; (5) Evaluasi Kejujuran: Memantau sikap jujur dan kepatuhan siswa.",
    mekanisme: [
      "1. Mengamankan barang bukti rokok/vape dan menginvestigasi asal-usul kepemilikan barang tersebut.",
      "2. Mensosialisasikan SOP wajib serah-terima segera kepada Wali Asuh apabila menemukan benda terlarang di area asrama.",
      "3. Melakukan konseling kontrol impuls (CBT) agar siswa tidak tergoda menyimpan atau mencoba barang terlarang.",
      "4. Menyusun komitmen tertulis kepatuhan Kawasan Tanpa Rokok (KTR) Sekolah Rakyat.",
      "5. Memberikan apresiasi kepada siswa yang proaktif melaporkan temuan pelanggaran KTR kepada pengasuh."
    ]
  },

  // --- TAMBAHAN 15 VARIASI BARU PERMASALAHAN ASRAMA LAINNYA (Kebersihan, Pakaian, Konflik, Homesick, UKS, Disiplin) ---
  tpl_asrama_1: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Asrama 1: Menumpuk Pakaian Kotor Basah di Bawah Ranjang hingga Kamar Berbau Apek",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH ASRAMA 1] Siswa menyembunyikan tumpukan pakaian kotor dan kaos olahraga yang basah keringat di dalam ember/kolong tempat tidur selama berhari-hari karena malas mencuci, sehingga menimbulkan bau apek menyengat dan jamur di kamar.",
    solusi: "Menerapkan intervensi Task-Centered ADL Training, Jadwal Cuci Harian Sore, dan Sanitasi Kamar (PHBS). Mekanisme yang dilakukan: (1) Inspeksi Kolong Ranjang: Memeriksa kerapian bawah tempat tidur saat inspeksi kamar; (2) Pendampingan Mencuci Langsung: Membimbing siswa mengeluarkan seluruh pakaian kotor, merendam dengan deterjen, menyikat bersih, dan menjemurnya di area jemuran; (3) Aturan 'Sehari Pakai Sehari Cuci': Membiasakan siswa mencuci pakaian dalam dan kaos harian setiap sore seusai mandi; (4) Penyediaan Keranjang Laundry Terbuka Berlabel: Melarang penyimpanan pakaian basah di kolong kasur; (5) Evaluasi Sanitasi Kamar: Memeriksa kesegaran udara kamar setiap hari.",
    mekanisme: [
      "1. Melakukan inspeksi kebersihan kolong ranjang dan sudut kamar asrama.",
      "2. Mendampingi siswa mencuci seluruh pakaian kotor yang menumpuk hingga bersih dan terjemur rapi.",
      "3. Menerapkan pembiasaan 'Cuci Pakaian Harian Setiap Sore' pada pukul 16.30 WIB.",
      "4. Menata penggunaan keranjang pakaian kotor yang berventilasi dan melarang menaruh baju basah di bawah kasur.",
      "5. Memantau kebersihan dan bebas bau apek di kamar melalui penilaian kerapian harian."
    ]
  },
  tpl_asrama_2: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Asrama 2: Pakaian Seragam Tertukar / Hilang di Jemuran Akibat Tidak Diberi Label Nama",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH ASRAMA 2] Siswa kebingungan menjelang apel pagi karena kemeja seragam sekolahnya hilang atau tertukar dengan ukuran milik siswa kamar lain di area jemuran komunal akibat belum diberi identitas nama.",
    solusi: "Menerapkan Permanent Name-Tagging System, Penataan Kapling Jemuran per Kamar, dan Disiplin Angkat Jemuran Sore. Mekanisme yang dilakukan: (1) Penelusuran & Pencocokan Ukuran: Membantu siswa menelusuri keranjang pakaian temuan dan mencocokkan ukuran seragam yang tertukar antar-kamar; (2) Pelabelan Nama Permanen: Membagikan spidol khusus tekstil tahan air untuk menuliskan nama dan nomor kamar di bagian dalam kerah seluruh seragam siswa; (3) Pembagian Jalur Tiang Jemuran: Memberi plang nomor kamar pada setiap baris jemuran agar pakaian tidak bercampur antar-kamar; (4) Lonceng Angkat Jemuran Pukul 16.15 WIB: Mewajibkan seluruh pakaian kering diangkat dan dilipat sore hari; (5) Audit Kartu Inventaris Lemari: Memeriksa kelengkapan jumlah seragam siswa setiap akhir pekan.",
    mekanisme: [
      "1. Menelusuri pakaian seragam yang tertukar melalui pengecekan keranjang temuan dan ukuran baju antar-kamar.",
      "2. Melaksanakan gerakan pelabelan nama permanen (Name Tagging) pada kerah seluruh pakaian peserta didik.",
      "3. Menetapkan zonasi jalur jemuran pakaian berdasarkan nomor kamar asrama.",
      "4. Membiasakan pengangkatan dan pelipatan jemuran tepat waktu setiap pukul 16.15 WIB.",
      "5. Melakukan audit kartu inventaris pakaian di pintu lemari siswa setiap hari Sabtu."
    ]
  },
  tpl_asrama_3: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Asrama 3: Pertengkaran Mulut & Ejekan Nama Orang Tua / Daerah Asal Antar-Siswa",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH ASRAMA 3] Terjadi pertengkaran sengit yang hampir berujung perkelahian fisik antara dua siswa di lorong asrama akibat kebiasaan saling mengejek nama orang tua dan logat bahasa daerah asal.",
    solusi: "Melaksanakan intervensi Restorative Justice Mediation, Social Group Work (Komunikasi Asertif Nir-Kekerasan), dan Pendidikan Multikultural. Mekanisme yang dilakukan: (1) Pemisahan & Pendinginan Emosi (Cooling Down): Memisahkan kedua siswa ke ruangan tenang untuk meredakan amarah; (2) Mediasi Restoratif Tatap Muka: Memfasilitasi kedua siswa menyampaikan perasaan masing-masing menggunakan 'I-Message' dan menyadari betapa menyakitkannya ejekan nama orang tua; (3) Permintaan Maaf & Ikrar Persaudaraan: Membimbing kedua siswa saling bersalaman, berpelukan maaf, dan berjanji menjaga kehormatan keluarga teman; (4) Deklarasi Anti-Verbal Bullying Kamar: Menetapkan larangan keras memanggil teman dengan julukan buruk atau nama orang tua di seluruh asrama; (5) Kolaborasi Tugas Bersama: Menugaskan kedua siswa bekerja sama dalam satu tim piket agar tumbuh keakraban.",
    mekanisme: [
      "1. Memisahkan siswa yang berselisih dan melakukan stabilisasi emosi (cooling down) di ruang bimbingan.",
      "2. Memfasilitasi mediasi restoratif untuk menghentikan budaya mengejek nama orang tua dan logat daerah.",
      "3. Memandu proses saling memaafkan secara tulus dan penandatanganan kesepakatan damai.",
      "4. Memberikan bimbingan Social Group Work kepada seluruh kamar tentang komunikasi santun dan kebhinekaan.",
      "5. Memasangkan kedua siswa dalam aktivitas kerja sama positif untuk mempererat persaudaraan."
    ]
  },
  tpl_asrama_4: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Asrama 4: Menangis Malam Hari & Mengalami Homesickness Berat pada Minggu Pertama di Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH ASRAMA 4] Siswa tampak menyendiri di sudut kamar dan menangis terisak setiap malam menjelang tidur karena sangat merindukan ibunya di rumah (homesickness akut), sehingga sulit tidur dan kehilangan keceriaan.",
    solusi: "Mengintegrasikan pendekatan Attachment-Informed Care (Bowlby), Psychological First Aid (PFA), dan Dukungan Kelompok Sebaya. Mekanisme yang dilakukan: (1) Pendampingan Empatik Malam Hari: Wali asuh menghampiri siswa dengan hangat, mendengarkan kerinduannya tanpa meremehkan perasaannya (validasi emosi OARS); (2) Penyaluran Ekspresi Melalui Surat/Jurnal Rindu: Mengajak siswa menulis surat kebanggaan untuk orang tua atau menggambar cita-cita yang ingin dipersembahkan bagi keluarga; (3) Penunjukan Sahabat Pendamping (Room Buddy): Meminta teman sekamar yang ceria dan empatik untuk selalu mengajak siswa makan, belajar, dan bermain bersama; (4) Jadwal Telepon Keluarga Akhir Pekan: Memfasilitasi panggilan suara/video terencana dengan orang tua pada hari Minggu; (5) Pelibatan Kegiatan Sore Menyenangkan: Melibatkan siswa dalam permainan kelompok sore agar teralihkan dari rasa sepi.",
    mekanisme: [
      "1. Memberikan pendampingan psikologis malam hari melalui komunikasi empatik OARS yang menenangkan.",
      "2. Memfasilitasi penulisan jurnal/surat untuk orang tua sebagai sarana katarsis emosi yang sehat.",
      "3. Mengaktifkan dukungan teman sekamar (Buddy System) agar siswa tidak pernah merasa sendirian.",
      "4. Menjadwalkan komunikasi telepon/video call terstruktur dengan keluarga pada akhir pekan.",
      "5. Melibatkan siswa dalam aktivitas olahraga dan permainan kelompok sore untuk mempercepat adaptasi sosial."
    ]
  },
  tpl_asrama_5: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Asrama 5: Penularan Gatal Kulit (Scabies/Jamur) Akibat Kebiasaan Pinjam-Meminjam Handuk & Baju",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH ASRAMA 5] Beberapa siswa dalam satu kamar mengalami keluhan gatal-gatal bintik merah di sela jari tangan dan badan pada malam hari (indikasi scabies/infeksi jamur kulit) akibat kebiasaan saling meminjam handuk basah, pakaian, dan tidur berimpitan di satu kasur.",
    solusi: "Melaksanakan intervensi Epidemiologi Komunal & PHBS (Kesehatan Masyarakat), Pengobatan Serentak UKS/Puskesmas, dan Sterilisasi Kasur/Linen. Mekanisme yang dilakukan: (1) Pemeriksaan & Pengobatan Serentak Satu Kamar: Mengantar seluruh penghuni kamar yang bergejala ke UKS/Puskesmas untuk mendapatkan salep permetrin/antijamur yang dioleskan serentak agar rantai penularan putus; (2) Perebusan/Perendaman Air Panas & Penjemuran Kasur: Merendam seluruh sprei, sarung bantal, dan handuk dengan air panas/disinfektan laundry serta menjemur kasur di bawah terik matahari langsung; (3) Aturan Mutlak '1 Siswa 1 Handuk & 1 Kasur': Melarang keras pinjam-meminjam handuk, baju dalam, maupun tidur berdua di satu kasur; (4) Pemasangan Gantungan Handuk Terpisah: Mengatur jarak gantungan jemuran handuk agar tidak saling bersentuhan; (5) Evaluasi Kesembuhan: Memantau kebersihan kulit siswa hingga sembuh tuntas.",
    mekanisme: [
      "1. Melakukan pemeriksaan medis dan pengobatan salep kulit secara serentak bagi seluruh penghuni kamar di UKS/Puskesmas.",
      "2. Melaksanakan pencucian sprei, sarung bantal, dan handuk dengan air hangat/disinfektan serta penjemuran kasur serentak.",
      "3. Menegakkan aturan PHBS larangan meminjamkan handuk, pakaian pribadi, dan larangan tidur berimpitan di satu kasur.",
      "4. Menata gantungan handuk bernomor urut di area terbuka yang terkena sinar matahari.",
      "5. Memantau kepatuhan pemakaian salep malam dan kebersihan mandi siswa hingga gatal kulit sembuh 100%."
    ]
  },
  tpl_asrama_6: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Asrama 6: Menggunakan Barang Pribadi / Sabun / Sepatu Teman Sekamar Tanpa Izin",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH ASRAMA 6] Siswa sering memakai sabun mandi, pasta gigi, sandal, atau sepatu milik teman sekamarnya tanpa meminta izin terlebih dahulu, sehingga memicu kemarahan pemilik barang dan suasana saling curiga di dalam kamar.",
    solusi: "Menerapkan Pembinaan Batasan Kepemilikan Pribadi (Personal Boundaries), Manajemen Logistik Alat Mandi, dan Restorative Circle Kamar. Mekanisme yang dilakukan: (1) Klarifikasi & Pengembalian Barang: Memfasilitasi penyelesaian keluhan di kamar dan memastikan barang dikembalikan serta siswa meminta maaf; (2) Pemeriksaan Ketersediaan Alat Mandi Siswa: Memeriksa apakah siswa memakai punya teman karena stok sabun/pasta giginya habis, lalu segera memenuhinya dari stok logistik asrama; (3) Pelabelan Keranjang Mandi & Rak Sepatu: Memberikan label nama jelas pada setiap keranjang alat mandi dan pasang sandal/sepatu siswa; (4) Edukasi Adab Meminta Izin: Menanamkan norma etika bahwa menyentuh barang milik orang lain wajib dengan izin eksplisit pemiliknya; (5) Evaluasi Kerukunan Kamar: Memantau ketertiban kepemilikan barang di kamar.",
    mekanisme: [
      "1. Memediasi keluhan antar-penghuni kamar dan membimbing siswa meminta maaf atas pemakaian barang tanpa izin.",
      "2. Memeriksa dan memenuhi ketersediaan stok perlengkapan mandi pribadi siswa dari logistik asrama.",
      "3. Menerapkan pelabelan identitas nama pada setiap keranjang mandi, botol sampo, sandal, dan sepatu siswa.",
      "4. Memberikan bimbingan nilai kejujuran dan penghormatan terhadap hak milik teman sekamar.",
      "5. Memantau ketertiban penyimpanan barang pribadi di loker masing-masing siswa."
    ]
  },
  tpl_asrama_7: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    label: "[TEMPLATE RHK 1] Asrama 7: Bermain / Bercanda Gaduh Saat Jam Belajar Mandiri Malam di Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 1 — VARIASI MASALAH ASRAMA 7] Saat sesi belajar mandiri malam pukul 19.30–21.00 WIB, beberapa siswa justru bermain lempar kertas, mengobrol keras, dan berpindah-pindah tempat duduk sehingga mengganggu konsentrasi teman lainnya yang sedang mengerjakan PR.",
    solusi: "Menerapkan Ecological Classroom/Dorm Management, Penataan Tempat Duduk (Seating Arrangement), dan Token Economy Belajar Malam. Mekanisme yang dilakukan: (1) Penataan Ulang Posisi Duduk: Memisahkan duduk siswa yang suka mengobrol dan menempatkannya di dekat meja pengawasan wali asuh; (2) Penetapan Kontrak 60 Menit Fokus Penuh: Membagi jam belajar malam menjadi 60 menit pertama fokus hening mengerjakan tugas individu dan 30 menit berikutnya diskusi/tanya jawab bersama wali asuh; (3) Pendampingan Scaffolding pada Siswa yang Bosan: Mengidentifikasi bahwa siswa gaduh karena tidak paham soal PR, lalu membimbingnya menyelesaikan soal pertama hingga paham; (4) Sistem Poin Bintang Ketenangan Belajar: Memberikan poin reward bagi kelompok belajar yang paling tenang dan produktif; (5) Evaluasi Hasil Belajar: Memeriksa buku tugas yang selesai dikerjakan sebelum pukul 21.00 WIB.",
    mekanisme: [
      "1. Mengatur ulang posisi tempat duduk belajar malam (seating arrangement) untuk meminimalkan distraksi mengobrol.",
      "2. Memberlakukan periode fokus hening (Quiet Study Time) selama 60 menit pertama jam belajar malam.",
      "3. Memberikan bantuan bimbingan belajar (scaffolding) kepada siswa yang kesulitan mengerjakan PR agar tidak berbuat gaduh.",
      "4. Menerapkan penguatan positif (Token Economy) bagi meja/kamar belajar yang tertib dan tuntas mengerjakan tugas.",
      "5. Memeriksa dan memparaf hasil pengerjaan tugas sekolah siswa setiap pukul 20.50 WIB."
    ]
  },
  tpl_asrama_8: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Asrama 8: Kamar Mandi Asrama Kotor, Lantai Licin Berlumut & Keran Air Dibiarkan Mengalir",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH ASRAMA 8] Kondisi kamar mandi komunal di salah satu lorong asrama tampak kotor, terdapat bungkus saset sampo tertinggal di pojok lantai, dinding keramik mulai licin, serta keran pengisian bak mandi sering lupa dimatikan hingga air meluber.",
    solusi: "Menerapkan Gerakan Sanitasi Kamar Mandi Komunal (PHBS), Pemasangan Keran Pelampung/Stiker Hemat Air, dan Rotasi Piket Kamar Mandi. Mekanisme yang dilakukan: (1) Kerja Bakti Sikat Kamar Mandi: Memimpin penghuni lorong menyikat lantai dan dinding kamar mandi menggunakan karbol pembersih hingga kesat, bersih, dan harum; (2) Penyediaan Tempat Sampah Saset di Pintu Kamar Mandi: Memasang keranjang sampah kecil di depan setiap bilik kamar mandi agar tidak ada bungkus sabun/sampo dibuang di lantai; (3) Penunjukan Petugas Kontrol Air & Listrik: Menugaskan piket harian memeriksa seluruh keran air dan lampu kamar mandi sebelum berangkat sekolah pukul 06.25 WIB; (4) Edukasi Konservasi Air Bersih: Menanamkan kesadaran hemat air dan pencegahan bahaya terpeleset di lantai licin; (5) Inspeksi Mingguan: Menilai kebersihan kamar mandi setiap hari Jumat.",
    mekanisme: [
      "1. Mengorganisir kerja bakti penyikatan lantai dan bak kamar mandi menggunakan disinfektan/karbol.",
      "2. Menyediakan tempat sampah khusus bungkus saset sabun/sampo di luar bilik kamar mandi.",
      "3. Menempelkan rambu pengingat 'Matikan Keran Air Setelah Digunakan' dan menugaskan piket kontrol pagi.",
      "4. Memberikan edukasi PHBS mengenai sanitasi kamar mandi dan pencegahan kecelakaan terpeleset.",
      "5. Melakukan penilaian kebersihan kamar mandi lorong secara rutin setiap pekan."
    ]
  },
  tpl_asrama_9: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Asrama 9: Membentuk Geng / Kelompok Eksklusif & Mengucilkan Teman Sekamar yang Berbeda Karakter",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH ASRAMA 9] Beberapa siswa di dalam kamar membentuk kelompok klik (clique/geng kecil) yang eksklusif dan sengaja mendiamkan atau tidak mengajak bicara satu teman sekamarnya yang dianggap pendiam dan lambat bergaul.",
    solusi: "Melaksanakan intervensi Social Group Work (Inklusi & Kohesivitas Kelompok Toseland & Rivas), Permainan Dinamika Kelompok, dan Restrukturisasi Peran Kamar. Mekanisme yang dilakukan: (1) Observasi Sosiometri Kamar: Memetakan pola interaksi dan mengidentifikasi siswa yang terisolasi di dalam kamar; (2) Konseling Empati kepada Kelompok Dominan: Membimbing siswa yang dominan untuk memahami dampak psikologis pengucilan (social exclusion) dan mengajak mereka menjadi pelopor persahabatan inklusif; (3) Kegiatan Team-Building Kamar: Mengadakan permainan kerja sama kelompok yang membutuhkan kontribusi seluruh anggota kamar tanpa terkecuali; (4) Pemberian Peran Positif bagi Siswa Pendiam: Memberikan kepercayaan tugas yang dikuasai siswa pendiam agar dihargai oleh teman sekamarnya; (5) Evaluasi Lingkaran Malam: Memastikan seluruh anggota kamar saling menyapa dan mendukung setiap hari.",
    mekanisme: [
      "1. Melakukan pemetaan relasi sosial (sosiometri kamar) untuk mendeteksi adanya pengucilan teman sebaya.",
      "2. Melaksanakan sesi Social Group Work guna membongkar sekat klik/geng eksklusif di dalam kamar.",
      "3. Menyelenggarakan aktivitas permainan kolaboratif (team building) yang melibatkan seluruh anggota kamar.",
      "4. Memberdayakan keunggulan siswa yang pendiam agar terbangun rasa percaya diri dan penerimaan kelompok.",
      "5. Memantau terciptanya iklim kamar yang inklusif, hangat, dan bebas pengucilan."
    ]
  },
  tpl_asrama_10: {
    targetRhk: "2",
    judul: OFFICIAL_RHK_TITLES["2"],
    label: "[TEMPLATE RHK 2] Asrama 10: Menyembunyikan Kondisi Sakit Demam / Batuk di Kamar karena Takut Dibawa ke UKS/Puskesmas",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 2 — VARIASI MASALAH ASRAMA 10] Siswa yang mengalami demam tinggi, batuk, dan menggigil memilih bersembunyi di balik selimut kamar dan menolak melapor ke wali asuh karena takut disuntik atau takut diberi obat pahit di ruang UKS/Puskesmas.",
    solusi: "Mengintegrasikan pendekatan Child-Friendly Medical Social Work (Biopsikososial Engel), Desensitisasi Ketakutan Medis, dan Deteksi Dini Kamar. Mekanisme yang dilakukan: (1) Deteksi Aktif Suhu Tubuh: Wali asuh memeriksa suhu dahi/tubuh siswa dengan thermo-gun secara lembut dan menenangkan bahwa pemeriksaan UKS tidak menyakitkan; (2) Pemindahan Nyaman ke Ruang UKS: Membawa siswa ke ruang istirahat UKS, memberikan selimut hangat, air/teh hangat, dan kompres demam; (3) Komunikasi Terapeutik Pereda Cemas Medis: Menjelaskan bahwa pengobatan dilakukan dengan obat tablet/sirup yang mudah diminum tanpa suntikan, didampingi penuh oleh wali asuh; (4) Edukasi Pentingnya Lapor Cepat Saat Sakit: Mengedukasi seluruh siswa agar segera melapor bila diri sendiri atau teman sekamarnya merasa demam; (5) Pemantauan & Informasi Keluarga: Memantau penurunan suhu tubuh hingga pulih dan memberi kabar menenangkan kepada orang tua.",
    mekanisme: [
      "1. Melakukan deteksi dini kesehatan di kamar dan memeriksa suhu tubuh siswa menggunakan termometer secara humanis.",
      "2. Meredakan ketakutan medis siswa (medical anxiety) melalui komunikasi terapeutik OARS yang lembut.",
      "3. Memberikan perawatan awal di ruang UKS (tirah baring, kompres hangat, hidrasi, dan pemberian obat oral).",
      "4. Mengedukasi ketua kamar dan anggota kamar untuk segera melapor jika ada teman yang bergejala demam/batuk.",
      "5. Memantau pemulihan tanda vital siswa secara berkala serta berkoordinasi dengan tenaga medis Puskesmas."
    ]
  },
  tpl_asrama_11: {
    targetRhk: "1",
    judul: OFFICIAL_RHK_TITLES["1"],
    label: "[TEMPLATE RHK 1] Asrama 11: Berangkat Sekolah Tanpa Mengenakan Atribut Lengkap (Topi, Dasi, Sabuk, Kaos Kaki, Papan Nama)",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 1 — VARIASI MASALAH ASRAMA 11] Saat inspeksi barisan apel pagi keberangkatan sekolah di halaman asrama pukul 06.25 WIB, ditemukan beberapa siswa tidak memakai dasi, topi upacara, ikat pinggang hitam, atau mengenakan kaos kaki pendek warna-warni yang tidak sesuai ketentuan seragam.",
    solusi: "Menerapkan metode Morning Uniform Inspection Protocol, Self-Management Checklist Malam Hari, dan Behavioral Modification. Mekanisme yang dilakukan: (1) Pemeriksaan Barisan Apel Pagi: Memeriksa kelengkapan atribut seragam dari ujung rambut/topi hingga sepatu hitam setiap pagi sebelum gerbang asrama dibuka menuju sekolah; (2) Pengambilan & Pemakaian Atribut Saat Itu Juga: Mengarahkan siswa yang atributnya tertinggal di kamar untuk segera mengambil dan mengenakannya dengan rapi; (3) Gerakan 'Gantung Seragam Lengkap Malam Hari': Mewajibkan seluruh siswa menyiapkan seragam beserta dasi, topi, sabuk, dan kaos kaki bersih di gantungan lemari setiap pukul 21.00 WIB; (4) Penyediaan Stok Atribut Cadangan Koperasi: Membantu mengganti atribut siswa yang rusak/hilang; (5) Penghargaan Kamar Ter-Rapi: Memberikan apresiasi mingguan bagi kamar dengan kerapian seragam 100%.",
    mekanisme: [
      "1. Melaksanakan inspeksi kerapian dan kelengkapan atribut seragam sekolah pada apel pagi pukul 06.25 WIB.",
      "2. Membimbing siswa melengkapi atribut yang tertinggal sebelum diizinkan melangkah menuju gedung sekolah.",
      "3. Menerapkan pembiasaan menyiapkan seragam dan seluruh atributnya di gantungan lemari sejak malam hari pukul 21.00 WIB.",
      "4. Memastikan setiap atribut (topi, dasi, sabuk) telah diberi label nama pemiliknya.",
      "5. Mengevaluasi kedisiplinan berpakaian seragam seluruh kamar setiap pekan."
    ]
  },
  tpl_asrama_12: {
    targetRhk: "4",
    judul: OFFICIAL_RHK_TITLES["4"],
    label: "[TEMPLATE RHK 4] Asrama 12: Ledakan Amarah (Tantrum/Agresif) & Membanting Pintu Kamar Saat Ditegur",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 4 — VARIASI MASALAH ASRAMA 12] Siswa mengalami disregulasi emosi mendadak berupa ledakan amarah (membanting pintu lemari/kamar, berteriak, dan menendang ember) ketika diingatkan oleh ketua kamar atau pengasuh untuk merapikan barangnya.",
    solusi: "Melaksanakan intervensi Anger Management (CBT Beck), Neurosains Regulasi Amigdala (Grounding & Deep Breathing), dan Trauma-Informed De-escalation. Mekanisme yang dilakukan: (1) De-eskalasi Tenang Tanpa Konfrontasi Balik: Wali asuh tetap tenang dengan intonasi suara rendah dan mengajak siswa ke ruang tenang (calming corner) agar respons fight-or-flight amigdala siswa mereda; (2) Latihan Grounding 5-4-3-2-1 & Napas Diafragma: Membimbing siswa menarik napas dalam dan minum air putih dingin hingga detak jantungnya stabil; (3) Konseling Restrukturisasi Kognitif (CBT): Mengajak siswa mengenali pemicu kemarahan (kelelahan atau merasa dipermalukan) serta mempelajari cara menyampaikan ketidaksetujuan secara sopan tanpa membanting barang; (4) Pemulihan Restoratif: Membimbing siswa memeriksa pintu/lemari yang dibanting dan meminta maaf kepada rekan kamar; (5) Kartu Pantau Regulasi Emosi: Memantau kemampuan kontrol emosi siswa.",
    mekanisme: [
      "1. Melakukan de-eskalasi emosi secara tenang dan membawa siswa ke ruang konseling yang aman (calming space).",
      "2. Memandu teknik pernapasan diafragma dan grounding sensorik untuk menurunkan ketegangan sistem saraf otonom.",
      "3. Melaksanakan konseling Anger Management (CBT) untuk melatih ekspresi emosi yang asertif tanpa agresi fisik.",
      "4. Memfasilitasi tindakan restoratif (meminta maaf kepada penghuni kamar dan merapikan kembali fasilitas).",
      "5. Memantau perkembangan regulasi emosi siswa melalui buku jurnal suasana hati (mood tracker)."
    ]
  },
  tpl_asrama_13: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Asrama 13: Menyembunyikan Gawai / HP di Kamar Melewati Batas Waktu Penitipan Malam",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH ASRAMA 13] Siswa tidak menyerahkan telepon genggam (HP/gawai) ke loker penitipan wali asuh pada batas waktu yang ditentukan, melainkan menyembunyikannya di bawah bantal untuk bermain media sosial/game saat lampu kamar sudah dimatikan.",
    solusi: "Menerapkan Digital Detox & Custody System, Behavioral Contracting, dan Edukasi Kesehatan Tidur & Fokus Belajar. Mekanisme yang dilakukan: (1) Pemeriksaan & Penertiban Loker Gawai: Mencocokkan daftar inventaris kepemilikan HP siswa dengan jumlah HP yang terkumpul di kotak penyimpanan wali asuh pukul 21.00 WIB; (2) Penjemputan Gawai di Kamar: Mengambil gawai yang belum diserahkan secara tertib dan mencatatnya pada buku pelanggaran disiplin digital; (3) Konseling Dampak Blue-Light & Adiksi Layar: Menjelaskan bahwa radiasi cahaya biru layar HP di tempat gelap merusak kualitas tidur, menurunkan memori belajar, dan memicu keterlambatan bangun subuh; (4) Konsekuensi Penangguhan Jam Pinjam Gawai: Menangguhkan hak peminjaman gawai akhir pekan siswa selama 1 minggu sebagai konsekuensi edukatif; (5) Evaluasi Kepatuhan Digital: Memastikan 100% gawai tersimpan di loker wali asuh tepat waktu.",
    mekanisme: [
      "1. Melakukan audit daftar penitipan gawai di loker penyimpanan wali asuh setiap pukul 21.00 WIB.",
      "2. Menertibkan dan mengamankan perangkat gawai yang disembunyikan siswa di dalam kamar tidur.",
      "3. Memberikan psikoedukasi mengenai dampak buruk paparan layar malam hari (blue light) terhadap otak dan tidur.",
      "4. Memberlakukan konsekuensi penangguhan jadwal penggunaan gawai sesuai kontrak tata tertib asrama.",
      "5. Memantau ketertiban digital detox malam hari di seluruh kamar asrama."
    ]
  },
  tpl_asrama_14: {
    targetRhk: "3",
    judul: OFFICIAL_RHK_TITLES["3"],
    label: "[TEMPLATE RHK 3] Asrama 14: Berbicara Kasar / Mengumpat (Kata Kotor) Saat Bermain atau Bercanda di Asrama",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 3 — VARIASI MASALAH ASRAMA 14] Siswa sering melontarkan kata-kata kasar, umpatan daerah, atau panggilan tidak sopan secara refleks saat sedang bermain olahraga sore maupun saat mengobrol santai di teras kamar asrama.",
    solusi: "Menerapkan metode Positive Language Shaping, Social Group Work (Budaya Tutur Kata Santun), dan Self-Monitoring Verbal. Mekanisme yang dilakukan: (1) Koreksi Langsung & Substitusi Kalimat Positif: Setiap kali terdengar umpatan, wali asuh langsung meminta siswa berhenti dan mengganti ucapannya dengan kalimat positif/istighfar; (2) Konseling Kesadaran Bahasa & Karakter: Membimbing siswa memahami bahwa kebiasaan mengumpat menurunkan martabat diri dan mudah memicu pertengkaran; (3) Gerakan 'Kamar Santun Tanpa Umpatan': Menunjuk Duta Bahasa Santun di setiap kamar untuk saling mengingatkan dengan isyarat tangan jika ada teman yang hampir berkata kasar; (4) Tantangan 7 Hari Tutur Kata Mulia: Memberikan penghargaan bagi siswa yang berhasil menghilangkan kebiasaan mengumpat; (5) Evaluasi Etika Komunikasi: Memantau kesantunan bahasa siswa dalam interaksi harian.",
    mekanisme: [
      "1. Melakukan intervensi koreksi langsung (direct prompting) untuk mengganti kata umpatan dengan kalimat baik/istighfar.",
      "2. Mengadakan bimbingan etika komunikasi dan pembentukan karakter santun melalui Social Group Work.",
      "3. Mengampanyekan gerakan 'Asrama Ramah & Bebas Kata Kasar' yang dipantau oleh ketua kamar.",
      "4. Melatih teknik kontrol diri verbal saat siswa mengalami kekecewaan dalam permainan/olahraga.",
      "5. Memberikan apresiasi atas perubahan kebiasaan bertutur kata siswa yang semakin sopan dan beradab."
    ]
  },
  tpl_asrama_15: {
    targetRhk: "5",
    judul: OFFICIAL_RHK_TITLES["5"],
    label: "[TEMPLATE RHK 5] Asrama 15: Siswa Berkebutuhan Khusus / Lambat Belajar Kesulitan Mengikuti Transisi Jadwal Asrama yang Cepat",
    isTemplateRhk: true,
    kategoriTemplate: "asrama_lainnya",
    permasalahan: "[TEMPLATE RHK 5 — VARIASI MASALAH ASRAMA 15] Siswa dengan hambatan perkembangan/lambat belajar (slow learner/neurodivergen ringan) tampak kebingungan, tertinggal dari barisan kamar, dan cemas ketika terjadi pergantian jadwal kegiatan asrama yang cepat (dari mandi ke makan, lalu apel keberangkatan).",
    solusi: "Mengintegrasikan pendekatan Individualized Visual Schedule, Inclusive Peer Buddy Support, dan Strengths-Based Social Work (Saleebey). Mekanisme yang dilakukan: (1) Pembuatan Jadwal Bergambar Visual (Visual Routine Card): Menempelkan kartu urutan kegiatan pagi dan sore bergambar jelas di pintu lemari siswa agar mudah dipahami secara konkret; (2) Peringatan Transisi Lebih Awal (5-Minute Advance Warning): Wali asuh memberi tahu siswa secara personal 5 menit sebelum bel pergantian kegiatan berbunyi agar siswa tidak kaget; (3) Pendampingan Sahabat Inklusi (Peer Buddy): Menunjuk satu teman sekamar yang sabar dan empatik untuk menemani transisi kegiatan siswa tersebut; (4) Instruksi Sederhana & Penguatan Positif: Memberikan arahan pendek satu per satu disertai pujian tulus saat siswa berhasil tepat waktu; (5) Koordinasi Guru Pembimbing Khusus: Menyelaraskan metode pendampingan antara asrama dan sekolah.",
    mekanisme: [
      "1. Menyediakan panduan jadwal harian visual bergambar (Visual Schedule) di lemari pribadi siswa.",
      "2. Memberikan pemberitahuan persiapan 5 menit lebih awal sebelum pergantian kegiatan asrama.",
      "3. Menunjuk teman pendamping sebaya yang inklusif dan sabar (Inclusive Peer Buddy) di dalam kamar.",
      "4. Memberikan bimbingan bertahap dengan kalimat sederhana serta apresiasi positif atas setiap kemandirian siswa.",
      "5. Berkoordinasi secara berkala dengan Guru Pembimbing Khusus/BK terkait perkembangan adaptasi siswa."
    ]
  },

  // --- TEMPLATE RHK 6: SURAT TUGAS KEPALA SEKOLAH — PENERBANGAN DRONE & PENGAWASAN SENTRA BUDI PERKASA ---
  tpl_rhk6_drone_sentra_lengkap: {
    targetRhk: "6",
    judul: OFFICIAL_RHK_TITLES["6"],
    label: "[TEMPLATE RHK 6] Surat Tugas Kepala Sekolah: Penerbangan Drone, Penyiapan Pesawat & Pengawasan Sentra Budi Perkasa (Shoot Orbit & Tahapan Cinematik)",
    isTemplateRhk: true,
    kategoriTemplate: "surat_tugas_drone",
    permasalahan: "[TEMPLATE RHK 6 — SURAT TUGAS KEPALA SEKOLAH] Pelaksanaan penugasan resmi Kepala Sekolah berdasarkan Surat Tugas kedinasan untuk melakukan penerbangan drone, pengawasan penyiapan pesawat drone (pre-flight inspection & keselamatan ruang udara), serta pengawasan visual lingkungan Sentra Budi Perkasa yang dimulai dari manuver Shoot Orbit hingga rangkaian tahapan cinematik secara aman, stabil, dan terdokumentasi.",
    solusi: "Melaksanakan mandat Surat Tugas Kepala Sekolah melalui protokol keselamatan penerbangan sipil tanpa awak (CASR Part 107 / PM Perhubungan No. 37 Tahun 2020) dan tata kelola dokumentasi udara Sentra Budi Perkasa. Tahapan lengkap meliputi: (1) Pengawasan Penyiapan Pesawat Drone (Pre-Flight): Inspeksi fisik rangka & baling-baling (propeller), cek daya dan suhu baterai LiPo, kalibrasi kompas & IMU, verifikasi GPS lock/Home Point, pengamanan SD card/gimbal, serta pemetaan zona aman lepas landas; (2) Tahap Cinematik 1 — Takeoff & Establishing Reveal: Lepas landas vertikal mulus ke ketinggian 25–40 m sambil tilt-down halus membuka panorama kawasan Sentra Budi Perkasa; (3) Tahap Cinematik 2 — Shoot Orbit (Point of Interest 360°): Mengunci gedung utama/area inti Sentra Budi Perkasa pada titik tengah frame dan menerbangkan drone melingkar konstan 180°–360° untuk pengawasan keliling lingkungan; (4) Tahap Cinematik 3 — Dolly Out / Pull-Away (Dronie Cinematik): Bergerak mundur diagonal ke atas memperlihatkan skala luas kawasan dan akses lingkungan Sentra Budi Perkasa; (5) Tahap Cinematik 4 — Low-Altitude Tracking & Parallax Fly-By: Melintas sejajar koridor fasilitas Sentra Budi Perkasa pada ketinggian 10–15 m; (6) Tahap Cinematik 5 — High-Angle Top-Down (Bird's-Eye 90°): Mengarahkan gimbal 90° tegak lurus ke bawah di ketinggian 50–80 m untuk pemetaan tata ruang & titik keamanan kawasan; serta (7) Tahap Cinematik 6 — Closing, Return-to-Home (RTH) & Pelaporan: Pendaratan aman, audit pasca-terbang, pencadangan footage sinematik, dan penyerahan laporan pengawasan kepada Kepala Sekolah.",
    mekanisme: [
      "1. Verifikasi Naskah Surat Tugas Kepala Sekolah & Pengawasan Penyiapan Pesawat Drone (Pre-Flight): Pemeriksaan propeller, baterai LiPo, gimbal, kartu memori, kalibrasi kompas/IMU, GPS lock, dan steril area take-off pad.",
      "2. Tahap Cinematik 1 — Takeoff & Establishing Reveal (Ascending Shot): Lepas landas vertikal perlahan hingga ketinggian 25–40 meter disertai tilt-down lembut untuk menampilkan gerbang dan keseluruhan kawasan Sentra Budi Perkasa.",
      "3. Tahap Cinematik 2 — Shoot Orbit (Point of Interest / Circle Shot 360°): Mengunci bangunan/objek utama Sentra Budi Perkasa sebagai Point of Interest, lalu memutar drone melingkar 180°–360° pada kecepatan serta radius konstan.",
      "4. Tahap Cinematik 3 — Pull-Away / Dronie Cinematik (Reveal Skala Kawasan): Menggerakkan pesawat drone mundur dan menanjak secara diagonal untuk memvisualisasikan batas area serta tata letak lingkungan Sentra Budi Perkasa.",
      "5. Tahap Cinematik 4 — Tracking Shot & Parallax Fly-By: Menyusuri koridor halaman, asrama, dan sarana lingkungan Sentra Budi Perkasa pada ketinggian aman 10–15 meter guna menghasilkan efek kedalaman visual (parallax).",
      "6. Tahap Cinematik 5 — High-Angle Top-Down (Bird's-Eye View 90°): Memosisikan kamera gimbal 90° menghadap tegak lurus ke bawah di ketinggian 50–80 meter untuk pengawasan atap gedung, akses jalan, dan keamanan perimeter.",
      "7. Tahap Cinematik 6 — Closing Shot, Return-to-Home (RTH) & Post-Flight Audit: Pendaratan presisi di landing pad, pemeriksaan suhu baterai/motor pasca-terbang, pengamanan file video sinematik, dan pelaporan resmi kepada Kepala Sekolah."
    ]
  },
  tpl_rhk6_drone_preflight: {
    targetRhk: "6",
    judul: OFFICIAL_RHK_TITLES["6"],
    label: "[TEMPLATE RHK 6] Pengawasan Penyiapan Pesawat Drone (Pre-Flight Safety, Kalibrasi & Izin Terbang) Surat Tugas Kepala Sekolah",
    isTemplateRhk: true,
    kategoriTemplate: "surat_tugas_drone",
    permasalahan: "[TEMPLATE RHK 6 — PENYIAPAN PESAWAT DRONE] Adanya penugasan melalui Surat Tugas Kepala Sekolah untuk melaksanakan pengawasan ketat terhadap penyiapan pesawat drone sebelum penerbangan di kawasan Sentra Budi Perkasa guna mencegah malfungsi teknis, kehilangan sinyal GPS, atau risiko keselamatan di area publik.",
    solusi: "Melaksanakan SOP Pengawasan Penyiapan Pesawat Drone (Pre-Flight Safety Protocol) secara berlapis sebelum eksekusi penerbangan dan shoot orbit di lingkungan Sentra Budi Perkasa. Langkah pengawasan meliputi pemeriksaan integritas airframe dan kunci baling-baling (propeller lock), pengukuran tegangan dan persentase baterai LiPo (100% penuh dan tidak menggelembung), pelepasan pelindung gimbal dan pembersihan lensa ND filter, kalibrasi kompas dan IMU jauh dari gangguan medan magnet besi, verifikasi jumlah satelit GPS lock (minimal 12 satelit) serta pengaturan ketinggian Return-to-Home (RTH), pengecekan kecepatan angin dan zona larangan terbang (No-Fly Zone), hingga briefing keselamatan pengamat lapangan (visual observer).",
    mekanisme: [
      "1. Memverifikasi Surat Tugas resmi Kepala Sekolah, jadwal penerbangan, serta briefing tim pilot dan visual observer.",
      "2. Mengawasi pemeriksaan fisik rangka pesawat drone, baut motor, serta kekencangan pengunci baling-baling (propeller).",
      "3. Memeriksa kesiapan baterai LiPo (daya 100%, suhu normal, bebas kembung), remote controller, dan kapasitas SD card berkecepatan tinggi.",
      "4. Mengawal kalibrasi kompas/IMU, verifikasi GPS lock (≥12 satelit), pengaturan batas ketinggian aman (geofencing), dan titik Home Point.",
      "5. Mensterilkan area landing pad dari kerumunan sebelum memberi izin lepas landas untuk memulai rangkaian shoot orbit di Sentra Budi Perkasa."
    ]
  },
  tpl_rhk6_drone_orbit_sentra: {
    targetRhk: "6",
    judul: OFFICIAL_RHK_TITLES["6"],
    label: "[TEMPLATE RHK 6] Shoot Orbit (POI 360°) & Pengawasan Lingkungan Sentra Budi Perkasa dari Udara",
    isTemplateRhk: true,
    kategoriTemplate: "surat_tugas_drone",
    permasalahan: "[TEMPLATE RHK 6 — SHOOT ORBIT SENTRA BUDI PERKASA] Penugasan Surat Tugas Kepala Sekolah untuk melakukan pengawasan menyeluruh terhadap kondisi tata ruang, kebersihan, keamanan perimeter, dan fasilitas layanan di lingkungan Sentra Budi Perkasa melalui manuver penerbangan drone Shoot Orbit dari berbagai sudut pandang udara.",
    solusi: "Menerapkan teknik penerbangan Shoot Orbit (Point of Interest 360°) yang dipadukan dengan pemantauan visual kawasan Sentra Budi Perkasa. Pelaksanaan dimulai dengan mengunci titik pusat objek gedung utama/lingkungan Sentra Budi Perkasa pada layar monitor kendali, mengatur radius putaran aman dari pepohonan dan tiang listrik, menjaga kecepatan gerak melingkar yang stabil (3–5 m/s) dengan komposisi frame konsisten, serta melakukan penyisiran pengawasan pada area gerbang masuk, asrama, taman, dan fasilitas pendukung agar laporan pengawasan kepada Kepala Sekolah tersaji akurat dan komprehensif.",
    mekanisme: [
      "1. Menyelesaikan pengawasan pra-terbang pesawat drone dan menetapkan titik Point of Interest (POI) di pusat kawasan Sentra Budi Perkasa.",
      "2. Menerbangkan drone pada ketinggian aman di atas garis puncak bangunan serta pepohonan sekitar area pengawasan.",
      "3. Mengeksekusi Shoot Orbit melingkar 180° hingga 360° dengan gerakan yaw dan roll terkoordinasi halus agar objek Sentra Budi Perkasa tetap presisi di tengah layar.",
      "4. Melakukan pemantauan visual kondisi perimeter pagar, akses jalan, sarana prasarana, serta aktivitas lingkungan Sentra Budi Perkasa secara real-time.",
      "5. Mendaratkan pesawat drone melalui prosedur RTH aman dan merangkum hasil temuan pengawasan lingkungan untuk Kepala Sekolah."
    ]
  },
  tpl_rhk6_drone_cinematic_stages: {
    targetRhk: "6",
    judul: OFFICIAL_RHK_TITLES["6"],
    label: "[TEMPLATE RHK 6] Tahapan Cinematik Lengkap Penerbangan Drone (Orbit, Dronie, Tracking & Bird's-Eye) Sentra Budi Perkasa",
    isTemplateRhk: true,
    kategoriTemplate: "surat_tugas_drone",
    permasalahan: "[TEMPLATE RHK 6 — TAHAPAN CINEMATIK DRONE] Kebutuhan penyusunan dan eksekusi naskah Surat Tugas Kepala Sekolah untuk produksi dokumentasi udara berstandar sinematik di lingkungan Sentra Budi Perkasa agar rekaman video memiliki alur bercerita yang runtut, bebas gerakan patah-patah, dan memvisualisasikan keseluruhan kawasan secara estetis.",
    solusi: "Merancang dan menjalankan 6 Tahapan Cinematik Penerbangan Drone secara berurutan di lingkungan Sentra Budi Perkasa dengan setelan kamera manual (frame rate 24/30/60 fps, shutter speed 2x frame rate, profil warna netral, dan mode terbang CineSmooth). Rangkaian dimulai dari Tahap 1: Penyiapan & Pre-Flight Drone; Tahap 2: Establishing Ascending Reveal; Tahap 3: Shoot Orbit (POI 360°) sebagai inti pengenalan objek utama; Tahap 4: Pull-Away / Dronie untuk menampakkan luas bentang kawasan; Tahap 5: Low-Altitude Tracking & Parallax Fly-By sepanjang koridor fasilitas; serta Tahap 6: High-Angle Top-Down (Bird's-Eye 90°) dan Closing RTH Landing sebelum evaluasi footage bersama Kepala Sekolah.",
    mekanisme: [
      "1. Pra-Produksi & Pre-Flight: Pengaturan mode CineSmooth, kalibrasi gimbal/ND filter, cek baterai, serta verifikasi Surat Tugas Kepala Sekolah.",
      "2. Tahap Cinematik 1 (Establishing Reveal): Take-off vertikal naik perlahan + tilt-down membuka lanskap gerbang dan lingkungan Sentra Budi Perkasa.",
      "3. Tahap Cinematik 2 (Shoot Orbit / POI 360°): Gerakan melingkar halus mengelilingi gedung sentral Sentra Budi Perkasa menjaga fokus titik tengah konstan.",
      "4. Tahap Cinematik 3 (Dronie / Pull-Away): Manuver mundur dan menanjak secara diagonal memperlihatkan kesatuan kompleks Sentra Budi Perkasa.",
      "5. Tahap Cinematik 4 (Tracking & Parallax): Pergerakan menyamping rendah sejajar taman/bangunan menciptakan efek dimensi kedalaman visual.",
      "6. Tahap Cinematik 5 (Bird's-Eye 90° & Closing RTH): Pengambilan sudut tegak lurus dari atas kawasan, dilanjutkan pendaratan aman dan serah terima hasil rekaman ke Kepala Sekolah."
    ]
  }
};

const RAW_RHK_DATA: Record<string, RhkCategory> = {
  "1": {
    judul: OFFICIAL_RHK_TITLES["1"],
    scenarios: [
      { label: "Opsi 1: Kesulitan fokus & distraktibilitas tinggi", p: "Siswa menunjukkan gejala kurang konsentrasi, mudah terdistraksi, dan kesulitan memusatkan perhatian saat jam belajar mandiri (indikasi inatensi).", s: "Menerapkan pendekatan modifikasi perilaku (Behavioral) dengan teknik token economy, serta menata lingkungan belajar minim distraksi (Ecological Perspective)." },
      { label: "Opsi 2: Lambat memahami materi (Slow Learner)", p: "Siswa mengalami kelambatan kognitif dalam memahami instruksi atau materi pelajaran yang berdampak pada penurunan rasa percaya diri akademik.", s: "Melakukan casework individu dengan teknik scaffolding, memberikan intervensi remedial teaching, dan pendekatan person-in-environment bersama pihak sekolah." },
      { label: "Opsi 3: Pasif berpendapat & kecemasan sosial", p: "Siswa cenderung pasif, memiliki kecemasan sosial ringan, dan menghindari partisipasi aktif dalam diskusi kelompok belajar asrama.", s: "Menggunakan Social Group Work (terapi kelompok) berfokus pada dinamika kelompok untuk meningkatkan self-efficacy (Teori Bandura) dan keberanian asertif." },
      { label: "Opsi 4: Perilaku menunda tugas (Prokrastinasi)", p: "Siswa memiliki pola habituasi prokrastinasi akademik yang mengindikasikan adanya manajemen waktu yang buruk dan penghindaran tugas.", s: "Mengaplikasikan Cognitive Behavioral Therapy (CBT) dasar untuk merestrukturisasi pola pikir 'penundaan', serta menyusun behavioral contract untuk manajemen waktu." },
      { label: "Opsi 5: Kelelahan mental belajar (Burnout)", p: "Siswa menunjukkan gejala kelelahan mental (burnout), apatis terhadap tugas, dan hilangnya motivasi intrinsik akibat tekanan belajar.", s: "Memberikan intervensi konseling humanistik (Client-Centered) untuk ventilasi emosi, dipadukan dengan psikoedukasi teknik relaksasi dan mindfulness." },
      { label: "Opsi 6: Hambatan membaca & mengeja (Literasi Rendah)", p: "Siswa mengalami hambatan literasi dasar, sering menukar huruf atau lambat mengeja teks bacaan saat pendampingan belajar malam.", s: "Menggunakan metode pengajaran multisensori (VAKT: Visual, Auditory, Kinesthetic, Tactile) serta mendesain media belajar gambar/kartu kata interaktif." },
      { label: "Opsi 7: Apatisme & rendahnya motivasi cita-cita", p: "Siswa enggan belajar dan mengekspresikan ketidakpedulian terhadap pencapaian akademik karena kurangnya dukungan figur keluarga di masa lalu.", s: "Menerapkan teknik Motivational Interviewing (MI) untuk menggali motivasi internal serta mengenalkan program psychoeducation pemetaan cita-cita masa depan." },
      { label: "Opsi 8: Kecemasan materi hitungan (Diskalkulia)", p: "Siswa mengalami hambatan signifikan dalam memahami operasi hitung dasar dan konsep angka yang memicu kecemasan matematis.", s: "Menggunakan alat peraga konkret (pendekatan CPA: Konkret-Gambar-Abstrak) serta pendekatan belajar matematika berbasis permainan interaktif yang menyenangkan." },
      { label: "Opsi 9: Kebiasaan menyontek akibat kurang percaya diri", p: "Siswa menunjukkan perilaku tidak jujur dengan menyontek pekerjaan teman akibat rasa takut gagal dan rendahnya self-esteem akademik.", s: "Melakukan konseling pembentukan integritas diri dan memberikan afirmasi positif atas setiap usaha proses belajar tanpa berfokus hanya pada nilai akhir." },
      { label: "Opsi 10: Ketidakmampuan mengelola buku & jadwal", p: "Siswa sering lupa membawa buku pelajaran, kehilangan alat tulis, dan tidak rapi dalam mencatat pelajaran sekolah.", s: "Menerapkan metode manajemen diri (Self-Management) dengan menyusun jadwal pelajaran visual dan ceklis perlengkapan sekolah harian sebelum tidur." },
      { label: "Opsi 11: Hambatan memahami instruksi tertulis kompleks", p: "Siswa merasa kewalahan saat membaca perintah soal atau tugas yang panjang dan langsung mengalami keputusasaan.", s: "Melakukan teknik penyederhanaan instruksi (Chunking Method) serta membimbing siswa menandai kata kunci penting dalam setiap soal." },
      { label: "Opsi 12: Kecenderungan menyerah pada soal tingkat tinggi (HOTS)", p: "Siswa langsung menolak mencoba mengerjakan soal latihan bernalar tinggi dan menyatakan diri tidak mampu sebelum berusaha.", s: "Menerapkan Growth Mindset Training serta memberikan bimbingan pertanyaan pemantik (Socratic Questioning) secara berjenjang." },
      { label: "Opsi 13: Kesulitan mengekspresikan gagasan tulisan (Disgrafia)", p: "Siswa memiliki ide lisan yang baik namun sangat kesulitan menuangkannya dalam bentuk tulisan tangan yang rapi dan terstruktur.", s: "Memberikan latihan motorik halus (handwriting practice) serta mengizinkan metode dikte lisan awal untuk membangun kepercayaan diri mengekspresikan ide." },
      { label: "Opsi 14: Ketidakseimbangan fokus antar mata pelajaran", p: "Siswa hanya mau mempelajari satu mata pelajaran favorit dan secara total mengabaikan tugas mata pelajaran lainnya.", s: "Mengimplementasikan teknik Premack Principle (menggunakan aktivitas favorit sebagai penguat setelah menyelesaikan tugas yang kurang disukai)." },
      { label: "Opsi 15: Mengobrol & mengganggu kawan saat belajar", p: "Siswa sulit tenang di meja belajar, sering berpindah tempat, dan mengajak kawan mengobrol saat sesi belajar mandiri malam.", s: "Menata penempatan duduk strategis (seating arrangement), menetapkan aturan periode tenang (quiet time), dan menerapkan poin reward kelompok." },
      { label: "Opsi 16: Enggan bertanya saat mengalami kebingungan", p: "Siswa memilih diam atau membiarkan tugas tidak selesai daripada bertanya kepada pengasuh atau kawan karena malu dianggap tidak mampu.", s: "Menciptakan iklim belajar ramah salah (Psychological Safety), serta membuka kotak pertanyaan tertulis anonim atau sesi tanya jawab privat." },
      { label: "Opsi 17: Hambatan daya ingat konsep materi (Memory Retention)", p: "Siswa cepat melupakan materi pelajaran yang baru dipelajari kemarin sore sehingga merasa usahanya sia-sia.", s: "Mengajarkan teknik pemetaan pikiran (Mind Mapping) serta metode pengulangan berkala (Spaced Repetition) dalam jadwal belajar asrama." },
      { label: "Opsi 18: Kesulitan memprioritaskan tugas bertumpuk", p: "Siswa mengalami kebingungan dan kepanikan ketika menghadapi beberapa tenggat waktu tugas sekolah yang bersamaan.", s: "Melatih pengorganisasian tugas menggunakan Matriks Eisenhower (Penting-Mendesak) serta menyusun daftar prioritas kerja harian." },
      { label: "Opsi 19: Penurunan keaktifan akibat kelelahan sore", p: "Siswa sering mengantuk dan kehilangan fokus belajar malam akibat belum terbiasa mengatur jeda istirahat usai aktivitas ekstrakurikuler sore.", s: "Mengatur ulang jadwal manajemen energi siswa (power nap singkat sore hari) dan penyesuaian durasi fokus belajar bertahap." },
      { label: "Opsi 20: Ketergantungan berlebih pada bantuan kawan", p: "Siswa tidak mau mencoba mengerjakan soal sendiri dan selalu meminta kawan membantunya menyalin jawaban.", s: "Memberikan tugas berjenjang dari tingkat paling mudah untuk membangun efikasi diri (Self-Efficacy), serta membatasi bantuan kawan hanya sebagai pembimbing." },
      { label: "Opsi 21: Kedisiplinan & Ketertiban Barisan Upacara Bendera Hari Senin", p: "Siswa asrama menunjukkan kecenderungan kurang fokus, mengobrol di barisan peleton, dan belum terbiasa menjaga sikap sempurna selama prosesi upacara bendera hari Senin berlangsung.", s: "Melakukan pengawalan langsung peleton barisan, melatih konsentrasi sikap tegap PBB, serta menanamkan kesadaran disiplin institusi dan penghormatan Sang Merah Putih." },
      { label: "Opsi 22: Pelatihan & Kesiapan Mental Petugas Upacara Bendera (Paskibra/Pemimpin/Protokol)", p: "Petugas upacara siswa mengalami kecemasan performa (performance anxiety), grogi saat melangkah, dan kesulitan sinkronisasi tempo pengibaran bendera merah putih.", s: "Melaksanakan gladi kotor dan gladi bersih terarah, melatih teknik visualisasi positif serta regulasi emosi, dan mendampingi kekompakan tim petugas upacara." },
      { label: "Opsi 23: Sikap Khidmat Upacara Peringatan Hari Besar Nasional (PHBN)", p: "Siswa kurang menghayati momentum upacara peringatan hari besar nasional (HUT RI/Hari Pahlawan/Sumpah Pemuda/Hardiknas) dan pasif saat mengheningkan cipta.", s: "Memberikan bimbingan refleksi historis nilai perjuangan pahlawan, memandu sikap khidmat penghormatan lambang negara, dan menumbuhkan rasa bangga sebagai tunas bangsa." },
      { label: "Opsi 24: Kerapian Atribut Seragam & Tata Tertib Upacara Peserta Didik", p: "Ditemukan siswa yang tidak mengenakan atribut upacara lengkap (topi, dasi, ikat pinggang, kaos kaki, atau sepatu hitam) saat jadwal inspeksi pagi di asrama.", s: "Menerapkan sistem checklist kerapian seragam pra-upacara di asrama (peer monitoring), mengedukasi standar protokoler kedinasan, serta memberikan reward ketertiban." },
      { label: "Opsi 25: Mitigasi Ketahanan Fisik & Penanganan Siswa Sakit/Pusing di Lapangan Upacara", p: "Beberapa siswa mengalami pusing, lemas, dan dehidrasi saat berdiri di lapangan upacara akibat melewatkan sarapan pagi atau kurang tidur di malam hari.", s: "Menyiapkan posko siaga P3K di pinggir lapangan, memberikan pertolongan pertama relaksasi dan hidrasi manis, serta mengedukasi pentingnya sarapan bernutrisi sebelum upacara." },
      { label: "Opsi 26: Siswa Tidak Mau Sekolah / Mogok Masuk Kelas (School Refusal)", p: "Siswa menolak berangkat ke sekolah di pagi hari (mogok sekolah / school refusal), mengunci diri di kamar asrama, dan beralasan sakit perut atau cemas menghadapi pelajaran di kelas.", s: "Melakukan konseling empatik pagi hari (Motivational Interviewing), mengidentifikasi pemicu kecemasan sekolah, berkoordinasi dengan wali kelas/guru BK, serta mengantar siswa secara suportif hingga masuk kelas." },
      { label: "Opsi 27: Atribut Seragam Sekolah Tidak Lengkap (Topi, Dasi, Sabuk, Kaos Kaki, Badge)", p: "Saat apel keberangkatan sekolah pagi, ditemukan siswa dengan atribut seragam sekolah tidak lengkap seperti tidak memakai dasi, topi, ikat pinggang hitam, atau kaos kaki sesuai ketentuan.", s: "Melaksanakan inspeksi kerapian seragam setiap pagi di halaman asrama, menerapkan ceklis persiapan atribut seragam pada malam sebelumnya (Self-Management), serta membina kedisiplinan berpakaian." },
      { label: "Opsi 28: Siswa Tidak Mau Mengikuti Upacara Bendera / Bersembunyi di Asrama", p: "Siswa menolak mengikuti upacara bendera hari Senin dan sengaja bersembunyi di kamar mandi atau kamar asrama karena malas berbaris di lapangan.", s: "Melakukan penjemputan persuasif di asrama, memberikan bimbingan kesadaran nasionalisme dan disiplin pelajar, memastikan kesiapan fisik siswa, serta mendampingi siswa di barisan upacara." },
      { label: "Opsi 29: Terlambat Masuk Kelas Pagi Akibat Lambat Persiapan di Asrama", p: "Siswa terlambat tiba di gerbang sekolah karena terlalu lama bersiap-siap dan menunda keberangkatan dari asrama.", s: "Menetapkan lonceng apel keberangkatan kolektif 20 menit sebelum bel sekolah, membentuk kapten barisan keberangkatan per kamar, dan melatih manajemen waktu pagi." },
      { label: "Opsi 30: Membolos Jam Pelajaran Terakhir & Kembali ke Asrama Tanpa Izin", p: "Siswa meninggalkan ruang kelas sebelum jam pelajaran usai dan kembali ke kamar asrama tanpa surat izin guru piket.", s: "Melakukan pemeriksaan berkala kamar asrama pada jam sekolah, mengantar kembali siswa ke sekolah bersama guru piket, serta menyusun kontrak perilaku kedisiplinan akademik." },
      { label: "Opsi 31: Tidur di Dalam Kelas Saat Jam Pelajaran Berlangsung", p: "Wali kelas melaporkan siswa sering tertidur di meja kelas saat penjelasan guru berlangsung sehingga tertinggal materi pelajaran.", s: "Mengevaluasi dan menertibkan jam tidur malam siswa di asrama (maksimal pukul 21.30 WIB), membatasi aktivitas larut malam, serta memantau kesegaran fisik siswa sebelum ke sekolah." },
      { label: "Opsi 32: Buku Paket / Lembar Kerja Siswa (LKS) Tertinggal di Kamar Asrama", p: "Siswa berangkat ke sekolah tanpa membawa buku paket atau LKS mata pelajaran hari tersebut karena menyusun tas secara terburu-buru di pagi hari.", s: "Membiasakan gerakan 'Susun Tas Malam Hari' seusai jam belajar mandiri pukul 20.30 WIB sesuai jadwal pelajaran esok hari yang tertempel di meja belajar." },
      { label: "Opsi 33: Tidak Membawa Alat Tulis Lengkap ke Sekolah (Pena, Pensil, Penggaris)", p: "Siswa sering meminjam alat tulis teman di kelas karena pena, pensil, atau penghapusnya hilang dan tidak disiapkan dari asrama.", s: "Membagikan kotak pensil berlabel nama masing-masing siswa, melakukan pengecekan kelengkapan alat tulis mingguan, serta melatih tanggung jawab perawatan perlengkapan belajar." },
      { label: "Opsi 34: Kesulitan Memahami Kosakata Bahasa Indonesia Formal & Akademik", p: "Siswa lebih terbiasa menggunakan bahasa daerah sehari-hari sehingga kesulitan memahami istilah bahasa Indonesia formal dalam buku teks pelajaran.", s: "Membiasakan penggunaan Bahasa Indonesia yang baik saat sesi bimbingan belajar asrama, menyediakan kamus saku/pojok literasi, serta melatih perbendaharaan kata baru setiap hari." },
      { label: "Opsi 35: Kecemasan Menghadapi Praktik berbicara di Depan Kelas (Public Speaking)", p: "Siswa gemetar, suara tercekat, dan menolak maju ke depan kelas saat mendapat tugas presentasi atau membaca puisi.", s: "Melakukan latihan simulasi presentasi di depan teman sekamar asrama secara bertahap (Roleplay & Desensitization) disertai tepuk tangan apresiasi untuk membangun keberanian." },
      { label: "Opsi 36: Rendahnya Minat Membaca Buku Non-Pelajaran di Pojok Literasi", p: "Siswa jarang mengunjungi pojok baca asrama dan menganggap kegiatan membaca buku cerita/pengetahuan umum sebagai hal yang membosankan.", s: "Menyelenggarakan program '15 Menit Membaca Nyaring & Bercerita' sebelum jam belajar malam serta memberikan bintang literasi bagi siswa yang meresensi buku." },
      { label: "Opsi 37: Kesulitan Menyusun Ringkasan & Catatan Materi Pelajaran", p: "Catatan buku tulis siswa sangat berantakan, tidak lengkap, dan bercampur aduk antar mata pelajaran sehingga sulit dipelajari kembali menjelang ujian.", s: "Melatih metode pencatatan rapi (Cornell Note-Taking System sederhana), memisahkan buku sampul warna per mata pelajaran, dan memeriksa kerapian catatan setiap akhir pekan." },
      { label: "Opsi 38: Konflik Kerja Kelompok Belajar & Ketidakadilan Pembagian Tugas", p: "Saat mengerjakan tugas kelompok di asrama, hanya satu siswa yang bekerja sementara anggota lainnya bermain atau mengandalkan teman.", s: "Membagi peran spesifik tiap anggota kelompok (pencari materi, penulis, penyaji), mengawasi jalannya diskusi kelompok, dan menilai kontribusi individu secara adil." },
      { label: "Opsi 39: Penurunan Nilai Ujian Harian Secara Drastis", p: "Hasil ulangan harian siswa mengalami penurunan tajam dibandingkan bulan sebelumnya akibat kurangnya persiapan belajar mandiri di asrama.", s: "Melakukan konseling evaluasi akademik individual, membedah soal-soal ulangan yang belum dikuasai (klinik belajar malam), dan menyusun target perbaikan nilai (remedial)." },
      { label: "Opsi 40: Ketidaksiapan Menghadapi Ujian Tengah/Akhir Semester (PTS/PAS)", p: "Menjelang pekan ujian semester, siswa tampak bingung harus mulai belajar dari mana karena banyaknya materi yang belum diulas.", s: "Menyusun jadwal belajar intensif terstruktur per mata pelajaran (Study Timetable), mengadakan kuis tanya-jawab kelompok di asrama, dan menjaga kondisi kesehatan siswa." },
      { label: "Opsi 41: Kurang Disiplin Mengikuti Kegiatan Ekstrakurikuler Pramuka/Olahraga", p: "Siswa enggan menghadiri kegiatan ekstrakurikuler wajib Pramuka dan olahraga sore di sekolah karena merasa lelah.", s: "Memberikan motivasi mengenai manfaat pembentukan karakter, kepemimpinan, dan kebugaran fisik melalui ekstrakurikuler, serta memantau daftar hadir siswa di lapangan." },
      { label: "Opsi 42: Salah Mengenakan Jadwal Seragam Harian Sekolah", p: "Siswa mengenakan seragam yang berbeda dari ketentuan jadwal hari tersebut (misal memakai seragam Pramuka pada hari seragam Putih-Merah/Putih-Biru).", s: "Menempelkan poster jadwal seragam harian bergambar di pintu setiap lemari kamar asrama dan melakukan verifikasi seragam saat apel pagi." },
      { label: "Opsi 43: Mencoret-coret Meja Belajar, Buku Paket, atau Dinding Kelas", p: "Ditemukan perilaku vandalisme ringan di mana siswa mencoret-coret meja belajar dan sampul buku paket pinjaman sekolah.", s: "Melakukan bimbingan tanggung jawab fasilitas pendidikan, mengajak siswa membersihkan dan menyampul ulang buku paket, serta menyediakan kertas sketsa khusus bagi siswa yang suka menggambar." },
      { label: "Opsi 44: Kesulitan Mengoperasikan Komputer Dasar (TIK/ANBK)", p: "Siswa kaku dan cemas saat mengikuti simulasi Asesmen Nasional Berbasis Komputer (ANBK) karena belum terbiasa menggunakan tetikus (mouse) dan papan ketik.", s: "Memberikan bimbingan pengenalan literasi komputer dasar secara bertahap di ruang komputer sekolah/asrama agar siswa terbiasa dan percaya diri." },
      { label: "Opsi 45: Hambatan Belajar Bahasa Inggris Dasar & Hafalan Kosakata", p: "Siswa merasa takut dan tertinggal pada mata pelajaran Bahasa Inggris karena menganggap pelafalan dan kosakatanya terlalu asing.", s: "Menerapkan metode belajar kosakata harian melalui lagu, permainan tebak kata (Flashcard Games), dan menempelkan label kosakata Inggris pada benda-benda di kamar asrama." },
      { label: "Opsi 46: Lupa Mengumpulkan Tugas/PR yang Sudah Dikerjakan di Asrama", p: "Siswa sebenarnya sudah menyelesaikan PR saat jam belajar malam di asrama, namun lupa menyerahkannya kepada guru di kelas karena terselip di tas.", s: "Membiasakan penggunaan map khusus tugas selesai (Homework Folder) di bagian depan tas serta berkoordinasi dengan ketua kelas untuk mengingatkan pengumpulan PR." },
      { label: "Opsi 47: Enggan Mengikuti Kelas Tambahan / Les Pengayaan Sore", p: "Siswa menunjukkan sikap malas dan mengeluh bosan saat dijadwalkan mengikuti bimbingan pengayaan akademik sore hari.", s: "Mengemas sesi pengayaan sore dengan metode belajar luar ruang (outdoor learning) dan kuis interaktif agar suasana belajar segar dan tidak monoton." },
      { label: "Opsi 48: Ketidaklengkapan Atribut Seragam Pramuka (Kacu, Ring, Baret, TKK)", p: "Saat hari kegiatan Pramuka, siswa tidak memakai setangan leher (kacu), ring pramuka, atau topi baret karena lupa menyimpannya.", s: "Menyediakan kantong khusus atribut Pramuka di dalam lemari masing-masing siswa serta melakukan pemeriksaan atribut sebelum turun ke lapangan." },
      { label: "Opsi 49: Kurang Fokus Saat Menyimak Amanat Pembina Upacara", p: "Siswa cenderung menunduk, memainkan ujung baju, dan tidak mampu menceritakan kembali isi amanat pembina upacara.", s: "Memberikan tugas refleksi singkat 3 kalimat inti amanat upacara seusai kegiatan untuk melatih daya simak (active listening) dan fokus perhatian siswa." },
      { label: "Opsi 50: Sikap Acuh Terhadap Pengumuman Akademik & Papan Informasi Sekolah", p: "Siswa sering melewatkan informasi penting terkait jadwal kegiatan sekolah atau perubahan jadwal pelajaran karena tidak pernah membaca papan pengumuman.", s: "Membacakan pengumuman akademik penting saat apel pagi/malam di asrama serta menunjuk duta informasi siswa di setiap kamar." }
    ]
  },
  "2": {
    judul: "KEMANDIRIAN PESERTA DIDIK",
    scenarios: [
      { label: "Opsi 1: Defisit perawatan diri & kamar", p: "Siswa belum menunjukkan kemandirian dalam merawat kebersihan tempat tidur dan area pribadinya (defisit Activities of Daily Living).", s: "Menerapkan teknik shaping dan chaining (pembentukan perilaku bertahap) dengan role modeling dari pengasuh, serta menyusun jadwal monitoring harian." },
      { label: "Opsi 2: Ketergantungan (Dependency) tinggi", p: "Siswa memiliki pola kelekatan (attachment) yang tidak aman sehingga sangat bergantung pada teman atau pengasuh untuk urusan kebersihan dan kebutuhan pribadi dasar.", s: "Membangun kemandirian melalui pendekatan pemberdayaan (Empowerment), memberikan tanggung jawab bertahap, dan konseling peningkatan kemandirian ego." },
      { label: "Opsi 3: Penumpukan pakaian kotor (Higiene Pakaian)", p: "Siswa membiarkan pakaian kotor menumpuk berhari-hari hingga menimbulkan bau dan ketidaknyamanan di lingkungan kamar asrama.", s: "Melakukan bimbingan praktik langsung (hands-on) tata cara mencuci dan merawat pakaian pribadi serta menyusun kesepakatan rutinitas cuci harian." },
      { label: "Opsi 4: Ketidakmampuan mengelola uang saku (Impulsive Buying)", p: "Siswa menghabiskan uang saku sekaligus dalam waktu singkat tanpa memperhitungkan kebutuhan harian asrama.", s: "Memberikan edukasi literasi keuangan dasar, mendampingi pembuatan buku pencatatan pengeluaran harian, serta menerapkan sistem pencairan uang bertahap." },
      { label: "Opsi 5: Kurang mandiri bangun pagi", p: "Siswa selalu membutuhkan bantuan pengasuh untuk dibangunkan dan sering terlambat melakukan persiapan pribadi di pagi hari.", s: "Melatih regulasi diri (Self-Regulation) melalui penggunaan alarm pribadi, penetapan rutinitas jam tidur malam yang konsisten, dan evaluasi harian." },
      { label: "Opsi 6: Kurangnya rasa tanggung jawab inventaris", p: "Siswa cenderung ceroboh dan tidak bertanggung jawab terhadap barang inventaris asrama seperti lemari, kasur, dan alat mandi.", s: "Melakukan kontrak perilaku (Behavioral Contract) mengenai tanggung jawab pemanfaatan fasilitas asrama dan penghargaan atas perawatan fasilitas secara baik." },
      { label: "Opsi 7: Kebiasaan memilih makanan (Picky Eater)", p: "Siswa sangat pemilih dalam makanan (picky eater) dan sering menyisakan makanan bernutrisi di ruang makan asrama.", s: "Memberikan psikoedukasi kesehatan gizi serta melakukan pendekatan gradual exposure terhadap variasi makanan sehat asrama." },
      { label: "Opsi 8: Kecanduan gadget saat jam bebas", p: "Siswa menghabiskan seluruh waktu luang hanya dengan bermain gadget/game hingga mengabaikan tugas kewajiban mandiri di asrama.", s: "Menerapkan aturan digital detox yang disepakati, mengalihkan energi siswa pada kegiatan ekstrakurikuler fisik, dan sistem kuota waktu layar." },
      { label: "Opsi 9: Kurang peka perawatan kesehatan diri", p: "Siswa mengabaikan kondisi kesehatan pribadi ringan (seperti luka kecil/batuk) dan enggan melaporkan atau merawat diri secara mandiri.", s: "Memberikan pelatihan dasar perawatan kesehatan diri (Self-Care & First Aid dasar) serta pengenalan pola hidup bersih dan sehat (PHBS)." },
      { label: "Opsi 10: Ragu-ragu mengambil keputusan harian", p: "Siswa selalu ragu-ragu dan takut memilih aktivitas harian atau menyelesaikan masalah kecil tanpa arahan langsung dari orang lain.", s: "Melatih kemampuan pemecahan masalah (Problem Solving Skills Training) melalui pemberian pilihan terbatas dan penguatan kepercayaan diri." },
      { label: "Opsi 11: Kecerobohan menyimpan perlengkapan sekolah", p: "Siswa sering kehilangan sepatu, kaos kaki, atau alat tulis pribadi karena meletakkannya sembarangan usai kembali dari sekolah.", s: "Menerapkan sistem pelabelan nama barang pribadi (Labeling System) dan pembiasaan 'Satu Barang Satu Tempat' sebelum masuk kamar." },
      { label: "Opsi 12: Ketidakmampuan mengatur urutan kegiatan harian", p: "Siswa tampak kebingungan menentukan urutan aktivitas dari mandi, makan, hingga belajar sehingga waktunya terbuang efisien.", s: "Membuatkan papan alur jadwal kegiatan visual harian (Visual Routine Chart) di dinding kamar serta pendampingan langsung secara konsisten." },
      { label: "Opsi 13: Ketergantungan diawasi saat piket kebersihan", p: "Siswa baru mau bekerja membersihkan kamar jika terus berdiri diawasi langsung oleh pengasuh asrama.", s: "Menerapkan metode Fading Supervision (pengawasan berkurang secara bertahap) disertai checklist mandiri yang ditandatangani ketua kamar." },
      { label: "Opsi 14: Meletakkan alas kaki dan handuk sembarangan", p: "Siswa membiarkan handuk basah di atas kasur dan sepatu berserakan di depan pintu masuk kamar asrama.", s: "Melakukan edukasi kebersihan lingkungan hidup, menyediakan rak sepatu & jemuran handuk terikat, serta inspeksi kerapian harian." },
      { label: "Opsi 15: Kesulitan antre & tertib di ruang makan", p: "Siswa suka menyerobot antrean makanan atau mengambil porsi berlebihan yang memicu rasa tidak adil bagi kawan asrama.", s: "Melatih kedisiplinan dan budaya antre melalui pembiasaan baris tertib, serta edukasi mengenai nilai keadilan sosial dan tenggang rasa." },
      { label: "Opsi 16: Enggan mandi dan menyikat gigi tepat waktu", p: "Siswa menunjukkan rasa malas mandi sore dan sering melewatkan sikat gigi sebelum tidur malam.", s: "Memberikan edukasi konsekuensi kesehatan mulut/kulit, menyediakan chart kebiasaan mandi (Habit Tracker), dan pujian sosial saat rapi." },
      { label: "Opsi 17: Ketidakmampuan melipat pakaian dan menata lemari", p: "Siswa memasukkan pakaian acak-acakan ke dalam lemari sehingga pakaian selalu kusut dan sulit dicari.", s: "Melakukan workshop singkat 'Keterampilan Menata Lemari' (KonMari method sederhana) dan perlombaan kamar ter-rapi mingguan." },
      { label: "Opsi 18: Keengganan mengganti sprei tempat tidur", p: "Siswa membiarkan sprei tempat tidur kotor berbulan-bulan tanpa pernah dilepas dan dicuci secara berkala.", s: "Menetapkannya sebagai agenda rutin 'Jumat Bersih Sprei' dan bimbingan cara melepas serta memasang sprei kasur dengan kencang." },
      { label: "Opsi 19: Menyisakan makanan kotor di area tempat tidur", p: "Siswa sering membawa makanan ringan ke atas kasur dan menyisakan bungkus/remah yang mengundang semut dan kecoa.", s: "Menetapkan zona bebas makanan (Eating Zone Restriction) hanya di ruang makan, serta psikoedukasi tentang sanitasi lingkungan asrama." },
      { label: "Opsi 20: Kurang inisiatif membantu tugas kelompok", p: "Siswa hanya menonton kawan kamarnya bekerja keras membersihkan lingkungan tanpa ada kesadaran menawarkan bantuan.", s: "Menerapkan pembagian tugas spesifik berkeadilan (Job Description) untuk setiap individu di kamar agar tidak ada yang pasif." },
      { label: "Opsi 21: Siswa Tidak Mau Makan / Mogok Makan di Ruang Makan Asrama", p: "Siswa menolak makan pada jam makan pagi/siang/malam di asrama (tidak mau makan / mogok makan) dan membiarkan piring makanannya utuh sehingga berisiko mengalami lemas dan defisiensi gizi.", s: "Melakukan asesmen biopsikososial penyebab tidak mau makan (adaptasi menu, keluhan lambung, atau faktor emosional), mendampingi makan secara persuasif dengan suasana hangat, memberikan edukasi pentingnya gizi, serta berkoordinasi dengan pengelola dapur/UKS." },
      { label: "Opsi 22: Kasus Baju Hilang / Pakaian Tertukar di Area Jemuran & Lemari Asrama", p: "Siswa melaporkan baju seragam atau pakaian hariannya hilang/tertukar di jemuran komunal asrama karena belum diberi label nama dan lupa diangkat saat kering.", s: "Melakukan penelusuran bersama di area jemuran dan lemari kamar, menerapkan pelabelan nama permanen (Name Tagging) dengan spidol tekstil pada kerah pakaian, serta membina disiplin jadwal angkat jemuran sore (ADL)." },
      { label: "Opsi 23: Tidak Mencuci Piring & Gelas Sendiri Seusai Makan", p: "Siswa meninggalkan piring, sendok, dan gelas kotor di meja makan tanpa mencucinya di tempat cuci piring yang telah disediakan.", s: "Mendampingi langsung pembiasaan cuci alat makan mandiri seusai makan (Chaining Method), memasang rambu alur 'Makan-Bersihkan-Cuci-Tiriskan', dan mengawasi ketertiban piket ruang makan." },
      { label: "Opsi 24: Kuku Panjang & Hitam Serta Rambut Gondrong Tidak Rapi", p: "Saat pemeriksaan kebersihan diri mingguan, ditemukan siswa dengan kuku jari panjang menghitam dan rambut gondrong menutupi telinga/kerah.", s: "Menyelenggarakan kegiatan 'Minggu Rapi & Sehat' berupa potong kuku bersama dan pangkas rambut rapi di asrama, disertai edukasi pencegahan penyakit cacingan dan infeksi kulit." },
      { label: "Opsi 25: Sepatu Sekolah Basah / Kotor Karena Tidak Dicuci Akhir Pekan", p: "Siswa mengeluh tidak punya sepatu kering di hari Senin karena mencuci sepatu mendadak pada Minggu malam atau membiarkan sepatu berlumpur.", s: "Menjadwalkan gerakan cuci sepatu bersama setiap hari Sabtu siang selagi matahari terik serta mengajarkan teknik mengeringkan dan menyemir sepatu mandiri." },
      { label: "Opsi 26: Tidak Memakai Sabun atau Sampo Saat Mandi", p: "Siswa mandi hanya membasahi badan dengan air dalam waktu singkat tanpa menggunakan sabun dan sampo sehingga masih tercium bau keringat.", s: "Memastikan ketersediaan perlengkapan mandi pribadi di keranjang mandi masing-masing siswa dan memberikan psikoedukasi higiene tubuh remaja pubertas." },
      { label: "Opsi 27: Membiarkan Keran Air Kamar Mandi Mengalir & Lampu Menyala", p: "Siswa sering lupa mematikan keran air bak mandi hingga meluber dan membiarkan lampu kamar menyala di siang hari.", s: "Melakukan pembinaan karakter hemat energi dan air bersih, menempelkan stiker pengingat di dekat sakelar/keran, serta menugaskan piket kontrol kamar sebelum berangkat sekolah." },
      { label: "Opsi 28: Kasur Lembap & Berbau Akibat Mengompol (Enuresis Nocturna)", p: "Ditemukan siswa yang masih mengalami mengompol di malam hari (enuresis) dan merasa malu sehingga menyembunyikan sprei basah di bawah bantal.", s: "Menangani secara empatik dan rahasia tanpa mempermalukan siswa (Non-Shaming Support), memasang perlak pelindung kasur, membiasakan buang air kecil sebelum tidur, serta menjemur kasur bersama." },
      { label: "Opsi 29: Lupa Membawa Handuk / Perlengkapan Mandi hingga Meminjam Punya Teman", p: "Siswa sering menggunakan handuk atau sabun milik teman sekamar tanpa izin yang berisiko menularkan penyakit kulit (jamur/scabies).", s: "Memberikan edukasi medis bahaya berbagi handuk pribadi, memberikan gantungan handuk bernomor urut per siswa, dan mengecek kelengkapan alat mandi." },
      { label: "Opsi 30: Tidak Bisa Menyetrika Pakaian Seragam Sekolah Secara Mandiri", p: "Siswa mengenakan seragam sekolah yang sangat kusut karena belum berani dan belum terampil menggunakan setrika listrik di ruang laundry asrama.", s: "Mengadakan pelatihan keterampilan hidup (Life Skills) cara menyetrika pakaian dengan aman, mengatur suhu setrika, dan melipat seragam rapi di bawah pengawasan wali asuh." },
      { label: "Opsi 31: Keluhan Gatal-Gatal Kulit Akibat Kurang Menjaga Kebersihan Kasur", p: "Siswa mengeluhkan gatal-gatal di sela jari dan kulit akibat kasur jarang ditebahi dan pakaian lembap digantung bertumpuk di ranjang.", s: "Melakukan pengobatan salep medis di UKS, mengorganisir penjemuran kasur serentak di bawah sinar matahari, serta melarang menggantung baju basah di dalam kamar tidur." },
      { label: "Opsi 32: Kurang Minum Air Putih & Lebih Suka Minuman Kemasan Berpemanis", p: "Siswa jarang mengisi botol minum air putih (tumbler) dan lebih sering membeli minuman serbuk manis yang memicu radang tenggorokan.", s: "Mewajibkan setiap siswa membawa tumbler air putih terisi penuh ke sekolah dan kamar, serta mengedukasi bahaya konsumsi gula berlebih bagi kesehatan ginjal." },
      { label: "Opsi 33: Menyimpan Pakaian Basah di Dalam Lemari hingga Berjamur", p: "Siswa memasukkan pakaian yang belum kering sempurna ke dalam lemari kayu sehingga menimbulkan jamur dan bau apek pada seluruh isi lemari.", s: "Membimbing siswa mengeluarkan dan mencuci ulang pakaian berjamur, mengangin-anginkan lemari, serta mengajarkan cara memastikan jemuran kering sebelum dilipat." },
      { label: "Opsi 34: Tidak Merapikan Selimut & Bantal Saat Bangun Tidur Pagi", p: "Siswa langsung keluar kamar seusai bangun pagi dengan kondisi selimut kusut dan bantal berserakan di lantai kamar.", s: "Menerapkan aturan disiplin '2 Menit Merapikan Tempat Tidur' begitu bangun pagi sebelum menuju kamar mandi, dipantau langsung oleh wali asuh." },
      { label: "Opsi 35: Kesulitan Mengancingkan Baju, Mengikat Dasi, atau Tali Sepatu", p: "Siswa kelas awal masih kesulitan memasang dasi seragam dan mengikat tali sepatu dengan kencang sehingga sering terlepas saat berjalan.", s: "Melakukan bimbingan motorik praktis langkah demi langkah (Task Analysis & Modeling) cara mengikat dasi dan tali sepatu hingga siswa mahir melakukannya sendiri." },
      { label: "Opsi 36: Membuang Sampah Bungkus Sabun/Plastik di Saluran Air Kamar Mandi", p: "Saluran pembuangan air kamar mandi asrama tersumbat akibat siswa membuang bungkus sampo saset di lantai kamar mandi.", s: "Menyediakan tempat sampah khusus di setiap pintu kamar mandi, melakukan kerja bakti pembersihan saluran air, dan menegakkan disiplin buang sampah pada tempatnya." },
      { label: "Opsi 37: Kehilangan Kunci Loker / Lemari Pribadi Secara Berulang", p: "Siswa sering melaporkan kunci lemari pribadinya hilang atau lupa menaruh sehingga kesulitan mengambil pakaian sekolah.", s: "Memberikan gantungan kunci pita warna mencolok dengan label nama, menyediakan papan gantung kunci cadangan di ruang wali asuh, serta melatih ketertiban penyimpanan." },
      { label: "Opsi 38: Mengabaikan Gejala Demam/Sakit karena Takut Diberi Obat Pahit", p: "Siswa menyembunyikan kondisi tubuhnya yang demam dan menggigil di dalam selimut karena takut dibawa ke UKS atau minum obat.", s: "Melakukan pendekatan persuasif yang menenangkan di ruang UKS, memberikan kompres hangat dan obat sirup/tablet yang mudah ditelan, serta mendampingi hingga demam turun." },
      { label: "Opsi 39: Jajan Sembarangan yang Tidak Higienis di Luar Pagar Sekolah", p: "Siswa mengalami sakit perut dan diare ringan setelah membeli jajanan pedas dan kurang higienis di luar lingkungan sekolah.", s: "Memberikan perawatan rehidrasi oralit di UKS, mengedukasi keamanan pangan jajanan sehat, dan mengarahkan siswa mengonsumsi makanan bergizi yang disiapkan dapur asrama." },
      { label: "Opsi 40: Tidak Bisa Membedakan Pakaian Seragam dan Pakaian Bermain", p: "Siswa masih memakai kemeja atau celana seragam sekolah untuk bermain bola dan bergulingan di lapangan sore hari hingga kotor.", s: "Menetapkan aturan wajib ganti pakaian kaos harian setibanya di asrama sepulang sekolah dan menggantung seragam dengan rapi untuk dipakai kembali." },
      { label: "Opsi 41: Terlambat Mandi Sore hingga Kehabisan Waktu Persiapan Maghrib", p: "Siswa bermain terlalu lama di lapangan sore hari dan baru mengantre mandi 10 menit menjelang azan Maghrib.", s: "Menetapkan batas akhir aktivitas sore pukul 16.45 WIB dan membunyikan peluit pengingat mandi sore agar seluruh siswa sudah bersih sebelum pukul 17.30 WIB." },
      { label: "Opsi 42: Lemari Pakaian Bercampur dengan Buku dan Makanan Kering", p: "Isi lemari siswa tidak terorganisir di mana pakaian bersih bercampur dengan buku tulis, sepatu cadangan, dan remah biskuit.", s: "Membimbing penataan sekat lemari (rak atas untuk pakaian lipat, gantungan untuk seragam, laci bawah khusus perlengkapan) melalui kegiatan inspeksi kerapian." },
      { label: "Opsi 43: Kaos Kaki Sering Hilang Sebelah Saat Mencuci atau Menjemur", p: "Siswa sering memakai kaos kaki beda pasangan atau tidak memakai kaos kaki karena pasangannya hilang di area jemuran.", s: "Mengajarkan teknik menjepit sepasang kaos kaki menggunakan satu penjepit jemuran serta menggulung sepasang kaos kaki bersamaan saat disimpan di lemari." },
      { label: "Opsi 44: Enggan Makan Sayur dan Buah pada Menu Harian Asrama", p: "Siswa selalu meminggirkan porsi sayur bayam/sop dan buah potong yang disajikan di nampan makan asrama.", s: "Memberikan edukasi manfaat serat dan vitamin bagi pertumbuhan tinggi badan dan konsentrasi belajar, serta menerapkan tantangan positif menghabiskan porsi sayur." },
      { label: "Opsi 45: Kurang Mandiri Merawat Luka Lecet Ringan Saat Bermain", p: "Siswa panik atau membiarkan luka lecet di lutut kotor terkena debu tanpa dibersihkan dengan air mengalir dan antiseptik.", s: "Melatih keterampilan Pertolongan Pertama Mandiri ( membersihkan luka dengan NaCl/air bersih, memberi povidone iodine, dan menutup plester) di posko UKS asrama." },
      { label: "Opsi 46: Penggunaan Deodoran & Bedak Berlebihan Tanpa Mandi Bersih", p: "Siswa mencoba menutupi bau badan dengan menyemprotkan parfum berlebihan tanpa mandi bersih dengan sabun terlebih dahulu.", s: "Memberikan bimbingan kesehatan personal bahwa keharuman tubuh berawal dari mandi bersih dengan sabun dan mengganti pakaian dalam dua kali sehari." },
      { label: "Opsi 47: Tidak Menjemur Handuk Basah Seusai Mandi Pagi/Sore", p: "Handuk basah langsung digulung dan ditaruh di atas bantal atau di dalam lemari sehingga berbintik hitam (jamuran).", s: "Mewajibkan setiap siswa membentangkan handuk di tiang jemuran handuk teras kamar seusai mandi pagi dan sore." },
      { label: "Opsi 48: Kesulitan Mengatur Porsi Makan (Mengambil Terlalu Banyak Lalu Dibuang)", p: "Siswa mengambil nasi dan lauk melebihi kapasitas makannya lalu membuang sisa makanan yang masih banyak ke tempat sampah.", s: "Menerapkan edukasi 'Ambil Secukupnya, Habiskan Sepenuhnya' (Zero Food Waste) untuk menanamkan rasa syukur dan menghargai pangan di asrama." },
      { label: "Opsi 49: Belum Terampil Menyapu dan Mengepel Lantai Kamar dengan Bersih", p: "Saat bertugas piket kamar, cara siswa menyapu masih menyisakan debu di kolong ranjang dan mengepel terlalu basah.", s: "Memberikan demonstrasi langsung teknik menyapu dari sudut kolong tempat tidur dan memeras kain pel dengan benar hingga lantai bersih kesat." },
      { label: "Opsi 50: Begadang Mengobrol di Kamar hingga Mengantuk Berat Saat Bangun Pagi", p: "Siswa masih berbisik-bisik dan bercanda di kamar melewati pukul 22.30 WIB sehingga sangat sulit dibangunkan saat subuh.", s: "Melakukan patroli jam malam pukul 21.30 WIB, mematikan lampu utama kamar (menyalakan lampu tidur redup), dan membimbing doa sebelum tidur." }
    ]
  },
  "3": {
    judul: "BIMBINGAN DAN PEMBINAAN PESERTA DIDIK DALAM BERBAGAI ASPEK KEHIDUPAN",
    scenarios: [
      { label: "Opsi 1: Resistensi Ibadah Rutin Berjamaah", p: "Siswa menunjukkan perilaku resisten, menunda, atau melewatkan ibadah sholat berjamaah dengan alasan psikosomatis yang dibuat-buat.", s: "Menggunakan pendekatan Logotherapy (pencarian makna) terkait fungsi ibadah, serta konseling kognitif-spiritual untuk meluruskan pemahaman nilai keagamaan." },
      { label: "Opsi 2: Pelanggaran tata tertib & jam malam", p: "Siswa menunjukkan pola perilaku oposisional ringan berupa pelanggaran jam malam atau aturan asrama secara berulang.", s: "Menerapkan pendekatan Restorative Justice (Keadilan Restoratif); membantu siswa memahami dampak kesalahannya pada harmoni asrama dan memperbaiki perilakunya." },
      { label: "Opsi 3: Perselisihan antarkamar / antarteman", p: "Terjadi perselisihan dan komunikasi tidak sehat antarsiswa di kamar asrama yang mengganggu kedamaian dan suasana kebersamaan.", s: "Melakukan fasilitasi mediation teman sebaya (Peer Mediation) serta memberikan pelatihan keterampilan komunikasi asertif dan empati." },
      { label: "Opsi 4: Penggunaan tutur kata kasar & umpatan", p: "Siswa terbiasa menggunakan tutur kata kasar, nada membentak, atau umpatan saat berinteraksi dengan sesama teman maupun pengasuh.", s: "Menerapkan teknik Assertive Communication Training serta sistem teguran suportif dan penguatan kata santun melalui poin apresiasi." },
      { label: "Opsi 5: Kurangnya toleransi perbedaan latar belakang", p: "Siswa menunjukkan sikap eksklusif atau mengejek perbedaan latar belakang suku, daerah, atau kondisi keluarga teman asrama.", s: "Mendesain kegiatan kebudayaan inklusif (Multicultural Social Work) untuk memupuk nilai toleransi, empati, dan persaudaraan di asrama." },
      { label: "Opsi 6: Keinginan pulang terus-menerus (Homesickness)", p: "Siswa mengurung diri, sering menangis, dan terus merindukan rumah sehingga menghambat adaptasi sosial di lingkungan Sekolah Rakyat.", s: "Memberikan intervensi pendampingan adaptasi sosial, sistem 'buddy system' (pasangan teman akrab), serta konseling suportif emosional." },
      { label: "Opsi 7: Mengambil/meminjam barang tanpa izin", p: "Siswa sering mengambil atau meminjam barang milik teman asrama tanpa izin terlebih dahulu yang memicu kecurigaan dan rasa tidak aman.", s: "Melakukan edukasi batas-batas hak milik pribadi (personal boundaries) serta pembinaan norma kejujuran dan rasa hormat terhadap milik orang lain." },
      { label: "Opsi 8: Mengisolasi diri dari kegiatan bersama", p: "Siswa menarik diri dari kegiatan olahraga, seni, atau kebersamaan asrama dan memilih menyendiri di sudut kamar.", s: "Mengajak siswa terlibat secara bertahap dalam peran-peran kecil kegiatan kelompok (Task-Centered Model) untuk menumbuhkan rasa memiliki." },
      { label: "Opsi 9: Enggan menjalankan piket kebersihan bersama", p: "Siswa enggan menjalankan tugas piket area bersama (mushola, ruang makan, halaman) dan melemparkan tanggung jawab pada teman lain.", s: "Mengimplementasikan sistem piket bergilir terintegrasi, evaluasi kebersihan mingguan, dan pemberian apresiasi kelompok (Group Contingency)." },
      { label: "Opsi 10: Sikap meremehkan arahan pengasuh", p: "Siswa memperlihatkan sikap membangkang, meremehkan arahan pengasuh, dan menolak menjalankan nasihat pembinaan.", s: "Menggunakan pendekatan relasional berlandaskan empati dan rasa saling menghargai (Rapport Building) serta penetapan batas norma yang konsisten." },
      { label: "Opsi 11: Kebiasaan menyebarkan rumor & prasangka", p: "Siswa gemar membicarakan keburukan kawan lain dan menyebarkan kabar burung yang memicu keretakan pertemanan asrama.", s: "Menerapkan konseling kelompok etika pertemanan serta pembiasaan validasi informasi dan saling mendukung (Positive Peer Pressure)." },
      { label: "Opsi 12: Pembentukan kelompok eksklusif (Clique)", p: "Terbentuk kelompok-kelompok kecil eksklusif yang saling bersaing dan menolak menerima kawan baru dalam lingkaran pertemanannya.", s: "Mengadakan kegiatan outbound/ice breaking pembasmi sekat sosial serta perombakan kelompok kerja secara acak dan suportif." },
      { label: "Opsi 13: Kesulitan menyelesaikan konflik tanpa kekerasan", p: "Siswa cepat menggunakan dorongan fisik atau ancaman ketika terjadi perselisihan pendapat kecil di asrama.", s: "Melatih Conflict Resolution Skills (keterampilan resolusi konflik tanpa kekerasan) serta manajemen dorongan amarah (Impulse Control)." },
      { label: "Opsi 14: Perilaku usil & menjahili kawan berlebihan", p: "Siswa berulang kali mengganggu ketenangan kawan dengan keusilan fisik atau menyembunyikan barang milik teman.", s: "Memberikan bimbingan empati dampak keusilan serta penerapan konsekuensi logis edukatif yang disepakati bersama." },
      { label: "Opsi 15: Tidak peduli ketenangan jam tidur malam", p: "Siswa masih gaduh, bermain gitar, atau tertawa keras melampaui jam tidur malam sehingga mengganggu kawan lain yang beristirahat.", s: "Menetapkannya sebagai pelanggaran kesepakatan norma malam dan konseling personal mengenai hak istirahat setiap warga asrama." },
      { label: "Opsi 16: Keengganan meminta maaf atas kesalahan", p: "Siswa bersikap gengsi dan menolak meminta maaf meskipun terbukti telah melakukan kesalahan yang merugikan kawan.", s: "Melatih kebesaran hati (Humility & Apology Skills) melalui konseling pemulihan hubungan interdependen di asrama." },
      { label: "Opsi 17: Sikap tertutup terhadap masalah pribadi", p: "Siswa memendam sendiri masalah besar yang dihadapi dan menolak berbicara kepada wali asuh saat ditanya baik-baik.", s: "Membangun rasa percaya (Trust Building) secara bertahap melalui pendekatan konseling santai di luar jam formal (informal chat)." },
      { label: "Opsi 18: Pelanggaran etika saat makan bersama", p: "Siswa bersikap riuh, berbicara saat mulut penuh makanan, dan meninggalkan piring kotor di meja makan tanpa dicuci.", s: "Memberikan edukasi 'Table Manners' dan tata krama kebersihan ruang makan sebagai bagian dari karakter lulusan Sekolah Rakyat." },
      { label: "Opsi 19: Kebiasaan menyalahkan orang lain (Scapegoating)", p: "Siswa selalu melemparkan kesalahan kepada teman lain saat kamar ditegur pengasuh karena kotor atau tidak rapi.", s: "Melatih pertanggungjawaban pribadi (Personal Accountability) dan pembinaan solidaritas tim di lingkungan kamar asrama." },
      { label: "Opsi 20: Mudah terprovokasi ajakan negatif sebaya", p: "Siswa mudah terbawa arus ajakan kawan untuk melanggar aturan asrama karena takut dianggap tidak setia kawan.", s: "Memberikan Assertiveness Training (keterampilan berani berkata 'Tidak' pada ajakan buruk) untuk memperkuat pendirian moral siswa." },
      { label: "Opsi 21: Kunjungan Orang Tua & Konsultasi Perkembangan Adaptasi Siswa Asrama (Family Casework & PIE)", p: "Orang tua berkunjung ke asrama pada jadwal besuk resmi dan membutuhkan konsultasi mendalam mengenai perkembangan adaptasi sosial, kepatuhan tata tertib, serta dinamika emosional anak di lingkungan Sekolah Rakyat.", s: "Melaksanakan bimbingan kasus keluarga (Family Casework), memaparkan catatan perkembangan anak secara objektif dengan pendekatan Person-in-Environment (PIE), serta memfasilitasi komunikasi asertif yang memperkuat ikatan emosional anak dan keluarga." },
      { label: "Opsi 22: Konsultasi Pola Asuh & Penyelarasan Aturan Rumah-Asrama (Parenting Alignment)", p: "Ditemukan perbedaan persepsi pola asuh antara kebiasaan di rumah dan tata tertib asrama (seperti kebiasaan screen time HP berlebih dan jam tidur malam tidak teratur saat libur) yang memicu kebingungan norma pada anak.", s: "Melakukan sesi Parenting Alignment, mengedukasi pola asuh suportif tanpa kekerasan (authoritative parenting), serta menyusun kontrak perilaku bersama (Behavioral Contract) yang disepakati oleh anak, orang tua, dan wali asuh." },
      { label: "Opsi 23: Pendampingan & Pemantauan Kesehatan Fisik Peserta Didik Sakit di Asrama (Biopsychosocial Support)", p: "Siswa asrama mengalami keluhan kesehatan fisik (demam, flu, gangguan pencernaan ringan, atau kelelahan psikosomatis) yang memerlukan observasi dan penanganan segera agar tidak menular ke penghuni asrama lainnya.", s: "Menerapkan intervensi dukungan biopsikososial (Biopsychosocial Support & Health Advocacy): mengisolasi sementara di ruang UKS, memberikan hidrasi dan nutrisi pemulihan, berkoordinasi dengan tenaga medis/Puskesmas, serta mengabarkan kondisi terkini kepada orang tua secara transparan dan menenangkan." },
      { label: "Opsi 24: Kemitraan Home-Dormitory: Konsultasi Evaluasi Belajar dan Kemandirian Anak", p: "Orang tua merasa cemas akan kemajuan akademik dan kemandirian mencuci serta merapikan kamar anak asrama yang belum terbiasa dilakukan sejak dari rumah.", s: "Mengadakan konsultasi kemitraan pengasuhan (Home-School-Dormitory Partnership), menunjukkan instrumen grafik perkembangan Activities of Daily Living (ADL), dan melatih orang tua memberikan afirmasi positif saat berkunjung." },
      { label: "Opsi 25: Edukasi Pola Hidup Bersih Sehat (PHBS) & Sanitasi Lingkungan Asrama Bersama Keluarga", p: "Masih ditemukan siswa yang mengabaikan kebiasaan mencuci tangan sebelum makan, menumpuk pakaian kotor, atau membawa makanan ke kasur yang memicu keluhan kesehatan kulit dan pencernaan.", s: "Memberikan psikoedukasi Pola Hidup Bersih dan Sehat (PHBS), mengikutsertakan orang tua dalam pembiasaan higienitas saat kunjungan besuk, serta inspeksi sanitasi kamar terpadu." },
      { label: "Opsi 26: Memanggil Teman dengan Nama Julukan Fisik / Nama Orang Tua (Body Shaming)", p: "Siswa sering memanggil teman sekamar menggunakan julukan fisik atau nama orang tua yang membuat temannya tersinggung dan marah.", s: "Melakukan bimbingan kelompok anti-perundungan verbal, menegakkan aturan memanggil nama panggilan yang baik, dan melatih rasa hormat antarsesama." },
      { label: "Opsi 27: Bercanda Berlebihan Saat Berwudhu & Menjelang Shalat Berjamaah", p: "Siswa saling mencipratkan air di tempat wudhu dan tertawa-tawa di saf belakang musala menjelang iqamah.", s: "Mengawasi langsung area tempat wudhu, memberikan bimbingan adab memuliakan rumah ibadah, dan mengatur posisi saf siswa secara tertib." },
      { label: "Opsi 28: Belum Lancar Membaca Al-Qur'an / Iqro & Malu Mengikuti Tadarus", p: "Siswa menghindar saat giliran membaca Al-Qur'an di halaqah maghrib karena belum lancar mengenal huruf hijaiyah dan malu ditertawakan.", s: "Membentuk kelompok bimbingan Iqro pemula secara khusus dan suportif bersama tutor sebaya yang sabar tanpa penghakiman." },
      { label: "Opsi 29: Enggan Mengikuti Kegiatan Senam Pagi Bersama di Akhir Pekan", p: "Siswa memilih bersembunyi di kamar saat seluruh penghuni asrama berkumpul untuk kegiatan senam bugar pagi di lapangan.", s: "Mengajak siswa turun ke lapangan dengan pendekatan persuasif, memilih musik senam yang energik, dan menunjuk siswa menjadi pemandu gerakan di barisan depan." },
      { label: "Opsi 30: Konflik Perebutan Giliran Kamar Mandi di Pagi Hari", p: "Terjadi pertengkaran mulut antarsiswa di depan kamar mandi setiap pukul 05.30 WIB karena berebut masuk kamar mandi lebih dulu.", s: "Menyusun jadwal urutan giliran mandi per kamar asrama (Shower Queue Schedule) dan menetapkan batas durasi mandi maksimal 7 menit per siswa." },
      { label: "Opsi 31: Kurang Sopan Saat Berpapasan dengan Guru, Pengasuh, atau Tamu", p: "Siswa berjalan melewati guru atau tamu di koridor asrama tanpa menyapa, mengangguk, atau mengucapkan salam.", s: "Menanamkan budaya 5S (Senyum, Sapa, Salam, Sopan, Santun) melalui role modeling harian dan penguatan pujian setiap kali siswa bersikap santun." },
      { label: "Opsi 32: Menyembunyikan Sepatu atau Barang Milik Teman Sebagai Candaan", p: "Siswa menyembunyikan sepatu sekolah temannya hingga temannya menangis dan panik takut terlambat berangkat sekolah.", s: "Melakukan mediasi restoratif, meminta siswa mengembalikan barang dan meminta maaf secara tulus, serta memberikan edukasi batas candaan yang sehat." },
      { label: "Opsi 33: Tidak Menghormati Ketua Kamar / Pengurus Organisasi Asrama", p: "Siswa menolak diingatkan oleh ketua kamar saat jadwal piket dan menganggap ketua kamar suka memerintah.", s: "Melakukan pembinaan kepemimpinan dan kepengikutan (Leadership & Followership) di dalam kamar serta memperjelas mandat ketua kamar sebagai koordinator." },
      { label: "Opsi 34: Membawa Barang Terlarang ke Asrama (Korek Api / Benda Tajam)", p: "Saat razia preventif keamanan kamar, ditemukan siswa menyimpan korek api gas yang berisiko membahayakan keselamatan asrama.", s: "Mengamankan barang tersebut sesuai SOP keselamatan asrama, melakukan konseling pembinaan kesadaran bahaya kebakaran, dan membuat surat komitmen disiplin." },
      { label: "Opsi 35: Keluar Area Lingkungan Asrama Tanpa Izin Pengasuh Piket", p: "Siswa kedapatan keluar gerbang asrama pada sore hari untuk membeli jajanan tanpa meminta izin tertulis kepada wali asuh piket.", s: "Menerapkan buku log izin keluar-masuk gerbang asrama, melakukan konseling keselamatan perlindungan anak, dan berkoordinasi dengan petugas keamanan." },
      { label: "Opsi 36: Kurang Empati Saat Teman Sekamar Sedang Sakit atau Berduka", p: "Siswa tetap menyetel musik keras atau bercanda riuh di kamar padahal ada teman sekamarnya yang sedang istirahat karena sakit.", s: "Menumbuhkan kepekaan sosial dan empati persaudaraan asrama dengan mengajak siswa merawat dan mengambilkan makanan bagi temannya yang sakit." },
      { label: "Opsi 37: Memonopoli Fasilitas Bersama Asrama (Televisi / Alat Olahraga)", p: "Sekelompok siswa menguasai bola futsal atau televisi ruang bersama terus-menerus tanpa memberi kesempatan kepada siswa yang lebih muda.", s: "Menyusun jadwal pemakaian fasilitas bersama secara bergilir dan adil serta mengawasi sportivitas berbagi antarangkatan di asrama." },
      { label: "Opsi 38: Berbohong kepada Pengasuh untuk Menutupi Pelanggaran Teman", p: "Siswa memberikan keterangan tidak jujur saat ditanya wali asuh mengenai penyebab kerusakan fasilitas kamar karena solidaritas buta.", s: "Memberikan pembinaan integritas moral bahwa kesetiakawanan sejati adalah saling mengingatkan dalam kebenaran dan berani bertanggung jawab." },
      { label: "Opsi 39: Konflik Akibat Perbedaan Kebiasaan Belajar dan Tidur di Kamar", p: "Terjadi ketegangan antara siswa yang ingin belajar dengan lampu terang hingga larut dengan teman sekamar yang ingin tidur lebih awal.", s: "Mengarahkan siswa yang ingin belajar tambahan untuk menggunakan ruang belajar bersama sehingga kamar tidur tetap tenang dan nyaman bagi yang beristirahat." },
      { label: "Opsi 40: Sikap Bossy / Menyuruh-nyuruh Teman yang Lebih Muda (Senioritas)", p: "Ditemukan indikasi siswa yang lebih besar menyuruh teman yang lebih kecil mengambilkan makan atau mencucikan piringnya.", s: "Menindak tegas praktik senioritas, melakukan pembinaan kesetaraan hak seluruh peserta didik Sekolah Rakyat, dan memantau interaksi di ruang makan." },
      { label: "Opsi 41: Enggan Mengikuti Kerja Bakti Kebersihan Taman & Halaman Asrama", p: "Siswa duduk-duduk di teras dan menghindari pembagian alat kebersihan saat kegiatan kerja bakti lingkungan hari Minggu.", s: "Membagi kavling tanggung jawab taman per kamar asrama (Zona Hijau Kamar) dan mendampingi langsung siswa bekerja bakti dengan suasana gembira." },
      { label: "Opsi 42: Merusak Tanaman atau Fasilitas Taman Lingkungan Asrama", p: "Siswa memetik daun/bunga hias secara sembarangan dan menginjak rumput taman asrama saat berlarian.", s: "Memberikan edukasi cinta lingkungan (Eco-Social Work) dan menugaskan siswa merawat serta menyiram tanaman hias sebagai bentuk pemulihan." },
      { label: "Opsi 43: Kurang Tertib Saat Kegiatan Makan Malam Bersama & Doa Bersama", p: "Siswa langsung menyantap makanan sebelum aba-aba doa makan bersama dipimpin oleh petugas piket ruang makan.", s: "Membiasakan disiplin menunggu seluruh teman duduk rapi, memimpin doa makan bersama dengan khidmat, dan melatih kesabaran diri." },
      { label: "Opsi 44: Mengeluh Berlebihan Terhadap Menu Makanan dan Fasilitas Asrama", p: "Siswa sering melontarkan keluhan bernada negatif di depan teman-temannya terkait menu sayur atau fasilitas asrama yang memicu suasana kurang bersyukur.", s: "Melakukan konseling rasa syukur (Gratitude Reframing) sekaligus menyediakan kotak saran konstruktif untuk peningkatan layanan dapur asrama." },
      { label: "Opsi 45: Kesulitan Beradaptasi bagi Siswa Baru Pindahan / Gelombang Baru", p: "Siswa baru tampak canggung, belum memahami alur rutinitas asrama, dan selalu berjalan sendirian.", s: "Menunjuk Kakak Pendamping Sebaya (Peer Buddy) yang ramah di kamarnya untuk mengenalkan seluruh rutinitas dan teman-teman asrama." },
      { label: "Opsi 46: Perselisihan Saat Bermain Olahraga Sore (Kurang Sportif)", p: "Permainan sepak bola/voli sore berubah menjadi adu mulut karena siswa tidak terima timnya mengalami kekalahan.", s: "Menjadi wasit pendamping permainan sore, menanamkan nilai sportivitas olahraga (menang tidak sombong, kalah tetap bersalaman), dan pendinginan emosi." },
      { label: "Opsi 47: Tidak Menepati Janji Waktu Pengembalian Barang Pinjaman", p: "Siswa meminjam buku atau pakaian olahraga teman namun berhari-hari tidak dikembalikan hingga pemiliknya kesal.", s: "Membimbing etika meminjam barang (izin di awal, merawat barang, dan mengembalikan tepat waktu dalam kondisi bersih)." },
      { label: "Opsi 48: Kecemburuan Sosial Akibat Perbedaan Kiriman Barang saat Jam Besuk", p: "Siswa yang jarang dikunjungi orang tua merasa sedih melihat teman sekamarnya membawa banyak makanan saat hari besuk.", s: "Menerapkan budaya 'Berbagi Berkah Kunjungan' di mana makanan bawaan dinikmati bersama di ruang tengah serta memberikan perhatian hangat ekstra." },
      { label: "Opsi 49: Kurang Disiplin Mengikuti Apel Malam & Evaluasi Harian Asrama", p: "Siswa datang terlambat dengan pakaian kurang rapi saat lonceng apel malam dan evaluasi harian pengasuhan dibunyikan.", s: "Menegakkan ketepatan waktu apel malam sebagai forum refleksi harian, apresiasi pencapaian siswa, dan doa malam bersama." },
      { label: "Opsi 50: Sikap Pasif dalam Musyawarah Pemilihan Pengurus Kamar Asrama", p: "Siswa enggan memberikan suara atau menolak dicalonkan menjadi pengurus kamar karena takut memikul tanggung jawab.", s: "Memberikan edukasi demokrasi kecil dan kepemimpinan pemuda di asrama bahwa setiap siswa memiliki potensi memimpin dan melayani." }
    ]
  },
  "4": {
    judul: "BIMBINGAN SPIRITUAL DAN EMOSIONAL",
    scenarios: [
      { label: "Opsi 1: Ledakan Emosi (Tantrum/Meltdown)", p: "Siswa mengalami disregulasi emosi berat berupa ledakan amarah, menangis histeris, atau agresivitas saat keinginannya tidak terpenuhi.", s: "Menerapkan teknik De-eskalasi Krisis, memberikan 'Time-Out' atau 'Safe Space', dilanjutkan dengan Anger Management Training dan mindfulness pasca-krisis." },
      { label: "Opsi 2: Kecemasan berlebih (Anxiety) menjelang ujian", p: "Siswa menunjukkan keluhan fisik (pusing, sakit perut) dan kecemasan hebat akibat ketakutan berlebihan akan kegagalan akademik.", s: "Melatih teknik relaksasi napas dalam (Progressive Muscle Relaxation), psikoedukasi pengolahan cemas, dan restrukturisasi kognitif." },
      { label: "Opsi 3: Kesedihan mendalam / trauma keluarga", p: "Siswa sering melamun, menangis di malam hari, dan menunjukkan tanda-tanda depresi ringan akibat kehilangan atau trauma keluarga.", s: "Melakukan konseling duka cita/trauma sensitif (Grief & Trauma-Informed Counseling) serta memfasilitasi ekspresi emosi melalui media katarsis lukis/tulisan." },
      { label: "Opsi 4: Krisis kepercayaan diri (Low Self-Esteem)", p: "Siswa selalu menganggap dirinya tidak berharga, meremehkan potensi pribadi, dan takut mencoba hal baru di depan teman-teman.", s: "Menggunakan teknik afirmasi positif, pemetaan kekuatan diri (Strengths-Based Perspective), dan pemberian peran keberhasilan bertahap." },
      { label: "Opsi 5: Pelaksanaan ibadah sebatas formalitas", p: "Siswa menjalankan kegiatan ibadah secara formalitas tanpa ada penghayatan dan pemahaman nilai keagamaan dalam kehidupan sehari-hari.", s: "Menyelenggarakan kajian/pembinaan spiritual interaktif berbasis diskusi kisah inspiratif dan tadabur makna untuk menumbuhkan kesadaran spiritual." },
      { label: "Opsi 6: Perilaku meluapkan stres fisik (Self-Harm ringan)", p: "Siswa mengekspresikan stres emosional dengan memukul dinding, membenturkan kepala, atau memetik kulit hingga terluka.", s: "Melakukan intervensi krisis keselamatan segera, memberikan pertolongan pertama emosional, dan melatih teknik Dialectical Behavior Therapy (DBT) distress tolerance." },
      { label: "Opsi 7: Kecemburuan & rasa iri antar sesama siswa", p: "Siswa menunjukkan rasa cemburu berlebihan terhadap perhatian pengasuh kepada teman lain yang diekspresikan lewat sindiran atau perilaku pasif-agresif.", s: "Memberikan pemahaman akan kesetaraan kasih sayang pengasuh melalui konseling individu dan memfasilitasi penguatan ikatan persaudaraan asrama." },
      { label: "Opsi 8: Ketakutan/Fobia lingkungan (Gelap/Sepi)", p: "Siswa mengalami fobia atau ketakutan berlebihan terhadap suasana gelap, ruang tertutup, atau kondisi sepi di lingkungan asrama.", s: "Menerapkan teknik desensitisasi sistematis secara bertahap yang didampingi dengan latihan pengelolaan rasa aman dan kontrol napas." },
      { label: "Opsi 9: Rendahnya empati terhadap kemalangan teman", p: "Siswa cenderung bersikap acuh tak acuh, menertawakan, atau kurang memiliki rasa empati saat melihat kawan asrama sedang tertimpa musibah.", s: "Melakukan pembinaan empati melalui permainan peran (Role Playing) dan mengajak siswa terlibat langsung dalam aksi kepedulian sosial asrama." },
      { label: "Opsi 10: Perubahan suasana hati ekstrem (Mood Swing)", p: "Siswa mengalami fluktuasi suasana hati yang drastis dari sangat gembira menjadi sangat murung tanpa alasan jelas yang mengganggu aktivitasnya.", s: "Mendampingi pembuatan jurnal suasana hati (Mood Tracker), melatih stabilitas emosi, serta mengkonsultasikan ke layanan psikologi jika diperlukan." },
      { label: "Opsi 11: Kecemasan berpisah saat keluarga berkunjung", p: "Siswa mengalami guncangan emosional dan menangis histeris setiap kali jam besuk orang tua/keluarga berakhir.", s: "Memberikan penguatan regulasi emosi perpisahan (Separation Anxiety Support), pemahaman tujuan pendidikan, serta hiburan kebersamaan teman." },
      { label: "Opsi 12: Perasaan kesepian di tengah keramaian", p: "Siswa merasa tidak ada yang memahami perasaannya meskipun dikelilingi oleh puluhan kawan asrama.", s: "Melakukan konseling relasional mendalam serta menghubungkan siswa dengan kegiatan minat berbakat yang mempertemukannya dengan kawan sefrekuensi." },
      { label: "Opsi 13: Perilaku perfeksionisme ekstrem", p: "Siswa merasa sangat tertekan jika ada sedikit cela dalam tugasnya dan marah besar pada diri sendiri jika tidak sempurna.", s: "Menggunakan pendekatan CBT untuk meredakan pola pikir dikotomi (All-or-Nothing Thinking) serta belajar menerima ketidaksempurnaan sebagai proses." },
      { label: "Opsi 14: Rasa bersalah berlebihan atas kesalahan lalu", p: "Siswa sering terpaku pada kesalahan masa lalunya sehingga merasa tidak layak mendapatkan kebahagiaan atau prestasi baru.", s: "Mengaplikasikan konseling penerimaan diri (Self-Compassion Therapy) dan pengampunan spiritual untuk membuka lembaran baru kehidupan." },
      { label: "Opsi 15: Ketakutan akan masa depan & karir", p: "Siswa merasa cemas akan nasib pendidikan dan pekerjaannya setelah lulus dari Sekolah Rakyat kelak.", s: "Menyelenggarakan sesi bimbingan karir dan perencanaan hidup (Life-Planning Session) untuk memetakan langkah konkret secara optimis." },
      { label: "Opsi 16: Apatisme emosional (Ekspresi datar)", p: "Siswa tidak menunjukkan respon emosi gembira, sedih, maupun antusias terhadap stimulasi aktivitas asrama.", s: "Melakukan wawancara klinis ringan untuk deteksi awal anhedonia/depresi serta memberikan stimulasi sensorik-afektif yang variatif." },
      { label: "Opsi 17: Penurunan keimanan akibat pengaruh negatif", p: "Siswa mengekspresikan keraguan akan nilai keagamaan setelah terpengaruh tontonan media sosial atau obrolan luar.", s: "Menyediakan ruang dialog spiritual yang terbuka, objektif, dan bernalar tanpa penghakiman (Non-Judgmental Spiritual Counseling)." },
      { label: "Opsi 18: Kebiasaan memendam amarah (Suppression)", p: "Siswa selalu berpura-pura baik-baik saja di depan umum padahal menyimpan amarah besar yang rentan meledak sewaktu-waktu.", s: "Melatih katarsis emosi yang aman (Journaling, ekspresi seni/olahraga) dan teknik penyampaian perasaan jujur secara bertahap." },
      { label: "Opsi 19: Ketidakmampuan mengolah rasa kecewa", p: "Siswa langsung putus asa dan merajuk tidak mau keluar kamar ketika mengalami kekalahan dalam perlombaan asrama.", s: "Memberikan edukasi Resiliensi Emosional (Emotional Resilience) bahwa kegagalan adalah umpan balik pembelajaran yang berharga." },
      { label: "Opsi 20: Tertekan oleh ekspektasi tinggi pribadi", p: "Siswa menetapkan target yang sangat tidak realistis bagi dirinya dan mengalami krisis panik saat tidak mencapainya.", s: "Membimbing pembuatan SMART Goals yang rasional dan terukur serta penataan ekspektasi diri yang sehat." },
      { label: "Opsi 21: Mimpi Buruk Berulang & Gangguan Tidur Malam (Insomnia Emosional)", p: "Siswa sering terbangun tengah malam dengan keringat dingin karena mimpi buruk dan takut untuk kembali memejamkan mata.", s: "Memberikan pendampingan ketenangan malam (Nighttime Grounding), membimbing dzikir/doa pelindung sebelum tidur, dan menciptakan suasana kamar yang aman." },
      { label: "Opsi 22: Menangis Tanpa Sebab Jelas Saat Malam Hari di Asrama", p: "Siswa sering terdengar terisak pelan di balik selimut saat lampu kamar dimatikan karena memikirkan kondisi orang tuanya di rumah.", s: "Melakukan sesi mendengarkan empatik secara privat (Active Listening), memvalidasi rasa rindu anak, dan mengajak anak mendoakan kebaikan orang tua." },
      { label: "Opsi 23: Perasaan Terbuang / Merasa Tidak Disayang Keluarga", p: "Siswa memiliki persepsi keliru bahwa dirinya dimasukkan ke asrama Sekolah Rakyat karena orang tuanya ingin membuangnya.", s: "Melakukan restrukturisasi kognitif (Cognitive Reframing) bahwa keberadaan di Sekolah Rakyat adalah bukti kasih sayang besar orang tua demi masa depan anak yang sukses." },
      { label: "Opsi 24: Malu & Minder Terhadap Kondisi Ekonomi Keluarga", p: "Siswa menutup diri dan merasa rendah diri saat teman-temannya bercerita tentang pekerjaan atau rumah orang tua mereka.", s: "Menerapkan konseling penguatan harga diri (Self-Worth Counseling) dan menanamkan nilai bahwa kemuliaan seseorang ditentukan oleh akhlak dan ketekunan belajarnya." },
      { label: "Opsi 25: Mudah Tersinggung & Sensitif Terhadap Masukan/Teguran Halus", p: "Siswa langsung menangis atau murung berjam-jam hanya karena diingatkan secara halus oleh pengasuh maupun teman.", s: "Melatih ketangguhan mental (Emotional Hardiness) dalam membedakan kritik membangun (konstruktif) dengan penolakan pribadi." },
      { label: "Opsi 26: Ketakutan Berlebihan Saat Hujan Deras & Petir di Asrama (Astraphobia)", p: "Siswa mengalami kepanikan hebat, menutup telinga, dan bergetar ketakutan saat turun hujan deras disertai suara petir.", s: "Mendampingi siswa di ruang yang tenang, mengajarkan teknik pernapasan 4-7-8, serta membimbing doa saat turun hujan untuk menenangkan hati." },
      { label: "Opsi 27: Kesedihan Akibat Tidak Dikunjungi Orang Tua Saat Jadwal Besuk", p: "Siswa tampak murung di sudut kamar karena orang tuanya berhalangan hadir pada hari kunjungan keluarga akibat kendala jarak/biaya.", s: "Memfasilitasi panggilan video (Video Call) dengan orang tua di ruang wali asuh serta mengajak siswa mengikuti kegiatan rekreasi bersama pengasuh." },
      { label: "Opsi 28: Kehilangan Semangat Hidup & Putus Asa Menghadapi Masalah", p: "Siswa melontarkan kalimat keputusasaan dan merasa segala usahanya di sekolah maupun asrama tidak ada gunanya.", s: "Melakukan intervensi Hope Therapy (Terapi Harapan) dan Logotherapy untuk menemukan kembali makna hidup serta target kecil yang membanggakan." },
      { label: "Opsi 29: Reaksi Panik Saat Mendengar Suara Keras / Bentakan (Trauma Masa Lalu)", p: "Siswa langsung membeku (freeze) dan gemetar saat mendengar suara pintu tertutup keras atau nada bicara tinggi akibat riwayat trauma masa kecil.", s: "Menerapkan pendekatan Trauma-Informed Care di seluruh lini pengasuhan dengan menjamin komunikasi lembut tanpa kekerasan verbal di asrama." },
      { label: "Opsi 30: Sulit Memaafkan Diri Sendiri & Orang Lain (Memendam Dendam)", p: "Siswa masih menyimpan kemarahan mendalam terhadap kawan atau anggota keluarga yang pernah menyakitinya di masa lalu.", s: "Membimbing terapi pemaafan (Forgiveness Therapy) dan muhasabah spiritual untuk melepaskan beban emosi negatif demi ketenangan batin." },
      { label: "Opsi 31: Kecemasan Berlebih Terhadap Kesehatan Anggota Keluarga di Rumah", p: "Siswa tidak fokus belajar dan terus menangis karena memikirkan ibunya yang sedang sakit di kampung halaman.", s: "Menghubungi pihak keluarga untuk memastikan kabar terkini, memfasilitasi doa kesembuhan bersama di musala asrama, dan menenangkan pikiran siswa." },
      { label: "Opsi 32: Merasa Terasing karena Perbedaan Logat Bahasa atau Budaya", p: "Siswa merasa cemas berbicara karena takut logat bahasa daerahnya ditertawakan oleh teman-teman asrama.", s: "Memberikan penguatan kebanggaan identitas budaya dan mengedukasi seluruh siswa bahwa keberagaman logat adalah kekayaan bangsa." },
      { label: "Opsi 33: Ketergantungan Emosional Berlebih pada Satu Figur Teman/Pengasuh", p: "Siswa mengalami kecemasan hebat dan menolak beraktivitas jika sahabat dekatnya atau wali asuh favoritnya sedang tidak bertugas.", s: "Membangun jejaring kelekatan sosial yang lebih luas (Broadening Social Support) agar siswa merasa aman berinteraksi dengan seluruh warga asrama." },
      { label: "Opsi 34: Kegelisahan & Tidak Tenang Saat Duduk Berdzikir/Berdoa", p: "Siswa tampak gelisah, terus bergerak, dan sulit merasakan ketenangan batin saat sesi dzikir dan doa bersama seusai shalat.", s: "Melatih teknik Mindfulness Spiritual (kesadaran penuh dalam berdoa) dengan memandu penghayatan arti setiap kalimat doa secara perlahan." },
      { label: "Opsi 35: Perilaku Menarik Diri Secara Tiba-tiba (Social Withdrawal)", p: "Siswa yang biasanya ceria mendadak menjadi sangat pendiam, menghindari tatapan mata, dan enggan berkumpul selama beberapa hari.", s: "Melakukan pendekatan konseling proaktif secara privat untuk menggali permasalahan tersembunyi (bullying/masalah keluarga) dengan jaminan kerahasiaan." },
      { label: "Opsi 36: Marah & Membanting Barang Saat Kalah Bermain/Berlomba", p: "Siswa melampiaskan kekesalan dengan melempar botol atau membanting pintu kamar ketika mengalami kekalahan permainan.", s: "Melatih teknik jeda impuls (Stop-Think-Act) dan penyaluran energi fisik secara sehat sebelum merespon situasi yang mengecewakan." },
      { label: "Opsi 37: Krisis Identitas Remaja & Kebingungan Peran Diri", p: "Siswa remaja menunjukkan kebingungan jati diri, mudah goyah prinsip, dan mencari pengakuan dengan cara yang kurang tepat.", s: "Menyelenggarakan sesi mentoring pengembangan jati diri berbasis kekuatan karakter (Character Strengths) dan teladan tokoh inspiratif." },
      { label: "Opsi 38: Ketakutan Berbicara dengan Figur Otoritas (Guru/Direktur/Pengasuh)", p: "Siswa selalu bersembunyi di belakang teman dan berkeringat dingin setiap kali dipanggil berbicara oleh guru atau pimpinan.", s: "Menciptakan interaksi hangat dan ramah dari wali asuh untuk mengikis ketakutan terhadap figur dewasa serta melatih komunikasi bertahap." },
      { label: "Opsi 39: Rasa Bersalah karena Belum Bisa Membanggakan Orang Tua", p: "Siswa menangis saat menerima nilai rapor karena merasa belum mampu membalas perjuangan orang tuanya.", s: "Memberikan apresiasi atas proses perjuangan siswa, menguatkan motivasi bangkit kembali, dan memediasi komunikasi suportif dengan orang tua." },
      { label: "Opsi 40: Kejenuhan Rutinitas Asrama (Cabin Fever / Kebosanan Kronis)", p: "Siswa mengeluh jenuh dengan rutinitas harian asrama yang berulang dari pagi hingga malam sehingga tampak lesu.", s: "Menyelenggarakan variasi kegiatan rekreatif akhir pekan (malam keakraban, nonton film edukatif bersama, berkebun, atau kreasi seni) untuk menyegarkan suasana hati." },
      { label: "Opsi 41: Kurang Khusyuk & Tergesa-gesa dalam Melaksanakan Shalat", p: "Siswa melakukan gerakan shalat terlalu cepat tanpa tuma'ninah karena ingin segera kembali bermain.", s: "Memberikan bimbingan praktik ibadah tuma'ninah dan menghayati shalat sebagai waktu istirahat jiwa yang menenangkan." },
      { label: "Opsi 42: Kecemasan Menghadapi Perubahan Fisik Masa Pubertas", p: "Siswa merasa malu, canggung, dan gelisah menghadapi perubahan suara, jerawat, atau pertumbuhan fisik masa pubertas remaja.", s: "Memberikan psikoedukasi kesehatan reproduksi dan psikologi perkembangan remaja secara santun, ilmiah, dan menenangkan." },
      { label: "Opsi 43: Perasaan Tidak Adil dalam Pembagian Perhatian di Kamar", p: "Siswa merasa pendapatnya jarang didengar oleh teman sekamar sehingga memendam rasa kecewa.", s: "Mengadakan forum 'Lingkar Suara Kamar' mingguan di mana setiap siswa mendapat giliran berbicara tanpa dipotong untuk menyampaikan perasaannya." },
      { label: "Opsi 44: Kesedihan Mendalam Saat Berpisah dengan Teman yang Pindah/Lulus", p: "Siswa mengalami kesedihan berkepanjangan dan kehilangan motivasi setelah sahabat dekatnya tidak lagi satu kamar.", s: "Memfasilitasi penyusunan buku kenangan persahabatan dan membimbing adaptasi membangun relasi positif dengan teman sekamar yang baru." },
      { label: "Opsi 45: Stres Akibat Tekanan Sebaya (Peer Pressure) di Lingkungan Sekolah", p: "Siswa mengalami tekanan batin karena merasa harus mengikuti gaya pergaulan teman-teman tertentu agar diterima.", s: "Melakukan konseling keaslian diri (Authenticity) dan ketegasan asertif bahwa pertemanan yang sehat menerima diri apa adanya." },
      { label: "Opsi 46: Ketidakmampuan Mengungkapkan Rasa Sayang & Terima Kasih", p: "Siswa tampak kaku dan gengsi mengucapkan terima kasih kepada pengasuh maupun orang tua meskipun sebenarnya sangat peduli.", s: "Melatih ekspresi afeksi positif melalui terapi menulis surat terima kasih (Gratitude Letter) untuk orang tua dan sahabat asrama." },
      { label: "Opsi 47: Mudah Panik Saat Menghadapi Situasi Darurat Kecil", p: "Siswa langsung berteriak panik dan menangis ketika listrik asrama padam sesaat atau ada barang yang terjatuh.", s: "Melatih keterampilan ketenangan darurat (Calmness Drill), menyediakan senter darurat di tiap kamar, dan membimbing zikir penenang hati." },
      { label: "Opsi 48: Sikap Pesimis Menghadapi Perlombaan atau Seleksi Sekolah", p: "Siswa sudah merasa pasti kalah sebelum mengikuti seleksi lomba akademik/olahraga mewakili Sekolah Rakyat.", s: "Memberikan bimbingan mental juara (Positive Self-Talk & Visualization) dan menekankan keberanian tampil sebagai kemenangan utama." },
      { label: "Opsi 49: Kelelahan Emosional Akibat Menjadi Tempat Curhat Banyak Teman", p: "Siswa yang berempati tinggi tampak kelelahan secara mental karena terlalu banyak menampung beban cerita masalah teman-temannya.", s: "Mengajarkan batasan emosional yang sehat (Healthy Emotional Boundaries) dan mengarahkan siswa meneruskan masalah berat teman kepada wali asuh." },
      { label: "Opsi 50: Kebutuhan Penguatan Muhasabah & Refleksi Syukur Akhir Pekan", p: "Siswa memerlukan ruang hening untuk mengevaluasi perjalanan perilaku selama sepekan dan memperbarui niat kebaikan.", s: "Memimpin kegiatan Muhasabah Malam Jumat / Renungan Spiritual Akhir Pekan untuk menumbuhkan ketenangan jiwa, rasa syukur, dan tekad perbaikan diri." }
    ]
  },
  "5": {
    judul: "PENDAMPINGAN SISWA BERKEBUTUHAN KHUSUS",
    scenarios: [
      { label: "Opsi 1: Tantrum & sensitivitas sensori (Autisme/ASD)", p: "Siswa dengan spektrum autisme (ASD) mengalami tantrum akibat kepekaan berlebih terhadap suara bising atau perubahan rutinitas mendadak.", s: "Memberikan intervensi sensorik (sensory break), menggunakan jadwal visual (visual schedule), dan menyediakan ruang tenang (calm down corner)." },
      { label: "Opsi 2: Impulsivitas & hiperaktivitas tinggi (ADHD)", p: "Siswa menunjukkan gejolak fisik berlebih, tidak bisa duduk tenang, dan bertindak impulsif tanpa memikirkan bahaya saat jam kegiatan asrama.", s: "Merancang aktivitas penyaluran energi terstruktur (olahraga/gerak), memberikan instruksi singkat beruntun, dan menggunakan penguat positif seketika." },
      { label: "Opsi 3: Hambatan penglihatan (Low Vision)", p: "Siswa mengalami keterbatasan penglihatan yang menyulitkannya berorientasi mobilitas di area asrama dan membaca bahan belajar.", s: "Melakukan penataan lingkungan fisik aman minim hambatan (Orientation & Mobility), menyediakan media baca cetak besar (large print), dan pendamping sebaya." },
      { label: "Opsi 4: Hambatan pendengaran (Tunarungu/Kecenderungan tuli)", p: "Siswa mengalami gangguan pendengaran yang memicu isolasi diri karena kesulitan menangkap instruksi lisan dari pengasuh.", s: "Menggunakan papan komunikasi visual, isyarat bahasa sederhana, memastikan posisi berhadapan langsung saat bicara (lip reading), serta dukungan visual." },
      { label: "Opsi 5: Hambatan motorik & koordinasi (Tunadaksa)", p: "Siswa mengalami keterbatasan koordinasi anggota tubuh untuk melakukan tugas perawatan diri seperti menyingkirkan baju atau makan mandiri.", s: "Memfasilitasi alat bantu adaptif sederhana, melatih terapi okupasi dasar untuk motorik, serta memberikan bantuan proporsional tanpa mematikan kemandirian." },
      { label: "Opsi 6: Hambatan intelektual memahami tata tertib", p: "Siswa dengan hambatan intelektual kesulitan memahami tata tertib asrama yang kompleks dan lambat dalam mempelajari kebiasaan baru.", s: "Menggunakan teknik penyederhanaan instruksi (Task Analysis), penggunaan gambar konkret bertahap, dan pengulangan rutin (drill & practice)." },
      { label: "Opsi 7: Gangguan emosi & perilaku (EBD)", p: "Siswa dengan gangguan emosi dan perilaku mudah tersulut konflik verbal maupun fisik saat berinteraksi di lingkungan inklusif.", s: "Menyusun Behavioral Intervention Plan (BIP), mengidentifikasi pemicu perilaku (Antecedent-Behavior-Consequence), dan pendampingan ekstra intensif." },
      { label: "Opsi 8: Hambatan bicara & komunikasi (Speech Delay)", p: "Siswa mengalami kelambatan bicara berat atau kebiasaan gagap yang membuatnya frustrasi saat menyampaikan keinginan kepada pengasuh.", s: "Menggunakan kartu gambar Augmentative and Alternative Communication (AAC), melatih kesabaran menyimak, dan memberikan ruang ekspresi tanpa tekanan." },
      { label: "Opsi 9: Gangguan pemrosesan sensori (Sensory Processing)", p: "Siswa menolak tekstur makanan tertentu, enggan memakai bahan baju tertentu, atau mencari stimulasi sensori secara berlebihan.", s: "Melakukan konsultasi penyesuaian kebutuhan sensori dasar, menciptakan pilihan pakaian/makanan yang nyaman, serta terapi integrasi sensori mandiri." },
      { label: "Opsi 10: Hambatan integrasi sosial inklusif", p: "Terjadi jarak sosial di mana siswa berkebutuhan khusus sering diabaikan atau belum sepenuhnya diterima dalam permainan bersama kawan asrama.", s: "Menggelar program psikoedukasi empati inklusif bagi seluruh siswa asrama, merancang permainan kelompok inklusif, dan membangun budaya saling menolong." },
      { label: "Opsi 11: Stres akibat transisi rutinitas mendadak", p: "Siswa berkebutuhan khusus cemas luar biasa jika jadwal harian diubah mendadak tanpa ada pemberitahuan sebelumnya.", s: "Memberikan peringatan awal transisi (Advance Warning / First-Then Card) sebelum perubahan aktivitas dilakukan." },
      { label: "Opsi 12: Perilaku gerakan berulang (Stimming)", p: "Siswa melakukan kebiasaan meremas tangan atau mengayunkan tubuh secara terus menerus saat cemas di lingkungan ramai.", s: "Menyediakan alat stimulasi sensori pengganti yang aman (fidget toy/stress ball) serta penciptaan kondisi tenang tanpa kecaman." },
      { label: "Opsi 13: Keterbatasan memproses bahasa kiasan", p: "Siswa menafsirkan kata-kata sindiran atau ungkapan kiasan secara harfiah sehingga membingungkannya.", s: "Membiasakan penggunaan bahasa yang konkrit, lugas, langsung, serta tanpa nada metafora saat memberikan arahan." },
      { label: "Opsi 14: Kelelahan sensori (Sensory Overload)", p: "Siswa menunjukkan tanda kelelahan fisik dan menutup telinga rapat-rapat saat berada di ruang makan asrama yang bising.", s: "Mengarahkan siswa ke area istirahat minim stimulasi (Quiet Area) serta penggunaan penutup telinga peredam bising jika diperlukan." },
      { label: "Opsi 15: Ketergantungan pada media bantuan visual", p: "Siswa tidak dapat memulai langkah persiapan pribadi tanpa melihat urutan foto langkah kerja yang terpasang di dinding.", s: "Mempertahankan penggunaan Papan Panduan Gambar (Visual Schedule Board) dan membimbingnya bertahap menuju kemandirian memori." },
      { label: "Opsi 16: Kesulitan mengukur kekuatan fisik", p: "Siswa sering memeluk atau menepuk kawan terlalu keras tanpa disadari karena keterbatasan persepsi proprioseptif.", s: "Melatih kesadaran tubuh (Body Awareness Exercises) serta memberikan instruksi batas sentuhan fisik yang aman." },
      { label: "Opsi 17: Hambatan melaporkan rasa sakit fisik", p: "Siswa tidak mampu mengekspresikan dengan kata-kata saat merasa demam atau sakit perut hingga keadaannya melemah.", s: "Menggunakan Papan Skala Nyeri Gambar (Wong-Baker FACES) dan inspeksi kondisi fisik harian oleh tim pengasuh." },
      { label: "Opsi 18: Kecemasan pada cahaya atau lampu pijar", p: "Siswa gelisah dan menolak masuk ruang belajar yang menggunakan lampu penerangan sangat terang.", s: "Mengatur pencahayaan hangat (warm/soft lighting) dan memfasilitasi posisi duduk yang tidak silau bagi kenyamanan mata siswa." },
      { label: "Opsi 19: Kebutuhan pendampingan navigasi lokasi baru", p: "Siswa sangat kebingungan dan takut tersesat ketika diajak ke gedung atau ruang aktivitas baru di Sekolah Rakyat.", s: "Melakukan orientasi lokasi pra-kegiatan bersama wali asuh serta penggunaan tanda penunjuk jalan bergambar warna terang." },
      { label: "Opsi 20: Kesulitan dalam kontak mata dan sapaan sosial", p: "Siswa selalu menunduk menghindari kontak mata dan tidak merespon ketika disapa oleh teman atau tamu asrama.", s: "Melatih keterampilan kontak sosial secara perlahan (Social Stories) tanpa paksaan keras, menghargai setiap respon kecil yang diberikan." },
      { label: "Opsi 21: Kesulitan Mengancingkan Seragam & Memakai Sepatu (Dispraksia Motorik Halus)", p: "Siswa ABK dengan hambatan koordinasi motorik halus (dispraksia) membutuhkan waktu sangat lama untuk mengancingkan kemeja seragam dan memakai sepatu.", s: "Memodifikasi kancing/perekat velcro yang ramah aksesibilitas, melatih terapi okupasi menjepit dan mengancing secara bertahap, serta memberi waktu persiapan lebih awal." },
      { label: "Opsi 22: Disleksia Berat (Terbalik Membaca Huruf b-d / p-q Saat Belajar Malam)", p: "Siswa mengalami disleksia sehingga sering terbalik mengenali huruf serupa dan merasa frustrasi saat membaca buku teks di asrama.", s: "Menggunakan penggaris baca berwarna (reading strip), huruf timbul tekstur pasir (tactile letters), dan pendampingan baca individual yang sabar." },
      { label: "Opsi 23: Ekolalia (Mengulang Kata-Kata Tanpa Memahami Konteks Instruksi)", p: "Siswa dengan hambatan komunikasi hanya mengulangi kalimat terakhir yang diucapkan wali asuh (ekolalia) tanpa menjalankan instruksi tersebut.", s: "Menggunakan kalimat instruksi pendek satu tahap disertai peragaan visual langsung (Modeling + Visual Cue) untuk memastikan pemahaman." },
      { label: "Opsi 24: Penolakan Makanan Akibat Sensitivitas Tekstur & Warna (Food Selectivity ABK)", p: "Siswa berkebutuhan khusus menolak makan nasi lembek atau lauk berkuah karena hipersensitivitas sensori oral di ruang makan asrama.", s: "Berkoordinasi dengan juru masak asrama untuk menyajikan tekstur makanan kering/terpisah yang tetap bergizi seimbang sesuai profil sensori anak." },
      { label: "Opsi 25: Perilaku Wandering / Elopement (Berjalan Keluar Area Tanpa Sadar Bahaya)", p: "Siswa dengan hambatan perkembangan intelektual sering berjalan keluar kamar/gedung asrama sendirian karena tertarik melihat objek di luar.", s: "Memasang bel penanda pintu, menempatkan kamar siswa di dekat pos pantau wali asuh, serta menerapkan pendampingan melekat (Shadow Buddy)." },
      { label: "Opsi 26: Sensitivitas Label & Jahitan Kerah Baju Seragam (Tactile Defensiveness)", p: "Siswa ABK menangis dan terus menarik-narik kerah baju seragam sekolahnya karena merasa gatal/perih terkena label kain kerah.", s: "Menggunting label kain yang kasar pada bagian dalam kerah seragam dan melapisi dengan kain katun lembut agar siswa nyaman belajar." },
      { label: "Opsi 27: Kesulitan Memahami Konsep Waktu & Durasi Kegiatan (Time Blindness)", p: "Siswa dengan ADHD/ASD tidak memahami arti '10 menit lagi' sehingga marah saat diminta mengakhiri waktu istirahat/bermain.", s: "Menggunakan jam pasir visual atau Time Timer berwarna merah yang memperlihatkan sisa waktu secara konkret di meja siswa." },
      { label: "Opsi 28: Hambatan Mengontrol Volume Suara Saat Berbicara di Kamar", p: "Siswa berbicara dengan suara sangat keras seperti berteriak meskipun berada di ruang tertutup atau pada jam tenang malam.", s: "Menggunakan Kartu Pengukur Suara Visual (Voice Volume Meter 1-5) untuk memberi isyarat lembut kapan harus menggunakan suara bisik atau suara normal." },
      { label: "Opsi 29: Kebutuhan Pendampingan Penggunaan Toilet & Kebersihan Diri (Toilet Training ABK)", p: "Siswa dengan hambatan perkembangan masih memerlukan pengingat terjadwal dan panduan urutan membersihkan diri di kamar mandi.", s: "Menempelkan poster urutan aktivitas toilet bergambar (Pictogram Toilet Routine) yang tahan air di dinding kamar mandi dan menjadwalkan waktu ke toilet." },
      { label: "Opsi 30: Kecemasan Terhadap Suara Peluit, Bel Sekolah, atau Sirine", p: "Siswa mengalami kepanikan sensori auditori setiap kali bel pergantian jam atau peluit apel asrama dibunyikan dengan nyaring.", s: "Memberikan peringatan 2 menit sebelum bel berbunyi dan memfasilitasi penggunaan pelindung telinga (earmuff) saat apel di lapangan." },
      { label: "Opsi 31: Kesulitan Mengikuti Gerakan Baris-Berbaris & Senam (Koordinasi Gross Motor)", p: "Siswa mengalami hambatan menyelaraskan gerakan tangan dan kaki kanan-kiri saat kegiatan PBB upacara maupun senam pagi.", s: "Memberikan pita penanda warna di pergelangan tangan kanan, menempatkan siswa di barisan yang nyaman, dan mengapresiasi setiap usaha geraknya." },
      { label: "Opsi 32: Fiksasi / Obsesi Berlebihan pada Satu Topik atau Benda Tertentu", p: "Siswa terus-menerus membicarakan satu topik spesifik (misal jadwal kereta/peta) hingga kesulitan mengalihkan perhatian ke tugas belajar.", s: "Mengintegrasikan topik minat khusus siswa (Special Interest) sebagai jembatan contoh soal belajar dan menetapkan waktu khusus untuk membahas topik favoritnya." },
      { label: "Opsi 33: Hambatan Memahami Ekspresi Wajah & Bahasa Tubuh Teman Sebaya", p: "Siswa tidak menyadari ketika temannya sedang sedih atau lelah sehingga terus mengajak bercanda di waktu yang kurang tepat.", s: "Melakukan latihan pengenalan kartu ekspresi emosi wajah (Emotion Flashcards) dan bimbingan membaca situasi sosial sederhana." },
      { label: "Opsi 34: Kelelahan Fisik Cepat pada Siswa dengan Hambatan Mobilitas/Postur", p: "Siswa tunadaksa ringan cepat mengalami pegal punggung dan kelelahan kaki saat harus berjalan jauh dari asrama menuju ruang kelas.", s: "Menyediakan kursi belajar ergonomis dengan bantalan penopang, mengatur penempatan kamar di lantai dasar, dan memberi jeda istirahat jalan." },
      { label: "Opsi 35: Kesulitan Mengingat Urutan Mencuci Pakaian dan Menata Lemari", p: "Siswa lambat belajar (slow learner/tunagrahita ringan) sering melewatkan tahap membilas sabun saat mencuci pakaian di asrama.", s: "Mendampingi dengan metode Forward Chaining (membimbing tahap 1 hingga tuntas lalu lanjut tahap 2) disertai stiker urutan bergambar di ruang cuci." },
      { label: "Opsi 36: Gangguan Konsentrasi Akibat Stimulasi Visual Berlebih di Ruang Belajar", p: "Siswa ADHD sangat mudah teralihkan perhatiannya oleh hiasan dinding atau lalu-lalang teman di jendela ruang belajar asrama.", s: "Menempatkan meja belajar siswa menghadap dinding polos yang tenang (Low-Stimulation Study Desk) di barisan depan dekat wali asuh." },
      { label: "Opsi 37: Hambatan Mengelola Uang Saku & Menghitung Kembalian Belanja", p: "Siswa dengan hambatan intelektual kesulitan membedakan nilai pecahan uang dan menghitung kembalian saat berbelanja di koperasi.", s: "Melakukan simulasi belanja menggunakan uang mainan di asrama serta menyiapkan dompet sekat per nominal uang harian." },
      { label: "Opsi 38: Frustrasi Saat Mengalami Perubahan Tempat Duduk atau Kamar", p: "Siswa spektrum autisme menolak masuk kamar karena posisi ranjang atau meja belajarnya digeser saat kerja bakti.", s: "Menjaga konsistensi tata letak area pribadi siswa ABK dan melibatkan siswa secara langsung jika akan dilakukan penataan ulang kamar." },
      { label: "Opsi 39: Risiko Tersedak karena Makan Terlalu Cepat (Impulsivitas Oral)", p: "Siswa memasukkan suapan nasi terlalu besar dan tergesa-gesa tanpa dikunyah sempurna saat jam makan asrama.", s: "Mendampingi siswa di meja makan, menggunakan sendok ukuran sedang, serta membimbing irama mengunyah pelan dan minum air putih di sela makan." },
      { label: "Opsi 40: Ketakutan Terhadap Pemeriksaan Medis / Alat Kesehatan di UKS", p: "Siswa ABK meronta dan ketakutan saat petugas kesehatan hendak mengukur suhu tubuh dengan termometer atau memeriksa tensi.", s: "Melakukan desensitisasi dengan memperagakan alat medis pada boneka atau tangan wali asuh terlebih dahulu sambil bercerita dengan tenang." },
      { label: "Opsi 41: Kesulitan Memahami Aturan Permainan Kelompok di Lapangan", p: "Siswa ingin ikut bermain bola/permainan tradisional bersama teman asrama namun bingung memahami aturan giliran dan batas garis.", s: "Memodifikasi aturan permainan menjadi lebih sederhana dan inklusif serta menunjuk satu teman pendamping (Peer Facilitator) di lapangan." },
      { label: "Opsi 42: Perilaku Menggigit Kuku atau Kerah Baju Saat Cemas (Oral Seeking)", p: "Siswa sering menggigit kuku jari hingga luka atau mengunyah ujung kerah seragam saat menghadapi tugas sulit.", s: "Memberikan bimbingan relaksasi tangan (meremas bola spons lembut) dan menyediakan camilan renyah sehat saat jam istirahat." },
      { label: "Opsi 43: Hambatan Menulis Cepat Saat Mencatat Dikte Pelajaran", p: "Siswa dengan hambatan motorik halus tertinggal jauh saat harus menyalin catatan dari papan tulis atau dikte lisan.", s: "Memfasilitasi fotokopi ringkasan materi cetak dengan huruf jelas dan melatih siswa menandai poin penting menggunakan stabilo warna." },
      { label: "Opsi 44: Kebutuhan Waktu Tenang Pasca Pulang Sekolah (Decompression Time)", p: "Siswa ABK tampak sangat rewel dan mudah marah setibanya di asrama pukul 14.00 WIB akibat kelelahan berinteraksi seharian di sekolah.", s: "Memberikan waktu istirahat hening 30 menit di kamar (Sensory Decompression) sebelum mengajak siswa mengikuti kegiatan asrama sore." },
      { label: "Opsi 45: Kurang Peka Terhadap Cuaca Dingin atau Panas (Interoception)", p: "Siswa tidak memakai jaket saat udara malam dingin atau tetap memakai jaket tebal di siang terik hingga berkeringat berlebih.", s: "Membimbing kesadaran sinyal tubuh (Interoceptive Awareness) dan memandu pemilihan pakaian yang sesuai dengan kondisi cuaca harian." },
      { label: "Opsi 46: Hambatan Berkomunikasi Saat Membutuhkan Bantuan Darurat", p: "Siswa dengan hambatan bicara memilih menangis di pojok lorong ketika kehilangan barang karena bingung cara melapor ke pengasuh.", s: "Membekali siswa dengan Kartu Bantuan Darurat Bergambar (Help Card) di saku seragam yang dapat langsung ditunjukkan kepada wali asuh." },
      { label: "Opsi 47: Kesulitan Berbagi Barang Pribadi atau Menerima Giliran", p: "Siswa marah besar ketika alat gambarnya tersentuh teman atau ketika harus menunggu giliran menggunakan komputer.", s: "Menggunakan metode Social Story tentang berbagi dan menunggu giliran serta membuat papan daftar antrean nama yang jelas." },
      { label: "Opsi 48: Gangguan Tidur Malam pada Siswa dengan Hiperaktivitas", p: "Siswa masih berenergi tinggi dan berpindah-pindah tempat tidur saat jam tidur malam asrama.", s: "Menerapkan rutinitas relaksasi malam (peregangan otot ringan, pencahayaan redup, dan selimut berbeban nyaman) 45 menit sebelum jam tidur." },
      { label: "Opsi 49: Kolaborasi Penyusunan Program Pembelajaran Individual (PPI / IEP) Asrama", p: "Diperlukan sinkronisasi antara target bimbingan belajar di sekolah dengan target pembinaan kemandirian ABK di asrama.", s: "Melaksanakan rapat kasus (Case Conference) bersama Guru Pembimbing Khusus (GPK) dan orang tua untuk menyusun dokumen PPI/IEP terpadu." },
      { label: "Opsi 50: Penguatan Kemandirian Vokasional Sederhana bagi Siswa ABK", p: "Siswa berkebutuhan khusus membutuhkan pelatihan keterampilan praktis (merapikan tanaman, melipat rapi, kerajinan tangan) untuk menumbuhkan kebanggaan diri.", s: "Membimbing praktik keterampilan vokasional harian secara terstruktur di asrama dan memamerkan hasil karya siswa pada papan apresiasi." }
    ]
  },
  "6": {
    judul: "PELAKSANAAN TUGAS KEDINASAN LAINNYA SESUAI PENUGASAN DIREKTUR / PIMPINAN",
    scenarios: [
      { label: "Opsi 1: Pelatihan Modul 7 - Pencatatan & Pelaporan Kasus Peserta Didik (Pusdiklatbangprof 2026)", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Pelatihan Modul 7 Pencatatan dan Pelaporan Kasus guna menstandarisasi tata kelola pendokumentasian temuan, aduan, serta eskalasi pelaporan kasus peserta didik asrama ke Satgas Sekolah Rakyat secara objektif dan rahasia.", s: "Mengikuti sesi pelatihan secara aktif, menguasai prinsip objektivitas dan kerahasiaan anak, menerapkan pisau analisis 5W+1H untuk membedakan fakta vs opini, serta mempraktikkan pengisian Formulir Catatan Penanganan Kasus dan alur pelaporan ke Satgas Sekolah Rakyat (Satgas SR)." },
      { label: "Opsi 2: Pelatihan Modul 7 - Self-Care Pengasuh & Pencegahan Burnout (Pusdiklatbangprof 2026)", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Pelatihan Modul 7 Self-Care Pengasuh guna membekali wali asuh dengan survival kit ketahanan mental dalam menghadapi stres kerja berkepanjangan dan mencegah risiko kelelahan emosional (burnout) maupun trauma sekunder (vicarious trauma).", s: "Mempelajari konsep self-care sebagai tameng profesional pengasuh, mengenali ciri fisik/psikologis/sosial burnout, mempraktikkan Psychological First Aid (PFA), serta menyusun Lembar Kerja Agenda Self-Care 30-60-90 Hari dan Jurnal Syukur." },
      { label: "Opsi 3: Pelatihan Modul 7 - Helping Skills & Komunikasi Empatik OARS (Pusdiklatbangprof 2026)", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Pelatihan Modul 7 Helping Skills guna meningkatkan keterampilan komunikasi dua arah yang menumbuhkan rasa percaya (trust) peserta didik dan mentransformasi peran wali asuh menjadi figur lekat (attachment figure) yang aman.", s: "Menguasai keterampilan Mendengar Aktif (Attending, Observing, Listening, Empathic Responding), menerapkan teknik komunikasi empatik OARS (Open-ended questions, Affirmations, Reflective listening, Summarizing), serta mempraktikkan simulasi studi kasus asrama." },
      { label: "Opsi 4: Pelatihan Modul 7 - Pemecahan Masalah Partisipatif (Problem Solving) Anak Asrama", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Pelatihan Teknik Problem Solving Partisipatif agar wali asuh tidak serta-merta mengambil alih atau mendikte solusi masalah anak, melainkan memandu anak belajar memecahkan masalahnya sendiri.", s: "Mempelajari 6 tahapan pemecahan masalah partisipatif: Memahami masalah (5W+1H), Menentukan tujuan, Menghasilkan alternatif solusi, Menilai konsekuensi pilihan, Menentukan langkah paling realistis, serta Mengevaluasi hasil." },
      { label: "Opsi 5: Pelatihan Modul 5 - Modifikasi Perilaku & Analisis ABC (Pusdiklatbangprof 2026)", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mendalami Modul 5 Modifikasi Perilaku guna menyusun strategi pembentukan kebiasaan adaptif (sesuai norma asrama) dan mengikis perilaku maladaptif siswa secara terencana dan terstruktur.", s: "Menguasai konsep perilaku terukur dan dapat diamati, melakukan asesmen awal menggunakan analisis ABC (Antecedent-Behavior-Consequence), menerapkan teknik penguatan (reinforcement), pembentukan bertahap (shaping), dan pemodelan (modeling)." },
      { label: "Opsi 6: Pelatihan Psychological First Aid (PFA) & Pendampingan Sensitif Trauma", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Pelatihan Psychological First Aid (PFA) guna meningkatkan kesiapsiagaan wali asuh dalam menangani krisis psikologis, kepanikan, homesickness berat, atau perilaku menyakiti diri pada peserta didik rentan.", s: "Menguasai prinsip PFA serta 6 langkah aksi: Look (observasi aman), Listen (mendengarkan aktif), Comfort and Care (menenangkan), Connect and Protect (menghubungkan dukungan), Activate Action (langkah realistis), dan Instilling Hope (menumbuhkan harapan)." },
      { label: "Opsi 7: Pelatihan Monitoring ADL (Activities Daily Living) & Asesmen Peksos", p: "Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Bimbingan Teknis Standarisasi Instrumen Monitoring Perkembangan Anak Asuh dan Rapid Assessment Peksos di Sekolah Rakyat.", s: "Menguasai tata cara skoring instrumen Lampiran 4 Pusdiklatbangprof (9 butir ADL, 6 butir Sosial, 10 butir Mental Psikologis/Spiritual, 5 butir Vokasional) dan Lampiran 3 (Rapid Assessment Form) untuk pemantauan berbasis data." },
      { label: "Opsi 8: Pergantian Tugas Operasional / Shift Piket Pengasuhan Asrama", p: "Penugasan pergantian tugas operasional dan shift piket pengasuhan asrama secara mendadak akibat berhalangannya petugas utama demi menjaga kontinuitas layanan dan keamanan peserta didik.", s: "Melaksanakan serah terima tugas (handover) operasional secara cermat, mengendalikan pengawasan penuh kegiatan asrama, serta mencatat logbook aktivitas layanan siswa selama masa pergantian tugas." },
      { label: "Opsi 9: Panitia & Pendamping Kegiatan MPLS (Masa Pengenalan Lingkungan Sekolah)", p: "Penugasan khusus dari Direktur/Pimpinan sebagai Tim Panitia dan Pendamping Kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) dan Orientasi Kehidupan Asrama bagi Peserta Didik Baru.", s: "Mendampingi siswa baru dalam pengenalan tata tertib, fasilitas asrama, simulasi rutinitas harian, serta melaksanakan pendampingan awal cegah homesickness dan adaptasi psikososial." },
      { label: "Opsi 10: Backfill Tugas Operasional Pendampingan Layanan Kesehatan Siswa", p: "Penugasan penggantian tugas operasional mendampingi rujukan kesehatan dan perawatan medis siswa di rumah sakit/klinik mitra sesuai permohonan pimpinan.", s: "Mendampingi proses penanganan medis peserta didik dari awal hingga pasca-rawat, memastikan administrasi kesehatan terpenuhi, dan melaporkan kondisi harian kepada Direktur." },
      { label: "Opsi 11: Pendampingan Kontingen Siswa dalam Perlombaan & Edutrip Luar Sekolah", p: "Penugasan khusus Direktur/Pimpinan sebagai Pendamping Utama Kontingen Peserta Didik Sekolah Rakyat dalam kegiatan kompetisi, seni, atau ajang edutrip luar daerah.", s: "Mengatur logistik, menjaga keamanan & kedisiplinan siswa selama perjalanan, memberikan pendampingan mental motivatif, serta melaporkan hasil capaian perlombaan." },
      { label: "Opsi 12: Tim Satgas Bebas Perundungan & Perlindungan Anak Asrama", p: "Penugasan Direktur/Pimpinan dalam Tim Satgas Pencegahan Perundungan (Anti-Bullying) dan Perlindungan Anak di lingkungan asrama dan sekolah.", s: "Melakukan psikoedukasi anti-bullying, pengawasan titik rawan asrama, sosialisasi kotak aduan aman, dan menyusun laporan evaluasi iklim aman bagi siswa." },
      { label: "Opsi 13: Pelatihan Sertifikasi Pertolongan Pertama & Manajemen Krisis Asrama", p: "Penugasan pimpinan mengikuti Pelatihan Pertolongan Pertama Pada Kecelakaan (P3K) dan Penanganan Kebencanaan/Krisis Lingkungan Sekolah Rakyat.", s: "Mengikuti simulasi evakuasi krisis, memetakan titik kumpul dan fasilitas P3K asrama, serta memberikan pelatihan dasar keselamatan bagi seluruh siswa asrama." },
      { label: "Opsi 14: Pergantian Tugas Piket Malam & Pengawasan Rutinitas Subuh", p: "Penugasan pergantian tugas operasional piket malam dan pengawasan ibadah subuh untuk memastikan ketertiban dan kedisiplinan jam tidur asrama.", s: "Melakukan patroli berkala di area kamar asrama, mendampingi pembiasaan bangun subuh, serta memastikan tidak ada pelanggaran tata tertib malam." },
      { label: "Opsi 15: Tim Formatur Akreditasi & Evaluasi Kinerja Layanan Sekolah", p: "Penugasan Direktur/Pimpinan dalam Tim Penyusun Dokumen Evaluasi Mandiri dan Akreditasi Fasilitas Layanan Pengasuhan Sekolah Rakyat.", s: "Mengumpulkan bukti fisik (evidence) pelaksanaan pengasuhan, menyusun portofolio rekapitulasi intervensi peksos, dan mendampingi visitasi tim verifikator." },
      { label: "Opsi 16: Pelatihan Literasi Digital & Pengasuhan Zaman Now (Cyber Safety)", p: "Penugasan pimpinan mengikuti Pelatihan Pengasuhan Anak Era Digital dan Pencegahan Adiksi Gadget/Judi Online bagi Remaja Asrama.", s: "Menyusun regulasi penggunaan media digital asrama, melakukan sosialisasi literasi media, dan memfasilitasi kegiatan kreatif non-gadget." },
      { label: "Opsi 17: Pergantian Tugas Operasional Dapur & Manajemen Nutrisi Gizi Siswa", p: "Penugasan penggantian tugas operasional pengawasan dapur asrama dan ketersediaan porsi gizi seimbang bagi peserta didik.", s: "Memeriksa kelayakan higienis bahan makanan, mengawasi proses distribusi porsi makan siswa, dan melaporkan rekapitulasi gizi harian." },
      { label: "Opsi 18: Panitia Masa Orientasi & Pembekalan Siswa Baru Pasca-Penerimaan", p: "Penugasan Direktur/Pimpinan untuk menyelenggarakan Pembekalan Karakter dan Pengenalan Tata Tertib bagi Siswa Gelombang Baru.", s: "Memberikan materi pembekalan etika ber-asrama, memandu penandatanganan kontrak belajar siswa, dan memfasilitasi ice breaking kebersamaan." },
      { label: "Opsi 19: Penugasan Monitoring & Evaluasi Kebersihan Lingkungan Asrama", p: "Penugasan khusus Direktur/Pimpinan untuk memimpin Gerakan Jumat Bersih dan Sanitasi Lingkungan Asrama Terpadu.", s: "Mengoordinasikan kerja bakti masal seluruh kamar asrama, menilai skor kerapian kamar, dan memberikan trofi bergilir kamar terbersih." },
      { label: "Opsi 20: Tim Penyiapan Laporan Kinerja Berkala & Sistem E-Kinerja BKN", p: "Penugasan Direktur/Pimpinan dalam Tim Pendampingan Penyusunan Laporan e-Kinerja BKN dan Capaian SKP Pegawai Sekolah Rakyat.", s: "Membimbing pembuatan laporan harian pegawai, memverifikasi kelengkapan berkas fisik pendukung, serta melaporkan ketaatan e-Kinerja." },
      { label: "Opsi 21: Penugasan Tim Penjemputan & Pemulangan Peserta Didik Masa Libur Semester", p: "Penugasan Direktur/Pimpinan untuk mengoordinasikan proses serah terima kepulangan dan penjemputan kembali peserta didik bersama orang tua/wali pada masa libur semester.", s: "Menyiapkan berita acara serah terima anak kepada orang tua/wali, memeriksa kelengkapan barang bawaan siswa, dan membekali buku pantau kegiatan liburan di rumah." },
      { label: "Opsi 22: Penugasan Kunjungan Rumah (Home Visit) Kasus Khusus Siswa bersama Peksos", p: "Penugasan Surat Tugas Direktur untuk melaksanakan kunjungan rumah (Home Visit) guna melakukan asesmen lingkungan keluarga siswa yang mengalami masalah kompleks.", s: "Melaksanakan wawancara asesmen keluarga di kediaman orang tua, memetakan dukungan sosial keluarga, serta menyusun rekomendasi intervensi terpadu kepada Direktur." },
      { label: "Opsi 23: Rapat Koordinasi Case Conference Lintas Profesi (Wali Kelas, BK, Peksos, Medis)", p: "Penugasan pimpinan untuk menghadiri dan memaparkan perkembangan kasus peserta didik asrama dalam forum Case Conference lintas profesi Sekolah Rakyat.", s: "Menyiapkan ringkasan rekam kasus (Case Summary) perkembangan siswa, mempresentasikan capaian intervensi asrama, dan merumuskan tindak lanjut kolaboratif." },
      { label: "Opsi 24: Penugasan Inventarisasi & Pengecekan Kelayakan Sarana Prasarana Asrama", p: "Penugasan Direktur/Pimpinan untuk melaksanakan audit inventarisasi kelayakan tempat tidur, lemari, instalasi air, dan lampu di seluruh gedung asrama.", s: "Mendata fasilitas asrama yang baik maupun rusak ringan/berat dalam berita acara inventarisasi serta mengajukan daftar perbaikan prioritas ke bagian sarana prasarana." },
      { label: "Opsi 25: Kepanitiaan Peringatan Hari Besar Keagamaan di Lingkungan Sekolah Rakyat", p: "Penugasan pimpinan sebagai Panitia Pelaksana Peringatan Hari Besar Keagamaan (Maulid Nabi / Isra Mi'raj / Pesantren Kilat / Pembinaan Rohani) di asrama.", s: "Menyusun susunan acara pembinaan rohani, melatih siswa tampil mengisi acara keagamaan, dan mendokumentasikan jalannya kegiatan secara khidmat." },
      { label: "Opsi 26: Kepanitiaan Peringatan Hari Besar Nasional & Lomba Kemerdekaan", p: "Penugasan Direktur/Pimpinan sebagai Koordinator Lomba Karakter dan Semarak Peringatan HUT Kemerdekaan RI di lingkungan Sekolah Rakyat.", s: "Merancang perlombaan edukatif yang memupuk gotong royong antar-kamar asrama, menjaga sportivitas dan keamanan acara, serta menyusun laporan kegiatan." },
      { label: "Opsi 27: Penugasan Pendampingan Kunjungan Kerja Pejabat Kemensos RI / Tamu Negara", p: "Penugasan khusus Direktur untuk menyiapkan kesiapan asrama dan mendampingi kunjungan kerja pejabat Kementerian Sosial RI di Sekolah Rakyat.", s: "Mengoordinasikan kerapian paripurna seluruh kamar asrama, menyiapkan siswa duta sambutan, serta memaparkan inovasi layanan pengasuhan asrama kepada pimpinan." },
      { label: "Opsi 28: Sosialisasi Tata Naskah Dinas Permensos Nomor 8 Tahun 2022", p: "Penugasan pimpinan mengikuti bimbingan teknis dan sosialisasi implementasi Permensos RI Nomor 8 Tahun 2022 tentang Tata Naskah Dinas di lingkungan Kemensos.", s: "Menyesuaikan seluruh format surat menyurat dan laporan pelaksanaan tugas pengasuhan menggunakan standar huruf Arial 12pt dan margin resmi Permensos No. 8 Tahun 2022." },
      { label: "Opsi 29: Penugasan Tim Seleksi & Verifikasi Calon Peserta Didik Baru Sekolah Rakyat", p: "Penugasan Direktur dalam Tim Verifikasi Berkas dan Wawancara Asesmen Awal Calon Peserta Didik Baru dari keluarga prasejahtera (DTKS/P3KE).", s: "Melakukan verifikasi kelengkapan dokumen sosial calon siswa, melaksanakan wawancara kesiapan tinggal di asrama, dan menyusun berita acara hasil seleksi." },
      { label: "Opsi 30: Penugasan Koordinasi Layanan Pemeriksaan Kesehatan Berkala (Screening Puskesmas)", p: "Penugasan pimpinan untuk mendampingi Tim Medis Puskesmas dalam pelaksanaan penjaringan kesehatan berkala (pemeriksaan gigi, mata, HB, dan gizi) seluruh siswa asrama.", s: "Mengatur antrean siswa per kamar asrama, mencatat hasil rekam pemeriksaan kesehatan tiap anak, dan menindaklanjuti rekomendasi rujukan medis." },
      { label: "Opsi 31: Penugasan Pengawasan Distribusi Perlengkapan Pribadi & Seragam Siswa", p: "Penugasan Direktur untuk mendistribusikan paket perlengkapan sekolah, sepatu, seragam, dan alat mandi negara kepada seluruh peserta didik.", s: "Mencocokkan ukuran seragam dan sepatu tiap siswa, memastikan tanda terima ditandatangani, dan membimbing siswa memberi label nama pada setiap perlengkapan." },
      { label: "Opsi 32: Penugasan Piket Siaga Libur Nasional & Hari Raya di Asrama", p: "Penugasan khusus Direktur sebagai Petugas Piket Siaga Asrama pada hari libur nasional bagi peserta didik yang tetap tinggal di asrama.", s: "Menjamin keamanan, pemenuhan konsumsi bergizi, serta menyelenggarakan kegiatan rekreasi dan panggilan keluarga bagi siswa yang berada di asrama saat libur." },
      { label: "Opsi 33: Bimbingan Teknis Penyusunan Standar Operasional Prosedur (SOP) Pengasuhan", p: "Penugasan pimpinan dalam Tim Perumus dan Evaluasi Standar Operasional Prosedur (SOP) Pengasuhan Harian dan Penanganan Krisis Asrama.", s: "Menyusun alur bagan SOP rutinitas harian, SOP izin keluar-masuk, serta SOP penanganan anak sakit/konflik untuk dibukukan sebagai pedoman resmi." },
      { label: "Opsi 34: Penugasan Pendampingan Kegiatan Bakti Sosial & Pengabdian Masyarakat Siswa", p: "Penugasan Direktur untuk mendampingi peserta didik melaksanakan kegiatan bakti sosial kebersihan rumah ibadah dan santunan masyarakat sekitar sekolah.", s: "Membimbing siswa berinteraksi santun dengan warga sekitar, mengawasi keamanan kegiatan luar ruang, dan menanamkan kepedulian sosial." },
      { label: "Opsi 35: Penugasan Koordinasi Keamanan & Simulasi Tanggap Darurat Kebakaran", p: "Penugasan pimpinan bekerja sama dengan Dinas Pemadam Kebakaran untuk melaksanakan simulasi evakuasi bencana kebakaran dan gempa di gedung asrama.", s: "Memandu seluruh siswa mempraktikkan jalur evakuasi darurat menuju titik kumpul dengan tenang dan cepat, serta memeriksa kesiapan tabung APAR asrama." },
      { label: "Opsi 36: Penugasan Tim Pengelola Perpustakaan & Pojok Literasi Asrama", p: "Penugasan Direktur untuk menata ulang katalog buku bacaan dan menghidupkan program Pojok Literasi di gedung asrama Sekolah Rakyat.", s: "Mengklasifikasikan buku bacaan sesuai jenjang usia, membentuk jadwal pustakawan cilik siswa, dan menyelenggarakan lomba resensi buku bulanan." },
      { label: "Opsi 37: Penugasan Pendampingan Ekstrakurikuler Kesenian, Musik & Kebudayaan", p: "Penugasan pimpinan untuk mendampingi latihan tim kesenian daerah dan paduan suara siswa Sekolah Rakyat menjelang pentas gelar karya.", s: "Mengawasi jadwal latihan sore, memotivasi kepercayaan diri panggung siswa, serta menyiapkan kelengkapan kostum dan properti penampilan." },
      { label: "Opsi 38: Penugasan Pendampingan Program Kebun Gizi & Hidroponik Asrama", p: "Penugasan Direktur untuk membina program kemandirian agrikultur siswa melalui pengelolaan Kebun Gizi dan tanaman hidroponik di lahan asrama.", s: "Membagi jadwal penyiraman dan perawatan tanaman per kamar asrama serta memanfaatkan hasil panen sayuran segar untuk tambahan gizi dapur asrama." },
      { label: "Opsi 39: Rapat Evaluasi Bulanan Wali Asuh & Pimpinan Sekolah Rakyat", p: "Penugasan wajib dari Direktur untuk mengikuti Rapat Evaluasi Kinerja Bulanan Pengasuhan dan Sinkronisasi Program Asrama-Sekolah.", s: "Memaparkan capaian pembinaan kamar asuh, mendiskusikan solusi kendala lapangan, dan menyelaraskan target indikator kinerja bulan berikutnya." },
      { label: "Opsi 40: Penugasan Tim Dokumentasi, Publikasi & Kehumasan Kegiatan Asrama", p: "Penugasan pimpinan untuk mengelola dokumentasi foto/video kegiatan positif pengasuhan asrama guna bahan laporan publikasi resmi satuan kerja.", s: "Mengambil dokumentasi visual kegiatan harian siswa dengan memperhatikan etika perlindungan privasi anak dan menyusun rilis berita kegiatan." },
      { label: "Opsi 41: Bimbingan Teknis Pencegahan Kekerasan terhadap Anak (Child Safeguarding)", p: "Penugasan Direktur mengikuti Bimbingan Teknis Kebijakan Perlindungan Anak (Child Safeguarding Policy) dan Satgas Pencegahan Kekerasan.", s: "Menandatangani pakta integritas pengasuhan ramah anak tanpa kekerasan fisik maupun verbal serta mensosialisasikan mekanisme pelaporan aman." },
      { label: "Opsi 42: Penugasan Pendampingan Pemeriksaan Psikologis & Pemetaan Bakat Minat Siswa", p: "Penugasan pimpinan untuk mendampingi Tim Psikolog dalam pelaksanaan tes pemetaan potensi kecerdasan, bakat, dan minat peserta didik.", s: "Mengondisikan kesiapan fisik dan ketenangan siswa sebelum tes psikologi serta menindaklanjuti hasil pemetaan bakat dalam pembinaan harian." },
      { label: "Opsi 43: Penugasan Pengawasan Sanitasi Air Bersih & Fogging Pencegahan DBD", p: "Penugasan Direktur untuk mengawal kegiatan pengurasan tandon air, pemberantasan sarang nyamuk (PSN 3M Plus), dan fogging di area asrama.", s: "Mengamankan seluruh siswa dan makanan saat proses fogging berlangsung serta memimpin gerakan 3M Plus rutin di setiap kamar mandi asrama." },
      { label: "Opsi 44: Penugasan Tim Fasilitasi Forum Anak Sekolah Rakyat", p: "Penugasan pimpinan sebagai Pembina Forum Anak Asrama guna menampung aspirasi, kreasi, dan partisipasi aktif peserta didik dalam tata kelola asrama.", s: "Memfasilitasi rapat pengurus Forum Anak secara demokratis, membimbing penyusunan program kerja siswa, dan menyampaikan aspirasi anak kepada Direktur." },
      { label: "Opsi 45: Penugasan Pendampingan Wisuda, Pelepasan & Transisi Alumni", p: "Penugasan Direktur dalam kepanitiaan pelepasan dan pembekalan transisi kemandirian bagi peserta didik kelas akhir.", s: "Menyiapkan portofolio capaian perkembangan siswa selama di asrama serta memberikan pembekalan mental memasuki jenjang pendidikan lanjut." },
      { label: "Opsi 46: Pelatihan Komunikasi Krisis & Mediasi Konflik Orang Tua/Wali", p: "Penugasan pimpinan mengikuti pelatihan teknis penanganan komplain dan mediasi komunikasi efektif bersama keluarga peserta didik.", s: "Mempraktikkan protokol penerimaan tamu dan penanganan keluhan orang tua secara profesional, empatik, dan berbasis data catatan perkembangan anak." },
      { label: "Opsi 47: Penugasan Pengelolaan Gudang Logistik & Cadangan Kebutuhan Siswa", p: "Penugasan Direktur untuk menata stok logistik perlengkapan mandi, deterjen cuci, dan cadangan perlengkapan tidur peserta didik di gudang asrama.", s: "Menerapkan kartu stok barang keluar-masuk (FIFO) secara akuntabel dan memastikan distribusi perlengkapan mandi bulanan siswa tepat waktu." },
      { label: "Opsi 48: Penugasan Pendampingan Lomba Cerdas Cermat & Olimpiade Sains Siswa", p: "Penugasan pimpinan untuk membimbing karantina belajar malam dan mendampingi tim olimpiade akademik Sekolah Rakyat.", s: "Menyediakan ruang belajar khusus dan suplemen nutrisi bagi tim lomba serta mendampingi siswa di lokasi kompetisi hingga selesai." },
      { label: "Opsi 49: Bimbingan Teknis Penulisan Karya Tulis Ilmiah & Best Practice Pengasuhan", p: "Penugasan Direktur mengikuti workshop penulisan Best Practice dan Kajian Ilmiah Pekerjaan Sosial di lingkungan Sekolah Rakyat Kemensos RI.", s: "Menyusun laporan kajian intervensi berbasis bukti (Evidence-Based Practice) lengkap dengan tinjauan literatur jurnal ilmiah dan daftar pustaka APA Style." },
      { label: "Opsi 50: Penugasan Tim Audit Internal Mutu Layanan Pengasuhan Akhir Tahun", p: "Penugasan Direktur dalam Tim Evaluasi Komprehensif Mutu Layanan Pengasuhan dan Penyusunan Laporan Tahunan Asrama Sekolah Rakyat.", s: "Mengolah data capaian RHK 1 sampai RHK 6 seluruh siswa asuh, menyusun matriks keberhasilan intervensi, dan menyerahkan laporan tahunan kepada pimpinan." },
      { label: "Opsi 51: Surat Tugas Kepala Sekolah — Penerbangan Drone, Pengawasan Penyiapan Pesawat & Lingkungan Sentra Budi Perkasa (Shoot Orbit & Tahapan Cinematik)", p: "Penugasan resmi Kepala Sekolah melalui Naskah Surat Tugas untuk melaksanakan penerbangan drone, pengawasan penyiapan pesawat drone (pre-flight inspection & safety check), serta pengawasan visual lingkungan Sentra Budi Perkasa yang dimulai dari Shoot Orbit hingga rangkaian tahapan cinematik.", s: "Memverifikasi Surat Tugas Kepala Sekolah dan melakukan pengawasan penyiapan pesawat drone (cek baling-baling, baterai LiPo, kalibrasi IMU/kompas, GPS lock, dan steril area landing pad), dilanjutkan eksekusi tahapan cinematik secara berurutan: (1) Establishing Takeoff Reveal; (2) Shoot Orbit (Point of Interest 360°) mengelilingi kawasan Sentra Budi Perkasa; (3) Pull-Away/Dronie Cinematik; (4) Low-Altitude Tracking & Parallax Fly-By; (5) High-Angle Top-Down Bird's-Eye 90°; serta (6) Return-to-Home (RTH), audit pasca-terbang, dan penyerahan laporan pengawasan ke Kepala Sekolah." },
      { label: "Opsi 52: Pengawasan Penyiapan Pesawat Drone (Pre-Flight Check, Kalibrasi & Keselamatan Ruang Udara) Surat Tugas Kepala Sekolah", p: "Penugasan Kepala Sekolah untuk melakukan pengawasan teknis penyiapan pesawat drone sebelum penerbangan dokumentasi dan pemantauan lingkungan di Sentra Budi Perkasa guna menjamin kelaikan terbang serta nihil insiden keselamatan.", s: "Menerapkan checklist pra-terbang pesawat drone (inspeksi fisik rangka & propeller, kapasitas dan suhu baterai, kalibrasi kompas dan IMU, GPS lock minimal 12 satelit, pengaturan ketinggian RTH, cek kecepatan angin, dan briefing visual observer) sebelum memulai manuver Shoot Orbit." },
      { label: "Opsi 53: Shoot Orbit (Point of Interest 360°) & Pengawasan Lingkungan Sentra Budi Perkasa dari Udara", p: "Mandat Surat Tugas Kepala Sekolah untuk melaksanakan pengawasan perimeter, tata ruang fasilitas, kebersihan kawasan, dan aktivitas lingkungan Sentra Budi Perkasa dari udara menggunakan teknik manuver Shoot Orbit 360°.", s: "Mengunci objek utama Sentra Budi Perkasa sebagai Point of Interest (POI), menerbangkan pesawat drone secara melingkar stabil 180°–360° pada radius dan ketinggian aman, memantau titik keamanan serta kondisi lingkungan kawasan secara real-time, lalu menyusun laporan temuan visual bagi Kepala Sekolah." },
      { label: "Opsi 54: Tahapan Cinematik Penerbangan Drone Sentra Budi Perkasa (Establishing Reveal, Orbit, Dronie, Tracking & Bird's-Eye)", p: "Penugasan Kepala Sekolah dalam penyusunan serta eksekusi tahapan cinematik penerbangan drone di lingkungan Sentra Budi Perkasa agar hasil dokumentasi udara tersaji runtut, sinematik, halus, dan informatif.", s: "Menjalankan 6 tahapan cinematik dengan mode CineSmooth: (1) Pra-terbang & kalibrasi gimbal/ND filter; (2) Takeoff Ascending Reveal membuka lanskap kawasan; (3) Shoot Orbit (POI 360°); (4) Pull-Away/Dronie diagonal; (5) Tracking & Parallax Fly-By sejajar koridor Sentra Budi Perkasa; dan (6) Top-Down Bird's-Eye 90° serta pendaratan Return-to-Home (RTH)." },
      { label: "Opsi 55: Audit Pasca-Terbang (Post-Flight), Kurasi Footage Cinematik & Pelaporan Pengawasan Sentra Budi Perkasa", p: "Tindak lanjut Surat Tugas Kepala Sekolah pada fase pasca-penerbangan drone meliputi audit kelaikan pesawat drone setelah mendarat, pengamanan kartu memori footage sinematik, dan pelaporan kondisi lingkungan Sentra Budi Perkasa.", s: "Melaksanakan prosedur Return-to-Home (RTH) dan landing safety check, memeriksa kondisi suhu baterai serta motor pasca-terbang, mencadangkan seluruh file video Shoot Orbit dan tahapan cinematik, serta menyerahkan laporan resmi pengawasan lingkungan Sentra Budi Perkasa kepada Kepala Sekolah." }
    ]
  }
};

export const RHK_DATA: Record<string, RhkCategory> = expandRhkDataToThousandCases(RAW_RHK_DATA);

export interface PeksosInterventionGuide {
  id: string;
  nama: string;
  singkatan: string;
  bidang: 'keluarga' | 'kesehatan' | 'perkembangan' | 'umum';
  definisiTeori: string;
  tujuanUtama: string;
  langkahPraktis: string[];
  relevansiSekolahRakyat: string;
  contohKasus: string;
}

export const PEKSOS_INTERVENTION_GUIDES: PeksosInterventionGuide[] = [
  {
    id: 'family_casework',
    nama: 'Family Casework & Mediation',
    singkatan: 'Casework Keluarga',
    bidang: 'keluarga',
    definisiTeori: 'Metode intervensi Pekerjaan Sosial mikro-mezzo yang memposisikan keluarga sebagai sistem pendukung utama (primary support system). Peksos bertindak sebagai fasilitator dan mediator untuk membangun komunikasi konstruktif antara orang tua, anak, dan pengasuh asrama.',
    tujuanUtama: 'Menjembatani perbedaan persepsi, mengurai ketegangan relasi keluarga, mengatasi separation anxiety pasca-besuk, dan membangun komitmen pengasuhan kolaboratif.',
    langkahPraktis: [
      '1. Engagement & Rapport Building: Menciptakan suasana dialog yang hangat, aman, dan tanpa penghakiman di ruang konsultasi/tamu asrama.',
      '2. Asesmen Kebutuhan & Dinamika: Menggali harapan orang tua serta persepsi anak mengenai penyesuaian hidup mandiri di asrama.',
      '3. Mediasi Dialog Terarah: Menjembatani aspirasi keluarga dengan regulasi tata tertib Sekolah Rakyat secara persuasif.',
      '4. Kontrak Kesepakatan Bersama: Menyepakati jadwal komunikasi telepon berkala, batasan uang saku, dan dukungan moral saat anak di asrama.'
    ],
    relevansiSekolahRakyat: 'Sangat relevan saat hari kunjungan orang tua (besuk) atau saat siswa menunjukkan gejala homesickness dan perbedaan kebiasaan rumah-asrama.',
    contohKasus: 'Orang tua cemas anak belum terbiasa mandiri; anak menangis saat jam besuk berakhir. Peksos memediasi penguatan rasa aman dan afirmasi positif.'
  },
  {
    id: 'pie_perspective',
    nama: 'Person-in-Environment (PIE) & Ecological Perspective',
    singkatan: 'Perspektif PIE',
    bidang: 'perkembangan',
    definisiTeori: 'Kerangka kerja fundamental Pekerjaan Sosial yang memandang perilaku anak bukan semata masalah internal individu, melainkan hasil interaksi timbal balik antara anak dengan lingkungan asrama, sekolah, kawan sebaya, dan sistem keluarga.',
    tujuanUtama: 'Mengidentifikasi faktor pendukung dan penghambat di lingkungan asrama serta merekayasa iklim sosial yang kondusif bagi perkembangan optimal anak.',
    langkahPraktis: [
      '1. Pemetaan Sistem Ekologis (Ecomap): Mengidentifikasi relasi anak dengan teman sekamar, wali asuh, guru sekolah, dan orang tua.',
      '2. Analisis Stressor Lingkungan: Menemukan sumber tekanan (misal: kebisingan jam belajar, adaptasi makanan asrama, ketiadaan figur keluarga).',
      '3. Penataan Lingkungan Mikro: Menata suasana kamar yang tenang, penempatan teman sebaya suportif (buddy system), dan rutinitas teratur.',
      '4. Penguatan Makrosistem: Mengintegrasikan nilai budaya saling asah, asih, asuh dalam seluruh sendi kehidupan asrama Sekolah Rakyat.'
    ],
    relevansiSekolahRakyat: 'Membantu Wali Asuh tidak tergesa-gesa memberi label negatif pada siswa, melainkan membedah faktor lingkungan yang memicu perilaku anak.',
    contohKasus: 'Siswa pasif dan menarik diri. Analisis PIE menemukan anak merasa terasing karena perbedaan bahasa daerah; intervensi dilakukan dengan memasangkannya dengan teman sebaya yang ramah.'
  },
  {
    id: 'parenting_alignment',
    nama: 'Parenting Alignment & Behavioral Contract',
    singkatan: 'Penyelarasan Pola Asuh',
    bidang: 'keluarga',
    definisiTeori: 'Intervensi terstruktur untuk menyelaraskan pola asuh orang tua di rumah dengan standar pembinaan di asrama Sekolah Rakyat, berorientasi pada pola asuh demokratis-suportif (authoritative parenting) bebas kekerasan.',
    tujuanUtama: 'Mencegah kebingungan norma (normative dissonance) pada anak serta menciptakan kesinambungan pembiasaan positif antara waktu libur di rumah dan kehidupan asrama.',
    langkahPraktis: [
      '1. Eksplorasi Pola Asuh Rumah: Mengidentifikasi kebiasaan disiplin, penggunaan gadget, dan pembiasaan ibadah anak saat berada di rumah.',
      '2. Edukasi Standar Pengasuhan Sekolah Rakyat: Memaparkan pentingnya konsistensi jadwal tidur, belajar mandiri, dan tanggung jawab kebersihan pribadi.',
      '3. Penyusunan Kontrak Perilaku Tertulis: Menyepakati target perubahan perilaku terukur yang ditandatangani bersama oleh anak, orang tua, dan wali asuh.',
      '4. Monitoring & Evaluasi Berkala: Meninjau kepatuhan kontrak perilaku setiap periode kunjungan atau laporan kemajuan bulanan.'
    ],
    relevansiSekolahRakyat: 'Menjamin anak tetap disiplin dan mandiri meskipun sedang menjalani masa liburan atau kepulangan bersama keluarga.',
    contohKasus: 'Siswa rajin di asrama namun kembali kecanduan game dan tidak mau shalat saat pulang ke rumah. Penyelarasan pola asuh menyepakati aturan screen-time yang tegas dari orang tua.'
  },
  {
    id: 'biopsychosocial',
    nama: 'Biopsychosocial Support & Health Advocacy',
    singkatan: 'Biopsikososial & Kesehatan',
    bidang: 'kesehatan',
    definisiTeori: 'Pendekatan komprehensif yang mengintegrasikan kesehatan fisik (faktor biologis), ketenangan mental/emosional (faktor psikologis), dan dukungan lingkungan sosial asrama/faskes (faktor sosial) dalam memelihara kesejahteraan peserta didik.',
    tujuanUtama: 'Menangani keluhan kesehatan anak secara cepat dan manusiawi, mendeteksi keluhan fisik psikosomatis, serta mengadvokasi hak layanan medis berkualitas bagi siswa.',
    langkahPraktis: [
      '1. Deteksi Dini & Observasi Fisik: Mengidentifikasi gejala awal sakit (suhu tubuh, nafsu makan, keluhan pusing/nyeri) di kamar asrama.',
      '2. Penanganan Awal di Ruang UKS: Memindahkan siswa ke ruang istirahat yang tenang, memberikan cairan hidrasi/nutrisi hangat, dan kompres/P3K sesuai SOP.',
      '3. Asesmen Psikosomatis: Mengeksplorasi apakah keluhan fisik dipicu oleh stres belajar, kecemasan ujian, atau kerinduan mendalam pada keluarga.',
      '4. Advokasi & Rujukan Medis: Mengantar siswa ke Puskesmas/Klinik Pratama bila gejala berlanjut serta mengabarkan perkembangan secara transparan kepada orang tua.',
      '5. Edukasi PHBS & Pemulihan: Membimbing anak menjaga sanitasi diri, mencuci tangan, dan menjaga higienitas kamar pasca-sembuh.'
    ],
    relevansiSekolahRakyat: 'Sangat vital untuk mencegah penularan penyakit di asrama komunal serta memberikan rasa aman bahwa siswa dirawat layaknya keluarga sendiri.',
    contohKasus: 'Siswa mengeluh sakit perut setiap minggu malam. Peksos mendeteksi adanya kecemasan menghadapi tugas sekolah (psikosomatis) dipadukan dengan pola makan tidak teratur; dilakukan penanganan medis ringan dan konseling kognitif.'
  },
  {
    id: 'therapeutic_oars',
    nama: 'Therapeutic Communication & Active Listening (OARS)',
    singkatan: 'Komunikasi OARS',
    bidang: 'umum',
    definisiTeori: 'Keterampilan mikro Pekerjaan Sosial berbasis Motivational Interviewing yang mengandalkan Open-ended questions, Affirmation, Reflective listening, dan Summarizing untuk memvalidasi perasaan klien.',
    tujuanUtama: 'Menciptakan ruang aman (psychological safety) bagi orang tua yang cemas dan siswa yang sedang sakit/mengalami tekanan emosional.',
    langkahPraktis: [
      '1. Pertanyaan Terbuka (Open-Ended Questions): Mengajak orang tua/anak mengeksplorasi perasaan tanpa rasa diinterogasi.',
      '2. Afirmasi Positif (Affirmation): Mengakui perjuangan orang tua dan kemajuan kecil yang dicapai anak asrama.',
      '3. Mendengarkan Reflektif (Reflective Listening): Mengulang kembali inti perasaan yang disampaikan agar klien merasa dipahami seutuhnya.',
      '4. Merangkum Solutif (Summarizing): Menutup sesi pembicaraan dengan rangkuman poin kesepakatan dan langkah nyata berikutnya.'
    ],
    relevansiSekolahRakyat: 'Digunakan dalam setiap interaksi tatap muka, konsultasi kasus, maupun penanganan keluhan orang tua siswa Sekolah Rakyat.',
    contohKasus: 'Orang tua marah dan cemas anaknya sakit di asrama. Wali asuh menggunakan teknik OARS untuk meredakan emosi, menjelaskan penanganan medis yang telah diberikan, hingga orang tua merasa tenang dan berterima kasih.'
  }
];
