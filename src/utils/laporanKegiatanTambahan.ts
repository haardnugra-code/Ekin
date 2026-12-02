import { LaporanKegiatanTambahanRow, ReportInputs } from '../types';
import { DAILY_PRESETS, RHK_DATA } from '../data/presets';

export interface RhkAdditionalActivityPreset {
  id: string;
  namaKegiatan: string;
  keterangan: string;
}

/**
 * Menghasilkan "judul kecil permasalahan RHK yang dipilih" yang ringkas, rapi,
 * dan langsung mencerminkan skenario/preset/permasalahan spesifik di bawah Judul RHK utama.
 */
export function getSelectedProblemSubtitle(inputs: Partial<ReportInputs>): string {
  if (inputs.subJudulPermasalahan && inputs.subJudulPermasalahan.trim()) {
    return inputs.subJudulPermasalahan.trim();
  }

  // 1. Jika memilih Daily Preset / 125+ Template Asrama
  if (inputs.dailyPreset && DAILY_PRESETS[inputs.dailyPreset]) {
    const preset = DAILY_PRESETS[inputs.dailyPreset];
    const rawLabel = (preset.label || preset.judul || '').trim();
    const cleaned = rawLabel
      .replace(/^\[TEMPLATE RHK \d+\]\s*/i, '')
      .replace(/^[^\w\p{L}]+/u, '')
      .replace(/\s*\(→\s*RHK\s*\d+\)\s*$/i, '')
      .trim();
    if (cleaned) return cleaned;
  }

  // 2. Jika memilih Skenario Variabel RHK 1-6
  const rhkKey = inputs.rhk || '1';
  if (rhkKey !== 'custom' && inputs.skenario !== undefined && inputs.skenario !== '') {
    const idx = parseInt(String(inputs.skenario), 10);
    const sc = !isNaN(idx) ? RHK_DATA[rhkKey]?.scenarios?.[idx] : undefined;
    if (sc && sc.label) {
      return sc.label.replace(/^\d+[\.\)]\s*/, '').trim();
    }
  }

  // 3. Fallback: ringkas kalimat awal dari permasalahan aktif
  const rawProblem = (inputs.permasalahan || '').replace(/\s+/g, ' ').trim();
  if (!rawProblem) {
    return 'Pendampingan dan Pembinaan Harian Peserta Didik di Asrama';
  }
  const firstClause = rawProblem.split(/[.!?]/)[0]?.trim() || rawProblem;
  if (firstClause.length <= 105) {
    return firstClause;
  }
  return `${firstClause.slice(0, 102).trim()}...`;
}

/**
 * Pilihan Laporan Tambahan Kegiatan siap pakai per RHK (RHK 1 s.d. RHK 6 & Custom)
 * Aktif ketika switch "Tabel Laporan Kegiatan Tambahan (Foto Unlimited)" dihidupkan (ON).
 */
