import React, { useState, useEffect, useCallback, useMemo, useRef, ChangeEvent, Suspense } from 'react';
import { Menu, Printer, Loader2, Minimize2, FileDown, Settings, Sparkles, BellRing, Wand2, X, GraduationCap } from 'lucide-react';
import { ReportInputs, ReportOutputs, ArchiveItem } from './types';
import { DEFAULT_DASAR_HUKUM, RHK_DATA, DAILY_PRESETS } from './data/presets';
import { getOfficialRhkTitle } from './data/thousandCasesMatrix';
import { DEFAULT_KEMENSOS_LOGO } from './utils/kemensosLogo';
import { Sidebar } from './components/Sidebar';
import { ReportPreview } from './components/ReportPreview';
import { DashboardOverview } from './components/DashboardOverview';
import { LandingPageView } from './components/LandingPageView';
import { FreshAccountTutorialModal } from './components/FreshAccountTutorialModal';
import { Toast } from './components/Toast';
import { saveToGoogleSheet, saveArchiveToGoogleSheet, saveMultipleArchivesToGoogleSheet, DEFAULT_SHEET_URL } from './utils/googleSheet';
import { generateDigitalSignatureQr } from './utils/qrGenerator';
import { saveAutoDraft, loadAutoDraft, clearAutoDraft } from './utils/draftDb';
import {
  clearActiveTokenSession,
  checkActiveTokenSession,
  consumeGenerateQuota,
  ActiveTokenSession,
} from './utils/tokenManager';
import {
  LandingPagePluginConfig,
  loadLandingPluginConfig,
  saveLandingPluginConfig,
} from './utils/landingPlugin';
import { generateDynamicRecommendation } from './utils/recommendationGenerator';
import { buildSpecialReportFromProblem } from './utils/specialReportGenerator';
import { generateParaphrasedFormalReport } from './utils/paraphraseEngine';
import { incrementAndFormatNomorSurat, downloadReportJsonFile } from './utils/autoNumberAndJson';
import { getSelectedProblemSubtitle, buildDefaultLaporanKegiatanRows } from './utils/laporanKegiatanTambahan';
import {
  ADMIN_ACCOUNT_ID,
  TokenAccountJsonData,
  getActiveAccountId,
  loadAccountJson,
  saveAccountJson,
} from './utils/accountJsonStore';

const EditArchiveModal = React.lazy(() => import('./components/EditArchiveModal').then((m) => ({ default: m.EditArchiveModal })));
const PustakaRhkModal = React.lazy(() => import('./components/PustakaRhkModal').then((m) => ({ default: m.PustakaRhkModal })));
const ReportCalendarModal = React.lazy(() => import('./components/ReportCalendarModal').then((m) => ({ default: m.ReportCalendarModal })));
const OfflineStatusModal = React.lazy(() => import('./components/OfflineStatusModal').then((m) => ({ default: m.OfflineStatusModal })));
const SpellCheckModal = React.lazy(() => import('./components/SpellCheckModal').then((m) => ({ default: m.SpellCheckModal })));
const TokenManagerModal = React.lazy(() => import('./components/TokenManagerModal').then((m) => ({ default: m.TokenManagerModal })));
const SettingsModal = React.lazy(() => import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal })));

