import { Scenario as RhkScenario } from "../types";

/**
 * MATRIKS 1.000+ VARIABEL PERSOALAN & INTERVENSI MULTIDISIPLIN PEKERJA SOSIAL (PEKSOS)
 * Menyediakan perluasan hingga 167 Variabel Persoalan per RHK (Total 1.002 Variabel Persoalan di RHK 1 s.d. RHK 6).
 * Setiap solusi dan penyelesaian mengintegrasikan:
 * 1. Standar Kinerja Pekerja Sosial (Asesmen BPSS, Perencanaan, Intervensi Mikro-Mezzo, Evaluasi Lampiran 4 Pusdiklatbangprof)
 * 2. Teori Pekerjaan Sosial (Person-in-Environment/PIE, Ecological Systems, Task-Centered, Strengths-Based, SFBT, Social Group Work)
 * 3. Lintas Keilmuan (Psikologi Klinis/CBT/ABA, Pedagogi Pendidikan/Scaffolding, Ilmu Gizi & Kesehatan Masyarakat/PHBS, Sosiologi Keluarga, Neurosains Perilaku)
 */

export const OFFICIAL_RHK_TITLES: Record<string, string> = {
  "1": "BIMBINGAN DAN PENGAJARAN KEPADA SISWA PESERTA DIDIK",
  "2": "KEMANDIRIAN PESERTA DIDIK",
  "3": "BIMBINGAN DAN PEMBINAAN PESERTA DIDIK DALAM BERBAGAI ASPEK KEHIDUPAN",
  "4": "BIMBINGAN SPIRITUAL DAN EMOSIONAL",
  "5": "PENDAMPINGAN SISWA BERKEBUTUHAN KHUSUS",
  "6": "PELAKSANAAN TUGAS KEDINASAN LAINNYA SESUAI PENUGASAN DIREKTUR / PIMPINAN",
};

export function getOfficialRhkTitle(rhk: string, fallbackCustomTitle?: string): string {
  if (OFFICIAL_RHK_TITLES[rhk]) {
    return OFFICIAL_RHK_TITLES[rhk];
  }
  return (fallbackCustomTitle || OFFICIAL_RHK_TITLES["1"]).trim();
}

interface MultidisciplinaryFramework {
  bidangKeilmuan: string;
  teoriPeksos: string;
  teoriPendukung: string;
  kinerjaPeksos: string;
}

