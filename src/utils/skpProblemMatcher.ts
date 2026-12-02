import { RHK_DATA } from '../data/presets';
import { OFFICIAL_RHK_TITLES, getOfficialRhkTitle } from '../data/thousandCasesMatrix';

/**
 * SKP Problem Matcher & Intervention Diagnostic Tool
 * Berdasarkan Tupoksi Jabatan Penata Layanan Operasional / Wali Asuh / Pekerja Sosial
 * di Lingkungan Sekolah Rakyat Terintegrasi Kementerian Sosial Republik Indonesia
 * Mendukung 1.002 Variabel Persoalan (167 Kasus per RHK pada RHK 1 s.d. RHK 6)
 */

export interface SkpDiagnosisResult {
  recommendedRhk: '1' | '2' | '3' | '4' | '5' | '6';
  rhkBadge: string;
  rhkTitle: string;
  kategoriTupoksi: string;
  confidenceScore: number; // 0 - 100
  alasanKesesuaian: string;
  judulRekomendasi: string;
  gambaranKasus: string;
  metodeIntervensiPeksos: string;
  landasanTeori: string;
  tahapanIntervensi: string[];
  penyelesaianKonkret: string;
  solusiLaporan: string;
  rekomendasiTindakLanjut: string[];
  subTopikKeluargaKesehatan?: 'kunjungan_ortu' | 'konsultasi_perkembangan' | 'kesehatan_anak' | 'gabungan';
}

export interface SampleProblemPrompt {
  id: string;
  tag: string;
  kategori: string;
  masalah: string;
}

export const SAMPLE_PROBLEM_PROMPTS: SampleProblemPrompt[] = [
  {
    id: 'tpl_bangun_tidur',
    tag: '⏰ [TEMPLATE RHK 2] Bangun Tidur',
    kategori: 'RHK 2',
    masalah: '[TEMPLATE RHK 2] Siswa sulit dibangunkan pagi hari pukul 04.30 WIB, sering menarik selimut dan tidur kembali setelah dibangunkan akibat begadang mengobrol larut malam di kamar asrama.'
  },
  {
    id: 'tpl_sholat',
    tag: '🕌 [TEMPLATE RHK 3] Sholat & Ibadah',
    kategori: 'RHK 3',
    masalah: '[TEMPLATE RHK 3] Siswa sering terlambat mengikuti sholat fardhu berjamaah di musala, menunda panggilan azan, atau bersembunyi di kamar mandi saat waktu sholat Subuh dan Maghrib.'
  },
  {
    id: 'tpl_makan',
    tag: '🍽️ [TEMPLATE RHK 2] Permasalahan Makan',
    kategori: 'RHK 2',
    masalah: '[TEMPLATE RHK 2] Siswa menolak makan (mogok makan) atau pilih-pilih makanan (picky eater) menolak sayur dan lauk bergizi di ruang makan asrama serta lebih memilih jajanan instan.'
  },
  {
    id: 'tpl_minggat',
    tag: '🏃 [TEMPLATE RHK 3] Minggat / Bolos Asrama',
    kategori: 'RHK 3',
    masalah: '[TEMPLATE RHK 3] Siswa kedapatan minggat atau bolos keluar area asrama tanpa izin wali asuh (memanjat pagar belakang / menyelinap keluar saat jam malam atau jam istirahat).'
  },
  {
    id: 'tpl_merokok',
    tag: '🚭 [TEMPLATE RHK 3] Merokok di Asrama',
    kategori: 'RHK 3',
    masalah: '[TEMPLATE RHK 3] Siswa kedapatan merokok sembunyi-sembunyi di kamar mandi belakang asrama dan menyimpan bungkusan rokok/vape serta korek api di dalam lemari kamar.'
  },
  {
    id: 'tidak_mau_sekolah',
    tag: '🏫 Tidak Mau Sekolah (RHK 1)',
    kategori: 'RHK 1',
    masalah: 'Siswa tidak mau sekolah (mogok berangkat ke kelas / school refusal) di pagi hari, mengunci diri di kamar asrama, dan mengeluh cemas mengikuti pelajaran.'
  },
  {
    id: 'baju_hilang',
    tag: '👕 Baju Hilang / Tertukar (RHK 2)',
    kategori: 'RHK 2',
    masalah: 'Siswa melaporkan baju seragam atau pakaian hariannya hilang/tertukar di area jemuran dan lemari kamar asrama karena belum diberi label nama dan lupa diangkat saat kering.'
  },
  {
    id: 'atribut_tidak_lengkap',
    tag: '👔 Atribut Sekolah Tidak Lengkap (RHK 1)',
    kategori: 'RHK 1',
    masalah: 'Saat apel pagi keberangkatan sekolah, atribut seragam sekolah siswa tidak lengkap (tidak memakai topi, dasi, ikat pinggang hitam, atau kaos kaki sesuai aturan).'
  },
  {
    id: 'tidak_mau_upacara',
    tag: '🇮🇩 Tidak Mau Upacara (RHK 1)',
    kategori: 'RHK 1',
    masalah: 'Siswa tidak mau mengikuti upacara bendera hari Senin dan bersembunyi di kamar asrama karena malas berbaris di lapangan.'
  },
  {
    id: 'kamar_kumuh',
    tag: '🧺 ADL & Kebersihan Kamar (RHK 2)',
    kategori: 'RHK 2',
    masalah: 'Siswa menumpuk pakaian kotor hingga berjamur di bawah tempat tidur, tidak mau mencuci baju sendiri, dan sering memicu bau tidak sedap di kamar asrama.'
  },
  {
    id: 'pr_malas',
    tag: '📚 Akademik & Belajar Mandiri (RHK 1)',
    kategori: 'RHK 1',
    masalah: 'Siswa mengalami frustrasi saat mengerjakan PR matematika sekolah, mudah terdistraksi gawai/teman, dan menunjukkan gejala inatensi serta penurunan prestasi akademik.'
  },
  {
    id: 'sakit_demam',
    tag: '🩺 Kesehatan & Keluhan UKS (RHK 2)',
    kategori: 'RHK 2',
    masalah: 'Siswa mengeluh demam tinggi (38.5°C), pusing, dan mual di asrama, nafsu makan menurun drastis, serta memerlukan tindakan isolasi perawatan UKS dan pemantauan berkala.'
  },
  {
    id: 'rindu_keluarga',
    tag: '👨‍👩‍👧 Kunjungan & Homesickness (RHK 3)',
    kategori: 'RHK 3',
    masalah: 'Pasca kunjungan orang tua di hari Minggu, siswa menangis histeris di kamar, menolak makan malam, dan memohon ingin pulang karena mengalami kecemasan perpisahan (separation anxiety).'
  },
  {
    id: 'emosi_agresif',
    tag: '🧘 Emosi & Perkelahian (RHK 4)',
    kategori: 'RHK 4',
    masalah: 'Siswa terlibat pertengkaran fisik dan memukul teman sekamar karena merasa diejek perihal kondisi ekonomi keluarganya, menunjukkan disregulasi emosi dan impulsivitas tinggi.'
  },
  {
    id: 'siswa_abk',
    tag: '♿ Kebutuhan Khusus / ABK (RHK 5)',
    kategori: 'RHK 5',
    masalah: 'Siswa berkebutuhan khusus (hambatan pendengaran dan lambat belajar) kesulitan memahami arahan tata tertib asrama serta kerap diasingkan oleh teman sebayanya.'
  },
  {
    id: 'surat_pelatihan',
    tag: '📜 Surat Tugas Kedinasan (RHK 6)',
    kategori: 'RHK 6',
    masalah: 'Wali Asuh menerima Surat Tugas resmi dari Direktur Sekolah Rakyat untuk mengikuti Pelatihan Teknis Penanganan Trauma Healing & Kasus Asrama Siswa selama 2 hari.'
  }
];

/**
 * Intelligent Rule-based & Semantic Classifier for SKP Kemensos RI
 * Mencocokkan masalah terhadap 1.002 Variabel Persoalan (167 per RHK) dan 20 Template RHK Utama.
 * Judul laporan selalu dikunci pada judul resmi RHK (tidak diubah).
 */