export default function App() {
  const [tokenSession, setTokenSession] = useState<ActiveTokenSession>(() => checkActiveTokenSession());
  const [exhaustedMessage, setExhaustedMessage] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const active = checkActiveTokenSession();
    return active.isValid && sessionStorage.getItem('peksos_logged_out') !== 'true';
  });

  // Active workspace view: 'dashboard' (Cognify-inspired Overview) or 'editor' (Sidebar + A4 Preview)
  const [activeView, setActiveView] = useState<'dashboard' | 'editor'>('dashboard');

  // Landing Page Plugin State (managed in Settings)
  const [landingPluginConfig, setLandingPluginConfig] = useState<LandingPagePluginConfig>(() =>
    loadLandingPluginConfig()
  );
  const [isLandingOpen, setIsLandingOpen] = useState<boolean>(() => {
    const cfg = loadLandingPluginConfig();
    return Boolean(cfg.enabled && cfg.showOnStartup);
  });

  useEffect(() => {
    saveLandingPluginConfig(landingPluginConfig);
  }, [landingPluginConfig]);

  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() => {
    return typeof window !== 'undefined' ? window.innerWidth >= 768 : true;
  });
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isPustakaOpen, setIsPustakaOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isOfflineModalOpen, setIsOfflineModalOpen] = useState(false);
  const [isSpellCheckOpen, setIsSpellCheckOpen] = useState(false);
  const [isTokenManagerOpen, setIsTokenManagerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isForceOffline, setIsForceOffline] = useState<boolean>(() => {
    return localStorage.getItem('peksos_force_offline') === 'true';
  });

  const isActuallyOffline = !isOnline || isForceOffline;

  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isSavingSheet, setIsSavingSheet] = useState(false);
  const [sheetUrl, setSheetUrl] = useState<string>(() => {
    return localStorage.getItem('peksos_sheet_url') || DEFAULT_SHEET_URL;
  });

  useEffect(() => {
    if (sheetUrl) {
      localStorage.setItem('peksos_sheet_url', sheetUrl);
    }
  }, [sheetUrl]);

  // Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  // Offline status listeners
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      showToast("🌐 Koneksi terhubung kembali. Mode Online siap.", "info");
    };
    const handleOffline = () => {
      setIsOnline(false);
      showToast("🔌 Koneksi internet terputus. Mengalihkan ke Mode Offline.", "info");
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [showToast]);

  const toggleForceOffline = useCallback(() => {
    setIsForceOffline((prev) => {
      const next = !prev;
      localStorage.setItem('peksos_force_offline', String(next));
      if (next) {
        showToast("⚡ Mode Offline Dipaksa Aktif! Semua penyusunan & arsip menggunakan mesin lokal.", "info");
      } else {
        showToast("🌐 Mode Offline Dipaksa Nonaktif.", "info");
      }
      return next;
    });
  }, [showToast]);

  // Default Form Inputs (Sesuai Permensos RI Nomor 8 Tahun 2022 tentang Tata Naskah Dinas)
  const DEFAULT_INPUTS: ReportInputs = {
    rhk: "1",
    customTitle: "",
    dailyPreset: "",
    skenario: "0",
    judul: "BIMBINGAN DAN PENGAJARAN KEPADA SISWA PESERTA DIDIK",
    subJudulPermasalahan: "",
    permasalahan: "Siswa menunjukkan gejala kurang konsentrasi, mudah terdistraksi, dan kesulitan memusatkan perhatian saat jam belajar mandiri (indikasi inatensi).",
    solusi: "Menerapkan pendekatan modifikasi perilaku (Behavioral) dengan teknik token economy, serta menata lingkungan belajar minim distraksi (Ecological Perspective).",
    standarTnd: "permensos_8_2022",
    fontJudul: "Arial, sans-serif",
    sizeJudul: "12pt",
    fontIsi: "Arial, sans-serif",
    sizeIsi: "12pt",
    lineHeight: "1.5",
    paragraphSpacing: "0.5rem",
    marginTop: "2cm",
    marginBottom: "2.5cm",
    marginLeft: "3cm",
    marginRight: "2cm",
    paperSize: "A4",
    tempat: "Palembang",
    tanggal: "30 Juli 2026",
    tanggalPicker: "2026-07-30",
    nama: "M Ardian Nugraha",
    nip: "199202042026221001",
    nomorSurat: "B-104/SRT.31/PLM/07/2026",
    modeLaporanKhusus: false,
    tampilkanCoverPenelitian: false,
    gayaCoverPenelitian: "penelitian_resmi",
    subJudulCoverPenelitian: "LAPORAN KAJIAN INTERVENSI & PELAKSANAAN TUGAS PEKERJAAN SOSIAL",
    keteranganCoverPenelitian: "Disusun sebagai Dokumen Pertanggungjawaban Kinerja dan Kajian Praktik Pekerjaan Sosial Berbasis Bukti (Evidence-Based Social Work Practice)",
    aktifFiturJurnalIlmiah: false,
    namaJurnalIlmiah: "Jurnal Praktik Pekerjaan Sosial & Pengasuhan Terintegrasi — Vol. 4 No. 2 Tahun 2026",
    metodologiPenelitian: "Penelitian Tindakan Praktik Pekerjaan Sosial (Action Research in Social Work) & Single-Subject Design (A-B)",
    aktifFiturUpacara: false,
    aktifFiturKunjungan: false,
    sertakanDetailSuratTugas: false,
    aktifFiturPelatihan: false,
    aktifFiturLaporanKegiatanTambahan: false,
    laporanKegiatanTambahanRows: [],
    nomorSuratTugas: "ST-088/SRT.31/PLM/08/2026",
    tanggalSuratTugas: "10 Agustus 2026",
    pemberiTugas: "Direktur Sekolah Rakyat Terintegrasi 31",
    jenisPenugasan: "pelatihan",
    modulPelatihan: "pencatatan_pelaporan",
    namaPelatihan: "Modul Pencatatan dan Pelaporan Kasus Peserta Didik",
    durasiPelatihan: "2 JP (2 x 45 Menit = 90 Menit)",
    metodePelatihan: "FGD (Focus Group Discussion) 8 Kelompok, Studi Kasus, dan Analisis 5W+1H",
    penyelenggaraPelatihan: "Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi (Pusdiklatbangprof) Kemensos RI 2026",
    fasilitatorPelatihan: "Tim Fasilitator Pusdiklatbangprof Kemensos RI",
    rencanaAksiPelatihan: "Menerapkan Buku Log Temuan Harian dan Formulir Catatan Kasus di asrama serta koordinasi rutin bersama Satgas SR",
    jenisUpacara: "Upacara Bendera Rutin Hari Senin",
    peranWaliAsuhUpacara: "Pendamping dan Pengawas Barisan Peleton Siswa Asrama",
    lokasiUpacara: "Lapangan Utama Sekolah Rakyat Terintegrasi 31 Palembang",
    pembinaUpacara: "Kepala Sekolah / Direktur Sekolah Rakyat Terintegrasi 31 Palembang",
    amanatUpacara: "Penanaman Nilai Nasionalisme, Integritas, Kedisiplinan, dan Semangat Belajar Pelajar Sekolah Rakyat",
    jumlahPesertaUpacara: "Seluruh Siswa Asrama, Dewan Guru, dan Tenaga Kependidikan",
    catatanKedisiplinanUpacara: "Barisan tertib, khidmat, atribut seragam lengkap (topi, dasi, ikat pinggang, kaos kaki, sepatu hitam); 1 siswa pusing ringan langsung ditangani di posko P3K",
    // Variabel SKP: Kunjungan Orang Tua, Konsultasi Perkembangan & Kesehatan Anak (Peksos)
    subTopikKeluargaKesehatan: "kunjungan_ortu",
    namaOrangTuaWali: "Bapak Hendra Gunawan & Ibu Siti Aminah",
    hubunganKeluarga: "Orang Tua Kandung",
    waktuKunjungan: "Minggu, 09.30 - 11.45 WIB (Jam Besuk Resmi Asrama)",
    fokusKonsultasiPerkembangan: "Adaptasi sosial di asrama, kemandirian mencuci pakaian & merapikan kamar (ADL), serta kestabilan emosi siswa",
    catatanObservasiKeluarga: "Terlihat kelekatan positif antara orang tua dan anak; anak merasa senang dan termotivasi, namun sempat ada kekhawatiran orang tua terkait nafsu makan dan adaptasi belajar",
    kesepakatanPolaAsuh: "Penyelarasan pola asuh suportif tanpa kekerasan (authoritative parenting), pembatasan uang saku jajan berlebih, dan jadwal panggilan video rutin setiap hari Sabtu",
    keluhanKesehatanAnak: "Kondisi fisik anak terpantau bugar; sempat mengalami pusing ringan akibat cuaca terik namun telah pulih pasca istirahat dan hidrasi cukup",
    tindakanKesehatanAwal: "Pemeriksaan suhu tubuh di ruang UKS (36.6°C), edukasi minum air putih 2 liter/hari, serta pembiasaan cuci tangan pakai sabun",
    fasilitasKesehatanRujukan: "Ruang UKS Asrama & Klinik Pratama Sekolah Rakyat Terintegrasi 31",
    statusKondisiAnak: "Sehat, aktif, dan siap melanjutkan seluruh rutinitas bimbingan belajar dan asrama",
    metodeIntervensiPeksos: "Family Casework & Mediation dipadukan dengan Pendekatan Person-in-Environment (PIE)",
    penjelasanIntervensiPeksos: "Pekerja sosial / Wali asuh memfasilitasi dialog konstruktif antara anak dan orang tua untuk menyelaraskan ekspektasi perkembangan, meredakan kecemasan perpisahan (separation anxiety), serta menyepakati kontrak perilaku (Behavioral Contract) agar konsistensi nilai kedisiplinan dan kemandirian tetap terjaga baik di asrama maupun saat kepulangan ke rumah.",
    tahapanIntervensiPeksos: "1. Engagement & Rapport Building di ruang konsultasi asrama; 2. Eksplorasi kebutuhan dan kekhawatiran orang tua; 3. Pemaparan grafik perkembangan kemandirian anak (ADL); 4. Mediasi kesepakatan pola asuh kolaboratif.",
    logoSrc: DEFAULT_KEMENSOS_LOGO,
    logo2Src: DEFAULT_KEMENSOS_LOGO,
    showLogo2: true,
    ttdSrc: "",
    qrCodeSrc: "",
    foto1Src: "",
    foto2Src: "",
    foto1Caption: "Foto 1. Pelaksanaan Kegiatan",
    foto2Caption: "Foto 2. Kondisi Lapangan",
    skalaFotoLaporan: 100,
    skalaFotoDokumentasi: 100,
    fotoDokumentasiTambahan: [],
    tampilkanNomorHalaman: true,
    formatNomorHalaman: "- {n} -",
    kopInstansiUtama: "KEMENTERIAN SOSIAL REPUBLIK INDONESIA",
    kopEselon1: "PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI",
    kopEselon2: "",
    kopUnitKerja: "SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG",
    kopAlamat: "Jl. Komp. Sosial, Km. 5, Kel. Sukabangun, Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan, Kode Pos 30151, email: srt31palembang@gmail.com"
  };

  const initialSpecial = buildSpecialReportFromProblem(DEFAULT_INPUTS);

  // Default Report Text Outputs
  const DEFAULT_OUTPUTS: ReportOutputs = {
    judul: "BIMBINGAN DAN PENGAJARAN KEPADA SISWA PESERTA DIDIK",
    subJudulPermasalahan: getSelectedProblemSubtitle(DEFAULT_INPUTS),
    umum: "Dalam pelaksanaan tugas sebagai Wali Asuh di Sekolah Rakyat Terintegrasi 31 Palembang, kegiatan bimbingan dan pengasuhan kepada peserta didik dilaksanakan merespon dinamika asrama dimana ditemukan indikasi bahwa siswa menunjukkan gejala kurang konsentrasi, mudah terdistraksi, dan kesulitan memusatkan perhatian saat jam belajar mandiri (indikasi inatensi). Kegiatan pendampingan ini dilakukan sebagai bentuk pengasuhan anak yang terintegrasi di lingkungan sekolah.",
    maksud: "Memberikan gambaran pelaksanaan intervensi pekerjaan sosial dan kegiatan bimbingan harian terkait permasalahan siswa menunjukkan gejala kurang konsentrasi, mudah terdistraksi, dan kesulitan memusatkan perhatian saat jam belajar mandiri (indikasi inatensi).",
    tujuan: "Untuk mengontrol, membina, dan memberikan pendampingan yang tepat guna menyelesaikan kendala yang dihadapi peserta didik melalui intervensi yang terukur.",
    ruang: "Ruang lingkup kegiatan difokuskan pada upaya menerapkan pendekatan modifikasi perilaku (behavioral) dengan teknik token economy, serta menata lingkungan belajar minim distraksi (ecological perspective) dalam kerangka pembinaan karakter dan pengasuhan peserta didik di Sekolah Rakyat.",
    dasar: DEFAULT_DASAR_HUKUM,
    kegiatan: "Kegiatan pendampingan dilaksanakan melalui observasi terarah, pendekatan persuasif, dan implementasi intervensi spesifik, yakni dengan menerapkan pendekatan modifikasi perilaku (behavioral) dengan teknik token economy, serta menata lingkungan belajar minim distraksi (ecological perspective). Proses ini melibatkan partisipasi aktif siswa agar menyadari tanggung jawabnya.",
    hasil: "Siswa merespon intervensi dengan kooperatif, menunjukkan perubahan sikap yang lebih adaptif, serta kondisi emosional yang relatif stabil pasca diberikannya pendampingan.",
    simpulan: "Kegiatan intervensi dan pendampingan terkait bimbingan dan pengajaran kepada siswa peserta didik berjalan dengan baik dan berhasil menekan perilaku maladaptif peserta didik.",
    saran: `Diperlukan monitoring lanjutan secara konsisten serta kolaborasi dengan pihak pendidik/sekolah untuk memastikan keberlanjutan perubahan perilaku peserta didik.`,
    rekomendasi: generateDynamicRecommendation({
      rhk: "1",
      judul: "BIMBINGAN DAN PENGAJARAN KEPADA SISWA PESERTA DIDIK",
      permasalahan: "siswa menunjukkan gejala kurang konsentrasi, mudah terdistraksi, dan kesulitan memusatkan perhatian saat jam belajar mandiri (indikasi inatensi)",
      solusi: "menerapkan pendekatan modifikasi perilaku (behavioral) dengan teknik token economy, serta menata lingkungan belajar minim distraksi (ecological perspective)"
    }),
    penutup: "Demikian laporan kegiatan harian ini disusun sebagai bentuk pertanggungjawaban pelaksanaan tugas pendampingan dan pengasuhan peserta didik di Sekolah Rakyat Terintegrasi 31 Palembang agar dapat dipergunakan sebagaimana mestinya.",
    tempat: "Palembang",
    tanggal: "30 Juli 2026",
    nama: "M Ardian Nugraha",
    nip: "199202042026221001",
    khususAbstrak: initialSpecial.khususAbstrak,
    khususKataKunci: initialSpecial.khususKataKunci,
    khususKajianTeori: initialSpecial.khususKajianTeori,
    khususMetodologiIlmiah: initialSpecial.khususMetodologiIlmiah,
    khususPembahasanIlmiah: initialSpecial.khususPembahasanIlmiah,
    khususReferensi: initialSpecial.khususReferensi,
    khususLatarBelakang: initialSpecial.khususLatarBelakang,
    khususDasarPelaksanaan: initialSpecial.khususDasarPelaksanaan,
    khususTujuan: initialSpecial.khususTujuan,
    khususPelaksanaan: initialSpecial.khususPelaksanaan,
    khususHasil: initialSpecial.khususHasil,
    khususKendala: initialSpecial.khususKendala,
    khususTindakLanjut: initialSpecial.khususTindakLanjut,
    khususSimpulan: initialSpecial.khususSimpulan,
    khususSaran: initialSpecial.khususSaran,
    tabelKegiatan: initialSpecial.tabelKegiatan
  };

  const applyPermensos8Migration = (rawInputs: Partial<ReportInputs>): ReportInputs => {
    const merged: ReportInputs = { ...DEFAULT_INPUTS, ...rawInputs };
    if (!rawInputs.standarTnd) {
      merged.standarTnd = "permensos_8_2022";
      merged.fontJudul = "Arial, sans-serif";
      merged.sizeJudul = "12pt";
      merged.fontIsi = "Arial, sans-serif";
      merged.sizeIsi = "12pt";
      merged.marginTop = "2cm";
      merged.marginBottom = "2.5cm";
      merged.marginLeft = "3cm";
      merged.marginRight = "2cm";
      merged.paperSize = merged.paperSize || "A4";
    }
    let hiddenJournalUnlocked = false;
    let alreadyMigratedFormal = false;
    try {
      hiddenJournalUnlocked = localStorage.getItem('peksos_hidden_journal_unlocked') === 'true';
      alreadyMigratedFormal = localStorage.getItem('peksos_formal_tnd_default_v1') === 'done';
      if (!alreadyMigratedFormal) {
        localStorage.setItem('peksos_formal_tnd_default_v1', 'done');
      }
    } catch {}

    // Default seluruh template menjadi Laporan Kerja Formal (Permensos RI No. 8 Tahun 2022)
    // Mode Jurnal / Cover Penelitian hanya aktif jika dibuka lewat switch tersembunyi
    if (!hiddenJournalUnlocked && !alreadyMigratedFormal) {
      merged.tampilkanCoverPenelitian = false;
      merged.aktifFiturJurnalIlmiah = false;
      merged.modeLaporanKhusus = false;
    } else if (!hiddenJournalUnlocked) {
      if (rawInputs.tampilkanCoverPenelitian === undefined) merged.tampilkanCoverPenelitian = false;
      if (rawInputs.aktifFiturJurnalIlmiah === undefined) merged.aktifFiturJurnalIlmiah = false;
      if (rawInputs.modeLaporanKhusus === undefined) merged.modeLaporanKhusus = false;
    }

    // Pastikan Kop Surat Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi hanya satu baris
    if (
      !merged.kopEselon1 ||
      merged.kopEselon1.trim().toUpperCase() === "SEKRETARIAT JENDERAL" ||
      merged.kopEselon1.toUpperCase().includes("PUSAT PENDIDIKAN")
    ) {
      merged.kopEselon1 = "PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI";
    }
    merged.kopEselon2 = "";
    // Kunci judul laporan agar selalu sesuai dengan judul resmi RHK
    if (merged.rhk && merged.rhk !== "custom") {
      merged.judul = getOfficialRhkTitle(merged.rhk, merged.customTitle);
    }
    return merged;
  };

  // Per-Token Isolated JSON Account State (Admin stays permanent; each payment has its own fresh JSON account)
  const [currentAccountJson, setCurrentAccountJson] = useState<TokenAccountJsonData>(() => {
    const activeSession = checkActiveTokenSession();
    const accId = getActiveAccountId(activeSession);
    return loadAccountJson(accId, DEFAULT_INPUTS, DEFAULT_OUTPUTS, {
      invoiceId: activeSession.invoiceId,
      buyerName: activeSession.buyerName,
    });
  });

  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(() => {
    const activeSession = checkActiveTokenSession();
    if (!activeSession.isValid || activeSession.isUnlimited) return false;
    const accId = getActiveAccountId(activeSession);
    const acc = loadAccountJson(accId, DEFAULT_INPUTS, DEFAULT_OUTPUTS, {
      invoiceId: activeSession.invoiceId,
      buyerName: activeSession.buyerName,
    });
    return acc.accountType === 'PAID_USER' && (!acc.tutorialCompleted || acc.isFreshAccount);
  });

  // Form Inputs State (Restored from the active account's JSON)
  const [inputs, setInputs] = useState<ReportInputs>(() => {
    return applyPermensos8Migration(currentAccountJson.inputs);
  });

  // Report Text Outputs State (Restored from the active account's JSON)
  const [outputs, setOutputs] = useState<ReportOutputs>(() => {
    return { ...DEFAULT_OUTPUTS, ...currentAccountJson.outputs };
  });

  // Archives State (Restored from the active account's JSON)
  const [archives, setArchives] = useState<ArchiveItem[]>(() => {
    return Array.isArray(currentAccountJson.archives) ? currentAccountJson.archives : [];
  });

  // Autosave State & Effect (Per-Account JSON + IndexedDB for Admin)
  const [lastAutosaveTime, setLastAutosaveTime] = useState<string | null>(() => {
    return localStorage.getItem('peksos_last_autosave_time') || null;
  });
  const [idbDraftSaved, setIdbDraftSaved] = useState<boolean>(true);

  // Load Auto-Draft from IndexedDB on initial mount ONLY for the permanent Admin account
  useEffect(() => {
    let isMounted = true;
    const accId = getActiveAccountId(tokenSession);
    if (accId !== ADMIN_ACCOUNT_ID) {
      return () => {
        isMounted = false;
      };
    }
    loadAutoDraft()
      .then((draft) => {
        if (isMounted && draft && draft.inputs && draft.outputs) {
          setInputs((prev) => applyPermensos8Migration({ ...prev, ...draft.inputs }));
          setOutputs((prev) => ({ ...prev, ...draft.outputs }));
          const timeFormatted = new Date(draft.updatedAt).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          });
          setLastAutosaveTime(timeFormatted);
        }
      })
      .catch((err) => {
        console.error('Gagal memuat Auto-Draft dari IndexedDB:', err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Real-time Debounced Auto-Save to the Active Token's Isolated JSON Account
  useEffect(() => {
    setIdbDraftSaved(false);
    const handler = setTimeout(() => {
      const accId = getActiveAccountId(tokenSession);
      setCurrentAccountJson((prevAcc) =>
        saveAccountJson(accId, prevAcc, {
          inputs,
          outputs,
          archives,
        })
      );

      const nowStr = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLastAutosaveTime(nowStr);
      setIdbDraftSaved(true);

      // Sync legacy storage & IndexedDB ONLY for the permanent Admin account
      if (accId === ADMIN_ACCOUNT_ID) {
        saveAutoDraft(inputs, outputs).catch(() => {});
        try {
          localStorage.setItem('peksos_inputs_draft', JSON.stringify(inputs));
          localStorage.setItem('peksos_outputs_draft', JSON.stringify(outputs));
          localStorage.setItem('peksos_archives', JSON.stringify(archives));
          localStorage.setItem('peksos_last_autosave_time', nowStr);
        } catch {}
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [inputs, outputs, archives, tokenSession]);

  const performAutosave = useCallback(() => {
    const accId = getActiveAccountId(tokenSession);
    setCurrentAccountJson((prevAcc) =>
      saveAccountJson(accId, prevAcc, {
        inputs,
        outputs,
        archives,
      })
    );
    const nowStr = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setLastAutosaveTime(nowStr);
    if (accId === ADMIN_ACCOUNT_ID) {
      saveAutoDraft(inputs, outputs);
      try {
        localStorage.setItem('peksos_inputs_draft', JSON.stringify(inputs));
        localStorage.setItem('peksos_outputs_draft', JSON.stringify(outputs));
        localStorage.setItem('peksos_archives', JSON.stringify(archives));
        localStorage.setItem('peksos_last_autosave_time', nowStr);
      } catch {}
    }
  }, [inputs, outputs, archives, tokenSession]);

  const handleManualDraftSave = useCallback(() => {
    performAutosave();
    showToast('Draf & konfigurasi berhasil disimpan ke JSON akun ini!', 'success');
  }, [performAutosave, showToast]);

  const handleResetDraft = useCallback(() => {
    if (
      window.confirm('Apakah Anda yakin ingin mereset formulir dan mengosongkan draf tersimpan?')
    ) {
      const accId = getActiveAccountId(tokenSession);
      if (accId === ADMIN_ACCOUNT_ID) {
        try {
          localStorage.removeItem('peksos_inputs_draft');
          localStorage.removeItem('peksos_outputs_draft');
          localStorage.removeItem('peksos_last_autosave_time');
        } catch {}
        clearAutoDraft();
      }
      setInputs(DEFAULT_INPUTS);
      setOutputs(DEFAULT_OUTPUTS);
      setLastAutosaveTime(null);
      showToast('Formulir berhasil direset ke pengaturan awal.', 'info');
    }
  }, [showToast, tokenSession]);

  const [editingArchive, setEditingArchive] = useState<ArchiveItem | null>(null);

  // Helper: Simpan otomatis ke JSON Akun Aktif setiap kali Generate
  const commitAutoJsonOnGenerate = useCallback(
    (nextInputs: ReportInputs, nextOutputs: ReportOutputs) => {
      const nowTime = new Date();
      const newReport: ArchiveItem = {
        ...nextInputs,
        ...nextOutputs,
        id: Date.now(),
        timestamp: nowTime.toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      const accId = getActiveAccountId(checkActiveTokenSession());

      setArchives((prev) => {
        const updated = [newReport, ...prev];
        setCurrentAccountJson((prevAcc) =>
          saveAccountJson(accId, prevAcc, {
            inputs: nextInputs,
            outputs: nextOutputs,
            archives: updated,
          })
        );
        if (accId === ADMIN_ACCOUNT_ID) {
          try {
            localStorage.setItem('peksos_archives', JSON.stringify(updated));
            localStorage.setItem('peksos_latest_generated_json', JSON.stringify(newReport, null, 2));
            localStorage.setItem('peksos_inputs_draft', JSON.stringify(nextInputs));
            localStorage.setItem('peksos_outputs_draft', JSON.stringify(nextOutputs));
          } catch {}
          saveAutoDraft(nextInputs, nextOutputs).catch(() => {});
        }
        return updated;
      });

      const timeFormatted = nowTime.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLastAutosaveTime(timeFormatted);

      try {
        if (localStorage.getItem('peksos_auto_download_json') === 'true') {
          downloadReportJsonFile(newReport);
        }
      } catch {}
    },
    []
  );

  const computeGenerateFingerprint = useCallback((inp: ReportInputs): string => {
    return JSON.stringify({
      rhk: inp.rhk,
      customTitle: inp.customTitle,
      dailyPreset: inp.dailyPreset,
      skenario: inp.skenario,
      judul: inp.judul,
      permasalahan: inp.permasalahan,
      solusi: inp.solusi,
      tempat: inp.tempat,
      tanggal: inp.tanggal,
      nama: inp.nama,
      nip: inp.nip,
      aktifFiturUpacara: Boolean(inp.aktifFiturUpacara),
      aktifFiturKunjungan: Boolean(inp.aktifFiturKunjungan),
      aktifFiturPelatihan: Boolean(inp.aktifFiturPelatihan),
      aktifFiturLaporanKegiatanTambahan: Boolean(inp.aktifFiturLaporanKegiatanTambahan),
      sertakanDetailSuratTugas: Boolean(inp.sertakanDetailSuratTugas),
      modeLaporanKhusus: Boolean(inp.modeLaporanKhusus),
      tampilkanCoverPenelitian: Boolean(inp.tampilkanCoverPenelitian),
      aktifFiturJurnalIlmiah: Boolean(inp.aktifFiturJurnalIlmiah),
    });
  }, []);

  const [lastGeneratedFingerprint, setLastGeneratedFingerprint] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('peksos_last_generated_fp');
      if (saved) return saved;
    } catch {}
    return '';
  });

  const [lastGeneratedAtIso, setLastGeneratedAtIso] = useState<string | null>(() => {
    try {
      return localStorage.getItem('peksos_last_generated_iso');
    } catch {
      return null;
    }
  });

  const [isDailyReminderDismissed, setIsDailyReminderDismissed] = useState<boolean>(false);
  const remindedFpRef = useRef<string>('');

  // Initialize fingerprint on very first run so clean defaults don't alarm immediately
  useEffect(() => {
    if (!lastGeneratedFingerprint) {
      const initialFp = computeGenerateFingerprint(inputs);
      setLastGeneratedFingerprint(initialFp);
      try {
        localStorage.setItem('peksos_last_generated_fp', initialFp);
      } catch {}
    }
  }, [lastGeneratedFingerprint, inputs, computeGenerateFingerprint]);

  const currentFingerprint = useMemo(
    () => computeGenerateFingerprint(inputs),
    [inputs, computeGenerateFingerprint]
  );

  const needsRegenerate = Boolean(
    lastGeneratedFingerprint && currentFingerprint !== lastGeneratedFingerprint
  );

  const hasGeneratedToday = useMemo(() => {
    const todayKey = new Date().toISOString().slice(0, 10);
    if (lastGeneratedAtIso && lastGeneratedAtIso.slice(0, 10) === todayKey) {
      return true;
    }
    return false;
  }, [lastGeneratedAtIso]);

  const lastGeneratedTimeLabel = useMemo(() => {
    if (!lastGeneratedAtIso) return null;
    try {
      return new Date(lastGeneratedAtIso).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return null;
    }
  }, [lastGeneratedAtIso]);

  const markReportGenerated = useCallback(
    (generatedInputs: ReportInputs) => {
      const fp = computeGenerateFingerprint(generatedInputs);
      const nowIso = new Date().toISOString();
      setLastGeneratedFingerprint(fp);
      setLastGeneratedAtIso(nowIso);
      remindedFpRef.current = fp;
      try {
        localStorage.setItem('peksos_last_generated_fp', fp);
        localStorage.setItem('peksos_last_generated_iso', nowIso);
      } catch {}
    },
    [computeGenerateFingerprint]
  );

  // Idle edit reminder & browser tab indicator so user doesn't forget to generate
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const baseTitle = document.title.replace(/^\(Belum Generate\)\s*/i, '');
      document.title = needsRegenerate ? `(Belum Generate) ${baseTitle}` : baseTitle;
    }

    if (!isLoggedIn || !needsRegenerate) return;
    if (remindedFpRef.current === currentFingerprint) return;

    const timer = setTimeout(() => {
      remindedFpRef.current = currentFingerprint;
      showToast(
        '⏰ Pengingat: Data laporan telah diubah — jangan lupa klik Generate Laporan agar dokumen & nomor surat terbarui!',
        'info'
      );
    }, 18000);

    return () => clearTimeout(timer);
  }, [isLoggedIn, needsRegenerate, currentFingerprint, showToast]);

  // Sync Outputs whenever basic inputs change if user hasn't customized outputs manually
  const generateReportText = useCallback((overrideInputs?: ReportInputs) => {
    const hasValidOverride =
      overrideInputs &&
      typeof overrideInputs === 'object' &&
      'permasalahan' in overrideInputs &&
      'solusi' in overrideInputs;
    const sourceInputs = hasValidOverride ? overrideInputs : inputs;

    if (!sourceInputs.permasalahan || !sourceInputs.solusi) {
      showToast("Harap isi permasalahan dan solusi terlebih dahulu!", "error");
      return;
    }

    // 0. Periksa dan potong 1 kuota generate laporan dari token (Rp 25.000 = 25 Generate)
    const quotaCheck = consumeGenerateQuota();
    setTokenSession(checkActiveTokenSession());
    if (!quotaCheck.allowed) {
      const msg =
        quotaCheck.message ||
        "Kuota 25x Generate Laporan Anda telah habis! Silakan bayar Rp 25.000 untuk mendapat 25 generate laporan lagi.";
      setExhaustedMessage(msg);
      setIsLoggedIn(false);
      showToast(msg, "error");
      return;
    }

    // 1. Otomatis ganti / naikkan Nomor Surat setiap Generate
    const { nextNomorSurat, nextNomorSuratTugas } = incrementAndFormatNomorSurat(sourceInputs);
    const resolvedSubtitle = getSelectedProblemSubtitle(sourceInputs);
    const updatedInputs: ReportInputs = {
      ...sourceInputs,
      subJudulPermasalahan: resolvedSubtitle,
      nomorSurat: nextNomorSurat,
      ...(sourceInputs.sertakanDetailSuratTugas ? { nomorSuratTugas: nextNomorSuratTugas } : {}),
      ...(sourceInputs.aktifFiturLaporanKegiatanTambahan &&
      (!sourceInputs.laporanKegiatanTambahanRows || sourceInputs.laporanKegiatanTambahanRows.length === 0)
        ? { laporanKegiatanTambahanRows: buildDefaultLaporanKegiatanRows(sourceInputs) }
        : {})
    };
    setInputs(updatedInputs);

    const judul =
      updatedInputs.rhk && updatedInputs.rhk !== 'custom'
        ? getOfficialRhkTitle(updatedInputs.rhk, updatedInputs.customTitle)
        : updatedInputs.customTitle?.trim().toUpperCase() || updatedInputs.judul.trim();

    // Mesin Parafrase & Basis Pengetahuan Kemensos RI (>50.000.000 variasi terstruktur anti-duplikat)
    const paraphrased = generateParaphrasedFormalReport(updatedInputs);

    const baseOutputs: ReportOutputs = {
      judul,
      subJudulPermasalahan: resolvedSubtitle,
      umum: paraphrased.umum,
      maksud: paraphrased.maksud,
      tujuan: paraphrased.tujuan,
      ruang: paraphrased.ruang,
      dasar: paraphrased.dasarIntro || DEFAULT_DASAR_HUKUM,
      kegiatan: paraphrased.kegiatan,
      hasil: paraphrased.hasil,
      simpulan: paraphrased.simpulan,
      saran: paraphrased.saran,
      rekomendasi: paraphrased.rekomendasi,
      penutup: paraphrased.penutup,
      tempat: updatedInputs.tempat,
      tanggal: updatedInputs.tanggal,
      nama: updatedInputs.nama,
      nip: updatedInputs.nip
    };

    // Sync Laporan Khusus & Jurnal Ilmiah alternative fields & Tabel Kegiatan
    const specialGen = buildSpecialReportFromProblem(updatedInputs);
    const finalOutputs: ReportOutputs = {
      ...baseOutputs,
      khususAbstrak: paraphrased.khususAbstrak || specialGen.khususAbstrak,
      khususKataKunci: specialGen.khususKataKunci,
      khususKajianTeori: specialGen.khususKajianTeori,
      khususMetodologiIlmiah: paraphrased.khususMetodologiIlmiah || specialGen.khususMetodologiIlmiah,
      khususPembahasanIlmiah: paraphrased.khususPembahasanIlmiah || specialGen.khususPembahasanIlmiah,
      khususReferensi: specialGen.khususReferensi,
      khususLatarBelakang: paraphrased.khususLatarBelakang || specialGen.khususLatarBelakang,
      khususDasarPelaksanaan: specialGen.khususDasarPelaksanaan,
      khususTujuan: paraphrased.khususTujuan || specialGen.khususTujuan,
      khususPelaksanaan: paraphrased.khususPelaksanaan || specialGen.khususPelaksanaan,
      khususHasil: paraphrased.khususHasil || specialGen.khususHasil,
      khususKendala: paraphrased.khususKendala || specialGen.khususKendala,
      khususTindakLanjut: paraphrased.khususTindakLanjut || specialGen.khususTindakLanjut,
      khususSimpulan: paraphrased.khususSimpulan || specialGen.khususSimpulan,
      khususSaran: paraphrased.khususSaran || specialGen.khususSaran,
      tabelKegiatan:
        Array.isArray(paraphrased.tabelKegiatan) && paraphrased.tabelKegiatan.length > 0
          ? paraphrased.tabelKegiatan
          : specialGen.tabelKegiatan
    };

    setOutputs(finalOutputs);
    commitAutoJsonOnGenerate(updatedInputs, finalOutputs);
    markReportGenerated(updatedInputs);

    const quotaInfo = quotaCheck.isUnlimited
      ? "Kuota: Unlimited (Admin)"
      : `Sisa Kuota: ${quotaCheck.remaining}/${quotaCheck.total} Generate`;
    showToast(
      `Laporan RHK ${updatedInputs.rhk === 'custom' ? 'Custom' : updatedInputs.rhk} di-generate! No. Surat: ${nextNomorSurat} · ${quotaInfo}`,
      "success"
    );
  }, [inputs, showToast, commitAutoJsonOnGenerate, markReportGenerated]);

  // AI Generation via Gemini API (/api/generate-ai)
  const generateAI = useCallback(async () => {
    if (!inputs.permasalahan || !inputs.solusi) {
      showToast("Harap isi permasalahan dan solusi terlebih dahulu!", "error");
      return;
    }

    if (isActuallyOffline) {
      showToast("⚡ Mode Offline Aktif: Menyusun narasi menggunakan Mesin Penyusun Lokal.", "info");
      generateReportText();
      return;
    }

    const quotaCheck = consumeGenerateQuota();
    setTokenSession(checkActiveTokenSession());
    if (!quotaCheck.allowed) {
      const msg =
        quotaCheck.message ||
        "Kuota 25x Generate Laporan Anda telah habis! Silakan bayar Rp 25.000 untuk mendapat 25 generate laporan lagi.";
      setExhaustedMessage(msg);
      setIsLoggedIn(false);
      showToast(msg, "error");
      return;
    }

    setIsAiGenerating(true);
    try {
      const res = await fetch("/api/generate-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rhk: inputs.rhk,
          judul: inputs.judul,
          permasalahan: inputs.permasalahan,
          solusi: inputs.solusi,
          tanggal: inputs.tanggal
        })
      });

      if (!res.ok) {
        throw new Error("Respon server gagal");
      }

      const data = await res.json();

      // Otomatis naikkan Nomor Surat & Simpan JSON saat AI selesai generate (kunci judul RHK)
      const { nextNomorSurat, nextNomorSuratTugas } = incrementAndFormatNomorSurat(inputs);
      const lockedAiJudul =
        inputs.rhk && inputs.rhk !== 'custom'
          ? getOfficialRhkTitle(inputs.rhk, inputs.customTitle)
          : inputs.customTitle?.trim().toUpperCase() || inputs.judul.trim();
      const resolvedAiSubtitle = getSelectedProblemSubtitle(inputs);
      const updatedInputs: ReportInputs = {
        ...inputs,
        judul: lockedAiJudul,
        subJudulPermasalahan: resolvedAiSubtitle,
        nomorSurat: nextNomorSurat,
        ...(inputs.sertakanDetailSuratTugas ? { nomorSuratTugas: nextNomorSuratTugas } : {})
      };
      setInputs(updatedInputs);

      const localSpecial = buildSpecialReportFromProblem(updatedInputs);
      const finalOutputs: ReportOutputs = {
        ...outputs,
        judul: lockedAiJudul,
        subJudulPermasalahan: resolvedAiSubtitle,
        umum: data.umum || outputs.umum,
        maksud: data.maksud || outputs.maksud,
        tujuan: data.tujuan || outputs.tujuan,
        ruang: data.ruang || outputs.ruang,
        kegiatan: data.kegiatan || outputs.kegiatan,
        hasil: data.hasil || outputs.hasil,
        simpulan: data.simpulan || outputs.simpulan,
        saran: data.saran || outputs.saran,
        rekomendasi: data.rekomendasi || outputs.rekomendasi,
        penutup: data.penutup || outputs.penutup,
        khususAbstrak: data.khususAbstrak || localSpecial.khususAbstrak,
        khususKataKunci: data.khususKataKunci || localSpecial.khususKataKunci,
        khususKajianTeori: data.khususKajianTeori || localSpecial.khususKajianTeori,
        khususMetodologiIlmiah: data.khususMetodologiIlmiah || localSpecial.khususMetodologiIlmiah,
        khususPembahasanIlmiah: data.khususPembahasanIlmiah || localSpecial.khususPembahasanIlmiah,
        khususReferensi: localSpecial.khususReferensi,
        khususLatarBelakang: data.khususLatarBelakang || localSpecial.khususLatarBelakang,
        khususDasarPelaksanaan: localSpecial.khususDasarPelaksanaan,
        khususTujuan: data.khususTujuan || localSpecial.khususTujuan,
        khususPelaksanaan: data.khususPelaksanaan || localSpecial.khususPelaksanaan,
        khususHasil: data.khususHasil || localSpecial.khususHasil,
        khususKendala: data.khususKendala || localSpecial.khususKendala,
        khususTindakLanjut: data.khususTindakLanjut || localSpecial.khususTindakLanjut,
        khususSimpulan: data.khususSimpulan || localSpecial.khususSimpulan,
        khususSaran: data.khususSaran || localSpecial.khususSaran,
        tabelKegiatan:
          Array.isArray(data.tabelKegiatan) && data.tabelKegiatan.length > 0
            ? data.tabelKegiatan
            : localSpecial.tabelKegiatan,
        tempat: updatedInputs.tempat,
        tanggal: updatedInputs.tanggal,
        nama: updatedInputs.nama,
        nip: updatedInputs.nip
      };

      setOutputs(finalOutputs);
      commitAutoJsonOnGenerate(updatedInputs, finalOutputs);
      markReportGenerated(updatedInputs);

      const quotaInfo = quotaCheck.isUnlimited
        ? "Kuota: Unlimited (Admin)"
        : `Sisa Kuota: ${quotaCheck.remaining}/${quotaCheck.total} Generate`;
      showToast(
        `✨ AI menyusun laporan! No. Surat: ${nextNomorSurat} · ${quotaInfo} · JSON tersimpan.`,
        "success"
      );
    } catch (err: any) {
      console.error(err);
      generateReportText();
    } finally {
      setIsAiGenerating(false);
    }
  }, [inputs, outputs, showToast, generateReportText, isActuallyOffline, commitAutoJsonOnGenerate, markReportGenerated]);

  // Fitur Tulis Masalah -> AI Buat Laporan Sesuai Masalah & Penyelesaian (Seluruh RHK)
  const generateFromProblem = useCallback(
    async (problemText: string, enableSpecialMode?: boolean) => {
      const rawMasalah = (problemText || inputs.permasalahan || "").trim();
      if (!rawMasalah) {
        showToast("Harap tulis deskripsi masalah terlebih dahulu!", "error");
        return;
      }

      // 0. Periksa dan potong 1 kuota generate laporan dari token (Rp 25.000 = 25 Generate)
      const quotaCheck = consumeGenerateQuota();
      setTokenSession(checkActiveTokenSession());
      if (!quotaCheck.allowed) {
        const msg =
          quotaCheck.message ||
          "Kuota 25x Generate Laporan Anda telah habis! Silakan bayar Rp 25.000 untuk mendapat 25 generate laporan lagi.";
        setExhaustedMessage(msg);
        setIsLoggedIn(false);
        showToast(msg, "error");
        return;
      }

      // 1. Otomatis naikkan Nomor Surat setiap Generate
      const { nextNomorSurat, nextNomorSuratTugas } = incrementAndFormatNomorSurat(inputs);

      // 2. Build instant high-precision baseline (diagnoses RHK 1-6, Peksos solution, A-G, and table)
      const localSpecial = buildSpecialReportFromProblem(
        { ...inputs, nomorSurat: nextNomorSurat },
        rawMasalah
      );
      const lockedBaselineJudul = getOfficialRhkTitle(localSpecial.recommendedRhk, inputs.customTitle);

      const resolvedProblemSubtitle = getSelectedProblemSubtitle({
        ...inputs,
        rhk: localSpecial.recommendedRhk,
        skenario: '',
        dailyPreset: '',
        subJudulPermasalahan: '',
        permasalahan: localSpecial.permasalahan,
      });

      const baselineInputs: ReportInputs = {
        ...inputs,
        nomorSurat: nextNomorSurat,
        ...(inputs.sertakanDetailSuratTugas ? { nomorSuratTugas: nextNomorSuratTugas } : {}),
        rhk: localSpecial.recommendedRhk,
        skenario: "",
        judul: lockedBaselineJudul,
        subJudulPermasalahan: resolvedProblemSubtitle,
        permasalahan: localSpecial.permasalahan,
        solusi: localSpecial.solusi,
        modeLaporanKhusus:
          enableSpecialMode !== undefined ? enableSpecialMode : inputs.modeLaporanKhusus
      };

      const baselineOutputs: ReportOutputs = {
        ...outputs,
        judul: lockedBaselineJudul,
        subJudulPermasalahan: resolvedProblemSubtitle,
        umum: localSpecial.umum,
        maksud: localSpecial.maksud,
        tujuan: localSpecial.tujuan,
        ruang: localSpecial.ruang,
        dasar: outputs.dasar || DEFAULT_DASAR_HUKUM,
        kegiatan: localSpecial.kegiatan,
        hasil: localSpecial.hasil,
        simpulan: localSpecial.simpulan,
        saran: localSpecial.saran,
        rekomendasi: localSpecial.rekomendasi,
        penutup: localSpecial.penutup,
        khususAbstrak: localSpecial.khususAbstrak,
        khususKataKunci: localSpecial.khususKataKunci,
        khususKajianTeori: localSpecial.khususKajianTeori,
        khususMetodologiIlmiah: localSpecial.khususMetodologiIlmiah,
        khususPembahasanIlmiah: localSpecial.khususPembahasanIlmiah,
        khususReferensi: localSpecial.khususReferensi,
        khususLatarBelakang: localSpecial.khususLatarBelakang,
        khususDasarPelaksanaan: localSpecial.khususDasarPelaksanaan,
        khususTujuan: localSpecial.khususTujuan,
        khususPelaksanaan: localSpecial.khususPelaksanaan,
        khususHasil: localSpecial.khususHasil,
        khususKendala: localSpecial.khususKendala,
        khususTindakLanjut: localSpecial.khususTindakLanjut,
        khususSimpulan: localSpecial.khususSimpulan,
        khususSaran: localSpecial.khususSaran,
        tabelKegiatan: localSpecial.tabelKegiatan,
        tempat: inputs.tempat,
        tanggal: inputs.tanggal,
        nama: inputs.nama,
        nip: inputs.nip
      };

      setInputs(baselineInputs);
      setOutputs(baselineOutputs);

      if (isActuallyOffline) {
        commitAutoJsonOnGenerate(baselineInputs, baselineOutputs);
        markReportGenerated(baselineInputs);
        showToast(
          `✨ Laporan RHK ${localSpecial.recommendedRhk} disusun! No. Surat: ${nextNomorSurat} · Data JSON tersimpan otomatis.`,
          "success"
        );
        return;
      }

      setIsAiGenerating(true);
      try {
        const res = await fetch("/api/generate-from-problem", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            masalah: rawMasalah,
            rhk: localSpecial.recommendedRhk,
            tanggal: inputs.tanggal,
            tempat: inputs.tempat
          })
        });

        if (!res.ok) {
          throw new Error("Server AI fallback");
        }

        const data = await res.json();
        const resolvedRhk = String(data.rhk || data.recommendedRhk || localSpecial.recommendedRhk);
        // Kunci judul agar selalu sesuai dengan judul resmi RHKnya (jangan diubah)
        const resolvedJudul = getOfficialRhkTitle(resolvedRhk, inputs.customTitle);
        const resolvedSolusi = data.solusi || localSpecial.solusi;

        const finalInputs: ReportInputs = {
          ...baselineInputs,
          rhk: resolvedRhk,
          judul: resolvedJudul,
          permasalahan: data.permasalahan || localSpecial.permasalahan,
          solusi: resolvedSolusi,
          modeLaporanKhusus:
            enableSpecialMode !== undefined ? enableSpecialMode : baselineInputs.modeLaporanKhusus
        };

        const finalOutputs: ReportOutputs = {
          ...baselineOutputs,
          judul: resolvedJudul,
          umum: data.umum || localSpecial.umum,
          maksud: data.maksud || localSpecial.maksud,
          tujuan: data.tujuan || localSpecial.tujuan,
          ruang: data.ruang || localSpecial.ruang,
          kegiatan: data.kegiatan || localSpecial.kegiatan,
          hasil: data.hasil || localSpecial.hasil,
          simpulan: data.simpulan || localSpecial.simpulan,
          saran: data.saran || localSpecial.saran,
          rekomendasi: data.rekomendasi || localSpecial.rekomendasi,
          penutup: data.penutup || localSpecial.penutup,
          khususAbstrak: data.khususAbstrak || localSpecial.khususAbstrak,
          khususKataKunci: data.khususKataKunci || localSpecial.khususKataKunci,
          khususKajianTeori: data.khususKajianTeori || localSpecial.khususKajianTeori,
          khususMetodologiIlmiah: data.khususMetodologiIlmiah || localSpecial.khususMetodologiIlmiah,
          khususPembahasanIlmiah: data.khususPembahasanIlmiah || localSpecial.khususPembahasanIlmiah,
          khususReferensi: localSpecial.khususReferensi,
          khususLatarBelakang: data.khususLatarBelakang || localSpecial.khususLatarBelakang,
          khususDasarPelaksanaan: localSpecial.khususDasarPelaksanaan,
          khususTujuan: data.khususTujuan || localSpecial.khususTujuan,
          khususPelaksanaan: data.khususPelaksanaan || localSpecial.khususPelaksanaan,
          khususHasil: data.khususHasil || localSpecial.khususHasil,
          khususKendala: data.khususKendala || localSpecial.khususKendala,
          khususTindakLanjut: data.khususTindakLanjut || localSpecial.khususTindakLanjut,
          khususSimpulan: data.khususSimpulan || localSpecial.khususSimpulan,
          khususSaran: data.khususSaran || localSpecial.khususSaran,
          tabelKegiatan:
            Array.isArray(data.tabelKegiatan) && data.tabelKegiatan.length > 0
              ? data.tabelKegiatan
              : localSpecial.tabelKegiatan,
          tempat: inputs.tempat,
          tanggal: inputs.tanggal,
          nama: inputs.nama,
          nip: inputs.nip
        };

        setInputs(finalInputs);
        setOutputs(finalOutputs);
        commitAutoJsonOnGenerate(finalInputs, finalOutputs);
        markReportGenerated(finalInputs);

        const quotaInfo = quotaCheck.isUnlimited
          ? "Kuota: Unlimited (Admin)"
          : `Sisa Kuota: ${quotaCheck.remaining}/${quotaCheck.total} Generate`;
        showToast(
          `✨ AI menyusun RHK ${resolvedRhk}! No. Surat: ${nextNomorSurat} · ${quotaInfo}`,
          "success"
        );
      } catch {
        commitAutoJsonOnGenerate(baselineInputs, baselineOutputs);
        markReportGenerated(baselineInputs);
        const quotaInfo = quotaCheck.isUnlimited
          ? "Kuota: Unlimited (Admin)"
          : `Sisa Kuota: ${quotaCheck.remaining}/${quotaCheck.total} Generate`;
        showToast(
          `✨ Laporan RHK ${localSpecial.recommendedRhk} disusun! No. Surat: ${nextNomorSurat} · ${quotaInfo}`,
          "success"
        );
      } finally {
        setIsAiGenerating(false);
      }
    },
    [inputs, outputs, isActuallyOffline, showToast, commitAutoJsonOnGenerate, markReportGenerated]
  );

  // Archives Persistence (safe fallback if unlimited photos exceed localStorage quota)
  useEffect(() => {
    try {
      localStorage.setItem('peksos_archives', JSON.stringify(archives));
    } catch (err) {
      console.warn("localStorage penuh saat menyimpan arsip, mencoba menyimpan versi ringkas:", err);
      try {
        const lightweight = archives.slice(0, 30).map((a) => ({
          ...a,
          laporanKegiatanTambahanRows: Array.isArray(a.laporanKegiatanTambahanRows)
            ? a.laporanKegiatanTambahanRows.map((r) => ({ ...r, fotos: r.fotos.slice(0, 2) }))
            : a.laporanKegiatanTambahanRows,
        }));
        localStorage.setItem('peksos_archives', JSON.stringify(lightweight));
      } catch {}
    }
  }, [archives]);

  const saveToArchive = useCallback(() => {
    const newReport: ArchiveItem = {
      ...inputs,
      ...outputs,
      id: Date.now(),
      timestamp: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setArchives((prev) => [newReport, ...prev]);
    showToast("Laporan beserta format font & spasi berhasil disimpan ke Arsip!", "success");
  }, [inputs, outputs, showToast]);

  const handleExportArchivesJson = useCallback(() => {
    if (archives.length === 0) {
      showToast("Belum ada arsip laporan untuk diexport.", "warning");
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(archives, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    const dateStr = new Date().toISOString().slice(0, 10);
    downloadAnchor.setAttribute("download", `Backup_Arsip_eKinerja_SekolahRakyat_${dateStr}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast(`Berhasil mengexport ${archives.length} arsip laporan ke file JSON!`, "success");
  }, [archives, showToast]);

  const handleImportArchivesJson = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const imported = JSON.parse(content);
        if (Array.isArray(imported)) {
          setArchives((prev) => {
            const existingIds = new Set(prev.map((a) => a.id));
            const newItems = imported.filter((a) => a && a.id && !existingIds.has(a.id));
            return [...newItems, ...prev];
          });
          showToast(`Berhasil mengimpor ${imported.length} arsip dari file JSON!`, "success");
        } else {
          showToast("Format file JSON tidak valid (harus berupa daftar arsip).", "error");
        }
      } catch (err) {
        console.error(err);
        showToast("Gagal membaca file JSON backup.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }, [showToast]);

  const loadArchive = useCallback((id: number) => {
    const item = archives.find((a) => a.id === id);
    if (!item) return;

    const fallbackSpecial = buildSpecialReportFromProblem(item, item.permasalahan);

    setInputs((prev) => {
      const loadedInputs: ReportInputs = {
        ...prev,
        rhk: item.rhk || "1",
        customTitle: item.customTitle || "",
        dailyPreset: item.dailyPreset || "",
        skenario: item.skenario || "",
        judul: item.judul || "",
        subJudulPermasalahan: item.subJudulPermasalahan || getSelectedProblemSubtitle(item),
        permasalahan: item.permasalahan || "",
        solusi: item.solusi || "",
        fontJudul: item.fontJudul || "'Times New Roman', Times, serif",
        sizeJudul: item.sizeJudul || "18pt",
        fontIsi: item.fontIsi || "'Times New Roman', Times, serif",
        sizeIsi: item.sizeIsi || "12pt",
        lineHeight: item.lineHeight || "1.5",
        paragraphSpacing: item.paragraphSpacing || "0.5rem",
        tempat: item.tempat || "Palembang",
        tanggal: item.tanggal || "",
        tanggalPicker: item.tanggalPicker || "",
        nama: item.nama || "",
        nip: item.nip || "",
        modeLaporanKhusus: Boolean(item.modeLaporanKhusus),
        aktifFiturLaporanKegiatanTambahan: Boolean(item.aktifFiturLaporanKegiatanTambahan),
        laporanKegiatanTambahanRows: Array.isArray(item.laporanKegiatanTambahanRows)
          ? item.laporanKegiatanTambahanRows
          : [],
        logoSrc: item.logoSrc || prev.logoSrc || "",
        ttdSrc: item.ttdSrc || "",
        foto1Src: item.foto1Src || "",
        foto2Src: item.foto2Src || "",
        foto1Caption: item.foto1Caption || "Foto 1. Pelaksanaan Kegiatan",
        foto2Caption: item.foto2Caption || "Foto 2. Kondisi Lapangan",
        skalaFotoLaporan: item.skalaFotoLaporan || 100,
        skalaFotoDokumentasi: item.skalaFotoDokumentasi || 100,
        foto1Scale: item.foto1Scale,
        foto2Scale: item.foto2Scale,
        fotoDokumentasiTambahan: Array.isArray(item.fotoDokumentasiTambahan)
          ? item.fotoDokumentasiTambahan
          : [],
        tampilkanNomorHalaman: item.tampilkanNomorHalaman !== undefined ? item.tampilkanNomorHalaman : true,
        formatNomorHalaman: item.formatNomorHalaman || "- {n} -"
      };
      const fp = computeGenerateFingerprint(loadedInputs);
      setLastGeneratedFingerprint(fp);
      remindedFpRef.current = fp;
      return loadedInputs;
    });

    setOutputs({
      judul: item.judul || "",
      subJudulPermasalahan: item.subJudulPermasalahan || getSelectedProblemSubtitle(item),
      umum: item.umum || "",
      maksud: item.maksud || "",
      tujuan: item.tujuan || "",
      ruang: item.ruang || "",
      dasar: item.dasar || DEFAULT_DASAR_HUKUM,
      kegiatan: item.kegiatan || "",
      hasil: item.hasil || "",
      simpulan: item.simpulan || "",
      saran: item.saran || "",
      rekomendasi: item.rekomendasi || "1. Merekomendasikan pendampingan individual secara terprogram oleh Wali Asuh.\n2. Evaluasi rutin perkembangan perilaku peserta didik.",
      penutup: item.penutup || "",
      tempat: item.tempat || "",
      tanggal: item.tanggal || "",
      nama: item.nama || "",
      nip: item.nip || "",
      khususLatarBelakang: item.khususLatarBelakang || fallbackSpecial.khususLatarBelakang,
      khususDasarPelaksanaan: item.khususDasarPelaksanaan || fallbackSpecial.khususDasarPelaksanaan,
      khususTujuan: item.khususTujuan || fallbackSpecial.khususTujuan,
      khususPelaksanaan: item.khususPelaksanaan || fallbackSpecial.khususPelaksanaan,
      khususHasil: item.khususHasil || fallbackSpecial.khususHasil,
      khususKendala: item.khususKendala || fallbackSpecial.khususKendala,
      khususTindakLanjut: item.khususTindakLanjut || fallbackSpecial.khususTindakLanjut,
      khususSimpulan: item.khususSimpulan || fallbackSpecial.khususSimpulan,
      khususSaran: item.khususSaran || fallbackSpecial.khususSaran,
      tabelKegiatan:
        Array.isArray(item.tabelKegiatan) && item.tabelKegiatan.length > 0
          ? item.tabelKegiatan
          : fallbackSpecial.tabelKegiatan
    });

    showToast("Arsip laporan berhasil dimuat!", "success");
  }, [archives, showToast, computeGenerateFingerprint]);

  const openEditArchive = (id: number) => {
    const item = archives.find((a) => a.id === id);
    if (item) {
      setEditingArchive(item);
    }
  };

  const saveArchiveEdit = (updatedItem: ArchiveItem) => {
    const paraphrased = generateParaphrasedFormalReport(updatedItem);

    const recalculatedItem: ArchiveItem = {
      ...updatedItem,
      umum: updatedItem.umum || paraphrased.umum,
      maksud: updatedItem.maksud || paraphrased.maksud,
      tujuan: updatedItem.tujuan || paraphrased.tujuan,
      ruang: updatedItem.ruang || paraphrased.ruang,
      kegiatan: updatedItem.kegiatan || paraphrased.kegiatan,
      hasil: updatedItem.hasil || paraphrased.hasil,
      simpulan: updatedItem.simpulan || paraphrased.simpulan,
      saran: updatedItem.saran || paraphrased.saran,
      rekomendasi: updatedItem.rekomendasi || paraphrased.rekomendasi,
      penutup: updatedItem.penutup || paraphrased.penutup
    };

    setArchives((prev) => prev.map((a) => (a.id === updatedItem.id ? recalculatedItem : a)));
    setEditingArchive(null);
    showToast("Perubahan arsip berhasil disimpan!", "success");
  };

  const deleteArchive = (id: number) => {
    setArchives((prev) => prev.filter((a) => a.id !== id));
    showToast("Arsip laporan telah dihapus.", "info");
  };

  const getPdfFileName = useCallback(() => {
    // Bersihkan Nama Pegawai
    const cleanNama = (inputs.nama || 'M_Ardian_Nugraha')
      .trim()
      .replace(/[,.]/g, '')
      .replace(/[^a-zA-Z0-9_\-\s]/g, '')
      .replace(/\s+/g, '_');

    // Tanggal & Bulan
    let rawTanggal = (inputs.tanggal || '').trim();
    if (!rawTanggal && inputs.tanggalPicker) {
      const d = new Date(inputs.tanggalPicker);
      if (!isNaN(d.getTime())) {
        const months = [
          'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
          'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        rawTanggal = `${d.getDate()}_${months[d.getMonth()]}_${d.getFullYear()}`;
      }
    }
    if (!rawTanggal) {
      rawTanggal = '30_Juli_2026';
    }
    const cleanTanggalBulan = rawTanggal
      .replace(/[^a-zA-Z0-9_\-\s]/g, '')
      .trim()
      .replace(/\s+/g, '_');

    // Nama SKP / RHK
    const selectedRhkObj = RHK_DATA[inputs.rhk];
    const rawNamaSkp = inputs.customTitle || selectedRhkObj?.judul || inputs.judul || outputs.judul || `SKP_RHK_${inputs.rhk || '1'}`;
    const cleanNamaSkp = rawNamaSkp
      .trim()
      .replace(/[^a-zA-Z0-9_\-\s]/g, '')
      .replace(/\s+/g, '_')
      .slice(0, 80);

    // Format file PDF: [Nama]_[Tanggal_Bulan]_[Nama_SKP]
    return `${cleanNama}_${cleanTanggalBulan}_${cleanNamaSkp}`;
  }, [inputs.nama, inputs.tanggal, inputs.tanggalPicker, inputs.rhk, inputs.customTitle, inputs.judul, outputs.judul]);

  const handlePrint = useCallback(() => {
    if (needsRegenerate) {
      showToast('⏰ Pengingat: Ada perubahan data/RHK yang belum di-generate. Klik Generate agar isi terbaru ikut tercetak!', 'info');
    }
    const triggerPrint = () => {
      const originalTitle = document.title;
      const pdfFileName = getPdfFileName();
      document.title = pdfFileName;

      window.print();

      // Kembalikan judul dokumen asli setelah dialog cetak dipanggil
      setTimeout(() => {
        document.title = originalTitle;
      }, 1000);
    };

    if (activeView !== 'editor') {
      setActiveView('editor');
      setTimeout(triggerPrint, 250);
    } else {
      triggerPrint();
    }
  }, [getPdfFileName, activeView, needsRegenerate, showToast]);

  const handleExportDocx = useCallback(async () => {
    if (needsRegenerate) {
      showToast('⏰ Pengingat: Ada perubahan data/RHK yang belum di-generate. Klik Generate agar Word berisi pembaruan terbaru!', 'info');
    }
    setIsExportingDocx(true);
    try {
      const { exportReportToDocx } = await import('./utils/exportDocx');
      await exportReportToDocx(inputs, outputs);
      showToast("Dokumen .docx berhasil diunduh! Siap diedit di Microsoft Word.", "success");
    } catch (err) {
      console.error("Gagal mengekspor .docx:", err);
      showToast("Gagal mengunduh dokumen .docx. Silakan coba lagi.", "error");
    } finally {
      setIsExportingDocx(false);
    }
  }, [inputs, outputs, showToast, needsRegenerate]);

  const handleSaveGoogleSheet = useCallback(async () => {
    if (isActuallyOffline) {
      showToast("⚡ Anda sedang dalam Mode Offline. Sambungkan internet untuk ekspor ke Google Sheet.", "info");
      return;
    }

    setIsSavingSheet(true);
    try {
      const result = await saveToGoogleSheet(inputs, outputs, sheetUrl);
      if (result.success) {
        showToast("📊 " + result.message, "success");
      } else {
        showToast("❌ " + result.message, "error");
      }
    } catch (err: any) {
      console.error("Gagal menyimpan ke Google Sheet:", err);
      showToast("❌ Gagal mengirim data ke Google Sheet. Periksa koneksi internet.", "error");
    } finally {
      setIsSavingSheet(false);
    }
  }, [inputs, outputs, sheetUrl, showToast, isActuallyOffline]);

  const handleExportArchivesToGoogleSheet = useCallback(async (archiveIds: number[]) => {
    if (isActuallyOffline) {
      showToast("⚡ Anda sedang dalam Mode Offline. Sambungkan internet untuk ekspor ke Google Sheet.", "info");
      return;
    }

    if (!archiveIds || archiveIds.length === 0) {
      showToast("Pilih setidaknya satu arsip untuk diekspor ke Google Sheet.", "info");
      return;
    }
    const selected = archives.filter((a) => archiveIds.includes(a.id));
    if (selected.length === 0) return;

    setIsSavingSheet(true);
    try {
      const result = await saveMultipleArchivesToGoogleSheet(selected, sheetUrl);
      showToast(`📊 ${result.message}`, result.failCount === 0 ? "success" : "info");
    } catch (err: any) {
      console.error("Gagal mengekspor arsip ke Google Sheet:", err);
      showToast("❌ Gagal mengirim data arsip ke Google Sheet.", "error");
    } finally {
      setIsSavingSheet(false);
    }
  }, [archives, sheetUrl, showToast, isActuallyOffline]);

  const handleExportSingleArchiveToGoogleSheet = useCallback(async (archiveId: number) => {
    if (isActuallyOffline) {
      showToast("⚡ Anda sedang dalam Mode Offline. Sambungkan internet untuk ekspor ke Google Sheet.", "info");
      return;
    }

    const archive = archives.find((a) => a.id === archiveId);
    if (!archive) return;

    setIsSavingSheet(true);
    try {
      const result = await saveArchiveToGoogleSheet(archive, sheetUrl);
      if (result.success) {
        showToast(`📊 Arsip "${(archive.judul || 'Laporan').substring(0, 30)}" tersimpan di Google Sheet!`, "success");
      } else {
        showToast("❌ " + result.message, "error");
      }
    } catch (err: any) {
      console.error("Gagal mengirim arsip ke Google Sheet:", err);
      showToast("❌ Gagal mengirim arsip ke Google Sheet.", "error");
    } finally {
      setIsSavingSheet(false);
    }
  }, [archives, sheetUrl, showToast, isActuallyOffline]);

  const handleSelectPustakaTemplate = useCallback((tpl: {
    rhk: string;
    judul: string;
    permasalahan: string;
    solusi: string;
    skenario?: string;
    dailyPreset?: string;
  }) => {
    const resolvedJudul =
      tpl.rhk && tpl.rhk !== 'custom'
        ? getOfficialRhkTitle(tpl.rhk, inputs.customTitle)
        : tpl.judul;
    const baseNext: ReportInputs = {
      ...inputs,
      rhk: tpl.rhk,
      judul: resolvedJudul,
      subJudulPermasalahan: '',
      permasalahan: tpl.permasalahan,
      solusi: tpl.solusi,
      skenario: tpl.skenario || '',
      dailyPreset: tpl.dailyPreset || ''
    };
    baseNext.subJudulPermasalahan = getSelectedProblemSubtitle(baseNext);
    setInputs(baseNext);
    generateReportText(baseNext);
  }, [inputs, generateReportText]);

  const handleGenerateQr = useCallback(async () => {
    const qrDataUrl = await generateDigitalSignatureQr(inputs.nama, inputs.nip, inputs.tanggal);
    if (qrDataUrl) {
      setInputs((prev) => ({ ...prev, qrCodeSrc: qrDataUrl }));
      showToast("Tanda tangan digital QR Code berhasil dibuat!", "success");
    }
  }, [inputs.nama, inputs.nip, inputs.tanggal, showToast]);

  // Auto-generate QR code if empty on mount or when name/NIP changes
  useEffect(() => {
    if (!inputs.qrCodeSrc) {
      generateDigitalSignatureQr(inputs.nama, inputs.nip, inputs.tanggal).then((qr) => {
        if (qr) {
          setInputs((prev) => ({ ...prev, qrCodeSrc: qr }));
        }
      });
    }
  }, [inputs.nama, inputs.nip, inputs.tanggal, inputs.qrCodeSrc]);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.setItem('peksos_logged_out', 'true');
    clearActiveTokenSession();
    setTokenSession({ isValid: false });
    setExhaustedMessage(null);
    setIsLoggedIn(false);
    showToast('Berhasil keluar. Silakan masukkan token atau beli paket 25 generate.', 'info');
  }, [showToast]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F5F6F8] text-[#111315] font-sans relative">
      {/* Toast Notification */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      {/* New Landing Page (Controlled from Settings — also replaces the old black login screen when logged out) */}
      {(!isLoggedIn || (isLandingOpen && landingPluginConfig.enabled)) && (
        <LandingPageView
          config={landingPluginConfig}
          totalTemplates={Object.keys(DAILY_PRESETS).length}
          archivesCount={archives.length}
          isLoggedIn={isLoggedIn}
          onEnterDashboard={() => {
            setIsLandingOpen(false);
            setActiveView('dashboard');
          }}
          onEnterEditor={() => {
            setIsLandingOpen(false);
            setActiveView('editor');
          }}
          onOpenSettingsPlugin={() => {
            setIsLandingOpen(false);
            setIsSettingsOpen(true);
          }}
          onUpdateConfig={setLandingPluginConfig}
          onShowToast={showToast}
          exhaustedMessage={exhaustedMessage}
          onLoginSuccess={() => {
            const nextSession = checkActiveTokenSession();
            const accId = getActiveAccountId(nextSession);
            const loadedAcc = loadAccountJson(accId, DEFAULT_INPUTS, DEFAULT_OUTPUTS, {
              invoiceId: nextSession.invoiceId,
              buyerName: nextSession.buyerName,
            });
            const migratedInputs = applyPermensos8Migration(loadedAcc.inputs);
            setCurrentAccountJson(loadedAcc);
            setInputs(migratedInputs);
            setOutputs({ ...DEFAULT_OUTPUTS, ...loadedAcc.outputs });
            setArchives(Array.isArray(loadedAcc.archives) ? loadedAcc.archives : []);
            setTokenSession(nextSession);
            setExhaustedMessage(null);
            setIsLoggedIn(true);
            setIsLandingOpen(false);
            sessionStorage.removeItem('peksos_logged_out');
            sessionStorage.setItem('isLoggedIn', 'true');

            if (
              loadedAcc.accountType === 'PAID_USER' &&
              (!loadedAcc.tutorialCompleted || loadedAcc.isFreshAccount)
            ) {
              setActiveView('editor');
              setIsTutorialOpen(true);
            }
          }}
        />
      )}

      {/* Tutorial & Pengaturan Awal Akun Baru (Fresh Account JSON Onboarding) */}
      {isLoggedIn && isTutorialOpen && (
        <FreshAccountTutorialModal
          isOpen={isTutorialOpen}
          accountData={currentAccountJson}
          inputs={inputs}
          setInputs={setInputs}
          onClose={() => setIsTutorialOpen(false)}
          onShowToast={showToast}
          onCompleteTutorial={(finalInputs) => {
            const paraphrased = generateParaphrasedFormalReport(finalInputs);
            const specialBuilt = buildSpecialReportFromProblem(finalInputs);
            const nextOutputs: ReportOutputs = {
              ...outputs,
              ...paraphrased,
              ...specialBuilt,
              judul: finalInputs.judul,
              subJudulPermasalahan: getSelectedProblemSubtitle(finalInputs),
              tempat: finalInputs.tempat,
              tanggal: finalInputs.tanggal,
              nama: finalInputs.nama,
              nip: finalInputs.nip,
            };
            setInputs(finalInputs);
            setOutputs(nextOutputs);
            const accId = getActiveAccountId(tokenSession);
            setCurrentAccountJson((prevAcc) =>
              saveAccountJson(accId, prevAcc, {
                isFreshAccount: false,
                tutorialCompleted: true,
                inputs: finalInputs,
                outputs: nextOutputs,
                archives,
              })
            );
            setIsTutorialOpen(false);
            setActiveView('editor');
            showToast(
              `Pengaturan Sekolah (${finalInputs.kopUnitKerja}) & Wali Asuh (${finalInputs.nama}) berhasil disimpan ke JSON akun ${accId}!`,
              'success'
            );
          }}
        />
      )}

      {/* Floating Exit Focus Mode Button */}
      {isFocusMode && (
        <div className="fixed top-4 right-6 z-50 print:hidden">
          <button
            type="button"
            onClick={() => setIsFocusMode(false)}
            className="px-4 py-2 bg-[#1B1D21] hover:bg-[#2C2F36] text-white font-semibold text-xs rounded-full shadow-md flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Keluar Mode Fokus</span>
          </button>
        </div>
      )}

      {/* Soft-Modern Top Navigation Bar (Responsive for Mobile, Tablet & Desktop) */}
      <header
        id="topbar"
        className={`px-2.5 sm:px-6 pt-2.5 sm:pt-3 pb-2 bg-[#F5F6F8] shrink-0 z-30 print:hidden ${
          isFocusMode ? 'hidden' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto bg-white border border-[#ECEEF2] shadow-[0_2px_12px_rgba(17,19,21,0.03)] rounded-2xl sm:rounded-full px-2.5 sm:px-4 min-h-13 sm:h-14 py-1.5 sm:py-0 flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Brand Pill + Contextual Panel Toggle in Editor Mode */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {activeView === 'editor' && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full text-[#111315] hover:bg-[#F5F6F8] transition-colors cursor-pointer border border-[#ECEEF2] bg-white flex items-center justify-center shrink-0"
                title={isSidebarOpen ? 'Sembunyikan Panel Input' : 'Tampilkan Panel Input'}
              >
                <Menu className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className="flex items-center gap-2 pl-1 pr-2.5 sm:pl-1.5 sm:pr-3.5 py-1 sm:py-1.5 rounded-full bg-[#F5F6F8] hover:bg-[#ECEEF2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#1B1D21] text-white flex items-center justify-center text-[10px] sm:text-[11px] font-bold">
                eK
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-[#111315]">
                e-Kinerja
              </span>
            </button>
          </div>

          {/* Zone 2: Center Pill Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeView === 'dashboard'
                  ? 'bg-[#1B1D21] text-white shadow-xs'
                  : 'bg-[#F5F6F8] text-[#4B5563] hover:text-[#111315] hover:bg-[#ECEEF2]'
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveView('editor');
                if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                  setIsSidebarOpen(true);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeView === 'editor'
                  ? 'bg-[#1B1D21] text-white shadow-xs'
                  : 'bg-[#F5F6F8] text-[#4B5563] hover:text-[#111315] hover:bg-[#ECEEF2]'
              }`}
            >
              Editor Laporan
            </button>
            <button
              type="button"
              onClick={() => setIsCalendarOpen(true)}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-[#F5F6F8] text-[#4B5563] hover:text-[#111315] hover:bg-[#ECEEF2] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Kalender
            </button>
            <button
              type="button"
              onClick={() => setIsPustakaOpen(true)}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-[#F5F6F8] text-[#4B5563] hover:text-[#111315] hover:bg-[#ECEEF2] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Pustaka RHK
            </button>
            <button
              type="button"
              onClick={() => setIsTutorialOpen(true)}
              className="px-3.5 py-2 rounded-full text-xs font-semibold bg-[#EEF2FA] text-[#284083] hover:bg-[#DCE3F5] transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
              title="Buka Tutorial Pengaturan Sekolah & Akun JSON"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Tutorial Sekolah</span>
            </button>
          </nav>

          {/* Zone 3: Utility Buttons + Mobile-Accessible Export Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Mobile view switch */}
            <button
              type="button"
              onClick={() => setActiveView((prev) => (prev === 'dashboard' ? 'editor' : 'dashboard'))}
              className="md:hidden px-2.5 py-1.5 rounded-full text-[11px] font-semibold bg-[#1B1D21] text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              {activeView === 'dashboard' ? 'Editor' : 'Dashboard'}
            </button>

            {activeView === 'editor' && (
              <>
                <button
                  type="button"
                  onClick={handleExportDocx}
                  disabled={isExportingDocx}
                  className="flex px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#111315] bg-[#F5F6F8] hover:bg-[#ECEEF2] rounded-full items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
                  title="Unduh Dokumen Microsoft Word (.docx)"
                >
                  {isExportingDocx ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1C75FF]" />
                  ) : (
                    <FileDown className="w-3.5 h-3.5 text-[#1C75FF]" />
                  )}
                  <span>Word</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white bg-[#1B1D21] hover:bg-[#2C2F36] rounded-full items-center gap-1 sm:gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  title="Cetak atau Simpan sebagai PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
              </>
            )}

            {/* Tutorial Sekolah & Akun JSON Quick Button (Mobile & Desktop) */}
            <button
              type="button"
              onClick={() => setIsTutorialOpen(true)}
              className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#EEF2FA] hover:bg-[#DCE3F5] text-[#284083] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Tutorial Pengaturan Sekolah & Akun JSON"
            >
              <GraduationCap className="w-4 h-4" />
            </button>

            {/* Settings Gear Button (Opens Settings + Plugin Landing Page) */}
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F5F6F8] hover:bg-[#ECEEF2] text-[#111315] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Pengaturan Fitur & Plugin Landing Page"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Spell Check / KBBI Quick Button */}
            <button
              type="button"
              onClick={() => setIsSpellCheckOpen(true)}
              className="hidden sm:flex w-9 h-9 rounded-full bg-[#F5F6F8] hover:bg-[#ECEEF2] text-[#111315] items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Cek Ejaan KBBI"
            >
              <Sparkles className="w-4 h-4 text-[#16B34A]" />
            </button>

            {/* Profile / Token Quota Avatar Button */}
            <button
              type="button"
              onClick={() => setIsTokenManagerOpen(true)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#1C75FF] to-[#1D4ED8] text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shadow-xs hover:opacity-90 transition-opacity cursor-pointer shrink-0"
              title={
                tokenSession.isUnlimited
                  ? `${inputs.nama || 'Admin'} · Kuota Unlimited`
                  : `${inputs.nama || 'Pengguna'} · Sisa Kuota ${tokenSession.quotaRemaining ?? 25}/${tokenSession.quotaTotal ?? 25}`
              }
            >
              {(inputs.nama || 'MN')
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </button>
          </div>
        </div>

        {/* Mobile Secondary Quick Nav Strip (Scrollable on Phones/Tablets) */}
        <div className="md:hidden mt-1.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 px-0.5 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveView('dashboard')}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-[#1B1D21] text-white'
                : 'bg-white border border-[#ECEEF2] text-[#4B5563]'
            }`}
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveView('editor');
              setIsSidebarOpen(true);
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'editor'
                ? 'bg-[#1B1D21] text-white'
                : 'bg-white border border-[#ECEEF2] text-[#4B5563]'
            }`}
          >
            Input & RHK
          </button>
          <button
            type="button"
            onClick={() => setIsCalendarOpen(true)}
            className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-[#ECEEF2] text-[#4B5563] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Kalender
          </button>
          <button
            type="button"
            onClick={() => setIsPustakaOpen(true)}
            className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-[#ECEEF2] text-[#4B5563] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pustaka RHK
          </button>
          <button
            type="button"
            onClick={() => setIsSpellCheckOpen(true)}
            className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-[#ECEEF2] text-[#4B5563] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cek KBBI
          </button>
        </div>
      </header>

      {/* Main Workspace: Dashboard Overview OR Document Editor */}
      {activeView === 'dashboard' ? (
        <main className="flex-1 overflow-y-auto bg-[#F5F6F8] print:hidden">
          <DashboardOverview
            inputs={inputs}
            archives={archives}
            tokenSession={tokenSession}
            needsRegenerate={needsRegenerate}
            hasGeneratedToday={hasGeneratedToday}
            lastGeneratedTimeLabel={lastGeneratedTimeLabel}
            onQuickGenerateNow={() => {
              generateReportText();
              setActiveView('editor');
              setIsSidebarOpen(true);
            }}
            onStartNewReport={(rhk) => {
              if (rhk) {
                const rhkScenarios = RHK_DATA[rhk]?.scenarios || [];
                const firstSc = rhkScenarios[0];
                const baseNext: ReportInputs = {
                  ...inputs,
                  rhk,
                  dailyPreset: '',
                  skenario: firstSc ? '0' : '',
                  subJudulPermasalahan: '',
                  judul: getOfficialRhkTitle(rhk, inputs.customTitle),
                  ...(firstSc ? { permasalahan: firstSc.p, solusi: firstSc.s } : {}),
                };
                baseNext.subJudulPermasalahan = getSelectedProblemSubtitle(baseNext);
                setInputs(baseNext);
                generateReportText(baseNext);
              }
              setActiveView('editor');
              if (typeof window !== 'undefined' && window.innerWidth >= 768) {
                setIsSidebarOpen(true);
              }
            }}
            onOpenEditor={() => {
              setActiveView('editor');
              setIsSidebarOpen(true);
            }}
            onOpenPustaka={() => setIsPustakaOpen(true)}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onOpenTokenManager={() => setIsTokenManagerOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenLandingPreview={() => setIsLandingOpen(true)}
            isLandingEnabled={landingPluginConfig.enabled}
            onLoadArchive={loadArchive}
            onExportDocx={handleExportDocx}
            onPrint={handlePrint}
          />
        </main>
      ) : (
        <div className="flex-1 flex overflow-hidden relative bg-[#F5F6F8]">
          {/* Mobile Backdrop Overlay */}
          {isSidebarOpen && (
            <div
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/30 z-30 md:hidden"
            />
          )}

          {/* Sidebar Inputs */}
          <Sidebar
            inputs={inputs}
            setInputs={setInputs}
            outputs={outputs}
            setOutputs={setOutputs}
            onGenerateReport={generateReportText}
            onGenerateAI={generateAI}
            onGenerateFromProblem={generateFromProblem}
            isAiGenerating={isAiGenerating}
            needsRegenerate={needsRegenerate}
            hasGeneratedToday={hasGeneratedToday}
            lastGeneratedTimeLabel={lastGeneratedTimeLabel}
            archives={archives}
            onSaveToArchive={saveToArchive}
            onExportArchivesJson={handleExportArchivesJson}
            onImportArchivesJson={handleImportArchivesJson}
            onLoadArchive={loadArchive}
            onEditArchive={openEditArchive}
            onDeleteArchive={deleteArchive}
            onPrint={handlePrint}
            onExportDocx={handleExportDocx}
            isExportingDocx={isExportingDocx}
            onSaveGoogleSheet={handleSaveGoogleSheet}
            onExportArchivesToGoogleSheet={handleExportArchivesToGoogleSheet}
            onExportSingleArchiveToGoogleSheet={handleExportSingleArchiveToGoogleSheet}
            isSavingSheet={isSavingSheet}
            sheetUrl={sheetUrl}
            setSheetUrl={setSheetUrl}
            onGenerateQr={handleGenerateQr}
            onOpenPustakaRhk={() => setIsPustakaOpen(true)}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            lastAutosaveTime={lastAutosaveTime}
            onManualDraftSave={handleManualDraftSave}
            onResetDraft={handleResetDraft}
            onLogout={handleLogout}
            isOpen={isFocusMode ? false : isSidebarOpen}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            showToast={showToast}
          />

          {/* Main Document Preview Container */}
          <main
            id="preview-container"
            className="flex-1 overflow-x-hidden overflow-y-auto bg-[#F5F6F8] p-2.5 sm:p-4 md:p-6 w-full"
          >
            {/* Compact Unboxed Status Strip above Document */}
            {!isFocusMode && (
              <div className="max-w-[210mm] mx-auto mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 print:hidden px-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-slate-800">
                    RHK {inputs.rhk === 'custom' ? 'Custom' : inputs.rhk}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{inputs.tempat || 'Palembang'}, {inputs.tanggal || '30 Juli 2026'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{inputs.nama || 'M Ardian Nugraha'}</span>
                </div>
                <div className="flex items-center gap-2 tabular-nums">
                  <button
                    type="button"
                    onClick={() => setIsTokenManagerOpen(true)}
                    className="font-mono font-semibold text-slate-800 hover:text-blue-600 underline-offset-2 hover:underline cursor-pointer"
                    title="Lihat Sisa Kuota Token atau Buka Panel Administrator (License92)"
                  >
                    {tokenSession.isUnlimited
                      ? 'Kuota: Unlimited (Admin)'
                      : `Kuota Token: ${tokenSession.quotaRemaining ?? 25}/${tokenSession.quotaTotal ?? 25} Generate`}
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setIsLoggedIn(false)}
                    className="text-blue-700 font-semibold hover:underline underline-offset-2 cursor-pointer"
                    title="Buka Panel Login & Beli Token Otomatis Rp 25.000"
                  >
                    Top-Up / Panel Login
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => setIsOfflineModalOpen(true)}
                    className="hover:text-slate-900 underline-offset-2 hover:underline cursor-pointer"
                  >
                    {isActuallyOffline ? 'Mode Offline' : 'Mode Online'}
                  </button>
                  <span aria-hidden="true">·</span>
                  <span>{archives.length} arsip</span>
                </div>
              </div>
            )}

            {/* Pengingat Generate Laporan (Agar Tidak Lupa Generate) */}
            {!isFocusMode && (needsRegenerate || (!hasGeneratedToday && !isDailyReminderDismissed)) && (
              <div
                className={`max-w-[210mm] mx-auto mb-3 rounded-2xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 shadow-2xs print:hidden ${
                  needsRegenerate
                    ? 'bg-amber-50 border-amber-300 text-amber-950'
                    : 'bg-blue-50 border-blue-200 text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      needsRegenerate
                        ? 'bg-amber-500 text-white animate-pulse'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <BellRing className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold leading-snug">
                      {needsRegenerate
                        ? 'Pengingat: Data RHK / formulir telah diubah dan belum di-generate!'
                        : 'Pengingat Harian: Anda belum men-generate laporan hari ini.'}
                    </p>
                    <p className="text-[11px] opacity-85 leading-snug">
                      {needsRegenerate
                        ? 'Klik Generate Laporan agar isi Naskah Dinas, parafrase terbaru, dan Nomor Surat terbarui ke pratinjau & arsip.'
                        : 'Memilih kategori RHK otomatis men-generate laporan, atau klik tombol di kanan untuk men-generate draf saat ini.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => generateReportText()}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-2xs ${
                      needsRegenerate
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Generate Laporan Sekarang</span>
                  </button>
                  {!needsRegenerate && (
                    <button
                      type="button"
                      onClick={() => setIsDailyReminderDismissed(true)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white/70 cursor-pointer"
                      title="Tutup pengingat harian"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <ReportPreview
              inputs={inputs}
              outputs={outputs}
              setOutputs={setOutputs}
              setInputs={setInputs}
              isFocusMode={isFocusMode}
              setIsFocusMode={setIsFocusMode}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />
          </main>
        </div>
      )}

      {/* Lazy-Loaded Modals (Only mounted when open) */}
      <Suspense fallback={null}>
        {isOfflineModalOpen && (
          <OfflineStatusModal
            isOpen={isOfflineModalOpen}
            onClose={() => setIsOfflineModalOpen(false)}
            isOnline={isOnline}
            isForceOffline={isForceOffline}
            onToggleForceOffline={toggleForceOffline}
            archivesCount={archives.length}
          />
        )}

        {isSpellCheckOpen && (
          <SpellCheckModal
            isOpen={isSpellCheckOpen}
            onClose={() => setIsSpellCheckOpen(false)}
            outputs={outputs}
            setOutputs={setOutputs}
            onShowToast={showToast}
          />
        )}

        {isTokenManagerOpen && (
          <TokenManagerModal
            isOpen={isTokenManagerOpen}
            onClose={() => setIsTokenManagerOpen(false)}
            onShowToast={showToast}
          />
        )}

        {isSettingsOpen && (
          <SettingsModal
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            isActuallyOffline={isActuallyOffline}
            setIsOfflineModalOpen={setIsOfflineModalOpen}
            setIsTokenManagerOpen={setIsTokenManagerOpen}
            handleSaveGoogleSheet={handleSaveGoogleSheet}
            isSavingSheet={isSavingSheet}
            handleExportDocx={handleExportDocx}
            isExportingDocx={isExportingDocx}
            handleLogout={handleLogout}
            inputs={inputs}
            setInputs={setInputs}
            onGenerateReport={generateReportText}
            onShowToast={showToast}
            landingPluginConfig={landingPluginConfig}
            setLandingPluginConfig={setLandingPluginConfig}
            onOpenLandingPreview={() => setIsLandingOpen(true)}
          />
        )}

        {editingArchive && (
          <EditArchiveModal
            item={editingArchive}
            onClose={() => setEditingArchive(null)}
            onSave={saveArchiveEdit}
          />
        )}

        {isPustakaOpen && (
          <PustakaRhkModal
            isOpen={isPustakaOpen}
            onClose={() => setIsPustakaOpen(false)}
            onSelectTemplate={(tpl) => {
              handleSelectPustakaTemplate(tpl);
              setActiveView('editor');
            }}
            currentInputs={{
              rhk: inputs.rhk,
              judul: inputs.judul,
              permasalahan: inputs.permasalahan,
              solusi: inputs.solusi
            }}
          />
        )}

        {isCalendarOpen && (
          <ReportCalendarModal
            isOpen={isCalendarOpen}
            onClose={() => setIsCalendarOpen(false)}
            archives={archives}
            inputs={inputs}
            setInputs={setInputs}
            setOutputs={setOutputs}
            onSelectArchive={(archive) => {
              loadArchive(archive.id);
              setActiveView('editor');
            }}
            showToast={showToast}
          />
        )}
      </Suspense>
    </div>
  );
}