const RHK_FRAMEWORKS: Record<string, MultidisciplinaryFramework[]> = {
  "1": [
    {
      bidangKeilmuan: "Ilmu Pekerjaan Sosial Pendidikan, Psikologi Kognitif-Perilaku & Pedagogi Terapan",
      teoriPeksos: "Person-in-Environment (PIE) & Ecological Systems Theory (Bronfenbrenner, 1979)",
      teoriPendukung: "Applied Behavior Analysis (Analisis ABC & Token Economy - Kazdin, 2012) serta Scaffolding Zone of Proximal Development (Vygotsky, 1978)",
      kinerjaPeksos: "Melaksanakan asesmen hambatan belajar mikro, menyusun kontrak belajar perilaku (Behavioral Learning Contract), memodifikasi ekosistem belajar kamar asrama, serta melakukan evaluasi hasil akademik berkala bersama Wali Kelas."
    },
    {
      bidangKeilmuan: "Ilmu Psikologi Pendidikan, Neurosains Kognitif & Komunikasi Terapeutik",
      teoriPeksos: "Task-Centered Social Work Model (Reid & Epstein, 1972) & Strengths-Based Perspective (Saleebey, 2012)",
      teoriPendukung: "Self-Determination Theory (Deci & Ryan, 2000) & Motivational Interviewing OARS (Miller & Rollnick, 2013)",
      kinerjaPeksos: "Melakukan identifikasi faktor determinan demotivasi belajar, memfasilitasi wawancara motivasional empatik, memecah beban tugas akademik menjadi tahapan mikro terukur, dan mendokumentasikan progres pada Buku Log Asrama."
    },
    {
      bidangKeilmuan: "Sosiologi Pendidikan, Kedisiplinan Karakter & Manajemen Perilaku Remaja",
      teoriPeksos: "Social Learning Theory (Bandura, 1977) & Direct Social Work Practice (Hepworth et al., 2017)",
      teoriPendukung: "Cognitive Behavioral Modification (Meichenbaum, 1977) & Experiential Learning (Kolb, 1984)",
      kinerjaPeksos: "Menjalankan fungsi pembinaan kedisiplinan positif tanpa kekerasan, melakukan pemodelan perilaku (role modeling), menyusun daftar periksa kesiapan atribut sekolah mandiri, dan berkoordinasi lintas profesi dengan Guru BK."
    }
  ],
  "2": [
    {
      bidangKeilmuan: "Ilmu Pekerjaan Sosial Klinis, Ilmu Kesehatan Masyarakat (PHBS) & Gizi Komunitas",
      teoriPeksos: "Biopsychosocial-Spiritual Model (Engel, 1977) & Task-Centered Casework (Reid & Epstein, 1972)",
      teoriPendukung: "Health Belief Model (Rosenstock, 1974), Nutritional Psycho-Education & Habituation Theory",
      kinerjaPeksos: "Melakukan asesmen pemenuhan nutrisi dan perawatan diri harian (9 indikator ADL Lampiran 4 Pusdiklatbangprof), mendampingi pembiasaan makan bergizi dan higiene sanitasi kamar, serta berkolaborasi dengan tim medis UKS/dapur asrama."
    },
    {
      bidangKeilmuan: "Psikologi Kemandirian Remaja, Ergonomi Lingkungan Asrama & Neurobiologi Sirkadian",
      teoriPeksos: "Ecological Perspective (Germain & Gitterman, 2008) & Empowerment Theory",
      teoriPendukung: "Operant Conditioning Chaining & Shaping (Skinner, 1953) serta Regulasi Ritme Sirkadian (Sleep Hygiene)",
      kinerjaPeksos: "Membimbing kemandirian pengelolaan barang pribadi, pelabelan pakaian (Name Tagging System), pelatihan mencuci dan merapikan kamar melalui metode forward chaining, serta melakukan inspeksi kualitas hidup harian."
    },
    {
      bidangKeilmuan: "Ilmu Keperawatan Komunitas, Promosi Kesehatan & Praktik Pekerjaan Sosial Medis",
      teoriPeksos: "Case Management & Health Advocacy dalam Pekerjaan Sosial (Hepworth et al., 2017)",
      teoriPendukung: "Psikosomatis Anak-Remaja & Protokol Pertolongan Pertama (P3K) Berbasis Perlindungan Anak",
      kinerjaPeksos: "Melaksanakan deteksi dini keluhan fisik peserta didik, memberikan pertolongan pertama dan hidrasi di ruang UKS, menganalisis faktor pemicu psikosomatis, serta mengadvokasi layanan rujukan ke Puskesmas/Klinik mitra."
    }
  ],
  "3": [
    {
      bidangKeilmuan: "Sosiologi Keluarga, Pekerjaan Sosial Kelompok (Social Group Work) & Komunikasi Interpersonal",
      teoriPeksos: "Social Group Work (Toseland & Rivas, 2017) & Family Resilience Framework (Walsh, 2016)",
      teoriPendukung: "Family Systems Theory (Bowen, 1978), Restorative Justice & Parenting Alignment Model",
      kinerjaPeksos: "Memfasilitasi dinamika kelompok sebaya yang inklusif di asrama, melaksanakan mediasi konflik teman sekamar, mengelola layanan kunjungan orang tua/wali, serta menyusun kesepakatan pola asuh kolaboratif (Home-Dormitory Partnership)."
    },
    {
      bidangKeilmuan: "Psikologi Sosial, Antropologi Budaya & Resolusi Konflik Komunitas Asrama",
      teoriPeksos: "Person-in-Environment (PIE) & Intergroup Contact Theory (Allport, 1954)",
      teoriPendukung: "Nonviolent Communication (Rosenberg, 2003) & Prosocial Behavior Development (Eisenberg, 2006)",
      kinerjaPeksos: "Mengurai gesekan sosial akibat perbedaan latar belakang kebiasaan/bahasa daerah, memandu sesi lingkaran refleksi malam (evening circle), memperkuat solidaritas prososial, dan mencegah perundungan (zero-bullying)."
    },
    {
      bidangKeilmuan: "Ilmu Bimbingan Konseling Keluarga, Pedagogi Religius & Etika Sosial",
      teoriPeksos: "Family Casework & Ecological Systems Mesosystem (Bronfenbrenner, 1979)",
      teoriPendukung: "Authoritative Parenting Theory (Baumrind, 1991) & Moral Development Theory (Kohlberg, 1981)",
      kinerjaPeksos: "Membina ketaatan ibadah berjamaah, memfasilitasi jadwal komunikasi terstruktur anak-orang tua untuk mencegah separation anxiety, serta mengevaluasi6 indikator perkembangan sosial anak secara objektif."
    }
  ],
  "4": [
    {
      bidangKeilmuan: "Psikologi Klinis Anak-Remaja, Neurosains Afektif & Pekerjaan Sosial Psikiatrik",
      teoriPeksos: "Trauma-Informed Care Three Pillars: Safety, Connections, Managing Emotions (Bath, 2015)",
      teoriPendukung: "Cognitive Behavioral Therapy (CBT - Beck, 2011), Attachment Theory (Bowlby, 1988) & Polyvagal Emotion Regulation",
      kinerjaPeksos: "Melaksanakan konseling mikro individual bagi peserta didik yang mengalami homesickness berat, krisis emosi, atau trauma masa lalu; mengajarkan teknik grounding dan restrukturisasi kognitif; serta mengevaluasi 10 indikator mental-spiritual."
    },
    {
      bidangKeilmuan: "Bimbingan Rohani/Spiritual, Psikologi Positif & Intervensi Krisis",
      teoriPeksos: "Crisis Intervention Model (Roberts, 2005) & Solution-Focused Brief Therapy (SFBT - De Shazer, 1985)",
      teoriPendukung: "Psychological First Aid (PFA - WHO), Spiritual Coping Theory (Pargament, 1997) & Mindfulness-Based Stress Reduction",
      kinerjaPeksos: "Memberikan pertolongan pertama psikologis (Look, Listen, Link), menenangkan hiperaktivitas amigdala melalui relaksasi pernapasan dan zikir/doa reflektif, serta membangun harapan dan resiliensi psikososial anak."
    }
  ],
  "5": [
    {
      bidangKeilmuan: "Pendidikan Khusus (Orthopedagogik), Rehabilitasi Sosial & Psikologi Perkembangan Inklusif",
      teoriPeksos: "Strengths-Based Perspective (Saleebey, 2012) & Social Model of Disability (Oliver, 1990)",
      teoriPendukung: "Individualized Habituation Plan (IHP), Multisensory Structured Learning & Universal Design for Learning (UDL)",
      kinerjaPeksos: "Melakukan asesmen fungsional biopsikososial terhadap peserta didik berkebutuhan khusus (ABK), merancang akomodasi yang layak di kamar asrama, memberikan bimbingan bertahap (scaffolding), serta mengeliminasi stigma sosial."
    },
    {
      bidangKeilmuan: "Terapi Okupasi Dasar, Neuropsikologi Perkembangan & Advokasi Hak Anak Disabilitas",
      teoriPeksos: "Empowerment & Anti-Oppressive Social Work Practice (Payne, 2020)",
      teoriPendukung: "Sensory Integration Theory (Ayres, 1972), Task Analysis & Peer-Mediated Instruction and Intervention (PMII)",
      kinerjaPeksos: "Menyediakan media jadwal visual (visual schedule), menata lingkungan kamar ramah sensorik, mengaktifkan pendamping sebaya inklusif (inclusive peer buddy), serta berkolaborasi dengan Guru Pembimbing Khusus dan Psikolog."
    }
  ],
  "6": [
    {
      bidangKeilmuan: "Manajemen Pelayanan Kesejahteraan Sosial, Administrasi Publik & Tata Kelola Organisasi",
      teoriPeksos: "Evidence-Based Social Work Management & Continuous Professional Development (CPD)",
      teoriPendukung: "Interprofessional Collaborative Practice (WHO, 2010), Total Quality Management (TQM) & Analisis 5W+1H Pusdiklatbangprof",
      kinerjaPeksos: "Melaksanakan mandat Surat Tugas pimpinan secara akuntabel, mengimplementasikan modul pelatihan Pusdiklatbangprof Kemensos RI, menerapkan tata naskah dinas Permensos No. 8 Tahun 2022, serta menyusun Rencana Aksi Tindak Lanjut (RATL)."
    },
    {
      bidangKeilmuan: "Kebijakan Perlindungan Anak (Child Safeguarding), Manajemen Risiko & Supervisi Pekerjaan Sosial",
      teoriPeksos: "Social Work Administration & Supervision (Kadushin & Harkness, 2014)",
      teoriPendukung: "Organizational Resilience, Standard Operating Procedure (SOP) Governance & Case Conference Protocol",
      kinerjaPeksos: "Menjalankan piket pengawasan operasional asrama, memaparkan rekam kasus dalam forum Case Conference lintas profesi, melakukan audit keselamatan sarana asrama, dan mendiseminasikan praktik terbaik kepada rekan Wali Asuh."
    }
  ]
};

interface TopicSeed {
  tema: string;
  konteks: string;
  dampak: string;
  tindakanSpesifik: string;
}