export const RHK_ADDITIONAL_ACTIVITY_PRESETS: Record<string, RhkAdditionalActivityPreset[]> = {
  '1': [
    {
      id: 'rhk1_belajar_malam',
      namaKegiatan: 'Pendampingan Jam Belajar Mandiri & Penyelesaian Tugas Sekolah Malam Hari',
      keterangan:
        'Wali Asuh mendampingi peserta didik di ruang belajar asrama, mengecek buku tugas/PR, membimbing manajemen waktu belajar, dan menciptakan suasana kondusif bebas gawai.'
    },
    {
      id: 'rhk1_apel_seragam',
      namaKegiatan: 'Inspeksi Kelengkapan Atribut Seragam & Persiapan Berangkat Sekolah Pagi',
      keterangan:
        'Pemeriksaan kerapian seragam (topi, dasi, ikat pinggang, kaos kaki, sepatu) dan pengantaran siswa menuju kelas agar hadir tepat waktu.'
    },
    {
      id: 'rhk1_upacara_barisan',
      namaKegiatan: 'Pendampingan Barisan Peleton & Pembinaan Sikap Disiplin Upacara Bendera',
      keterangan:
        'Pengawasan ketertiban barisan siswa selama upacara bendera berlangsung, penanaman nilai nasionalisme, serta kesiapsiagaan pertolongan pertama bila ada siswa lemas.'
    },
    {
      id: 'rhk1_konseling_mogok',
      namaKegiatan: 'Konseling Motivasional Pagi & Pengantaran Siswa Enggan Masuk Kelas',
      keterangan:
        'Pendekatan empatik individual di kamar asrama terhadap siswa yang mengalami school refusal/kelelahan belajar, dilanjutkan koordinasi dengan Guru BK dan Wali Kelas.'
    },
    {
      id: 'rhk1_evaluasi_nilai',
      namaKegiatan: 'Koordinasi Perkembangan Akademik & Evaluasi Fokus Belajar dengan Wali Kelas',
      keterangan:
        'Sinkronisasi catatan kesulitan belajar siswa di kelas dengan jadwal pendampingan belajar malam di asrama.'
    }
  ],
  '2': [
    {
      id: 'rhk2_bangun_pagi',
      namaKegiatan: 'Pembiasaan Bangun Pagi, Penataan Tempat Tidur & Kerapian Kamar Asrama',
      keterangan:
        'Pendampingan langsung siswa merapikan sprei, selimut, bantal, serta menata lemari pakaian sesuai jadwal bangun subuh dan standar ADL asrama.'
    },
    {
      id: 'rhk2_makan_gizi',
      namaKegiatan: 'Pendampingan Makan Bergizi Terjadwal & Pengawasan Kebiasaan Makan Siswa',
      keterangan:
        'Memastikan seluruh siswa hadir di ruang makan, mengonsumsi porsi gizi seimbang, menjaga etika makan bersama, serta mendata siswa yang mengalami gangguan nafsu makan.'
    },
    {
      id: 'rhk2_cuci_jemur',
      namaKegiatan: 'Pelatihan Kemandirian Mencuci, Menjemur & Pelabelan Pakaian Pribadi',
      keterangan:
        'Praktik langsung (forward chaining) mencuci baju, memeras, memberi label nama agar pakaian tidak tertukar/hilang, dan mengangkat jemuran tepat waktu.'
    },
    {
      id: 'rhk2_piket_phbs',
      namaKegiatan: 'Supervisi Piket Kebersihan Lingkungan Kamar, Kamar Mandi & Higiene Diri (PHBS)',
      keterangan:
        'Pengecekan kebersihan lantai kamar, ventilasi, tempat sampah, serta pembiasaan mandi teratur dan mencuci tangan pakai sabun.'
    },
    {
      id: 'rhk2_kesehatan_uks',
      namaKegiatan: 'Pemeriksaan Kesehatan Awal di UKS & Pemantauan Hidrasi/Istirahat Siswa',
      keterangan:
        'Observasi kondisi fisik peserta didik yang mengeluh sakit ringan, pengecekan suhu tubuh, pemberian asupan hangat, dan koordinasi rujukan klinik bila diperlukan.'
    }
  ],
  '3': [
    {
      id: 'rhk3_kunjungan_ortu',
      namaKegiatan: 'Penerimaan Kunjungan Orang Tua/Wali & Konsultasi Perkembangan Anak di Asrama',
      keterangan:
        'Memfasilitasi pertemuan hangat orang tua dan anak pada jam besuk asrama, menyampaikan laporan kemajuan kemandirian/perilaku, serta menyepakati pola asuh kolaboratif.'
    },
    {
      id: 'rhk3_mediasi_konflik',
      namaKegiatan: 'Mediasi Sosial & Pembinaan Interaksi Sebaya Antar-Penghuni Kamar Asrama',
      keterangan:
        'Menggunakan pendekatan Social Group Work & Restorative Justice untuk menyelesaikan perselisihan antar-siswa secara damai dan membangun solidaritas kamar.'
    },
    {
      id: 'rhk3_cegah_bolos',
      namaKegiatan: 'Pengawasan Gerbang, Absensi Kepulangan & Pembinaan Disiplin Anti-Bolos/Minggat',
      keterangan:
        'Pengecekan kehadiran siswa di setiap pergantian sesi kegiatan, konseling pencegahan keluar asrama tanpa izin, dan pembinaan komitmen tata tertib.'
    },
    {
      id: 'rhk3_cegah_rokok',
      namaKegiatan: 'Edukasi Kawasan Tanpa Rokok (KTR), Deteksi Dini & Pembinaan Perilaku Sehat',
      keterangan:
        'Pemeriksaan berkala loker/kamar bersama tim ketertiban asrama, psikoedukasi bahaya rokok/vape bagi kesehatan remaja, serta pendampingan perubahan perilaku.'
    },
    {
      id: 'rhk3_komunikasi_vc',
      namaKegiatan: 'Fasilitasi Panggilan Video Terjadwal Siswa dengan Keluarga (Rindu Rumah / Homesick)',
      keterangan:
        'Memberikan ruang komunikasi terapeutik terjadwal antara siswa dan orang tua guna mengurangi kecemasan berpisah (separation anxiety) serta memperkuat dukungan emosional keluarga.'
    }
  ],
  '4': [
    {
      id: 'rhk4_sholat_jamaah',
      namaKegiatan: 'Pendampingan & Pembiasaan Sholat Berjamaah Tepat Waktu di Masjid/Musala Asrama',
      keterangan:
        'Mengajak, membangunkan, dan mendampingi siswa berwudhu serta melaksanakan sholat lima waktu berjamaah dengan tertib dan khusyuk.'
    },
    {
      id: 'rhk4_mengaji_tahsin',
      namaKegiatan: 'Bimbingan Membaca Al-Qur’an / Iqro, Tajwid & Hafalan Doa Harian',
      keterangan:
        'Pendampingan kelompok kecil (peer tutoring) kelancaran membaca Al-Qur’an, perbaikan makhraj, serta pembiasaan dzikir dan doa sebelum belajar/tidur.'
    },
    {
      id: 'rhk4_konseling_emosi',
      namaKegiatan: 'Sesi Konseling Regulasi Emosi, Penanganan Stres & Penguatan Mental Siswa',
      keterangan:
        'Pendekatan individual untuk membantu siswa mengenali perasaan marah, sedih, atau cemas, melatih teknik relaksasi napas dalam, serta menumbuhkan resiliensi diri.'
    },
    {
      id: 'rhk4_kultum_akhlak',
      namaKegiatan: 'Pembinaan Karakter Akhlak Mulia, Sopan Santun & Refleksi Malam Bersama',
      keterangan:
        'Penyampaian nasihat keteladanan, refleksi sikap harian siswa menjelang istirahat malam, serta penanaman adab kepada guru, wali asuh, dan teman sebaya.'
    }
  ],
  '5': [
    {
      id: 'rhk5_pendampingan_abk',
      namaKegiatan: 'Pendampingan Individual Siswa Berkebutuhan Khusus (ABK) dalam Aktivitas Harian',
      keterangan:
        'Bimbingan personal sesuai kebutuhan khusus siswa dalam berkomunikasi, berinteraksi di kamar asrama, serta menjaga keamanan dan kenyamanan emosionalnya.'
    },
    {
      id: 'rhk5_stimulasi_sensori',
      namaKegiatan: 'Stimulasi Fokus, Keterampilan Sosial & Adaptasi Lingkungan Belajar Inklusif',
      keterangan:
        'Penerapan instruksi visual sederhana, pendampingan bertahap tanpa tekanan, dan penguatan positif untuk meningkatkan kepercayaan diri siswa berkebutuhan khusus.'
    },
    {
      id: 'rhk5_kolaborasi_terapis',
      namaKegiatan: 'Koordinasi Penanganan Khusus dengan Psikolog/Terapis/Tim Kesehatan & Orang Tua',
      keterangan:
        'Pencatatan respons perilaku harian anak berkebutuhan khusus untuk bahan evaluasi tim layanan multidisiplin dan penyelarasan pola asuh keluarga.'
    }
  ],
  '6': [
    {
      id: 'rhk6_diklat_pusdiklat',
      namaKegiatan: 'Mengikuti Bimbingan Teknis / Pelatihan Peningkatan Kapasitas Wali Asuh Pusdiklatbangprof',
      keterangan:
        'Berpartisipasi aktif dalam sesi materi, FGD studi kasus, serta penyusunan rencana tindak lanjut sesuai penugasan resmi Direktur/Pimpinan.'
    },
    {
      id: 'rhk6_rapat_koordinasi',
      namaKegiatan: 'Rapat Koordinasi Operasional Pengasuhan, Keamanan & Tata Tertib Asrama',
      keterangan:
        'Menyampaikan laporan perkembangan siswa asuh, membahas penanganan kasus prioritas, dan menyepakati pembagian piket pengawasan asrama.'
    },
    {
      id: 'rhk6_siaga_operasional',
      namaKegiatan: 'Pelaksanaan Piket Siaga Layanan Operasional & Pencatatan Buku Log Kejadian',
      keterangan:
        'Melakukan kontrol keliling area asrama, mendokumentasikan kejadian menonjol dalam buku log harian, dan melaporkan situasi terkini kepada pimpinan.'
    },
    {
      id: 'rhk6_kegiatan_sekolah',
      namaKegiatan: 'Pendampingan Kegiatan Khusus Sekolah / MPLS / Penugasan Kedinasan Pimpinan',
      keterangan:
        'Melaksanakan tugas tambahan kedinasan sesuai Surat Tugas Direktur Sekolah Rakyat Terintegrasi 31 Palembang secara akuntabel dan terdokumentasi.'
    },
    {
      id: 'rhk6_drone_preflight',
      namaKegiatan: 'Verifikasi Surat Tugas Kepala Sekolah & Pengawasan Penyiapan Pesawat Drone (Pre-Flight Check)',
      keterangan:
        'Mengawasi pengecekan propeller/rangka pesawat drone, daya baterai LiPo 100%, kalibrasi IMU & kompas, GPS lock (≥12 satelit), ND filter/gimbal, serta sterilitas area landing pad di Sentra Budi Perkasa.'
    },
    {
      id: 'rhk6_drone_shoot_orbit',
      namaKegiatan: 'Eksekusi Shoot Orbit (Point of Interest 360°) & Pengawasan Lingkungan Sentra Budi Perkasa',
      keterangan:
        'Mengunci gedung utama/kawasan Sentra Budi Perkasa sebagai Point of Interest (POI) lalu menerbangkan drone melingkar halus 180°–360° untuk memantau perimeter, fasilitas, dan keamanan lingkungan.'
    },
    {
      id: 'rhk6_drone_tahapan_cinematik',
      namaKegiatan: 'Rangkaian Tahapan Cinematik Udara (Establishing Reveal, Pull-Away Dronie, Tracking Parallax & Top-Down 90°)',
      keterangan:
        'Menjalankan urutan manuver cinematik: Takeoff Ascending Reveal, Pull-Away/Dronie diagonal, Low-Altitude Tracking sejajar koridor, hingga High-Angle Bird’s-Eye 90° di lingkungan Sentra Budi Perkasa.'
    },
    {
      id: 'rhk6_drone_rth_pelaporan',
      namaKegiatan: 'Pendaratan Aman Return-to-Home (RTH), Audit Pasca-Terbang & Pelaporan ke Kepala Sekolah',
      keterangan:
        'Mengawal pendaratan presisi, pengecekan suhu baterai/motor pasca-terbang, pencadangan file footage cinematik, serta penyusunan berita acara pengawasan lingkungan Sentra Budi Perkasa untuk Kepala Sekolah.'
    }
  ]
};

