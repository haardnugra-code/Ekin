import { ReportInputs, ReportOutputs, SpecialReportTableRow } from '../types';
import { DEFAULT_DASAR_HUKUM } from '../data/presets';
import { getOfficialRhkTitle } from '../data/thousandCasesMatrix';

export type KnowledgeDomain =
  | 'bangun_tidur'
  | 'sholat'
  | 'makan'
  | 'minggat_bolos'
  | 'merokok'
  | 'upacara'
  | 'kunjungan_ortu'
  | 'kesehatan_anak'
  | 'pelatihan'
  | 'surat_tugas'
  | 'drone_sentra'
  | 'akademik'
  | 'inklusi'
  | 'sosial_emosional'
  | 'umum';

export interface KnowledgeDomainEntry {
  domain: KnowledgeDomain;
  labelResmi: string;
  landasanKonsep: string;
  rujukanRegulasi: string;
  pendekatanPeksos: string;
  indikatorCapaian: string[];
  fokusMonitoring: string[];
  kendalaLazim: string[];
}

/**
 * Basis Pengetahuan Pekerjaan Sosial & Tata Naskah Dinas Kementerian Sosial RI
 * Mengacu pada Permensos RI No. 8 Tahun 2022, UU No. 11/2009, UU No. 14/2019, UU No. 35/2014,
 * serta Pedoman Pengasuhan Asrama Sekolah Rakyat (Pusdiklatbangprof Kemensos RI, 2026).
 */