const RHK1_SEEDS: TopicSeed[] = [
  { tema: "Prokrastinasi Tugas Matematika & Sains", konteks: "menunda pengerjaan lembar kerja eksakta saat jam belajar malam karena merasa materi terlalu abstrak", dampak: "nilai latihan harian menurun dan memicu kecemasan akademik menjelang evaluasi mingguan", tindakanSpesifik: "pendampingan belajar metode scaffolding bertahap, pemecahan soal menjadi sub-target sederhana, dan pembentukan kelompok tutor sebaya (peer tutoring)" },
  { tema: "Kecemasan Menghadapi Ujian Tengah Semester", konteks: "mengalami ketegangan fisik, sulit berkonsentrasi, dan takut gagal menjelang pekan ujian sekolah", dampak: "daya ingat materi menurun akibat kelelahan mental dan kurang percaya diri di kelas", tindakanSpesifik: "pelatihan strategi belajar terstruktur (spaced repetition), simulasi kuis ringan di asrama, serta konseling afirmatif untuk menurunkan test anxiety" },
  { tema: "Kelalaian Membawa Buku Paket & Alat Tulis ke Kelas", konteks: "sering meninggalkan buku cetak atau buku catatan di lemari kamar asrama saat berangkat sekolah pagi", dampak: "proses mengikuti pembelajaran di kelas terhambat dan mendapat teguran guru mata pelajaran", tindakanSpesifik: "penerapan rutinitas Evening Preparation Checklist setiap pukul 20.30 WIB serta pemeriksaan tas sekolah sebelum apel pagi" },
  { tema: "Ketergantungan Menyalin Tugas Teman Sekamar", konteks: "menyalin jawaban pekerjaan rumah milik rekan sekamar tanpa memahami konsep dasar materi pelajaran", dampak: "kemandirian kognitif tidak berkembang dan siswa gagal saat diminta menjelaskan ulang di depan kelas", tindakanSpesifik: "penerapan kontrak integritas akademik, diskusi pemahaman konsep secara lisan bersama Wali Asuh, dan pemberian apresiasi atas usaha mandiri" },
  { tema: "Kesulitan Literasi Membaca Pemahaman Teks Panjang", konteks: "cepat merasa bosan dan kesulitan menangkap gagasan utama saat membaca buku teks pelajaran", dampak: "capaian tugas merangkum bacaan rendah dan minat kunjung ke pojok literasi asrama minim", tindakanSpesifik: "penerapan metode membaca SQ3R (Survey, Question, Read, Recite, Review) selama 20 menit setiap malam serta diskusi isi bacaan secara interaktif" },
  { tema: "Ketidaklengkapan Atribut Topi & Dasi Saat Apel Senin", konteks: "lupa menyiapkan topi upacara dan dasi seragam sekolah sehingga baru mencari secara tergesa-gesa di pagi hari", dampak: "terlambat bergabung dalam barisan peleton asrama dan mengganggu kekhidmatan persiapan upacara bendera", tindakanSpesifik: "penataan gantungan khusus atribut upacara di pintu lemari sejak Minggu malam serta inspeksi kesiapan atribut 30 menit sebelum apel" },
  { tema: "Keengganan Mengikuti Baris-Berbaris & Upacara PHBN", konteks: "mengeluh pegal dan berupaya menghindari barisan peleton saat persiapan upacara Peringatan Hari Besar Nasional", dampak: "disiplin barisan kurang seragam dan nilai penghayatan patriotisme siswa belum optimal", tindakanSpesifik: "edukasi makna nasionalisme secara dialogis, pemastian asupan sarapan dan hidrasi pagi, serta penugasan peran aktif dalam peleton asrama" },
  { tema: "Rasa Malu Bertanya kepada Guru di Kelas", konteks: "memilih diam meskipun belum memahami penjelasan guru di sekolah karena takut ditertawakan teman", dampak: "ketertinggalan pemahaman materi menumpuk hingga akhir bab pelajaran", tindakanSpesifik: "latihan komunikasi asertif (assertiveness training) melalui simulasi tanya-jawab di kamar asrama serta koordinasi dengan wali kelas" },
  { tema: "Kelelahan Mengantuk Saat Jam Pelajaran Pagi di Sekolah", konteks: "tertidur di meja kelas pada jam pelajaran pertama dan kedua akibat membaca komik atau mengobrol larut malam", dampak: "penyerapan materi pelajaran pagi hilang dan konsentrasi belajar menurun drastis", tindakanSpesifik: "penertiban jam lampu padam (lights-out) pukul 21.30 WIB, edukasi neurosains tidur bagi memori belajar, dan pemantauan kesegaran fisik pagi" },
  { tema: "Penolakan Masuk Sekolah Pasca Libur Panjang (Post-Holiday School Refusal)", konteks: "menunjukkan keengganan berat kembali ke rutinitas kelas setelah masa libur semester atau akhir pekan", dampak: "risiko absensi sekolah dan penurunan ritme adaptasi akademik di asrama", tindakanSpesifik: "konseling pemulihan motivasi belajar (Motivational Interviewing), penyusunan target mingguan yang menyenangkan, dan pengantaran langsung ke kelas" },
  { tema: "Kurang Rapi Menulis Catatan Pelajaran Sekolah", konteks: "tulisan catatan sekolah tidak terstruktur, bercampur antar-mata pelajaran, dan banyak halaman terlewat", dampak: "siswa kesulitan mempelajari ulang materi saat persiapan ulangan harian", tindakanSpesifik: "pembimbingan teknik pencatatan Cornell Notes dan mind-mapping berwarna serta pemberian sampul buku terpisah untuk tiap mata pelajaran" },
  { tema: "Rendahnya Partisipasi dalam Diskusi Kelompok Sekolah", konteks: "bersikap pasif dan menyerahkan seluruh beban tugas proyek kelompok kepada teman sekelasnya", dampak: "keterampilan kolaborasi akademik rendah dan penilaian keaktifan kelompok kurang optimal", tindakanSpesifik: "pembagian peran mikro yang jelas sesuai kekuatan siswa (Strengths-Based) serta latihan presentasi singkat di hadapan rekan kamar asrama" },
  { tema: "Atribut Sepatu Hitam & Kaos Kaki Tidak Sesuai Tata Tertib", konteks: "mengenakan kaos kaki pendek berwarna-warni atau sepatu yang belum dibersihkan saat hendak berangkat sekolah", dampak: "melanggar standar kerapian tata tertib Sekolah Rakyat dan mengurangi citra kedisiplinan siswa", tindakanSpesifik: "pembiasaan semir sepatu dan penyiapan kaos kaki standar setiap malam serta pengecekan kerapian berjenjang oleh ketua kamar dan Wali Asuh" },
  { tema: "Kebingungan Mengatur Jadwal Belajar & Ekstrakurikuler", konteks: "merasa kewalahan membagi waktu antara latihan ekstrakurikuler sore dengan kewajiban menyelesaikan PR malam", dampak: "tugas sekolah dikerjakan terburu-buru dan kualitas hasil belajar menurun", tindakanSpesifik: "penyusunan matriks manajemen waktu harian (Time-Blocking Schedule) bersama Wali Asuh serta penetapan skala prioritas akademik" },
  { tema: "Frustrasi Belajar Mata Pelajaran Bahasa Inggris", konteks: "merasa rendah diri dan mudah menyerah saat menghafal kosakata serta pengucapan Bahasa Inggris", dampak: "menghindari tugas praktik percakapan dan nilai bahasa asing tertinggal", tindakanSpesifik: "penerapan metode gamifikasi kartu kosakata (flashcards) berpasangan di asrama serta latihan percakapan harian 10 menit tanpa tekanan" }
];

