export interface SkpItem {
  id: string;
  rhkAtasan: string;
  rhkPegawai: string;
  ikiKuantitas: string;
  targetKuantitas: string;
  realisasiKuantitas: string;
  ikiKualitas: string;
  targetKualitas: string;
  realisasiKualitas: string;
  ikiWaktu: string;
  targetWaktu: string;
  realisasiWaktu: string;
  capaian: 'Sesuai Ekspektasi' | 'Diatas Ekspektasi' | 'Dibawah Ekspektasi';
}

export interface MatriksSkpConfig {
  periode: string;
  namaAtasan: string;
  nipAtasan: string;
  jabatanAtasan: string;
  pangkatAtasan?: string;
  jabatanPegawai: string;
  pangkatPegawai?: string;
  unitKerja: string;
  lokasiTtd: string;
  tanggalTtd: string;
  items: SkpItem[];
}

export interface ReportInputs {
  rhk: string;
  customTitle: string;
  dailyPreset: string;
  skenario: string;
  judul: string;
  permasalahan: string;
  solusi: string;
  fontJudul: string;
  sizeJudul: string;
  fontIsi: string;
  sizeIsi: string;
  lineHeight: string;
  paragraphSpacing: string;
  tempat: string;
  tanggal: string;
  tanggalPicker: string;
  nama: string;
  nip: string;
  nomorSurat?: string;
  logoSrc: string;
  logo2Src?: string;
  showLogo2?: boolean;
  ttdSrc: string;
  qrCodeSrc: string;
  foto1Src: string;
  foto2Src: string;
  foto1Caption: string;
  foto2Caption: string;
  tampilkanNomorHalaman: boolean;
  formatNomorHalaman: string;
  aktifFiturUpacara?: boolean;
  aktifFiturKunjungan?: boolean;
  sertakanDetailSuratTugas?: boolean;
  aktifFiturPelatihan?: boolean;
  nomorSuratTugas?: string;
  tanggalSuratTugas?: string;
  pemberiTugas?: string;
  jenisPenugasan?: 'pelatihan' | 'operasional' | 'mpls' | 'drone' | 'lainnya';
  modulPelatihan?: string;
  namaPelatihan?: string;
  durasiPelatihan?: string;
  metodePelatihan?: string;
  penyelenggaraPelatihan?: string;
  fasilitatorPelatihan?: string;
  rencanaAksiPelatihan?: string;
  // Variabel Khusus Upacara (RHK 1)
  jenisUpacara?: string;
  peranWaliAsuhUpacara?: string;
  lokasiUpacara?: string;
  pembinaUpacara?: string;
  amanatUpacara?: string;
  jumlahPesertaUpacara?: string;
  catatanKedisiplinanUpacara?: string;
  // Variabel SKP: Kunjungan Orang Tua, Konsultasi Perkembangan & Kesehatan Anak (Peksos)
  subTopikKeluargaKesehatan?: 'kunjungan_ortu' | 'konsultasi_perkembangan' | 'kesehatan_anak' | 'gabungan' | 'kunjungan' | 'konsultasi' | 'kesehatan';
  namaOrangTuaWali?: string;
  hubunganKeluarga?: string;
  waktuKunjungan?: string;
  fokusKonsultasiPerkembangan?: string;
  catatanObservasiKeluarga?: string;
  kesepakatanPolaAsuh?: string;
  keluhanKesehatanAnak?: string;
  tindakanKesehatanAwal?: string;
  fasilitasKesehatanRujukan?: string;
  statusKondisiAnak?: string;
  metodeIntervensiPeksos?: string;
  penjelasanIntervensiPeksos?: string;
  tahapanIntervensiPeksos?: string;
  kopInstansiUtama?: string;
  kopEselon1?: string;
  kopEselon2?: string;
  kopUnitKerja?: string;
  kopAlamat?: string;
  paperSize?: 'A4' | 'F4' | 'Legal';
  showPageBreakLines?: boolean;
  modeLaporanKhusus?: boolean;
  // Pengaturan Cover Penelitian (Hal. 1), Daftar Isi (Hal. 2) & Fitur Jurnal Ilmiah
  tampilkanCoverPenelitian?: boolean;
  gayaCoverPenelitian?: 'penelitian_resmi' | 'akademis_modern' | 'kedinasan_klasik';
  subJudulCoverPenelitian?: string;
  keteranganCoverPenelitian?: string;
  aktifFiturJurnalIlmiah?: boolean;
  namaJurnalIlmiah?: string;
  metodologiPenelitian?: string;
  // Pengaturan Tata Naskah Dinas (Permensos RI Nomor 8 Tahun 2022)
  standarTnd?: 'permensos_8_2022' | 'produk_hukum' | 'klasik_tnr' | 'custom';
  marginTop?: string;
  marginBottom?: string;
  marginLeft?: string;
  marginRight?: string;
  // Judul Kecil Permasalahan RHK & Fitur Tambahan Tabel Laporan Kegiatan (Foto Unlimited)
  subJudulPermasalahan?: string;
  aktifFiturLaporanKegiatanTambahan?: boolean;
  laporanKegiatanTambahanRows?: LaporanKegiatanTambahanRow[];
  // Pengaturan Skala Foto (Laporan & Dokumentasi) + Tambahan Foto Dokumentasi Unlimited
  skalaFotoLaporan?: number;
  skalaFotoDokumentasi?: number;
  foto1Scale?: number;
  foto2Scale?: number;
  fotoDokumentasiTambahan?: FotoDokumentasiItem[];
  // Fitur RPP Harian Terarah (Pengasuhan & Pendidikan Anak) — Terpisah dari Lampiran
  aktifFiturRppHarian?: boolean;
  rppHarianData?: RppHarianData;
  kepsekJabatan?: string;
  kepsekNama?: string;
  kepsekNip?: string;
  sertakanPengesahanKepsekUtama?: boolean;
  // Data Sasaran & Capaian Terukur (Bukti Dukung SKP / e-Kinerja)
  tampilkanTabelCapaian?: boolean;
  sasaranKelompok?: string;
  jumlahPeserta?: string;
  waktuPelaksanaan?: string;
  capaianSebelum?: string;
  capaianSesudah?: string;
  // Metadata Waktu/Lokasi Foto Dokumentasi
  foto1Meta?: string;
  foto2Meta?: string;
  // Fitur Tambahan: Ice Breaking & Penyegar Suasana
  aktifFiturIceBreaking?: boolean;
  iceBreakingData?: IceBreakingData;
}

