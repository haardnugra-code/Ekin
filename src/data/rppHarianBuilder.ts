import { RppHarianData, RppSkemaStage, RppStepItem } from '../types';
import { buildMateriFromRpp } from './rppMateriGenerator';

export interface RppHarianPresetItem {
  id: string;
  targetRhk: string;
  label: string;
  ringkasan: string;
  sumberReferensi: string;
  pendekatanPembinaan: string;
  data: RppHarianData;
}

export interface CompactRppSpec {
  id: string;
  targetRhk: string;
  label: string;
  ringkasan: string;
  fokus: string;
  pendekatan: string;
  waktu: string;
  sasaran: string;
  tujuanPengasuhan: string;
  tujuanTerukur: string;
  aksiOrientasi: string;
  aksiPraktik: string;
  indikatorPraktik: string;
  brainstormingTopik: string;
  pemantik: string[];
  nilaiAdab: string[];
  gameNama: string;
  gameTujuan: string;
  gameAlat: string;
  gameLangkah: string[];
  evaluasi: string;
  sumberReferensi: string;
}

export const RPP_PENDEKATAN_OPTIONS = [
  'Lingkar Dialog & Refleksi',
  'Praktik Langsung & Simulasi',
  'Gamifikasi & Tantangan Tim',
  'Pendekatan Humanis & Pemulihan',
  'Kepemimpinan & Proyek Lapangan',
] as const;

export const RPP_WAKTU_OPTIONS = [
  'Pagi Sebelum Apel Sekolah',
  'Siang Selepas Jam Belajar',
  'Sore di Aula / Lapangan',
  'Malam Sebelum Belajar Mandiri',
  'Akhir Pekan (Sabtu / Minggu)',
] as const;

export const RPP_SASARAN_OPTIONS = [
  'Seluruh Peserta Didik Kamar Bina Asuh',
  'Kelompok Putra / Putri Asrama',
  'Siswa Kelas Baru (Masa Adaptasi)',
  'Ketua Kamar & Kader Adab',
  'Pendampingan Kelompok Kecil (5-8 Anak)',
  'Seluruh Siswa Binaan Lintas Kamar',
] as const;

export const RPP_DURASI_OPTIONS = [
  { menit: 30, label: '30 Menit (Apel Ringkas)' },
  { menit: 45, label: '45 Menit (Sesi Kamar / Kelas)' },
  { menit: 60, label: '60 Menit (Pembinaan Utuh)' },
  { menit: 90, label: '90 Menit (Proyek Akhir Pekan)' },
] as const;

export const RPP_METODE_EVALUASI_OPTIONS = [
  'Observasi Kebiasaan Harian (3 Hari)',
  'Daftar Periksa Kamar & Apel Pagi',
  'Unjuk Praktik Langsung di Tempat',
  'Refleksi Teman Sebaya & Jurnal Harian',
  'Laporan Serah Terima Ketua Kamar',
] as const;

export const RPP_GAYA_BAHASA_OPTIONS = [
  'Hangat & Kekeluargaan',
  'Lugas & Operasional',
  'Semi-Formal Kedinasan',
] as const;

export const RPP_VARIABEL_PRESET_BY_RHK: Record<
  string,
  {
    pendekatan: string;
    waktu: string;
    metodeEvaluasi: string;
    sasaran: string;
    durasiMenit: number;
    referensiUtama: string;
  }