const RHK2_SEEDS: TopicSeed[] = [
  { tema: "Penolakan Makan Sayur & Lauk Protein di Ruang Makan", konteks: "memisahkan dan menyisakan porsi sayuran hijau serta lauk berprotein saat jadwal makan siang dan malam di asrama", dampak: "asupan mikronutrisi dan serat tidak seimbang sehingga anak mudah sariawan dan lemas", tindakanSpesifik: "psikoedukasi gizi seimbang secara kreatif, pendampingan makan komunal yang hangat (positive mealtime atmosphere), dan koordinasi variasi olahan bersama ahli gizi dapur" },
  { tema: "Pakaian Seragam Tertukar di Area Jemuran Komunal", konteks: "mengambil pakaian seragam milik teman yang berukuran serupa dari jemuran asrama karena belum diberi tanda nama", dampak: "memicu kesalahpahaman antar-penghuni kamar dan kebingungan saat persiapan sekolah pagi", tindakanSpesifik: "penerapan Name Tagging System permanen pada kerah/pinggang pakaian, penataan gantungan jemuran bernomor kamar, dan tertib jadwal angkat jemuran sore" },
  { tema: "Menumpuk Pakaian Basah & Kotor di Dalam Lemari", konteks: "menyimpan baju olahraga yang basah oleh keringat langsung di dalam lemari pakaian tanpa dicuci terlebih dahulu", dampak: "menimbulkan bau apek, pertumbuhan jamur pada pakaian, dan risiko iritasi kulit (tinea/panu)", tindakanSpesifik: "pelatihan tahapan mencuci pakaian mandiri (task-analysis chaining), penyediaan keranjang baju kotor berventilasi, dan inspeksi sanitasi lemari mingguan" },
  { tema: "Kelalaian Menyikat Gigi Malam Sebelum Tidur", konteks: "langsung tidur setelah jam belajar malam tanpa menyikat gigi dan mencuci kaki di kamar mandi asrama", dampak: "meningkatkan risiko karies gigi, bau mulut, dan gangguan kesehatan rongga mulut peserta didik", tindakanSpesifik: "gerakan sikat gigi malam bersama pukul 21.00 WIB yang dipantau melalui kartu ceklis PHBS kamar serta edukasi kesehatan gigi bersama petugas UKS" },
  { tema: "Tempat Tidur Tidak Dirapikan & Sprei Kusut Saat Pagi", konteks: "meninggalkan kasur dalam keadaan berantakan, bantal berserakan, dan selimut tidak dilipat saat berangkat apel pagi", dampak: "kerapian estetika kamar asrama menurun dan mengurangi kenyamanan istirahat siang", tindakanSpesifik: "demonstrasi teknik melipat selimut dan mengencangkan sudut sprei standar asrama selama 3 menit setiap bangun pagi disertai penilaian bintang kerapian kamar" },
  { tema: "Kurang Minum Air Putih & Risiko Dehidrasi Ringan", konteks: "jarang mengisi ulang botol minum pribadi (tumbler) dan lebih menyukai minuman manis kemasan", dampak: "konsentrasi menurun di siang hari, bibir pecah-pecah, dan keluhan pusing ringan akibat kurang hidrasi", tindakanSpesifik: "program pemantauan hidrasi 8 gelas/hari menggunakan tumbler bernama, penyediaan dispenser air bersih di tiap koridor, dan edukasi fungsi hidrasi bagi otak" },
  { tema: "Kuku Tangan Panjang & KurangTerawat", konteks: "membiarkan kuku jari tangan panjang dan kotor sehingga berpotensi menyimpan kuman penyakit saluran cerna", dampak: "meningkatkan risiko diare atau infeksi cacingan saat makan serta melanggar standar kebersihan diri", tindakanSpesifik: "pelaksanaan inspeksi kebersihan kuku dan telinga setiap Jumat sore disertai pembimbingan pemotongan kuku mandiri yang aman" },
  { tema: "Handuk Basah Diletakkan di Atas Kasur Tidur", konteks: "meletakkan handuk basah sehabis mandi pagi langsung di atas kasur atau bantal di dalam kamar asrama", dampak: "kasur menjadi lembap, memicu perkembangan tungau debu, dan menyebabkan gatal-gatal pada kulit", tindakanSpesifik: "pembiasaan langsung menjemur handuk di rak jemur luar kamar seusai mandi serta audit sirkulasi udara dan penjemuran kasur berkala" },
  { tema: "Keluhan Nyeri Lambung (Gastritis) Akibat Terlambat Makan Pagi", konteks: "mengeluh perih ulu hati dan mual di pagi hari karena melewatkan porsi sarapan asrama", dampak: "aktivitas belajar terganggu dan siswa harus beristirahat di ruang UKS asrama", tindakanSpesifik: "penanganan awal pemberian makanan lunak hangat dan air hangat di UKS, pemantauan jadwal makan teratur, serta edukasi pencegahan gastritis" },
  { tema: "Sepatu Basah & Bau Akibat Tidak Dijemur Saat Hujan", konteks: "membiarkan sepatu sekolah yang lembap terkena hujan tetap tertutup di rak dalam kamar tanpa dikeringkan", dampak: "menimbulkan bau menyengat di kamar dan risiko infeksi jamur kaki (athlete's foot)", tindakanSpesifik: "pembimbingan teknik mengeringkan sepatu menggunakan kertas penyerap lembap, penjemuran di area beratap, serta penyediaan kaos kaki cadangan kering" },
  { tema: "Kamar Mandi Asrama Licin & Kurang Bersih Pasca Pemakaian", konteks: "kurang menyiram lantai kamar mandi hingga bersih dari sisa busa sabun setelah selesai mandi", dampak: "lantai kamar mandi menjadi licin dan membahayakan keselamatan teman asrama lainnya", tindakanSpesifik: "penetapan jadwal piket sikat kamar mandi terstruktur, penyediaan alat pendorong air (floor squeegee), dan penanaman tanggung jawab fasilitas bersama" },
  { tema: "Kehilangan Peralatan Mandi Pribadi (Sabun & Sikat Gigi)", konteks: "sering lupa menaruh kotak peralatan mandi di kamar mandi komunal sehingga tertukar atau hilang", dampak: "menghambat rutinitas mandi pagi dan berisiko menggunakan alat mandi bergantian yang tidak higienis", tindakanSpesifik: "pengadaan keranjang alat mandi gantung berlabel nama dan nomor kamar serta pembiasaan membawa kembali keranjang mandi ke loker pribadi" },
  { tema: "Kesulitan Mengelola Uang Saku & Barang Kebutuhan Harian", konteks: "menghabiskan jatah perlengkapan mandi atau uang saku dalam waktu singkat tanpa perencanaan", dampak: "kehabisan kebutuhan dasar sebelum akhir bulan dan meminjam barang milik rekan sekamar", tindakanSpesifik: "pelatihan literasi pengelolaan kebutuhan pribadi (Personal Resource Management) menggunakan buku catatan stok dan anggaran sederhana" },
  { tema: "Gejala Flu, Batuk & Demam Ringan Saat Pancaroba", konteks: "mengalami bersin-bersin, batuk, dan suhu tubuh 37.8°C saat perubahan cuaca ekstrem di asrama", dampak: "berisiko menularkan influenza kepada rekan sekamar apabila tidak menerapkan etika batuk dan istirahat cukup", tindakanSpesifik: "pemeriksaan tanda vital di ruang UKS, pemberian masker medis dan multivitamin, pengaturan istirahat terpisah sementara, serta pemantauan hidrasi hangat" },
  { tema: "Lemari Pakaian Berantakan & Tidak Terklasifikasi", konteks: "mencampur pakaian seragam sekolah, baju harian, dan pakaian dalam tanpa dilipat rapi di dalam lemari", dampak: "sulit mencari pakaian saat dibutuhkan cepat dan baju seragam menjadi kusut", tindakanSpesifik: "pelatihan teknik melipat pakaian konmari/standar asrama, penyusunan sekat kategori pakaian di lemari, dan evaluasi kerapian loker setiap akhir pekan" }
];

