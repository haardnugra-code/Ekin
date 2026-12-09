import React, { useState, useEffect, Suspense } from 'react';
import {
  Wand2,
  Type,
  Bookmark,
  Printer,
  Trash2,
  FolderInput,
  Edit,
  Sparkles,
  Loader2,
  QrCode,
  X,
  FileSpreadsheet,
  CloudUpload,
  BookMarked,
  Sliders,
  Plus,
  Download,
  Upload,
  Save,
  RotateCcw,
  LogOut,
  Calendar,
  Building2,
  Settings,
  Image as ImageIcon,
  FileText,
  ChevronDown,
  ChevronUp,
  BookOpen,
  BellRing,
  CheckCircle2,
  TableProperties,
  ImagePlus,
  Search,
  Shuffle
} from 'lucide-react';
import {
  ReportInputs,
  ReportOutputs,
  ArchiveItem,
  CustomRhkTemplate,
  LaporanKegiatanTambahanRow,
  FotoDokumentasiItem
} from '../types';
import { RHK_DATA, DAILY_PRESETS } from '../data/presets';
import { DEFAULT_KEMENSOS_LOGO } from '../utils/kemensosLogo';
import { compressImage } from '../utils/imageCompressor';
import { SkpDiagnosisResult } from '../utils/skpProblemMatcher';
import { SCIENTIFIC_JOURNAL_PRESETS, generateContextualReferences } from '../utils/specialReportGenerator';
import { downloadReportJsonFile } from '../utils/autoNumberAndJson';
import {
  getSelectedProblemSubtitle,
  getPresetsForRhk,
  buildDefaultLaporanKegiatanRows
} from '../utils/laporanKegiatanTambahan';
import { syncRppWithInputs } from '../data/rppHarianPresets';
import {
  ICE_BREAKING_PRESETS,
  ICE_BREAKING_KATEGORI_LIST,
  buildDefaultIceBreaking,
  cloneIceBreakingData,
  getRandomIceBreakingPreset
} from '../data/iceBreakingData';
import {
  WaliAsuhProfile,
  KepsekProfile,
  WaliAutoConfig,
  getSavedWaliProfiles,
  getSavedKepsekProfiles,
  getWaliAutoConfig,
  saveWaliAutoConfig,
  upsertWaliProfile,
  deleteWaliProfile,
  getNextRotatedWaliProfile,
  findSavedProfileByName,
  findSavedKepsekByName,
  isValidWaliName,
  isValidNip
} from '../utils/waliAsuhProfiles';

const SkpDiagnosisModal = React.lazy(() =>
  import('./SkpDiagnosisModal').then((m) => ({ default: m.SkpDiagnosisModal }))
);
const RppHarianEditorModal = React.lazy(() =>
  import('./RppHarianEditorModal').then((m) => ({ default: m.RppHarianEditorModal }))
);

interface SidebarProps {
  inputs: ReportInputs;
  setInputs: React.Dispatch<React.SetStateAction<ReportInputs>>;
  outputs?: ReportOutputs;
  setOutputs?: React.Dispatch<React.SetStateAction<ReportOutputs>>;
  onGenerateReport: (overrideInputs?: ReportInputs) => void;
  onGenerateAI: () => void;
  onGenerateFromProblem?: (problemText: string, enableSpecialMode?: boolean) => void;
  isAiGenerating: boolean;
  needsRegenerate?: boolean;
  hasGeneratedToday?: boolean;
  lastGeneratedTimeLabel?: string | null;
  archives: ArchiveItem[];
  onSaveToArchive: () => void;
  onExportArchivesJson?: () => void;
  onImportArchivesJson?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLoadArchive: (id: number) => void;
  onEditArchive: (id: number) => void;
  onDeleteArchive: (id: number) => void;
  onPrint: () => void;
  onExportDocx?: () => void;
  isExportingDocx?: boolean;
  onSaveGoogleSheet?: () => void;
  onExportArchivesToGoogleSheet?: (selectedIds: number[]) => void;
  onExportSingleArchiveToGoogleSheet?: (id: number) => void;
  isSavingSheet?: boolean;
  sheetUrl?: string;
  setSheetUrl?: (url: string) => void;
  onGenerateQr?: () => void;
  onOpenPustakaRhk?: () => void;
  onOpenCalendar?: () => void;
  onOpenSettings?: () => void;
  lastAutosaveTime?: string | null;
  onManualDraftSave?: () => void;
  onResetDraft?: () => void;
  onLogout?: () => void;
  isOpen: boolean;
  onToggleSidebar?: () => void;
  showToast?: (message: string, type?: 'success' | 'error' | 'info') => void;
  isDemoMode?: boolean;
}

type SidebarTab = 'isi' | 'foto' | 'identitas' | 'arsip';

const PRESET_CATEGORY_GROUPS: Array<{
  label: string;
  filter: (p: (typeof DAILY_PRESETS)[string]) => boolean;
}> = [
  { label: '300 Kasus Asrama — RHK 1: Belajar, Sekolah & Ekskul (50)', filter: (p) => Boolean(p.isKasusHarianAsrama && p.targetRhk === '1') },
  { label: '300 Kasus Asrama — RHK 2: Makan, Kebersihan & PHBS (50)', filter: (p) => Boolean(p.isKasusHarianAsrama && p.targetRhk === '2') },
  { label: '300 Kasus Asrama — RHK 3: Ibadah, Adab & Sopan Santun (50)', filter: (p) => Boolean(p.isKasusHarianAsrama && p.targetRhk === '3') },
  { label: '300 Kasus Asrama — RHK 4: Emosi, Empati & Sosial (50)', filter: (p) => Boolean(p.isKasusHarianAsrama && p.targetRhk === '4') },
  { label: '300 Kasus Asrama — RHK 5: Keamanan & Tata Tertib (50)', filter: (p) => Boolean(p.isKasusHarianAsrama && p.targetRhk === '5') },
  { label: '300 Kasus Asrama — RHK 6: Tugas Khusus, Drone & Laporan (50)', filter: (p) => Boolean(p.isKasusHarianAsrama && p.targetRhk === '6') },
  { label: 'Surat Tugas Drone & Sentra Budi Perkasa (RHK 6)', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'surat_tugas_drone') },
  { label: 'Bangun Tidur & Disiplin Pagi', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'bangun_tidur') },
  { label: 'Sholat Berjamaah & Ibadah', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'sholat') },
  { label: 'Makan, Gizi & Ruang Makan', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'makan') },
  { label: 'Minggat, Bolos & Keluar Asrama', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'minggat_bolos') },
  { label: 'Merokok, Vape & KTR', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'merokok') },
  { label: 'Kebersihan, Konflik, Homesick & UKS', filter: (p) => Boolean(p.isTemplateRhk && p.kategoriTemplate === 'asrama_lainnya') },
  { label: 'Kasus Rutin & Pembinaan Harian', filter: (p) => !p.isTemplateRhk && !p.isKasusHarianAsrama }
];