export const KEMENSOS_KNOWLEDGE_BASE: Record<KnowledgeDomain, KnowledgeDomainEntry> = {
  bangun_tidur: {
    domain: 'bangun_tidur',
    labelResmi: 'Kedisiplinan Bangun Pagi, Ritme Sirkadian, dan Tata Tertib Asrama',
    landasanKonsep:
      'pendekatan Behavioral Modification dengan penjadwalan rutin terstruktur, higienitas tidur (sleep hygiene), dan pembentukan kebiasaan adaptif (Kazdin, 2012; Pedoman Pengasuhan Sekolah Rakyat Kemensos RI, 2026)',
    rujukanRegulasi:
      'Standar Operasional Prosedur (SOP) Tata Tertib Kehidupan Asrama Sekolah Rakyat Terintegrasi serta Peraturan Menteri Sosial RI Nomor 8 Tahun 2022',
    pendekatanPeksos: 'Behavioral Activation, Sleep Hygiene Counseling, dan Positive Reinforcement',
    indikatorCapaian: [
      'peserta didik mampu bangun lebih awal sesuai jadwal bel asrama tanpa penundaan berulang',
      'terbangunnya keteraturan ritme istirahat malam dan kesiapan fisik mengikuti apel pagi',
      'menurunnya frekuensi keterlambatan apel pagi serta meningkatnya tanggung jawab merapikan tempat tidur secara mandiri'
    ],
    fokusMonitoring: [
      'pengecekan jam istirahat malam pukul 21.30 WIB serta pembatasan aktivitas tidak produktif menjelang tidur',
      'evaluasi daftar hadir apel pagi dan kesiapan seragam siswa sebelum pukul 06.15 WIB',
      'penguatan positif bertahap atas konsistensi ketepatan waktu bangun pagi selama tujuh hari berturut-turut'
    ],
    kendalaLazim: [
      'adaptasi ritme biologis siswa baru terhadap jadwal bangun subuh dan aktivitas terstruktur di asrama',
      'kelelahan fisik pasca kegiatan pembelajaran sore yang memengaruhi ketahanan bangun tepat waktu'
    ]
  },
  sholat: {
    domain: 'sholat',
    labelResmi: 'Pembinaan Ibadah Berjamaah, Karakter Spiritual, dan Ketertiban Mushola',
    landasanKonsep:
      'pendekatan Social Group Work (Toseland & Rivas, 2017) yang dipadukan dengan pembinaan nilai spiritual ramah anak dan keteladanan kolektif (role modeling)',
    rujukanRegulasi:
      'Undang-Undang Nomor 35 Tahun 2014 tentang Perlindungan Anak serta Pedoman Pembinaan Karakter Spiritual Sekolah Rakyat Kemensos RI',
    pendekatanPeksos: 'Social Group Work, Positive Role Modeling, dan Pendampingan Spiritual Persuasif',
    indikatorCapaian: [
      'meningkatnya partisipasi aktif peserta didik dalam sholat berjamaah tepat waktu di mushola asrama',
      'terciptanya suasana ibadah yang khusyuk, tertib wudhu, dan saling mengingatkan antarteman sekamar',
      'tumbuhnya kesadaran internal peserta didik atas makna ibadah sebagai fondasi ketenangan batin dan akhlak mulia'
    ],
    fokusMonitoring: [
      'pendampingan persiapan wudhu dan pemakaian perlengkapan sholat sepuluh menit sebelum azan berkumandang',
      'pencatatan kehadiran ibadah lima waktu pada buku pantau pembinaan karakter kamar asrama',
      'refleksi nilai keagamaan ringan setelah sholat berjamaah tanpa pendekatan hukuman fisik maupun verbal'
    ],
    kendalaLazim: [
      'kecenderungan menunda gerakan menuju mushola pada waktu subuh dan ashar akibat keasyikan berinteraksi di kamar',
      'variasi kebiasaan ibadah dari lingkungan keluarga asal yang memerlukan pembiasaan bertahap dan persuasif'
    ]
  },
  makan: {
    domain: 'makan',
    labelResmi: 'Tata Tertib Ruang Makan, Kecukupan Gizi, dan Etika Kemandirian Konsumsi',
    landasanKonsep:
      'Task-Centered Model (Reid & Epstein, 1972) dan Biopsychosocial Nutrition Support (Engel, 1977) guna membangun adab makan, kedisiplinan antrean, serta pencegahan pemborosan pangan (food waste)',
    rujukanRegulasi:
      'Standar Layanan Gizi dan Kesehatan Anak Asrama Sekolah Rakyat Kemensos RI Tahun 2026',
    pendekatanPeksos: 'Task-Centered Habituation, Edukasi Gizi Seimbang, dan Pengawasan Antrean Tertib',
    indikatorCapaian: [
      'peserta didik membiasakan cuci tangan pakai sabun, berdoa bersama, dan mengantre tertib di ruang makan',
      'habisnya porsi makanan bergizi seimbang tanpa menyisakan nasi maupun lauk secara mubazir',
      'meningkatnya kesadaran mencuci serta mengembalikan perlengkapan makan ke rak sanitasi sesuai prosedur'
    ],
    fokusMonitoring: [
      'observasi kelayakan porsi dan penerimaan selera makan peserta didik bersama petugas dapur gizi asrama',
      'pembiasaan etika makan duduk tenang, tidak berbicara keras, dan menghargai makanan',
      'pemantauan khusus bagi peserta didik yang memiliki riwayat pilih-pilih makanan (picky eater) atau alergi pangan'
    ],
    kendalaLazim: [
      'preferensi menu tertentu yang membuat sebagian siswa enggan menghabiskan sayur atau lauk nabati',
      'ketergesaan sebagian siswa saat jam makan pagi menjelang keberangkatan ke ruang kelas'
    ]
  },
  minggat_bolos: {
    domain: 'minggat_bolos',
    labelResmi: 'Pencegahan Bolos, Penanganan Keluar Asrama Tanpa Izin, dan Keamanan Anak',
    landasanKonsep:
      'Three Pillars of Trauma-Informed Care (Bath, 2015), Attachment-Based Counseling (Bowlby, 1988), dan Motivational Interviewing (OARS) untuk menggali akar pemicu pelarian tanpa menghakimi',
    rujukanRegulasi:
      'Protokol Keamanan Pengasuhan Berasrama, Satgas Sekolah Rakyat, dan UU Nomor 14 Tahun 2019 tentang Pekerja Sosial',
    pendekatanPeksos: 'Trauma-Informed Care, Motivational Interviewing (OARS), dan Behavioral Contract',
    indikatorCapaian: [
      'peserta didik kembali berada dalam pengawasan aman asrama dengan kondisi fisik dan psikologis terjaga',
      'teridentifikasinya faktor pemicu kejenuhan, konflik sebaya, atau kerinduan rumah secara terbuka dan jujur',
      'tersusunnya kesepakatan tertulis (Behavioral Contract) serta komitmen mematuhi prosedur izin keluar asrama'
    ],
    fokusMonitoring: [
      'verifikasi presensi gerbang dan pemeriksaan daftar hadir kamar pada pergantian sif pagi, sore, dan malam',
      'penjadwalan konseling individual berkala serta penyaluran komunikasi terstruktur dengan orang tua/wali',
      'koordinasi cepat bersama petugas keamanan asrama, wali kelas, dan Satgas Sekolah Rakyat untuk mitigasi risiko'
    ],
    kendalaLazim: [
      'dorongan impulsif remaja untuk keluar area asrama akibat kejenuhan rutinitas atau pengaruh ajakan teman',
      'keengganan awal siswa menyampaikan persoalan pribadi sebelum terbangun rasa aman bersama Wali Asuh'
    ]
  },
  merokok: {
    domain: 'merokok',
    labelResmi: 'Penegakan Kawasan Tanpa Rokok (KTR), Pencegahan Vape, dan Edukasi Kesehatan Remaja',
    landasanKonsep:
      'Cognitive Behavioral Therapy (CBT) Dasar (Beck, 2011), Motivational Interviewing, dan Peer-Resistance Skill Training guna memutus ketergantungan nikotin dan tekanan konformitas sebaya',
    rujukanRegulasi:
      'Peraturan Kawasan Tanpa Rokok (KTR) Lingkungan Pendidikan Kemensos RI dan UU Nomor 35 Tahun 2014 tentang Perlindungan Anak',
    pendekatanPeksos: 'CBT Dasar, Motivational Interviewing, dan Penataan Ekosistem Bebas Rokok',
    indikatorCapaian: [
      'peserta didik memahami risiko medis serta konsekuensi tata tertib terkait rokok konvensional maupun rokok elektrik (vape)',
      'tidak ditemukannya kepemilikan maupun aktivitas merokok di area kamar mandi, sudut asrama, maupun lingkungan sekolah',
      'peserta didik mampu menerapkan strategi penolakan asertif (refusal skills) terhadap ajakan teman sebaya'
    ],
    fokusMonitoring: [
      'inspeksi preventif ramah anak pada area titik buta (blind spot) asrama dan loker barang pribadi',
      'pendampingan konseling pengalihan kebiasaan menuju aktivitas olahraga, seni, dan ekstrakurikuler positif',
      'komunikasi edukatif bersama orang tua/wali guna memastikan konsistensi pengawasan bebas rokok saat masa libur'
    ],
    kendalaLazim: [
      'pengaruh pergaulan luar asrama serta rasa ingin tahu remaja terhadap rokok maupun rokok elektrik',
      'kecenderungan menyembunyikan pelanggaran karena kekhawatiran terhadap sanksi disiplin'
    ]
  },
  upacara: {
    domain: 'upacara',
    labelResmi: 'Pembinaan Nasionalisme, Tata Upacara Bendera, dan Ketertiban Barisan Siswa',
    landasanKonsep:
      'Ecological Perspective (Bronfenbrenner, 1979) dan Pembinaan Disiplin Positif untuk menumbuhkan penghormatan terhadap simbol negara, ketahanan fisik barisan, serta keteladanan sikap khidmat',
    rujukanRegulasi:
      'Pedoman Tata Upacara Bendera Satuan Pendidikan Terintegrasi dan Permensos RI Nomor 8 Tahun 2022',
    pendekatanPeksos: 'Positive Discipline Coaching, Pengawalan Barisan, dan Mitigasi Kesehatan Lapangan',
    indikatorCapaian: [
      'seluruh peleton peserta didik berbaris rapi dengan kelengkapan atribut seragam upacara sesuai ketentuan',
      'prosesi pengibaran Sang Merah Putih, Mengheningkan Cipta, dan penyampaian amanat berlangsung tertib dan khidmat',
      'penanganan cepat dan sigap bagi peserta didik yang mengalami kelelahan fisik di pos P3K lapangan'
    ],
    fokusMonitoring: [
      'pemeriksaan sarapan pagi, kecukupan hidrasi, serta kelengkapan atribut seragam sejak dari kamar asrama',
      'evaluasi kerapian baris-berbaris (PBB) melalui latihan sore terjadwal bagi petugas maupun peserta upacara',
      'refleksi amanat pembina upacara dalam sesi pengarahan malam bersama Wali Asuh'
    ],
    kendalaLazim: [
      'kondisi cuaca terik dan kurangnya asupan sarapan yang berpotensi memicu pusing ringan di lapangan',
      'kecenderungan mengobrol antarbarisan sebelum dimulainya komando pemimpin upacara'
    ]
  },
  kunjungan_ortu: {
    domain: 'kunjungan_ortu',
    labelResmi: 'Kemitraan Keluarga, Penerimaan Kunjungan Orang Tua, dan Penyelarasan Pola Asuh',
    landasanKonsep:
      'Family Casework & Mediation, Person-in-Environment (PIE), dan Family Resilience Theory (Walsh, 2016) untuk menjembatani pola asuh keluarga dengan tata tertib pembinaan di asrama',
    rujukanRegulasi:
      'Pedoman Kemitraan Orang Tua/Wali dan Perlindungan Hak Anak Sekolah Rakyat Kemensos RI',
    pendekatanPeksos: 'Family Casework & Mediation, Person-in-Environment (PIE), dan Komunikasi OARS',
    indikatorCapaian: [
      'terjalinnya komunikasi dua arah yang konstruktif, terbuka, dan suportif antara orang tua/wali dan Wali Asuh',
      'orang tua memahami grafik perkembangan akademik, kemandirian (ADL), serta adaptasi sosial anak di asrama',
      'tercapainya kesepakatan penyelarasan pola asuh tanpa kekerasan serta jadwal komunikasi jarak jauh yang tertib'
    ],
    fokusMonitoring: [
      'evaluasi kondisi emosional anak setelah jam besuk berakhir guna mengantisipasi kecemasan perpisahan',
      'pemantauan kepatuhan batasan barang bawaan serta uang saku sesuai tata tertib asrama',
      'pencatatan komitmen pola asuh keluarga ke dalam log kemitraan orang tua Sekolah Rakyat'
    ],
    kendalaLazim: [
      'perbedaan persepsi pengasuhan antara kebiasaan di rumah dengan kemandirian terstruktur di asrama',
      'dinamika emosional anak (separation anxiety) menjelang kepulangan orang tua usai kunjungan'
    ]
  },
  kesehatan_anak: {
    domain: 'kesehatan_anak',
    labelResmi: 'Pemantauan Kesehatan Anak, Pertolongan Pertama UKS, dan Edukasi PHBS',
    landasanKonsep:
      'Biopsychosocial Health Model (Engel, 1977) dan Health Advocacy dalam Pekerjaan Sosial (Hepworth et al., 2017) untuk menangani keluhan fisik, gejala psikosomatis, dan sanitasi lingkungan kamar',
    rujukanRegulasi:
      'Standar Layanan Kesehatan Sekolah (UKS), Protokol Rujukan Puskesmas, dan UU Nomor 35 Tahun 2014',
    pendekatanPeksos: 'Biopsychosocial Support, Penanganan Awal UKS, dan Advokasi Layanan Medis',
    indikatorCapaian: [
      'keluhan kesehatan peserta didik tertangani secara cepat, terukur, dan manusiawi di ruang UKS asrama',
      'tanda vital, hidrasi, asupan nutrisi lunak, dan waktu istirahat peserta didik terpantau membaik secara stabil',
      'orang tua memperoleh informasi kondisi anak secara akurat dan menenangkan melalui koordinasi Wali Asuh'
    ],
    fokusMonitoring: [
      'observasi berkala suhu tubuh, keluhan fisik, serta kepatuhan konsumsi obat/vitamin sesuai anjuran tenaga medis',
      'pengawasan kebersihan ventilasi kamar, kualitas air minum, serta pembiasaan cuci tangan pakai sabun',
      'pendampingan psikososial ringan selama masa pemulihan agar siswa tidak tertinggal materi pembelajaran'
    ],
    kendalaLazim: [
      'perubahan cuaca maupun kelelahan aktivitas sekolah yang memicu demam subfebris, pusing, atau gangguan pencernaan ringan',
      'keterlambatan sebagian anak melaporkan keluhan sakit pada tahap awal karena khawatir tidak dapat mengikuti kegiatan bersama teman'
    ]
  },
  pelatihan: {
    domain: 'pelatihan',
    labelResmi: 'Pengembangan Kompetensi Kedinasan dan Diklat Pusdiklatbangprof Kemensos RI',
    landasanKonsep:
      'Continuous Professional Development (CPD) dan Evidence-Based Social Work Practice (Suharto, 2014; Pusdiklatbangprof Kemensos RI, 2026) untuk meningkatkan mutu pencatatan kasus dan layanan pengasuhan',
    rujukanRegulasi:
      'Surat Tugas Pimpinan, Kurikulum Diklat Pusdiklatbangprof Kemensos RI, dan PermenPANRB Nomor 6 Tahun 2022',
    pendekatanPeksos: 'Andragogi Terapan, Focus Group Discussion (FGD), dan Rencana Aksi Tindak Lanjut (RATL)',
    indikatorCapaian: [
      'seluruh pokok bahasan modul pelatihan kedinasan diikuti secara penuh, aktif, dan tuntas sesuai alokasi jam pelajaran',
      'tersusunnya lembar kerja analisis kasus serta instrumen Rencana Aksi Tindak Lanjut (RATL) pengasuhan',
      'kompetensi teknis baru siap didiseminasikan kepada rekan sejawat Wali Asuh di lingkungan asrama'
    ],
    fokusMonitoring: [
      'implementasi hasil modul ke dalam Standar Operasional Prosedur (SOP) pencatatan kasus harian di asrama',
      'penyelenggaraan forum berbagi pengetahuan (in-house sharing) bersama tim pengasuh dan Satgas Sekolah Rakyat',
      'evaluasi dampak penerapan instrumen pelatihan dalam periode 30 hingga 60 hari kerja'
    ],
    kendalaLazim: [
      'penyesuaian jadwal piket pengasuhan kamar asrama selama berlangsungnya kegiatan diklat',
      'kebutuhan adaptasi instrumen teoretis modul agar langsung aplikatif pada dinamika kasus di lapangan'
    ]
  },
  surat_tugas: {
    domain: 'surat_tugas',
    labelResmi: 'Pelaksanaan Penugasan Kedinasan Pimpinan / Direktur Sekolah Rakyat',
    landasanKonsep:
      'Tata Kelola Administrasi Kinerja ASN/PPPK dan Akuntabilitas Pelayanan Publik berbasis Permensos RI Nomor 8 Tahun 2022 dan PermenPANRB Nomor 6 Tahun 2022',
    rujukanRegulasi:
      'Surat Tugas Resmi Pimpinan/Direktur Sekolah Rakyat Terintegrasi 31 Palembang serta Permensos RI Nomor 8 Tahun 2022',
    pendekatanPeksos: 'Koordinasi Lintas Unit, Dokumentasi Akuntabel, dan Eksekusi Tugas Terukur',
    indikatorCapaian: [
      'seluruh target mandat dalam Surat Tugas terselesaikan tepat waktu sesuai arahan pimpinan unit kerja',
      'tersedianya data rekapitulasi, bukti dukung fisik/visual, dan catatan teknis pelaksanaan tugas secara lengkap',
      'terjaga kelancaran koordinasi antarunit selama pelaksanaan penugasan kedinasan berlangsung'
    ],
    fokusMonitoring: [
      'verifikasi kesesuaian keluaran penugasan dengan indikator kinerja yang ditetapkan pimpinan',
      'pengarsipan berita acara dan dokumen pendukung laporan sebagai bukti akuntabilitas SKP',
      'tindak lanjut integrasi hasil penugasan ke dalam layanan pengasuhan harian di Sekolah Rakyat'
    ],
    kendalaLazim: [
      'dinamika penyesuaian waktu di lapangan yang menuntut koordinasi cepat antar-tim pelaksana',
      'sinkronisasi pembagian tugas piket pengasuhan agar layanan siswa tetap berjalan tanpa jeda'
    ]
  },
  drone_sentra: {
    domain: 'drone_sentra',
    labelResmi: 'Penerbangan Drone, Pengawasan Penyiapan Pesawat & Lingkungan Sentra Budi Perkasa (Shoot Orbit & Tahapan Cinematik)',
    landasanKonsep:
      'Tata Kelola Pengawasan Udara Berbasis Keselamatan Penerbangan Tanpa Awak (CASR Part 107 / PM Perhubungan No. 37 Tahun 2020), Pre-Flight Safety Audit, serta Metodologi Sinematografi Udara Berurutan (Establishing Reveal, Shoot Orbit/POI 360°, Dronie, Tracking Parallax, dan Bird’s-Eye Top-Down)',
    rujukanRegulasi:
      'Surat Tugas Kepala Sekolah, Peraturan Menteri Perhubungan RI Nomor 37 Tahun 2020 tentang Pengoperasian Pesawat Udara Tanpa Awak, serta Permensos RI Nomor 8 Tahun 2022',
    pendekatanPeksos:
      'Pengawasan Penyiapan Pesawat Drone (Pre-Flight Safety), Shoot Orbit 360° Sentra Budi Perkasa, dan Eksekusi 6 Tahapan Cinematik',
    indikatorCapaian: [
      'penyiapan pesawat drone lulus seluruh daftar periksa pra-terbang (propeller, baterai LiPo, kalibrasi IMU/kompas, GPS lock, dan area landing pad steril)',
      'terselenggaranya pengawasan visual lingkungan Sentra Budi Perkasa melalui manuver Shoot Orbit (Point of Interest 360°) dan rangkaian tahapan cinematik tanpa insiden keselamatan',
      'tersedianya dokumentasi rekaman udara sinematik yang stabil, tajam, serta laporan kondisi lingkungan Sentra Budi Perkasa yang diserahkan kepada Kepala Sekolah'
    ],
    fokusMonitoring: [
      'pengawasan berkelanjutan atas ketinggian terbang aman, kestabilan sinyal telemetri remote, serta jarak aman terhadap bangunan dan pepohonan di Sentra Budi Perkasa',
      'pengendalian kecepatan manuver kamera pada setiap tahapan cinematik mulai dari Shoot Orbit, Dronie Pull-Away, Tracking Parallax, hingga Top-Down Bird’s-Eye 90°',
      'audit pasca-terbang (post-flight safety check), pencadangan file footage pada kartu memori, serta penyampaian laporan temuan visual kepada Kepala Sekolah'
    ],
    kendalaLazim: [
      'perubahan hembusan angin di ketinggian dan potensi gangguan interferensi magnetik sebelum kalibrasi kompas di area lapangan Sentra Budi Perkasa',
      'kebutuhan sinkronisasi kecepatan putar gimbal dan pergerakan stick yaw-roll saat memulai Shoot Orbit agar objek gedung tetap presisi di tengah frame'
    ]
  },
  akademik: {
    domain: 'akademik',
    labelResmi: 'Bimbingan Belajar Mandiri, Konsentrasi Akademik, dan Literasi Siswa Asrama',
    landasanKonsep:
      'Modifikasi Perilaku (Kazdin, 2012) dan Penataan Lingkungan Belajar Ekologis (Bronfenbrenner, 1979) guna meningkatkan fokus belajar dan kemandirian penyelesaian tugas sekolah',
    rujukanRegulasi:
      'Pedoman Pendampingan Akademik dan Tata Kelola Jam Belajar Malam Sekolah Rakyat Kemensos RI',
    pendekatanPeksos: 'Behavioral Token Economy, Penataan Lingkungan Minim Distraksi, dan Scaffolding Belajar',
    indikatorCapaian: [
      'meningkatnya rentang konsentrasi peserta didik selama jam belajar mandiri malam di ruang belajar asrama',
      'ketuntasan pekerjaan rumah dan tugas akademik sekolah tepat waktu dengan pemahaman materi yang lebih baik',
      'berkurangnya perilaku terdistraksi serta tumbuhnya budaya belajar kolaboratif bersama teman sebaya'
    ],
    fokusMonitoring: [
      'pemantauan agenda tugas harian dan pembagian blok waktu fokus belajar (25 menit fokus, 5 menit jeda)',
      'koordinasi berkala bersama guru mata pelajaran dan wali kelas terkait kemajuan akademik siswa',
      'pemberian umpan balik apresiatif atas peningkatan kedisiplinan serta ketelitian pengerjaan tugas'
    ],
    kendalaLazim: [
      'kelelahan kognitif pada malam hari serta distraksi suara dari aktivitas kelompok di ruang bersama',
      'kesulitan memahami sebagian materi pelajaran tertentu yang memerlukan pendampingan tutor sebaya'
    ]
  },
  inklusi: {
    domain: 'inklusi',
    labelResmi: 'Pendampingan Peserta Didik Berkebutuhan Khusus (ABK) dan Layanan Pengasuhan Inklusif',
    landasanKonsep:
      'Strengths-Based Perspective (Saleebey, 2012), Individualized Habituation Plan (IHP), dan Scaffolding Zone of Proximal Development (Vygotsky, 1978) yang berorientasi martabat dan kesetaraan hak',
    rujukanRegulasi:
      'Undang-Undang Nomor 8 Tahun 2016 tentang Penyandang Disabilitas dan Pedoman Layanan Inklusif Sekolah Rakyat Kemensos RI',
    pendekatanPeksos: 'Strengths-Based Scaffolding, Akomodasi Layak Visual-Verbal, dan Inclusive Peer Buddy',
    indikatorCapaian: [
      'peserta didik berkebutuhan khusus memperoleh akomodasi yang layak dan pendampingan ramah tanpa stigma',
      'meningkatnya kemandirian fungsional bertahap sesuai kapasitas unik masing-masing peserta didik',
      'terciptanya penerimaan sosial yang empatik, suportif, dan inklusif dari seluruh penghuni kamar asrama'
    ],
    fokusMonitoring: [
      'penggunaan media instruksi visual bertahap dan penyesuaian tempo komunikasi yang sabar serta konsisten',
      'evaluasi perkembangan motorik, komunikasi, dan kemandirian harian bersama guru pembimbing khusus',
      'pengawasan ketat guna menjamin lingkungan asrama bebas dari olok-olok maupun diskriminasi'
    ],
    kendalaLazim: [
      'kebutuhan pengulangan instruksi secara konsisten dan terstruktur dalam aktivitas harian asrama',
      'penyesuaian kepekaan sosial teman sebaya agar terbiasa berinteraksi secara inklusif dan setara'
    ]
  },
  sosial_emosional: {
    domain: 'sosial_emosional',
    labelResmi: 'Regulasi Emosi, Resolusi Konflik Sebaya, dan Stabilisasi Psikososial Anak',
    landasanKonsep:
      'Cognitive Behavioral Therapy (Beck, 2011), Trauma-Informed Care (Bath, 2015), dan Social Group Work (Toseland & Rivas, 2017) guna meredakan ketegangan emosi serta memulihkan relasi sebaya',
    rujukanRegulasi:
      'Pedoman Pengasuhan Positif Bebas Kekerasan, UU Nomor 35 Tahun 2014, dan UU Nomor 14 Tahun 2019',
    pendekatanPeksos: 'Trauma-Informed Counseling, Restorative Peer Mediation, dan Emotional Regulation Coaching',
    indikatorCapaian: [
      'peserta didik mampu mengekspresikan perasaan tidak nyaman secara asertif tanpa agresi verbal maupun fisik',
      'tercapainya rekonsiliasi yang tulus dan kesepakatan saling menghargai antarteman di lingkungan kamar asrama',
      'menurunnya kecemasan, stres adaptasi, maupun gejala menarik diri dari aktivitas sosial harian'
    ],
    fokusMonitoring: [
      'penyelenggaraan sesi konseling mikro individual maupun refleksi kelompok malam (evening circle)',
      'pemantauan dinamika interaksi antarpenghuni kamar guna deteksi dini potensi gesekan sosial',
      'penerapan teknik menenangkan diri (grounding dan pernapasan teratur) saat emosi peserta didik memuncak'
    ],
    kendalaLazim: [
      'perbedaan latar belakang temperamen remaja yang memicu kesalahpahaman dalam kehidupan komunal asrama',
      'fluktuasi emosi rindu rumah atau tekanan adaptasi pada fase awal tinggal di lingkungan berasrama'
    ]
  },
  umum: {
    domain: 'umum',
    labelResmi: 'Bimbingan Pengasuhan Harian dan Pembinaan Karakter Peserta Didik Sekolah Rakyat',
    landasanKonsep:
      'Direct Social Work Practice (Hepworth et al., 2017), Person-in-Environment (PIE), dan Pengasuhan Positif Berbasis Hak Anak sesuai standar Kementerian Sosial RI',
    rujukanRegulasi:
      'Undang-Undang Nomor 11 Tahun 2009 tentang Kesejahteraan Sosial, UU Nomor 14 Tahun 2019, dan Permensos RI Nomor 8 Tahun 2022',
    pendekatanPeksos: 'Asesmen Biopsikososial, Pendampingan Persuasif Terarah, dan Evaluasi Berkelanjutan',
    indikatorCapaian: [
      'peserta didik merespons intervensi secara kooperatif dan menunjukkan perubahan perilaku ke arah lebih adaptif',
      'keteraturan aktivitas harian, kesiapan mental, dan iklim kebersamaan di lingkungan asrama tetap terjaga kondusif',
      'terdokumentasikannya progres pembinaan peserta didik secara akuntabel dalam catatan kinerja Wali Asuh'
    ],
    fokusMonitoring: [
      'observasi berkala perkembangan sikap dan kemandirian peserta didik pada pergantian sif pengasuhan',
      'koordinasi terpadu bersama tim pengasuh asrama, guru sekolah, serta orang tua/wali siswa',
      'peninjauan berkala efektivitas kontrak perilaku dan penguatan positif harian'
    ],
    kendalaLazim: [
      'variasi tingkat kesiapan adaptasi individu peserta didik terhadap pola pembinaan berasrama',
      'dinamika konsistensi perilaku yang memerlukan pengawalan berkesinambungan antar-sif pengasuh'
    ]
  }
};