const RHK3_SEEDS: TopicSeed[] = [
  { tema: "Kesalahpahaman Komunikasi Antar-Teman Sekamar", konteks: "terjadi aksi saling mendiamkan (silent treatment) antara dua siswa sekamar akibat salah paham peminjaman barang", dampak: "suasana kamar asrama menjadi tegang dan mengurangi kenyamanan interaksi harian", tindakanSpesifik: "fasilitasi mediasi sebaya (peer mediation) menggunakan komunikasi asertif I-Message, klarifikasi fakta secara objektif, dan kesepakatan etika meminjam barang" },
  { tema: "Keterlambatan Mengikuti Shalat Berjamaah di Musala", konteks: "masih mengobrol di kamar saat azan berkumandang sehingga terlambat mengikuti rakaat pertama shalat berjamaah", dampak: "kedisiplinan spiritual menurun dan ketertiban saf ibadah asrama kurang optimal", tindakanSpesifik: "penetapan pengingat waktu persiapan ibadah 15 menit sebelum azan, pendampingan persuasif ke musala, serta penguatan motivasi nilai spiritualitas" },
  { tema: "Kecemasan Orang Tua Saat Kunjungan Bulanan Asrama", konteks: "orang tua tampak sangat khawatir anaknya kurus atau kurang betah saat berkunjung di jam besuk asrama", dampak: "kecemasan orang tua menular kepada anak dan memicu keraguan anak untuk bertahan di asrama", tindakanSpesifik: "penerapan Family Casework & teknik komunikasi OARS, pemaparan portofolio perkembangan positif anak secara transparan, dan penyelarasan pola asuh suportif" },
  { tema: "Ejekan Verbal (Name-Calling) Terkait Logat Bahasa Daerah", konteks: "menertawakan logat bicara teman baru yang berasal dari wilayah pedesaan berbeda saat berkumpul di koridor", dampak: "korban merasa minder, menarik diri dari pergaulan, dan berpotensi memicu konflik terbuka", tindakanSpesifik: "intervensi Social Group Work bertema apresiasi keberagaman budaya, penegakan pakta anti-perundungan verbal, dan permintaan maaf restoratif" },
  { tema: "Dominasi Kelompok Senior terhadap Fasilitas Ruang Bersama", konteks: "kelompok siswa yang lebih dulu tinggal menguasai kursi ruang televisi atau meja makan tertentu", dampak: "siswa baru merasa terintimidasi dan enggan beraktivitas di ruang komunal asrama", tindakanSpesifik: "rekayasa ekosistem sosial setara (egalitarian dormitory climate), rotasi tempat duduk kelompok campuran, dan pembentukan program kakak asuh suportif" },
  { tema: "Kesedihan Anak Karena Orang Tua Berhalangan Hadir Saat Jam Besuk", konteks: "murung dan menyendiri di kamar saat melihat teman-teman lainnya dikunjungi keluarga pada hari Minggu", dampak: "muncul perasaan diabaikan (perceived neglect) dan penurunan semangat makan maupun belajar", tindakanSpesifik: "pendampingan empatik individual oleh Wali Asuh sebagai figur lekat pengganti (secure base), fasilitasi panggilan video dengan keluarga, dan kegiatan kebersamaan di asrama" },
  { tema: "Perbedaan Kebiasaan Pola Asuh Rumah vs Disiplin Asrama", konteks: "kembali menunjukkan kebiasaan bangun siang dan menuntut dilayani setelah pulang dari libur kunjungan keluarga", dampak: "terjadi disonansi norma (normative dissonance) yang menghambat ritme kemandirian di asrama", tindakanSpesifik: "konsultasi Parenting Alignment bersama orang tua/wali, penyusunan kontrak perilaku bersama keluarga-asrama, dan re-orientasi jadwal harian" },
  { tema: "Kurangnya Empati Saat Teman Sekamar Sedang Sakit", konteks: "tetap membuat kegaduhan dan menyalakan musik keras di kamar ketika terdapat rekan sekamar yang sedang istirahat pemulihan", dampak: "proses istirahat teman yang sakit terganggu dan nilai kepedulian sosial belum terinternalisasi", tindakanSpesifik: "pembinaan kepekaan prososial (prosocial empathy training), pembagian peran kepedulian membantu mengambilkan makan/air hangat bagi teman, dan pengaturan jam tenang" },
  { tema: "Konflik Pembagian Jadwal Piket Kebersihan Kamar", konteks: "saling menyalahkan karena merasa salah satu anggota kamar kurang bersih saat menyapu dan membuang sampah", dampak: "pekerjaan piket terbengkalai dan hubungan pertemanan di kamar menjadi renggang", tindakanSpesifik: "musyawarah kelompok kamar (dormitory group meeting) untuk menyusun rubrik pembagian tugas piket yang adil, terukur, dan disepakati bersama" },
  { tema: "Kesulitan Beradaptasi dalam Kelompok Belajar Campuran", konteks: "hanya mau berkelompok dengan teman satu daerah asal dan menolak berbaur dengan siswa dari kamar lain", dampak: "terbentuk klik sosial eksklusif (in-group favoritism) yang menghambat kohesivitas angkatan", tindakanSpesifik: "penerapan metode jigsaw dan permainan kooperatif lintas kamar (intergroup contact) untuk membangun kepercayaan dan solidaritas kolektif" }
];

const RHK4_SEEDS: TopicSeed[] = [
  { tema: "Homesickness Berat & Menangis Malam Hari", konteks: "menangis tertahan di balik selimut pada malam hari karena merindukan suasana rumah dan ibu kandung", dampak: "kualitas tidur terganggu, mata sembab di pagi hari, dan fokus belajar menurun", tindakanSpesifik: "konseling Trauma-Informed Care berbasis kelekatan aman (secure attachment), validasi emosi tanpa menghakimi, latihan jurnal syukur malam, dan penugasan peer buddy" },
  { tema: "Ledakan Amarah (Emotional Outburst) Saat Ditegur", konteks: "membanting pintu lemari dan berbicara nada tinggi ketika diingatkan mengenai tata tertib jam malam", dampak: "memicu ketegangan emosional di kamar asrama dan mengganggu ketenangan psikologis siswa lain", tindakanSpesifik: "penerapan teknik de-eskalasi emosi di ruang tenang (calming corner), latihan pernapasan diafragma 4-7-8, serta restrukturisasi kognitif (CBT) setelah emosi reda" },
  { tema: "Perasaan Rendah Diri (Inferiority) Akibat Kondisi Ekonomi Keluarga", konteks: "merasa malu dan menyembunyikan diri saat teman-teman membicarakan pengalaman keluarga masing-masing", dampak: "konsep diri negatif, penarikan diri sosial (social withdrawal), dan kerentanan depresi ringan", tindakanSpesifik: "konseling berbasis kekuatan (Strengths-Based Counseling) untuk menggali bakat unggulan siswa, afirmasi martabat diri, dan penguatan spiritualitas syukur" },
  { tema: "Kecemasan Berlebih Terhadap Masa Depan & Beban Harapan Keluarga", konteks: "merasa tertekan karena memikul harapan besar sebagai anak pertama yang harus mengangkat derajat ekonomi keluarga", dampak: "ketegangan otot kronis, sulit rileks, dan ketakutan berlebih terhadap kesalahan kecil", tindakanSpesifik: "penerapan Solution-Focused Brief Therapy (SFBT) untuk memfokuskan langkah realistis hari ini, latihan mindfulness, dan konseling pelepasan beban emosional" },
  { tema: "Gejala Psikosomatis Sakit Perut & Mual Saat Menghadapi Stres", konteks: "mengeluh nyeri perut berulang setiap Minggu malam meskipun hasil pemeriksaan medis fisik dinyatakan normal", dampak: "ketidakhadiran di kelas pagi dan ketergantungan berlebih pada ruang istirahat UKS", tindakanSpesifik: "asesmen keterkaitan stres psikologis-tubuh (mind-body connection), pelatihan relaksasi otot progresif (Progressive Muscle Relaxation), dan penguatan rasa aman" },
  { tema: "Kesedihan Mendalam Akibat Perceraian atau Konflik Orang Tua di Rumah", konteks: "kehilangan semangat beraktivitas setelah mengetahui adanya pertengkaran atau perpisahan orang tua di rumah", dampak: "konsentrasi runtuh, murung berkepanjangan, dan merasa tidak memiliki tempat bergantung", tindakanSpesifik: "intervensi Psychological First Aid (PFA), penyediaan ruang curhat aman dan rahasia, pemisahan tanggung jawab konflik dewasa dari diri anak, serta dukungan spiritual" },
  { tema: "Mimpi Buruk Berulang & Gangguan Tidur Malam (Insomnia Emosional)", konteks: "sering terbangun tengah malam dengan jantung berdebar akibat ingatan pengalaman masa lalu yang kurang menyenangkan", dampak: "kelelahan ekstrem di siang hari dan kecemasan menjelang waktu tidur malam", tindakanSpesifik: "penerapan teknik grounding 5-4-3-2-1 sebelum tidur, penciptaan ritual tidur yang menenangkan (doa, pencahayaan teduh), dan konseling pemulihan trauma bertahap" },
  { tema: "Perilaku Menarik Diri & Enggan Berbicara (Mutisme Selektif Situasional)", konteks: "memilih duduk menyendiri di sudut koridor asrama dan menjawab pertanyaan hanya dengan anggukan singkat", dampak: "kebutuhan emosional anak tidak terdeteksi dan berisiko mengalami isolasi sosial", tindakanSpesifik: "pendekatan non-intrusif melalui media ekspresi kreatif (menggambar/menulis surat perasaan), komunikasi empatik bertahap, dan pelibatan dalam aktivitas kelompok kecil" },
  { tema: "Rasa Bersalah Berlebih Saat Melakukan Kesalahan Kecil", konteks: "menyalahkan diri sendiri secara ekstrem dan menangis lama ketika tidak sengaja menjatuhkan peralatan makan atau salah menjawab soal", dampak: "perfeksionisme maladaptif dan ketakutan mencoba hal baru di asrama maupun sekolah", tindakanSpesifik: "terapi kognitif untuk mematahkan distorsi pemikiran all-or-nothing, penanaman growth mindset bahwa kesalahan adalah bagian proses belajar, dan afirmasi penerimaan diri" },
  { tema: "Krisis Motivasi Spiritual & Kekeringan Makna Ibadah", konteks: "melaksanakan rutinitas ibadah hanya sebagai formalitas penggugur kewajiban tanpa merasakan ketenangan batin", dampak: "mudah goyah saat menghadapi ujian emosional dan kurang memiliki jangkar spiritual", tindakanSpesifik: "dialog reflektif pemaknaan ibadah sebagai sarana dialog batin dan ketenangan jiwa (spiritual coping), tadabbur kisah inspiratif, serta pembimbingan zikir/doa penenang hati" }
];