export interface IceBreakingData {
  presetId?: string;
  kategori: string;
  targetRhk?: string;
  judul: string;
  durasi: string;
  jumlahPeserta: string;
  tujuan: string;
  alatBahan: string;
  langkahPelaksanaan: string[];
  variasiSeru: string;
}

export interface RppSkemaStage {
  nomor: string;
  judul: string;
  ringkasan: string;
  durasi: string;
}

export interface RppStepItem {
  id: string;
  tahap: string;
  namaLangkah: string;
  durasi: string;
  kegiatanWaliAsuh: string;
  kegiatanSiswa: string;
  indikatorTerukur: string;
}

export interface RppCustomVariable {
  id: string;
  label: string;
  nilai: string;
}

export interface RppMateriContoh {
  situasi: string;
  praktikTepat: string;
}

export interface RppMateriAjar {
  judulMateri: string;
  ringkasanKonsep: string;
  poinIntiMateri: string[];
  contohNyataDialog: RppMateriContoh[];
  aktivitasJudul: string;
  aktivitasTugas: string;
  aktivitasTarget: string;
  mediaAlatBahan: string;
  pesanKunciWaliAsuh: string;
}

export interface RppHarianData {
  presetId?: string;
  targetRhk?: string;
  judulRhk?: string;
  sumberReferensi?: string;
  pendekatanPembinaan?: string;
  waktuPelaksanaan?: string;
  metodeEvaluasi?: string;
  gayaBahasaRpp?: string;
  durasiMenit?: number;
  tampilkanSkema?: boolean;
  tampilkanBrainstorming?: boolean;
  tampilkanGame?: boolean;
  tampilkanMateri?: boolean;
  variabelKustom?: RppCustomVariable[];
  topikPembinaan: string;
  fokusAdabDanKehidupan: string;
  alokasiWaktu: string;
  sasaranPeserta: string;
  tujuanPengasuhan: string;
  tujuanPembelajaranTerukur: string;
  skemaTahapan: RppSkemaStage[];
  langkahKegiatan: RppStepItem[];
  brainstormingTopik: string;
  brainstormingPemantik: string[];
  brainstormingPoinNilai: string[];
  gameNama: string;
  gameTujuan: string;
  gameAlat: string;
  gameAturanLangkah: string[];
  evaluasiTerukur: string;
  catatanPersetujuan: string;
  materiAjar?: RppMateriAjar;
}