export function detectKnowledgeDomain(inputs: Partial<ReportInputs>): KnowledgeDomain {
  const combinedTextForDrone = `${inputs.judul || ''} ${inputs.permasalahan || ''} ${inputs.solusi || ''} ${inputs.subJudulPermasalahan || ''}`.toLowerCase();
  if (
    inputs.jenisPenugasan === 'drone' ||
    String(inputs.dailyPreset || '').toLowerCase().includes('drone') ||
    /(drone|pesawat drone|sentra budi perkasa|shoot orbit|cinematik|sinematik|penerbangan drone|pre-flight|return-to-home|\buav\b)/.test(
      combinedTextForDrone
    )
  ) {
    return 'drone_sentra';
  }
  if (inputs.aktifFiturPelatihan) return 'pelatihan';
  if (inputs.sertakanDetailSuratTugas) return 'surat_tugas';
  if (inputs.aktifFiturUpacara) return 'upacara';
  if (inputs.aktifFiturKunjungan) {
    const sub = String(inputs.subTopikKeluargaKesehatan || '').toLowerCase();
    if (sub.includes('kesehatan')) return 'kesehatan_anak';
    return 'kunjungan_ortu';
  }

  const preset = String(inputs.dailyPreset || '').toLowerCase();
  if (preset.includes('bangun')) return 'bangun_tidur';
  if (preset.includes('sholat') || preset.includes('ibadah')) return 'sholat';
  if (preset.includes('makan') || preset.includes('gizi')) return 'makan';
  if (preset.includes('minggat') || preset.includes('bolos') || preset.includes('keluar')) return 'minggat_bolos';
  if (preset.includes('rokok') || preset.includes('vape') || preset.includes('ktr')) return 'merokok';

  const text = `${inputs.judul || ''} ${inputs.permasalahan || ''} ${inputs.solusi || ''}`.toLowerCase();

  if (/(bangun tidur|kesiangan|susah bangun|alarm|begadang|apel pagi)/.test(text)) return 'bangun_tidur';
  if (/(sholat|shalat|subuh|maghrib|isya|zuhur|ashar|mushola|wudhu|mengaji|berjamaah)/.test(text)) return 'sholat';
  if (/(makan|sarapan|gizi|sayur|lauk|ruang makan|antre makan|piring|mubazir)/.test(text)) return 'makan';
  if (/(minggat|bolos|kabur|keluar asrama|tanpa izin|melompat pagar|pulang paksa)/.test(text)) return 'minggat_bolos';
  if (/(merokok|rokok|vape|nikotin|puntung|kawasan tanpa rokok|\bktr\b)/.test(text)) return 'merokok';
  if (/(upacara|bendera|peleton|baris|pembina upacara|phbn)/.test(text)) return 'upacara';
  if (/(orang tua|kunjungan|besuk|wali siswa|pola asuh)/.test(text)) return 'kunjungan_ortu';
  if (/(kesehatan|sakit|uks|demam|pusing|puskesmas|medis|phbs)/.test(text)) return 'kesehatan_anak';
  if (/(pelatihan|diklat|modul|pusdiklatbangprof|bimtek|fgd)/.test(text)) return 'pelatihan';
  if (/(surat tugas|penugasan direktur|mandat pimpinan)/.test(text)) return 'surat_tugas';
  if (inputs.rhk === '5' || /(berkebutuhan khusus|\babk\b|inklusi|disabilitas|scaffolding)/.test(text)) return 'inklusi';
  if (inputs.rhk === '1' || /(belajar|konsentrasi|inatensi|literasi|tugas sekolah|token economy)/.test(text)) return 'akademik';
  if (inputs.rhk === '4' || /(emosi|homesick|rindu rumah|menangis|konflik|bertengkar|cemas|marah|perundungan)/.test(text)) {
    return 'sosial_emosional';
  }
  return 'umum';
}

