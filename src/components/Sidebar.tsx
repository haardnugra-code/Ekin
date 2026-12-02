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
  ImagePlus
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

const SkpDiagnosisModal = React.lazy(() =>
  import('./SkpDiagnosisModal').then((m) => ({ default: m.SkpDiagnosisModal }))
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
}

type SidebarTab = 'isi' | 'identitas' | 'foto' | 'arsip';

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
  showToast
}) => {
  const [activeTab, setActiveTab] = useState<SidebarTab>('isi');
  const [showKopEditor, setShowKopEditor] = useState<boolean>(false);
  const [showTypoEditor, setShowTypoEditor] = useState<boolean>(false);
  const [showDiagnosisModal, setShowDiagnosisModal] = useState<boolean>(false);
  const [quickProblemInput, setQuickProblemInput] = useState<string>('');
  const [showAddJournalForm, setShowAddJournalForm] = useState<boolean>(false);
  const [customJournalAuthor, setCustomJournalAuthor] = useState<string>('');
  const [customJournalTitle, setCustomJournalTitle] = useState<string>('');
  const [customJournalSource, setCustomJournalSource] = useState<string>('');
  const [customJournalQuote, setCustomJournalQuote] = useState<string>('');
  const [scenarioSearchQuery, setScenarioSearchQuery] = useState<string>('');
  const [templateSearchQuery, setTemplateSearchQuery] = useState<string>('');
  const [openProblemCat, setOpenProblemCat] = useState<string>('bangun_tidur');
  const [openFormSections, setOpenFormSections] = useState<Record<string, boolean>>({
    kategori_masalah: true,
    editor_laporan: true,
    ai_cepat: false,
    cover_jurnal_tnd: false,
    nomor_json_fitur: true,
    id_surat_pejabat: true,
    id_logo_kop: false,
    id_ttd_margin: false
  });

  const toggleFormSection = (sectionKey: string) => {
    setOpenFormSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  const setAllFormSections = (expanded: boolean) => {
    setOpenFormSections({
      kategori_masalah: expanded,
      editor_laporan: expanded,
      ai_cepat: expanded,
      cover_jurnal_tnd: expanded,
      nomor_json_fitur: expanded,
      id_surat_pejabat: expanded,
      id_logo_kop: expanded,
      id_ttd_margin: expanded
    });
  };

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

  const [showSuratSettings, setShowSuratSettings] = useState<boolean>(false);
  const [selectedArchiveIds, setSelectedArchiveIds] = useState<number[]>([]);
  const [uploadingState, setUploadingState] = useState<Record<string, boolean>>({});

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

  const [autoDownloadJson, setAutoDownloadJson] = useState<boolean>(() => {
    try {
      return localStorage.getItem('peksos_auto_download_json') === 'true';
    } catch {
      return false;
    }
  });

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
      return next;
    });

    setTimeout(() => {
      onGenerateReport();
    }, 50);
  };

  const isBuiltInProblemText = (text: string): boolean => {
    const clean = (text || '').trim();
    if (!clean) return true;
    if (inputs.skenario !== '' || inputs.dailyPreset !== '') return true;
    if (clean.toLowerCase().includes('kurang konsentrasi, mudah terdistraksi')) return true;
    return Object.values(RHK_DATA).some((r) => r.scenarios.some((sc) => sc.p === clean));
  };

  const handleRhkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const rhkVal = e.target.value;
    setScenarioSearchQuery('');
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
      setInputs(nextInputs);
      onGenerateReport(nextInputs);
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
      setInputs(nextInputs);
      onGenerateReport(nextInputs);
    }
  };

  const handleScenarioChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const indexStr = e.target.value;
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
        setInputs(nextInputs);
        onGenerateReport(nextInputs);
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
    setInputs(nextInputs);
    onGenerateReport(nextInputs);
  };

  const handleDailyPresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    applyDailyPresetKey(e.target.value);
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
    } catch (err) {
      console.error('Error uploading image:', err);
      if (showToast) showToast('Gagal memproses unggahan gambar.', 'error');
    } finally {
      setUploadingState((prev) => ({ ...prev, [field]: false }));
      e.target.value = '';
    }
  };

  const toggleSelectArchive = (id: number) => {
    setSelectedArchiveIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const currentRhkPresets = getPresetsForRhk(inputs.rhk || '1');
  const kegiatanTambahanRows: LaporanKegiatanTambahanRow[] = inputs.laporanKegiatanTambahanRows || [];
  const extraDocPhotos: FotoDokumentasiItem[] = inputs.fotoDokumentasiTambahan || [];
  const totalExtraPhotosCount =
    kegiatanTambahanRows.reduce((sum, r) => sum + (r.fotos?.length || 0), 0) +
    extraDocPhotos.filter((p) => Boolean(p.src)).length;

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
      if (showToast) {
        showToast(`${compressedList.length} foto dokumentasi berhasil ditambahkan.`, 'success');
      }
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
      if (showToast) showToast('Foto dokumentasi berhasil diunggah.', 'success');
    } catch {
      if (showToast) showToast('Gagal mengunggah foto dokumentasi.', 'error');
    } finally {
      setUploadingState((prev) => ({ ...prev, [itemId]: false }));
      e.target.value = '';
    }
  };

  const handleUpdateExtraDocPhoto = (
    itemId: string,
    patch: Partial<FotoDokumentasiItem>
  ) => {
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
    if (showToast) showToast('Foto dokumentasi tambahan dihapus.', 'info');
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
        nextVal
          ? 'Tabel Laporan Kegiatan Tambahan diaktifkan (ON).'
          : 'Tabel Laporan Kegiatan Tambahan dinonaktifkan (OFF).',
        nextVal ? 'success' : 'info'
      );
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
    if (showToast) showToast('Pilihan kegiatan ditambahkan ke tabel.', 'success');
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
      if (showToast) {
        showToast(`${compressedList.length} foto berhasil ditambahkan (unlimited).`, 'success');
      }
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

  const activeSpecialCount = [
    inputs.aktifFiturUpacara,
    inputs.aktifFiturKunjungan,
    inputs.sertakanDetailSuratTugas,
    inputs.aktifFiturPelatihan,
    inputs.aktifFiturLaporanKegiatanTambahan
  ].filter(Boolean).length;

  return (
    <>
      <aside
        id="sidebar"
        className={`fixed md:relative inset-y-0 left-0 z-40 bg-white border-r border-slate-200 flex flex-col h-full print:hidden transition-transform duration-150 ease-out shrink-0 ${
          isOpen
            ? 'w-[88vw] sm:w-[360px] translate-x-0'
            : 'w-0 -translate-x-full overflow-hidden pointer-events-none border-none'
        }`}
      >
        {/* Top Segmented Navigation Tabs */}
        <div className="p-3 border-b border-slate-200 bg-slate-50/60">
          <div className="flex items-center justify-between mb-2 md:hidden">
            <span className="text-xs font-semibold text-slate-700">Panel Input Laporan</span>
            {onToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebar}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('isi')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'isi'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Isi & RHK
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('identitas')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'identitas'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Surat & Kop
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('foto')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'foto'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Foto {(inputs.foto1Src || inputs.foto2Src || totalExtraPhotosCount > 0) ? '•' : ''}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('arsip')}
              className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeTab === 'arsip'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Arsip ({archives.length})
            </button>
          </div>
        </div>

        {/* Sticky Pengingat Generate di Sidebar (Selalu terlihat di tab mana pun saat ada perubahan belum di-generate) */}
        {needsRegenerate && (
          <div className="px-3 py-2 bg-amber-50 border-b border-amber-200 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <BellRing className="w-3.5 h-3.5 text-amber-600 animate-pulse shrink-0" />
              <span className="text-[11px] font-bold text-amber-950 truncate">
                Ada perubahan belum di-generate!
              </span>
            </div>
            <button
              type="button"
              onClick={() => onGenerateReport()}
              className="px-2.5 py-1 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-[10.5px] font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              Generate Sekarang
            </button>
          </div>
        )}

        {/* Tab Content Viewport */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          {/* TAB 1: ISI & RHK */}
          {activeTab === 'isi' && (
            <div className="space-y-3">
              {/* Top Quick Action Bar + Expand/Collapse All Controls */}
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowDiagnosisModal(true)}
                    className="py-2 px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Diagnosis SKP</span>
                  </button>
                  {onOpenPustakaRhk && (
                    <button
                      type="button"
                      onClick={onOpenPustakaRhk}
                      className="py-2 px-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookMarked className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Pustaka RHK</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between px-1 text-[10.5px] text-slate-500">
                  <span className="font-semibold text-slate-700">
                    Navigasi Grup Formulir (Accordion)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAllFormSections(true)}
                      className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                    >
                      Buka Semua
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      type="button"
                      onClick={() => setAllFormSections(false)}
                      className="text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
                    >
                      Ringkas Semua
                    </button>
                  </div>
                </div>
              </div>

              {/* =====================================================================
                  ACCORDION 1: KATEGORI RHK, 125+ TEMPLATE MASALAH ASRAMA & 1.002 SKENARIO
                 ===================================================================== */}
              <div className="rounded-xl border border-amber-300/90 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('kategori_masalah')}
                  aria-expanded={openFormSections.kategori_masalah}
                  className="w-full px-3 py-2.5 bg-gradient-to-r from-amber-50 via-amber-50/70 to-white hover:from-amber-100/70 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-amber-500 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Kategori RHK & 125+ Masalah Asrama
                      </span>
                      <span className="block text-[10px] text-slate-600 truncate">
                        RHK {inputs.rhk} · 125 Template Asrama + 1.002 Variabel Kasus
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-amber-200/80 text-amber-950">
                      RHK {inputs.rhk}
                    </span>
                    {openFormSections.kategori_masalah ? (
                      <ChevronUp className="w-4 h-4 text-slate-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-600" />
                    )}
                  </div>
                </button>

                {openFormSections.kategori_masalah && (
                  <div className="p-3 border-t border-amber-200/70 space-y-3 bg-white">
                    {/* Pilihan Kategori RHK 1-6 */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Kategori RHK Utama
                      </label>
                      <select
                        value={inputs.rhk}
                        onChange={handleRhkChange}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-slate-50/70 text-slate-900 font-semibold focus:outline-none focus:border-blue-600 cursor-pointer"
                      >
                        <option value="1">RHK 1 — Bimbingan & Pengajaran Siswa</option>
                        <option value="2">RHK 2 — Kemandirian Peserta Didik</option>
                        <option value="3">RHK 3 — Bimbingan Aspek Kehidupan</option>
                        <option value="4">RHK 4 — Bimbingan Spiritual & Emosional</option>
                        <option value="5">RHK 5 — Pendampingan Siswa ABK</option>
                        <option value="6">RHK 6 — Penugasan Direktur / Pimpinan</option>
                        <option value="custom">Custom RHK (Input Manual)</option>
                      </select>
                    </div>

                    {inputs.rhk === 'custom' && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Judul Custom RHK
                        </label>
                        <input
                          type="text"
                          value={inputs.customTitle}
                          onChange={(e) => {
                            const val = e.target.value;
                            setInputs((prev) => ({
                              ...prev,
                              customTitle: val,
                              judul: val.trim().toUpperCase() || 'BIMBINGAN KHUSUS / CUSTOM'
                            }));
                          }}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-600"
                          placeholder="Contoh: Bimbingan Karakter & Etika Harian"
                        />
                      </div>
                    )}

                    {/* SUB-ACCORDION KATEGORI MASALAH ASRAMA (125 TEMPLATE RHK + 19 KASUS RUTIN) */}
                    <div className="p-2.5 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2">
                      <div className="flex items-center justify-between gap-1">
                        <label className="text-xs font-bold text-slate-900">
                          ⭐ Accordion Kategori Masalah Asrama
                        </label>
                        <span className="text-[9.5px] font-bold text-amber-900 bg-amber-200/80 px-1.5 py-0.5 rounded">
                          125 Template + 19 Rutin
                        </span>
                      </div>

                      {/* Pencarian Cepat Masalah Asrama */}
                      <div className="relative">
                        <input
                          type="text"
                          value={templateSearchQuery}
                          onChange={(e) => setTemplateSearchQuery(e.target.value)}
                          placeholder="Cari masalah (cth: bangun tidur, sholat, makan, bolos, rokok)..."
                          className="w-full text-[11px] px-2.5 py-1.5 pr-7 border border-amber-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                        {templateSearchQuery && (
                          <button
                            type="button"
                            onClick={() => setTemplateSearchQuery('')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                            title="Bersihkan pencarian"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {/* Hasil Pencarian Cepat bila user mengetik kata kunci */}
                      {templateSearchQuery.trim() ? (
                        <div className="max-h-52 overflow-y-auto space-y-1 pr-0.5">
                          {Object.entries(DAILY_PRESETS)
                            .filter(([, p]) =>
                              `${p.label || ''} ${p.judul} ${p.permasalahan} ${p.solusi}`
                                .toLowerCase()
                                .includes(templateSearchQuery.trim().toLowerCase())
                            )
                            .map(([key, p]) => {
                              const isSelected = inputs.dailyPreset === key;
                              return (
                                <button
                                  key={key}
                                  type="button"
                                  onClick={() => applyDailyPresetKey(key)}
                                  className={`w-full text-left p-2 rounded-lg border text-[11px] transition-colors cursor-pointer flex items-start justify-between gap-1.5 ${
                                    isSelected
                                      ? 'bg-amber-600 text-white border-amber-700 font-semibold'
                                      : 'bg-white hover:bg-amber-100/60 text-slate-800 border-amber-200'
                                  }`}
                                >
                                  <span className="leading-snug line-clamp-2">
                                    {p.label || p.judul}
                                  </span>
                                  <span
                                    className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                      isSelected
                                        ? 'bg-white text-amber-900'
                                        : 'bg-amber-100 text-amber-900'
                                    }`}
                                  >
                                    RHK {p.targetRhk}
                                  </span>
                                </button>
                              );
                            })}
                        </div>
                      ) : (
                        /* Daftar 7 Sub-Accordion Kategori Masalah Asrama */
                        <div className="space-y-1.5">
                          {[
                            {
                              id: 'bangun_tidur',
                              title: '⏰ Bangun Tidur & Disiplin Pagi',
                              badge: '22 Kasus',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'bangun_tidur')
                            },
                            {
                              id: 'sholat',
                              title: '🕌 Sholat Berjamaah & Ibadah',
                              badge: '22 Kasus',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'sholat')
                            },
                            {
                              id: 'makan',
                              title: '🍽️ Makan, Gizi & Ruang Makan',
                              badge: '22 Kasus',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'makan')
                            },
                            {
                              id: 'minggat_bolos',
                              title: '🏃 Minggat, Bolos & Keluar Asrama',
                              badge: '22 Kasus',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'minggat_bolos')
                            },
                            {
                              id: 'merokok',
                              title: '🚭 Merokok, Vape & Pelanggaran KTR',
                              badge: '22 Kasus',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'merokok')
                            },
                            {
                              id: 'asrama_lainnya',
                              title: '🏠 Kebersihan, Konflik, Homesick & UKS',
                              badge: '15 Kasus',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'asrama_lainnya')
                            },
                            {
                              id: 'surat_tugas_drone',
                              title: '🚁 Surat Tugas Drone & Sentra Budi Perkasa',
                              badge: '4 Preset RHK 6',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                Boolean(p.isTemplateRhk && p.kategoriTemplate === 'surat_tugas_drone')
                            },
                            {
                              id: 'rutin_harian',
                              title: '📋 Kasus Harian & Rutinitas Pembinaan',
                              badge: '19 Preset',
                              filterFn: ([, p]: [string, (typeof DAILY_PRESETS)[string]]) =>
                                !p.isTemplateRhk
                            }
                          ].map((cat) => {
                            const items = Object.entries(DAILY_PRESETS).filter(cat.filterFn);
                            const isOpenCat = openProblemCat === cat.id;
                            const hasSelectedInCat = items.some(([k]) => k === inputs.dailyPreset);

                            return (
                              <div
                                key={cat.id}
                                className={`rounded-lg border transition-colors overflow-hidden ${
                                  hasSelectedInCat
                                    ? 'border-amber-500 bg-white'
                                    : 'border-amber-200/90 bg-white/90'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenProblemCat((prev) => (prev === cat.id ? '' : cat.id))
                                  }
                                  className="w-full px-2.5 py-2 flex items-center justify-between gap-1.5 text-left hover:bg-amber-50/80 transition-colors cursor-pointer"
                                >
                                  <span className="text-[11px] font-bold text-slate-800 truncate">
                                    {cat.title}
                                  </span>
                                  <div className="flex items-center gap-1 shrink-0">
                                    {hasSelectedInCat && (
                                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                                    )}
                                    <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 tabular-nums">
                                      {cat.badge}
                                    </span>
                                    {isOpenCat ? (
                                      <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
                                    ) : (
                                      <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                                    )}
                                  </div>
                                </button>

                                {isOpenCat && (
                                  <div className="p-1.5 border-t border-amber-100 bg-amber-50/20 max-h-48 overflow-y-auto space-y-1">
                                    {items.map(([key, p]) => {
                                      const isSelected = inputs.dailyPreset === key;
                                      const shortLabel = (p.label || p.judul).replace(
                                        /^\[TEMPLATE RHK \d+\]\s*/i,
                                        ''
                                      );
                                      return (
                                        <button
                                          key={key}
                                          type="button"
                                          onClick={() => applyDailyPresetKey(key)}
                                          className={`w-full text-left px-2 py-1.5 rounded-md text-[11px] transition-colors cursor-pointer flex items-start justify-between gap-1.5 ${
                                            isSelected
                                              ? 'bg-amber-600 text-white font-semibold shadow-2xs'
                                              : 'bg-white hover:bg-amber-100/70 text-slate-800 border border-slate-200/80'
                                          }`}
                                        >
                                          <span className="leading-snug">{shortLabel}</span>
                                          <span
                                            className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                              isSelected
                                                ? 'bg-white text-amber-900'
                                                : 'bg-amber-100 text-amber-900'
                                            }`}
                                          >
                                            RHK {p.targetRhk}
                                          </span>
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Dropdown Cepat (Tetap Tersedia bagi pengguna yang ingin pilih via Select) */}
                      <div className="pt-1">
                        <select
                          value={inputs.dailyPreset}
                          onChange={handleDailyPresetChange}
                          className="w-full text-[11px] p-2 border border-amber-300 rounded-lg bg-white text-slate-900 font-medium focus:outline-none focus:border-blue-600 cursor-pointer"
                        >
                          <option value="">
                            — Atau Pilih Cepat via Dropdown (125 Template RHK & Rutin) —
                          </option>
                          <optgroup label="⏰ [TEMPLATE RHK] Variasi Permasalahan Bangun Tidur (22 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'bangun_tidur')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="🕌 [TEMPLATE RHK] Variasi Permasalahan Sholat & Ibadah (22 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'sholat')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="🍽️ [TEMPLATE RHK] Variasi Permasalahan Makan & Gizi (22 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'makan')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="🏃 [TEMPLATE RHK] Variasi Minggat / Bolos Keluar Asrama & Sekolah (22 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'minggat_bolos')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="🚭 [TEMPLATE RHK] Variasi Permasalahan Merokok, Vape & KTR (22 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'merokok')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="🏠 [TEMPLATE RHK] Variasi Permasalahan Asrama Lainnya (15 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'asrama_lainnya')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="🚁 [TEMPLATE RHK 6] Surat Tugas Kepala Sekolah: Drone & Sentra Budi Perkasa (4 Variasi)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => p.isTemplateRhk && p.kategoriTemplate === 'surat_tugas_drone')
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul}
                                </option>
                              ))}
                          </optgroup>
                          <optgroup label="Kasus Sering Terjadi & Rutinitas Pembinaan (19 Preset)">
                            {Object.entries(DAILY_PRESETS)
                              .filter(([, p]) => !p.isTemplateRhk)
                              .map(([key, p]) => (
                                <option key={key} value={key}>
                                  {p.label || p.judul} (→ RHK {p.targetRhk})
                                </option>
                              ))}
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    {/* Skenario Kasus 1.002 Variabel Persoalan per RHK */}
                    {inputs.rhk !== 'custom' && RHK_DATA[inputs.rhk] && (
                      <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-semibold text-slate-800">
                            📚 Bank Skenario RHK {inputs.rhk}
                          </label>
                          <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded tabular-nums">
                            {RHK_DATA[inputs.rhk]?.scenarios?.length || 167} Kasus · 1.002 Total
                          </span>
                        </div>

                        {inputs.rhk === '6' && (
                          <div className="p-2 rounded-lg bg-sky-50 border border-sky-200 space-y-1.5">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10.5px] font-bold text-sky-950 leading-tight">
                                🚁 Surat Tugas Kepala Sekolah: Drone & Sentra Budi Perkasa
                              </span>
                              <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-sky-200/80 text-sky-950 shrink-0">
                                Shoot Orbit + Cinematik
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => applyDailyPresetKey('tpl_rhk6_drone_sentra_lengkap')}
                              className="w-full py-1.5 px-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold transition-colors cursor-pointer text-center shadow-2xs"
                            >
                              Terapkan Naskah Drone, Penyiapan Pesawat & Tahapan Cinematik
                            </button>
                          </div>
                        )}

                        <input
                          type="text"
                          value={scenarioSearchQuery}
                          onChange={(e) => setScenarioSearchQuery(e.target.value)}
                          placeholder={`Cari dari ${RHK_DATA[inputs.rhk]?.scenarios?.length || 167} variabel persoalan RHK ${inputs.rhk}...`}
                          className="w-full text-[11px] px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                        <select
                          value={inputs.skenario}
                          onChange={handleScenarioChange}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer"
                        >
                          <option value="">
                            — Pilih Variabel Persoalan RHK {inputs.rhk} ({RHK_DATA[inputs.rhk]?.scenarios?.length || 167} Kasus Teori Peksos) —
                          </option>
                          {RHK_DATA[inputs.rhk].scenarios.map((sc, i) => {
                            if (
                              scenarioSearchQuery.trim() &&
                              !`${sc.label} ${sc.p} ${sc.s}`
                                .toLowerCase()
                                .includes(scenarioSearchQuery.trim().toLowerCase())
                            ) {
                              return null;
                            }
                            return (
                              <option key={i} value={i}>
                                {sc.label}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    )}

                    {customTemplates.length > 0 && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Template Kustom Tersimpan ({customTemplates.length})
                        </label>
                        <select
                          defaultValue=""
                          onChange={(e) => {
                            const found = customTemplates.find((t) => t.id === e.target.value);
                            if (found) {
                              const nextInputs: ReportInputs = {
                                ...inputs,
                                rhk: found.targetRhk || '1',
                                judul:
                                  RHK_DATA[found.targetRhk]?.judul ||
                                  found.judul ||
                                  'TEMPLATE RHK KUSTOM',
                                subJudulPermasalahan: '',
                                permasalahan: found.permasalahan,
                                solusi: found.solusi,
                                skenario: '',
                                dailyPreset: ''
                              };
                              nextInputs.subJudulPermasalahan = getSelectedProblemSubtitle(nextInputs);
                              setInputs(nextInputs);
                              onGenerateReport(nextInputs);
                            }
                          }}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white text-slate-800 cursor-pointer"
                        >
                          <option value="">— Pilih Template Kustom —</option>
                          {customTemplates.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.judul} (RHK {t.targetRhk || '1'})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* =====================================================================
                  ACCORDION 2: EDITOR UTAMA LAPORAN (JUDUL RHK, PERMASALAHAN, SOLUSI & MEKANISME)
                 ===================================================================== */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('editor_laporan')}
                  aria-expanded={openFormSections.editor_laporan}
                  className="w-full px-3 py-2.5 bg-slate-50/90 hover:bg-slate-100/80 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-blue-600 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Detail Masalah, Solusi & Mekanisme Peksos
                      </span>
                      <span className="block text-[10px] text-slate-500 truncate">
                        Judul Resmi RHK {inputs.rhk} · Narasi Masalah & Intervensi
                      </span>
                    </div>
                  </div>
                  {openFormSections.editor_laporan ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.editor_laporan && (
                  <div className="p-3 border-t border-slate-200 space-y-3 bg-white">
                    {inputs.dailyPreset && DAILY_PRESETS[inputs.dailyPreset]?.isTemplateRhk && (
                      <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5 text-[11px]">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-bold text-amber-950 leading-snug">
                            {DAILY_PRESETS[inputs.dailyPreset].label}
                          </span>
                          <span className="text-[10px] font-bold bg-amber-200 text-amber-950 px-1.5 py-0.5 rounded shrink-0">
                            RHK {DAILY_PRESETS[inputs.dailyPreset].targetRhk}
                          </span>
                        </div>
                        {DAILY_PRESETS[inputs.dailyPreset].mekanisme && (
                          <div className="space-y-1 pt-1 border-t border-amber-200/80">
                            <span className="font-bold text-slate-800 block text-[10.5px]">
                              ⚙️ Mekanisme yang Dilakukan (5 Tahap Intervensi Peksos):
                            </span>
                            <ul className="space-y-0.5 text-slate-700 leading-snug">
                              {DAILY_PRESETS[inputs.dailyPreset].mekanisme!.map((m, idx) => (
                                <li key={idx} className="text-[10.5px]">
                                  {m}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-slate-700">
                          Judul Laporan (Sesuai Judul Resmi RHK)
                        </label>
                        {inputs.rhk !== 'custom' && (
                          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                            Terkunci Sesuai RHK {inputs.rhk}
                          </span>
                        )}
                      </div>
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
                        className={`w-full text-xs p-2.5 border border-slate-200 rounded-lg font-semibold focus:outline-none ${
                          inputs.rhk !== 'custom'
                            ? 'bg-slate-100 text-slate-800 cursor-not-allowed'
                            : 'bg-white text-slate-900 focus:border-blue-600'
                        }`}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1 gap-1">
                        <label className="block text-xs font-semibold text-slate-700">
                          Judul Kecil Permasalahan RHK (Subjudul)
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
                          className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer shrink-0"
                        >
                          Auto-Sesuaikan
                        </button>
                      </div>
                      <input
                        type="text"
                        value={inputs.subJudulPermasalahan ?? getSelectedProblemSubtitle(inputs)}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, subJudulPermasalahan: e.target.value }))
                        }
                        placeholder="Otomatis mengikuti permasalahan RHK yang dipilih..."
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-slate-50/60 text-slate-900 font-medium focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-slate-700">
                          Permasalahan / Dinamika Lapangan
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowDiagnosisModal(true)}
                          className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                        >
                          Analisis Masalah →
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        value={inputs.permasalahan}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, permasalahan: e.target.value }))
                        }
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white text-slate-900 leading-relaxed focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Solusi / Intervensi Pekerjaan Sosial
                      </label>
                      <textarea
                        rows={3}
                        value={inputs.solusi}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, solusi: e.target.value }))
                        }
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white text-slate-900 leading-relaxed focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* =====================================================================
                  ACCORDION 3: TULIS MASALAH -> AI BUAT LAPORAN OTOMATIS
                 ===================================================================== */}
              <div className="rounded-xl border border-blue-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('ai_cepat')}
                  aria-expanded={openFormSections.ai_cepat}
                  className="w-full px-3 py-2.5 bg-blue-50/50 hover:bg-blue-50 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-indigo-600 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Tulis Masalah Bebas → AI Susun Laporan
                      </span>
                      <span className="block text-[10px] text-slate-500 truncate">
                        Deteksi otomatis RHK 1–6, Bab A–G & Tabel Kegiatan
                      </span>
                    </div>
                  </div>
                  {openFormSections.ai_cepat ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.ai_cepat && (
                  <div className="p-3 border-t border-blue-200/70 bg-blue-50/20 space-y-2.5">
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Ketik masalah siswa/kegiatan di bawah, AI otomatis menentukan RHK, solusi intervensi Peksos, Bab A–G, dan Tabel Kegiatan:
                    </p>
                    <textarea
                      rows={2}
                      value={quickProblemInput}
                      onChange={(e) => setQuickProblemInput(e.target.value)}
                      placeholder="Contoh: Siswa rindu rumah (homesick) dan menangis malam hari di kamar asrama..."
                      className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white text-slate-900 leading-relaxed focus:outline-none focus:border-blue-600"
                    />
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        disabled={isAiGenerating}
                        onClick={() => {
                          const textToUse = quickProblemInput.trim() || inputs.permasalahan;
                          if (onGenerateFromProblem) {
                            onGenerateFromProblem(textToUse, false);
                          }
                        }}
                        className="py-2 px-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isAiGenerating ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                            <span>Menyusun...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 shrink-0" />
                            <span>AI → Laporan Formal</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={isAiGenerating}
                        onClick={() => {
                          const textToUse = quickProblemInput.trim() || inputs.permasalahan;
                          if (onGenerateFromProblem) {
                            onGenerateFromProblem(textToUse, Boolean(inputs.modeLaporanKhusus));
                          }
                        }}
                        className="py-2 px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Wand2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>AI → Sesuai Mode</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* =====================================================================
                  ACCORDION 4: TATA NASKAH DINAS FORMAL (PERMENSOS RI NO. 8 TAHUN 2022)
                 ===================================================================== */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('cover_jurnal_tnd')}
                  aria-expanded={openFormSections.cover_jurnal_tnd}
                  className="w-full px-3 py-2.5 bg-slate-50/90 hover:bg-slate-100/80 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-slate-700 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      4
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Tata Naskah Dinas (Permensos 8/2022)
                      </span>
                      <span className="block text-[10px] text-slate-500 truncate">
                        {Boolean(inputs.aktifFiturJurnalIlmiah) || Boolean(inputs.tampilkanCoverPenelitian) || Boolean(inputs.modeLaporanKhusus)
                          ? `Mode Alternatif Aktif · Permensos 8/2022`
                          : `Laporan Kerja Formal (I–V) · Permensos 8/2022`}
                      </span>
                    </div>
                  </div>
                  {openFormSections.cover_jurnal_tnd ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.cover_jurnal_tnd && (
                  <div className="p-3 border-t border-slate-200 space-y-3 bg-white">
                    {(Boolean(inputs.aktifFiturJurnalIlmiah) ||
                      Boolean(inputs.tampilkanCoverPenelitian) ||
                      Boolean(inputs.modeLaporanKhusus) ||
                      (() => {
                        try {
                          return localStorage.getItem('peksos_hidden_journal_unlocked') === 'true';
                        } catch {
                          return false;
                        }
                      })()) && (
                      <>
                        {/* Switch Tombol Laporan Khusus + Cover Penelitian (Hal. 1) & Daftar Isi (Hal. 2) */}
                        <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/80 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="block text-xs font-bold text-slate-900">
                                Cover Penelitian (Hal. 1) & Daftar Isi (Hal. 2)
                              </span>
                              <span className="block text-[10.5px] text-slate-500 leading-tight mt-0.5">
                                Hal. 1 Cover PUSDIKLATBANGPROF · Hal. 2 Daftar Isi Justify
                              </span>
                            </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={Boolean(inputs.tampilkanCoverPenelitian)}
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              tampilkanCoverPenelitian: !Boolean(prev.tampilkanCoverPenelitian)
                            }))
                          }
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 ease-in-out focus:outline-none ${
                            Boolean(inputs.tampilkanCoverPenelitian)
                              ? 'bg-blue-600'
                              : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-150 ease-in-out ${
                              Boolean(inputs.tampilkanCoverPenelitian)
                                ? 'translate-x-5'
                                : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>

                      {Boolean(inputs.tampilkanCoverPenelitian) && (
                        <div className="grid grid-cols-1 gap-1.5 pt-1 border-t border-slate-200/80">
                          <label className="text-[10.5px] font-semibold text-slate-700">
                            Pilihan Gaya Cover Penelitian (Halaman 1):
                          </label>
                          <select
                            value={inputs.gayaCoverPenelitian || 'penelitian_resmi'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                gayaCoverPenelitian: e.target
                                  .value as ReportInputs['gayaCoverPenelitian']
                              }))
                            }
                            className="w-full text-[11px] p-1.5 border border-slate-200 rounded-md bg-white text-slate-900 font-semibold cursor-pointer"
                          >
                            <option value="penelitian_resmi">
                              Cover Penelitian & Kajian Ilmiah Resmi (Standar Kemensos RI)
                            </option>
                            <option value="akademis_modern">
                              Cover Karya Tulis Ilmiah & Jurnal Terapan (Akademis Modern)
                            </option>
                            <option value="kedinasan_klasik">
                              Cover Naskah Dinas Bingkai Ganda (Klasik Formal)
                            </option>
                          </select>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-200/80">
                        <span className="text-slate-600 font-medium">
                          Format Bab:{' '}
                          <strong
                            className={
                              inputs.modeLaporanKhusus ? 'text-blue-700' : 'text-slate-800'
                            }
                          >
                            {inputs.modeLaporanKhusus
                              ? 'BAB A–G + TABEL KEGIATAN'
                              : 'LAPORAN FORMAL (I–V)'}
                          </strong>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              modeLaporanKhusus: !prev.modeLaporanKhusus
                            }))
                          }
                          className="text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                        >
                          {inputs.modeLaporanKhusus
                            ? 'Ubah ke Formal (I–V) →'
                            : 'Ubah ke Bab A–G + Tabel →'}
                        </button>
                      </div>
                    </div>

                    {/* FITUR TAMBAHAN: JURNAL ILMIAH & KAJIAN LITERATUR PEKERJAAN SOSIAL */}
                    <div className="p-2.5 rounded-lg border border-indigo-200 bg-indigo-50/40 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-indigo-600 shrink-0" />
                          <div>
                            <span className="block text-xs font-bold text-slate-900">
                              Fitur Jurnal Ilmiah & Kajian Literatur
                            </span>
                            <span className="block text-[10.5px] text-slate-500 leading-tight">
                              Abstrak, Kata Kunci, Tinjauan Pustaka & Sitasi APA
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={Boolean(inputs.aktifFiturJurnalIlmiah)}
                          onClick={() => {
                            const nextVal = !Boolean(inputs.aktifFiturJurnalIlmiah);
                            setInputs((prev) => ({
                              ...prev,
                              aktifFiturJurnalIlmiah: nextVal
                            }));
                            if (showToast) {
                              showToast(
                                nextVal
                                  ? 'Fitur Jurnal Ilmiah & Kajian Literatur diaktifkan!'
                                  : 'Fitur Jurnal Ilmiah dinonaktifkan.',
                                nextVal ? 'success' : 'info'
                              );
                            }
                          }}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 ease-in-out focus:outline-none ${
                            Boolean(inputs.aktifFiturJurnalIlmiah)
                              ? 'bg-indigo-600'
                              : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-150 ease-in-out ${
                              Boolean(inputs.aktifFiturJurnalIlmiah)
                                ? 'translate-x-5'
                                : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>

                      {Boolean(inputs.aktifFiturJurnalIlmiah) && (
                        <div className="space-y-2 pt-1.5 border-t border-indigo-200/70">
                          <div>
                            <label className="block text-[10.5px] font-semibold text-slate-700 mb-1">
                              Pilih Preset Kutipan Jurnal Ilmiah & Teori Peksos:
                            </label>
                            <select
                              defaultValue=""
                              onChange={(e) => {
                                const preset = SCIENTIFIC_JOURNAL_PRESETS.find(
                                  (p) => p.id === e.target.value
                                );
                                if (!preset) return;
                                if (setOutputs) {
                                  setOutputs((prev) => {
                                    const currentRefs = Array.isArray(prev.khususReferensi)
                                      ? prev.khususReferensi
                                      : [];
                                    const updatedRefs = currentRefs.includes(preset.sitasiApa)
                                      ? currentRefs
                                      : [preset.sitasiApa, ...currentRefs];
                                    return {
                                      ...prev,
                                      khususKajianTeori: `${preset.kutipanTeori}\n\n${
                                        prev.khususKajianTeori || ''
                                      }`.trim(),
                                      khususReferensi: updatedRefs
                                    };
                                  });
                                }
                                if (showToast) {
                                  showToast(
                                    `Jurnal "${preset.penulisTahun}" ditambahkan ke Kajian Teori & Daftar Pustaka!`,
                                    'success'
                                  );
                                }
                                e.target.value = '';
                              }}
                              className="w-full text-[11px] p-1.5 border border-indigo-200 rounded-md bg-white text-slate-900 font-medium cursor-pointer"
                            >
                              <option value="">
                                — + Sisipkan Kutipan Jurnal Ilmiah Sesuai RHK —
                              </option>
                              {SCIENTIFIC_JOURNAL_PRESETS.map((jp) => (
                                <option key={jp.id} value={jp.id}>
                                  {jp.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="flex items-center gap-1.5">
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
                                if (showToast) {
                                  showToast(
                                    'Kajian Jurnal Ilmiah, Abstrak & Daftar Pustaka berhasil diperbarui sesuai masalah!',
                                    'success'
                                  );
                                }
                              }}
                              className="flex-1 py-1.5 px-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold text-[11px] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                            >
                              <Sparkles className="w-3 h-3 shrink-0" />
                              <span>Susun Kajian Jurnal Otomatis</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowAddJournalForm(!showAddJournalForm)}
                              className="py-1.5 px-2.5 bg-white hover:bg-slate-50 text-indigo-700 border border-indigo-200 rounded-md font-semibold text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Tambah Jurnal</span>
                            </button>
                          </div>

                          {showAddJournalForm && (
                            <div className="p-2.5 rounded-md bg-white border border-indigo-200 space-y-2">
                              <span className="block text-[10.5px] font-bold text-indigo-950">
                                Tambah Referensi & Kutipan Jurnal Ilmiah Baru
                              </span>
                              <input
                                type="text"
                                value={customJournalAuthor}
                                onChange={(e) => setCustomJournalAuthor(e.target.value)}
                                placeholder="Penulis & Tahun (cth: Suharto, E., 2024)"
                                className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50"
                              />
                              <input
                                type="text"
                                value={customJournalTitle}
                                onChange={(e) => setCustomJournalTitle(e.target.value)}
                                placeholder="Judul Artikel Jurnal / Penelitian Ilmiah"
                                className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50"
                              />
                              <input
                                type="text"
                                value={customJournalSource}
                                onChange={(e) => setCustomJournalSource(e.target.value)}
                                placeholder="Nama Jurnal, Vol(No), Hal (cth: Sosio Konsepsia, 14(2))"
                                className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50"
                              />
                              <textarea
                                rows={2}
                                value={customJournalQuote}
                                onChange={(e) => setCustomJournalQuote(e.target.value)}
                                placeholder="Ringkasan temuan / kutipan teori jurnal..."
                                className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (
                                    !customJournalAuthor.trim() &&
                                    !customJournalTitle.trim()
                                  ) {
                                    if (showToast)
                                      showToast(
                                        'Isi minimal Penulis/Tahun dan Judul Jurnal.',
                                        'error'
                                      );
                                    return;
                                  }
                                  const apaCitation = `${
                                    customJournalAuthor.trim() || 'Penulis. (2025)'
                                  }. ${
                                    customJournalTitle.trim() ||
                                    'Judul kajian ilmiah pekerjaan sosial'
                                  }. ${
                                    customJournalSource.trim() ||
                                    'Jurnal Kesejahteraan Sosial Kemensos RI'
                                  }.`;
                                  if (setOutputs) {
                                    setOutputs((prev) => {
                                      const currentRefs = Array.isArray(prev.khususReferensi)
                                        ? prev.khususReferensi
                                        : [];
                                      const nextTheory = customJournalQuote.trim()
                                        ? `${
                                            prev.khususKajianTeori || ''
                                          }\n\nMerujuk pada penelitian ${
                                            customJournalAuthor.trim() || 'terdahulu'
                                          } mengenai "${customJournalTitle.trim()}", dijelaskan bahwa: ${customJournalQuote.trim()}`.trim()
                                        : prev.khususKajianTeori;
                                      return {
                                        ...prev,
                                        khususKajianTeori: nextTheory,
                                        khususReferensi: [apaCitation, ...currentRefs]
                                      };
                                    });
                                  }
                                  setCustomJournalAuthor('');
                                  setCustomJournalTitle('');
                                  setCustomJournalSource('');
                                  setCustomJournalQuote('');
                                  setShowAddJournalForm(false);
                                  if (showToast) {
                                    showToast(
                                      'Referensi & kutipan jurnal ilmiah berhasil ditambahkan ke laporan!',
                                      'success'
                                    );
                                  }
                                }}
                                className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded font-semibold text-[11px] cursor-pointer"
                              >
                                + Masukkan ke Bab Kajian & Daftar Pustaka
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                      </>
                    )}

                    {/* Standar Tata Naskah Dinas (Permensos RI Nomor 8 Tahun 2022) */}
                    <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="block text-xs font-bold text-slate-900">
                            Tata Naskah Dinas (Permensos No. 8/2022)
                          </span>
                          <span className="block text-[10.5px] text-slate-500 mt-0.5">
                            Huruf{' '}
                            {inputs.fontIsi?.includes('Arial')
                              ? 'Arial'
                              : inputs.fontIsi?.includes('Bookman')
                              ? 'Bookman Old Style'
                              : inputs.fontIsi?.includes('Times')
                              ? 'Times New Roman'
                              : 'Calibri'}{' '}
                            {inputs.sizeIsi || '12pt'} · Margin A:{inputs.marginTop || '2cm'} B:
                            {inputs.marginBottom || '2.5cm'} Ki:{inputs.marginLeft || '3cm'} Ka:
                            {inputs.marginRight || '2cm'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('identitas');
                            setShowTypoEditor(true);
                            setOpenFormSections((prev) => ({ ...prev, id_ttd_margin: true }));
                          }}
                          className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-[11px] font-semibold text-blue-700 cursor-pointer shrink-0"
                        >
                          Atur Margin
                        </button>
                      </div>
                      <select
                        value={inputs.standarTnd || 'permensos_8_2022'}
                        onChange={(e) => {
                          const val = e.target.value as ReportInputs['standarTnd'];
                          if (val === 'permensos_8_2022') {
                            setInputs((prev) => ({
                              ...prev,
                              standarTnd: 'permensos_8_2022',
                              fontIsi: 'Arial, sans-serif',
                              fontJudul: 'Arial, sans-serif',
                              sizeIsi: '12pt',
                              sizeJudul: '12pt',
                              lineHeight: '1.5',
                              marginTop: '2cm',
                              marginBottom: '2.5cm',
                              marginLeft: '3cm',
                              marginRight: '2cm',
                              paperSize: 'A4'
                            }));
                            if (showToast) {
                              showToast(
                                'Standar Permensos No. 8 Tahun 2022 diterapkan (Arial 12pt, Margin 2 / 2,5 / 3 / 2 cm).',
                                'success'
                              );
                            }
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
                            if (showToast) {
                              showToast(
                                'Standar Produk Hukum Kemensos diterapkan (Bookman Old Style 12pt).',
                                'info'
                              );
                            }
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
                            if (showToast) {
                              showToast(
                                'Format Klasik Times New Roman 12pt diterapkan.',
                                'info'
                              );
                            }
                          } else {
                            setInputs((prev) => ({ ...prev, standarTnd: 'custom' }));
                            setActiveTab('identitas');
                            setShowTypoEditor(true);
                            setOpenFormSections((prev) => ({ ...prev, id_ttd_margin: true }));
                          }
                        }}
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white text-slate-900 font-medium focus:outline-none focus:border-blue-600 cursor-pointer"
                      >
                        <option value="permensos_8_2022">
                          Permensos No. 8 Tahun 2022 — Arial 12pt & Margin Resmi (2 / 2,5 / 3 / 2 cm)
                        </option>
                        <option value="produk_hukum">
                          Permensos No. 8 Tahun 2022 (Produk Hukum) — Bookman Old Style 12pt
                        </option>
                        <option value="klasik_tnr">
                          Format Klasik — Times New Roman 12pt (Margin 2 / 2,5 / 3 / 2 cm)
                        </option>
                        <option value="custom">
                          Kustom — Pilih Sendiri Huruf, Ukuran & Margin Kertas
                        </option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* =====================================================================
                  ACCORDION 5: NOMOR SURAT OTOMATIS (+1), AUTO-SIMPAN JSON & VARIABEL KHUSUS
                 ===================================================================== */}
              <div className="rounded-xl border border-emerald-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('nomor_json_fitur')}
                  aria-expanded={openFormSections.nomor_json_fitur}
                  className="w-full px-3 py-2.5 bg-emerald-50/60 hover:bg-emerald-50 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-emerald-600 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      5
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Nomor Surat (+1), Auto-JSON & Fitur Khusus
                      </span>
                      <span className="block text-[10px] text-emerald-800 font-mono truncate">
                        {inputs.nomorSurat || 'B-104/SRT.31/PLM/07/2026'} · {archives.length} JSON
                      </span>
                    </div>
                  </div>
                  {openFormSections.nomor_json_fitur ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.nomor_json_fitur && (
                  <div className="p-3 border-t border-emerald-200/70 space-y-3 bg-white">
                    <div className="p-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="block text-[11px] font-bold text-emerald-950">
                            Nomor Surat & Auto-Simpan JSON Aktif
                          </span>
                          <span className="block text-[10px] text-emerald-800 font-mono mt-0.5">
                            No. Saat Ini: {inputs.nomorSurat || 'B-104/SRT.31/PLM/07/2026'} (+1 tiap Generate)
                          </span>
                        </div>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[9.5px] font-bold shrink-0 tabular-nums">
                          {archives.length} JSON Tersimpan
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-emerald-200/80">
                        <label className="flex items-center gap-1.5 text-[10.5px] font-medium text-emerald-900 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={autoDownloadJson}
                            onChange={(e) => {
                              const next = e.target.checked;
                              setAutoDownloadJson(next);
                              try {
                                localStorage.setItem(
                                  'peksos_auto_download_json',
                                  next ? 'true' : 'false'
                                );
                              } catch {}
                              if (showToast) {
                                showToast(
                                  next
                                    ? 'Unduh file .JSON otomatis setiap Generate: AKTIF'
                                    : 'Data tetap tersimpan otomatis di Arsip JSON (tanpa unduh file otomatis).',
                                  'info'
                                );
                              }
                            }}
                            className="rounded text-emerald-600 focus:ring-0"
                          />
                          <span>Auto-unduh file .json tiap Generate</span>
                        </label>

                        <button
                          type="button"
                          onClick={() => {
                            if (outputs) {
                              const snapshot: ArchiveItem = {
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
                              downloadReportJsonFile(snapshot, 'Laporan_JSON');
                              if (showToast) {
                                showToast(
                                  `File JSON (${inputs.nomorSurat}) berhasil diunduh!`,
                                  'success'
                                );
                              }
                            } else if (onExportArchivesJson) {
                              onExportArchivesJson();
                            }
                          }}
                          className="px-2 py-1 rounded bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                          title="Unduh laporan ini dalam format file .json"
                        >
                          <Download className="w-3 h-3" />
                          <span>Unduh .JSON</span>
                        </button>
                      </div>
                    </div>

                    {/* Compact Special Features Summary -> Opens SettingsModal */}
                    {onOpenSettings && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-semibold text-slate-700">
                            Fitur Variabel Khusus ({activeSpecialCount} Aktif)
                          </span>
                          <button
                            type="button"
                            onClick={onOpenSettings}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                          >
                            <Settings className="w-3.5 h-3.5" />
                            <span>Pengaturan ON/OFF</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                          <button
                            type="button"
                            onClick={onOpenSettings}
                            className={`px-2.5 py-1.5 rounded-lg border text-left font-medium flex items-center justify-between cursor-pointer transition-colors ${
                              inputs.aktifFiturUpacara
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate">Upacara</span>
                            <span className="font-mono text-[10px] font-semibold">
                              {inputs.aktifFiturUpacara ? 'ON' : 'OFF'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={onOpenSettings}
                            className={`px-2.5 py-1.5 rounded-lg border text-left font-medium flex items-center justify-between cursor-pointer transition-colors ${
                              inputs.aktifFiturKunjungan
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate">Kunjungan Ortu</span>
                            <span className="font-mono text-[10px] font-semibold">
                              {inputs.aktifFiturKunjungan ? 'ON' : 'OFF'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={onOpenSettings}
                            className={`px-2.5 py-1.5 rounded-lg border text-left font-medium flex items-center justify-between cursor-pointer transition-colors ${
                              inputs.sertakanDetailSuratTugas
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate">Surat Tugas</span>
                            <span className="font-mono text-[10px] font-semibold">
                              {inputs.sertakanDetailSuratTugas ? 'ON' : 'OFF'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={onOpenSettings}
                            className={`px-2.5 py-1.5 rounded-lg border text-left font-medium flex items-center justify-between cursor-pointer transition-colors ${
                              inputs.aktifFiturPelatihan
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate">Modul Diklat</span>
                            <span className="font-mono text-[10px] font-semibold">
                              {inputs.aktifFiturPelatihan ? 'ON' : 'OFF'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={handleToggleLaporanKegiatanTambahan}
                            className={`col-span-2 px-2.5 py-1.5 rounded-lg border text-left font-medium flex items-center justify-between cursor-pointer transition-colors ${
                              inputs.aktifFiturLaporanKegiatanTambahan
                                ? 'bg-emerald-700 text-white border-emerald-700'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <span className="truncate flex items-center gap-1.5">
                              <TableProperties className="w-3.5 h-3.5 shrink-0" />
                              <span>Tabel Laporan Kegiatan (Foto Unlimited)</span>
                            </span>
                            <span className="font-mono text-[10px] font-semibold shrink-0">
                              {inputs.aktifFiturLaporanKegiatanTambahan ? 'ON' : 'OFF'}
                            </span>
                          </button>
                        </div>

                        {inputs.aktifFiturLaporanKegiatanTambahan && (
                          <div className="mt-2 p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200 space-y-2">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10.5px] font-bold text-emerald-950">
                                Pilihan Kegiatan RHK {inputs.rhk || '1'} ({kegiatanTambahanRows.length} baris · {totalExtraPhotosCount} foto)
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveTab('foto')}
                                className="text-[10.5px] font-bold text-emerald-700 hover:underline cursor-pointer shrink-0"
                              >
                                Kelola & Upload Foto →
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
                                  className="px-2 py-1 rounded bg-white hover:bg-emerald-100 border border-emerald-200 text-[10px] font-semibold text-emerald-950 text-left cursor-pointer"
                                >
                                  + {preset.namaKegiatan}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Primary Generate Buttons & Reminder (Always Visible at Bottom of Tab 1) */}
              <div className="pt-2 border-t border-slate-200 space-y-2.5">
                {/* Kartu Pengingat Agar Tidak Lupa Generate */}
                {needsRegenerate ? (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-2">
                    <BellRing className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-amber-950 leading-snug">
                        Pengingat: Jangan lupa klik Generate Laporan!
                      </p>
                      <p className="text-[10.5px] text-amber-800 leading-snug mt-0.5">
                        Perubahan RHK, masalah, atau tanggal belum diterapkan ke dokumen & nomor surat.
                      </p>
                    </div>
                  </div>
                ) : !hasGeneratedToday ? (
                  <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-2">
                    <BellRing className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-slate-900 leading-snug">
                        Pengingat Harian Generate
                      </p>
                      <p className="text-[10.5px] text-slate-600 leading-snug mt-0.5">
                        Pilih RHK untuk auto-generate, atau klik Generate Laporan agar tercatat hari ini.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-[10.5px] text-emerald-800">
                    <span className="flex items-center gap-1.5 font-semibold truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Sudah di-generate hari ini{lastGeneratedTimeLabel ? ` (${lastGeneratedTimeLabel})` : ''}</span>
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onGenerateReport()}
                    className={`py-2.5 px-3 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-2xs ${
                      needsRegenerate
                        ? 'bg-amber-600 hover:bg-amber-700 text-white ring-2 ring-amber-300'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <Wand2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{needsRegenerate ? 'Generate Sekarang!' : 'Generate Laporan'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onGenerateAI}
                    disabled={isAiGenerating}
                    className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0 shadow-2xs"
                  >
                    {isAiGenerating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                        <span>Menyusun...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>Perhalus AI</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="truncate tabular-nums">
                    {lastAutosaveTime
                      ? `Draf tersimpan ${lastAutosaveTime}`
                      : 'Penyimpanan otomatis aktif'}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={onManualDraftSave}
                      className="px-2 py-1 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <Save className="w-3 h-3" />
                      <span>Simpan</span>
                    </button>
                    <button
                      type="button"
                      onClick={onResetDraft}
                      className="px-2 py-1 rounded border border-slate-200 hover:bg-red-50 hover:text-red-600 text-slate-600 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SURAT, KOP & IDENTITAS (ACCORDION GROUPED) */}
          {activeTab === 'identitas' && (
            <div className="space-y-3">
              {/* ACCORDION A: NOMOR SURAT, TANGGAL & IDENTITAS WALI ASUH */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('id_surat_pejabat')}
                  aria-expanded={openFormSections.id_surat_pejabat}
                  className="w-full px-3 py-2.5 bg-slate-50/90 hover:bg-slate-100/80 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-blue-600 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Nomor Surat, Tanggal & Identitas Wali Asuh
                      </span>
                      <span className="block text-[10px] text-slate-500 truncate">
                        {inputs.nama || 'Nama Pejabat'} · {inputs.nomorSurat}
                      </span>
                    </div>
                  </div>
                  {openFormSections.id_surat_pejabat ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.id_surat_pejabat && (
                  <div className="p-3 border-t border-slate-200 space-y-3 bg-white">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs font-semibold text-slate-700">Nomor Surat Laporan</label>
                        <button
                          type="button"
                          onClick={() => setShowSuratSettings(!showSuratSettings)}
                          className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                        >
                          <Sliders className="w-3 h-3" />
                          <span>{showSuratSettings ? 'Tutup Format' : 'Format Otomatis'}</span>
                        </button>
                      </div>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={inputs.nomorSurat || ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, nomorSurat: e.target.value }))}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg font-mono bg-white tabular-nums"
                          placeholder="B-104/SRT.31/PLM/07/2026"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const nextSeq = suratSeq + 1;
                            setSuratSeq(nextSeq);
                            const computed = formatSuratNumber(nextSeq, suratPattern, inputs.tanggalPicker);
                            setInputs((prev) => ({ ...prev, nomorSurat: computed }));
                          }}
                          className="px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg text-xs flex items-center gap-1 border border-slate-200 cursor-pointer shrink-0 tabular-nums"
                          title="Naikkan nomor urut (+1)"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>+1</span>
                        </button>
                      </div>

                      {showSuratSettings && (
                        <div className="mt-2 p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-slate-700">Pola Nomor Otomatis</span>
                            <label className="flex items-center gap-1.5 text-[11px] text-slate-600 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isAutoSuratEnabled}
                                onChange={(e) => setIsAutoSuratEnabled(e.target.checked)}
                                className="rounded text-blue-600"
                              />
                              <span>Auto-Sync Tanggal</span>
                            </label>
                          </div>
                          <select
                            value={suratPattern}
                            onChange={(e) => setSuratPattern(e.target.value)}
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white font-mono"
                          >
                            <option value="B-{XXX}/SRT.31/PLM/{MM}/{YYYY}">B-104/SRT.31/PLM/07/2026</option>
                            <option value="B-{XXX}/SRT.31/PLM/{ROMAN}/{YYYY}">B-104/SRT.31/PLM/VII/2026</option>
                            <option value="LAP-{XXX}/SRT.31/{MM}/{YYYY}">LAP-104/SRT.31/07/2026</option>
                          </select>
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-slate-600">Nomor Urut Saat Ini:</span>
                            <input
                              type="number"
                              value={suratSeq}
                              onChange={(e) => setSuratSeq(Math.max(1, parseInt(e.target.value, 10) || 1))}
                              className="w-20 text-center font-mono text-xs p-1 border border-slate-200 rounded bg-white tabular-nums"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Tempat</label>
                        <input
                          type="text"
                          value={inputs.tempat}
                          onChange={(e) => setInputs((prev) => ({ ...prev, tempat: e.target.value }))}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                          placeholder="Palembang"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Pilih Tanggal</label>
                        <input
                          type="date"
                          value={inputs.tanggalPicker}
                          onChange={handleDatePickerChange}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white cursor-pointer tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Teks Tanggal Laporan
                      </label>
                      <input
                        type="text"
                        value={inputs.tanggal}
                        onChange={(e) => setInputs((prev) => ({ ...prev, tanggal: e.target.value }))}
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Wali Asuh</label>
                        <input
                          type="text"
                          value={inputs.nama}
                          onChange={(e) => setInputs((prev) => ({ ...prev, nama: e.target.value }))}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">NIP / NI PPPK</label>
                        <input
                          type="text"
                          value={inputs.nip}
                          onChange={(e) => setInputs((prev) => ({ ...prev, nip: e.target.value }))}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white font-mono tabular-nums"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ACCORDION B: LOGO & TEKS KOP SURAT (PUSDIKLATBANGPROF) */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('id_logo_kop')}
                  aria-expanded={openFormSections.id_logo_kop}
                  className="w-full px-3 py-2.5 bg-slate-50/90 hover:bg-slate-100/80 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-amber-500 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Logo & Teks Kop Surat (PUSDIKLATBANGPROF)
                      </span>
                      <span className="block text-[10px] text-slate-500 truncate">
                        {inputs.showLogo2 ? '2 Logo (Kiri & Kanan)' : '1 Logo (Kiri)'} · {inputs.kopUnitKerja}
                      </span>
                    </div>
                  </div>
                  {openFormSections.id_logo_kop ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.id_logo_kop && (
                  <div className="p-3 border-t border-slate-200 space-y-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">Logo Kop Surat</span>
                      <button
                        type="button"
                        onClick={() => {
                          setInputs((prev) => ({
                            ...prev,
                            logoSrc: prev.logo2Src || DEFAULT_KEMENSOS_LOGO,
                            logo2Src: prev.logoSrc || DEFAULT_KEMENSOS_LOGO,
                            showLogo2: true
                          }));
                          if (showToast) showToast('Posisi Logo Kiri & Kanan ditukar.', 'info');
                        }}
                        className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                      >
                        Tukar Kiri/Kanan
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setInputs((prev) => ({ ...prev, showLogo2: false }))}
                        className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          !inputs.showLogo2 ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        1 Logo (Kiri)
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
                        className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          inputs.showLogo2 ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        2 Logo (Kiri & Kanan)
                      </button>
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-700">Logo 1 (Kiri)</span>
                        <button
                          type="button"
                          onClick={() => setInputs((prev) => ({ ...prev, logoSrc: DEFAULT_KEMENSOS_LOGO }))}
                          className="text-[11px] text-blue-600 hover:underline cursor-pointer"
                        >
                          Reset Default
                        </button>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload('logoSrc', e)}
                        disabled={uploadingState['logoSrc']}
                        className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-white file:text-slate-800 file:font-semibold cursor-pointer"
                      />
                    </div>

                    {inputs.showLogo2 && (
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-700">Logo 2 (Kanan)</span>
                          <button
                            type="button"
                            onClick={() => setInputs((prev) => ({ ...prev, logo2Src: DEFAULT_KEMENSOS_LOGO }))}
                            className="text-[11px] text-blue-600 hover:underline cursor-pointer"
                          >
                            Reset Default
                          </button>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload('logo2Src', e)}
                          disabled={uploadingState['logo2Src']}
                          className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-white file:text-slate-800 file:font-semibold cursor-pointer"
                        />
                      </div>
                    )}

                    {/* Collapsible Teks Kop Surat */}
                    <button
                      type="button"
                      onClick={() => setShowKopEditor(!showKopEditor)}
                      className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-500" />
                        <span>Edit Teks Kop Surat & Alamat Instansi</span>
                      </span>
                      {showKopEditor ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {showKopEditor && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                        <input
                          type="text"
                          value={inputs.kopInstansiUtama ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopInstansiUtama: e.target.value }))}
                          placeholder="Baris 1: Kementerian / Instansi"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                        <input
                          type="text"
                          value={inputs.kopEselon1 ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopEselon1: e.target.value, kopEselon2: '' }))}
                          placeholder="Baris 2: PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                        <input
                          type="text"
                          value={inputs.kopUnitKerja ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopUnitKerja: e.target.value }))}
                          placeholder="Baris 3: Sekolah Rakyat Terintegrasi 31 Palembang"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                        <textarea
                          rows={2}
                          value={inputs.kopAlamat ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, kopAlamat: e.target.value }))}
                          placeholder="Alamat Lengkap Instansi"
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* ACCORDION C: TANDA TANGAN, QR DIGITAL & MARGIN HURUF (PERMENSOS 8/2022) */}
              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => toggleFormSection('id_ttd_margin')}
                  aria-expanded={openFormSections.id_ttd_margin}
                  className="w-full px-3 py-2.5 bg-slate-50/90 hover:bg-slate-100/80 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-md bg-slate-700 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        Tanda Tangan, QR Digital & Margin Huruf
                      </span>
                      <span className="block text-[10px] text-slate-500 truncate">
                        Standar Permensos No. 8 Tahun 2022 · TTD & QR
                      </span>
                    </div>
                  </div>
                  {openFormSections.id_ttd_margin ? (
                    <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </button>

                {openFormSections.id_ttd_margin && (
                  <div className="p-3 border-t border-slate-200 space-y-3 bg-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 text-slate-500" />
                        <span>Tanda Tangan & QR Digital</span>
                      </span>
                      {onGenerateQr && (
                        <button
                          type="button"
                          onClick={onGenerateQr}
                          className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                        >
                          Perbarui QR Otomatis
                        </button>
                      )}
                    </div>

                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-slate-700">Upload Tanda Tangan Basah (Opsional)</span>
                        {inputs.ttdSrc && (
                          <button
                            type="button"
                            onClick={() => setInputs((prev) => ({ ...prev, ttdSrc: '' }))}
                            className="text-[11px] text-red-600 hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload('ttdSrc', e)}
                        className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-white file:text-slate-800 file:font-semibold cursor-pointer"
                      />
                    </div>

                    {/* Collapsible Tipografi, Margin & Tata Naskah Dinas (Permensos No. 8 Tahun 2022) */}
                    <button
                      type="button"
                      onClick={() => setShowTypoEditor(!showTypoEditor)}
                      className="w-full py-2 px-3 bg-blue-50/70 hover:bg-blue-100/70 border border-blue-200 rounded-lg flex items-center justify-between text-xs font-semibold text-slate-900 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Type className="w-3.5 h-3.5 text-blue-600" />
                        <span>Margin & Huruf (Permensos No. 8 Tahun 2022)</span>
                      </span>
                      {showTypoEditor ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {showTypoEditor && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                    {/* Preset Standar Tata Naskah Dinas */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-bold text-slate-800">
                          Standar Tata Naskah Dinas (TND)
                        </label>
                        <button
                          type="button"
                          onClick={() => {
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
                            if (showToast) {
                              showToast('Diterapkan: Standar Permensos RI No. 8 Tahun 2022 (Arial 12pt, Margin 2 / 2,5 / 3 / 2 cm).', 'success');
                            }
                          }}
                          className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                        >
                          Reset ke Permensos 8/2022
                        </button>
                      </div>
                      <select
                        value={inputs.standarTnd || 'permensos_8_2022'}
                        onChange={(e) => {
                          const val = e.target.value as ReportInputs['standarTnd'];
                          if (val === 'permensos_8_2022') {
                            setInputs((prev) => ({
                              ...prev,
                              standarTnd: 'permensos_8_2022',
                              fontIsi: 'Arial, sans-serif',
                              fontJudul: 'Arial, sans-serif',
                              sizeIsi: '12pt',
                              sizeJudul: '12pt',
                              lineHeight: '1.5',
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
                        }}
                        className="w-full text-xs p-2 border border-slate-200 rounded bg-white font-medium text-slate-900"
                      >
                        <option value="permensos_8_2022">
                          Permensos No. 8 Tahun 2022 (Laporan: Arial 12pt, Margin 2/2,5/3/2 cm)
                        </option>
                        <option value="produk_hukum">
                          Permensos No. 8 Tahun 2022 (Produk Hukum: Bookman Old Style 12pt)
                        </option>
                        <option value="klasik_tnr">
                          Format Klasik (Times New Roman 12pt, Margin 2/2,5/3/2 cm)
                        </option>
                        <option value="custom">Kustom (Atur Sendiri)</option>
                      </select>
                      <p className="text-[10.5px] text-slate-500 mt-1 leading-snug">
                        Sesuai Permensos RI No. 8 Tahun 2022 tentang Tata Naskah Dinas di Lingkungan Kementerian Sosial: Huruf <strong>Arial 12pt</strong>, Tepi Atas <strong>2 cm</strong>, Bawah <strong>2,5 cm</strong>, Kiri <strong>3 cm</strong>, Kanan <strong>2 cm</strong>.
                      </p>
                    </div>

                    {/* Jenis & Ukuran Huruf */}
                    <div className="pt-2 border-t border-slate-200 space-y-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-0.5">
                          Jenis Huruf (Font Naskah Dinas)
                        </label>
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
                          <option value="Arial, sans-serif">Arial (Standar Permensos No. 8 Tahun 2022)</option>
                          <option value="'Bookman Old Style', Georgia, serif">Bookman Old Style (Produk Hukum Kemensos)</option>
                          <option value="'Times New Roman', Times, serif">Times New Roman</option>
                          <option value="Calibri, sans-serif">Calibri</option>
                          <option value="Tahoma, sans-serif">Tahoma</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] text-slate-600 mb-0.5">Ukuran Huruf Isi</label>
                          <select
                            value={inputs.sizeIsi}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                sizeIsi: e.target.value
                              }))
                            }
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                          >
                            <option value="11pt">11pt</option>
                            <option value="12pt">12pt (Standar Permensos 8/2022)</option>
                            <option value="13pt">13pt</option>
                            <option value="14pt">14pt</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-600 mb-0.5">Ukuran Huruf Judul</label>
                          <select
                            value={inputs.sizeJudul}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                sizeJudul: e.target.value
                              }))
                            }
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                          >
                            <option value="12pt">12pt (Standar Permensos 8/2022)</option>
                            <option value="13pt">13pt</option>
                            <option value="14pt">14pt</option>
                            <option value="16pt">16pt</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Batas Tepi (Margin Kertas) Sesuai Permensos No. 8 Tahun 2022 */}
                    <div className="pt-2 border-t border-slate-200 space-y-2">
                      <span className="block text-[11px] font-semibold text-slate-700">
                        Batas Tepi Kertas (Margin Naskah Dinas)
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10.5px] text-slate-600 mb-0.5">
                            Tepi Atas (Top)
                          </label>
                          <select
                            value={inputs.marginTop || '2cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                marginTop: e.target.value
                              }))
                            }
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                          >
                            <option value="1.5cm">1,5 cm</option>
                            <option value="2cm">2 cm (Permensos 8/2022)</option>
                            <option value="2.5cm">2,5 cm</option>
                            <option value="3cm">3 cm</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10.5px] text-slate-600 mb-0.5">
                            Tepi Bawah (Bottom)
                          </label>
                          <select
                            value={inputs.marginBottom || '2.5cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                marginBottom: e.target.value
                              }))
                            }
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                          >
                            <option value="2cm">2 cm</option>
                            <option value="2.5cm">2,5 cm (Permensos 8/2022)</option>
                            <option value="3cm">3 cm</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10.5px] text-slate-600 mb-0.5">
                            Tepi Kiri (Left / Ordner)
                          </label>
                          <select
                            value={inputs.marginLeft || '3cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                marginLeft: e.target.value
                              }))
                            }
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                          >
                            <option value="2.5cm">2,5 cm</option>
                            <option value="3cm">3 cm (Permensos 8/2022)</option>
                            <option value="3.5cm">3,5 cm</option>
                            <option value="4cm">4 cm</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10.5px] text-slate-600 mb-0.5">
                            Tepi Kanan (Right)
                          </label>
                          <select
                            value={inputs.marginRight || '2cm'}
                            onChange={(e) =>
                              setInputs((prev) => ({
                                ...prev,
                                standarTnd: 'custom',
                                marginRight: e.target.value
                              }))
                            }
                            className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white tabular-nums"
                          >
                            <option value="1.5cm">1,5 cm</option>
                            <option value="2cm">2 cm (Permensos 8/2022)</option>
                            <option value="2.5cm">2,5 cm</option>
                            <option value="3cm">3 cm</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Spasi Baris & Jarak Paragraf */}
                    <div className="pt-2 border-t border-slate-200 grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-0.5">Spasi Baris</label>
                        <select
                          value={inputs.lineHeight}
                          onChange={(e) => setInputs((prev) => ({ ...prev, lineHeight: e.target.value }))}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        >
                          <option value="1.0">1.0 (Tunggal)</option>
                          <option value="1.15">1.15 (Rapat / Resmi)</option>
                          <option value="1.5">1.5 (Standar Laporan)</option>
                          <option value="2.0">2.0 (Ganda)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-600 mb-0.5">Jarak Paragraf</label>
                        <select
                          value={inputs.paragraphSpacing}
                          onChange={(e) => setInputs((prev) => ({ ...prev, paragraphSpacing: e.target.value }))}
                          className="w-full text-xs p-1.5 border border-slate-200 rounded bg-white"
                        >
                          <option value="0.25rem">Rapat</option>
                          <option value="0.5rem">Standar (2 Spasi Kop)</option>
                          <option value="0.75rem">Renggang</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: FOTO DOKUMENTASI */}
          {activeTab === 'foto' && (
            <div className="space-y-4">
              {/* MENU ATUR SKALA FOTO (LAPORAN & DOKUMENTASI) */}
              <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Menu Atur Skala Foto</span>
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
                      if (showToast) showToast('Skala seluruh foto direset ke 100%.', 'info');
                    }}
                    className="text-[10.5px] font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    Reset 100%
                  </button>
                </div>

                {/* 1. Skala Foto di Laporan (Tabel Kegiatan) */}
                <div className="p-2.5 bg-white rounded-lg border border-blue-100 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-800">
                      1. Skala Foto di Laporan (Tabel)
                    </span>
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
                  <div className="grid grid-cols-4 gap-1 pt-0.5">
                    {[
                      { label: 'Kecil 70%', val: 70 },
                      { label: 'Normal 100%', val: 100 },
                      { label: 'Besar 125%', val: 125 },
                      { label: 'Penuh 150%', val: 150 }
                    ].map((preset) => (
                      <button
                        key={preset.val}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({ ...prev, skalaFotoLaporan: preset.val }))
                        }
                        className={`py-1 px-1.5 rounded text-[10px] font-semibold border transition-colors cursor-pointer ${
                          (inputs.skalaFotoLaporan || 100) === preset.val
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Skala Foto di Lampiran Dokumentasi */}
                <div className="p-2.5 bg-white rounded-lg border border-blue-100 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-800">
                      2. Skala Foto Dokumentasi
                    </span>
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
                  <div className="grid grid-cols-4 gap-1 pt-0.5">
                    {[
                      { label: 'Kecil 70%', val: 70 },
                      { label: 'Normal 100%', val: 100 },
                      { label: 'Besar 125%', val: 125 },
                      { label: 'Penuh 150%', val: 150 }
                    ].map((preset) => (
                      <button
                        key={preset.val}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            skalaFotoDokumentasi: preset.val,
                            foto1Scale: preset.val,
                            foto2Scale: preset.val,
                            fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((p) => ({
                              ...p,
                              scale: preset.val
                            }))
                          }))
                        }
                        className={`py-1 px-1.5 rounded text-[10px] font-semibold border transition-colors cursor-pointer ${
                          (inputs.skalaFotoDokumentasi || 100) === preset.val
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Foto 1 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Foto Dokumentasi 1</span>
                  </span>
                  {inputs.foto1Src && (
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto1Src: '' }))}
                      className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('foto1Src', e)}
                  className="w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-slate-200 file:bg-white file:text-slate-800 file:font-semibold cursor-pointer"
                />

                {inputs.foto1Src && (
                  <div className="space-y-2">
                    <img
                      src={inputs.foto1Src}
                      alt="Preview Foto 1"
                      referrerPolicy="no-referrer"
                      className="w-full h-36 object-cover rounded-lg border border-slate-200 bg-white"
                    />
                    <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                      <span className="text-[10.5px] font-semibold text-slate-700">
                        Skala Foto 1: {inputs.foto1Scale || inputs.skalaFotoDokumentasi || 100}%
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              foto1Scale: Math.max(40, (prev.foto1Scale || prev.skalaFotoDokumentasi || 100) - 10)
                            }))
                          }
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setInputs((prev) => ({ ...prev, foto1Scale: 100 }))}
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[10px] cursor-pointer"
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
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Caption Foto 1
                  </label>
                  <input
                    type="text"
                    value={inputs.foto1Caption || ''}
                    onChange={(e) => setInputs((prev) => ({ ...prev, foto1Caption: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                    placeholder="Foto 1. Pelaksanaan Kegiatan"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-semibold text-slate-500">Saran Caption Cepat:</span>
                  {getCaptionSuggestions(inputs.judul || inputs.customTitle || '', 1).map((sugg, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto1Caption: sugg }))}
                      className="w-full text-left text-[11px] px-2.5 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 truncate cursor-pointer"
                    >
                      {sugg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Foto 2 */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Foto Dokumentasi 2</span>
                  </span>
                  {inputs.foto2Src && (
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto2Src: '' }))}
                      className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('foto2Src', e)}
                  className="w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-slate-200 file:bg-white file:text-slate-800 file:font-semibold cursor-pointer"
                />

                {inputs.foto2Src && (
                  <div className="space-y-2">
                    <img
                      src={inputs.foto2Src}
                      alt="Preview Foto 2"
                      referrerPolicy="no-referrer"
                      className="w-full h-36 object-cover rounded-lg border border-slate-200 bg-white"
                    />
                    <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                      <span className="text-[10.5px] font-semibold text-slate-700">
                        Skala Foto 2: {inputs.foto2Scale || inputs.skalaFotoDokumentasi || 100}%
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              foto2Scale: Math.max(40, (prev.foto2Scale || prev.skalaFotoDokumentasi || 100) - 10)
                            }))
                          }
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          onClick={() => setInputs((prev) => ({ ...prev, foto2Scale: 100 }))}
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[10px] cursor-pointer"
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
                          className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Caption Foto 2
                  </label>
                  <input
                    type="text"
                    value={inputs.foto2Caption || ''}
                    onChange={(e) => setInputs((prev) => ({ ...prev, foto2Caption: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                    placeholder="Foto 2. Evaluasi Kegiatan"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-semibold text-slate-500">Saran Caption Cepat:</span>
                  {getCaptionSuggestions(inputs.judul || inputs.customTitle || '', 2).map((sugg, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto2Caption: sugg }))}
                      className="w-full text-left text-[11px] px-2.5 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 truncate cursor-pointer"
                    >
                      {sugg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Daftar Foto Dokumentasi Tambahan (Foto 3, 4, dst.) */}
              {extraDocPhotos.map((item, idx) => {
                const photoNum = idx + 3;
                const currentScale = item.scale || inputs.skalaFotoDokumentasi || 100;
                return (
                  <div
                    key={item.id}
                    className="p-3 bg-slate-50 rounded-lg border border-blue-200 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                        <span>Foto Dokumentasi {photoNum}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveExtraDocPhoto(item.id)}
                        className="text-[11px] font-semibold text-red-600 hover:underline flex items-center gap-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Hapus Slot</span>
                      </button>
                    </div>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadSingleExtraDocPhoto(item.id, e)}
                      className="w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-slate-200 file:bg-white file:text-slate-800 file:font-semibold cursor-pointer"
                    />

                    {item.src && (
                      <div className="space-y-2">
                        <img
                          src={item.src}
                          alt={`Preview Foto ${photoNum}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-36 object-cover rounded-lg border border-slate-200 bg-white"
                        />
                        <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200">
                          <span className="text-[10.5px] font-semibold text-slate-700">
                            Skala Foto {photoNum}: {currentScale}%
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateExtraDocPhoto(item.id, {
                                  scale: Math.max(40, currentScale - 10)
                                })
                              }
                              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                            >
                              -
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateExtraDocPhoto(item.id, { scale: 100 })}
                              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[10px] cursor-pointer"
                            >
                              100%
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateExtraDocPhoto(item.id, {
                                  scale: Math.min(160, currentScale + 10)
                                })
                              }
                              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Caption Foto {photoNum}
                      </label>
                      <input
                        type="text"
                        value={item.caption || ''}
                        onChange={(e) =>
                          handleUpdateExtraDocPhoto(item.id, { caption: e.target.value })
                        }
                        className="w-full text-xs p-2 border border-slate-200 rounded-lg bg-white"
                        placeholder={`Foto ${photoNum}. Dokumentasi Kegiatan`}
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-slate-500">
                        Saran Caption Cepat:
                      </span>
                      {getCaptionSuggestions(
                        inputs.judul || inputs.customTitle || '',
                        photoNum
                      ).map((sugg, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() =>
                            handleUpdateExtraDocPhoto(item.id, { caption: sugg })
                          }
                          className="w-full text-left text-[11px] px-2.5 py-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 truncate cursor-pointer"
                        >
                          {sugg}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* OPSI TAMBAH FOTO DOKUMENTASI */}
              <div className="p-3 bg-blue-50/50 rounded-xl border border-dashed border-blue-300 space-y-2">
                <span className="block text-xs font-bold text-slate-800">
                  Opsi Tambah Foto Dokumentasi
                </span>
                <p className="text-[10.5px] text-slate-600 leading-snug">
                  Tambahkan foto dokumentasi ke-3, ke-4, dan seterusnya untuk halaman Lampiran Dokumentasi Kegiatan.
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  <label className="w-full py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                    <ImagePlus className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {uploadingState.addDocPhotos
                        ? 'Memproses Foto...'
                        : '+ Upload Tambah Foto Dokumentasi'}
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
                    className="w-full py-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Tambah Slot Foto Dokumentasi Baru</span>
                  </button>
                </div>
              </div>

              {/* Fitur Tambahan: Tabel Laporan Kegiatan (Switch ON/OFF, Pilihan per RHK & Foto Unlimited) */}
              <div
                className={`p-3 rounded-xl border space-y-3 transition-colors ${
                  inputs.aktifFiturLaporanKegiatanTambahan
                    ? 'bg-emerald-50/50 border-emerald-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <TableProperties className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Tabel Laporan Kegiatan Tambahan</span>
                    </span>
                    <p className="text-[10.5px] text-slate-600 mt-0.5 leading-snug">
                      Aktifkan (ON) untuk mencetak tabel No, Nama Kegiatan, Foto (Unlimited), Keterangan & Tanda Tangan di akhir laporan.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(inputs.aktifFiturLaporanKegiatanTambahan)}
                    onClick={handleToggleLaporanKegiatanTambahan}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                      inputs.aktifFiturLaporanKegiatanTambahan ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition duration-200 ${
                        inputs.aktifFiturLaporanKegiatanTambahan ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {inputs.aktifFiturLaporanKegiatanTambahan && (
                  <div className="space-y-3 pt-2 border-t border-emerald-200/80">
                    <div>
                      <span className="block text-[10.5px] font-bold text-emerald-950 mb-1">
                        Pilihan Laporan Tambahan Kegiatan RHK {inputs.rhk || '1'}:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {currentRhkPresets.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              handleAddPresetKegiatanRow(preset.namaKegiatan, preset.keterangan)
                            }
                            className="px-2 py-1 rounded-md bg-white hover:bg-emerald-100 border border-emerald-200 text-[10px] font-semibold text-emerald-950 text-left cursor-pointer"
                          >
                            + {preset.namaKegiatan}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {kegiatanTambahanRows.map((row, idx) => (
                        <div
                          key={row.id}
                          className="p-2.5 rounded-lg border border-emerald-200 bg-white space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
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
                            className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50/50 font-semibold"
                          />

                          <textarea
                            rows={2}
                            value={row.keterangan}
                            onChange={(e) =>
                              handleUpdateKegiatanRow(row.id, { keterangan: e.target.value })
                            }
                            placeholder="Keterangan Kegiatan..."
                            className="w-full text-[11px] p-1.5 border border-slate-200 rounded bg-slate-50/50"
                          />

                          <div className="space-y-1.5">
                            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-semibold cursor-pointer">
                              <ImagePlus className="w-3.5 h-3.5" />
                              <span>
                                {uploadingState[row.id]
                                  ? 'Memproses foto...'
                                  : 'Upload Foto (Unlimited)'}
                              </span>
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
                                      className="w-full h-16 object-cover rounded border border-slate-200"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveKegiatanRowPhoto(row.id, pIdx)}
                                      className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center cursor-pointer"
                                      title="Hapus foto"
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleAddEmptyKegiatanRow}
                      className="w-full py-1.5 px-2.5 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 font-semibold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Baris Kegiatan Kosong</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: ARSIP & GOOGLE SHEET */}
          {activeTab === 'arsip' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onSaveToArchive}
                  className="py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Bookmark className="w-3.5 h-3.5 shrink-0" />
                  <span>Simpan Arsip</span>
                </button>
                {onOpenCalendar && (
                  <button
                    type="button"
                    onClick={onOpenCalendar}
                    className="py-2 px-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Kalender</span>
                  </button>
                )}
              </div>

              {/* Google Sheet Sync */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Sinkronisasi Google Sheet</span>
                  </span>
                </div>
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
                      <span>Kirim Laporan Aktif ke Sheet</span>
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

              {selectedArchiveIds.length > 0 && onExportArchivesToGoogleSheet && (
                <button
                  type="button"
                  onClick={() => onExportArchivesToGoogleSheet(selectedArchiveIds)}
                  disabled={isSavingSheet}
                  className="w-full py-2 px-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CloudUpload className="w-3.5 h-3.5" />
                  <span>Ekspor {selectedArchiveIds.length} Arsip Terpilih ke Sheet</span>
                </button>
              )}

              {/* Daftar Arsip */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Daftar Arsip Tersimpan ({archives.length})</span>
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

                {archives.length === 0 ? (
                  <div className="p-6 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg text-slate-500 space-y-2">
                    <FileText className="w-6 h-6 text-slate-400 mx-auto" />
                    <p className="text-xs font-medium text-slate-700">Belum ada arsip laporan</p>
                    <p className="text-[11px] text-slate-500">
                      Simpan laporan harian Anda agar tercatat di kalender dan siap dicetak kapan saja.
                    </p>
                    <button
                      type="button"
                      onClick={onSaveToArchive}
                      className="mt-1 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Simpan Laporan Pertama
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {archives.map((item) => {
                      const isSelected = selectedArchiveIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`p-3 rounded-lg border transition-colors ${
                            isSelected ? 'bg-blue-50/40 border-blue-300' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-start gap-2 mb-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectArchive(item.id)}
                              className="mt-0.5 rounded text-blue-600 cursor-pointer"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-slate-900 truncate" title={item.judul}>
                                {item.judul || 'Laporan Tanpa Judul'}
                              </p>
                              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5 tabular-nums">
                                <span>RHK {item.rhk || '1'}</span>
                                <span aria-hidden="true">·</span>
                                <span className="truncate">{item.tanggal || item.timestamp}</span>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-5 gap-1 pt-2 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => onLoadArchive(item.id)}
                              className="py-1 px-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <FolderInput className="w-3 h-3" />
                              <span>Muat</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditArchive(item.id)}
                              className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-medium flex items-center justify-center gap-1 cursor-pointer"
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
                              className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-[11px] font-medium flex items-center justify-center cursor-pointer"
                              title="Cetak PDF"
                            >
                              <Printer className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onExportSingleArchiveToGoogleSheet && onExportSingleArchiveToGoogleSheet(item.id)
                              }
                              disabled={isSavingSheet}
                              className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-emerald-700 rounded text-[11px] font-medium flex items-center justify-center cursor-pointer"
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
                              className="py-1 px-1.5 bg-slate-100 hover:bg-red-50 text-red-600 rounded text-[11px] font-medium flex items-center justify-center cursor-pointer"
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
                <div className="pt-3 border-t border-slate-200">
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
    </>
  );
};