const RHK5_SEEDS: TopicSeed[] = [
  { tema: "Pendampingan Siswa Lambat Belajar (Slow Learner) dalam Rutinitas Asrama", konteks: "membutuhkan waktu lebih lama dan pengulangan berkali-kali untuk memahami urutan jadwal kegiatan harian asrama", dampak: "sering tertinggal dari ritme kelompok kamar dan berisiko merasa minder atau terburu-buru", tindakanSpesifik: "penyusunan Individualized Habituation Plan (IHP) dengan bagan jadwal visual bergambar (visual schedule), instruksi satu-per-satu yang konkret, dan scaffolding sabar" },
  { tema: "Akomodasi Siswa dengan Hambatan Penglihatan Ringan (Low Vision)", konteks: "kesulitan membaca papan informasi asrama dari jarak jauh dan sering tersandung di area koridor yang kurang terang", dampak: "kelelahan mata (asthenopia), risiko cedera fisik ringan, dan hambatan mobilitas mandiri", tindakanSpesifik: "penataan pencahayaan kamar dan meja belajar yang optimal, penempatan tempat tidur di lantai bawah dekat pintu, penyediaan materi cetak huruf besar, dan koordinasi kacamata medis" },
  { tema: "Pendampingan Siswa dengan Gejala Inatensi & Hiperaktivitas (ADHD Ringan)", konteks: "sulit duduk tenang lebih dari 15 menit, sering berpindah aktivitas sebelum tuntas, dan impulsif memotong pembicaraan", dampak: "tugas harian sering terbengkalai dan memicu kelelahan interaksi pada rekan sekamar", tindakanSpesifik: "penataan ruang belajar minim distraksi visual-auditori, pemberian jeda gerak terstruktur (movement breaks), sistem token penguatan langsung, dan penyaluran energi ke olahraga" },
  { tema: "Pembimbingan Siswa dengan Hambatan Komunikasi & Artikulasi Bicara", konteks: "mengalami kegagapan atau kesulitan artikulasi saat harus berbicara di depan banyak orang sehingga memilih diam", dampak: "hambatan mengekspresikan kebutuhan harian dan kerentanan mengalami isolasi sosial", tindakanSpesifik: "penerapan komunikasi suportif tanpa memotong atau mendesak kalimat anak, latihan pernapasan bicara perlahan, serta edukasi penerimaan empatik kepada seluruh teman kamar" },
  { tema: "Sensitivitas Sensorik Terhadap Suara Bising di Ruang Komunal", konteks: "menutup telinga dan tampak gelisah ketika suasana ruang makan atau aula asrama terlalu ramai dan bergema", dampak: "overload sensorik yang memicu kepanikan, penolakan masuk ruang makan, atau ledakan tangis", tindakanSpesifik: "penyediaan sudut makan dan belajar yang lebih tenang (low-stimulation zone), pemberian waktu transisi bertahap, serta pengenalan teknik regulasi sensorik mandiri" },
  { tema: "Kesulitan Koordinasi Motorik Halus dalam Merapikan Pakaian & Kancing", konteks: "kesulitan mengancingkan kemeja seragam dengan cepat, mengikat tali sepatu, dan melipat pakaian secara presisi", dampak: "membutuhkan waktu persiapan pagi lebih panjang dan merasa malu jika diawasi teman", tindakanSpesifik: "latihan okupasi motorik halus bertahap (backward/forward chaining), modifikasi alat bantu berpakaian sederhana, dan apresiasi atas setiap peningkatan kemandirian" },
  { tema: "Pendampingan Siswa Disleksia Ringan saat Belajar Malam", konteks: "sering terbalik mengenali deretan huruf atau suku kata yang mirip saat membaca buku pelajaran di asrama", dampak: "kelelahan kognitif tinggi saat membaca dan rasa takut diminta membaca keras di kelas", tindakanSpesifik: "penerapan metode multisensori (Visual-Auditori-Kinestetik/VAK), penggunaan penggaris baca penunjuk baris, serta kolaborasi program remedial bersama guru sekolah" },
  { tema: "Perlindungan Siswa Berkebutuhan Khusus dari Stigma & Pengucilan Sebaya", konteks: "rekan sekamar enggan mengajak siswa berkebutuhan khusus bergabung dalam permainan sore karena dianggap lambat", dampak: "siswa merasa terasing, kehilangan kepercayaan diri, dan hak partisipasi sosialnya terhambat", tindakanSpesifik: "advokasi sosial inklusif (Anti-Oppressive Practice), pembentukan sistem Inclusive Peer Buddy, serta modifikasi aturan permainan agar semua siswa dapat berperan aktif" },
  { tema: "Pendampingan Siswa dengan Riwayat Asma / Alergi Kronis di Asrama", konteks: "rentan mengalami sesak napas ringan saat terpapar debu kapuk, udara dingin malam, atau aktivitas fisik berlebihan", dampak: "risiko kekambuhan asma malam hari dan kecemasan kesehatan pada diri anak", tindakanSpesifik: "akomodasi lingkungan kamar bebas debu dengan ventilasi sehat, pemastian ketersediaan inhaler pribadi di lokasi mudah dijangkau, serta edukasi kenali tanda awal kekambuhan" },
  { tema: "Pembiasaan Kemandirian Sosial Siswa dengan Hambatan Interaksi (Spektrum Ringan)", konteks: "kesulitan membaca ekspresi wajah atau candaan teman sebaya sehingga sering merespons secara kaku/literal", dampak: "candaan teman sering disalahartikan sebagai permusuhan dan memicu salah paham sosial", tindakanSpesifik: "pelatihan keterampilan sosial menggunakan cerita sosial (Social Stories), simulasi pengenalan ekspresi emosi, dan pendampingan jembatan komunikasi di kamar asrama" }
];