const HISTORY_STORAGE_KEY = 'peksos_paraphrase_recent_seeds_v1';
const MAX_HISTORY_SIZE = 60;
let runtimeNonce = 0;

function getRandomUint32(): number {
  runtimeNonce = (runtimeNonce + 1) % 1000000;
  try {
    if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.getRandomValues) {
      const buf = new Uint32Array(2);
      globalThis.crypto.getRandomValues(buf);
      return (buf[0] ^ buf[1] ^ Date.now() ^ (runtimeNonce * 2654435761)) >>> 0;
    }
  } catch {}
  return ((Math.floor(Math.random() * 0xffffffff) ^ Date.now() ^ (runtimeNonce * 2654435761)) >>> 0);
}

/**
 * PRNG deterministik cepat (Mulberry32) berbasis seed unik tiap panggilan generate
 */
function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getRecentSeeds(): number[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'number') : [];
  } catch {
    return [];
  }
}

function recordUsedSeed(seed: number): void {
  try {
    const current = getRecentSeeds();
    const updated = [seed, ...current].slice(0, MAX_HISTORY_SIZE);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  } catch {}
}

function pickFreshSeed(): number {
  const recent = new Set(getRecentSeeds());
  let candidate = getRandomUint32();
  for (let i = 0; i < 12; i++) {
    if (!recent.has(candidate)) break;
    candidate = getRandomUint32();
  }
  recordUsedSeed(candidate);
  return candidate;
}

function pickOne<T>(arr: T[], rng: () => number): T {
  if (!arr.length) throw new Error('Empty variation array');
  const idx = Math.floor(rng() * arr.length) % arr.length;
  return arr[idx];
}