export function diagnoseSkpProblem(masalahText: string): SkpDiagnosisResult {
  const text = (masalahText || '').toLowerCase().trim();

  // 0. Direct Matchers for the 5 Core [TEMPLATE RHK] Categories:
  // Template RHK: MEROKOK -> RHK 3
  if (
    text.includes('merokok') ||
    text.includes('rokok') ||
    text.includes('vape') ||
    text.includes('korek api') ||
    text.includes('puntung') ||
    text.includes('tembakau')
  ) {
    return {
      recommendedRhk: '3',
      rhkBadge: 'TEMPLATE RHK 3 - Bimbingan Aspek Kehidupan',
      rhkTitle: OFFICIAL_RHK_TITLES['3'],
      kategoriTupoksi: '[TEMPLATE RHK 3] Penanganan Kasus Merokok / Vape & Penegakan Kawasan Tanpa Rokok (KTR)',
      confidenceScore: 99,
      alasanKesesuaian:
        'Penanganan perilaku merokok, penyimpanan rokok/vape/korek api di kamar, serta pembinaan kepatuhan tata tertib Kawasan Tanpa Rokok (KTR) merupakan tupoksi pembinaan disiplin dan aspek kehidupan sosial-kesehatan peserta didik pada RHK 3.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['3'],
      gambaranKasus:
        '[TEMPLATE RHK 3 — PERMASALAHAN MEROKOK] Siswa kedapatan merokok secara sembunyi-sembunyi di kamar mandi/belakang asrama atau menyimpan rokok, vape, dan korek api di lemari kamar akibat pengaruh konformitas teman sebaya dan pelampiasan stres.',
      metodeIntervensiPeksos: 'Motivational Interviewing (Miller & Rollnick), CBT Smoking Cessation, Refusal Skills Training & KTR Enforcement',
      landasanTeori:
        'Integrasi Teori Pekerjaan Sosial Klinis (Motivational Interviewing & Social Group Work), Cognitive Behavioral Therapy (CBT Cessation & Assertiveness Refusal Training), serta Ilmu Kesehatan Masyarakat (Kawasan Tanpa Rokok & Bahaya Adiksi Nikotin Remaja).',
      tahapanIntervensi: [
        '1. Mekanisme Tahap 1 (Penindakan & Pengamanan Bukti): Mengamankan siswa secara tegas-humanis, menyita rokok/vape/korek api, dan mencatat dalam Berita Acara Pembinaan',
        '2. Mekanisme Tahap 2 (Asesmen & Motivational Interviewing): Menggali sumber perolehan rokok, jaringan sebaya, dan pemicu stres tanpa memicu sikap defensif',
        '3. Mekanisme Tahap 3 (Psikoedukasi Kesehatan & Latihan Asertif): Mengedukasi bahaya klinis nikotin/tar serta melatih keterampilan menolak ajakan merokok (Refusal Skills)',
        '4. Mekanisme Tahap 4 (Kontrak Perilaku & Konsekuensi Restoratif): Menandatangani Surat Perjanjian Bebas Rokok disertai sanksi edukatif kebersihan lingkungan asrama',
        '5. Mekanisme Tahap 5 (Sidak Berkala & Koordinasi Orang Tua): Memperketat pemeriksaan barang di gerbang, sidak kamar mandi/lemari, dan koordinasi dengan orang tua'
      ],
      penyelesaianKonkret:
        'Menyita barang bukti rokok/korek api, memberikan konseling berhenti merokok dan substitusi koping sehat (olahraga sore), menandatangani kontrak perilaku, serta mengawasi titik rawan asrama.',
      solusiLaporan:
        'Melaksanakan intervensi Pekerjaan Sosial berbasis Motivational Interviewing, Cognitive Behavioral Therapy (CBT Cessation), dan Penegakan Kawasan Tanpa Rokok (KTR). Mekanisme yang dilakukan: (1) Penindakan langsung & penyitaan barang bukti rokok/vape/korek api; (2) Asesmen diagnostik sumber rokok & pemicu konformitas sebaya; (3) Psikoedukasi bahaya merokok & pelatihan menolak ajakan negatif (Refusal Skills); (4) Penandatanganan Kontrak Perilaku & sanksi restoratif edukatif; (5) Patroli sidak titik rawan & koordinasi pengawasan bersama orang tua.',
      rekomendasiTindakLanjut: [
        'Lakukan inspeksi mendadak (sidak) lemari kamar dan area kamar mandi belakang secara berkala.',
        'Koordinasikan dengan petugas keamanan gerbang dan warung sekitar untuk mencegah akses pembelian rokok oleh siswa.'
      ]
    };
  }

  // Template RHK: MINGGAT / BOLOS KELUAR ASRAMA -> RHK 3
  if (
    text.includes('minggat') ||
    text.includes('kabur') ||
    text.includes('bolos keluar asrama') ||
    text.includes('keluar asrama tanpa izin') ||
    text.includes('panjat pagar') ||
    text.includes('lompat pagar') ||
    text.includes('keluyuran') ||
    text.includes('menyelinap keluar')
  ) {
    return {
      recommendedRhk: '3',
      rhkBadge: 'TEMPLATE RHK 3 - Bimbingan Aspek Kehidupan',
      rhkTitle: OFFICIAL_RHK_TITLES['3'],
      kategoriTupoksi: '[TEMPLATE RHK 3] Penanganan Kasus Minggat / Bolos Keluar Asrama Tanpa Izin & Mitigasi Keamanan',
      confidenceScore: 99,
      alasanKesesuaian:
        'Penanganan siswa yang minggat, kabur, atau membolos keluar area asrama tanpa prosedur izin resmi menyangkut pembinaan disiplin kehidupan berasrama, perlindungan keselamatan anak, dan mediasi psikososial pada RHK 3.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['3'],
      gambaranKasus:
        '[TEMPLATE RHK 3 — PERMASALAHAN MINGGAT / BOLOS KELUAR ASRAMA] Siswa kedapatan minggat atau keluar meninggalkan area asrama tanpa izin wali asuh (menyelinap keluar gerbang/memanjat pagar saat jam malam atau jam istirahat) akibat dorongan teman sebaya, kejenuhan, atau homesickness.',
      metodeIntervensiPeksos: 'Crisis Intervention, Reality Therapy (Glasser), Restorative Discipline & Family-Dormitory Alignment',
      landasanTeori:
        'Integrasi Intervensi Krisis Pekerjaan Sosial (Roberts), Reality Therapy (WDEP Glasser), Perspektif Ekologis Keamanan Asrama (PIE), serta Family Casework untuk menangani akar dorongan minggat dan menegakkan prosedur perizinan (Gate Pass System).',
      tahapanIntervensi: [
        '1. Mekanisme Tahap 1 (Deteksi Cepat & Penjemputan): Melakukan bed-check/audit presensi, berkoordinasi dengan Satpam & orang tua, serta menjemput siswa kembali ke asrama dengan aman',
        '2. Mekanisme Tahap 2 (Pemeriksaan Fisik & Wawancara Krisis): Memastikan kondisi keselamatan fisik siswa dan menggali motif/kronologi keluar asrama melalui komunikasi empatik OARS',
        '3. Mekanisme Tahap 3 (Konseling Reality Therapy & Edukasi Risiko): Membimbing siswa mengevaluasi bahaya keselamatan di luar asrama serta memahami SOP Kartu Izin Keluar (Exit Pass)',
        '4. Mekanisme Tahap 4 (Kontrak Perilaku & Pembinaan Restoratif): Menandatangani Kontrak Perilaku Disiplin Asrama disertai wajib lapor harian kepada wali asuh',
        '5. Mekanisme Tahap 5 (Penguatan Dukungan Sebaya & Patroli Keamanan): Memasang pendamping sebaya (buddy system), menyalurkan energi ke olahraga sore, dan memperketat pengawasan gerbang/pagar'
      ],
      penyelesaianKonkret:
        'Menjemput dan mengamankan siswa kembali ke asrama, melakukan konseling akar masalah (homesick/pengaruh sebaya), memberlakukan kontrak disiplin dan wajib lapor, serta memperketat SOP izin keluar di pos Satpam.',
      solusiLaporan:
        'Melaksanakan intervensi Pekerjaan Sosial berbasis Crisis Intervention, Reality Therapy (Glasser), dan Restorative Discipline. Mekanisme yang dilakukan: (1) Deteksi cepat melalui apel malam/presensi, koordinasi Satpam/keluarga, dan penjemputan siswa; (2) Pemeriksaan kondisi fisik & asesmen motif keluar asrama; (3) Konseling kesadaran risiko keselamatan & penegakan SOP Kartu Izin Keluar; (4) Penandatanganan Kontrak Perilaku & wajib lapor harian; (5) Penguatan buddy system kamar serta patroli keamanan area perbatasan asrama.',
      rekomendasiTindakLanjut: [
        'Terapkan wajib Kartu Izin Keluar Asrama (Exit Pass) bertanda tangan Wali Asuh yang diverifikasi Satpam gerbang.',
        'Jadwalkan kegiatan olahraga dan rekreasi terarah di dalam asrama untuk mencegah kejenuhan siswa.'
      ]
    };
  }

  // Template RHK: BANGUN TIDUR -> RHK 2
  if (
    text.includes('bangun tidur') ||
    text.includes('sulit bangun') ||
    text.includes('susah bangun') ||
    text.includes('bangun pagi') ||
    text.includes('bangun kesiangan') ||
    text.includes('terlambat bangun') ||
    text.includes('tidur lagi') ||
    text.includes('begadang')
  ) {
    return {
      recommendedRhk: '2',
      rhkBadge: 'TEMPLATE RHK 2 - Kemandirian Peserta Didik',
      rhkTitle: OFFICIAL_RHK_TITLES['2'],
      kategoriTupoksi: '[TEMPLATE RHK 2] Pembiasaan Disiplin Bangun Tidur Pagi, Sleep Hygiene & Kemandirian Rutinitas Pagi (ADL)',
      confidenceScore: 99,
      alasanKesesuaian:
        'Kedisiplinan bangun tidur tepat waktu pukul 04.30 WIB, manajemen higienitas tidur malam (sleep hygiene), serta kemandirian merapikan tempat tidur dan persiapan pagi merupakan indikator inti Kemandirian Peserta Didik (ADL) pada RHK 2.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['2'],
      gambaranKasus:
        '[TEMPLATE RHK 2 — PERMASALAHAN BANGUN TIDUR] Siswa sulit dibangunkan pada pukul 04.30 WIB, sering menarik selimut dan tidur kembali setelah dibangunkan, atau bangun kesiangan akibat begadang mengobrol larut malam di kamar asrama sehingga menghambat persiapan pagi.',
      metodeIntervensiPeksos: 'Task-Centered ADL Model (Reid & Epstein), Sleep Hygiene Regulation, Behavioral Chaining & Wake-Up Buddy System',
      landasanTeori:
        'Integrasi Task-Centered Casework Pekerjaan Sosial (Reid & Epstein), Modifikasi Perilaku Rantai Kebiasaan (Behavioral Chaining Skinner), serta Neurosains Ritme Sirkadian & Higienitas Tidur Remaja (Sleep Hygiene).',
      tahapanIntervensi: [
        '1. Mekanisme Tahap 1 (Deteksi & Asesmen Pola Tidur): Memetakan penyebab sulit bangun pagi (kebiasaan begadang mengobrol, kelelahan fisik, atau disregulasi jam biologis)',
        '2. Mekanisme Tahap 2 (Pembangungan Persuasif Bertahap Pukul 04.30 WIB): Menyalakan lampu kamar, membuka ventilasi udara, menyapa siswa secara humanis, dan memastikan siswa duduk/berdiri meninggalkan kasur',
        '3. Mekanisme Tahap 3 (Aktivasi Rantai ADL Pagi): Mengarahkan siswa langsung mencuci muka/berwudhu dan menerapkan disiplin "2 Menit Merapikan Tempat Tidur & Lipat Selimut"',
        '4. Mekanisme Tahap 4 (Penertiban Jam Malam & Wake-Up Buddy): Menegakkan aturan matikan lampu (lights-out) pukul 21.30 WIB dan menunjuk teman sekamar sebagai pendamping bangun pagi',
        '5. Mekanisme Tahap 5 (Monitoring Kartu Kendali Pagi): Mencatat waktu bangun dan kerapian kasur setiap pagi pukul 06.00 WIB disertai penguatan positif (Positive Reinforcement)'
      ],
      penyelesaianKonkret:
        'Membangunkan siswa secara konsisten pukul 04.30 WIB hingga benar-benar beranjak ke kamar mandi, menertibkan jam tidur malam pukul 21.30 WIB, dan melatih siswa langsung merapikan kasur begitu bangun.',
      solusiLaporan:
        'Menerapkan intervensi Pekerjaan Sosial berbasis Task-Centered Model (Reid & Epstein), Behavioral Chaining, dan Neurosains Sleep Hygiene. Mekanisme yang dilakukan: (1) Asesmen pola tidur malam dan identifikasi faktor begadang/kelelahan; (2) Pembangungan persuasif bertahap pukul 04.30 WIB hingga siswa beranjak dari kasur; (3) Pembiasaan langsung cuci muka/wudhu dan merapikan tempat tidur dalam 2 menit; (4) Penegakan jam tidur malam (lights-out pukul 21.30 WIB) & sistem Wake-Up Buddy; (5) Evaluasi harian pada Kartu Kendali Kemandirian (ADL).',
      rekomendasiTindakLanjut: [
        'Lakukan patroli jam tenang malam pukul 21.30 WIB untuk memastikan seluruh kamar sudah memadamkan lampu utama.',
        'Berikan penghargaan mingguan "Kamar Paling Disiplin Bangun Pagi" saat apel asrama.'
      ]
    };
  }

  // Template RHK: SHOLAT & IBADAH -> RHK 3
  if (
    text.includes('sholat') ||
    text.includes('shalat') ||
    text.includes('masbuq') ||
    text.includes('musala') ||
    text.includes('masjid') ||
    text.includes('berjamaah') ||
    text.includes('wudhu') ||
    text.includes('subuh')
  ) {
    return {
      recommendedRhk: '3',
      rhkBadge: 'TEMPLATE RHK 3 - Bimbingan Aspek Kehidupan',
      rhkTitle: OFFICIAL_RHK_TITLES['3'],
      kategoriTupoksi: '[TEMPLATE RHK 3] Pembinaan Kedisiplinan Sholat Fardhu Berjamaah, Kekhusyukan Ibadah & Bimbingan Rohani',
      confidenceScore: 99,
      alasanKesesuaian:
        'Pembiasaan sholat fardhu lima waktu secara berjamaah, penanganan siswa yang menunda waktu sholat atau bersembunyi di kamar, serta pembinaan adab ibadah dan mengaji merupakan inti pembinaan aspek kehidupan spiritual-sosial pada RHK 3.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['3'],
      gambaranKasus:
        '[TEMPLATE RHK 3 — PERMASALAHAN SHOLAT & IBADAH] Siswa kerap terlambat (masbuq) atau menunda panggilan azan, sengaja bersembunyi di kamar/kamar mandi saat waktu sholat berjamaah, atau bercanda dan kurang tertib gerakan/bacaan sholat di shaf belakang.',
      metodeIntervensiPeksos: 'Social Group Work (Toseland & Rivas), Spiritual Casework, Scaffolding Praktik Ibadah & Ecological Supervision',
      landasanTeori:
        'Integrasi Metode Pekerjaan Sosial dengan Kelompok (Social Group Work Toseland & Rivas), Teori Perkembangan Moral-Spiritual (Kohlberg & Fowler), serta Pedagogi Keagamaan Inklusif (Scaffolding Vygotsky).',
      tahapanIntervensi: [
        '1. Mekanisme Tahap 1 (Early Prompting & Sweeping Kamar): Mengaktifkan pengingat 15 menit sebelum azan, menyisir kamar/kamar mandi secara humanis, dan mengunci kamar selama jam sholat berjamaah',
        '2. Mekanisme Tahap 2 (Asesmen Hambatan Ibadah): Mengidentifikasi secara empatik apakah siswa menghindar karena belum hafal bacaan sholat, kelelahan, atau kurang pembiasaan dari rumah',
        '3. Mekanisme Tahap 3 (Penataan Shaf & Klinik Praktik Sholat): Menempatkan pendamping di shaf belakang untuk menjaga ketertiban serta memberikan bimbingan privat/kelompok kecil tata cara wudhu dan bacaan sholat',
        '4. Mekanisme Tahap 4 (Pemberdayaan Penggerak Sebaya): Menunjuk Duta Ibadah Kamar dan jadwal giliran muazin untuk membangun budaya saling mengingatkan',
        '5. Mekanisme Tahap 5 (Monitoring Jurnal Ibadah & Refleksi): Mencatat presensi sholat 5 waktu, memandu dzikir penenang jiwa, dan memberikan apresiasi ketekunan ibadah'
      ],
      penyelesaianKonkret:
        'Melakukan penyisiran persuasif ke kamar menjelang waktu sholat, mengatur ketertiban shaf di musala, membimbing bacaan sholat bagi siswa yang belum lancar, dan memantau presensi sholat berjamaah.',
      solusiLaporan:
        'Melaksanakan intervensi Pekerjaan Sosial berbasis Social Group Work (Toseland & Rivas), Teori Perkembangan Moral-Spiritual (Kohlberg), dan Scaffolding Ibadah. Mekanisme yang dilakukan: (1) Pengingat persiapan 15 menit pra-azan, penyisiran kamar persuasif, dan penguncian kamar saat jam sholat; (2) Asesmen diagnostik hambatan bacaan/gerakan sholat siswa; (3) Penataan shaf strategis & bimbingan praktik sholat/wudhu (tahsin sholat); (4) Penunjukan Duta Ibadah Kamar & jadwal muazin sebaya; (5) Monitoring presensi sholat 5 waktu dan evaluasi pembinaan rohani.',
      rekomendasiTindakLanjut: [
        'Kunci pintu kamar tidur asrama selama waktu sholat berjamaah berlangsung di musala.',
        'Selenggarakan klinik bimbingan bacaan sholat dan Iqro kelompok kecil secara rutin.'
      ]
    };
  }

  // 1. Direct Special Case Matchers for high-frequency user cases:
  // Kasus A: Tidak Mau Sekolah / Mogok Sekolah -> RHK 1
  if (
    text.includes('tidak mau sekolah') ||
    text.includes('enggan sekolah') ||
    text.includes('mogok sekolah') ||
    text.includes('malas sekolah') ||
    text.includes('bolos sekolah') ||
    text.includes('school refusal') ||
    text.includes('tidak mau masuk kelas')
  ) {
    return {
      recommendedRhk: '1',
      rhkBadge: 'RHK 1 - Bimbingan & Pengajaran Siswa',
      rhkTitle: OFFICIAL_RHK_TITLES['1'],
      kategoriTupoksi: 'Penanganan Siswa Tidak Mau Sekolah (School Refusal) & Motivasi Akademik',
      confidenceScore: 98,
      alasanKesesuaian:
        'Penanganan siswa yang menolak berangkat sekolah (school refusal), mogok masuk kelas, atau kehilangan motivasi belajar pagi merupakan tupoksi utama Wali Asuh pada RHK 1 (Bimbingan dan Pengajaran kepada Siswa Peserta Didik).',
      judulRekomendasi: OFFICIAL_RHK_TITLES['1'],
      gambaranKasus:
        'Siswa menolak berangkat ke sekolah di pagi hari (mogok sekolah / school refusal), mengunci diri di kamar asrama, dan mengeluhkan kecemasan menghadapi pelajaran maupun dinamika pergaulan di kelas.',
      metodeIntervensiPeksos: 'Motivational Interviewing (MI), CBT Dasar & Graded Exposure Pendampingan Kelas',
      landasanTeori:
        'Integrasi Teori Pekerjaan Sosial Sekolah (Ecological Systems Bronfenbrenner), Teori Self-Determination (Deci & Ryan), Psikologi Pendidikan (Cognitive Behavioral Therapy / CBT), dan Pedagogi Inklusif untuk mengidentifikasi akar penghindaran sekolah serta membangun kembali rasa aman dan motivasi intrinsik belajar.',
      tahapanIntervensi: [
        '1. Engagement & Rapport Building empatik menggunakan komunikasi terapeutik OARS di kamar asrama tanpa paksaan kasar',
        '2. Asesmen biopsikososial & diagnostik pedagogis penyebab penolakan sekolah (kesulitan pelajaran, kecemasan sosial, atau kelelahan)',
        '3. Case Conference singkat bersama Wali Kelas dan Guru BK untuk menciptakan ekosistem sambutan kelas yang ramah',
        '4. Implementasi Graded Exposure (mengantar siswa secara suportif hingga masuk ke ruang kelas) dan evaluasi buku log'
      ],
      penyelesaianKonkret:
        'Mendampingi siswa bersiap pagi, memastikan asupan sarapan bergizi, mengantar sampai ke pintu kelas bersama wali kelas, serta mendampingi belajar malam dengan metode scaffolding agar tidak tertinggal pelajaran.',
      solusiLaporan:
        'Melakukan pendekatan konseling empatik pagi hari berbasis Motivational Interviewing dan Cognitive Behavioral Therapy (CBT), melaksanakan asesmen diagnostik lintas keilmuan (Pekerjaan Sosial, Psikologi Pendidikan & Pedagogi) bersama wali kelas, memberikan penguatan bertahap (graded exposure), serta mengantar siswa hingga masuk ke ruang kelas sesuai standar kinerja Pekerja Sosial.',
      rekomendasiTindakLanjut: [
        'Lakukan evaluasi harian bersama wali kelas terkait kehadiran dan keberfungsian akademik siswa di kelas.',
        'Pasangkan siswa dengan teman sebangku yang suportif (Study Buddy) untuk berangkat sekolah bersama.'
      ]
    };
  }

  // Kasus B: Atribut Sekolah Tidak Lengkap -> RHK 1
  if (
    text.includes('atribut') ||
    text.includes('seragam tidak lengkap') ||
    text.includes('tidak pakai dasi') ||
    text.includes('tidak pakai topi') ||
    text.includes('ikat pinggang') ||
    text.includes('sabuk') ||
    (text.includes('kaos kaki') && (text.includes('sekolah') || text.includes('upacara') || text.includes('atribut') || text.includes('lengkap')))
  ) {
    return {
      recommendedRhk: '1',
      rhkBadge: 'RHK 1 - Bimbingan & Pengajaran Siswa',
      rhkTitle: OFFICIAL_RHK_TITLES['1'],
      kategoriTupoksi: 'Pembinaan Kedisiplinan Atribut Seragam Sekolah & Kesiapan Belajar',
      confidenceScore: 97,
      alasanKesesuaian:
        'Pembinaan kerapian dan kelengkapan atribut seragam sekolah (topi, dasi, ikat pinggang, kaos kaki, papan nama) sebelum berangkat belajar maupun upacara merupakan bagian dari bimbingan kedisiplinan siswa pada RHK 1.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['1'],
      gambaranKasus:
        'Ditemukan siswa yang berangkat sekolah atau mengikuti apel pagi dengan atribut seragam tidak lengkap (tidak memakai topi, dasi, ikat pinggang hitam, kaos kaki sesuai ketentuan, atau papan nama) akibat kurang tertib menyiapkan perlengkapan sejak malam hari.',
      metodeIntervensiPeksos: 'Self-Management Checklist, Behavioral Modification (Kazdin) & Behavioral Contracting',
      landasanTeori:
        'Integrasi Teori Modifikasi Perilaku Pekerjaan Sosial (Kazdin), Teori Manajemen Diri & Self-Regulation (Bandura), serta Neurosains Fungsi Eksekutif Remaja melalui pembiasaan kesiapan perlengkapan sekolah malam hari dan inspeksi kerapian terstruktur.',
      tahapanIntervensi: [
        '1. Inspeksi barisan apel pagi di halaman asrama sebelum keberangkatan ke sekolah',
        '2. Melengkapi atribut yang tertinggal di lemari kamar dan membimbing cara pemakaian yang rapi',
        '3. Menerapkan Ceklis Persiapan Seragam Malam Hari (Self-Monitoring sebelum tidur pukul 21.00 WIB)',
        '4. Memberikan penguatan positif (Token Economy) bagi kamar dengan kelengkapan atribut 100%'
      ],
      penyelesaianKonkret:
        'Menyediakan gantungan khusus atribut sekolah (dasi, topi, sabuk) di pintu lemari masing-masing siswa serta memeriksa kesiapan atribut setiap malam seusai belajar mandiri.',
      solusiLaporan:
        'Melaksanakan inspeksi kerapian seragam pagi sebelum berangkat sekolah, menerapkan intervensi Pekerjaan Sosial berbasis Behavioral Modification (Kazdin) dan Self-Management Checklist (Psikologi Kognitif-Perilaku Bandura) sejak malam hari, serta membina kesadaran disiplin tata tertib sekolah.',
      rekomendasiTindakLanjut: [
        'Pastikan setiap atribut seragam (topi, dasi, sabuk) telah diberi label nama siswa agar tidak tertukar.',
        'Lakukan pengecekan kesiapan seragam setiap Minggu sore untuk jadwal sekolah sepekan ke depan.'
      ]
    };
  }

  // Kasus C: Tidak Mau Upacara / Bolos Upacara -> RHK 1
  if (
    text.includes('tidak mau upacara') ||
    text.includes('enggan upacara') ||
    text.includes('malas upacara') ||
    text.includes('bolos upacara') ||
    text.includes('menolak upacara') ||
    text.includes('sembunyi saat upacara')
  ) {
    return {
      recommendedRhk: '1',
      rhkBadge: 'RHK 1 - Bimbingan & Pengajaran Siswa',
      rhkTitle: OFFICIAL_RHK_TITLES['1'],
      kategoriTupoksi: 'Pembinaan Nasionalisme & Penanganan Siswa Enggan Mengikuti Upacara',
      confidenceScore: 98,
      alasanKesesuaian:
        'Bimbingan kedisiplinan mengikuti upacara bendera, penanaman karakter nasionalisme, dan pengawalan barisan peleton siswa merupakan variabel utama dalam RHK 1.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['1'],
      gambaranKasus:
        'Siswa menolak atau sengaja bersembunyi di kamar asrama/kamar mandi karena tidak mau mengikuti upacara bendera hari Senin dengan alasan malas berdiri lama di lapangan dan kurang memahami makna upacara kebangsaan.',
      metodeIntervensiPeksos: 'Persuasive Guidance, Civic Psychoeducation & Behavioral Reinforcement',
      landasanTeori:
        'Integrasi Pekerjaan Sosial Pendidikan, Pedagogi Kewarganegaraan (Civic Character Building), Psikologi Perilaku (Positive Reinforcement), dan Ilmu Kesehatan Masyarakat (kesiapan sarapan & hidrasi sebelum aktivitas lapangan).',
      tahapanIntervensi: [
        '1. Penyisiran kamar asrama pukul 06.45 WIB dan komunikasi persuasif OARS kepada siswa yang menghindar',
        '2. Pemeriksaan kondisi fisiologis (memastikan siswa sudah sarapan bergizi dan minum air putih cukup)',
        '3. Psikoedukasi nilai nasionalisme, disiplin, dan tanggung jawab sebagai pelajar Sekolah Rakyat',
        '4. Pendampingan langsung siswa di barisan peleton upacara hingga selesai dengan tertib'
      ],
      penyelesaianKonkret:
        'Mengajak siswa bergabung ke lapangan upacara secara persuasif, mengawal di dekat barisan, serta melibatkan siswa secara bertahap dalam latihan petugas upacara agar tumbuh rasa bangga.',
      solusiLaporan:
        'Melakukan pendekatan konseling persuasif (Motivational Interviewing) dan psikoedukasi wawasan kebangsaan (Pedagogi Karakter), memastikan kesiapan fisiologis sarapan dan hidrasi siswa (Kesehatan Masyarakat), mendampingi langsung siswa menuju barisan peleton, serta memberikan penguatan positif sesuai standar kinerja Pekerja Sosial.',
      rekomendasiTindakLanjut: [
        'Wajibkan seluruh siswa sarapan pagi pukul 06.00 WIB sebelum apel upacara hari Senin.',
        'Kunci pintu kamar asrama selama jam pelaksanaan upacara bendera berlangsung.'
      ]
    };
  }

  // Kasus D: Template RHK Permasalahan Makan (Tidak Mau Makan / Mogok Makan / Pilih-pilih Makanan) -> RHK 2
  if (
    text.includes('tidak mau makan') ||
    text.includes('mogok makan') ||
    text.includes('susah makan') ||
    text.includes('enggan makan') ||
    text.includes('malas makan') ||
    text.includes('menolak makan') ||
    text.includes('pilih-pilih makanan') ||
    text.includes('picky eater') ||
    text.includes('membuang makanan') ||
    text.includes('menyisakan makanan')
  ) {
    return {
      recommendedRhk: '2',
      rhkBadge: 'TEMPLATE RHK 2 - Kemandirian Peserta Didik',
      rhkTitle: OFFICIAL_RHK_TITLES['2'],
      kategoriTupoksi: '[TEMPLATE RHK 2] Pemenuhan Kebutuhan Dasar Gizi, Perawatan Diri & Kemandirian Makan (ADL)',
      confidenceScore: 99,
      alasanKesesuaian:
        'Kemandirian makan teratur, pemenuhan asupan nutrisi bergizi, ketertiban adab ruang makan, serta perawatan kesehatan tubuh merupakan bagian pokok dari Activities of Daily Living (ADL) dan kemandirian fisik peserta didik pada RHK 2.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['2'],
      gambaranKasus:
        '[TEMPLATE RHK 2 — PERMASALAHAN MAKAN] Siswa menolak makan pada jam makan asrama (mogok makan), pilih-pilih makanan (picky eater) menolak sayur/lauk bergizi, atau menyisakan porsi makanan di nampan karena mengonsumsi jajanan instan sehingga berisiko lemas dan defisiensi nutrisi.',
      metodeIntervensiPeksos: 'Biopsychosocial Nutrition Assessment, Task-Centered Casework, Gradual Exposure & Supportive Mealtime Accompaniment',
      landasanTeori:
        'Integrasi Model Biopsikososial (Engel), Task-Centered Model Pekerjaan Sosial (Reid & Epstein), Ilmu Gizi & Kesehatan Masyarakat (Pedoman Gizi Seimbang), serta Psikologi Perilaku (Gradual Exposure & Behavioral Chaining) untuk mengatasi hambatan makan.',
      tahapanIntervensi: [
        '1. Mekanisme Tahap 1 (Deteksi & Asesmen Biopsikososial): Memeriksa kehadiran siswa di ruang makan serta mengidentifikasi penyebab penolakan makan (keluhan lambung/mulut, faktor sensorik menu, atau homesick)',
        '2. Mekanisme Tahap 2 (Pendampingan Makan Terapeutik & Gradual Exposure): Menemani siswa makan secara hangat di ruang makan komunal dan memperkenalkan sayur/lauk bergizi secara bertahap',
        '3. Mekanisme Tahap 3 (Regulasi Jadwal Jajan & Modifikasi Porsi): Melarang konsumsi jajanan instan 2 jam sebelum jam makan utama serta menyajikan makanan hangat bekerja sama dengan petugas dapur',
        '4. Mekanisme Tahap 4 (Psikoedukasi Gizi & Rantai ADL Ruang Makan): Mengedukasi pedoman "Isi Piringku" dan membimbing alur mandiri (Makan Tuntas -> Cuci Nampan & Gelas Sendiri)',
        '5. Mekanisme Tahap 5 (Monitoring Log Gizi & Koordinasi UKS): Mencatat ketuntasan porsi makan harian selama 7 hari serta memantau status gizi siswa bersama petugas UKS'
      ],
      penyelesaianKonkret:
        'Menemani siswa makan dengan sabar di ruang makan asrama, menyajikan makanan dalam kondisi hangat, membatasi jajanan instan sebelum jam makan utama, dan membimbing cuci alat makan mandiri.',
      solusiLaporan:
        'Melakukan intervensi Pekerjaan Sosial berbasis Model Biopsikososial (Engel), Task-Centered Casework (Reid & Epstein), dan Ilmu Gizi Kesehatan Masyarakat. Mekanisme yang dilakukan: (1) Deteksi & asesmen biopsikososial penyebab masalah makan; (2) Pendampingan makan hangat & pengenalan sayur/protein bertahap (Gradual Exposure); (3) Pembatasan jajanan instan pra-makan & koordinasi menu hangat bersama dapur; (4) Edukasi Gizi Seimbang & pembiasaan cuci alat makan mandiri; (5) Monitoring buku log gizi harian bersama petugas UKS.',
      rekomendasiTindakLanjut: [
        'Pantau indeks massa tubuh (IMT) dan ketuntasan porsi makan harian siswa dalam buku log gizi kamar.',
        'Terapkan aturan tidak jajan makanan ringan 2 jam sebelum jadwal makan utama asrama.'
      ],
      subTopikKeluargaKesehatan: 'kesehatan_anak'
    };
  }

  // Kasus E: Baju Hilang / Pakaian Tertukar di Jemuran -> RHK 2
  if (
    text.includes('baju hilang') ||
    text.includes('pakaian hilang') ||
    text.includes('seragam hilang') ||
    text.includes('celana hilang') ||
    text.includes('tertukar di jemuran') ||
    text.includes('baju tertukar') ||
    text.includes('barang hilang') ||
    text.includes('kaos kaki hilang')
  ) {
    return {
      recommendedRhk: '2',
      rhkBadge: 'RHK 2 - Kemandirian Peserta Didik',
      rhkTitle: OFFICIAL_RHK_TITLES['2'],
      kategoriTupoksi: 'Kemandirian Pengelolaan Pakaian & Manajemen Barang Pribadi (ADL)',
      confidenceScore: 98,
      alasanKesesuaian:
        'Keterampilan mencuci, menjemur, mengangkat jemuran, menata lemari, dan menjaga kepemilikan pakaian pribadi merupakan indikator utama Kemandirian Peserta Didik (Activities of Daily Living / ADL) pada RHK 2.',
      judulRekomendasi: OFFICIAL_RHK_TITLES['2'],
      gambaranKasus:
        'Siswa melaporkan baju seragam atau pakaian hariannya hilang/tertukar di area jemuran dan lemari kamar asrama akibat belum memberi label nama pada kerah pakaian serta lupa mengangkat jemuran saat sudah kering.',
      metodeIntervensiPeksos: 'Task-Centered ADL Training, Behavioral Chaining & Name Tagging System',
      landasanTeori:
        'Integrasi Task-Centered Model Pekerjaan Sosial (Reid & Epstein), Pelatihan Keterampilan Hidup Mandiri (Activities of Daily Living / ADL), Psikologi Perilaku (Behavioral Chaining Skinner), dan Manajemen Ergonomi Kamar Asrama.',
      tahapanIntervensi: [
        '1. Menelusuri area jemuran komunal, keranjang pakaian temuan (lost & found), dan lemari kamar bersama siswa',
        '2. Menerapkan sistem pelabelan identitas permanen (Name Tagging System) menggunakan spidol tekstil pada seluruh pakaian siswa',
        '3. Membagikan gantungan baju (hanger) dan penjepit jemuran berlabel nomor kamar',
        '4. Menetapkan kontrak tugas harian (Task-Centered) jadwal angkat dan lipat jemuran setiap sore pukul 16.00 WIB'
      ],
      penyelesaianKonkret:
        'Menemukan kembali pakaian yang tertukar melalui pengecekan bersama antar-kamar, memberi nama pada setiap helai seragam/pakaian, serta melatih siswa mencatat kartu inventaris pakaian di pintu lemarinya.',
      solusiLaporan:
        'Melakukan penelusuran bersama di area jemuran dan kamar asrama, menerapkan sistem pelabelan nama permanen (Name Tagging System) pada seluruh pakaian siswa, menetapkan jadwal angkat jemuran sore, serta melatih tanggung jawab pengelolaan barang pribadi berbasis Task-Centered Model (Reid & Epstein) dan Behavioral Chaining (ADL).',
      rekomendasiTindakLanjut: [
        'Sediakan keranjang khusus "Pakaian Temuan Jemuran" di setiap lorong asrama.',
        'Lakukan inspeksi kerapian lemari dan audit kartu inventaris seragam setiap hari Sabtu.'
      ]
    };
  }

  // 2. Check similarity against all 1,002 scenarios in RHK_DATA (167 per RHK)
  const words = text
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4);

  let bestScenarioMatch: {
    rhk: '1' | '2' | '3' | '4' | '5' | '6';
    label: string;
    p: string;
    s: string;
    matchScore: number;
  } | null = null;

  if (words.length >= 2) {
    (['1', '2', '3', '4', '5', '6'] as const).forEach((rhkKey) => {
      const cat = RHK_DATA[rhkKey];
      if (!cat) return;
      cat.scenarios.forEach((sc) => {
        const targetText = `${sc.label} ${sc.p}`.toLowerCase();
        let mScore = 0;
        words.forEach((w) => {
          if (targetText.includes(w)) {
            mScore += w.length >= 6 ? 3 : 2;
          }
        });
        if (mScore >= 6 && (!bestScenarioMatch || mScore > bestScenarioMatch.matchScore)) {
          bestScenarioMatch = {
            rhk: rhkKey,
            label: sc.label.replace(/^Opsi\s+\d+:\s*/i, ''),
            p: sc.p,
            s: sc.s,
            matchScore: mScore
          };
        }
      });
    });
  }

  // Scoring weights for each RHK
  let score1 = 0;
  let score2 = 0;
  let score3 = 0;
  let score4 = 0;
  let score5 = 0;
  let score6 = 0;

  const rhk1Keywords = [
    'belajar', 'pr', 'tugas', 'sekolah', 'masuk kelas', 'pelajaran', 'matematika', 'membaca', 'menulis', 'remedial',
    'lambat belajar', 'slow learner', 'konsentrasi', 'inatensi', 'distraksi', 'nilai', 'akademik', 'ujian',
    'upacara', 'bendera', 'senin', 'nasionalisme', 'pbb', 'baris', 'petugas upacara', 'phbn', 'ikrar',
    'atribut', 'topi', 'dasi', 'sabuk', 'ikat pinggang', 'seragam sekolah', 'prokrastinasi', 'menunda tugas',
    'buku catatan', 'rapor', 'lks', 'buku paket', 'alat tulis', 'menyontek', 'pramuka'
  ];

  const rhk2Keywords = [
    'makan', 'tidak mau makan', 'mogok makan', 'sayur', 'gizi', 'nasi', 'lapar', 'jajan',
    'baju hilang', 'pakaian hilang', 'tertukar', 'cuci', 'mencuci', 'pakaian', 'baju', 'jemuran', 'setrika',
    'kotor', 'kamar', 'tempat tidur', 'sprei', 'kasur', 'lemari', 'loker', 'kunci', 'piket', 'kebersihan',
    'sampah', 'kumuh', 'berantakan', 'bangun pagi', 'terlambat bangun', 'begadang', 'tidur larut',
    'hygiene', 'mandi', 'sabun', 'handuk', 'sikat gigi', 'bau badan', 'kuku', 'rambut', 'sepatu', 'kaos kaki',
    'adl', 'kemandirian', 'kesehatan', 'sakit', 'demam', 'pusing', 'flu', 'mual', 'muntah', 'diare',
    'gatal', 'mengompol', 'uks', 'p3k', 'obat', 'istirahat baring', 'tirah baring', 'klinik', 'puskesmas', 'phbs',
    'uang saku', 'boros'
  ];

  const rhk3Keywords = [
    'shalat', 'sholat', 'ibadah', 'subuh', 'maghrib', 'isya', 'zuhur', 'ashar', 'musala', 'masjid',
    'berjamaah', 'azan', 'wudhu', 'mengaji', 'qur\'an', 'al-qur\'an', 'iqro', 'tajwid', 'tadarus',
    'doa', 'sopan', 'santun', 'adab', 'etika', 'tata krama', 'berkomunikasi', 'bicara kasar', 'umpatan',
    'ejek', 'bergaul', 'sosialisasi', 'interaksi sosial', 'kunjungan', 'orang tua', 'ortu', 'wali murid',
    'ayah', 'ibu', 'besuk', 'keluarga', 'pola asuh', 'kontrak perilaku', 'konsultasi perkembangan',
    'senioritas', 'aturan asrama', 'jam malam', 'izin keluar', 'ketua kamar', 'kerja bakti'
  ];

  const rhk4Keywords = [
    'emosi', 'marah', 'amuk', 'tantrum', 'agresif', 'memukul', 'berkelahi', 'menangis', 'sedih',
    'depresi', 'murung', 'menyendiri', 'mengurung diri', 'anxiety', 'cemas', 'panik', 'trauma',
    'harga diri', 'minder', 'rendah diri', 'percaya diri', 'self-esteem', 'homesick', 'homesickness',
    'rindu rumah', 'kesepian', 'stres', 'regulasi emosi', 'katarsis', 'ventilasi emosi', 'self-harm',
    'mimpi buruk', 'putus asa', 'kecewa', 'dendam', 'takut gelap', 'fobia', 'muhasabah'
  ];

  const rhk5Keywords = [
    'berkebutuhan khusus', 'abk', 'disabilitas', 'difabel', 'tuna rungu', 'tuna netra', 'tuna daksa',
    'tuna grahita', 'autis', 'autisme', 'adhd', 'hiperaktif', 'inklusi', 'wicara', 'bisu', 'tuli',
    'kursi roda', 'tongkat', 'sensorik', 'aksesibilitas', 'disleksia', 'dispraksia', 'ekolalia', 'stimming', 'iep', 'ppi'
  ];

  const rhk6Keywords = [
    'surat tugas', 'st-', 'penugasan direktur', 'penugasan pimpinan', 'kepala sekolah', 'pelatihan', 'diklat', 'bimtek',
    'workshop', 'seminar', 'webinar', 'rapat koordinasi', 'mpls', 'kepanitiaan', 'piket operasional',
    'dinas luar', 'pengganti piket', 'perintah atasan', 'home visit', 'case conference', 'akreditasi', 'audit',
    'drone', 'pesawat drone', 'penerbangan drone', 'sentra budi perkasa', 'shoot orbit', 'orbit', 'cinematik', 'sinematik', 'pre-flight'
  ];

  rhk1Keywords.forEach((kw) => {
    if (text.includes(kw)) score1 += kw.length > 5 ? 3 : 2;
  });
  rhk2Keywords.forEach((kw) => {
    if (text.includes(kw)) score2 += kw.length > 5 ? 3 : 2;
  });
  rhk3Keywords.forEach((kw) => {
    if (text.includes(kw)) score3 += kw.length > 5 ? 3 : 2;
  });
  rhk4Keywords.forEach((kw) => {
    if (text.includes(kw)) score4 += kw.length > 5 ? 3 : 2;
  });
  rhk5Keywords.forEach((kw) => {
    if (text.includes(kw)) score5 += kw.length > 5 ? 4 : 3;
  });
  rhk6Keywords.forEach((kw) => {
    if (text.includes(kw)) score6 += kw.length > 5 ? 4 : 3;
  });

  if (bestScenarioMatch) {
    const matched = bestScenarioMatch as {
      rhk: '1' | '2' | '3' | '4' | '5' | '6';
      label: string;
      p: string;
      s: string;
      matchScore: number;
    };
    if (matched.rhk === '1') score1 += 6;
    if (matched.rhk === '2') score2 += 6;
    if (matched.rhk === '3') score3 += 6;
    if (matched.rhk === '4') score4 += 6;
    if (matched.rhk === '5') score5 += 6;
    if (matched.rhk === '6') score6 += 6;
  }

  if (text.includes('upacara') || text.includes('pr') || text.includes('belajar') || text.includes('sekolah') || text.includes('atribut')) score1 += 5;
  if (text.includes('cuci') || text.includes('baju') || text.includes('makan') || text.includes('kamar kotor') || text.includes('demam') || text.includes('sakit') || text.includes('uks')) score2 += 6;
  if (text.includes('shalat') || text.includes('mengaji') || text.includes('kunjungan orang tua') || text.includes('pola asuh')) score3 += 6;
  if (text.includes('menangis histeris') || text.includes('trauma') || text.includes('pukul') || text.includes('marah')) score4 += 5;
  if (text.includes('abk') || text.includes('disabilitas')) score5 += 10;
  if (
    text.includes('surat tugas') ||
    text.includes('pelatihan') ||
    text.includes('drone') ||
    text.includes('sentra budi perkasa') ||
    text.includes('shoot orbit') ||
    text.includes('cinematik')
  ) {
    score6 += 10;
  }

  const scores = [
    { rhk: '1' as const, score: score1 },
    { rhk: '2' as const, score: score2 },
    { rhk: '3' as const, score: score3 },
    { rhk: '4' as const, score: score4 },
    { rhk: '5' as const, score: score5 },
    { rhk: '6' as const, score: score6 }
  ];

  scores.sort((a, b) => b.score - a.score);
  const best = scores[0].score > 0 ? scores[0].rhk : '3';

  const totalScore = scores.reduce((sum, s) => sum + s.score, 0);
  const confidence = totalScore > 0 ? Math.min(99, Math.max(78, Math.round((scores[0].score / totalScore) * 100) + 20)) : 84;
  const officialTitle = getOfficialRhkTitle(best);

  if (best === '1') {
    const isUpacara = text.includes('upacara') || text.includes('bendera');
    if (isUpacara) {
      return {
        recommendedRhk: '1',
        rhkBadge: 'RHK 1 - Pengajaran & Pembinaan Siswa',
        rhkTitle: officialTitle,
        kategoriTupoksi: 'Pembinaan Kedisiplinan Upacara & Karakter Nasionalisme',
        confidenceScore: confidence,
        alasanKesesuaian: 'Upacara bendera dan pelatihan petugas upacara merupakan instrumen formal pengajaran karakter kebangsaan, kedisiplinan baris-berbaris (PBB), dan kepatuhan tata tertib yang menjadi tugas pokok Wali Asuh dalam RHK 1.',
        judulRekomendasi: officialTitle,
        gambaranKasus: bestScenarioMatch?.rhk === '1' ? bestScenarioMatch.p : 'Siswa mengalami kecemasan performa (stage fright) dan kesulitan konsentrasi barisan akibat kurangnya pembiasaan sikap tegap dan penghayatan nilai patriotisme.',
        metodeIntervensiPeksos: 'Behavioral Rehearsal (Gladi Resik Terarah), Desensitisasi Kognitif & Civic Pedagogy',
        landasanTeori: 'Integrasi Teori Modifikasi Perilaku Pekerjaan Sosial (Skinner & Kazdin), Social Learning Theory (Bandura), dan Psikologi Kognitif untuk mereduksi kecemasan panggung melalui modeling positif dan penguatan bertahap.',
        tahapanIntervensi: [
          '1. Asesmen kecemasan dan kesiapan fisik/hidrasi siswa sebelum upacara',
          '2. Latihan pernapasan diafragma (autonomic regulation) dan afirmasi mental',
          '3. Gladi kotor dan gladi bersih terarah dengan umpan balik suportif Peksos',
          '4. Pengawalan langsung di barisan peleton upacara dan evaluasi bersama'
        ],
        penyelesaianKonkret: 'Melakukan pendampingan gladi intensif, menunjuk pendamping sebaya (peer support), serta memberikan apresiasi verbal pasca-upacara untuk meningkatkan self-efficacy.',
        solusiLaporan: bestScenarioMatch?.rhk === '1' ? bestScenarioMatch.s : 'Melaksanakan bimbingan kesiapan mental dan latihan baris-berbaris terstruktur berbasis Behavioral Rehearsal (Kazdin) & Social Learning Theory (Bandura), mengawal kedisiplinan barisan peleton, serta menanamkan nilai nasionalisme sesuai standar kinerja Pekerja Sosial.',
        rekomendasiTindakLanjut: [
          'Jadwalkan rotasi petugas upacara secara bertahap agar seluruh siswa memiliki kepercayaan diri.',
          'Lakukan evaluasi briefing singkat setiap hari Senin pagi sebelum bel upacara berbunyi.'
        ]
      };
    }

    return {
      recommendedRhk: '1',
      rhkBadge: 'RHK 1 - Bimbingan & Pengajaran Siswa',
      rhkTitle: officialTitle,
      kategoriTupoksi: 'Pendampingan Belajar Mandiri, Kedisiplinan Sekolah & Remedial Akademik',
      confidenceScore: confidence,
      alasanKesesuaian: 'Kendala kehadiran sekolah, kelengkapan atribut, pengerjaan tugas, serta kesulitan memahami materi sekolah berada langsung dalam lingkup tugas bimbingan dan pengajaran (RHK 1) Wali Asuh.',
      judulRekomendasi: officialTitle,
      gambaranKasus: bestScenarioMatch?.rhk === '1'
        ? bestScenarioMatch.p
        : 'Siswa mengalami beban kognitif (cognitive overload), kesulitan membagi prioritas tugas sekolah, dan rentan mengalami demotivasi belajar saat menghadapi materi yang belum dipahami.',
      metodeIntervensiPeksos: 'Scaffolding Method (Vygotsky), Behavioral Modification & Ecological Systems Arrangement',
      landasanTeori: 'Integrasi Teori Pekerjaan Sosial Sekolah (Ecological Systems Bronfenbrenner), Zone of Proximal Development (Vygotsky), Psikologi Pendidikan (Self-Regulated Learning Zimmerman), dan Neurosains Kognitif.',
      tahapanIntervensi: [
        '1. Asesmen diagnostik materi atau kendala sekolah yang menjadi sumber hambatan siswa',
        '2. Membagi tugas besar menjadi subtugas terukur (cognitive chunking & step-by-step)',
        '3. Memberikan scaffolding (bantuan bertahap yang perlahan dikurangi hingga mandiri)',
        '4. Menetapkan kontrak waktu belajar malam dan persiapan sekolah minim distraksi'
      ],
      penyelesaianKonkret: 'Menyediakan lingkungan belajar tenang di ruang bimbingan asrama, memasangkan siswa dengan tutor sebaya yang berprestasi, dan memberikan token reward atas setiap tugas yang tuntas.',
      solusiLaporan: bestScenarioMatch?.rhk === '1'
        ? bestScenarioMatch.s
        : 'Menerapkan intervensi Pekerjaan Sosial berbasis Ecological Systems Theory (Bronfenbrenner) dan teknik Scaffolding Pedagogis (Vygotsky), menata jadwal belajar malam bebas distraksi, serta membimbing ketuntasan akademik sesuai standar kinerja Pekerja Sosial.',
      rekomendasiTindakLanjut: [
        'Koordinasikan perkembangan nilai dan catatan kesulitan belajar siswa dengan wali kelas di sekolah.',
        'Sediakan pojok baca dan lembar evaluasi belajar mandiri (study log) di asrama.'
      ]
    };
  }

  if (best === '2') {
    const isKesehatan = text.includes('sakit') || text.includes('demam') || text.includes('uks') || text.includes('obat') || text.includes('pusing') || text.includes('diare') || text.includes('gatal');
    if (isKesehatan) {
      return {
        recommendedRhk: '2',
        rhkBadge: 'RHK 2 - Kemandirian & Perawatan Diri',
        rhkTitle: officialTitle,
        kategoriTupoksi: 'Pemantauan Kesehatan, Penanganan UKS & Perawatan Diri',
        confidenceScore: confidence,
        alasanKesesuaian: 'Pemeliharaan kesehatan fisik, tindakan pertolongan pertama di UKS, dan pembiasaan Pola Hidup Bersih Sehat (PHBS) adalah pilar esensial kemandirian fisik peserta didik (RHK 2).',
        judulRekomendasi: officialTitle,
        gambaranKasus: bestScenarioMatch?.rhk === '2' ? bestScenarioMatch.p : 'Siswa mengalami penurunan daya tahan tubuh, keletihan fisik, atau keluhan psikosomatis yang memerlukan pemisahan istirahat di ruang UKS guna mencegah transmisi penyakit di lingkungan asrama komunal.',
        metodeIntervensiPeksos: 'Biopsychosocial Support (Engel), Health Advocacy & PHBS Casework',
        landasanTeori: 'Integrasi Model Biopsikososial Pekerjaan Sosial Medis (Engel), Ilmu Kesehatan Masyarakat & Epidemiologi Komunal Asrama (PHBS), serta Psikologi Klinis Anak untuk meredakan kecemasan saat sakit jauh dari keluarga.',
        tahapanIntervensi: [
          '1. Pemeriksaan tanda vital (suhu tubuh, keluhan fisik, hidrasi) di ruang UKS',
          '2. Tindakan perawatan awal (tirah baring, hidrasi hangat, nutrisi lembut, P3K standar)',
          '3. Asesmen kecemasan psikosomatis dan pemberian komunikasi terapeutik OARS',
          '4. Advokasi kesehatan dan rujukan ke Puskesmas/Klinik Pratama bila gejala berlanjut',
          '5. Memberikan laporan kondisi transparan kepada orang tua/wali siswa'
        ],
        penyelesaianKonkret: 'Mengistirahatkan siswa di ruang isolasi UKS ber-SOP, memastikan asupan gizi dan obat teratur, serta mendampingi rujukan medis jika suhu >38.5°C.',
        solusiLaporan: bestScenarioMatch?.rhk === '2' ? bestScenarioMatch.s : 'Memberikan pertolongan pertama di ruang UKS asrama, memantau tanda vital secara berkala, menerapkan intervensi Pekerjaan Sosial berbasis Model Biopsikososial (Engel) & Ilmu Kesehatan Masyarakat (PHBS), serta mengoordinasikan rujukan medis dengan fasilitas kesehatan terdekat.',
        rekomendasiTindakLanjut: [
          'Lakukan sanitasi dan ventilasi berkala di kamar asrama tempat tidur siswa yang sakit.',
          'Tingkatkan edukasi minum air putih minimal 2 liter/hari dan konsumsi nutrisi penguat imunitas.'
        ],
        subTopikKeluargaKesehatan: 'kesehatan_anak'
      };
    }

    return {
      recommendedRhk: '2',
      rhkBadge: 'RHK 2 - Kemandirian Peserta Didik',
      rhkTitle: officialTitle,
      kategoriTupoksi: 'Pembiasaan ADL (Activities of Daily Living), Pemenuhan Makan, Pengelolaan Pakaian & Kebersihan Kamar',
      confidenceScore: confidence,
      alasanKesesuaian: 'Kemampuan mengurus diri sendiri, makan teratur bergizi, menjaga pakaian agar tidak hilang/tertukar, mencuci baju, merapikan tempat tidur, dan bangun pagi tepat waktu adalah tugas perkembangan kemandirian hidup (ADL) di asrama yang dibina dalam RHK 2.',
      judulRekomendasi: officialTitle,
      gambaranKasus: bestScenarioMatch?.rhk === '2'
        ? bestScenarioMatch.p
        : 'Siswa belum terinternalisasi kebiasaan hidup mandiri akibat pola asuh permisif di rumah sebelumnya, sehingga mengalami ketergantungan dalam mengurus pakaian, makanan, dan barang pribadi.',
      metodeIntervensiPeksos: 'Task-Centered Model (Reid & Epstein), Behavioral Chaining & Self-Monitoring ADL',
      landasanTeori: 'Integrasi Task-Centered Casework Pekerjaan Sosial (Reid & Epstein), Prinsip Operant Conditioning & Behavioral Chaining (Skinner), Ilmu Kesehatan Lingkungan & Sanitasi (PHBS), serta Neurosains Pembentukan Habituasi.',
      tahapanIntervensi: [
        '1. Asesmen tingkat kemandirian fungsional siswa menggunakan instrumen ADL Checklist Pusdiklatbangprof',
        '2. Demonstrasi langsung (modeling & chaining) cara mengelola pakaian, makan tertib, dan menata lemari',
        '3. Penyusunan kontrak tugas harian (Task-Centered), pelabelan barang pribadi, dan kartu pantau mandiri',
        '4. Inspeksi sanitasi kamar harian disertai penguatan positif bagi kamar terbersih'
      ],
      penyelesaianKonkret: 'Mendampingi langsung proses perawatan diri dan manajemen barang di asrama, memberikan panduan visual di dinding kamar, dan memberlakukan pembiasaan positif harian.',
      solusiLaporan: bestScenarioMatch?.rhk === '2'
        ? bestScenarioMatch.s
        : 'Melaksanakan intervensi Pekerjaan Sosial berbasis Task-Centered Model (Reid & Epstein) dan pelatihan kemandirian Activities of Daily Living (ADL), menerapkan Behavioral Chaining serta standar Kesehatan Lingkungan (PHBS), dan memonitor kemandirian harian siswa di asrama.',
      rekomendasiTindakLanjut: [
        'Terapkan program penghargaan bulanan "Kamar Asrama Teladan" untuk memicu kompetisi positif.',
        'Selaraskan kebiasaan kemandirian ADL saat siswa menjalani masa liburan di rumah.'
      ]
    };
  }

  if (best === '3') {
    const isKeluarga = text.includes('kunjungan') || text.includes('orang tua') || text.includes('ortu') || text.includes('pola asuh') || text.includes('ayah') || text.includes('ibu');
    if (isKeluarga) {
      return {
        recommendedRhk: '3',
        rhkBadge: 'RHK 3 - Bimbingan Aspek Kehidupan',
        rhkTitle: officialTitle,
        kategoriTupoksi: 'Konsultasi Perkembangan & Bimbingan Keluarga (Family Casework)',
        confidenceScore: confidence,
        alasanKesesuaian: 'Hari kunjungan orang tua, mediasi hubungan anak-keluarga, serta penyelarasan pola asuh adalah bagian fundamental dari pembinaan aspek kehidupan sosial dan relasional anak asrama (RHK 3).',
        judulRekomendasi: officialTitle,
        gambaranKasus: bestScenarioMatch?.rhk === '3' ? bestScenarioMatch.p : 'Munculnya dinamika emosional saat pertemuan dan perpisahan dengan keluarga (separation anxiety), serta perlunya menyamakan standar disiplin antara lingkungan rumah dan asrama Sekolah Rakyat.',
        metodeIntervensiPeksos: 'Family Casework, Family Resilience Framework (Walsh) & Parenting Alignment',
        landasanTeori: 'Integrasi Teori Sistem Keluarga (Bowen & Walsh), Perspektif Person-in-Environment (PIE Pekerjaan Sosial), Teori Kelekatan Psikologi Perkembangan (Bowlby), dan Komunikasi Terapeutik OARS.',
        tahapanIntervensi: [
          '1. Menyambut orang tua di ruang konsultasi asrama dengan empati (Engagement & Rapport Building)',
          '2. Memaparkan rekam perkembangan akademik, ADL, dan karakter anak secara objektif berbasis data',
          '3. Mendengarkan kekhawatiran orang tua dengan teknik komunikasi terapeutik OARS',
          '4. Memfasilitasi dialog penguatan kelekatan antara anak dan orang tua',
          '5. Merumuskan kontrak penyelarasan pola asuh bersama (Parenting Alignment & Behavioral Contract)'
        ],
        penyelesaianKonkret: 'Memfasilitasi sesi tatap muka berkualitas di jam kunjung resmi, memberikan penguatan psikologis kepada anak pasca-perpisahan, dan memelihara saluran komunikasi wali asuh-orang tua.',
        solusiLaporan: bestScenarioMatch?.rhk === '3' ? bestScenarioMatch.s : 'Melaksanakan intervensi Pekerjaan Sosial berbasis Family Casework dan Family Systems Theory (Bowen & Walsh), menerapkan komunikasi terapeutik OARS, serta menyepakati kontrak penyelarasan pola asuh (Parenting Alignment) demi keberfungsian sosial anak di Sekolah Rakyat.',
        rekomendasiTindakLanjut: [
          'Jadwalkan panggilan komunikasi keluarga terstruktur akhir pekan untuk memelihara kelekatan emosional.',
          'Kirimkan laporan perkembangan berkala kepada orang tua secara akuntabel.'
        ],
        subTopikKeluargaKesehatan: 'kunjungan_ortu'
      };
    }

    return {
      recommendedRhk: '3',
      rhkBadge: 'RHK 3 - Bimbingan Aspek Kehidupan',
      rhkTitle: officialTitle,
      kategoriTupoksi: 'Pembinaan Ibadah, Nilai Keagamaan & Etika Pergaulan Asrama',
      confidenceScore: confidence,
      alasanKesesuaian: 'Pembiasaan shalat berjamaah, mengaji/tahsin, etika berkomunikasi santun, dan pencegahan perkelahian/ejek-ejekan merupakan inti dari pembinaan aspek spiritual-sosial kehidupan asrama (RHK 3).',
      judulRekomendasi: officialTitle,
      gambaranKasus: bestScenarioMatch?.rhk === '3'
        ? bestScenarioMatch.p
        : 'Siswa mengalami inkonsistensi motivasi spiritual dan minimnya kesadaran tata krama pergaulan antarteman sebaya di asrama, rentan terpicu perselisihan verbal akibat candaan kasar.',
      metodeIntervensiPeksos: 'Social Group Work (Toseland & Rivas), Restorative Circle & Assertive Communication',
      landasanTeori: 'Integrasi Metode Pekerjaan Sosial dengan Kelompok (Social Group Work Konopka / Toseland & Rivas), Teori Perkembangan Moral (Kohlberg), Sosiologi Mikro Kelompok Sebaya, dan Komunikasi Asertif Nir-Kekerasan.',
      tahapanIntervensi: [
        '1. Pembiasaan disiplin waktu ibadah dan pengaktifan kepengurusan sebaya kamar',
        '2. Pendampingan langsung (therapeutic presence) oleh Wali Asuh dalam shalat berjamaah & halaqah mengaji',
        '3. Sesi lingkaran asrama (Social Group Work Circle) untuk membedah adab bertutur kata sopan',
        '4. Mediasi restoratif (Restorative Justice) bila terjadi kesalahpahaman antarsiswa'
      ],
      penyelesaianKonkret: 'Menjadwalkan bimbingan mengaji kelompok kecil, membimbing praktik ibadah yang benar, serta menerapkan kesepakatan norma kesantunan kamar secara partisipatif.',
      solusiLaporan: bestScenarioMatch?.rhk === '3'
        ? bestScenarioMatch.s
        : 'Melakukan intervensi Pekerjaan Sosial berbasis Social Group Work (Toseland & Rivas) dan Teori Perkembangan Moral (Kohlberg), mendampingi ibadah berjamaah, serta membina komunikasi asertif dan kohesivitas sosial di asrama.',
      rekomendasiTindakLanjut: [
        'Bentuk sistem pendamping sebaya (Peer Mentoring) untuk saling mengingatkan waktu ibadah dan adab.',
        'Adakan sesi refleksi malam (Evening Circle) bergilir di setiap kamar asrama.'
      ]
    };
  }

  if (best === '4') {
    return {
      recommendedRhk: '4',
      rhkBadge: 'RHK 4 - Bimbingan Spiritual & Emosional',
      rhkTitle: officialTitle,
      kategoriTupoksi: 'Stabilisasi Emosi, Konseling Krisis & Penanganan Homesickness',
      confidenceScore: confidence,
      alasanKesesuaian: 'Masalah ledakan amarah (tantrum), agresi fisik, perasaan minder, depresi, atau kesedihan mendalam akibat rindu keluarga masuk ke dalam ranah bimbingan kesehatan mental & emosional (RHK 4).',
      judulRekomendasi: officialTitle,
      gambaranKasus: bestScenarioMatch?.rhk === '4'
        ? bestScenarioMatch.p
        : 'Siswa memendam beban emosional, mengalami disregulasi emosi (sulit mengendalikan impuls amarah/sedih), atau merasa terisolasi secara psikologis di lingkungan asrama.',
      metodeIntervensiPeksos: 'Trauma-Informed Care (Bath), Psychological First Aid (PFA) & CBT Emotion Regulation',
      landasanTeori: 'Integrasi Tiga Pilar Trauma-Informed Care Pekerjaan Sosial Klinis (Bath: Safety, Connection, Managing Emotions), Cognitive Behavioral Therapy (Beck), Teori Kelekatan (Bowlby), dan Neurosains Regulasi Sistem Saraf Otonom.',
      tahapanIntervensi: [
        '1. Menciptakan ruang aman psikologis (Psychological Safety) dan ventilasi emosi dengan teknik OARS',
        '2. Melatih teknik grounding sensorik 5-4-3-2-1 dan pernapasan diafragma untuk menenangkan respons amigdala',
        '3. Mengidentifikasi pemicu emosi (emotional triggers) dan merestrukturisasi distorsi kognitif (CBT)',
        '4. Menguatkan koping spiritual (spiritual coping) dan dukungan teman sebaya yang hangat'
      ],
      penyelesaianKonkret: 'Memberikan sesi konseling individu intensif, memfasilitasi regulasi diri di pojok tenang (calming corner), serta mendampingi pemulihan suasana hati siswa secara bertahap.',
      solusiLaporan: bestScenarioMatch?.rhk === '4'
        ? bestScenarioMatch.s
        : 'Melaksanakan intervensi Pekerjaan Sosial Klinis berbasis Trauma-Informed Care (Bath), Psychological First Aid (PFA), dan restrukturisasi kognitif-emosi (CBT Beck), disertai teknik regulasi neurosains pernapasan diafragma serta penguatan spiritual untuk memulihkan stabilitas psikososial peserta didik.',
      rekomendasiTindakLanjut: [
        'Pantau grafik suasana hati (mood tracker) harian siswa selama 14 hari ke depan.',
        'Koordinasikan Case Conference bersama psikolog klinis bila ditemukan indikasi trauma mendalam.'
      ]
    };
  }

  if (best === '5') {
    return {
      recommendedRhk: '5',
      rhkBadge: 'RHK 5 - Pendampingan Siswa ABK / Inklusi',
      rhkTitle: officialTitle,
      kategoriTupoksi: 'Aksesibilitas, Individualized Support & Edukasi Inklusi Sebaya',
      confidenceScore: confidence,
      alasanKesesuaian: 'Setiap pendampingan khusus bagi siswa dengan disabilitas fisik, sensorik, neurodivergen (ADHD/Autis), atau hambatan perkembangan spesifik merupakan mandat langsung RHK 5.',
      judulRekomendasi: officialTitle,
      gambaranKasus: bestScenarioMatch?.rhk === '5'
        ? bestScenarioMatch.p
        : 'Siswa berkebutuhan khusus menghadapi hambatan fisik/sensorik/kognitif dalam mengakses rutinitas asrama dan membutuhkan akomodasi layak serta dukungan lingkungan inklusif.',
      metodeIntervensiPeksos: 'Strengths-Based Perspective (Saleebey), Individualized Habituation Plan (IHP) & Inclusive Peer Buddy',
      landasanTeori: 'Integrasi Strengths-Based Perspective Pekerjaan Sosial (Saleebey), Social Model of Disability (Oliver), Pedagogi Pendidikan Khusus & Scaffolding (Vygotsky), serta Prinsip Ergonomi & Integrasi Sensorik.',
      tahapanIntervensi: [
        '1. Asesmen profil fungsional, kekuatan anak, dan kebutuhan akomodasi layak di lingkungan asrama',
        '2. Penataan aksesibilitas kamar dan penyusunan jadwal visual harian (Individualized Habituation Plan)',
        '3. Psikoedukasi kepekaan inklusi kepada seluruh warga kamar asrama (zero stigma & anti-bullying)',
        '4. Penunjukan rekan pendamping inklusif (Inclusive Peer Buddy) dan kolaborasi bersama GPK'
      ],
      penyelesaianKonkret: 'Memodifikasi tata letak kamar dan media instruksi visual agar ramah ABK, mendampingi latihan kemandirian bertahap (forward chaining), serta membangun budaya sebaya yang suportif.',
      solusiLaporan: bestScenarioMatch?.rhk === '5'
        ? bestScenarioMatch.s
        : 'Menerapkan intervensi Pekerjaan Sosial Inklusif berbasis Strengths-Based Perspective (Saleebey) dan Social Model of Disability, menyusun Individualized Habituation Plan (IHP) dengan metode scaffolding (Vygotsky), serta mengoptimalkan akomodasi layak dan budaya sebaya inklusif di asrama.',
      rekomendasiTindakLanjut: [
        'Periksa secara berkala efektivitas akomodasi layak dan alat bantu belajar/mobilitas siswa.',
        'Laksanakan sinkronisasi Program Pembelajaran Individual (PPI/IEP) bersama Guru Pembimbing Khusus (GPK).'
      ]
    };
  }

  // Fallback to RHK 6: Penugasan Kedinasan Lainnya
  return {
    recommendedRhk: '6',
    rhkBadge: 'RHK 6 - Penugasan Direktur / Pimpinan',
    rhkTitle: officialTitle,
    kategoriTupoksi: 'Pelaksanaan Tugas Kedinasan Lainnya, Pelatihan Pusdiklatbangprof & Kolaborasi',
    confidenceScore: confidence,
    alasanKesesuaian: 'Pelaksanaan kegiatan berdasarkan Surat Tugas resmi dari Direktur/Pimpinan (seperti pelatihan Pusdiklatbangprof, bimtek, kepanitiaan, case conference, piket operasional) dicatat dalam RHK 6.',
    judulRekomendasi: officialTitle,
    gambaranKasus: bestScenarioMatch?.rhk === '6'
      ? bestScenarioMatch.p
      : 'Pelaksanaan tugas resmi kedinasan berdasarkan mandat Surat Tugas Direktur/Pimpinan yang membutuhkan akuntabilitas pertanggungjawaban kinerja dan penerapan tata kelola pelayanan sosial berbasis bukti.',
    metodeIntervensiPeksos: 'Evidence-Based Social Work Management, Continuous Professional Development (CPD) & Interprofessional Collaboration',
    landasanTeori: 'Integrasi Manajemen Pelayanan Kesejahteraan Sosial (Suharto), Praktik Pekerjaan Sosial Berbasis Bukti (Evidence-Based Practice Hepworth et al.), Kurikulum Pusdiklatbangprof Kemensos RI, dan Tata Kelola Kinerja ASN (PermenPANRB No. 6/2022 & Permensos No. 8/2022).',
    tahapanIntervensi: [
      '1. Verifikasi mandat Surat Tugas, sasaran kinerja, dan koordinasi pendelegasian sif asrama',
      '2. Pelaksanaan penugasan kedinasan/pelatihan dengan standar profesionalisme Pekerja Sosial',
      '3. Pendokumentasian bukti fisik (analisis 5W+1H, logbook, foto, dan instrumen kerja)',
      '4. Penyusunan Rencana Aksi Tindak Lanjut (RATL) dan laporan pertanggungjawaban resmi'
    ],
    penyelesaianKonkret: 'Menuntaskan seluruh indikator penugasan sesuai target waktu, menyusun ringkasan Rencana Aksi Tindak Lanjut (RATL), dan mendiseminasikan hasil penugasan untuk peningkatan mutu pengasuhan asrama.',
    solusiLaporan: bestScenarioMatch?.rhk === '6'
      ? bestScenarioMatch.s
      : 'Melaksanakan mandat Surat Tugas Direktur/Pimpinan secara profesional berbasis Evidence-Based Social Work Management dan standar kompetensi Pusdiklatbangprof Kemensos RI, menyusun Rencana Aksi Tindak Lanjut (RATL), serta mendokumentasikan laporan pertanggungjawaban sesuai Permensos RI Nomor 8 Tahun 2022.',
    rekomendasiTindakLanjut: [
      'Laksanakan diseminasi ilmu dan hasil penugasan kepada rekan sejawat Wali Asuh melalui forum in-house sharing.',
      'Arsipkan salinan Surat Tugas dan laporan kegiatan ke dalam portofolio e-Kinerja ASN.'
    ]
  };
}