> = {
  '1': {
    pendekatan: 'Praktik Langsung & Simulasi',
    waktu: 'Malam Sebelum Belajar Mandiri',
    metodeEvaluasi: 'Daftar Periksa Kamar & Apel Pagi',
    sasaran: 'Seluruh Peserta Didik Kamar Bina Asuh',
    durasiMenit: 60,
    referensiUtama: 'Panduan Penguatan Pendidikan Karakter Kemendikbud & Permensos No. 8 Tahun 2022',
  },
  '2': {
    pendekatan: 'Praktik Langsung & Simulasi',
    waktu: 'Akhir Pekan (Sabtu / Minggu)',
    metodeEvaluasi: 'Unjuk Praktik Langsung di Tempat',
    sasaran: 'Seluruh Peserta Didik Kamar Bina Asuh',
    durasiMenit: 60,
    referensiUtama: 'Pedoman PHBS Sekolah & Asrama Kemenkes RI & Standar Pengasuhan Anak Kemensos',
  },
  '3': {
    pendekatan: 'Gamifikasi & Tantangan Tim',
    waktu: 'Sore di Aula / Lapangan',
    metodeEvaluasi: 'Observasi Kebiasaan Harian (3 Hari)',
    sasaran: 'Seluruh Siswa Binaan Lintas Kamar',
    durasiMenit: 60,
    referensiUtama: 'Ki Hajar Dewantara (Taman Siswa) & Thomas Lickona - Educating for Character',
  },
  '4': {
    pendekatan: 'Pendekatan Humanis & Pemulihan',
    waktu: 'Malam Sebelum Belajar Mandiri',
    metodeEvaluasi: 'Refleksi Teman Sebaya & Jurnal Harian',
    sasaran: 'Pendampingan Kelompok Kecil (5-8 Anak)',
    durasiMenit: 60,
    referensiUtama: 'Permendikbudristek No. 46 Tahun 2023 (PPKSP) & Daniel Goleman - Kecerdasan Emosional',
  },
  '5': {
    pendekatan: 'Lingkar Dialog & Refleksi',
    waktu: 'Sore di Aula / Lapangan',
    metodeEvaluasi: 'Observasi Kebiasaan Harian (3 Hari)',
    sasaran: 'Seluruh Siswa Binaan Lintas Kamar',
    durasiMenit: 45,
    referensiUtama: 'UNICEF Life Skills & Pedoman Keamanan Lingkungan Satuan Pendidikan Ramah Anak',
  },
  '6': {
    pendekatan: 'Kepemimpinan & Proyek Lapangan',
    waktu: 'Pagi Sebelum Apel Sekolah',
    metodeEvaluasi: 'Laporan Serah Terima Ketua Kamar',
    sasaran: 'Ketua Kamar & Kader Adab',
    durasiMenit: 60,
    referensiUtama: 'SOP Tata Naskah Dinas Kemensos RI & Modul Kepemimpinan Pelajar Asrama',
  },
};

export const mkStage = (
  nomor: string,
  judul: string,
  ringkasan: string,
  durasi: string
): RppSkemaStage => ({
  nomor,
  judul,
  ringkasan,
  durasi,
});

export const mkStep = (
  id: string,
  tahap: string,
  namaLangkah: string,
  durasi: string,
  kegiatanWaliAsuh: string,
  kegiatanSiswa: string,
  indikatorTerukur: string
): RppStepItem => ({
  id,
  tahap,
  namaLangkah,
  durasi,
  kegiatanWaliAsuh,
  kegiatanSiswa,
  indikatorTerukur,
});