export function getPresetsForRhk(rhk: string): RhkAdditionalActivityPreset[] {
  if (RHK_ADDITIONAL_ACTIVITY_PRESETS[rhk]) {
    return RHK_ADDITIONAL_ACTIVITY_PRESETS[rhk];
  }
  return RHK_ADDITIONAL_ACTIVITY_PRESETS['1'];
}

export function buildDefaultLaporanKegiatanRows(inputs: Partial<ReportInputs>): LaporanKegiatanTambahanRow[] {
  const rhkKey = inputs.rhk && inputs.rhk !== 'custom' ? inputs.rhk : '1';
  const presets = getPresetsForRhk(rhkKey);
  const subtitle = getSelectedProblemSubtitle(inputs);
  const initialPhotos: string[] = [];
  if (inputs.foto1Src) initialPhotos.push(inputs.foto1Src);
  if (inputs.foto2Src) initialPhotos.push(inputs.foto2Src);

  return [
    {
      id: `lkt-${Date.now()}-1`,
      namaKegiatan: presets[0]?.namaKegiatan || `Pelaksanaan ${subtitle}`,
      fotos: initialPhotos,
      keterangan:
        presets[0]?.keterangan ||
        `Kegiatan dilaksanakan untuk menindaklanjuti permasalahan "${subtitle}" dengan hasil peserta didik mengikuti arahan dengan baik dan tertib.`
    }
  ];
}