export const Sidebar: React.FC<SidebarProps> = ({
  inputs,
  setInputs,
  outputs,
  setOutputs,
  onGenerateReport,
  onGenerateAI,
  onGenerateFromProblem,
  isAiGenerating,
  needsRegenerate,
  hasGeneratedToday,
  lastGeneratedTimeLabel,
  archives,
  onSaveToArchive,
  onExportArchivesJson,
  onImportArchivesJson,
  onLoadArchive,
  onEditArchive,
  onDeleteArchive,
  onPrint,
  onSaveGoogleSheet,
  onExportArchivesToGoogleSheet,
  onExportSingleArchiveToGoogleSheet,
  isSavingSheet,
  sheetUrl,
  setSheetUrl,
  onGenerateQr,
  onOpenPustakaRhk,
  onOpenCalendar,
  onOpenSettings,
  lastAutosaveTime,
  onManualDraftSave,
  onResetDraft,
  onLogout,
  isOpen,
  onToggleSidebar,
  showToast,
  isDemoMode = false
}) => {
  const [activeTab, setActiveTab] = useState<SidebarTab>('isi');
  const [unifiedSearchQuery, setUnifiedSearchQuery] = useState<string>('');
  const [archiveSearchQuery, setArchiveSearchQuery] = useState<string>('');
  const [showAdvancedOptions, setShowAdvancedOptions] = useState<boolean>(false);
  const [showAiDrawer, setShowAiDrawer] = useState<boolean>(false);
  const [showDiagnosisModal, setShowDiagnosisModal] = useState<boolean>(false);
  const [showRppModal, setShowRppModal] = useState<boolean>(false);
  const [quickProblemInput, setQuickProblemInput] = useState<string>('');

  // Identity tab collapsible toggles (keep simple & scannable)
  const [openIdKop, setOpenIdKop] = useState<boolean>(false);
  const [openIdTtdMargin, setOpenIdTtdMargin] = useState<boolean>(false);
  const [showKopEditor, setShowKopEditor] = useState<boolean>(false);
  const [showTypoEditor, setShowTypoEditor] = useState<boolean>(false);
  const [showSuratSettings, setShowSuratSettings] = useState<boolean>(false);

  // Hidden scientific journal helpers
  const [showAddJournalForm, setShowAddJournalForm] = useState<boolean>(false);
  const [customJournalAuthor, setCustomJournalAuthor] = useState<string>('');
  const [customJournalTitle, setCustomJournalTitle] = useState<string>('');
  const [customJournalSource, setCustomJournalSource] = useState<string>('');
  const [customJournalQuote, setCustomJournalQuote] = useState<string>('');

  const [selectedArchiveIds, setSelectedArchiveIds] = useState<number[]>([]);
  const [uploadingState, setUploadingState] = useState<Record<string, boolean>>({});

  const [customTemplates, setCustomTemplates] = useState<CustomRhkTemplate[]>(() => {
    try {
      const saved = localStorage.getItem('peksos_custom_rhk_templates');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Automatic Letter Numbering States
  const [suratPattern, setSuratPattern] = useState<string>(() => {
    try {
      return localStorage.getItem('peksos_surat_pattern') || 'B-{XXX}/SRT.31/PLM/{MM}/{YYYY}';
    } catch {
      return 'B-{XXX}/SRT.31/PLM/{MM}/{YYYY}';
    }
  });

  const [suratSeq, setSuratSeq] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('peksos_surat_seq');
      if (saved) return parseInt(saved, 10) || 104;
    } catch {}
    if (inputs.nomorSurat) {
      const match = inputs.nomorSurat.match(/\d+/);
      if (match) return parseInt(match[0], 10);
    }
    return 104;
  });

  const [isAutoSuratEnabled, setIsAutoSuratEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('peksos_surat_auto');
      if (saved !== null) return saved === 'true';
    } catch {}
    return true;
  });

  const [autoDownloadJson, setAutoDownloadJson] = useState<boolean>(() => {
    try {
      return localStorage.getItem('peksos_auto_download_json') === 'true';
    } catch {
      return false;
    }
  });

  const [showWaliAutoPanel, setShowWaliAutoPanel] = useState<boolean>(false);
  const [waliAutoConfig, setWaliAutoConfig] = useState<WaliAutoConfig>(() => getWaliAutoConfig());
  const [waliProfiles, setWaliProfiles] = useState<WaliAsuhProfile[]>(() => getSavedWaliProfiles());
  const [kepsekProfiles, setKepsekProfiles] = useState<KepsekProfile[]>(() =>
    getSavedKepsekProfiles()
  );

  useEffect(() => {
    const refreshProfiles = () => {
      setWaliProfiles(getSavedWaliProfiles());
      setKepsekProfiles(getSavedKepsekProfiles());
    };
    window.addEventListener('peksos_wali_profiles_updated', refreshProfiles);
    return () => window.removeEventListener('peksos_wali_profiles_updated', refreshProfiles);
  }, []);

  const applyWaliProfile = (profile: WaliAsuhProfile) => {
    saveWaliAutoConfig({ activeProfileId: profile.id });
    setWaliAutoConfig(getWaliAutoConfig());
    setInputs((prev) => ({
      ...prev,
      nama: profile.nama,
      nip: isValidNip(profile.nip) ? profile.nip : prev.nip,
      tempat: profile.tempat || prev.tempat,
      ...(profile.kepsekNama ? { kepsekNama: profile.kepsekNama } : {}),
      ...(isValidNip(profile.kepsekNip) ? { kepsekNip: profile.kepsekNip } : {}),
    }));
    showToast?.(
      `Identitas & NIP Wali Asuh otomatis beralih ke ${profile.nama}${profile.nip ? ` (NIP. ${profile.nip})` : ''}.`,
      'success'
    );
  };

  const handleSaveCurrentWaliProfile = () => {
    if (!isValidWaliName(inputs.nama)) {
      showToast?.('Isi Nama Wali Asuh terlebih dahulu sebelum menyimpan profil.', 'warning');
      return;
    }
    const { profiles, savedProfile } = upsertWaliProfile({
      nama: inputs.nama,
      nip: inputs.nip,
      tempat: inputs.tempat,
      kepsekNama: inputs.kepsekNama,
      kepsekNip: inputs.kepsekNip,
      kopUnitKerja: inputs.kopUnitKerja,
    });
    setWaliProfiles(profiles);
    setWaliAutoConfig(getWaliAutoConfig());
    if (savedProfile) {
      showToast?.(`Profil "${savedProfile.nama}" tersimpan untuk pengisian otomatis.`, 'success');
    }
  };

  const getRomanMonth = (monthIndex: number): string => {
    const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    return romans[monthIndex] || 'I';
  };

  const formatSuratNumber = (seq: number, pattern: string, datePickerVal: string): string => {
    let d = datePickerVal ? new Date(datePickerVal) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    const yearStr = d.getFullYear().toString();
    const year2Str = yearStr.slice(-2);
    const monthIdx = d.getMonth();
    const monthNum = monthIdx + 1;
    const month2Str = monthNum < 10 ? `0${monthNum}` : `${monthNum}`;
    const romanMonth = getRomanMonth(monthIdx);
    const dayNum = d.getDate();
    const day2Str = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
    const paddedSeq = seq.toString().padStart(3, '0');

    return pattern
      .replace(/\{XXX\}/g, paddedSeq)
      .replace(/\{SEQ\}/g, paddedSeq)
      .replace(/\{MM\}/g, month2Str)
      .replace(/\{ROMAN\}/g, romanMonth)
      .replace(/\{YYYY\}/g, yearStr)
      .replace(/\{YY\}/g, year2Str)
      .replace(/\{DD\}/g, day2Str);
  };

  useEffect(() => {
    if (isAutoSuratEnabled) {
      const computed = formatSuratNumber(suratSeq, suratPattern, inputs.tanggalPicker);
      setInputs((prev) => (prev.nomorSurat !== computed ? { ...prev, nomorSurat: computed } : prev));
    }
  }, [suratSeq, suratPattern, inputs.tanggalPicker, isAutoSuratEnabled, setInputs]);

  useEffect(() => {
    try {
      localStorage.setItem('peksos_surat_pattern', suratPattern);
      localStorage.setItem('peksos_surat_seq', suratSeq.toString());
      localStorage.setItem('peksos_surat_auto', isAutoSuratEnabled ? 'true' : 'false');
    } catch {}
  }, [suratPattern, suratSeq, isAutoSuratEnabled]);

  useEffect(() => {
    const handleSeqUpdated = (e: Event) => {
      const customEvt = e as CustomEvent<{ seq: number; nomorSurat: string }>;
      if (customEvt.detail && typeof customEvt.detail.seq === 'number') {
        setSuratSeq(customEvt.detail.seq);
      }
    };
    window.addEventListener('peksos_surat_seq_updated', handleSeqUpdated);
    return () => window.removeEventListener('peksos_surat_seq_updated', handleSeqUpdated);
  }, []);

  useEffect(() => {
    const loadCustoms = () => {
      try {
        const saved = localStorage.getItem('peksos_custom_rhk_templates');
        setCustomTemplates(saved ? JSON.parse(saved) : []);
      } catch {
        setCustomTemplates([]);
      }
    };
    window.addEventListener('peksos_custom_rhk_updated', loadCustoms);
    window.addEventListener('storage', loadCustoms);
    return () => {
      window.removeEventListener('peksos_custom_rhk_updated', loadCustoms);
      window.removeEventListener('storage', loadCustoms);
    };
  }, []);

  const isBuiltInProblemText = (text: string): boolean => {
    const clean = (text || '').trim();
    if (!clean) return true;
    if (inputs.skenario !== '' || inputs.dailyPreset !== '') return true;
    if (clean.toLowerCase().includes('kurang konsentrasi, mudah terdistraksi')) return true;
    return Object.values(RHK_DATA).some((r) => r.scenarios.some((sc) => sc.p === clean));
  };

  const triggerAutoGenerateIfNotDemo = (nextInputs?: ReportInputs) => {
    if (isDemoMode) {
      showToast?.(
        'Data RHK/masalah dimuat ke formulir. Klik "Buat Laporan" saat siap memakai kuota Demo (1x/IP).',
        'info'
      );
      return;
    }
    onGenerateReport(nextInputs);
  };

  const handleRhkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const rhkVal = e.target.value;
    setUnifiedSearchQuery('');
    if (rhkVal === 'custom') {
      const nextInputs: ReportInputs = {
        ...inputs,
        rhk: rhkVal,
        dailyPreset: '',
        skenario: '',
        subJudulPermasalahan: '',
        judul: inputs.customTitle ? inputs.customTitle.toUpperCase() : 'BIMBINGAN KHUSUS / CUSTOM'
      };
      nextInputs.subJudulPermasalahan = getSelectedProblemSubtitle(nextInputs);
      nextInputs.rppHarianData = syncRppWithInputs(
        inputs.rppHarianData,
        rhkVal,
        nextInputs.customTitle || nextInputs.judul,
        nextInputs.subJudulPermasalahan,
        true
      );
      setInputs(nextInputs);
      triggerAutoGenerateIfNotDemo(nextInputs);
    } else if (RHK_DATA[rhkVal]) {
      const scenarios = RHK_DATA[rhkVal].scenarios || [];
      const shouldLoadDefaultScenario = isBuiltInProblemText(inputs.permasalahan) && scenarios.length > 0;
      const firstScenario = shouldLoadDefaultScenario ? scenarios[0] : null;
      const nextInputs: ReportInputs = {
        ...inputs,
        rhk: rhkVal,
        dailyPreset: '',
        skenario: firstScenario ? '0' : '',
        subJudulPermasalahan: '',
        judul: RHK_DATA[rhkVal].judul,
        ...(firstScenario ? { permasalahan: firstScenario.p, solusi: firstScenario.s } : {})
      };
      nextInputs.subJudulPermasalahan = getSelectedProblemSubtitle(nextInputs);
      nextInputs.rppHarianData = syncRppWithInputs(
        inputs.rppHarianData,
        rhkVal,
        nextInputs.judul,
        nextInputs.subJudulPermasalahan,
        true
      );
      setInputs(nextInputs);
      triggerAutoGenerateIfNotDemo(nextInputs);
    }
  };

  const applyScenarioByIndex = (indexStr: string) => {
    if (inputs.rhk !== 'custom' && indexStr !== '' && RHK_DATA[inputs.rhk]) {
      const scenario = RHK_DATA[inputs.rhk].scenarios[parseInt(indexStr, 10)];
      if (scenario) {
        const isDroneScenario =
          inputs.rhk === '6' &&
          /(drone|sentra budi perkasa|shoot orbit|cinematik)/i.test(`${scenario.label} ${scenario.p} ${scenario.s}`);
        const nextInputs: ReportInputs = {
          ...inputs,
          dailyPreset: '',
          skenario: indexStr,
          subJudulPermasalahan: '',
          permasalahan: scenario.p,
          solusi: scenario.s,
          judul: RHK_DATA[inputs.rhk].judul,
          ...(isDroneScenario
            ? {
                sertakanDetailSuratTugas: true,
                jenisPenugasan: 'drone',
                pemberiTugas:
                  inputs.pemberiTugas && !inputs.pemberiTugas.toLowerCase().includes('direktur')
                    ? inputs.pemberiTugas
                    : 'Kepala Sekolah'
              }
            : {})
        };
        nextInputs.subJudulPermasalahan = getSelectedProblemSubtitle(nextInputs);
        nextInputs.rppHarianData = syncRppWithInputs(
          inputs.rppHarianData,
          inputs.rhk,
          nextInputs.judul,
          nextInputs.subJudulPermasalahan,
          true
        );
        setInputs(nextInputs);
        triggerAutoGenerateIfNotDemo(nextInputs);
        return;
      }
    }
    setInputs((prev) => ({ ...prev, skenario: indexStr }));
  };

  const applyDailyPresetKey = (key: string) => {
    if (!key || !DAILY_PRESETS[key]) {
      setInputs((prev) => ({ ...prev, dailyPreset: '' }));
      return;
    }

    const preset = DAILY_PRESETS[key];
    const upacaraName =
      key === 'upacara' || key === 'tidak_mau_upacara'
        ? 'Upacara Bendera Rutin Hari Senin'
        : key === 'upacara_phbn'
        ? 'Upacara Peringatan Hari Besar Nasional (PHBN)'
        : key === 'upacara_petugas'
        ? 'Upacara Bendera (Pelatihan Petugas Upacara)'
        : undefined;

    const isDronePreset = key.startsWith('tpl_rhk6_drone') || preset.kategoriTemplate === 'surat_tugas_drone';
    const officialJudul = RHK_DATA[preset.targetRhk]?.judul || preset.judul;
    const nextInputs: ReportInputs = {
      ...inputs,
      dailyPreset: key,
      rhk: preset.targetRhk,
      skenario: '',
      subJudulPermasalahan: '',
      judul: officialJudul,
      permasalahan: preset.permasalahan,
      solusi: preset.solusi,
      ...(preset.mekanisme ? { tahapanIntervensiPeksos: preset.mekanisme.join('\n') } : {}),
      ...(upacaraName ? { jenisUpacara: upacaraName, aktifFiturUpacara: true } : {}),
      ...(isDronePreset
        ? {
            sertakanDetailSuratTugas: true,
            jenisPenugasan: 'drone',
            pemberiTugas:
              inputs.pemberiTugas && !inputs.pemberiTugas.toLowerCase().includes('direktur')
                ? inputs.pemberiTugas
                : 'Kepala Sekolah'
          }
        : {})
    };

    if (key === 'kunjungan_ortu') {
      nextInputs.aktifFiturKunjungan = true;
      nextInputs.subTopikKeluargaKesehatan = 'kunjungan';
    } else if (key === 'kesehatan_anak') {
      nextInputs.aktifFiturKunjungan = true;
      nextInputs.subTopikKeluargaKesehatan = 'kesehatan';
    } else if (key === 'konsultasi_perkembangan') {
      nextInputs.aktifFiturKunjungan = true;
      nextInputs.subTopikKeluargaKesehatan = 'konsultasi';
    }

    nextInputs.subJudulPermasalahan = getSelectedProblemSubtitle(nextInputs);
    nextInputs.rppHarianData = syncRppWithInputs(
      inputs.rppHarianData,
      preset.targetRhk,
      officialJudul,
      nextInputs.subJudulPermasalahan,
      true
    );
    setInputs(nextInputs);
    triggerAutoGenerateIfNotDemo(nextInputs);
  };

  const handleApplyDiagnosis = (diag: SkpDiagnosisResult) => {
    setInputs((prev) => {
      const officialJudul = RHK_DATA[diag.recommendedRhk]?.judul || diag.judulRekomendasi;
      const next: ReportInputs = {
        ...prev,
        rhk: diag.recommendedRhk,
        skenario: '',
        dailyPreset: '',
        judul: officialJudul,
        subJudulPermasalahan: '',
        permasalahan: prev.permasalahan && prev.permasalahan.trim() ? prev.permasalahan : diag.gambaranKasus,
        solusi: diag.solusiLaporan,
        metodeIntervensiPeksos: diag.metodeIntervensiPeksos,
        penjelasanIntervensiPeksos: `${diag.landasanTeori} Prosedur penanganan: ${diag.tahapanIntervensi.join(' ')}`
      };

      if (diag.subTopikKeluargaKesehatan) {
        next.subTopikKeluargaKesehatan = diag.subTopikKeluargaKesehatan;
        next.aktifFiturKunjungan = true;
      }
      next.subJudulPermasalahan = getSelectedProblemSubtitle(next);
      next.rppHarianData = syncRppWithInputs(
        prev.rppHarianData,
        diag.recommendedRhk,
        officialJudul,
        next.subJudulPermasalahan,
        true
      );
      return next;
    });

    setTimeout(() => {
      triggerAutoGenerateIfNotDemo();
    }, 50);
  };

  const handleDatePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateVal = e.target.value;
    if (!dateVal) return;

    const parts = dateVal.split('-');
    if (parts.length === 3) {
      const year = parts[0];
      const monthIndex = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const monthsIndo = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      setInputs((prev) => ({
        ...prev,
        tanggalPicker: dateVal,
        tanggal: `${day} ${monthsIndo[monthIndex]} ${year}`
      }));
    }
  };

  const formatTitleForCaption = (rawTitle: string): string => {
    if (!rawTitle) return '';
    const cleaned = rawTitle.replace(/^(BIMBINGAN DAN PENGAJARAN KEPADA|PELAKSANAAN|LAPORAN)\s+/i, '');
    const words = (cleaned || rawTitle).trim().toLowerCase().split(/\s+/);
    return words
      .map((w, idx) => {
        if (idx > 0 && ['dan', 'ke', 'di', 'dari', 'yang', 'pada', 'atau', 'untuk', 'dengan'].includes(w)) {
          return w;
        }
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  };

  const getCaptionSuggestions = (judul: string, photoIndex: number): string[] => {
    const titleFormatted = formatTitleForCaption(judul) || 'Kegiatan Pengasuhan';
    if (photoIndex === 1) {
      return [
        `Foto 1. Pelaksanaan ${titleFormatted}`,
        `Foto 1. Dokumentasi Kegiatan ${titleFormatted}`,
        `Foto 1. Pendampingan & Pembinaan Peserta Didik`
      ];
    }
    if (photoIndex === 2) {
      return [
        `Foto 2. Evaluasi & Pendampingan ${titleFormatted}`,
        `Foto 2. Respons & Perkembangan Peserta Didik`,
        `Foto 2. Hasil Pembinaan & Intervensi Lapangan`
      ];
    }
    return [
      `Foto ${photoIndex}. Dokumentasi Lanjutan ${titleFormatted}`,
      `Foto ${photoIndex}. Monitoring & Evaluasi Peserta Didik`,
      `Foto ${photoIndex}. Tindak Lanjut Pembinaan di Asrama`
    ];
  };

  const handleImageUpload = async (field: keyof ReportInputs, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingState((prev) => ({ ...prev, [field]: true }));
    try {
      const resultData = await compressImage(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.8 });
      setInputs((prev) => {
        const next = { ...prev, [field]: resultData };
        const cleanTitle = formatTitleForCaption(prev.judul || prev.customTitle || 'Kegiatan Pengasuhan');
        if (field === 'foto1Src' && (!prev.foto1Caption || prev.foto1Caption === 'Foto 1. Pelaksanaan Kegiatan')) {
          next.foto1Caption = `Foto 1. Pelaksanaan ${cleanTitle}`;
        } else if (field === 'foto2Src' && (!prev.foto2Caption || prev.foto2Caption === 'Foto 2. Kondisi Lapangan')) {
          next.foto2Caption = `Foto 2. Evaluasi & Pendampingan ${cleanTitle}`;
        }
        return next;
      });
      if (showToast) showToast('Gambar berhasil diunggah dan dikompresi.', 'success');
    } catch {
      if (showToast) showToast('Gagal memproses unggahan gambar.', 'error');
    } finally {
      setUploadingState((prev) => ({ ...prev, [field]: false }));
      e.target.value = '';
    }
  };

  const handleAddEmptyDocPhotoSlot = () => {
    setInputs((prev) => {
      const currentList = prev.fotoDokumentasiTambahan || [];
      const nextNum = currentList.length + 3;
      const cleanTitle = formatTitleForCaption(prev.judul || prev.customTitle || 'Kegiatan Pengasuhan');
      const newSlot: FotoDokumentasiItem = {
        id: `doc-foto-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        src: '',
        caption: `Foto ${nextNum}. Dokumentasi ${cleanTitle}`,
        scale: prev.skalaFotoDokumentasi || 100
      };
      return {
        ...prev,
        fotoDokumentasiTambahan: [...currentList, newSlot]
      };
    });
    if (showToast) showToast('Slot foto dokumentasi baru ditambahkan.', 'success');
  };

  const handleUploadNewDocPhotos = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingState((prev) => ({ ...prev, addDocPhotos: true }));
    try {
      const compressedList: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const compressed = await compressImage(files[i], {
          maxWidth: 1200,
          maxHeight: 1200,
          quality: 0.8
        });
        compressedList.push(compressed);
      }
      setInputs((prev) => {
        const cleanTitle = formatTitleForCaption(prev.judul || prev.customTitle || 'Kegiatan Pengasuhan');
        let nextFoto1 = prev.foto1Src;
        let nextCaption1 = prev.foto1Caption;
        let nextFoto2 = prev.foto2Src;
        let nextCaption2 = prev.foto2Caption;
        const nextExtra = [...(prev.fotoDokumentasiTambahan || [])];

        for (const src of compressedList) {
          if (!nextFoto1) {
            nextFoto1 = src;
            if (!nextCaption1 || nextCaption1 === 'Foto 1. Pelaksanaan Kegiatan') {
              nextCaption1 = `Foto 1. Pelaksanaan ${cleanTitle}`;
            }
          } else if (!nextFoto2) {
            nextFoto2 = src;
            if (!nextCaption2 || nextCaption2 === 'Foto 2. Kondisi Lapangan') {
              nextCaption2 = `Foto 2. Evaluasi & Pendampingan ${cleanTitle}`;
            }
          } else {
            const emptySlotIdx = nextExtra.findIndex((item) => !item.src);
            if (emptySlotIdx !== -1) {
              nextExtra[emptySlotIdx] = { ...nextExtra[emptySlotIdx], src };
            } else {
              const nextNum = nextExtra.length + 3;
              nextExtra.push({
                id: `doc-foto-${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${nextNum}`,
                src,
                caption: `Foto ${nextNum}. Dokumentasi ${cleanTitle}`,
                scale: prev.skalaFotoDokumentasi || 100
              });
            }
          }
        }

        return {
          ...prev,
          foto1Src: nextFoto1,
          foto1Caption: nextCaption1,
          foto2Src: nextFoto2,
          foto2Caption: nextCaption2,
          fotoDokumentasiTambahan: nextExtra
        };
      });
      if (showToast) showToast(`${compressedList.length} foto dokumentasi ditambahkan.`, 'success');
    } catch {
      if (showToast) showToast('Gagal memproses foto dokumentasi.', 'error');
    } finally {
      setUploadingState((prev) => ({ ...prev, addDocPhotos: false }));
    }
  };

  const handleUploadSingleExtraDocPhoto = async (
    itemId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingState((prev) => ({ ...prev, [itemId]: true }));
    try {
      const resultData = await compressImage(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.8 });
      setInputs((prev) => ({
        ...prev,
        fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((item) =>
          item.id === itemId ? { ...item, src: resultData } : item
        )
      }));
      if (showToast) showToast('Foto dokumentasi diunggah.', 'success');
    } catch {
      if (showToast) showToast('Gagal mengunggah foto.', 'error');
    } finally {
      setUploadingState((prev) => ({ ...prev, [itemId]: false }));
      e.target.value = '';
    }
  };

  const handleUpdateExtraDocPhoto = (itemId: string, patch: Partial<FotoDokumentasiItem>) => {
    setInputs((prev) => ({
      ...prev,
      fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((item) =>
        item.id === itemId ? { ...item, ...patch } : item
      )
    }));
  };

  const handleRemoveExtraDocPhoto = (itemId: string) => {
    setInputs((prev) => ({
      ...prev,
      fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).filter((item) => item.id !== itemId)
    }));
    if (showToast) showToast('Slot foto tambahan dihapus.', 'info');
  };

  const handleToggleLaporanKegiatanTambahan = () => {
    const nextVal = !inputs.aktifFiturLaporanKegiatanTambahan;
    setInputs((prev) => ({
      ...prev,
      aktifFiturLaporanKegiatanTambahan: nextVal,
      laporanKegiatanTambahanRows:
        nextVal && (!prev.laporanKegiatanTambahanRows || prev.laporanKegiatanTambahanRows.length === 0)
          ? buildDefaultLaporanKegiatanRows(prev)
          : prev.laporanKegiatanTambahanRows
    }));
    if (showToast) {
      showToast(
        nextVal ? 'Tabel Laporan Kegiatan Tambahan diaktifkan.' : 'Tabel Laporan Kegiatan Tambahan dimatikan.',
        nextVal ? 'success' : 'info'
      );
    }
  };

  const handleToggleRppHarian = () => {
    const nextVal = !Boolean(inputs.aktifFiturRppHarian);
    setInputs((prev) => ({
      ...prev,
      aktifFiturRppHarian: nextVal,
      rppHarianData: syncRppWithInputs(
        prev.rppHarianData,
        prev.rhk || '1',
        prev.customTitle || prev.judul,
        getSelectedProblemSubtitle(prev)
      )
    }));
    if (showToast) {
      showToast(
        nextVal ? 'RPP Harian Pengasuhan diaktifkan & disesuaikan dengan RHK aktif.' : 'RPP Harian Pengasuhan dimatikan.',
        nextVal ? 'success' : 'info'
      );
    }
  };

  const handleToggleIceBreaking = () => {
    const nextVal = !Boolean(inputs.aktifFiturIceBreaking);
    setInputs((prev) => ({
      ...prev,
      aktifFiturIceBreaking: nextVal,
      iceBreakingData: prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1')
    }));
    if (showToast) {
      showToast(
        nextVal ? 'Fitur Ice Breaking diaktifkan di dokumen.' : 'Fitur Ice Breaking dimatikan.',
        nextVal ? 'success' : 'info'
      );
    }
  };

  const handleRandomIceBreaking = () => {
    const picked = getRandomIceBreakingPreset('all', inputs.iceBreakingData?.presetId);
    setInputs((prev) => ({
      ...prev,
      aktifFiturIceBreaking: true,
      iceBreakingData: cloneIceBreakingData(picked.data)
    }));
    if (showToast) {
      showToast(`Ice breaking "${picked.data.judul}" dipilih.`, 'success');
    }
  };

  const handleAddPresetKegiatanRow = (namaKegiatan: string, keterangan: string) => {
    const newRow: LaporanKegiatanTambahanRow = {
      id: `keg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      namaKegiatan,
      fotos: [],
      keterangan
    };
    setInputs((prev) => ({
      ...prev,
      aktifFiturLaporanKegiatanTambahan: true,
      laporanKegiatanTambahanRows: [...(prev.laporanKegiatanTambahanRows || []), newRow]
    }));
    if (showToast) showToast('Baris kegiatan ditambahkan ke tabel.', 'success');
  };

  const handleAddEmptyKegiatanRow = () => {
    const newRow: LaporanKegiatanTambahanRow = {
      id: `keg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      namaKegiatan: '',
      fotos: [],
      keterangan: ''
    };
    setInputs((prev) => ({
      ...prev,
      aktifFiturLaporanKegiatanTambahan: true,
      laporanKegiatanTambahanRows: [...(prev.laporanKegiatanTambahanRows || []), newRow]
    }));
  };

  const handleUpdateKegiatanRow = (rowId: string, patch: Partial<LaporanKegiatanTambahanRow>) => {
    setInputs((prev) => ({
      ...prev,
      laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).map((r) =>
        r.id === rowId ? { ...r, ...patch } : r
      )
    }));
  };

  const handleRemoveKegiatanRow = (rowId: string) => {
    setInputs((prev) => ({
      ...prev,
      laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).filter((r) => r.id !== rowId)
    }));
  };

  const handleUploadKegiatanRowPhotos = async (rowId: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingState((prev) => ({ ...prev, [rowId]: true }));
    try {
      const compressedList: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const compressed = await compressImage(files[i], {
          maxWidth: 1100,
          maxHeight: 1100,
          quality: 0.78
        });
        compressedList.push(compressed);
      }
      setInputs((prev) => ({
        ...prev,
        laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).map((r) =>
          r.id === rowId ? { ...r, fotos: [...(r.fotos || []), ...compressedList] } : r
        )
      }));
      if (showToast) showToast(`${compressedList.length} foto ditambahkan ke baris kegiatan.`, 'success');
    } catch {
      if (showToast) showToast('Gagal memproses foto kegiatan.', 'error');
    } finally {
      setUploadingState((prev) => ({ ...prev, [rowId]: false }));
    }
  };

  const handleRemoveKegiatanRowPhoto = (rowId: string, photoIdx: number) => {
    setInputs((prev) => ({
      ...prev,
      laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).map((r) =>
        r.id === rowId
          ? { ...r, fotos: (r.fotos || []).filter((_, idx) => idx !== photoIdx) }
          : r
      )
    }));
  };

  const applyStandarTnd = (val: ReportInputs['standarTnd']) => {
    if (val === 'permensos_8_2022') {
      setInputs((prev) => ({
        ...prev,
        standarTnd: 'permensos_8_2022',
        fontIsi: 'Arial, sans-serif',
        fontJudul: 'Arial, sans-serif',
        sizeIsi: '12pt',
        sizeJudul: '12pt',
        lineHeight: '1.5',
        paragraphSpacing: '0.5rem',
        marginTop: '2cm',
        marginBottom: '2.5cm',
        marginLeft: '3cm',
        marginRight: '2cm',
        paperSize: 'A4'
      }));
    } else if (val === 'produk_hukum') {
      setInputs((prev) => ({
        ...prev,
        standarTnd: 'produk_hukum',
        fontIsi: "'Bookman Old Style', Georgia, serif",
        fontJudul: "'Bookman Old Style', Georgia, serif",
        sizeIsi: '12pt',
        sizeJudul: '12pt',
        lineHeight: '1.5',
        marginTop: '2cm',
        marginBottom: '2.5cm',
        marginLeft: '3cm',
        marginRight: '2cm',
        paperSize: 'A4'
      }));
    } else if (val === 'klasik_tnr') {
      setInputs((prev) => ({
        ...prev,
        standarTnd: 'klasik_tnr',
        fontIsi: "'Times New Roman', Times, serif",
        fontJudul: "'Times New Roman', Times, serif",
        sizeIsi: '12pt',
        sizeJudul: '14pt',
        lineHeight: '1.5',
        marginTop: '2cm',
        marginBottom: '2.5cm',
        marginLeft: '3cm',
        marginRight: '2cm',
        paperSize: 'A4'
      }));
    } else {
      setInputs((prev) => ({ ...prev, standarTnd: 'custom' }));
    }
  };

  const currentRhkPresets = getPresetsForRhk(inputs.rhk || '1');
  const kegiatanTambahanRows: LaporanKegiatanTambahanRow[] = inputs.laporanKegiatanTambahanRows || [];
  const extraDocPhotos: FotoDokumentasiItem[] = inputs.fotoDokumentasiTambahan || [];
  const totalExtraPhotosCount =
    kegiatanTambahanRows.reduce((sum, r) => sum + (r.fotos?.length || 0), 0) +
    extraDocPhotos.filter((p) => Boolean(p.src)).length;

  const isJournalUnlocked = (() => {
    try {
      return (
        Boolean(inputs.aktifFiturJurnalIlmiah) ||
        Boolean(inputs.tampilkanCoverPenelitian) ||
        Boolean(inputs.modeLaporanKhusus) ||
        localStorage.getItem('peksos_hidden_journal_unlocked') === 'true'
      );
    } catch {
      return Boolean(inputs.aktifFiturJurnalIlmiah || inputs.tampilkanCoverPenelitian || inputs.modeLaporanKhusus);
    }
  })();

  // Unified search across DAILY_PRESETS and current RHK scenarios
  const cleanSearch = unifiedSearchQuery.trim().toLowerCase();
  const matchedPresets = cleanSearch
    ? Object.entries(DAILY_PRESETS).filter(([, p]) =>
        `${p.label || ''} ${p.judul} ${p.permasalahan}`.toLowerCase().includes(cleanSearch)
      )
    : [];
  const matchedScenarios =
    cleanSearch && inputs.rhk !== 'custom' && RHK_DATA[inputs.rhk]
      ? RHK_DATA[inputs.rhk].scenarios
          .map((sc, idx) => ({ sc, idx }))
          .filter(({ sc }) => `${sc.label} ${sc.p}`.toLowerCase().includes(cleanSearch))
      : [];

  const filteredArchives = archiveSearchQuery.trim()
    ? archives.filter((a) =>
        `${a.judul || ''} ${a.nomorSurat || ''} RHK ${a.rhk} ${a.tanggal || ''}`
          .toLowerCase()
          .includes(archiveSearchQuery.trim().toLowerCase())
      )
    : archives;

  return (
    <>
      <aside
        id="sidebar"
        className={`fixed md:relative inset-y-0 left-0 z-40 bg-white border-r border-slate-200 flex flex-col h-full print:hidden transition-transform duration-150 ease-out shrink-0 ${
          isOpen
            ? 'w-[88vw] sm:w-[350px] translate-x-0'
            : 'w-0 -translate-x-full overflow-hidden pointer-events-none border-none'
        }`}
      >
        {/* Clean 4-Tab Header */}
        <div className="p-3 border-b border-slate-200 bg-white shrink-0">
          <div className="flex items-center justify-between mb-2 md:hidden">
            <span className="text-xs font-bold text-slate-900">Panel Penyusun Laporan</span>
            {onToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebar}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('isi')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'isi'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Buat
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('foto')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'foto'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Foto {(inputs.foto1Src || inputs.foto2Src || totalExtraPhotosCount > 0) ? '•' : ''}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('identitas')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'identitas'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Identitas
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('arsip')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                activeTab === 'arsip'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Arsip ({archives.length})
            </button>
          </div>
        </div>

        {/* Sticky Reminder Notice When Draft Changed */}
        {needsRegenerate && (
          <div className="px-3 py-2 bg-amber-50 border-b border-amber-200 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <BellRing className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="text-[11px] font-semibold text-amber-950 truncate">
                Perubahan belum diterapkan
              </span>
            </div>
            <button
              type="button"
              onClick={() => onGenerateReport()}
              className="px-2.5 py-1 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-[10.5px] font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              Terapkan
            </button>
          </div>
        )}

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 text-xs">
          {/* ===============================================================
              TAB 1: BUAT LAPORAN (SIMPLE 3-STEP FLOW)
             =============================================================== */}
          {activeTab === 'isi' && (
            <div className="space-y-3.5">
              {/* Quick Tools Row */}
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowDiagnosisModal(true)}
                  className="py-2 px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Diagnosis SKP</span>
                </button>
                {onOpenPustakaRhk && (
                  <button
                    type="button"
                    onClick={onOpenPustakaRhk}
                    className="py-2 px-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <BookMarked className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Pustaka RHK</span>
                  </button>
                )}
              </div>

              {/* LANGKAH 1: PILIH RHK & TOPIK */}
              <div className="p-3 rounded-xl border border-slate-200 bg-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">1. Pilih RHK & Topik</span>
                  <span className="text-[10.5px] font-semibold text-blue-700">
                    {inputs.rhk === 'custom' ? 'Custom' : `RHK ${inputs.rhk}`}
                  </span>
                </div>

                <select
                  value={inputs.rhk}
                  onChange={handleRhkChange}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 font-semibold focus:outline-none focus:border-blue-600 cursor-pointer"
                >
                  <option value="1">RHK 1 — Bimbingan & Pengajaran Siswa</option>
                  <option value="2">RHK 2 — Kemandirian Peserta Didik</option>
                  <option value="3">RHK 3 — Bimbingan Aspek Kehidupan</option>
                  <option value="4">RHK 4 — Bimbingan Spiritual & Emosional</option>
                  <option value="5">RHK 5 — Pendampingan Siswa ABK</option>
                  <option value="6">RHK 6 — Penugasan Pimpinan & Drone</option>
                  <option value="custom">Custom RHK (Input Manual)</option>
                </select>

                {inputs.rhk === 'custom' && (
                  <input
                    type="text"
                    value={inputs.customTitle}
                    onChange={(e) => {
                      const val = e.target.value;
                      const nextJudul = val.trim().toUpperCase() || 'BIMBINGAN KHUSUS / CUSTOM';
                      setInputs((prev) => ({
                        ...prev,
                        customTitle: val,
                        judul: nextJudul,
                        rppHarianData: syncRppWithInputs(
                          prev.rppHarianData,
                          prev.rhk || 'custom',
                          nextJudul,
                          getSelectedProblemSubtitle(prev)
                        )
                      }));
                    }}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                    placeholder="Tulis judul Custom RHK..."
                  />
                )}

                {inputs.rhk === '6' && (
                  <button
                    type="button"
                    onClick={() => applyDailyPresetKey('tpl_rhk6_drone_sentra_lengkap')}
                    className="w-full py-2 px-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-semibold cursor-pointer text-center transition-colors"
                  >
                    Terapkan Surat Tugas Drone & Sentra Budi Perkasa
                  </button>
                )}

                {/* Unified Search Input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={unifiedSearchQuery}
                    onChange={(e) => setUnifiedSearchQuery(e.target.value)}
                    placeholder="Cari kasus (bangun tidur, sholat, makan, drone)..."
                    className="w-full text-[11px] pl-8 pr-7 py-1.5 border border-slate-200 rounded-lg bg-slate-50/70 text-slate-800 focus:outline-none focus:border-blue-600"
                  />
                  {unifiedSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setUnifiedSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {cleanSearch ? (
                  <div className="max-h-48 overflow-y-auto space-y-1 border border-slate-200 rounded-lg p-1.5 bg-slate-50/50">
                    {matchedPresets.length === 0 && matchedScenarios.length === 0 ? (
                      <p className="text-[11px] text-slate-500 text-center py-3">
                        Tidak ditemukan kasus untuk &ldquo;{unifiedSearchQuery}&rdquo;.
                      </p>
                    ) : (
                      <>
                        {matchedPresets.slice(0, 20).map(([key, p]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              applyDailyPresetKey(key);
                              setUnifiedSearchQuery('');
                            }}
                            className={`w-full text-left px-2 py-1.5 rounded text-[11px] flex items-center justify-between gap-2 cursor-pointer ${
                              inputs.dailyPreset === key
                                ? 'bg-blue-600 text-white font-semibold'
                                : 'bg-white hover:bg-blue-50 text-slate-800 border border-slate-200/70'
                            }`}
                          >
                            <span className="truncate">{p.label || p.judul}</span>
                            <span className="text-[9.5px] font-semibold opacity-80 shrink-0">
                              RHK {p.targetRhk}
                            </span>
                          </button>
                        ))}
                        {matchedScenarios.slice(0, 20).map(({ sc, idx }) => (
                          <button
                            key={`sc-${idx}`}
                            type="button"
                            onClick={() => {
                              applyScenarioByIndex(String(idx));
                              setUnifiedSearchQuery('');
                            }}
                            className={`w-full text-left px-2 py-1.5 rounded text-[11px] flex items-center justify-between gap-2 cursor-pointer ${
                              inputs.skenario === String(idx)
                                ? 'bg-blue-600 text-white font-semibold'
                                : 'bg-white hover:bg-blue-50 text-slate-800 border border-slate-200/70'
                            }`}
                          >
                            <span className="truncate">{sc.label}</span>
                            <span className="text-[9.5px] font-semibold opacity-80 shrink-0">
                              Kasus
                            </span>
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <select
                      value={inputs.dailyPreset}
                      onChange={(e) => applyDailyPresetKey(e.target.value)}
                      className="w-full text-[11px] p-2 border border-slate-200 rounded-lg bg-white text-slate-800 cursor-pointer"
                    >
                      <option value="">— Pilih Contoh Masalah Asrama —</option>
                      {PRESET_CATEGORY_GROUPS.map((grp) => (
                        <optgroup key={grp.label} label={grp.label}>
                          {Object.entries(DAILY_PRESETS)
                            .filter(([, p]) => grp.filter(p))
                            .map(([key, p]) => (
                              <option key={key} value={key}>
                                {(p.label || p.judul).replace(/^\[TEMPLATE RHK \d+\]\s*/i, '')}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>

                    {inputs.rhk !== 'custom' && RHK_DATA[inputs.rhk] && (
                      <select
                        value={inputs.skenario}
                        onChange={(e) => applyScenarioByIndex(e.target.value)}
                        className="w-full text-[11px] p-2 border border-slate-200 rounded-lg bg-white text-slate-800 cursor-pointer"
                      >
                        <option value="">
                          — Atau Pilih Kasus RHK {inputs.rhk} ({RHK_DATA[inputs.rhk].scenarios.length} Kasus) —
                        </option>
                        {RHK_DATA[inputs.rhk].scenarios.map((sc, i) => (
                          <option key={i} value={i}>
                            {sc.label}
                          </option>
                        ))}
                      </select>
                    )}

                    {customTemplates.length > 0 && (
                      <select
                        defaultValue=""
                        onChange={(e) => {
                          const found = customTemplates.find((t) => t.id === e.target.value);
                          if (found) {
                            const nextInputs: ReportInputs = {
                              ...inputs,
                              rhk: found.targetRhk || '1',
                              judul: RHK_DATA[found.targetRhk]?.judul || found.judul || 'CATATAN KUSTOM',
                              subJudulPermasalahan: '',
                              permasalahan: found.permasalahan,
                              solusi: found.solusi,
                              skenario: '',
                              dailyPreset: ''
                            };
                            nextInputs.subJudulPermasalahan = getSelectedProblemSubtitle(nextInputs);
                            nextInputs.rppHarianData = syncRppWithInputs(
                              inputs.rppHarianData,
                              nextInputs.rhk,
                              nextInputs.judul,
                              nextInputs.subJudulPermasalahan,
                              true
                            );
                            setInputs(nextInputs);
                            triggerAutoGenerateIfNotDemo(nextInputs);
                          }
                        }}
                        className="w-full text-[11px] p-2 border border-slate-200 rounded-lg bg-white text-slate-800 cursor-pointer"
                      >
                        <option value="">— Catatan Masalah Tersimpan ({customTemplates.length}) —</option>
                        {customTemplates.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.judul} (RHK {t.targetRhk || '1'})
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                )}
              </div>

              {/* LANGKAH 2: MASALAH & SOLUSI */}
              <div className="p-3 rounded-xl border border-slate-200 bg-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">2. Isi Masalah & Solusi</span>
                  <button
                    type="button"
                    onClick={() => setShowAiDrawer(!showAiDrawer)}
                    className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    {showAiDrawer ? 'Tutup Bantu Tulis' : '+ Bantu Tulis'}
                  </button>
                </div>

                {showAiDrawer && (
                  <div className="p-2.5 rounded-lg border border-blue-200 bg-blue-50/40 space-y-2">
                    <textarea
                      rows={2}
                      value={quickProblemInput}
                      onChange={(e) => setQuickProblemInput(e.target.value)}
                      placeholder="Tulis kejadian singkat untuk dibantu pilih RHK & susun laporan..."
                      className="w-full text-[11px] p-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                    />
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        disabled={isAiGenerating}
                        onClick={() =>
                          onGenerateFromProblem &&
                          onGenerateFromProblem(quickProblemInput.trim() || inputs.permasalahan, false)
                        }
                        className="py-1.5 px-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold text-[11px] flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        {isAiGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                        <span>Susun Otomatis</span>
                      </button>
                      <button
                        type="button"
                        disabled={isAiGenerating}
                        onClick={() =>
                          onGenerateFromProblem &&
                          onGenerateFromProblem(
                            quickProblemInput.trim() || inputs.permasalahan,
                            Boolean(inputs.modeLaporanKhusus)
                          )
                        }
                        className="py-1.5 px-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md font-semibold text-[11px] flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Wand2 className="w-3 h-3 text-amber-400" />
                        <span>Sesuai Mode</span>
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Judul Laporan {inputs.rhk !== 'custom' ? `(Terkunci RHK ${inputs.rhk})` : ''}
                  </label>
                  <input
                    type="text"
                    value={
                      inputs.rhk !== 'custom' && RHK_DATA[inputs.rhk]
                        ? RHK_DATA[inputs.rhk].judul
                        : inputs.judul
                    }
                    readOnly={inputs.rhk !== 'custom'}
                    onChange={(e) => {
                      if (inputs.rhk === 'custom') {
                        setInputs((prev) => ({ ...prev, judul: e.target.value }));
                      }
                    }}
                    className={`w-full text-[11px] p-2 border border-slate-200 rounded-lg font-semibold ${
                      inputs.rhk !== 'custom' ? 'bg-slate-100 text-slate-700' : 'bg-white text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-600">
                      Subjudul Permasalahan
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          subJudulPermasalahan: getSelectedProblemSubtitle({
                            ...prev,
                            subJudulPermasalahan: ''
                          })
                        }))
                      }
                      className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      Auto
                    </button>
                  </div>
                  <input
                    type="text"
                    value={inputs.subJudulPermasalahan ?? getSelectedProblemSubtitle(inputs)}
                    onChange={(e) =>
                      setInputs((prev) => ({ ...prev, subJudulPermasalahan: e.target.value }))
                    }
                    className="w-full text-[11px] p-2 border border-slate-200 rounded-lg bg-slate-50/70 text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Permasalahan / Dinamika Lapangan
                  </label>
                  <textarea
                    rows={3}
                    value={inputs.permasalahan}
                    onChange={(e) => setInputs((prev) => ({ ...prev, permasalahan: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white text-slate-900 leading-relaxed focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Solusi / Intervensi Pekerjaan Sosial
                  </label>
                  <textarea
                    rows={3}
                    value={inputs.solusi}
                    onChange={(e) => setInputs((prev) => ({ ...prev, solusi: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white text-slate-900 leading-relaxed focus:outline-none focus:border-blue-600"
                  />
                </div>

                {/* Data Sasaran & Capaian Terukur (SKP) */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-800">
                      Data Sasaran &amp; Capaian Terukur (SKP)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          tampilkanTabelCapaian: prev.tampilkanTabelCapaian === false ? true : false
                        }))
                      }
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        inputs.tampilkanTabelCapaian !== false
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {inputs.tampilkanTabelCapaian !== false ? 'Tampil di Laporan' : 'Disembunyikan'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                        Kelompok / Sasaran
                      </label>
                      <input
                        type="text"
                        value={inputs.sasaranKelompok || ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, sasaranKelompok: e.target.value }))}
                        placeholder="Peserta Didik Asrama Binaan"
                        className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                        Jumlah Peserta
                      </label>
                      <input
                        type="text"
                        value={inputs.jumlahPeserta || ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, jumlahPeserta: e.target.value }))}
                        placeholder="18 Anak"
                        className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      Waktu Pelaksanaan
                    </label>
                    <input
                      type="text"
                      value={inputs.waktuPelaksanaan || ''}
                      onChange={(e) => setInputs((prev) => ({ ...prev, waktuPelaksanaan: e.target.value }))}
                      placeholder="08.00 – 10.30 WIB"
                      className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                        Kondisi Awal (Sebelum)
                      </label>
                      <input
                        type="text"
                        value={inputs.capaianSebelum || ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, capaianSebelum: e.target.value }))}
                        placeholder="Kondisi awal..."
                        className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                        Capaian Akhir (Sesudah)
                      </label>
                      <input
                        type="text"
                        value={inputs.capaianSesudah || ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, capaianSesudah: e.target.value }))}
                        placeholder="Capaian akhir..."
                        className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* OPSI LANJUTAN (COLLAPSIBLE RINGKAS) */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-slate-800">
                    Opsi Format, Tabel Kegiatan & Fitur Khusus
                  </span>
                  {showAdvancedOptions ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {showAdvancedOptions && (
                  <div className="p-3 border-t border-slate-200 space-y-3 bg-slate-50/40">
                    {/* Tabel Laporan Kegiatan Quick Toggle */}
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-slate-200 bg-white">
                      <div className="min-w-0">
                        <span className="block text-[11px] font-bold text-slate-900">
                          Tabel Laporan Kegiatan (Foto Unlimited)
                        </span>
                        <span className="block text-[10px] text-slate-500">
                          {kegiatanTambahanRows.length} baris · {totalExtraPhotosCount} foto tambahan
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleLaporanKegiatanTambahan}
                        className={`px-2.5 py-1 rounded-md text-[10.5px] font-bold cursor-pointer shrink-0 ${
                          inputs.aktifFiturLaporanKegiatanTambahan
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {inputs.aktifFiturLaporanKegiatanTambahan ? 'ON' : 'OFF'}
                      </button>
                    </div>

                    {inputs.aktifFiturLaporanKegiatanTambahan && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10.5px] font-semibold text-slate-700">
                            Tambah Cepat Baris RHK {inputs.rhk}:
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveTab('foto')}
                            className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                          >
                            Kelola di Tab Foto →
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {currentRhkPresets.map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() =>
                                handleAddPresetKegiatanRow(preset.namaKegiatan, preset.keterangan)
                              }
                              className="px-2 py-1 rounded bg-white hover:bg-emerald-50 border border-slate-200 text-[10px] font-medium text-slate-800 cursor-pointer"
                            >
                              + {preset.namaKegiatan}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* RPP Harian Pengasuhan Quick Toggle */}
                    <div className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-[11px] font-bold text-slate-900">
                            RPP Harian Pengasuhan (Skema &amp; Adab)
                          </span>
                          <span className="block text-[10px] text-slate-500">
                            100 Variasi RPP per RHK · Variabel Fleksibel &amp; Kepsek
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleToggleRppHarian}
                          className={`px-2.5 py-1 rounded-md text-[10.5px] font-bold cursor-pointer shrink-0 ${
                            inputs.aktifFiturRppHarian
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {inputs.aktifFiturRppHarian ? 'ON' : 'OFF'}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowRppModal(true)}
                        className="w-full py-1.5 px-2.5 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-800 text-[11px] font-semibold cursor-pointer"
                      >
                        Pustaka 100 RPP, Variabel &amp; Kepsek →
                      </button>
                    </div>

                    {/* Ice Breaking & Penyegar Suasana Quick Toggle */}
                    <div className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-[11px] font-bold text-slate-900">
                            Ice Breaking &amp; Penyegar Suasana
                          </span>
                          <span className="block text-[10px] text-slate-500">
                            {ICE_BREAKING_PRESETS.length} permainan pembuka fokus &amp; kekompakan
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleToggleIceBreaking}
                          className={`px-2.5 py-1 rounded-md text-[10.5px] font-bold cursor-pointer shrink-0 ${
                            inputs.aktifFiturIceBreaking
                              ? 'bg-amber-500 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {inputs.aktifFiturIceBreaking ? 'ON' : 'OFF'}
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <select
                          value={inputs.iceBreakingData?.presetId || ''}
                          onChange={(e) => {
                            const found = ICE_BREAKING_PRESETS.find((p) => p.id === e.target.value);
                            if (!found) return;
                            setInputs((prev) => ({
                              ...prev,
                              aktifFiturIceBreaking: true,
                              iceBreakingData: cloneIceBreakingData(found.data)
                            }));
                            if (showToast) showToast(`Ice breaking "${found.data.judul}" diterapkan.`, 'success');
                          }}
                          className="flex-1 min-w-0 text-[10.5px] p-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 cursor-pointer"
                        >
                          <option value="">— Pilih dari {ICE_BREAKING_PRESETS.length} Ice Breaking —</option>
                          {ICE_BREAKING_KATEGORI_LIST.map((kat) => (
                            <optgroup key={kat} label={kat}>
                              {ICE_BREAKING_PRESETS.filter((p) => p.kategori === kat).map((item) => (
                                <option key={item.id} value={item.id}>
                                  {item.data.judul} ({item.data.durasi})
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={handleRandomIceBreaking}
                          className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 cursor-pointer shrink-0"
                          title="Acak Ice Breaking"
                        >
                          <Shuffle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Standar TND */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Standar Tata Naskah Dinas (Permensos 8/2022)
                      </label>
                      <select
                        value={inputs.standarTnd || 'permensos_8_2022'}
                        onChange={(e) => applyStandarTnd(e.target.value as ReportInputs['standarTnd'])}
                        className="w-full text-[11px] p-2 border border-slate-200 rounded-lg bg-white text-slate-800 cursor-pointer"
                      >
                        <option value="permensos_8_2022">Permensos 8/2022 — Arial 12pt (2/2,5/3/2 cm)</option>
                        <option value="produk_hukum">Produk Hukum — Bookman Old Style 12pt</option>
                        <option value="klasik_tnr">Klasik — Times New Roman 12pt</option>
                        <option value="custom">Kustom (Atur di Tab Identitas)</option>
                      </select>
                    </div>

                    {/* Hidden Journal & Cover Options (only shown if unlocked) */}
                    {isJournalUnlocked && (
                      <div className="p-2.5 rounded-lg border border-indigo-200 bg-white space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-800">
                            Cover Penelitian (Hal. 1) & Daftar Isi
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setInputs((prev) => ({
                                ...prev,
                                tampilkanCoverPenelitian: !prev.tampilkanCoverPenelitian
                              }))
                            }
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                              inputs.tampilkanCoverPenelitian
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {inputs.tampilkanCoverPenelitian ? 'ON' : 'OFF'}
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-800">
                            Format Bab A–G + Tabel Kegiatan
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setInputs((prev) => ({
                                ...prev,
                                modeLaporanKhusus: !prev.modeLaporanKhusus
                              }))
                            }
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                              inputs.modeLaporanKhusus
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {inputs.modeLaporanKhusus ? 'BAB A-G' : 'I-V'}
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-800 flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Mode Jurnal Ilmiah</span>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setInputs((prev) => ({
                                ...prev,
                                aktifFiturJurnalIlmiah: !prev.aktifFiturJurnalIlmiah
                              }))
                            }
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                              inputs.aktifFiturJurnalIlmiah
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {inputs.aktifFiturJurnalIlmiah ? 'ON' : 'OFF'}
                          </button>
                        </div>

                        {Boolean(inputs.aktifFiturJurnalIlmiah) && (
                          <div className="pt-1.5 border-t border-slate-100 space-y-1.5">
                            <select
                              defaultValue=""
                              onChange={(e) => {
                                const preset = SCIENTIFIC_JOURNAL_PRESETS.find(
                                  (p) => p.id === e.target.value
                                );
                                if (!preset || !setOutputs) return;
                                setOutputs((prev) => {
                                  const currentRefs = Array.isArray(prev.khususReferensi)
                                    ? prev.khususReferensi
                                    : [];
                                  return {
                                    ...prev,
                                    khususKajianTeori: `${preset.kutipanTeori}\n\n${
                                      prev.khususKajianTeori || ''
                                    }`.trim(),
                                    khususReferensi: currentRefs.includes(preset.sitasiApa)
                                      ? currentRefs
                                      : [preset.sitasiApa, ...currentRefs]
                                  };
                                });
                                if (showToast) showToast('Kutipan jurnal ditambahkan.', 'success');
                                e.target.value = '';
                              }}
                              className="w-full text-[11px] p-1.5 border border-indigo-200 rounded bg-white"
                            >
                              <option value="">+ Sisipkan Kutipan Jurnal</option>
                              {SCIENTIFIC_JOURNAL_PRESETS.map((jp) => (
                                <option key={jp.id} value={jp.id}>
                                  {jp.label}
                                </option>
                              ))}
                            </select>

                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  const scholarly = generateContextualReferences(
                                    inputs.rhk || '1',
                                    inputs.permasalahan || '',
                                    inputs.solusi || '',
                                    inputs.kopUnitKerja
                                  );
                                  if (setOutputs) {
                                    setOutputs((prev) => ({
                                      ...prev,
                                      khususAbstrak: scholarly.abstrak,
                                      khususKataKunci: scholarly.kataKunci,
                                      khususKajianTeori: scholarly.kajianTeori,
                                      khususReferensi: scholarly.referensi
                                    }));
                                  }
                                  if (showToast) showToast('Kajian ilmiah diperbarui.', 'success');
                                }}
                                className="flex-1 py-1 px-2 bg-indigo-600 text-white rounded text-[10.5px] font-semibold cursor-pointer"
                              >
                                Susun Jurnal Otomatis
                              </button>
                              <button
                                type="button"
                                onClick={() => setShowAddJournalForm(!showAddJournalForm)}
                                className="px-2 py-1 border border-indigo-200 text-indigo-700 rounded text-[10.5px] font-semibold cursor-pointer"
                              >
                                + Manual
                              </button>
                            </div>

                            {showAddJournalForm && (
                              <div className="space-y-1.5 pt-1">
                                <input
                                  type="text"
                                  value={customJournalAuthor}
                                  onChange={(e) => setCustomJournalAuthor(e.target.value)}
                                  placeholder="Penulis & Tahun"
                                  className="w-full text-[11px] p-1.5 border border-slate-200 rounded"
                                />
                                <input
                                  type="text"
                                  value={customJournalTitle}
                                  onChange={(e) => setCustomJournalTitle(e.target.value)}
                                  placeholder="Judul Artikel"
                                  className="w-full text-[11px] p-1.5 border border-slate-200 rounded"
                                />
                                <input
                                  type="text"
                                  value={customJournalSource}
                                  onChange={(e) => setCustomJournalSource(e.target.value)}
                                  placeholder="Nama Jurnal / Penerbit"
                                  className="w-full text-[11px] p-1.5 border border-slate-200 rounded"
                                />
                                <textarea
                                  rows={2}
                                  value={customJournalQuote}
                                  onChange={(e) => setCustomJournalQuote(e.target.value)}
                                  placeholder="Ringkasan kutipan..."
                                  className="w-full text-[11px] p-1.5 border border-slate-200 rounded"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!customJournalAuthor.trim() && !customJournalTitle.trim()) return;
                                    const apaCitation = `${customJournalAuthor.trim() || 'Penulis. (2025)'}. ${customJournalTitle.trim()}. ${customJournalSource.trim() || 'Kemensos RI'}.`;
                                    if (setOutputs) {
                                      setOutputs((prev) => ({
                                        ...prev,
                                        khususKajianTeori: customJournalQuote.trim()
                                          ? `${prev.khususKajianTeori || ''}\n\n${customJournalQuote.trim()}`.trim()
                                          : prev.khususKajianTeori,
                                        khususReferensi: [apaCitation, ...(prev.khususReferensi || [])]
                                      }));
                                    }
                                    setCustomJournalAuthor('');
                                    setCustomJournalTitle('');
                                    setCustomJournalSource('');
                                    setCustomJournalQuote('');
                                    setShowAddJournalForm(false);
                                  }}
                                  className="w-full py-1 bg-slate-900 text-white rounded text-[10.5px] font-semibold cursor-pointer"
                                >
                                  Masukkan Jurnal
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Quick JSON & Settings Link */}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <label className="flex items-center gap-1.5 text-[10.5px] text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={autoDownloadJson}
                          onChange={(e) => {
                            const next = e.target.checked;
                            setAutoDownloadJson(next);
                            try {
                              localStorage.setItem('peksos_auto_download_json', next ? 'true' : 'false');
                            } catch {}
                          }}
                          className="rounded text-blue-600"
                        />
                        <span>Auto-unduh .JSON</span>
                      </label>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (outputs) {
                              downloadReportJsonFile(
                                {
                                  ...inputs,
                                  ...outputs,
                                  id: Date.now(),
                                  timestamp: new Date().toLocaleDateString('id-ID')
                                },
                                'Laporan_JSON'
                              );
                            } else if (onExportArchivesJson) {
                              onExportArchivesJson();
                            }
                          }}
                          className="px-2 py-1 rounded border border-slate-200 bg-white text-[10.5px] font-semibold text-slate-700 cursor-pointer"
                        >
                          Unduh .JSON
                        </button>
                        {onOpenSettings && (
                          <button
                            type="button"
                            onClick={onOpenSettings}
                            className="px-2 py-1 rounded border border-slate-200 bg-white text-[10.5px] font-semibold text-blue-600 flex items-center gap-1 cursor-pointer"
                          >
                            <Settings className="w-3 h-3" />
                            <span>Fitur Lain</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* LANGKAH 3: GENERATE & SIMPAN */}
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                {needsRegenerate ? (
                  <p className="text-[11px] font-semibold text-amber-800 flex items-center gap-1.5">
                    <BellRing className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Jangan lupa klik Buat Laporan agar perubahan diterapkan.</span>
                  </p>
                ) : hasGeneratedToday ? (
                  <p className="text-[11px] font-medium text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      Sudah disusun hari ini{lastGeneratedTimeLabel ? ` (${lastGeneratedTimeLabel})` : ''}
                    </span>
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-600 flex items-center gap-1.5">
                    <BellRing className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Pilih RHK atau klik Buat Laporan untuk menyusun naskah.</span>
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onGenerateReport()}
                    className={`py-2.5 px-3 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      needsRegenerate
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <Wand2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Buat Laporan</span>
                  </button>
                  <button
                    type="button"
                    onClick={onGenerateAI}
                    disabled={isAiGenerating}
                    className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    {isAiGenerating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                        <span>Menyusun...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>Perhalus Bahasa</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 pt-0.5">
                  <span className="truncate tabular-nums">
                    {lastAutosaveTime ? `Tersimpan ${lastAutosaveTime}` : 'Auto-simpan aktif'}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={onManualDraftSave}
                      className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <Save className="w-3 h-3" />
                      <span>Simpan</span>
                    </button>
                    <button
                      type="button"
                      onClick={onResetDraft}
                      className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-red-50 hover:text-red-600 text-slate-600 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===============================================================
              TAB 2: FOTO & TABEL KEGIATAN
             =============================================================== */}
          {activeTab === 'foto' && (
            <div className="space-y-4">
              {/* Menu Atur Skala Foto */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-blue-600" />
                    <span>Atur Skala Foto</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setInputs((prev) => ({
                        ...prev,
                        skalaFotoLaporan: 100,
                        skalaFotoDokumentasi: 100,
                        foto1Scale: undefined,
                        foto2Scale: undefined,
                        fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((item) => ({
                          ...item,
                          scale: undefined
                        }))
                      }));
                      if (showToast) showToast('Skala foto direset ke 100%.', 'info');
                    }}
                    className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                  >
                    Reset 100%
                  </button>
                </div>

                {/* Skala Foto di Laporan */}
                <div className="p-2.5 bg-white rounded-lg border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-800">Skala Foto Laporan (Tabel)</span>
                    <span className="font-mono font-bold text-blue-700 tabular-nums">
                      {inputs.skalaFotoLaporan || 100}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={160}
                    step={5}
                    value={inputs.skalaFotoLaporan || 100}
                    onChange={(e) =>
                      setInputs((prev) => ({
                        ...prev,
                        skalaFotoLaporan: parseInt(e.target.value, 10) || 100
                      }))
                    }
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="grid grid-cols-4 gap-1">
                    {[70, 100, 125, 150].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setInputs((prev) => ({ ...prev, skalaFotoLaporan: val }))}
                        className={`py-1 rounded text-[10px] font-semibold border cursor-pointer tabular-nums ${
                          (inputs.skalaFotoLaporan || 100) === val
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skala Foto Dokumentasi */}
                <div className="p-2.5 bg-white rounded-lg border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-800">Skala Foto Dokumentasi</span>
                    <span className="font-mono font-bold text-blue-700 tabular-nums">
                      {inputs.skalaFotoDokumentasi || 100}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={160}
                    step={5}
                    value={inputs.skalaFotoDokumentasi || 100}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10) || 100;
                      setInputs((prev) => ({
                        ...prev,
                        skalaFotoDokumentasi: val,
                        foto1Scale: val,
                        foto2Scale: val,
                        fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((p) => ({
                          ...p,
                          scale: val
                        }))
                      }));
                    }}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="grid grid-cols-4 gap-1">
                    {[70, 100, 125, 150].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            skalaFotoDokumentasi: val,
                            foto1Scale: val,
                            foto2Scale: val,
                            fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((p) => ({
                              ...p,
                              scale: val
                            }))
                          }))
                        }
                        className={`py-1 rounded text-[10px] font-semibold border cursor-pointer tabular-nums ${
                          (inputs.skalaFotoDokumentasi || 100) === val
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Foto 1 */}
              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Foto Dokumentasi 1</span>
                  </span>
                  {inputs.foto1Src && (
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto1Src: '' }))}
                      className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('foto1Src', e)}
                  className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border file:border-slate-200 file:bg-slate-50 file:font-semibold cursor-pointer"
                />
                {inputs.foto1Src && (
                  <div className="space-y-1.5">
                    <img
                      src={inputs.foto1Src}
                      alt="Preview Foto 1"
                      referrerPolicy="no-referrer"
                      className="w-full h-32 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="flex items-center justify-between text-[10.5px] bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-700 tabular-nums">
                        Skala: {inputs.foto1Scale || inputs.skalaFotoDokumentasi || 100}%
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              foto1Scale: Math.max(40, (prev.foto1Scale || prev.skalaFotoDokumentasi || 100) - 10)
                            }))
                          }
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setInputs((prev) => ({ ...prev, foto1Scale: 100 }))}
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold cursor-pointer"
                        >
                          100%
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              foto1Scale: Math.min(160, (prev.foto1Scale || prev.skalaFotoDokumentasi || 100) + 10)
                            }))
                          }
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <input
                  type="text"
                  value={inputs.foto1Caption || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, foto1Caption: e.target.value }))}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                  placeholder="Caption Foto 1"
                />
                <input
                  type="text"
                  value={inputs.foto1Meta || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, foto1Meta: e.target.value }))}
                  className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-slate-50/70 text-slate-700"
                  placeholder="Waktu & Lokasi Foto 1 (opsional, misal: 30 Juli 2026, 09.15 WIB · Aula Asrama)"
                />
                <div className="flex flex-wrap gap-1">
                  {getCaptionSuggestions(inputs.judul || inputs.customTitle || '', 1).map((sugg, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto1Caption: sugg }))}
                      className="text-[10px] px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 truncate max-w-full cursor-pointer"
                    >
                      {sugg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Foto 2 */}
              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Foto Dokumentasi 2</span>
                  </span>
                  {inputs.foto2Src && (
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto2Src: '' }))}
                      className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('foto2Src', e)}
                  className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border file:border-slate-200 file:bg-slate-50 file:font-semibold cursor-pointer"
                />
                {inputs.foto2Src && (
                  <div className="space-y-1.5">
                    <img
                      src={inputs.foto2Src}
                      alt="Preview Foto 2"
                      referrerPolicy="no-referrer"
                      className="w-full h-32 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="flex items-center justify-between text-[10.5px] bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                      <span className="font-semibold text-slate-700 tabular-nums">
                        Skala: {inputs.foto2Scale || inputs.skalaFotoDokumentasi || 100}%
                      </span>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              foto2Scale: Math.max(40, (prev.foto2Scale || prev.skalaFotoDokumentasi || 100) - 10)
                            }))
                          }
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setInputs((prev) => ({ ...prev, foto2Scale: 100 }))}
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold cursor-pointer"
                        >
                          100%
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              foto2Scale: Math.min(160, (prev.foto2Scale || prev.skalaFotoDokumentasi || 100) + 10)
                            }))
                          }
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <input
                  type="text"
                  value={inputs.foto2Caption || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, foto2Caption: e.target.value }))}
                  className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                  placeholder="Caption Foto 2"
                />
                <input
                  type="text"
                  value={inputs.foto2Meta || ''}
                  onChange={(e) => setInputs((prev) => ({ ...prev, foto2Meta: e.target.value }))}
                  className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-slate-50/70 text-slate-700"
                  placeholder="Waktu & Lokasi Foto 2 (opsional, misal: 30 Juli 2026, 10.00 WIB · Ruang Asrama)"
                />
                <div className="flex flex-wrap gap-1">
                  {getCaptionSuggestions(inputs.judul || inputs.customTitle || '', 2).map((sugg, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto2Caption: sugg }))}
                      className="text-[10px] px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 truncate max-w-full cursor-pointer"
                    >
                      {sugg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra Documentation Photos */}
              {extraDocPhotos.map((item, idx) => {
                const photoNum = idx + 3;
                const currentScale = item.scale || inputs.skalaFotoDokumentasi || 100;
                return (
                  <div key={item.id} className="p-3 bg-white rounded-xl border border-blue-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">Foto Dokumentasi {photoNum}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExtraDocPhoto(item.id)}
                        className="text-[11px] font-semibold text-red-600 hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Hapus</span>
                      </button>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadSingleExtraDocPhoto(item.id, e)}
                      className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border file:border-slate-200 file:bg-slate-50 file:font-semibold cursor-pointer"
                    />
                    {item.src && (
                      <div className="space-y-1.5">
                        <img
                          src={item.src}
                          alt={`Preview Foto ${photoNum}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-32 object-cover rounded-lg border border-slate-200"
                        />
                        <div className="flex items-center justify-between text-[10.5px] bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                          <span className="font-semibold text-slate-700 tabular-nums">Skala: {currentScale}%</span>
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateExtraDocPhoto(item.id, { scale: Math.max(40, currentScale - 10) })
                              }
                              className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold cursor-pointer"
                            >
                              -
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateExtraDocPhoto(item.id, { scale: 100 })}
                              className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold cursor-pointer"
                            >
                              100%
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateExtraDocPhoto(item.id, { scale: Math.min(160, currentScale + 10) })
                              }
                              className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                    <input
                      type="text"
                      value={item.caption || ''}
                      onChange={(e) => handleUpdateExtraDocPhoto(item.id, { caption: e.target.value })}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                      placeholder={`Caption Foto ${photoNum}`}
                    />
                    <input
                      type="text"
                      value={item.waktuLokasi || ''}
                      onChange={(e) => handleUpdateExtraDocPhoto(item.id, { waktuLokasi: e.target.value })}
                      className="w-full text-[11px] p-1.5 border border-slate-200 rounded-lg bg-slate-50/70 text-slate-700"
                      placeholder={`Waktu & Lokasi Foto ${photoNum} (opsional)`}
                    />
                  </div>
                );
              })}

              {/* Add Unlimited Documentation Photos */}
              <div className="p-3 bg-blue-50/40 rounded-xl border border-dashed border-blue-300 space-y-2">
                <span className="block text-xs font-bold text-slate-800">Tambah Foto Dokumentasi</span>
                <label className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>
                    {uploadingState.addDocPhotos ? 'Memproses...' : '+ Upload Foto Dokumentasi'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      handleUploadNewDocPhotos(e.target.files);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleAddEmptyDocPhotoSlot}
                  className="w-full py-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-blue-600" />
                  <span>Tambah Slot Foto Baru</span>
                </button>
              </div>

              {/* Tabel Laporan Kegiatan Tambahan (Unlimited) */}
              <div
                className={`p-3 rounded-xl border space-y-3 ${
                  inputs.aktifFiturLaporanKegiatanTambahan
                    ? 'bg-emerald-50/40 border-emerald-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <TableProperties className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Tabel Laporan Kegiatan (Unlimited)</span>
                    </span>
                    <p className="text-[10.5px] text-slate-600 mt-0.5">
                      Tabel No, Nama Kegiatan, Foto (Unlimited), Keterangan & Tanda Tangan.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(inputs.aktifFiturLaporanKegiatanTambahan)}
                    onClick={handleToggleLaporanKegiatanTambahan}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                      inputs.aktifFiturLaporanKegiatanTambahan ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                        inputs.aktifFiturLaporanKegiatanTambahan ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {inputs.aktifFiturLaporanKegiatanTambahan && (
                  <div className="space-y-2.5 pt-2 border-t border-emerald-200">
                    <div className="flex flex-wrap gap-1">
                      {currentRhkPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            handleAddPresetKegiatanRow(preset.namaKegiatan, preset.keterangan)
                          }
                          className="px-2 py-1 rounded bg-white hover:bg-emerald-100 border border-emerald-200 text-[10px] font-semibold text-emerald-950 cursor-pointer"
                        >
                          + {preset.namaKegiatan}
                        </button>
                      ))}
                    </div>

                    {kegiatanTambahanRows.map((row, idx) => (
                      <div key={row.id} className="p-2.5 rounded-lg border border-emerald-200 bg-white space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-900">
                            Baris #{idx + 1} · {(row.fotos || []).length} Foto
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveKegiatanRow(row.id)}
                            className="text-[10.5px] font-semibold text-red-600 hover:underline flex items-center gap-0.5 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Hapus</span>
                          </button>
                        </div>

                        <input
                          type="text"
                          value={row.namaKegiatan}
                          onChange={(e) =>
                            handleUpdateKegiatanRow(row.id, { namaKegiatan: e.target.value })
                          }
                          placeholder="Nama Kegiatan..."
                          className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50 font-semibold"
                        />

                        <textarea
                          rows={2}
                          value={row.keterangan}
                          onChange={(e) =>
                            handleUpdateKegiatanRow(row.id, { keterangan: e.target.value })
                          }
                          placeholder="Keterangan Kegiatan..."
                          className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50"
                        />

                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-semibold cursor-pointer">
                          <ImagePlus className="w-3.5 h-3.5" />
                          <span>{uploadingState[row.id] ? 'Memproses...' : 'Upload Foto (Unlimited)'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => {
                              handleUploadKegiatanRowPhotos(row.id, e.target.files);
                              e.target.value = '';
                            }}
                            className="hidden"
                          />
                        </label>

                        {row.fotos && row.fotos.length > 0 && (
                          <div className="grid grid-cols-3 gap-1.5">
                            {row.fotos.map((src, pIdx) => (
                              <div key={pIdx} className="relative">
                                <img
                                  src={src}
                                  alt={`Kegiatan ${idx + 1} Foto ${pIdx + 1}`}
                                  className="w-full h-14 object-cover rounded border border-slate-200"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveKegiatanRowPhoto(row.id, pIdx)}
                                  className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center cursor-pointer"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={handleAddEmptyKegiatanRow}
                      className="w-full py-1.5 px-2.5 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 font-semibold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Baris Kegiatan</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===============================================================
              TAB 3: IDENTITAS, SURAT & KOP
             =============================================================== */}
          {activeTab === 'identitas' && (
            <div className="space-y-3">
              {/* Group 1: Surat & Pejabat */}
              <div className="p-3 rounded-xl border border-slate-200 bg-white space-y-2.5">
                <span className="block text-xs font-bold text-slate-900">
                  Identitas Wali Asuh & Nomor Surat
                </span>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-600">Nomor Surat</label>
                    <button
                      type="button"
                      onClick={() => setShowSuratSettings(!showSuratSettings)}
                      className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      {showSuratSettings ? 'Tutup Format' : 'Format Otomatis'}
                    </button>
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={inputs.nomorSurat || ''}
                      onChange={(e) => setInputs((prev) => ({ ...prev, nomorSurat: e.target.value }))}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg font-mono bg-white tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const nextSeq = suratSeq + 1;
                        setSuratSeq(nextSeq);
                        const computed = formatSuratNumber(nextSeq, suratPattern, inputs.tanggalPicker);
                        setInputs((prev) => ({ ...prev, nomorSurat: computed }));
                      }}
                      className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg text-xs border border-slate-200 cursor-pointer shrink-0 tabular-nums"
                    >
                      +1
                    </button>
                  </div>

                  {showSuratSettings && (
                    <div className="mt-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                      <label className="flex items-center gap-1.5 text-[11px] text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isAutoSuratEnabled}
                          onChange={(e) => setIsAutoSuratEnabled(e.target.checked)}
                          className="rounded text-blue-600"
                        />
                        <span>Auto-Sync Tanggal</span>
                      </label>
                      <select
                        value={suratPattern}
                        onChange={(e) => setSuratPattern(e.target.value)}
                        className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-white font-mono"
                      >
                        <option value="B-{XXX}/SRT.31/PLM/{MM}/{YYYY}">B-104/SRT.31/PLM/07/2026</option>
                        <option value="B-{XXX}/SRT.31/PLM/{ROMAN}/{YYYY}">B-104/SRT.31/PLM/VII/2026</option>
                        <option value="LAP-{XXX}/SRT.31/{MM}/{YYYY}">LAP-104/SRT.31/07/2026</option>
                      </select>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-600">Urutan Saat Ini:</span>
                        <input
                          type="number"
                          value={suratSeq}
                          onChange={(e) => setSuratSeq(Math.max(1, parseInt(e.target.value, 10) || 1))}
                          className="w-20 text-center font-mono p-1 border border-slate-200 rounded bg-white tabular-nums"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Tempat</label>
                    <input
                      type="text"
                      value={inputs.tempat}
                      onChange={(e) => setInputs((prev) => ({ ...prev, tempat: e.target.value }))}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Tanggal</label>
                    <input
                      type="date"
                      value={inputs.tanggalPicker}
                      onChange={handleDatePickerChange}
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white cursor-pointer tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Teks Tanggal Laporan
                  </label>
                  <input
                    type="text"
                    value={inputs.tanggal}
                    onChange={(e) => setInputs((prev) => ({ ...prev, tanggal: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-600">
                      Identitas Penulis &amp; Pengesahan
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setWaliProfiles(getSavedWaliProfiles());
                        setKepsekProfiles(getSavedKepsekProfiles());
                        setWaliAutoConfig(getWaliAutoConfig());
                        setShowWaliAutoPanel(!showWaliAutoPanel);
                      }}
                      className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      {showWaliAutoPanel ? 'Tutup Otomatis' : 'Nama & NIP Otomatis'}
                    </button>
                  </div>

                  {showWaliAutoPanel && (
                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                      <label className="flex items-center gap-1.5 text-[11px] text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={waliAutoConfig.autoSyncEnabled && waliAutoConfig.autoRememberOnReset}
                          onChange={(e) => {
                            const nextCfg = saveWaliAutoConfig({
                              autoSyncEnabled: e.target.checked,
                              autoRememberOnReset: e.target.checked,
                            });
                            setWaliAutoConfig(nextCfg);
                          }}
                          className="rounded text-blue-600"
                        />
                        <span>Ingat &amp; sinkronkan Nama + NIP otomatis di semua dokumen</span>
                      </label>

                      <div className="flex items-center gap-1.5">
                        <select
                          value={waliAutoConfig.activeProfileId || ''}
                          onChange={(e) => {
                            const selected = waliProfiles.find((p) => p.id === e.target.value);
                            if (selected) applyWaliProfile(selected);
                          }}
                          className="flex-1 min-w-0 text-[11px] p-1.5 border border-slate-200 rounded bg-white text-slate-800"
                        >
                          <option value="">
                            {waliProfiles.length > 0
                              ? `-- Pilih Profil Wali Asuh (${waliProfiles.length}) --`
                              : '-- Belum ada profil tersimpan --'}
                          </option>
                          {waliProfiles.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.nama}{p.nip ? ` (${p.nip})` : ''}
                            </option>
                          ))}
                        </select>

                        {waliProfiles.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = getNextRotatedWaliProfile(inputs.nama);
                              if (next) applyWaliProfile(next);
                            }}
                            title="Ganti otomatis ke Wali Asuh berikutnya (rotasi sif)"
                            className="px-2 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded text-[10.5px] font-semibold cursor-pointer flex items-center gap-1 shrink-0"
                          >
                            <Shuffle className="w-3 h-3" />
                            <span>Rotasi</span>
                          </button>
                        )}

                        {waliAutoConfig.activeProfileId && waliProfiles.some((p) => p.id === waliAutoConfig.activeProfileId) && (
                          <button
                            type="button"
                            onClick={() => {
                              if (!waliAutoConfig.activeProfileId) return;
                              const nextList = deleteWaliProfile(waliAutoConfig.activeProfileId);
                              setWaliProfiles(nextList);
                              setWaliAutoConfig(getWaliAutoConfig());
                              showToast?.('Profil Wali Asuh dihapus dari daftar.', 'info');
                            }}
                            title="Hapus profil terpilih"
                            className="p-1.5 text-red-600 hover:bg-red-50 border border-slate-200 rounded bg-white cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={handleSaveCurrentWaliProfile}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10.5px] font-semibold cursor-pointer flex items-center gap-1"
                        >
                          <Save className="w-3 h-3" />
                          <span>Simpan Nama &amp; NIP Ini</span>
                        </button>
                        <span className="text-[10px] text-slate-500">
                          {waliProfiles.length} profil tersimpan
                        </span>
                      </div>
                    </div>
                  )}

                  <datalist id="wali-asuh-nama-datalist">
                    {waliProfiles.map((p) => (
                      <option key={p.id} value={p.nama}>
                        {p.nip ? `NIP. ${p.nip}` : ''}
                      </option>
                    ))}
                  </datalist>

                  <datalist id="kepsek-nama-datalist">
                    {kepsekProfiles.map((k) => (
                      <option key={`${k.nama}-${k.nip}`} value={k.nama}>
                        {k.nip ? `NIP. ${k.nip}` : ''}
                      </option>
                    ))}
                  </datalist>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Nama Wali Asuh
                      </label>
                      <input
                        type="text"
                        list="wali-asuh-nama-datalist"
                        value={inputs.nama}
                        onChange={(e) => {
                          const nextNama = e.target.value;
                          const matched = findSavedProfileByName(nextNama);
                          setInputs((prev) => ({
                            ...prev,
                            nama: nextNama,
                            ...(matched && isValidNip(matched.nip) ? { nip: matched.nip } : {}),
                            ...(matched?.tempat && !prev.tempat ? { tempat: matched.tempat } : {}),
                            ...(matched?.kepsekNama && !prev.kepsekNama
                              ? { kepsekNama: matched.kepsekNama }
                              : {}),
                            ...(matched?.kepsekNip && !isValidNip(prev.kepsekNip)
                              ? { kepsekNip: matched.kepsekNip }
                              : {}),
                          }));
                        }}
                        placeholder="Isi nama lengkap & gelar..."
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        NIP / NI PPPK
                      </label>
                      <input
                        type="text"
                        value={inputs.nip}
                        onChange={(e) => setInputs((prev) => ({ ...prev, nip: e.target.value }))}
                        placeholder="NIP terisi otomatis / ketik..."
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white font-mono tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Nama Kepala Sekolah
                      </label>
                      <input
                        type="text"
                        list="kepsek-nama-datalist"
                        value={inputs.kepsekNama || ''}
                        placeholder="Mengetahui Kepsek..."
                        onChange={(e) => {
                          const nextKepsek = e.target.value;
                          const matchedKepsek = findSavedKepsekByName(nextKepsek);
                          setInputs((prev) => ({
                            ...prev,
                            kepsekNama: nextKepsek,
                            ...(matchedKepsek && isValidNip(matchedKepsek.nip)
                              ? { kepsekNip: matchedKepsek.nip }
                              : {}),
                            ...(matchedKepsek?.jabatan && !prev.kepsekJabatan
                              ? { kepsekJabatan: matchedKepsek.jabatan }
                              : {}),
                          }));
                        }}
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        NIP Kepsek
                      </label>
                      <input
                        type="text"
                        value={inputs.kepsekNip || ''}
                        placeholder="NIP Kepsek otomatis..."
                        onChange={(e) => setInputs((prev) => ({ ...prev, kepsekNip: e.target.value }))}
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white font-mono tabular-nums"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-slate-600 mb-0.5">
                        Jabatan Pengesah (Mengetahui)
                      </label>
                      <input
                        type="text"
                        value={inputs.kepsekJabatan || ''}
                        placeholder="Kepala Sekolah"
                        onChange={(e) => setInputs((prev) => ({ ...prev, kepsekJabatan: e.target.value }))}
                        className="w-full text-xs p-1.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          sertakanPengesahanKepsekUtama: !Boolean(prev.sertakanPengesahanKepsekUtama)
                        }))
                      }
                      className={`w-full py-1.5 px-2.5 rounded-lg border text-[11px] font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                        inputs.sertakanPengesahanKepsekUtama
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>Tampilkan Pengesahan Kepsek di Laporan Utama</span>
                      <span>{inputs.sertakanPengesahanKepsekUtama ? 'AKTIF' : 'OFF'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Group 2: Logo & Kop Surat */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdKop(!openIdKop)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer"
                >
                  <span className="text-xs font-bold text-slate-900">Logo & Kop Instansi</span>
                  {openIdKop ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {openIdKop && (
                  <div className="p-3 border-t border-slate-200 space-y-2.5">
                    <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setInputs((prev) => ({ ...prev, showLogo2: false }))}
                        className={`py-1.5 rounded text-xs font-semibold cursor-pointer ${
                          !inputs.showLogo2 ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        1 Logo (Tengah / Kiri)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            showLogo2: true,
                            logo2Src: prev.logo2Src || DEFAULT_KEMENSOS_LOGO
                          }))
                        }
                        className={`py-1.5 rounded text-xs font-semibold cursor-pointer ${
                          inputs.showLogo2 ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        2 Logo (Kiri & Kanan)
                      </button>
                    </div>

                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-700">Logo 1</span>
                        <button
                          type="button"
                          onClick={() => setInputs((prev) => ({ ...prev, logoSrc: DEFAULT_KEMENSOS_LOGO }))}
                          className="text-blue-600 hover:underline cursor-pointer"
                        >
                          Reset Default
                        </button>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload('logoSrc', e)}
                        className="w-full text-[11px] text-slate-600"
                      />
                    </div>

                    {inputs.showLogo2 && (
                      <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-slate-700">Logo 2</span>
                          <button
                            type="button"
                            onClick={() => setInputs((prev) => ({ ...prev, logo2Src: DEFAULT_KEMENSOS_LOGO }))}
                            className="text-blue-600 hover:underline cursor-pointer"
                          >
                            Reset Default
                          </button>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload('logo2Src', e)}
                          className="w-full text-[11px] text-slate-600"
                        />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setShowKopEditor(!showKopEditor)}
                      className="w-full py-1.5 px-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>Edit Teks Kop Sekolah</span>
                      </span>
                      {showKopEditor ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {showKopEditor && (
                      <div className="space-y-1.5 pt-1">
                        <input
                          type="text"
                          value={inputs.kopInstansiUtama ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopInstansiUtama: e.target.value }))}
                          placeholder="Kementerian / Instansi"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                        <input
                          type="text"
                          value={inputs.kopEselon1 ?? ''}
                          onChange={(e) =>
                            setInputs((prev) => ({ ...prev, kopEselon1: e.target.value, kopEselon2: '' }))
                          }
                          placeholder="PUSDIKLATBANGPROF"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                        <input
                          type="text"
                          value={inputs.kopUnitKerja ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopUnitKerja: e.target.value }))}
                          placeholder="Nama Sekolah / Unit Kerja"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                        <textarea
                          rows={2}
                          value={inputs.kopAlamat ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopAlamat: e.target.value }))}
                          placeholder="Alamat Sekolah"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Group 3: TTD, QR & Margin Permensos */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdTtdMargin(!openIdTtdMargin)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-slate-50 cursor-pointer"
                >
                  <span className="text-xs font-bold text-slate-900">Tanda Tangan, QR & Margin Kertas</span>
                  {openIdTtdMargin ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {openIdTtdMargin && (
                  <div className="p-3 border-t border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 text-slate-500" />
                        <span>QR Verifikasi Digital</span>
                      </span>
                      {onGenerateQr && (
                        <button
                          type="button"
                          onClick={onGenerateQr}
                          className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                        >
                          Perbarui QR
                        </button>
                      )}
                    </div>

                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-slate-700">Tanda Tangan Basah (Opsional)</span>
                        {inputs.ttdSrc && (
                          <button
                            type="button"
                            onClick={() => setInputs((prev) => ({ ...prev, ttdSrc: '' }))}
                            className="text-red-600 hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload('ttdSrc', e)}
                        className="w-full text-[11px] text-slate-600"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowTypoEditor(!showTypoEditor)}
                      className="w-full py-1.5 px-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Type className="w-3.5 h-3.5 text-blue-600" />
                        <span>Huruf & Margin (Permensos 8/2022)</span>
                      </span>
                      {showTypoEditor ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {showTypoEditor && (
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                        <select
                          value={inputs.fontIsi}
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              standarTnd: 'custom',
                              fontIsi: e.target.value,
                              fontJudul: e.target.value
                            }))
                          }
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        >
                          <option value="Arial, sans-serif">Arial (Standar Permensos 8/2022)</option>
                          <option value="'Bookman Old Style', Georgia, serif">Bookman Old Style</option>
                          <option value="'Times New Roman', Times, serif">Times New Roman</option>
                          <option value="Calibri, sans-serif">Calibri</option>
                        </select>

                        <div className="grid grid-cols-2 gap-1.5">
                          <select
                            value={inputs.marginTop || '2cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({ ...prev, standarTnd: 'custom', marginTop: e.target.value }))
                            }
                            className="text-[11px] p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                            title="Margin Atas"
                          >
                            <option value="1.5cm">Atas: 1,5 cm</option>
                            <option value="2cm">Atas: 2 cm</option>
                            <option value="2.5cm">Atas: 2,5 cm</option>
                            <option value="3cm">Atas: 3 cm</option>
                          </select>
                          <select
                            value={inputs.marginBottom || '2.5cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                marginBottom: e.target.value
                              }))
                            }
                            className="text-[11px] p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                            title="Margin Bawah"
                          >
                            <option value="2cm">Bawah: 2 cm</option>
                            <option value="2.5cm">Bawah: 2,5 cm</option>
                            <option value="3cm">Bawah: 3 cm</option>
                          </select>
                          <select
                            value={inputs.marginLeft || '3cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({ ...prev, standarTnd: 'custom', marginLeft: e.target.value }))
                            }
                            className="text-[11px] p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                            title="Margin Kiri"
                          >
                            <option value="2.5cm">Kiri: 2,5 cm</option>
                            <option value="3cm">Kiri: 3 cm</option>
                            <option value="3.5cm">Kiri: 3,5 cm</option>
                            <option value="4cm">Kiri: 4 cm</option>
                          </select>
                          <select
                            value={inputs.marginRight || '2cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                marginRight: e.target.value
                              }))
                            }
                            className="text-[11px] p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                            title="Margin Kanan"
                          >
                            <option value="1.5cm">Kanan: 1,5 cm</option>
                            <option value="2cm">Kanan: 2 cm</option>
                            <option value="2.5cm">Kanan: 2,5 cm</option>
                            <option value="3cm">Kanan: 3 cm</option>
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            applyStandarTnd('permensos_8_2022');
                            if (showToast) showToast('Standar Permensos 8/2022 diterapkan.', 'success');
                          }}
                          className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                        >
                          Reset ke Standar Permensos 8/2022
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===============================================================
              TAB 4: ARSIP & GOOGLE SHEET
             =============================================================== */}
          {activeTab === 'arsip' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onSaveToArchive}
                  className="py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Simpan Arsip</span>
                </button>
                {onOpenCalendar && (
                  <button
                    type="button"
                    onClick={onOpenCalendar}
                    className="py-2 px-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Kalender</span>
                  </button>
                )}
              </div>

              {/* JSON Backup / Restore */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onExportArchivesJson}
                  className="py-1.5 px-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>
                <label className="py-1.5 px-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import JSON</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={onImportArchivesJson}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Google Sheet Sync */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Google Sheet</span>
                </span>
                <button
                  type="button"
                  onClick={onSaveGoogleSheet}
                  disabled={isSavingSheet}
                  className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSavingSheet ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Mengirim...</span>
                    </>
                  ) : (
                    <>
                      <CloudUpload className="w-3.5 h-3.5" />
                      <span>Kirim Laporan Aktif</span>
                    </>
                  )}
                </button>
                <input
                  type="text"
                  value={sheetUrl || ''}
                  onChange={(e) => setSheetUrl && setSheetUrl(e.target.value)}
                  className="w-full text-[10px] font-mono p-1.5 border border-slate-200 rounded bg-white text-slate-600 truncate"
                  placeholder="URL Web App Google Script"
                />
              </div>

              {selectedArchiveIds.length > 0 && onExportArchivesToGoogleSheet && (
                <button
                  type="button"
                  onClick={() => onExportArchivesToGoogleSheet(selectedArchiveIds)}
                  disabled={isSavingSheet}
                  className="w-full py-2 px-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CloudUpload className="w-3.5 h-3.5" />
                  <span>Ekspor {selectedArchiveIds.length} Arsip Terpilih</span>
                </button>
              )}

              {/* Search & Daftar Arsip */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Arsip ({filteredArchives.length})</span>
                  {archives.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedArchiveIds(
                          selectedArchiveIds.length === archives.length ? [] : archives.map((a) => a.id)
                        )
                      }
                      className="text-blue-600 hover:underline font-medium cursor-pointer"
                    >
                      {selectedArchiveIds.length === archives.length ? 'Batal Pilih' : 'Pilih Semua'}
                    </button>
                  )}
                </div>

                {archives.length > 0 && (
                  <input
                    type="text"
                    value={archiveSearchQuery}
                    onChange={(e) => setArchiveSearchQuery(e.target.value)}
                    placeholder="Cari arsip berdasarkan judul atau nomor..."
                    className="w-full text-[11px] px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white"
                  />
                )}

                {filteredArchives.length === 0 ? (
                  <div className="p-5 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg text-slate-500 space-y-2">
                    <FileText className="w-5 h-5 text-slate-400 mx-auto" />
                    <p className="text-xs font-medium text-slate-700">
                      {archives.length === 0 ? 'Belum ada arsip laporan' : 'Arsip tidak ditemukan'}
                    </p>
                    {archives.length === 0 && (
                      <button
                        type="button"
                        onClick={onSaveToArchive}
                        className="px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
                      >
                        Simpan Laporan Pertama
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredArchives.map((item) => {
                      const isSelected = selectedArchiveIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`p-2.5 rounded-lg border transition-colors ${
                            isSelected ? 'bg-blue-50/40 border-blue-300' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-start gap-2 mb-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() =>
                                setSelectedArchiveIds((prev) =>
                                  prev.includes(item.id)
                                    ? prev.filter((i) => i !== item.id)
                                    : [...prev, item.id]
                                )
                              }
                              className="mt-0.5 rounded text-blue-600 cursor-pointer"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-slate-900 truncate" title={item.judul}>
                                {item.judul || 'Laporan Tanpa Judul'}
                              </p>
                              <div className="flex items-center gap-1.5 text-[10.5px] text-slate-500 mt-0.5 tabular-nums">
                                <span>RHK {item.rhk || '1'}</span>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{item.tanggal || item.timestamp}</span>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-5 gap-1 pt-1.5 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => onLoadArchive(item.id)}
                              className="py-1 px-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10.5px] font-medium flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <FolderInput className="w-3 h-3" />
                              <span>Muat</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditArchive(item.id)}
                              className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10.5px] font-medium flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Edit className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onLoadArchive(item.id);
                                setTimeout(() => onPrint(), 250);
                              }}
                              className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[10.5px] font-medium flex items-center justify-center cursor-pointer"
                              title="Cetak PDF"
                            >
                              <Printer className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onExportSingleArchiveToGoogleSheet &&
                                onExportSingleArchiveToGoogleSheet(item.id)
                              }
                              disabled={isSavingSheet}
                              className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-emerald-700 rounded text-[10.5px] font-medium flex items-center justify-center cursor-pointer"
                              title="Kirim ke Sheet"
                            >
                              <FileSpreadsheet className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteArchive(item.id);
                                setSelectedArchiveIds((prev) => prev.filter((i) => i !== item.id));
                              }}
                              className="py-1 px-1.5 bg-slate-100 hover:bg-red-50 text-red-600 rounded text-[10.5px] font-medium flex items-center justify-center cursor-pointer"
                              title="Hapus Arsip"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {onLogout && (
                <div className="pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={onLogout}
                    className="w-full py-2 px-3 bg-white hover:bg-red-50 text-red-600 border border-slate-200 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar dari Akun</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>

      {/* Lazy-Loaded Modal Diagnosis Masalah & Rekomendasi SKP */}
      {showDiagnosisModal && (
        <Suspense fallback={null}>
          <SkpDiagnosisModal
            isOpen={showDiagnosisModal}
            onClose={() => setShowDiagnosisModal(false)}
            initialProblem={inputs.permasalahan}
            onApplyDiagnosis={handleApplyDiagnosis}
            showToast={showToast}
          />
        </Suspense>
      )}

      {showRppModal && (
        <Suspense fallback={null}>
          <RppHarianEditorModal
            isOpen={showRppModal}
            onClose={() => setShowRppModal(false)}
            inputs={inputs}
            setInputs={setInputs}
            showToast={showToast}
          />
        </Suspense>
      )}
    </>
  );
};