const RHK6_SEEDS: TopicSeed[] = [
  { tema: "Implementasi Modul Pencatatan & Pelaporan Kasus Pusdiklatbangprof", konteks: "melaksanakan mandat Direktur untuk menstandarisasi buku log temuan harian dan formulir catatan kasus peserta didik menggunakan analisis 5W+1H", dampak: "data perkembangan dan penanganan kasus anak terdokumentasi secara objektif, bebas opini bias, dan rahasia", tindakanSpesifik: "verifikasi fakta lapangan berbasis 5W+1H, pemisahan fakta dari asumsi subjektif, pengarsipan dokumen rahasia klien, serta pelaporan berjenjang kepada Satgas Sekolah Rakyat" },
  { tema: "Penerapan Tata Naskah Dinas Permensos RI Nomor 8 Tahun 2022", konteks: "menyesuaikan seluruh dokumen laporan pelaksanaan tugas, surat tugas, dan rekapitulasi kinerja pengasuhan sesuai standar baku Kementerian Sosial", dampak: "keseragaman format administrasi kedinasan (huruf Arial 12pt, margin resmi, kop Pusdiklatbangprof) terpenuhi secara akuntabel", tindakanSpesifik: "penataan struktur bab laporan resmi, penomoran surat otomatis berurutan, perataan daftar isi, serta pengarsipan digital berformat JSON dan Word (.docx)" },
  { tema: "Pelaksanaan Rapat Konferensi Kasus (Case Conference) Multidisiplin", konteks: "memaparkan rekam jejak perkembangan biopsikososial siswa asuh dalam forum koordinasi bersama Direktur, Peksos, Guru BK, Wali Kelas, dan Tim Medis", dampak: "terumuskannya keputusan rencana intervensi terpadu lintas profesi yang komprehensif dan tepat sasaran", tindakanSpesifik: "penyusunan dokumen Case Summary berbasis data Lampiran 3 & 4 Pusdiklatbangprof, presentasi evaluasi intervensi asrama, dan eksekusi tindak lanjut hasil konferensi kasus" },
  { tema: "Penugasan Kunjungan Rumah (Home Visit) & Asesmen Ekologi Keluarga", konteks: "melaksanakan Surat Tugas Direktur untuk melakukan asesmen langsung ke kediaman orang tua/wali peserta didik yang mengalami permasalahan kompleks", dampak: "diperolehnya gambaran autentik kondisi sosial-ekonomi, dinamika relasi keluarga, dan faktor pendukung di lingkungan asal anak", tindakanSpesifik: "wawancara asesmen keluarga berbasis ecomap & genogram, observasi lingkungan tempat tinggal, penguatan komitmen orang tua, dan penyusunan laporan rekomendasi kepada pimpinan" },
  { tema: "Piket Siaga Pengawasan Operasional & Keamanan Asrama Malam Hari", konteks: "melaksanakan tugas piket rotasi malam dan subuh guna menjamin keamanan fisik, ketertiban jam tidur, serta mitigasi risiko darurat di gedung asrama", dampak: "seluruh peserta didik beristirahat dengan aman, bebas dari gangguan maupun pelanggaran tata tertib malam", tindakanSpesifik: "patroli pemeriksaan kunci pintu/jendela koridor, pemantauan kondisi siswa di tiap kamar, pengisian buku mutasi piket malam, dan serah terima sif pagi secara tertib" },
  { tema: "Audit Kelayakan Sarana Prasarana & Keselamatan Gedung Asrama", konteks: "melaksanakan penugasan pimpinan untuk memeriksa kelayakan tempat tidur, instalasi listrik, pencahayaan, air bersih, dan alat pemadam api (APAR) asrama", dampak: "potensi bahaya fisik (hazard) di lingkungan asrama terdeteksi dini sehingga kecelakaan dapat dicegah", tindakanSpesifik: "pendataan inventaris sarana per kamar menggunakan instrumen ceklis keselamatan, pelaporan kerusakan prioritas ke bagian sarana-prasarana, dan pengawasan perbaikan" },
  { tema: "Pendampingan Penjaringan Kesehatan Berkala Bersama Puskesmas Mitra", konteks: "mendampingi tim tenaga kesehatan Puskesmas dalam kegiatan skrining gizi, pemeriksaan hemoglobin (Hb), kesehatan gigi, mata, dan kebersihan kulit siswa", dampak: "status kesehatan seluruh peserta didik terpetakan secara akurat dan siswa yang membutuhkan rujukan tertangani cepat", tindakanSpesifik: "pengaturan alur antrean siswa per kamar asrama, pencatatan hasil skrining ke dalam buku kesehatan pribadi anak, dan koordinasi tindak lanjut pengobatan" },
  { tema: "Fasilitasi Kegiatan Forum Anak & Partisipasi Demokratis Asrama", konteks: "mendampingi pengurus Forum Anak Sekolah Rakyat dalam menyusun aspirasi, kegiatan kreatif akhir pekan, dan evaluasi tata tertib sebaya", dampak: "hak partisipasi anak terpenuhi sesuai Konvensi Hak Anak dan tumbuh rasa memiliki (sense of belonging) terhadap asrama", tindakanSpesifik: "pembimbingan musyawarah anak yang inklusif, pelatihan kepemimpinan remaja, serta penyampaian rekomendasi aspirasi anak kepada Direktur" },
  { tema: "Diseminasi Self-Care Pengasuh & Pencegahan Burnout Wali Asuh", konteks: "melaksanakan tindak lanjut pelatihan Pusdiklatbangprof mengenai manajemen stres kerja dan pencegahan kelelahan emosional (burnout) bagi tim pengasuh", dampak: "stabilitas emosi dan kesehatan mental Wali Asuh terjaga sehingga pelayanan kepada anak tetap sabar, hangat, dan profesional", tindakanSpesifik: "penyusunan rencana self-care 30-60-90 hari, penerapan peer-support antar-Wali Asuh, latihan regulasi stres, serta evaluasi beban kerja sif asrama" },
  { tema: "Penyusunan Laporan Evaluasi Kinerja Bulanan & Bukti Dukung SKP", konteks: "mengompilasi seluruh catatan intervensi harian RHK 1 s.d. RHK 6 beserta dokumentasi kegiatan menjadi laporan pertanggungjawaban kinerja bulanan ASN/PPPK", dampak: "akuntabilitas kinerja pegawai terverifikasi secara transparan, tepat waktu, dan sesuai indikator Sasaran Kinerja Pegawai (SKP)", tindakanSpesifik: "verifikasi kesesuaian judul dan isi laporan dengan matriks RHK, rekapitulasi kuantitas-kualitas layanan pengasuhan, dan penyerahan bundel laporan kepada atasan langsung" },
  { tema: "Surat Tugas Kepala Sekolah: Penerbangan Drone & Pengawasan Penyiapan Pesawat di Sentra Budi Perkasa", konteks: "melaksanakan penugasan resmi Kepala Sekolah untuk mengawasi penyiapan pesawat drone (pre-flight check baterai, propeller, IMU, kompas, GPS) serta memantau lingkungan Sentra Budi Perkasa", dampak: "keselamatan penerbangan drone terjamin tanpa insiden dan kondisi keamanan serta sarana lingkungan Sentra Budi Perkasa terpantau utuh", tindakanSpesifik: "verifikasi Surat Tugas Kepala Sekolah, pengawasan checklist pra-terbang pesawat drone, eksekusi shoot orbit (Point of Interest), serta pengamanan pendaratan Return-to-Home (RTH)" },
  { tema: "Tahapan Cinematik Udara & Shoot Orbit Pengawasan Lingkungan Sentra Budi Perkasa", konteks: "menjalankan misi penerbangan drone bersurat tugas Kepala Sekolah untuk merekam visual pengawasan lingkungan Sentra Budi Perkasa dengan rangkaian tahapan cinematik terstruktur", dampak: "diperolehnya rekaman udara sinematik yang stabil, presisi, dan informatif sebagai bukti dukung laporan pimpinan", tindakanSpesifik: "pelaksanaan tahapan cinematik mulai dari Takeoff Ascending Reveal, Shoot Orbit 360°, Pull-Away Dronie, Tracking Parallax, Top-Down Bird's-Eye 90°, hingga RTH Landing dan kurasi footage" }
];