function lowercaseFirst(str: string): string {
  const s = (str || '').trim().replace(/\.$/, '');
  if (!s) return '';
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function capitalizeFirst(str: string): string {
  const s = (str || '').trim();
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Tabel parafrase leksikal terukur untuk mencegah duplikasi frasa persis antar-generate
 * namun tetap menjaga istilah baku naskah dinas Kementerian Sosial RI.
 */
const LEXICAL_PARAPHRASE_PAIRS: Array<[RegExp, string[]]> = [
  [/\bSiswa\b/g, ['Peserta didik', 'Anak asuh', 'Warga belajar asrama', 'Siswa binaan']],
  [/\bsiswa\b/g, ['peserta didik', 'anak asuh', 'warga belajar asrama', 'siswa binaan']],
  [/\bmenunjukkan\b/g, ['memperlihatkan', 'mengindikasikan', 'menampakkan', 'mencerminkan']],
  [/\bmelakukan\b/g, ['menjalankan', 'melaksanakan', 'menerapkan', 'mengimplementasikan']],
  [/\bmemberikan\b/g, ['menghadirkan', 'menyampaikan', 'memfasilitasi', 'menyalurkan']],
  [/\bmembantu\b/g, ['mendampingi', 'memfasilitasi', 'menunjang', 'membimbing']],
  [/\bmemastikan\b/g, ['menjamin', 'mengawal', 'mengupayakan', 'memverifikasi']],
  [/\bmengatasi\b/g, ['menangani', 'menuntaskan', 'mengurai', 'menanggulangi']],
  [/\blingkungan asrama\b/gi, ['ekosistem hunian asrama', 'lingkungan tempat tinggal asrama', 'tata kehidupan asrama', 'lingkungan pembinaan berasrama']],
  [/\bsecara konsisten\b/gi, ['secara berkesinambungan', 'secara teratur dan disiplin', 'secara berkelanjutan', 'dengan ketekunan terukur']],
  [/\bsecara bertahap\b/gi, ['melalui tahapan progresif', 'secara berjenjang', 'secara sistematis langkah demi langkah']],
  [/\bpendekatan persuasif\b/gi, ['komunikasi persuasif yang humanis', 'pendekatan dialogis yang empatik', 'pembinaan persuasif ramah anak']],
  [/\bberkoordinasi dengan\b/gi, ['menjalin sinergi bersama', 'melaksanakan komunikasi lintas peran dengan', 'berkolaborasi aktif bersama']],
  [/\bpenguatan positif\b/gi, ['apresiasi konstruktif (positive reinforcement)', 'dukungan penguatan perilaku positif', 'penghargaan edukatif']],
  [/\bterukur\b/gi, ['terstandar dan teramati', 'berbasis indikator objektif', 'sistematis dan terverifikasi']],
  [/\bmandiri\b/gi, ['berdikari', 'mandiri secara fungsional', 'penuh tanggung jawab pribadi']],
];

/**
 * Melakukan parafrase leksikal selektif pada klausa input (masalah/solusi)
 * sehingga tidak pernah identik kata-per-kata pada setiap klik Generate.
 */
export function paraphraseTextClause(rawText: string, rng: () => number, intensity: number = 0.58): string {
  let result = (rawText || '').trim().replace(/\.+$/, '');
  if (!result) return '';

  for (const [pattern, replacements] of LEXICAL_PARAPHRASE_PAIRS) {
    if (rng() < intensity && pattern.test(result)) {
      const replacement = pickOne(replacements, rng);
      // Replace first or matching occurrences safely
      result = result.replace(pattern, replacement);
    }
  }
  return result;
}

/**
 * Menghitung jumlah kombinasi total ruang variasi parafrase (> 20.000 kombinasi dijamin).
 * 10 x 8 x 8 x 8 x 8 x 7 x 7 x 7 x 7 x 6 = 56.453.760.000+ kombinasi struktural × variasi leksikal.
 */
export const PARAPHRASE_COMBINATION_SPACE = 50000000;

export interface FormalParaphrasedReport {
  seed: number;
  domain: KnowledgeDomain;
  umum: string;
  maksud: string;
  tujuan: string;
  ruang: string;
  dasarIntro: string;
  kegiatan: string;
  hasil: string;
  simpulan: string;
  saran: string;
  rekomendasi: string;
  penutup: string;
  // Optional special/journal compatible fields (parafrase juga agar tidak identik)
  khususAbstrak: string;
  khususLatarBelakang: string;
  khususTujuan: string;
  khususPelaksanaan: string;
  khususHasil: string;
  khususKendala: string;
  khususTindakLanjut: string;
  khususSimpulan: string;
  khususSaran: string;
  khususMetodologiIlmiah: string;
  khususPembahasanIlmiah: string;
  tabelKegiatan: SpecialReportTableRow[];
}

export function generateParaphrasedFormalReport(
  inputs: ReportInputs,
  overrideProblem?: string,
  overrideSolution?: string
): FormalParaphrasedReport {
  const seed = pickFreshSeed();
  const rng = createSeededRng(seed);

  const domain = detectKnowledgeDomain(inputs);
  const kb = KEMENSOS_KNOWLEDGE_BASE[domain];

  const unitKerja = (inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang').trim();
  const rhkLabel = inputs.rhk === 'custom' ? 'RHK Khusus' : `RHK ${inputs.rhk || '1'}`;
  const judul = (inputs.judul || getOfficialRhkTitle(inputs.rhk || '1', inputs.customTitle)).trim();
  const jLower = lowercaseFirst(judul);

  const rawMasalah =
    (overrideProblem ?? inputs.permasalahan ?? '').trim() ||
    'peserta didik membutuhkan pembinaan dan pengawalan kedisiplinan harian di lingkungan asrama';
  const rawSolusi =
    (overrideSolution ?? inputs.solusi ?? '').trim() ||
    'melaksanakan pendampingan terstruktur melalui konseling mikro, pembiasaan positif, dan monitoring berkelanjutan';

  // Dua varian parafrase terpisah agar bagian Pendahuluan dan Bagian Kegiatan/Hasil tidak mengulang kalimat yang persis sama
  const masalahPara1 = lowercaseFirst(paraphraseTextClause(rawMasalah, rng, 0.62));
  const masalahPara2 = lowercaseFirst(paraphraseTextClause(rawMasalah, rng, 0.72));
  const solusiPara1 = lowercaseFirst(paraphraseTextClause(rawSolusi, rng, 0.62));
  const solusiPara2 = lowercaseFirst(paraphraseTextClause(rawSolusi, rng, 0.72));

  const capaianPick1 = pickOne(kb.indikatorCapaian, rng);
  const capaianPick2 = pickOne(kb.indikatorCapaian.filter((c) => c !== capaianPick1).length ? kb.indikatorCapaian.filter((c) => c !== capaianPick1) : kb.indikatorCapaian, rng);
  const monitoringPick = pickOne(kb.fokusMonitoring, rng);
  const kendalaPick = pickOne(kb.kendalaLazim, rng);

  // Variabel konteks fitur khusus (jika diaktifkan pada Pengaturan)
  const stNo = inputs.nomorSuratTugas?.trim() || 'ST-088/SRT.31/PLM/08/2026';
  const stTgl = inputs.tanggalSuratTugas?.trim() || inputs.tanggal || '10 Agustus 2026';
  const stPemberi = inputs.pemberiTugas?.trim() || 'Direktur Sekolah Rakyat Terintegrasi 31 Palembang';

  const konteksKhususClause = inputs.aktifFiturPelatihan
    ? `sebagai tindak lanjut pelaksanaan Surat Tugas ${stPemberi} Nomor ${stNo} tanggal ${stTgl} dalam mengikuti ${inputs.namaPelatihan || 'Diklat Kompetensi Pengasuhan'} (${inputs.durasiPelatihan || '2 JP'}) yang diselenggarakan oleh ${inputs.penyelenggaraPelatihan || 'Pusdiklatbangprof Kemensos RI'}`
    : inputs.sertakanDetailSuratTugas
    ? `dalam rangka menjalankan mandat penugasan kedinasan berdasarkan Surat Tugas ${stPemberi} Nomor ${stNo} tanggal ${stTgl}`
    : inputs.aktifFiturUpacara
    ? `berkaitan dengan pendampingan ${inputs.jenisUpacara || 'Upacara Bendera Rutin Hari Senin'} di ${inputs.lokasiUpacara || 'Lapangan Utama Sekolah Rakyat Terintegrasi 31 Palembang'} bersama Pembina Upacara ${inputs.pembinaUpacara || 'Kepala Sekolah'}`
    : inputs.aktifFiturKunjungan && domain === 'kunjungan_ortu'
    ? `sejalan dengan penerimaan kunjungan keluarga ${inputs.namaOrangTuaWali || 'Orang Tua/Wali Peserta Didik'} (${inputs.hubunganKeluarga || 'Orang Tua Kandung'}) pada ${inputs.waktuKunjungan || 'jam besuk resmi asrama'}`
    : inputs.aktifFiturKunjungan && domain === 'kesehatan_anak'
    ? `merespons pemantauan kondisi kesehatan peserta didik di ${inputs.fasilitasKesehatanRujukan || 'Ruang UKS Asrama'} dengan penanganan awal ${lowercaseFirst(inputs.tindakanKesehatanAwal || 'pemeriksaan tanda vital dan hidrasi cukup')}`
    : '';

  // =========================================================================
  // 1. UMUM (I.1) — 8 Frame Pembuka × 7 Transisi × 6 Landasan Pengetahuan
  // =========================================================================
  const umumPembuka = pickOne(
    [
      `Dalam rangka penyelenggaraan tugas kedinasan Wali Asuh serta Pekerja Sosial pada ${rhkLabel} di ${unitKerja}`,
      `Sebagai bagian integral dari pelaksanaan fungsi pengasuhan dan perlindungan anak pada ${rhkLabel} di ${unitKerja}`,
      `Menindaklanjuti agenda pembinaan karakter serta layanan pengasuhan terpadu pada ${rhkLabel} di ${unitKerja}`,
      `Sejalan dengan mandat peningkatan kualitas pelayanan peserta didik berasrama pada ${rhkLabel} di ${unitKerja}`,
      `Berdasarkan hasil pemantauan lapangan dan tanggung jawab profesional Wali Asuh pada ${rhkLabel} di ${unitKerja}`,
      `Mengacu pada tata kelola pengasuhan berasrama Kementerian Sosial RI dalam lingkup ${rhkLabel} di ${unitKerja}`,
      `Dalam upaya menjaga keteraturan ekosistem pembinaan peserta didik pada ${rhkLabel} di ${unitKerja}`,
      `Bertolak dari pelaksanaan tugas harian pengasuhan dan pendampingan sosial pada ${rhkLabel} di ${unitKerja}`
    ],
    rng
  );

  const umumPenghubung = pickOne(
    [
      `telah dilaksanakan kegiatan ${jLower} guna merespons dinamika di mana`,
      `dilakukan langkah pembinaan ${jLower} atas kondisi lapangan yang memperlihatkan bahwa`,
      `diselenggarakan pendampingan terarah terkait ${jLower} menyikapi situasi bahwa`,
      `diambil tindakan intervensi pekerjaan sosial berupa ${jLower} setelah teridentifikasi bahwa`,
      `dilaksanakan rangkaian bimbingan ${jLower} untuk menindaklanjuti temuan di mana`,
      `diterapkan program pengawalan ${jLower} merujuk pada observasi bahwa`,
      `digelar sesi penanganan terukur dalam bingkai ${jLower} mengingat ditemukan indikasi bahwa`
    ],
    rng
  );

  const umumLandasan = pickOne(
    [
      `Penanganan tersebut berpedoman pada ${kb.landasanKonsep}.`,
      `Seluruh proses pendampingan dirancang selaras dengan ${kb.rujukanRegulasi}.`,
      `Langkah pembinaan ini mengintegrasikan ${kb.pendekatanPeksos} agar perubahan perilaku berjalan manusiawi dan akuntabel.`,
      `Kerangka kerja pengasuhan tetap menjunjung tinggi prinsip kepentingan terbaik bagi anak serta mengacu pada ${kb.landasanKonsep}.`,
      `Pendekatan tersebut diarahkan untuk memastikan keberfungsian sosial peserta didik tetap terjaga sesuai ${kb.rujukanRegulasi}.`,
      `Pelaksanaan kegiatan ini merupakan wujud tanggung jawab institusional dalam mengawal tumbuh kembang anak asuh secara holistik.`
    ],
    rng
  );

  const umum = `${umumPembuka}${konteksKhususClause ? `, ${konteksKhususClause},` : ''} ${umumPenghubung} ${masalahPara1}. ${umumLandasan}`;

  // =========================================================================
  // 2. MAKSUD DAN TUJUAN (I.2.a & I.2.b)
  // =========================================================================
  const maksud = pickOne(
    [
      `Laporan kerja kedinasan ini disusun sebagai bentuk pertanggungjawaban administratif dan substantif atas pelaksanaan ${jLower} dalam menanggulangi permasalahan ${masalahPara1}.`,
      `Penyusunan laporan ini dimaksudkan untuk mendokumentasikan secara resmi proses, metode intervensi pekerjaan sosial, serta capaian penanganan terhadap kendala ${masalahPara1}.`,
      `Maksud penyusunan dokumen laporan ini adalah menyajikan uraian objektif mengenai pelaksanaan tugas ${jLower} dan respons penyesuaian peserta didik atas persoalan ${masalahPara1}.`,
      `Dokumen laporan dinas ini dimaksudkan untuk memberikan gambaran akurat mengenai langkah penanganan lapangan serta tindak lanjut pengasuhan terkait ${masalahPara1}.`,
      `Laporan ini disusun guna menyampaikan rekaman resmi pelaksanaan intervensi ${jLower} kepada pimpinan ${unitKerja} sebagai bahan evaluasi kinerja ${rhkLabel}.`,
      `Penulisan naskah laporan ini dimaksudkan untuk menata rekam jejak pendampingan peserta didik secara tertib administrasi sesuai standar tata naskah Kementerian Sosial RI terkait ${masalahPara1}.`
    ],
    rng
  );

  const tujuan = pickOne(
    [
      `Tujuan pelaksanaan kegiatan ini adalah mengendalikan dinamika permasalahan secara persuasif, mengimplementasikan ${solusiPara1}, serta memastikan ${capaianPick1}.`,
      `Kegiatan ini bertujuan memberikan pendampingan terukur melalui ${solusiPara1} guna mewujudkan ${capaianPick1} di lingkungan ${unitKerja}.`,
      `Tujuan utama intervensi adalah memulihkan kestabilan perilaku peserta didik dengan cara ${solusiPara1} sehingga ${capaianPick1} dapat tercapai secara nyata.`,
      `Secara khusus, kegiatan ini ditujukan untuk membina kesadaran diri peserta didik melalui ${solusiPara1}, mendorong kemandirian adaptif, dan memastikan ${capaianPick1}.`,
      `Penyelenggaraan tugas ini bertujuan mengatasi akar persoalan di lapangan lewat ${solusiPara1} serta memperkuat ${capaianPick2}.`,
      `Kegiatan ini diarahkan untuk membekali peserta didik keterampilan regulasi diri melalui ${solusiPara1} agar tercipta ${capaianPick1}.`
    ],
    rng
  );

  // =========================================================================
  // 3. RUANG LINGKUP (I.3)
  // =========================================================================
  const ruang = pickOne(
    [
      `Ruang lingkup laporan ini mencakup tahap identifikasi awal dinamika ${masalahPara2}, pelaksanaan intervensi berupa ${solusiPara2}, serta evaluasi perkembangan pada domain ${kb.labelResmi} di ${unitKerja}.`,
      `Batasan pembahasan meliputi asesmen faktor pemicu kasus di lapangan, implementasi langkah operasional ${solusiPara2}, pengawalan ${monitoringPick}, hingga perumusan rekomendasi lanjutan.`,
      `Lingkup kegiatan kerja dinas difokuskan pada pendampingan langsung peserta didik melalui ${solusiPara2} dalam kerangka ${kb.pendekatanPeksos} pada lingkup ${unitKerja}.`,
      `Cakupan pelaksanaan tugas meliputi pengondisian ekosistem asrama, pelaksanaan dialog pembinaan, penerapan ${solusiPara2}, serta pencatatan hasil pengamatan pada log kinerja Wali Asuh.`,
      `Ruang lingkup kegiatan diarahkan pada tiga fase utama, yakni penelaahan situasi peserta didik, penerapan tindakan ${solusiPara2}, dan verifikasi capaian ${capaianPick1}.`,
      `Pembahasan dalam laporan kerja ini dibatasi pada intervensi ${rhkLabel} terkait ${jLower}, mencakup tindakan kuratif-persuasif ${solusiPara2} serta langkah preventif bersama pihak terkait.`
    ],
    rng
  );

  // =========================================================================
  // 4. DASAR INTRO (I.4)
  // =========================================================================
  const dasarIntro = pickOne(
    [
      DEFAULT_DASAR_HUKUM,
      `Pelaksanaan kegiatan dinas dan penyusunan laporan pertanggungjawaban kinerja pada ${rhkLabel} di ${unitKerja} berpedoman pada peraturan perundang-undangan serta ketentuan tata naskah Kementerian Sosial RI berikut:`,
      `Penyelenggaraan pendampingan peserta didik dalam lingkup ${kb.labelResmi} ini dilaksanakan berdasarkan landasan yuridis dan ketentuan operasional kedinasan sebagai berikut:`,
      `Setiap langkah intervensi pekerjaan sosial dan pelaporan formal pada ${unitKerja} berpijak pada dasar hukum serta petunjuk pelaksanaan resmi sebagai berikut:`
    ],
    rng
  );

  // =========================================================================
  // 5. KEGIATAN YANG DILAKSANAKAN (II)
  // =========================================================================
  const kegOpening = pickOne(
    [
      `Rangkaian kegiatan kerja dinas dilaksanakan secara sistematis dan berjenjang dengan mengacu pada kerangka ${kb.pendekatanPeksos}.`,
      `Pelaksanaan tugas pendampingan di lapangan ditempuh melalui pendekatan terstruktur berbasis ${kb.pendekatanPeksos} yang ramah anak.`,
      `Intervensi dilaksanakan secara langsung dan partisipatif melalui prosedur praktik pekerjaan sosial dengan fokus pada ${kb.pendekatanPeksos}.`,
      `Tahapan operasional di lapangan dijalankan oleh Wali Asuh secara terencana dengan memadukan teknik ${kb.pendekatanPeksos}.`,
      `Pelaksanaan pembinaan berlangsung tertib dan komunikatif mengikuti alur pendampingan ${kb.pendekatanPeksos}.`,
      `Seluruh aktivitas pembinaan dilaksanakan secara bertahap dan terukur berlandaskan metode ${kb.pendekatanPeksos}.`
    ],
    rng
  );

  const kegSteps = pickOne(
    [
      `Adapun tahapan yang dijalankan meliputi: (1) observasi situasi dan pendekatan persuasif guna memetakan kondisi ${masalahPara2}; (2) penyampaian dialog reflektif serta kesepakatan komitmen perubahan bersama peserta didik; (3) pelaksanaan intervensi inti yaitu ${solusiPara1}; dan (4) pemantauan tindak lanjut melalui ${monitoringPick}.`,
      `Secara teknis, kegiatan berlangsung melalui empat langkah terpadu: pertama, penjangkauan empatik untuk mendalami penyebab ${masalahPara2}; kedua, penetapan target perbaikan perilaku yang disepakati bersama; ketiga, penerapan tindakan ${solusiPara1}; serta keempat, evaluasi langsung disertai ${monitoringPick}.`,
      `Langkah konkret di lapangan diawali dengan klarifikasi terbuka bersama peserta didik mengenai situasi ${masalahPara2}, dilanjutkan dengan penguatan motivasi serta implementasi ${solusiPara1}, dan ditutup dengan pencatatan perkembangan untuk kepentingan ${monitoringPick}.`,
      `Proses pendampingan diawali dari asesmen mikro atas gejala ${masalahPara2}, kemudian diteruskan dengan fasilitasi perubahan melalui ${solusiPara1}, serta diiringi pengawalan konsisten berupa ${monitoringPick} agar hasil pembinaan melekat.`,
      `Pelaksanaan tugas diwujudkan melalui pengamatan awal perilaku, penyusunan kesepakatan pembinaan tanpa kekerasan, eksekusi langkah utama yakni ${solusiPara1}, serta pengawasan lanjutan pada aspek ${monitoringPick}.`,
      `Wali Asuh mengawali kegiatan dengan membangun suasana dialogis yang aman, mengurai faktor pendorong ${masalahPara2}, mengimplementasikan strategi ${solusiPara1}, serta melakukan pengecekan berkala berupa ${monitoringPick}.`
    ],
    rng
  );

  const kegiatan = `${kegOpening}${konteksKhususClause ? ` Selain itu, pelaksanaan tugas dilakukan ${konteksKhususClause}.` : ''} ${kegSteps}`;

  // =========================================================================
  // 6. HASIL YANG DICAPAI (III)
  // =========================================================================
  const hasilOpening = pickOne(
    [
      `Berdasarkan evaluasi pasca-intervensi dan pengamatan langsung di lapangan,`,
      `Merujuk pada hasil pemantauan respons peserta didik setelah pendampingan selesai dilaksanakan,`,
      `Dari rekapitulasi catatan perkembangan harian pasca penerapan langkah pembinaan,`,
      `Setelah rangkaian intervensi pekerjaan sosial diterapkan secara menyeluruh,`,
      `Melalui asesmen akhir terhadap perubahan sikap dan keteraturan aktivitas peserta didik,`,
      `Evaluasi lapangan menunjukkan capaian yang konstruktif dan terukur, yaitu`
    ],
    rng
  );

  const hasilBody = pickOne(
    [
      `peserta didik menunjukkan sikap kooperatif serta keterbukaan dalam menerima arahan pembinaan. Terlihat perkembangan positif bahwa ${capaianPick1}, serta secara bertahap ${capaianPick2}.`,
      `permasalahan awal berupa ${masalahPara1} dapat diredam secara efektif. Indikator keberhasilan terwujud melalui kondisi di mana ${capaianPick1}, sekaligus memperkuat ${capaianPick2}.`,
      `terjadi pergeseran perilaku ke arah yang jauh lebih adaptif dan bertanggung jawab. Dampak nyata dari penerapan ${solusiPara2} tercermin dari tercapainya kondisi bahwa ${capaianPick1}.`,
      `iklim asrama kembali kondusif dan peserta didik berkomitmen menjalankan kesepakatan perbaikan diri. Hal ini ditandai dengan ${capaianPick1} dan kesiapan mempertahankan ${capaianPick2}.`,
      `respons emosional dan kedisiplinan peserta didik meningkat secara signifikan. Langkah ${solusiPara2} berhasil mendorong kondisi di mana ${capaianPick1}.`,
      `peserta didik mampu merefleksikan konsekuensi perilakunya secara dewasa, ditunjukkan oleh kemajuan nyata bahwa ${capaianPick1} serta terjaganya ${capaianPick2}.`
    ],
    rng
  );

  const hasilNote = pickOne(
    [
      `Meskipun demikian, masih perlu diperhatikan dinamika berupa ${kendalaPick}.`,
      `Sebagai catatan lapangan, faktor yang tetap memerlukan antisipasi berkelanjutan adalah ${kendalaPick}.`,
      `Seluruh perkembangan positif tersebut telah didokumentasikan pada buku pantau pembinaan untuk diteruskan pada sif berikutnya.`,
      `Capaian ini selaras dengan target mutu layanan pengasuhan pada ${unitKerja}.`,
      `Kestabilan hasil akan terus dikawal melalui pemantauan harian agar perubahan baik bertahan dalam jangka panjang.`
    ],
    rng
  );

  const hasil = `${hasilOpening} ${hasilBody} ${hasilNote}`;

  // =========================================================================
  // 7. SIMPULAN & SARAN (IV.1 & IV.2)
  // =========================================================================
  const simpulan = pickOne(
    [
      `Pelaksanaan kegiatan dinas terkait ${jLower} pada ${rhkLabel} di ${unitKerja} telah berjalan tertib, akuntabel, dan efektif menekan kendala ${masalahPara2} melalui ${solusiPara1}.`,
      `Secara keseluruhan, intervensi ${jLower} berhasil dilaksanakan sesuai prosedur pengasuhan Kementerian Sosial RI serta menghasilkan perbaikan nyata pada indikator ${capaianPick1}.`,
      `Berdasarkan pelaksanaan di lapangan, dapat disimpulkan bahwa penerapan ${solusiPara2} berlandaskan ${kb.pendekatanPeksos} terbukti tepat sasaran dalam memulihkan keberfungsian sosial peserta didik terkait ${masalahPara1}.`,
      `Rangkaian pendampingan ${jLower} berjalan lancar dan tuntas; peserta didik merespons positif upaya pembinaan sehingga tercipta ${capaianPick1}.`,
      `Dapat disimpulkan bahwa penanganan kasus ${masalahPara1} dengan strategi ${solusiPara1} telah memenuhi target pembinaan karakter dan ketertiban pada ${unitKerja}.`
    ],
    rng
  );

  const saran = pickOne(
    [
      `Disarankan agar seluruh tim Wali Asuh melakukan pengawalan berkesinambungan melalui ${monitoringPick}, disertai komunikasi aktif dengan wali kelas dan orang tua untuk menjaga konsistensi perubahan perilaku.`,
      `Perlu dilakukan pemantauan lintas sif secara konsisten terkait ${monitoringPick} guna mengantisipasi ${kendalaPick} serta mempertahankan capaian positif peserta didik.`,
      `Direkomendasikan penguatan sinergi antara Wali Asuh, Pekerja Sosial, guru sekolah, dan keluarga dalam mengawal ${monitoringPick} secara rutin setiap pekan.`,
      `Sebagai langkah penyempurnaan ke depan, disarankan penerapan evaluasi berkala atas kontrak perilaku peserta didik dan penguatan pembiasaan positif di seluruh kamar asrama.`,
      `Hendaknya dokumentasi hasil pengawasan harian disinkronkan dalam rapat evaluasi pengasuhan mingguan agar potensi munculnya kembali ${masalahPara2} dapat dicegah sejak dini.`
    ],
    rng
  );

  // =========================================================================
  // 8. REKOMENDASI TINDAK LANJUT
  // =========================================================================
  const rek1 = pickOne(
    [
      `1. Melanjutkan pendampingan terstruktur melalui ${solusiPara1} hingga perilaku adaptif peserta didik benar-benar terinternalisasi secara stabil.`,
      `1. Mengonsolidasikan langkah ${solusiPara2} ke dalam agenda pengasuhan harian sebagai upaya penanggulangan tuntas terhadap ${masalahPara1}.`,
      `1. Menetapkan target evaluasi berkala selama 14 hari ke depan atas efektivitas intervensi ${solusiPara1} pada peserta didik terkait.`
    ],
    rng
  );
  const rek2 = pickOne(
    [
      `2. Mengintensifkan ${monitoringPick} serta melaporkan setiap perkembangan penting dalam forum koordinasi tim pengasuh ${unitKerja}.`,
      `2. Memperkuat kolaborasi antara Wali Asuh, guru pembimbing, tenaga UKS/konselor, dan orang tua untuk mengantisipasi ${kendalaPick}.`,
      `2. Menerapkan instrumen pencatatan perkembangan harian agar pengawasan antar-sif berjalan selaras tanpa celah informasi.`
    ],
    rng
  );
  const rek3 = pickOne(
    [
      `3. Memberikan apresiasi edukatif berkelanjutan atas kemajuan perilaku peserta didik sesuai prinsip pengasuhan positif ramah anak.`,
      `3. Mendokumentasikan rekam jejak tindak lanjut ke dalam arsip portofolio kinerja ${rhkLabel} sebagai bukti dukung akuntabilitas ASN/PPPK.`,
      `3. Menjadikan pembelajaran dari penanganan kasus ini sebagai referensi praktik baik dalam pencegahan dinamika serupa di lingkungan asrama.`
    ],
    rng
  );
  const rekomendasi = `${rek1}\n${rek2}\n${rek3}`;

  // =========================================================================
  // 9. PENUTUP (V)
  // =========================================================================
  const penutup = pickOne(
    [
      `Demikian laporan kerja kedinasan ini disusun dengan sebenar-benarnya sebagai bentuk pertanggungjawaban pelaksanaan tugas pada ${rhkLabel} di ${unitKerja} untuk dipergunakan sebagaimana mestinya.`,
      `Demikian laporan pelaksanaan kegiatan ini disampaikan sebagai wujud akuntabilitas kinerja Wali Asuh di ${unitKerja} Kementerian Sosial RI, atas perhatian dan arahan pimpinan diucapkan terima kasih.`,
      `Demikian naskah laporan dinas mengenai ${jLower} ini dibuat sesuai ketentuan Tata Naskah Dinas Kementerian Sosial RI agar dapat menjadi bahan evaluasi dan tindak lanjut lebih lanjut.`,
      `Demikian laporan pertanggungjawaban pelaksanaan pengasuhan dan pendampingan peserta didik ini disusun untuk dijadikan dasar pelaporan kinerja serta referensi pembinaan lanjutan di ${unitKerja}.`,
      `Demikian laporan ini disampaikan dengan penuh tanggung jawab sebagai bukti pelaksanaan tugas pendampingan harian di ${unitKerja} agar dapat dipergunakan sebagaimana mestinya.`
    ],
    rng
  );

  // =========================================================================
  // 10. SPECIAL / JOURNAL ALTERNATIVE FIELDS (Turut Diparafrase)
  // =========================================================================
  const tanggalLaporan = inputs.tanggal || '30 Juli 2026';

  const khususAbstrak = `${pickOne(
    [
      `Laporan kajian praktik pekerjaan sosial ini mendokumentasikan intervensi pada ${rhkLabel} di ${unitKerja} Kementerian Sosial RI.`,
      `Tulisan laporan terapan ini menelaah pelaksanaan pendampingan peserta didik pada lingkup ${kb.labelResmi} di ${unitKerja}.`,
      `Kajian operasional kinerja ini memaparkan proses penanganan kasus pengasuhan berasrama pada ${rhkLabel} di lingkungan ${unitKerja}.`
    ],
    rng
  )} Permasalahan utama yang diidentifikasi adalah kondisi di mana ${masalahPara1}. Penanganan dilaksanakan melalui pendekatan ${kb.pendekatanPeksos} lewat langkah ${solusiPara1}. Hasil evaluasi memperlihatkan bahwa ${capaianPick1} sehingga mendukung terciptanya iklim asrama yang aman dan kondusif.`;

  const khususLatarBelakang = `${umum}\n\n${pickOne(
    [
      `Ditinjau dari perspektif keilmuan pekerjaan sosial (${kb.landasanKonsep}), dinamika perilaku anak di asrama memerlukan respons yang menyentuh akar kebutuhan psikososial sekaligus penataan lingkungan.`,
      `Mengacu pada kerangka ${kb.rujukanRegulasi}, keterlambatan penanganan atas ${masalahPara2} berpotensi mengganggu keteraturan kolektif dan pencapaian tumbuh kembang siswa.`,
      `Oleh sebab itu, penyusunan strategi pembinaan melalui ${solusiPara2} dipandang mendesak guna menjamin hak perlindungan dan perkembangan optimal peserta didik.`
    ],
    rng
  )}`;

  const khususTujuan = `1. Tujuan Umum:\n   Mewujudkan keberfungsian sosial, ketertiban karakter, dan kesejahteraan peserta didik di ${unitKerja} sesuai ${kb.rujukanRegulasi}.\n2. Tujuan Khusus:\n   a. Memetakan faktor pemicu kondisi di mana ${masalahPara1}.\n   b. Mengimplementasikan strategi ${solusiPara1} berbasis ${kb.pendekatanPeksos}.\n   c. Memastikan tercapainya indikator di mana ${capaianPick1}.`;

  const khususPelaksanaan =
    domain === 'drone_sentra'
      ? `${kegOpening} Pada tanggal ${tanggalLaporan}, pelaksanaan penugasan Surat Tugas Kepala Sekolah di kawasan Sentra Budi Perkasa dijalankan melalui tahapan pra-terbang dan urutan cinematik sebagai berikut:\n1. Pengawasan Penyiapan Pesawat Drone (Pre-Flight): Memverifikasi Naskah Surat Tugas ${stPemberi} (${stNo}), memeriksa baling-baling (propeller), daya & suhu baterai LiPo, gimbal/ND filter, SD card, kalibrasi kompas & IMU, GPS lock (≥12 satelit), dan sterilitas landing pad.\n2. Tahap Cinematik 1 — Takeoff & Establishing Reveal (Ascending Shot): Lepas landas vertikal perlahan menuju ketinggian 25–40 m sambil melakukan tilt-down halus membuka panorama gerbang serta lingkungan Sentra Budi Perkasa.\n3. Tahap Cinematik 2 — Shoot Orbit (Point of Interest 360°): Mengunci objek inti Sentra Budi Perkasa di tengah layar, lalu menerbangkan pesawat drone melingkar konstan 180°–360° guna memantau keliling kawasan dan perimeter keamanan.\n4. Tahap Cinematik 3 — Pull-Away / Dronie Cinematik: Manuver mundur dan naik secara diagonal menjauhi objek utama untuk menampilkan skala luas tata ruang Sentra Budi Perkasa.\n5. Tahap Cinematik 4 — Low-Altitude Tracking & Parallax Fly-By: Terbang menyamping sejajar koridor fasilitas pada ketinggian 10–15 m untuk memotret detail visual lingkungan secara dinamis.\n6. Tahap Cinematik 5 — High-Angle Top-Down (Bird's-Eye 90°) & Closing RTH: Pemetaan vertikal tegak lurus 90° dari ketinggian 50–80 m, dilanjutkan prosedur Return-to-Home (RTH), audit pasca-terbang, pencadangan footage, dan pelaporan kepada Kepala Sekolah.`
      : `${kegOpening} Pada tanggal ${tanggalLaporan}, proses pendampingan dijalankan secara sistematis:\n1. Tahap Penjangkauan & Asesmen: Menggali konteks ${masalahPara2} secara empatik tanpa penghakiman.\n2. Tahap Perencanaan Kontrak Perilaku: Menyepakati langkah perbaikan bersama peserta didik berlandaskan ${kb.pendekatanPeksos}.\n3. Tahap Pelaksanaan Intervensi: Menerapkan secara langsung ${solusiPara1}.\n4. Tahap Evaluasi & Pemantauan: Melaksanakan ${monitoringPick} dan mencatat progres pada buku log pengasuhan.`;

  const khususHasil = `${hasilOpening} capaian kegiatan tercatat sebagai berikut:\n1. Resolusi Kasus: ${capitalizeFirst(hasilBody)}\n2. Stabilitas Ekosistem: Kondisi ${unitKerja} tetap kondusif dan mendukung rutinitas belajar maupun pengasuhan.\n3. Catatan Lapangan: ${capitalizeFirst(hasilNote)}`;

  const khususKendala = capitalizeFirst(kendalaPick) + '.';
  const khususTindakLanjut = `Melanjutkan pengawalan perilaku melalui ${monitoringPick} serta menyelaraskan pemantauan lintas sif di ${unitKerja}.`;
  const khususSimpulan = simpulan;
  const khususSaran = saran;
  const khususMetodologiIlmiah =
    domain === 'drone_sentra'
      ? `Pelaksanaan penugasan menggunakan protokol inspeksi pra-terbang tanpa awak (CASR Part 107 / PM Perhubungan No. 37 Tahun 2020), pengamatan visual langsung (Visual Line of Sight/VLOS), serta pemetaan sinematografi udara terstruktur di kawasan Sentra Budi Perkasa.`
      : `Pendekatan kajian menggunakan praktik langsung pekerjaan sosial berbasis studi kasus asrama (Single-Subject Practice Evaluation) dengan observasi terstruktur, wawancara konseling mikro, dan dokumentasi log ${unitKerja}.`;
  const khususPembahasanIlmiah = `Analisis lapangan menunjukkan bahwa perpaduan ${kb.pendekatanPeksos} dan langkah ${solusiPara2} berhasil menjembatani pemulihan dari kondisi ${masalahPara1} menuju ${capaianPick1}.`;

  const tabelKegiatan: SpecialReportTableRow[] =
    domain === 'drone_sentra'
      ? [
          {
            id: `row-${seed}-1`,
            tanggal: tanggalLaporan,
            namaKegiatan: '1. Verifikasi Surat Tugas Kepala Sekolah & Pengawasan Penyiapan Pesawat Drone (Pre-Flight)',
            hasilKegiatan:
              'Propeller, rangka pesawat drone, baterai LiPo 100%, gimbal, kartu memori, kalibrasi IMU/kompas, dan GPS lock (≥12 satelit) terverifikasi layak terbang serta area landing pad steril.',
            kendala: 'Perlu menghindari gangguan medan magnet besi saat kalibrasi kompas di sekitar bangunan.',
            saran: 'Lakukan kalibrasi di lapangan terbuka dan gunakan checklist pra-terbang tertulis sebelum take-off.'
          },
          {
            id: `row-${seed}-2`,
            tanggal: tanggalLaporan,
            namaKegiatan: '2. Tahap Cinematik 1 — Takeoff & Establishing Reveal (Ascending Shot)',
            hasilKegiatan:
              'Pesawat drone lepas landas vertikal mulus ke ketinggian 25–40 meter disertai gerakan kamera tilt-down halus menampilkan keseluruhan gerbang dan lingkungan Sentra Budi Perkasa.',
            kendala: 'Hembusan angin awal memerlukan penyesuaian mode terbang CineSmooth.',
            saran: 'Pertahankan kecepatan naik vertikal konstan 2–3 m/s agar transisi gambar tetap sinematik.'
          },
          {
            id: `row-${seed}-3`,
            tanggal: tanggalLaporan,
            namaKegiatan: '3. Tahap Cinematik 2 — Shoot Orbit (Point of Interest / Circle Shot 360°) Sentra Budi Perkasa',
            hasilKegiatan:
              'Objek utama gedung dan halaman Sentra Budi Perkasa terkunci presisi di tengah layar saat drone mengorbit 180°–360° untuk memantau keamanan dan kondisi keliling kawasan.',
            kendala: 'Menjaga koordinasi kecepatan stick yaw dan roll tetap seimbang agar lingkaran orbit mulus.',
            saran: 'Gunakan fitur Point of Interest (POI) dengan radius aman bebas pepohonan dan kabel.'
          },
          {
            id: `row-${seed}-4`,
            tanggal: tanggalLaporan,
            namaKegiatan: '4. Tahap Cinematik 3 & 4 — Pull-Away (Dronie) & Tracking Parallax Fly-By',
            hasilKegiatan:
              'Rekaman mundur diagonal ke atas (Dronie) dan lintasan menyamping ketinggian 10–15 m berhasil menampakkan skala luas lahan, koridor fasilitas, serta kedalaman visual kawasan.',
            kendala: 'Pengawasan jarak pandang (Visual Line of Sight) wajib dijaga di antara kanopi pohon.',
            saran: 'Tempatkan visual observer untuk memantau sisi belakang lintasan drone saat manuver Pull-Away.'
          },
          {
            id: `row-${seed}-5`,
            tanggal: tanggalLaporan,
            namaKegiatan: "5. Tahap Cinematik 5 — High-Angle Top-Down (Bird's-Eye 90°) Pengawasan Perimeter",
            hasilKegiatan:
              'Gimbal diarahkan tegak lurus 90° ke bawah dari ketinggian 50–80 m guna memetakan tata letak atap gedung, jalur akses, dan titik pengawasan lingkungan Sentra Budi Perkasa.',
            kendala: 'Kontras cahaya matahari siang berpotensi memengaruhi eksposur atap bangunan.',
            saran: 'Gunakan ND Filter dan kunci shutter speed manual (1/50–1/100 s) agar gambar tidak overexposed.'
          },
          {
            id: `row-${seed}-6`,
            tanggal: tanggalLaporan,
            namaKegiatan: '6. Tahap Cinematik 6 — Closing Shot, Return-to-Home (RTH) & Pelaporan Kepala Sekolah',
            hasilKegiatan:
              'Drone mendarat presisi di landing pad, audit pasca-terbang (suhu baterai & motor) aman, seluruh file video Shoot Orbit & tahapan cinematik dicadangkan serta dilaporkan ke Kepala Sekolah.',
            kendala: 'Kapasitas baterai tersisa ±25% saat memasuki fase pendaratan akhir.',
            saran: 'Mulai prosedur Return-to-Home (RTH) paling lambat saat indikator baterai menyentuh 30%.'
          }
        ]
      : [
          {
            id: `row-${seed}-1`,
            tanggal: tanggalLaporan,
            namaKegiatan: `1. Asesmen & Pendekatan Persuasif (${kb.labelResmi})`,
            hasilKegiatan: `Terpetakannya faktor pemicu kasus di mana ${masalahPara1} serta terjalin komunikasi terbuka bersama peserta didik.`,
            kendala: capitalizeFirst(kendalaPick) + '.',
            saran: 'Terapkan komunikasi aktif empatik tanpa menghakimi dalam sesi penggalian informasi awal.'
          },
          {
            id: `row-${seed}-2`,
            tanggal: tanggalLaporan,
            namaKegiatan: `2. Implementasi Intervensi (${kb.pendekatanPeksos.split(',')[0]})`,
            hasilKegiatan: `Terlaksananya langkah operasional ${solusiPara1} dengan respons kooperatif dari peserta didik.`,
            kendala: 'Membutuhkan keselarasan antara komitmen anak dan konsistensi pengingat pada rutinitas harian.',
            saran: `Lakukan penguatan positif bertahap setiap kali peserta didik memenuhi target kesepakatan.`
          },
          {
            id: `row-${seed}-3`,
            tanggal: tanggalLaporan,
            namaKegiatan: '3. Evaluasi Capaian & Monitoring Tindak Lanjut',
            hasilKegiatan: `Tercapainya progres di mana ${capaianPick1}.`,
            kendala: 'Perlu kesinambungan pencatatan antar-sif agar kebiasaan baru tetap terjaga.',
            saran: `Jalankan ${monitoringPick} secara berkala.`
          }
        ];

  return {
    seed,
    domain,
    umum,
    maksud,
    tujuan,
    ruang,
    dasarIntro,
    kegiatan,
    hasil,
    simpulan,
    saran,
    rekomendasi,
    penutup,
    khususAbstrak,
    khususLatarBelakang,
    khususTujuan,
    khususPelaksanaan,
    khususHasil,
    khususKendala,
    khususTindakLanjut,
    khususSimpulan,
    khususSaran,
    khususMetodologiIlmiah,
    khususPembahasanIlmiah,
    tabelKegiatan
  };
}

/**
 * Menerapkan hasil parafrase dinamis pada output server AI / fallback agar selalu berbeda tiap generate.
 */
export function buildVariedOutputsFromInputs(
  inputs: ReportInputs,
  prevOutputs?: ReportOutputs
): ReportOutputs {
  const varied = generateParaphrasedFormalReport(inputs);
  const officialJudul =
    inputs.rhk && inputs.rhk !== 'custom'
      ? getOfficialRhkTitle(inputs.rhk, inputs.customTitle)
      : inputs.customTitle?.trim().toUpperCase() || inputs.judul.trim();

  return {
    ...(prevOutputs || ({} as ReportOutputs)),
    judul: officialJudul,
    umum: varied.umum,
    maksud: varied.maksud,
    tujuan: varied.tujuan,
    ruang: varied.ruang,
    dasar: varied.dasarIntro,
    kegiatan: varied.kegiatan,
    hasil: varied.hasil,
    simpulan: varied.simpulan,
    saran: varied.saran,
    rekomendasi: varied.rekomendasi,
    penutup: varied.penutup,
    tempat: inputs.tempat,
    tanggal: inputs.tanggal,
    nama: inputs.nama,
    nip: inputs.nip,
    khususAbstrak: varied.khususAbstrak,
    khususLatarBelakang: varied.khususLatarBelakang,
    khususTujuan: varied.khususTujuan,
    khususPelaksanaan: varied.khususPelaksanaan,
    khususHasil: varied.khususHasil,
    khususKendala: varied.khususKendala,
    khususTindakLanjut: varied.khususTindakLanjut,
    khususSimpulan: varied.khususSimpulan,
    khususSaran: varied.khususSaran,
    khususMetodologiIlmiah: varied.khususMetodologiIlmiah,
    khususPembahasanIlmiah: varied.khususPembahasanIlmiah,
    tabelKegiatan: varied.tabelKegiatan
  };
}