export function buildRppPresetFromSpec(spec: CompactRppSpec): RppHarianPresetItem {
  const defaultMeta = RPP_VARIABEL_PRESET_BY_RHK[spec.targetRhk] || RPP_VARIABEL_PRESET_BY_RHK['1'];

  const draftData: RppHarianData = {
    presetId: spec.id,
    targetRhk: spec.targetRhk,
    sumberReferensi: spec.sumberReferensi,
    pendekatanPembinaan: spec.pendekatan,
    waktuPelaksanaan: spec.waktu,
    metodeEvaluasi: defaultMeta.metodeEvaluasi,
    gayaBahasaRpp: 'Hangat & Kekeluargaan',
    durasiMenit: 60,
    tampilkanSkema: true,
    tampilkanBrainstorming: true,
    tampilkanGame: true,
    tampilkanMateri: true,
    variabelKustom: [],
    topikPembinaan: spec.label,
    fokusAdabDanKehidupan: spec.fokus,
    alokasiWaktu: `60 Menit (${spec.waktu})`,
    sasaranPeserta: spec.sasaran,
    tujuanPengasuhan: spec.tujuanPengasuhan,
    tujuanPembelajaranTerukur: spec.tujuanTerukur,
    skemaTahapan: [
      mkStage('Tahap 1', 'Orientasi & Niat', spec.aksiOrientasi, '10 Menit'),
      mkStage('Tahap 2', 'Brainstorming', spec.brainstormingTopik, '12 Menit'),
      mkStage('Tahap 3', 'Game Edukatif', spec.gameNama, '16 Menit'),
      mkStage('Tahap 4', 'Praktik Nyata', spec.aksiPraktik, '14 Menit'),
      mkStage('Tahap 5', 'Refleksi & Aksi', 'Evaluasi harian & komitmen bersama', '8 Menit'),
    ],
    langkahKegiatan: [
      mkStep(
        `${spec.id}-1`,
        'Tahap 1 (Orientasi)',
        'Salam Pembuka & Pengenalan Konteks Harian',
        '10 Menit',
        `Membuka sesi dengan hangat melalui pendekatan ${spec.pendekatan.toLowerCase()}, lalu mengaitkan topik "${spec.label}" dengan kejadian nyata anak sehari-hari.`,
        spec.aksiOrientasi,
        'Seluruh peserta hadir duduk tertib dan mampu menyebutkan alasan mengapa topik hari ini penting bagi kehidupan bersama.'
      ),
      mkStep(
        `${spec.id}-2`,
        'Tahap 2 (Brainstorming)',
        `Curah Gagasan: ${spec.brainstormingTopik}`,
        '12 Menit',
        'Melempar pertanyaan pemantik terbuka dan mencatat suara anak tanpa menghakimi agar suasana tetap nyaman.',
        `Menjawab pertanyaan pemantik dengan jujur dan menyepakati tiga nilai adab: ${spec.nilaiAdab[0]}`,
        'Terkumpul minimal 3 gagasan nyata dari peserta serta kesepakatan sikap yang hendak diperbaiki.'
      ),
      mkStep(
        `${spec.id}-3`,
        'Tahap 3 (Permainan)',
        `Game Edukatif: ${spec.gameNama}`,
        '16 Menit',
        `Menyiapkan ${spec.gameAlat.toLowerCase()} dan memandu jalannya permainan tim dengan adil dan ceria.`,
        `Bermain sportif mengikuti aturan kelompok: ${spec.gameLangkah[1] || spec.gameLangkah[0] || ''}`,
        `Setiap kelompok menyelesaikan putaran permainan dan menunjukkan ${spec.gameTujuan.toLowerCase()}`
      ),
      mkStep(
        `${spec.id}-4`,
        'Tahap 4 (Praktik)',
        'Latihan Penerapan Langsung',
        '14 Menit',
        `Memberi contoh langsung lalu mendampingi giliran praktik tiap siswa: ${spec.aksiPraktik}`,
        'Mempraktikkan langkah nyata berpasangan atau berkelompok dengan sikap sopan dan penuh tanggung jawab.',
        spec.indikatorPraktik
      ),
      mkStep(
        `${spec.id}-5`,
        'Tahap 5 (Penutup)',
        'Evaluasi Terukur & Komitmen Tindak Lanjut',
        '8 Menit',
        'Menyimpulkan poin kesepakatan, menetapkan jadwal pantauan wali asuh, dan menutup kegiatan dengan doa bersama.',
        'Menyebutkan satu perubahan kebiasaan yang siap dijalankan mulai hari ini hingga evaluasi berikutnya.',
        spec.evaluasi
      ),
    ],
    brainstormingTopik: spec.brainstormingTopik,
    brainstormingPemantik: [...spec.pemantik],
    brainstormingPoinNilai: [...spec.nilaiAdab],
    gameNama: spec.gameNama,
    gameTujuan: spec.gameTujuan,
    gameAlat: spec.gameAlat,
    gameAturanLangkah: [...spec.gameLangkah],
    evaluasiTerukur: spec.evaluasi,
    catatanPersetujuan:
      'Disiapkan sebagai panduan pembinaan harian terarah yang dapat disesuaikan kondisi kamar dan diketahui Kepala Sekolah.',
  };

  draftData.materiAjar = buildMateriFromRpp(draftData);

  return {
    id: spec.id,
    targetRhk: spec.targetRhk,
    label: spec.label,
    ringkasan: spec.ringkasan,
    sumberReferensi: spec.sumberReferensi,
    pendekatanPembinaan: spec.pendekatan,
    data: draftData,
  };
}

export function scaleRppDuration(rpp: RppHarianData, totalMinutes: number, waktuLabel?: string): RppHarianData {
  const safeTotal = Math.max(20, Math.min(180, totalMinutes || 60));
  const weights = [0.16, 0.2, 0.28, 0.22, 0.14];

  const allocateDurations = (count: number): string[] => {
    if (count <= 0) return [];
    const baseWeights = Array.from({ length: count }, (_, idx) => weights[idx] ?? 1 / count);
    const sumWeights = baseWeights.reduce((acc, w) => acc + w, 0);
    let remaining = safeTotal;
    return baseWeights.map((w, idx) => {
      if (idx === count - 1) {
        return `${Math.max(3, remaining)} Menit`;
      }
      const chunk = Math.max(3, Math.round((w / sumWeights) * safeTotal));
      remaining -= chunk;
      return `${chunk} Menit`;
    });
  };

  const skemaDurations = allocateDurations(rpp.skemaTahapan.length);
  const stepDurations = allocateDurations(rpp.langkahKegiatan.length);
  const sessionText = waktuLabel || rpp.waktuPelaksanaan || 'Sesi Pembinaan Asrama';

  return {
    ...rpp,
    durasiMenit: safeTotal,
    waktuPelaksanaan: sessionText,
    alokasiWaktu: `${safeTotal} Menit (${sessionText})`,
    skemaTahapan: rpp.skemaTahapan.map((st, idx) => ({
      ...st,
      durasi: skemaDurations[idx] || st.durasi,
    })),
    langkahKegiatan: rpp.langkahKegiatan.map((step, idx) => ({
      ...step,
      durasi: stepDurations[idx] || step.durasi,
    })),
  };
}