const CONTEXT_MODIFIERS = [
  {
    fase: "Fase Adaptasi Awal Semester",
    fokusAnalisis: "Analisis Diagnostik Mikro & Pemetaan Faktor Risiko Ekologis (Ecomap)",
    metodeEvaluasi: "Instrumen Rapid Assessment (Lampiran 3) & Observasi Perilaku Harian"
  },
  {
    fase: "Fase Penguatan Habituasi Tengah Semester",
    fokusAnalisis: "Analisis Fungsional Perilaku ABC (Antecedent-Behavior-Consequence)",
    metodeEvaluasi: "Skoring Instrumen Monitoring Perkembangan Anak Asuh (Lampiran 4 Pusdiklatbangprof)"
  },
  {
    fase: "Fase Evaluasi & Pemeliharaan Perilaku (Maintenance)",
    fokusAnalisis: "Evaluasi Keberfungsian Sosial Berbasis Bukti (Single-Subject Design A-B)",
    metodeEvaluasi: "Review Kontrak Perilaku Partisipatif & Rekam Jejak Buku Log Asrama"
  },
  {
    fase: "Fase Transisi Pasca-Libur / Kunjungan Keluarga",
    fokusAnalisis: "Asesmen Kesiapan Psikososial & Sinkronisasi Sistem Dukungan Sebaya",
    metodeEvaluasi: "Wawancara Konseling Motivasional (OARS) & Umpan Balik Lintas Sif Wali Asuh"
  },
  {
    fase: "Fase Pendampingan Intensif & Kolaborasi Interprofesional",
    fokusAnalisis: "Asesmen Komprehensif Biopsikososial-Spiritual (BPSS)",
    metodeEvaluasi: "Evaluasi Terpadu Bersama Wali Kelas, Guru BK, dan Petugas Layanan Kesehatan"
  },
  {
    fase: "Fase Penguatan Resiliensi & Kemandirian Kelompok Kamar",
    fokusAnalisis: "Pemetaan Dinamika Kelompok Sebaya (Peer-Group Cohesion Analysis)",
    metodeEvaluasi: "Penilaian Portofolio Kemandirian Harian & Refleksi Malam (Evening Circle)"
  },
  {
    fase: "Fase Mitigasi Dini & Pencegahan Eskalasi Kasus",
    fokusAnalisis: "Deteksi Dini Menggunakan Pisau Analisis 5W+1H Objektif Bebas Stigma",
    metodeEvaluasi: "Audit Kepatuhan SOP Pengasuhan Ramah Anak & Monitoring Longitudinal"
  },
  {
    fase: "Fase Pemberdayaan Potensi & Efikasi Diri Peserta Didik",
    fokusAnalisis: "Pemetaan Kekuatan Internal & Kapasitas Adaptif Anak (Strengths Assessment)",
    metodeEvaluasi: "Pengukuran Indikator Kemandirian Fungsional & Afirmasi Positif Terstruktur"
  },
  {
    fase: "Fase Penyelarasan Ekosistem Asrama-Sekolah",
    fokusAnalisis: "Analisis Mesosistem Interaksi Asrama dan Ruang Kelas (Ecological Mesosystem)",
    metodeEvaluasi: "Sinkronisasi Buku Penghubung Akademik-Pengasuhan & Observasi Terarah"
  },
  {
    fase: "Fase Konsolidasi Karakter & Tanggung Jawab Kolektif",
    fokusAnalisis: "Analisis Perkembangan Moral & Internalisasi Nilai Kedisiplinan Positif",
    metodeEvaluasi: "Evaluasi Partisipatif Kelompok Kamar & Pemantauan Konsistensi Perilaku"
  },
  {
    fase: "Fase Pemulihan Psikososial & Penguatan Kelekatan Aman",
    fokusAnalisis: "Asesmen Kebutuhan Rasa Aman Psikologis (Psychological Safety & Attachment)",
    metodeEvaluasi: "Observasi Stabilitas Afeksi Harian & Pencatatan Respons Intervensi Mikro"
  },
  {
    fase: "Fase Standardisasi Mutu Layanan Pengasuhan Terbaik",
    fokusAnalisis: "Evaluasi Kinerja Praktik Pekerjaan Sosial Berbasis Kepentingan Terbaik Anak",
    metodeEvaluasi: "Verifikasi Indikator Keberfungsian Sosial & Pelaporan Akuntabel"
  }
];

function buildExtendedScenariosForRhk(
  rhkKey: string,
  baseScenarios: RhkScenario[],
  targetCount: number = 167
): RhkScenario[] {
  const seeds =
    rhkKey === "1"
      ? RHK1_SEEDS
      : rhkKey === "2"
      ? RHK2_SEEDS
      : rhkKey === "3"
      ? RHK3_SEEDS
      : rhkKey === "4"
      ? RHK4_SEEDS
      : rhkKey === "5"
      ? RHK5_SEEDS
      : RHK6_SEEDS;

  const frameworks = RHK_FRAMEWORKS[rhkKey] || RHK_FRAMEWORKS["1"];

  // 1. Perkaya 50 skenario dasar dengan kerangka teori & kinerja Peksos multidisiplin jika belum memuatnya
  const enrichedBase: RhkScenario[] = baseScenarios.map((sc, idx) => {
    const fw = frameworks[idx % frameworks.length];
    const hasTheoryTag = sc.s.includes("Kinerja Peksos") || sc.s.includes("Landasan Teori");
    if (hasTheoryTag) return sc;

    return {
      label: sc.label,
      p: sc.p,
      s: `${sc.s} [Kinerja Peksos & Lintas Keilmuan: Menerapkan ${fw.teoriPeksos} dipadukan dengan ${fw.teoriPendukung} dalam perspektif ${fw.bidangKeilmuan}. ${fw.kinerjaPeksos}]`
    };
  });

  const result: RhkScenario[] = [...enrichedBase];
  let currentOptionNumber = result.length + 1;
  let combIdx = 0;

  // 2. Bangun variabel persoalan tambahan hingga tepat 167 opsi per RHK (167 x 6 RHK = 1.002 Variabel Persoalan)
  while (result.length < targetCount) {
    const seed = seeds[combIdx % seeds.length];
    const mod = CONTEXT_MODIFIERS[Math.floor(combIdx / seeds.length) % CONTEXT_MODIFIERS.length];
    const fw = frameworks[combIdx % frameworks.length];

    const label = `Opsi ${currentOptionNumber}: ${seed.tema} (${mod.fase})`;
    const p = `Pada ${mod.fase.toLowerCase()} di asrama Sekolah Rakyat, teridentifikasi dinamika persoalan di mana peserta didik ${seed.konteks}, sehingga ${seed.dampak} yang memerlukan intervensi Pekerjaan Sosial secara terukur.`;
    const s = `Melaksanakan ${seed.tindakanSpesifik}. Dalam kerangka Kinerja Pekerja Sosial (Peksos) profesional, Wali Asuh menjalankan tahapan: (1) ${mod.fokusAnalisis}; (2) Implementasi intervensi berbasis ${fw.teoriPeksos} yang diintegrasikan dengan keilmuan ${fw.bidangKeilmuan} (${fw.teoriPendukung}); serta (3) Evaluasi keberfungsian sosial melalui ${mod.metodeEvaluasi}.`;

    result.push({ label, p, s });
    currentOptionNumber++;
    combIdx++;
  }

  return result;
}

/**
 * Mengonversi RHK_DATA menjadi 1.002 Variabel Persoalan (167 per RHK pada RHK 1 s.d. RHK 6)
 * sekaligus mengunci judul tiap RHK agar selalu sesuai dengan judul resmi RHK-nya.
 */
export function expandRhkDataToThousandCases<
  T extends Record<string, { judul: string; scenarios: RhkScenario[] }>
>(rawRhkData: T): T {
  const expanded: Record<string, { judul: string; scenarios: RhkScenario[] }> = {};
  for (const key of Object.keys(rawRhkData)) {
    const item = rawRhkData[key];
    expanded[key] = {
      judul: getOfficialRhkTitle(key, item.judul),
      scenarios: buildExtendedScenariosForRhk(key, item.scenarios, 167)
    };
  }
  return expanded as T;
}