export interface FotoDokumentasiItem {
  id: string;
  src: string;
  caption: string;
  scale?: number;
  waktuLokasi?: string;
}

export interface LaporanKegiatanTambahanRow {
  id: string;
  namaKegiatan: string;
  fotos: string[];
  keterangan: string;
}

export interface SpecialReportTableRow {
  id: string;
  tanggal: string;
  namaKegiatan: string;
  hasilKegiatan: string;
  kendala: string;
  saran: string;
}

export interface CustomJournalEntry {
  id: string;
  penulisTahun: string;
  judulArtikel: string;
  namaJurnalVolume: string;
  kutipanTemuan?: string;
}

export interface ReportOutputs {
  judul: string;
  subJudulPermasalahan?: string;
  umum: string;
  maksud: string;
  tujuan: string;
  ruang: string;
  dasar: string;
  kegiatan: string;
  hasil: string;
  simpulan: string;
  saran: string;
  rekomendasi: string;
  penutup: string;
  tempat: string;
  tanggal: string;
  nama: string;
  nip: string;
  // Variabel Laporan Khusus & Jurnal Ilmiah (Cover Hal 1 + Daftar Isi Hal 2 + Bab A s.d. H + Tabel Matriks Kegiatan)
  khususAbstrak?: string;
  khususKataKunci?: string;
  khususKajianTeori?: string;
  khususMetodologiIlmiah?: string;
  khususPembahasanIlmiah?: string;
  khususReferensi?: string[];
  khususLatarBelakang?: string;
  khususDasarPelaksanaan?: string;
  khususTujuan?: string;
  khususPelaksanaan?: string;
  khususHasil?: string;
  khususKendala?: string;
  khususTindakLanjut?: string;
  khususSimpulan?: string;
  khususSaran?: string;
  tabelKegiatan?: SpecialReportTableRow[];
  headerPendahuluan?: string;
  headerUmum?: string;
  headerMaksudTujuan?: string;
  headerMaksud?: string;
  headerTujuan?: string;
  headerRuangLingkup?: string;
  headerDasar?: string;
  headerDasarHukum?: string;
  headerDasarPelaksanaan?: string;
  headerKegiatan?: string;
  headerHasil?: string;
  headerSimpulanSaran?: string;
  headerSimpulan?: string;
  headerSaran?: string;
  headerRekomendasi?: string;
  headerPenutup?: string;
  [key: string]: any;
}

export interface ArchiveItem extends ReportInputs, ReportOutputs {
  id: number;
  timestamp: string;
}

export interface Scenario {
  label: string;
  p: string;
  s: string;
}

export interface RhkCategory {
  judul: string;
  scenarios: Scenario[];
}

export interface DailyPreset {
  targetRhk: string;
  judul: string;
  permasalahan: string;
  solusi: string;
  label?: string;
  isTemplateRhk?: boolean;
  isKasusHarianAsrama?: boolean;
  sumberReferensi?: string;
  kategoriTemplate?: 'bangun_tidur' | 'sholat' | 'makan' | 'minggat_bolos' | 'merokok' | 'asrama_lainnya' | 'surat_tugas_drone';
  mekanisme?: string[];
}

export interface CustomRhkTemplate {
  id: string;
  targetRhk: string;
  judul: string;
  permasalahan: string;
  solusi: string;
  categoryName?: string;
  createdAt: string;
}

export interface TrainingModule {
  id: string;
  kodeModul: string;
  namaModul: string;
  topikUtama: string;
  durasi: string;
  metode: string;
  penyelenggara: string;
  fasilitator: string;
  judulLaporan: string;
  permasalahan: string;
  solusi: string;
  pokokBahasan: string[];
  kegiatanDetail: string;
  hasilCapaian: string;
  simpulan: string;
  saranTindakLanjut: string;
}
