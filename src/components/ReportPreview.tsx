import React, { useState, useEffect, useRef } from 'react';
import {
  Camera,
  Bold,
  Italic,
  Underline,
  RemoveFormatting,
  Sparkles,
  Maximize2,
  Minimize2,
  Scissors,
  Upload,
  Plus,
  Trash2,
  BookOpenCheck,
  BookOpen,
  ImagePlus,
  TableProperties,
  GitMerge,
  Lightbulb,
  Gamepad2,
  UserCheck,
  ArrowRight,
  Shuffle,
  FileText,
  RefreshCw,
  Smile
} from 'lucide-react';
import {
  ReportInputs,
  ReportOutputs,
  SpecialReportTableRow,
  LaporanKegiatanTambahanRow,
  FotoDokumentasiItem,
  RppHarianData,
  RppStepItem,
  RppMateriAjar,
  RppMateriContoh,
  IceBreakingData
} from '../types';
import { DASAR_HUKUM_LIST, DASAR_PELAKSANAAN_LIST, RHK_DATA } from '../data/presets';
import { getOfficialRhkTitle } from '../data/thousandCasesMatrix';
import {
  RPP_HARIAN_PRESETS,
  buildDefaultRppHarian,
  syncRppWithInputs,
  cloneRppData,
  getRandomRppPreset,
  RPP_DURASI_OPTIONS,
  RPP_PENDEKATAN_OPTIONS,
  scaleRppDuration,
  buildMateriFromRpp
} from '../data/rppHarianPresets';
import {
  ICE_BREAKING_PRESETS,
  ICE_BREAKING_KATEGORI_LIST,
  buildDefaultIceBreaking,
  cloneIceBreakingData,
  getRandomIceBreakingPreset
} from '../data/iceBreakingData';
import { getRecommendationVariations, generateDynamicRecommendation } from '../utils/recommendationGenerator';
import {
  buildSpecialReportFromProblem,
  SCIENTIFIC_JOURNAL_PRESETS,
  generateContextualReferences
} from '../utils/specialReportGenerator';
import { compressImage } from '../utils/imageCompressor';
import {
  getSelectedProblemSubtitle,
  getPresetsForRhk,
  buildDefaultLaporanKegiatanRows
} from '../utils/laporanKegiatanTambahan';
import { RppHarianEditorModal } from './RppHarianEditorModal';
import {
  findSavedKepsekByName,
  findSavedProfileByName,
  isValidNip,
  stripHtmlPlain,
} from '../utils/waliAsuhProfiles';

interface ReportPreviewProps {
  inputs: ReportInputs;
  outputs: ReportOutputs;
  setOutputs: React.Dispatch<React.SetStateAction<ReportOutputs>>;
  setInputs: React.Dispatch<React.SetStateAction<ReportInputs>>;
  isFocusMode?: boolean;
  setIsFocusMode?: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenSettings?: () => void;
}

interface EditableContentProps {
  html: string;
  onChange: (newHtml: string) => void;
  className?: string;
  style?: React.CSSProperties;
  as?: 'span' | 'div' | 'p';
  isFocusMode?: boolean;
}

const EditableContent: React.FC<EditableContentProps> = ({
  html,
  onChange,
  className,
  style,
  as: Component = 'span',
}) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current && document.activeElement !== ref.current) {
      if (ref.current.innerHTML !== (html || '')) {
        ref.current.innerHTML = html || '';
      }
    }
  }, [html]);

  const handleInput = (e: React.FormEvent<HTMLSpanElement>) => {
    const newHtml = e.currentTarget.innerHTML;
    onChange(newHtml);
  };

  return (
    <Component
      ref={ref as any}
      contentEditable={true}
      suppressContentEditableWarning
      onInput={handleInput}
      onBlur={handleInput}
      className={`editable-text cursor-text focus:outline-none focus:ring-1 focus:ring-blue-400 focus:rounded px-0.5 transition-colors ${className || ''}`}
      style={style}
    />
  );
};

export const ReportPreview: React.FC<ReportPreviewProps> = ({
  inputs,
  outputs,
  setOutputs,
  setInputs,
  isFocusMode: externalFocusMode,
  setIsFocusMode: externalSetIsFocusMode,
  onOpenSettings,
}) => {
  const [internalFocusMode, setInternalFocusMode] = useState<boolean>(false);
  const [selectionPos, setSelectionPos] = useState<{ top: number; left: number } | null>(null);

  const focusActive = externalFocusMode !== undefined ? externalFocusMode : internalFocusMode;
  const setFocusActive = externalSetIsFocusMode || setInternalFocusMode;

  const foto1InputRef = useRef<HTMLInputElement>(null);
  const foto2InputRef = useRef<HTMLInputElement>(null);
  const extraDocInputRef = useRef<HTMLInputElement>(null);

  const isSpecialMode = Boolean(inputs.modeLaporanKhusus);
  const showResearchCover = Boolean(inputs.tampilkanCoverPenelitian);
  const isJournalActive = Boolean(inputs.aktifFiturJurnalIlmiah);
  const isHiddenJournalUnlocked = (() => {
    try {
      return (
        localStorage.getItem('peksos_hidden_journal_unlocked') === 'true' ||
        isSpecialMode ||
        showResearchCover ||
        isJournalActive
      );
    } catch {
      return isSpecialMode || showResearchCover || isJournalActive;
    }
  })();
  const coverStyle = inputs.gayaCoverPenelitian || 'penelitian_resmi';

  // Fallback defaults for Special Report & Scientific Journal fields if not yet populated in outputs
  const fallbackSpecial = React.useMemo(
    () => buildSpecialReportFromProblem(inputs, inputs.permasalahan, inputs.solusi),
    [inputs.rhk, inputs.judul, inputs.permasalahan, inputs.solusi, inputs.tanggal, inputs.kopUnitKerja]
  );

  const tableRows: SpecialReportTableRow[] =
    outputs.tabelKegiatan && outputs.tabelKegiatan.length > 0
      ? outputs.tabelKegiatan
      : fallbackSpecial.tabelKegiatan;

  const referencesList: string[] =
    Array.isArray(outputs.khususReferensi) && outputs.khususReferensi.length > 0
      ? outputs.khususReferensi
      : fallbackSpecial.khususReferensi;

  const handleUpdateReference = (idx: number, val: string) => {
    setOutputs((prev) => {
      const current =
        Array.isArray(prev.khususReferensi) && prev.khususReferensi.length > 0
          ? [...prev.khususReferensi]
          : [...fallbackSpecial.khususReferensi];
      current[idx] = val;
      return { ...prev, khususReferensi: current };
    });
  };

  const handleAddReference = () => {
    setOutputs((prev) => {
      const current =
        Array.isArray(prev.khususReferensi) && prev.khususReferensi.length > 0
          ? [...prev.khususReferensi]
          : [...fallbackSpecial.khususReferensi];
      current.push(
        'Penulis, A., & Penulis, B. (2025). Judul artikel penelitian pekerjaan sosial dan pengasuhan peserta didik. Jurnal Penelitian dan Pengembangan Kesejahteraan Sosial, 14(1), 1–15.'
      );
      return { ...prev, khususReferensi: current };
    });
  };

  const handleDeleteReference = (idx: number) => {
    setOutputs((prev) => {
      const current =
        Array.isArray(prev.khususReferensi) && prev.khususReferensi.length > 0
          ? [...prev.khususReferensi]
          : [...fallbackSpecial.khususReferensi];
      if (current.length <= 1) return prev;
      current.splice(idx, 1);
      return { ...prev, khususReferensi: current };
    });
  };

  const handleUpdateTableRow = (
    idx: number,
    field: keyof SpecialReportTableRow,
    val: string
  ) => {
    setOutputs((prev) => {
      const current =
        prev.tabelKegiatan && prev.tabelKegiatan.length > 0
          ? [...prev.tabelKegiatan]
          : [...fallbackSpecial.tabelKegiatan];
      if (current[idx]) {
        current[idx] = { ...current[idx], [field]: val };
      }
      return { ...prev, tabelKegiatan: current };
    });
  };

  const handleAddTableRow = () => {
    setOutputs((prev) => {
      const current =
        prev.tabelKegiatan && prev.tabelKegiatan.length > 0
          ? [...prev.tabelKegiatan]
          : [...fallbackSpecial.tabelKegiatan];
      current.push({
        id: `row-${Date.now()}`,
        tanggal: inputs.tanggal || '30 Juli 2026',
        namaKegiatan: 'Kegiatan Pendampingan Lanjutan Peserta Didik',
        hasilKegiatan: 'Peserta didik mengikuti arahan dengan baik dan menunjukkan progres positif.',
        kendala: 'Memerlukan konsistensi pengawasan harian di asrama.',
        saran: 'Lanjutkan evaluasi berkala bersama Wali Asuh sif berikutnya.'
      });
      return { ...prev, tabelKegiatan: current };
    });
  };

  const handleDeleteTableRow = (idx: number) => {
    setOutputs((prev) => {
      const current =
        prev.tabelKegiatan && prev.tabelKegiatan.length > 0
          ? [...prev.tabelKegiatan]
          : [...fallbackSpecial.tabelKegiatan];
      if (current.length <= 1) return prev;
      current.splice(idx, 1);
      return { ...prev, tabelKegiatan: current };
    });
  };

  const handlePreviewPhotoUpload = async (
    field: 'foto1Src' | 'foto2Src',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.8 });
      setInputs((prev) => {
        const next = { ...prev, [field]: compressed };
        const activeJudul = prev.judul || prev.customTitle || 'Kegiatan Pengasuhan';
        if (field === 'foto1Src' && (!prev.foto1Caption || prev.foto1Caption === 'Foto 1. Pelaksanaan Kegiatan')) {
          next.foto1Caption = `Foto 1. Pelaksanaan ${activeJudul}`;
        } else if (field === 'foto2Src' && (!prev.foto2Caption || prev.foto2Caption === 'Foto 2. Kondisi Lapangan')) {
          next.foto2Caption = `Foto 2. Evaluasi ${activeJudul}`;
        }
        return next;
      });
    } catch (err) {
      console.error('Failed to compress preview image:', err);
    } finally {
      e.target.value = '';
    }
  };

  const handleAddPreviewDocPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;
    try {
      const compressedList: string[] = [];
      for (const file of files) {
        const compressed = await compressImage(file, {
          maxWidth: 1200,
          maxHeight: 1200,
          quality: 0.8
        });
        compressedList.push(compressed);
      }
      setInputs((prev) => {
        const activeJudul = prev.judul || prev.customTitle || 'Kegiatan Pengasuhan';
        let nextFoto1 = prev.foto1Src;
        let nextCaption1 = prev.foto1Caption;
        let nextFoto2 = prev.foto2Src;
        let nextCaption2 = prev.foto2Caption;
        const nextExtra = [...(prev.fotoDokumentasiTambahan || [])];

        for (const src of compressedList) {
          if (!nextFoto1) {
            nextFoto1 = src;
            if (!nextCaption1 || nextCaption1 === 'Foto 1. Pelaksanaan Kegiatan') {
              nextCaption1 = `Foto 1. Pelaksanaan ${activeJudul}`;
            }
          } else if (!nextFoto2) {
            nextFoto2 = src;
            if (!nextCaption2 || nextCaption2 === 'Foto 2. Kondisi Lapangan') {
              nextCaption2 = `Foto 2. Evaluasi ${activeJudul}`;
            }
          } else {
            const emptyIdx = nextExtra.findIndex((item) => !item.src);
            if (emptyIdx !== -1) {
              nextExtra[emptyIdx] = { ...nextExtra[emptyIdx], src };
            } else {
              const nextNum = nextExtra.length + 3;
              nextExtra.push({
                id: `doc-foto-${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${nextNum}`,
                src,
                caption: `Foto ${nextNum}. Dokumentasi ${activeJudul}`,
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
    } catch (err) {
      console.error('Gagal menambah foto dokumentasi:', err);
    } finally {
      e.target.value = '';
    }
  };

  const handleReplaceExtraDocPhoto = async (
    itemId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file, {
        maxWidth: 1200,
        maxHeight: 1200,
        quality: 0.8
      });
      setInputs((prev) => ({
        ...prev,
        fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((item) =>
          item.id === itemId ? { ...item, src: compressed } : item
        )
      }));
    } catch (err) {
      console.error('Gagal mengganti foto dokumentasi:', err);
    } finally {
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
      fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).filter(
        (item) => item.id !== itemId
      )
    }));
  };

  const [isRppModalOpen, setIsRppModalOpen] = useState(false);
  const isRppActive = Boolean(inputs.aktifFiturRppHarian);
  const activeRhkJudul = React.useMemo(
    () => getOfficialRhkTitle(inputs.rhk || '1', inputs.customTitle || inputs.judul),
    [inputs.rhk, inputs.customTitle, inputs.judul]
  );
  const activeRppData: RppHarianData = React.useMemo(() => {
    return syncRppWithInputs(
      inputs.rppHarianData,
      inputs.rhk || '1',
      inputs.customTitle || inputs.judul,
      getSelectedProblemSubtitle(inputs)
    );
  }, [inputs.rppHarianData, inputs.rhk, inputs.customTitle, inputs.judul, inputs.dailyPreset, inputs.skenario, inputs.permasalahan, inputs.subJudulPermasalahan]);

  const activeMateri: RppMateriAjar = React.useMemo(
    () => activeRppData.materiAjar || buildMateriFromRpp(activeRppData),
    [activeRppData]
  );

  const handleToggleRppHarian = () => {
    setInputs((prev) => {
      const nextVal = !Boolean(prev.aktifFiturRppHarian);
      return {
        ...prev,
        aktifFiturRppHarian: nextVal,
        rppHarianData: syncRppWithInputs(
          prev.rppHarianData,
          prev.rhk || '1',
          prev.customTitle || prev.judul,
          getSelectedProblemSubtitle(prev)
        )
      };
    });
  };

  const handleUpdateRppField = <K extends keyof RppHarianData>(key: K, value: RppHarianData[K]) => {
    setInputs((prev) => {
      const cur =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      return {
        ...prev,
        rppHarianData: { ...cur, [key]: value }
      };
    });
  };

  const handleUpdateRppMateriField = <K extends keyof RppMateriAjar>(
    key: K,
    value: RppMateriAjar[K]
  ) => {
    setInputs((prev) => {
      const cur =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      const curMat = cur.materiAjar || buildMateriFromRpp(cur);
      return {
        ...prev,
        rppHarianData: {
          ...cur,
          materiAjar: { ...curMat, [key]: value }
        }
      };
    });
  };

  const handleUpdateRppMateriContoh = (
    idx: number,
    field: keyof RppMateriContoh,
    value: string
  ) => {
    setInputs((prev) => {
      const cur =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      const curMat = cur.materiAjar || buildMateriFromRpp(cur);
      const nextExamples = curMat.contohNyataDialog.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      );
      return {
        ...prev,
        rppHarianData: {
          ...cur,
          materiAjar: { ...curMat, contohNyataDialog: nextExamples }
        }
      };
    });
  };

  const isIceBreakingActive = Boolean(inputs.aktifFiturIceBreaking);
  const activeIceBreaking: IceBreakingData = React.useMemo(
    () => inputs.iceBreakingData || buildDefaultIceBreaking(inputs.rhk || '1'),
    [inputs.iceBreakingData, inputs.rhk]
  );

  const handleUpdateIceBreakingField = <K extends keyof IceBreakingData>(
    key: K,
    value: IceBreakingData[K]
  ) => {
    setInputs((prev) => {
      const cur = prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1');
      return {
        ...prev,
        aktifFiturIceBreaking: true,
        iceBreakingData: { ...cur, [key]: value }
      };
    });
  };

  const handleUpdateIceBreakingStep = (idx: number, value: string) => {
    setInputs((prev) => {
      const cur = prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1');
      const nextSteps = cur.langkahPelaksanaan.map((step, i) => (i === idx ? value : step));
      return {
        ...prev,
        aktifFiturIceBreaking: true,
        iceBreakingData: { ...cur, langkahPelaksanaan: nextSteps }
      };
    });
  };

  const handleAddIceBreakingStep = () => {
    setInputs((prev) => {
      const cur = prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1');
      return {
        ...prev,
        aktifFiturIceBreaking: true,
        iceBreakingData: {
          ...cur,
          langkahPelaksanaan: [
            ...cur.langkahPelaksanaan,
            'Berikan apresiasi tepuk tangan bersama dan arahkan siswa kembali fokus ke sesi inti.'
          ]
        }
      };
    });
  };

  const handleDeleteIceBreakingStep = (idx: number) => {
    setInputs((prev) => {
      const cur = prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1');
      if (cur.langkahPelaksanaan.length <= 1) return prev;
      return {
        ...prev,
        iceBreakingData: {
          ...cur,
          langkahPelaksanaan: cur.langkahPelaksanaan.filter((_, i) => i !== idx)
        }
      };
    });
  };

  const handleUpdateRppLangkah = (idx: number, field: keyof RppStepItem, val: string) => {
    setInputs((prev) => {
      const cur =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      const nextLangkah = cur.langkahKegiatan.map((row, i) =>
        i === idx ? { ...row, [field]: val } : row
      );
      return {
        ...prev,
        rppHarianData: { ...cur, langkahKegiatan: nextLangkah }
      };
    });
  };

  const handleAddRppLangkah = () => {
    setInputs((prev) => {
      const cur =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      return {
        ...prev,
        aktifFiturRppHarian: true,
        rppHarianData: {
          ...cur,
          langkahKegiatan: [
            ...cur.langkahKegiatan,
            {
              id: `rpp-step-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              tahap: `Tahap ${cur.langkahKegiatan.length + 1}`,
              namaLangkah: 'Langkah Pembiasaan Lanjutan',
              durasi: '10 Menit',
              kegiatanWaliAsuh: 'Memberi contoh langsung serta mendampingi anak mempraktikkan sikap sopan santun.',
              kegiatanSiswa: 'Mengikuti praktik berpasangan dengan sikap hormat dan tenang.',
              indikatorTerukur: 'Minimal 85% siswa menjalankan perilaku sopan santun sesuai kesepakatan.'
            }
          ]
        }
      };
    });
  };

  const handleDeleteRppLangkah = (idx: number) => {
    setInputs((prev) => {
      const cur =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      if (cur.langkahKegiatan.length <= 1) return prev;
      return {
        ...prev,
        rppHarianData: {
          ...cur,
          langkahKegiatan: cur.langkahKegiatan.filter((_, i) => i !== idx)
        }
      };
    });
  };

  const isExtraActivityActive = Boolean(inputs.aktifFiturLaporanKegiatanTambahan);
  const extraActivityRows: LaporanKegiatanTambahanRow[] = React.useMemo(() => {
    if (Array.isArray(inputs.laporanKegiatanTambahanRows) && inputs.laporanKegiatanTambahanRows.length > 0) {
      return inputs.laporanKegiatanTambahanRows;
    }
    return buildDefaultLaporanKegiatanRows(inputs);
  }, [inputs.laporanKegiatanTambahanRows, inputs.rhk, inputs.dailyPreset, inputs.skenario, inputs.permasalahan, inputs.subJudulPermasalahan]);

  const rhkActivityPresets = React.useMemo(
    () => getPresetsForRhk(inputs.rhk || '1'),
    [inputs.rhk]
  );

  const handleToggleExtraActivity = () => {
    setInputs((prev) => {
      const nextVal = !Boolean(prev.aktifFiturLaporanKegiatanTambahan);
      const nextRows =
        nextVal && (!prev.laporanKegiatanTambahanRows || prev.laporanKegiatanTambahanRows.length === 0)
          ? buildDefaultLaporanKegiatanRows(prev)
          : prev.laporanKegiatanTambahanRows;
      return {
        ...prev,
        aktifFiturLaporanKegiatanTambahan: nextVal,
        laporanKegiatanTambahanRows: nextRows,
      };
    });
  };

  const handleUpdateExtraActivityRow = (
    idx: number,
    field: 'namaKegiatan' | 'keterangan',
    val: string
  ) => {
    setInputs((prev) => {
      const base =
        Array.isArray(prev.laporanKegiatanTambahanRows) && prev.laporanKegiatanTambahanRows.length > 0
          ? [...prev.laporanKegiatanTambahanRows]
          : buildDefaultLaporanKegiatanRows(prev);
      if (base[idx]) {
        base[idx] = { ...base[idx], [field]: val };
      }
      return { ...prev, laporanKegiatanTambahanRows: base };
    });
  };

  const handleAddExtraActivityRow = (preset?: { namaKegiatan: string; keterangan: string }) => {
    setInputs((prev) => {
      const base =
        Array.isArray(prev.laporanKegiatanTambahanRows) && prev.laporanKegiatanTambahanRows.length > 0
          ? [...prev.laporanKegiatanTambahanRows]
          : buildDefaultLaporanKegiatanRows(prev);
      base.push({
        id: `lkt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        namaKegiatan: preset?.namaKegiatan || `Kegiatan Pendampingan RHK ${prev.rhk === 'custom' ? 'Khusus' : prev.rhk}`,
        fotos: [],
        keterangan:
          preset?.keterangan ||
          'Kegiatan dilaksanakan secara tertib, terstruktur, dan terdokumentasi sesuai rencana kerja pengasuhan.',
      });
      return {
        ...prev,
        aktifFiturLaporanKegiatanTambahan: true,
        laporanKegiatanTambahanRows: base,
      };
    });
  };

  const handleDeleteExtraActivityRow = (idx: number) => {
    setInputs((prev) => {
      const base =
        Array.isArray(prev.laporanKegiatanTambahanRows) && prev.laporanKegiatanTambahanRows.length > 0
          ? [...prev.laporanKegiatanTambahanRows]
          : buildDefaultLaporanKegiatanRows(prev);
      if (base.length <= 1) return prev;
      base.splice(idx, 1);
      return { ...prev, laporanKegiatanTambahanRows: base };
    });
  };

  const handleExtraActivityPhotoUpload = async (
    rowIdx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files: File[] = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;
    try {
      const compressedList: string[] = [];
      for (const file of files) {
        const compressed = await compressImage(file, {
          maxWidth: 900,
          maxHeight: 900,
          quality: 0.72,
        });
        compressedList.push(compressed);
      }
      setInputs((prev) => {
        const base =
          Array.isArray(prev.laporanKegiatanTambahanRows) && prev.laporanKegiatanTambahanRows.length > 0
            ? [...prev.laporanKegiatanTambahanRows]
            : buildDefaultLaporanKegiatanRows(prev);
        if (base[rowIdx]) {
          base[rowIdx] = {
            ...base[rowIdx],
            fotos: [...(base[rowIdx].fotos || []), ...compressedList],
          };
        }
        return { ...prev, laporanKegiatanTambahanRows: base };
      });
    } catch (err) {
      console.error('Gagal mengunggah foto tambahan kegiatan:', err);
    } finally {
      e.target.value = '';
    }
  };

  const handleDeleteExtraActivityPhoto = (rowIdx: number, photoIdx: number) => {
    setInputs((prev) => {
      const base =
        Array.isArray(prev.laporanKegiatanTambahanRows) && prev.laporanKegiatanTambahanRows.length > 0
          ? [...prev.laporanKegiatanTambahanRows]
          : buildDefaultLaporanKegiatanRows(prev);
      if (base[rowIdx]) {
        const nextFotos = [...(base[rowIdx].fotos || [])];
        nextFotos.splice(photoIdx, 1);
        base[rowIdx] = { ...base[rowIdx], fotos: nextFotos };
      }
      return { ...prev, laporanKegiatanTambahanRows: base };
    });
  };

  const Editable = (props: EditableContentProps) => (
    <EditableContent {...props} isFocusMode={focusActive} />
  );

  const handleContentEdit = (field: keyof ReportOutputs, value: string) => {
    const plain = stripHtmlPlain(value);
    const matchedProfile = field === 'nama' ? findSavedProfileByName(plain) : null;
    const autoNip =
      matchedProfile && isValidNip(matchedProfile.nip) ? matchedProfile.nip : null;

    setOutputs((prev) => ({
      ...prev,
      [field]: value,
      ...(autoNip ? { nip: autoNip } : {}),
    }));
    if (field === 'nama' || field === 'nip' || field === 'tempat' || field === 'tanggal') {
      setInputs((prev) => {
        if (prev[field] === plain && (!autoNip || prev.nip === autoNip)) return prev;
        return {
          ...prev,
          [field]: plain,
          ...(autoNip ? { nip: autoNip } : {}),
        };
      });
    }
  };

  const applyFormat = (command: 'bold' | 'italic' | 'underline' | 'removeFormat') => {
    document.execCommand(command, false, undefined);
    const activeEl = document.activeElement as HTMLElement;
    if (activeEl && activeEl.isContentEditable) {
      activeEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  useEffect(() => {
    const handleSelectionChange = () => {
      if (focusActive) {
        setSelectionPos(null);
        return;
      }
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) {
        setSelectionPos(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const previewContainer = document.getElementById('document-preview');
      if (!previewContainer || !previewContainer.contains(range.commonAncestorContainer)) {
        setSelectionPos(null);
        return;
      }

      const rect = range.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const containerRect = previewContainer.getBoundingClientRect();
        setSelectionPos({
          top: rect.top - containerRect.top - 46,
          left: Math.max(10, rect.left - containerRect.left + rect.width / 2 - 80),
        });
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => document.removeEventListener('selectionchange', handleSelectionChange);
  }, [focusActive]);

  const getPageNumberText = (pageIndex: number, totalPages: number) => {
    const format = inputs.formatNomorHalaman || '- {n} -';
    return format
      .replace('{n}', String(pageIndex))
      .replace('{total}', String(totalPages));
  };

  const extraDocPhotos: FotoDokumentasiItem[] = inputs.fotoDokumentasiTambahan || [];
  const hasPhotos =
    Boolean(inputs.foto1Src) ||
    Boolean(inputs.foto2Src) ||
    extraDocPhotos.some((p) => Boolean(p.src));
  const reportPhotoScale = inputs.skalaFotoLaporan || 100;
  const docPhotoScale = inputs.skalaFotoDokumentasi || 100;

  const currentPaperSize = inputs.paperSize || 'A4';
  const paperHeightMm = currentPaperSize === 'F4' ? 330 : currentPaperSize === 'Legal' ? 355.6 : 297;
  const showPageBreakLines = inputs.showPageBreakLines !== false;

  // Standar Permensos RI Nomor 8 Tahun 2022:
  // Huruf Arial 12pt, Margin Atas 2 cm, Bawah 2,5 cm, Kiri 3 cm, Kanan 2 cm
  const marginTop = inputs.marginTop || '2cm';
  const marginBottom = inputs.marginBottom || '2.5cm';
  const marginLeft = inputs.marginLeft || '3cm';
  const marginRight = inputs.marginRight || '2cm';
  const activeFontIsi = inputs.fontIsi || 'Arial, sans-serif';
  const activeFontJudul = inputs.fontJudul || activeFontIsi;
  const activeSizeIsi = inputs.sizeIsi || '12pt';
  const activeSizeJudul = inputs.sizeJudul || '12pt';
  const activeLineHeight = inputs.lineHeight || '1.5';

  const paperStyle: React.CSSProperties = {
    fontFamily: activeFontIsi,
    fontSize: activeSizeIsi,
    lineHeight: activeLineHeight,
    paddingTop: marginTop,
    paddingBottom: marginBottom,
    paddingLeft: marginLeft,
    paddingRight: marginRight,
  };

  const paperClass = `a4-paper relative ${
    currentPaperSize === 'F4'
      ? 'paper-size-f4'
      : currentPaperSize === 'Legal'
      ? 'paper-size-legal'
      : 'paper-size-a4'
  }`;

  const renderKopSurat = () => (
    <div
      className="kop-surat avoid-break border-b-[4px] border-black pb-2.5 mb-5 flex items-center justify-between gap-1"
      style={{ borderBottomStyle: 'double', fontFamily: activeFontIsi }}
    >
      {inputs.logoSrc ? (
        <div className="w-10 sm:w-20 md:w-24 flex-shrink-0 pr-1 sm:pr-2 flex justify-center">
          <img
            src={inputs.logoSrc}
            alt="Logo Kop Instansi 1"
            referrerPolicy="no-referrer"
            className="max-w-full h-auto max-h-10 sm:max-h-16 md:max-h-20 object-contain"
          />
        </div>
      ) : inputs.showLogo2 !== false && inputs.logo2Src ? (
        <div className="w-10 sm:w-20 md:w-24 flex-shrink-0 pr-1 sm:pr-2" />
      ) : null}

      <div className="flex-1 text-center px-1 min-w-0">
        {(inputs.kopInstansiUtama ?? 'KEMENTERIAN SOSIAL REPUBLIK INDONESIA') && (
          <h1
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => setInputs((prev) => ({ ...prev, kopInstansiUtama: e.currentTarget.innerText.trim() }))}
            className="text-[12pt] uppercase leading-snug font-bold cursor-text hover:bg-amber-50 focus:bg-amber-50 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1"
          >
            {inputs.kopInstansiUtama ?? 'KEMENTERIAN SOSIAL REPUBLIK INDONESIA'}
          </h1>
        )}
        <h2
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => setInputs((prev) => ({ ...prev, kopEselon1: e.currentTarget.innerText.trim(), kopEselon2: '' }))}
          className="text-[11.5pt] uppercase leading-snug font-bold cursor-text hover:bg-amber-50 focus:bg-amber-50 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1"
        >
          {inputs.kopEselon1 &&
          inputs.kopEselon1.trim().toUpperCase() !== 'SEKRETARIAT JENDERAL' &&
          !inputs.kopEselon1.toUpperCase().includes('PUSAT PENDIDIKAN')
            ? inputs.kopEselon1
            : 'PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI'}
        </h2>
        {(inputs.kopUnitKerja ?? 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG') && (
          <h2
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => setInputs((prev) => ({ ...prev, kopUnitKerja: e.currentTarget.innerText.trim() }))}
            className="text-[13pt] font-bold uppercase mt-0.5 leading-snug cursor-text hover:bg-amber-50 focus:bg-amber-50 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1"
          >
            {inputs.kopUnitKerja ?? 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG'}
          </h2>
        )}
        {(inputs.kopAlamat ?? 'Jl. Komp. Sosial, Km. 5, Kel. Sukabangun, Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan, Kode Pos 30151, email: srt31palembang@gmail.com') && (
          <p
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => setInputs((prev) => ({ ...prev, kopAlamat: e.currentTarget.innerText.trim() }))}
            className="text-[9pt] mt-0.5 leading-tight cursor-text hover:bg-amber-50 focus:bg-amber-50 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1"
          >
            {inputs.kopAlamat ?? 'Jl. Komp. Sosial, Km. 5, Kel. Sukabangun, Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan, Kode Pos 30151, email: srt31palembang@gmail.com'}
          </p>
        )}
      </div>

      {inputs.showLogo2 !== false && inputs.logo2Src ? (
        <div className="w-10 sm:w-20 md:w-24 flex-shrink-0 pl-1 sm:pl-2 flex justify-center">
          <img
            src={inputs.logo2Src}
            alt="Logo Kop Instansi 2"
            referrerPolicy="no-referrer"
            className="max-w-full h-auto max-h-10 sm:max-h-16 md:max-h-20 object-contain"
          />
        </div>
      ) : inputs.logoSrc ? (
        <div className="w-10 sm:w-20 md:w-24 flex-shrink-0 pl-1 sm:pl-2" />
      ) : null}
    </div>
  );

  const renderSignatureSection = () => {
    const showDualKepsek = Boolean(inputs.sertakanPengesahanKepsekUtama);
    return (
      <div
        className={`signature-section avoid-break mt-4 shrink-0 font-normal ${
          showDualKepsek
            ? 'flex flex-col-reverse sm:flex-row justify-between items-start gap-6 w-full'
            : 'flex justify-start sm:justify-end sm:pr-2'
        }`}
        style={{ fontFamily: activeFontIsi, fontSize: activeSizeIsi }}
      >
        {showDualKepsek && (
          <div className="flex flex-col items-start w-full sm:w-[46%]">
            <p className="m-0 leading-snug">Mengetahui,</p>
            <div className="font-semibold leading-snug">
              <Editable
                html={inputs.kepsekJabatan || 'Kepala Sekolah'}
                onChange={(v) => setInputs((prev) => ({ ...prev, kepsekJabatan: v }))}
              />
            </div>
            <div className="h-16 my-1 flex items-center text-gray-400 italic text-xs print:text-transparent">
              &nbsp;
            </div>
            <div className="font-bold underline uppercase text-left">
              <Editable
                html={inputs.kepsekNama || '(Nama Kepala Sekolah)'}
                onChange={(v) => {
                  const matchedKepsek = findSavedKepsekByName(v);
                  setInputs((prev) => ({
                    ...prev,
                    kepsekNama: v,
                    ...(matchedKepsek && isValidNip(matchedKepsek.nip)
                      ? { kepsekNip: matchedKepsek.nip }
                      : {}),
                  }));
                }}
              />
            </div>
            <div className="text-left">
              NIP.{' '}
              <Editable
                html={inputs.kepsekNip || '........................'}
                onChange={(v) => setInputs((prev) => ({ ...prev, kepsekNip: v }))}
              />
            </div>
          </div>
        )}

        <div className={`flex flex-col items-start w-full ${showDualKepsek ? 'sm:w-[46%]' : 'sm:w-auto sm:min-w-[14rem]'}`}>
          <table className="font-normal mb-0.5 w-auto border-collapse" style={{ fontSize: activeSizeIsi }}>
            <tbody>
              <tr>
                <td className="pr-2 py-0.5 whitespace-nowrap align-top">Dibuat di</td>
                <td className="pr-1.5 py-0.5 align-top">:</td>
                <td className="py-0.5 align-top">
                  <Editable
                    html={outputs.tempat || inputs.tempat}
                    onChange={(v) => handleContentEdit('tempat', v)}
                    className="px-1"
                  />
                </td>
              </tr>
              <tr>
                <td className="pr-2 py-0.5 whitespace-nowrap align-top">Pada Tanggal</td>
                <td className="pr-1.5 py-0.5 align-top">:</td>
                <td className="py-0.5 align-top">
                  <Editable
                    html={outputs.tanggal || inputs.tanggal}
                    onChange={(v) => handleContentEdit('tanggal', v)}
                    className="px-1"
                  />
                </td>
              </tr>
            </tbody>
          </table>

          <div className="min-h-14 my-2 flex flex-wrap items-center gap-2.5 overflow-visible">
            {inputs.qrCodeSrc && (
              <div className="flex items-center gap-2 p-1 bg-blue-50/40 rounded-lg border border-blue-100 shrink-0">
                <img
                  src={inputs.qrCodeSrc}
                  alt="QR Code Tanda Tangan Digital"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 object-contain border border-blue-200 p-0.5 rounded bg-white shadow-2xs"
                />
                <div className="flex flex-col text-left font-sans pr-1">
                  <span className="text-[7.5pt] font-bold text-blue-950 uppercase tracking-tight">Ditandatangani Digital</span>
                  <span className="text-[6.5pt] text-blue-800 font-bold">{inputs.nama || outputs.nama || 'Wali Asuh'}</span>
                  <span className="text-[6.5pt] text-gray-500 italic">Sah Secara Elektronik</span>
                </div>
              </div>
            )}

            {inputs.ttdSrc && (
              <div className="h-14 flex items-center justify-start overflow-hidden shrink-0">
                <img
                  src={inputs.ttdSrc}
                  alt="Tanda Tangan Basah"
                  referrerPolicy="no-referrer"
                  className="max-h-14 max-w-[9rem] mix-blend-multiply object-contain"
                />
              </div>
            )}

            {!inputs.qrCodeSrc && !inputs.ttdSrc && !focusActive && (
              <div className="h-14 flex items-center text-gray-400 italic text-xs">
                (Unggah Tanda Tangan / Gunakan QR Digital)
              </div>
            )}
          </div>

          <div className="font-bold underline uppercase text-left">
            <Editable
              html={outputs.nama || inputs.nama}
              onChange={(v) => handleContentEdit('nama', v)}
            />
          </div>
          <div className="text-left">
            NIP.{' '}
            <Editable
              html={outputs.nip || inputs.nip}
              onChange={(v) => handleContentEdit('nip', v)}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      id="document-preview"
      className={`space-y-8 print:space-y-0 relative w-full flex flex-col items-center ${focusActive ? 'is-focus-mode' : ''}`}
    >
      {/* DYNAMIC PRINT PAGE SIZE & PERMENSOS NO. 8 TAHUN 2022 MARGIN INJECTION */}
      <style>{`
        @media print {
          @page {
            size: ${currentPaperSize === 'F4' ? '215mm 330mm' : currentPaperSize === 'Legal' ? 'legal portrait' : 'A4 portrait'};
            margin: ${marginTop} ${marginRight} ${marginBottom} ${marginLeft} !important;
          }
        }
      `}</style>

      {/* TOP RICH TEXT & MODE SWITCH TOOLBAR */}
      <div className="print:hidden mb-3 bg-white border border-slate-200 rounded-xl px-2.5 sm:px-3 py-2 flex flex-wrap items-center justify-between gap-2 w-full max-w-[210mm]">
        {!focusActive ? (
          <>
            <div className="flex items-center gap-1.5 flex-wrap">
              {isHiddenJournalUnlocked ? (
                <>
                  {/* SWITCH FORMAT LAPORAN & FITUR COVER PENELITIAN / JURNAL ILMIAH (AKTIF VIA SWITCH TERSEMBUNYI) */}
                  <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, modeLaporanKhusus: false }))}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        !isSpecialMode
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Laporan Formal (I–V)
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, modeLaporanKhusus: true }))}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                        isSpecialMode
                          ? 'bg-blue-600 text-white shadow-2xs'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                      title="Aktifkan Format Laporan Khusus (Bab A s.d. G + Tabel Matriks Kegiatan)"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5" />
                      <span>Format Bab A–G</span>
                    </button>
                  </div>

                  {/* TOMBOL TOGGLE COVER PENELITIAN (HAL 1) & DAFTAR ISI (HAL 2) */}
                  <button
                    type="button"
                    onClick={() =>
                      setInputs((prev) => ({
                        ...prev,
                        tampilkanCoverPenelitian: !Boolean(prev.tampilkanCoverPenelitian)
                      }))
                    }
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                      showResearchCover
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                    title="Tampilkan / Sembunyikan Cover Penelitian di Halaman 1 & Daftar Isi di Halaman 2"
                  >
                    <span>Cover & Daftar Isi: {showResearchCover ? 'ON' : 'OFF'}</span>
                  </button>

                  {/* TOMBOL TOGGLE FITUR JURNAL ILMIAH */}
                  <button
                    type="button"
                    onClick={() =>
                      setInputs((prev) => ({
                        ...prev,
                        aktifFiturJurnalIlmiah: !Boolean(prev.aktifFiturJurnalIlmiah)
                      }))
                    }
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                      isJournalActive
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                    title="Aktifkan / Nonaktifkan Fitur Kajian Jurnal Ilmiah, Abstrak & Daftar Pustaka APA"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Jurnal Ilmiah: {isJournalActive ? 'ON' : 'OFF'}</span>
                  </button>
                </>
              ) : (
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-semibold whitespace-nowrap shrink-0">
                  Naskah Dinas Formal · Permensos RI No. 8/2022
                </span>
              )}

              {/* SELECTOR TATA NASKAH DINAS (PERMENSOS NO. 8 TAHUN 2022) */}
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
                  }
                }}
                title="Standar Tata Naskah Dinas (Permensos RI Nomor 8 Tahun 2022)"
                className="max-w-full sm:w-auto truncate px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 text-[11px] font-semibold cursor-pointer focus:outline-none focus:border-blue-600"
              >
                <option value="permensos_8_2022">Permensos 8/2022 (Arial 12pt · 2/2,5/3/2 cm)</option>
                <option value="produk_hukum">Produk Hukum (Bookman 12pt · 2/2,5/3/2 cm)</option>
                <option value="klasik_tnr">Times New Roman 12pt · 2/2,5/3/2 cm</option>
                {inputs.standarTnd === 'custom' && (
                  <option value="custom">
                    Kustom ({activeSizeIsi} · {marginTop}/{marginBottom}/{marginLeft}/{marginRight})
                  </option>
                )}
              </select>

              <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyFormat('bold');
                  }}
                  className="p-1.5 rounded-md hover:bg-white text-slate-700 hover:text-slate-900 transition-colors cursor-pointer text-xs"
                  title="Tebalkan Teks (Ctrl+B)"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyFormat('italic');
                  }}
                  className="p-1.5 rounded-md hover:bg-white text-slate-700 hover:text-slate-900 transition-colors cursor-pointer text-xs"
                  title="Miringkan Teks (Ctrl+I)"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    applyFormat('underline');
                  }}
                  className="p-1.5 rounded-md hover:bg-white text-slate-700 hover:text-slate-900 transition-colors cursor-pointer text-xs"
                  title="Garis Bawah Teks (Ctrl+U)"
                >
                  <Underline className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* UKURAN KERTAS SELECTOR */}
              <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg text-xs font-semibold">
                {(['A4', 'F4', 'Legal'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setInputs((prev) => ({ ...prev, paperSize: sz }))}
                    className={`px-2 py-1 rounded-md transition-colors text-[11px] cursor-pointer whitespace-nowrap shrink-0 ${
                      currentPaperSize === sz
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={handleToggleExtraActivity}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                  isExtraActivityActive
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
                title="Aktifkan/Matikan Tabel Tambahan Laporan Kegiatan (No, Nama Kegiatan, Foto Unlimited, Keterangan + TTD)"
              >
                <TableProperties className="w-3.5 h-3.5" />
                <span>Tabel Kegiatan: {isExtraActivityActive ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleRppHarian}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                  isRppActive
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
                title="Aktifkan/Matikan Dokumen RPP Harian Pengasuhan (Terpisah dari Lampiran Foto)"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>RPP Harian: {isRppActive ? 'ON' : 'OFF'}</span>
              </button>

              {isRppActive && (
                <button
                  type="button"
                  onClick={() => setIsRppModalOpen(true)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  title="Atur Skema, Brainstorming, Game Adab & Persetujuan Kepala Sekolah"
                >
                  Atur RPP
                </button>
              )}

              <button
                type="button"
                onClick={() => setInputs((prev) => ({ ...prev, showPageBreakLines: !showPageBreakLines }))}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
                  showPageBreakLines
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
                title="Tampilkan / Sembunyikan Garis Batas Halaman Visual"
              >
                <Scissors className="w-3 h-3" />
                <span className="hidden sm:inline">Batas Hal.</span>
              </button>

              {onOpenSettings && (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    Fitur:{' '}
                    {[
                      inputs.aktifFiturUpacara && 'Upacara',
                      inputs.aktifFiturKunjungan && 'Kunjungan',
                      inputs.sertakanDetailSuratTugas && 'Surat Tugas',
                      inputs.aktifFiturPelatihan && 'Pelatihan',
                      isExtraActivityActive && 'Tabel Kegiatan',
                      isRppActive && 'RPP Harian',
                      isJournalActive && 'Jurnal Ilmiah'
                    ]
                      .filter(Boolean)
                      .join(', ') || 'OFF'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setFocusActive(true)}
                className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[11px] rounded-lg border border-slate-200 flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3 h-3" />
                <span>Fokus</span>
              </button>
            </div>
          </>
        ) : (
          <div className="w-full flex items-center justify-between gap-3 px-1">
            <span className="text-xs font-medium text-slate-600">
              Mode Fokus Aktif · Klik langsung pada teks dokumen untuk mengedit
            </span>
            <button
              type="button"
              onClick={() => setFocusActive(false)}
              className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Keluar Mode Fokus</span>
            </button>
          </div>
        )}
      </div>

      {/* FLOATING SELECTION TOOLBAR POPOVER */}
      {selectionPos && !focusActive && (
        <div
          style={{ top: `${selectionPos.top}px`, left: `${selectionPos.left}px` }}
          className="print:hidden absolute z-40 bg-slate-900 text-white rounded-xl shadow-xl px-2 py-1.5 flex items-center gap-1 border border-slate-700"
        >
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('bold');
            }}
            className="p-1 hover:bg-slate-800 rounded text-xs font-bold cursor-pointer text-white"
          >
            <Bold className="w-3.5 h-3.5 text-amber-400" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('italic');
            }}
            className="p-1 hover:bg-slate-800 rounded text-xs italic cursor-pointer text-white"
          >
            <Italic className="w-3.5 h-3.5 text-sky-400" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('underline');
            }}
            className="p-1 hover:bg-slate-800 rounded text-xs underline cursor-pointer text-white"
          >
            <Underline className="w-3.5 h-3.5 text-emerald-400" />
          </button>
          <div className="h-3 w-[1px] bg-slate-700 mx-0.5" />
          <button
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              applyFormat('removeFormat');
            }}
            className="p-1 hover:bg-slate-800 rounded text-xs cursor-pointer text-slate-300 hover:text-white"
          >
            <RemoveFormatting className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* =====================================================================
          HALAMAN 1: SAMPUL / COVER PENELITIAN & LAPORAN RESMI (1 HALAMAN PENUH)
         ===================================================================== */}
      {showResearchCover && (
        <div
          className={`${paperClass} flex flex-col justify-between`}
          style={paperStyle}
        >
          <div
            className={`flex-1 min-h-[460px] md:min-h-[242mm] flex flex-col justify-between items-center text-center avoid-break ${
              coverStyle === 'kedinasan_klasik'
                ? 'border-[3px] sm:border-[4px] border-double border-black p-3.5 sm:p-7'
                : coverStyle === 'akademis_modern'
                ? 'border-y-[3px] border-black py-4 px-3 sm:py-7 sm:px-5'
                : 'border-[2px] border-black p-3.5 sm:p-7 relative'
            }`}
          >
            {/* BAGIAN ATAS COVER PENELITIAN: KATEGORI KAJIAN, RHK & JUDUL PENELITIAN */}
            <div className="w-full flex flex-col items-center space-y-2">
              {isJournalActive && (
                <div className="w-full pb-2 mb-1 border-b border-black/80">
                  <p className="text-[9.5pt] font-bold uppercase tracking-widest text-slate-800">
                    <Editable
                      html={
                        inputs.namaJurnalIlmiah ||
                        'SERI KAJIAN PRAKTIK PEKERJAAN SOSIAL & PENGASUHAN TERINTEGRASI — TAHUN 2026'
                      }
                      onChange={(v) => setInputs((prev) => ({ ...prev, namaJurnalIlmiah: v }))}
                    />
                  </p>
                </div>
              )}

              <p
                className="text-[11pt] sm:text-[13pt] font-bold uppercase tracking-wider leading-snug"
                style={{ fontFamily: activeFontJudul }}
              >
                <Editable
                  html={
                    inputs.subJudulCoverPenelitian ||
                    'LAPORAN KAJIAN INTERVENSI & PELAKSANAAN TUGAS PEKERJAAN SOSIAL'
                  }
                  onChange={(v) => setInputs((prev) => ({ ...prev, subJudulCoverPenelitian: v }))}
                />
              </p>

              <p className="text-[9.5pt] sm:text-[11pt] font-bold uppercase text-slate-900">
                SASARAN KINERJA PEGAWAI (RHK {inputs.rhk === 'custom' ? 'KHUSUS' : inputs.rhk}) —{' '}
                {RHK_DATA[inputs.rhk]?.judul ||
                  inputs.customTitle ||
                  'BIMBINGAN DAN PENGASUHAN PESERTA DIDIK'}
              </p>

              {/* KOTAK JUDUL UTAMA PENELITIAN / LAPORAN */}
              <div className="mt-3 px-3 sm:px-5 py-2.5 sm:py-3.5 border-y-2 border-black w-full max-w-xl bg-slate-50/30">
                <p
                  className="text-[11pt] sm:text-[13.5pt] font-bold uppercase leading-snug"
                  style={{ fontFamily: activeFontJudul }}
                >
                  <Editable
                    html={outputs.judul || inputs.judul}
                    onChange={(v) => handleContentEdit('judul', v)}
                  />
                </p>
                <p className="text-[9pt] sm:text-[10pt] font-semibold italic mt-1 text-slate-800 normal-case leading-snug">
                  Permasalahan:{' '}
                  <Editable
                    html={outputs.subJudulPermasalahan || getSelectedProblemSubtitle(inputs)}
                    onChange={(v) => {
                      handleContentEdit('subJudulPermasalahan', v);
                      setInputs((prev) => ({ ...prev, subJudulPermasalahan: v }));
                    }}
                  />
                </p>
                {inputs.nomorSurat && (
                  <p className="text-[9.5pt] sm:text-[10.5pt] font-semibold mt-1.5 tracking-wide">
                    NOMOR:{' '}
                    <Editable
                      html={inputs.nomorSurat}
                      onChange={(v) => setInputs((prev) => ({ ...prev, nomorSurat: v }))}
                    />
                  </p>
                )}
              </div>

              {/* KETERANGAN PENGAJUAN PENELITIAN / AKADEMIS */}
              <p className="text-[9.5pt] sm:text-[10.5pt] italic max-w-lg leading-relaxed pt-1 text-slate-800">
                <Editable
                  html={
                    inputs.keteranganCoverPenelitian ||
                    'Disusun sebagai Dokumen Pertanggungjawaban Kinerja dan Laporan Praktik Pekerjaan Sosial'
                  }
                  onChange={(v) => setInputs((prev) => ({ ...prev, keteranganCoverPenelitian: v }))}
                />
              </p>
            </div>

            {/* BAGIAN TENGAH COVER PENELITIAN: LAMBANG / LOGO INSTANSI RESMI (PRESISI TENGAH) */}
            <div className="flex-1 w-full flex flex-col items-center justify-center py-5 sm:py-[6mm]">
              {inputs.showLogo2 && inputs.logo2Src && inputs.logoSrc ? (
                <div className="flex items-center justify-center gap-4 sm:gap-[12mm] mx-auto">
                  <div className="w-20 h-20 sm:w-[34mm] sm:h-[34mm] flex items-center justify-center shrink-0">
                    <img
                      src={inputs.logoSrc}
                      alt="Logo Kementerian Sosial RI"
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full w-auto h-auto object-contain block mx-auto"
                    />
                  </div>
                  <div className="w-20 h-20 sm:w-[34mm] sm:h-[34mm] flex items-center justify-center shrink-0">
                    <img
                      src={inputs.logo2Src}
                      alt="Logo Instansi Kedua"
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full w-auto h-auto object-contain block mx-auto"
                    />
                  </div>
                </div>
              ) : (
                <div className="w-24 h-24 sm:w-[42mm] sm:h-[42mm] flex items-center justify-center mx-auto">
                  {(inputs.logoSrc || inputs.logo2Src) && (
                    <img
                      src={inputs.logoSrc || inputs.logo2Src}
                      alt="Logo Instansi Resmi"
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full w-auto h-auto object-contain block mx-auto"
                    />
                  )}
                </div>
              )}
            </div>

            {/* BAGIAN TENGAH-BAWAH: IDENTITAS PENELITI / PENYUSUN LAPORAN */}
            <div className="w-full max-w-md flex flex-col items-center">
              <p className="text-[9.5pt] sm:text-[10.5pt] font-bold uppercase tracking-widest mb-1.5">
                DISUSUN OLEH:
              </p>
              <div className="w-full border border-black p-2.5 sm:p-3.5 text-left text-[9.5pt] sm:text-[11pt]">
                <table className="cover-identity-table w-full">
                  <colgroup>
                    <col className="w-[38%] sm:w-[34%]" />
                    <col className="w-[4%]" />
                    <col className="w-[58%] sm:w-[62%]" />
                  </colgroup>
                  <tbody>
                    <tr>
                      <td className="font-bold py-1 pr-1.5 align-top">Nama Penyusun</td>
                      <td className="py-1 align-top">:</td>
                      <td className="font-bold uppercase underline py-1 align-top">
                        <Editable
                          html={outputs.nama || inputs.nama}
                          onChange={(v) => handleContentEdit('nama', v)}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="font-bold py-1 pr-1.5 align-top">NIP / NI PPPK</td>
                      <td className="py-1 align-top">:</td>
                      <td className="py-1 align-top tabular-nums">
                        <Editable
                          html={outputs.nip || inputs.nip}
                          onChange={(v) => handleContentEdit('nip', v)}
                        />
                      </td>
                    </tr>
                    <tr>
                      <td className="font-bold py-1 pr-1.5 align-top">Jabatan</td>
                      <td className="py-1 align-top">:</td>
                      <td className="py-1 align-top">Wali Asuh / Pekerja Sosial</td>
                    </tr>
                    <tr>
                      <td className="font-bold py-1 pr-1.5 align-top">Tempat, Tanggal</td>
                      <td className="py-1 align-top">:</td>
                      <td className="py-1 align-top">
                        {outputs.tempat || inputs.tempat}, {outputs.tanggal || inputs.tanggal}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* BAGIAN BAWAH COVER PENELITIAN: NAMA KEMENTERIAN, PUSDIKLATBANGPROF, UNIT KERJA & TAHUN */}
            <div className="w-full pt-3 sm:pt-4 border-t-2 border-black flex flex-col items-center space-y-0.5">
              <p className="text-[10.5pt] sm:text-[12pt] font-bold uppercase tracking-wide">
                {inputs.kopInstansiUtama || 'KEMENTERIAN SOSIAL REPUBLIK INDONESIA'}
              </p>
              <p className="text-[9.5pt] sm:text-[11pt] font-bold uppercase">
                {inputs.kopEselon1 &&
                inputs.kopEselon1.trim().toUpperCase() !== 'SEKRETARIAT JENDERAL' &&
                !inputs.kopEselon1.toUpperCase().includes('PUSAT PENDIDIKAN')
                  ? inputs.kopEselon1
                  : 'PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI'}
              </p>
              <p className="text-[10.5pt] sm:text-[12.5pt] font-bold uppercase mt-0.5">
                {inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG'}
              </p>
              <p className="text-[9.5pt] sm:text-[11pt] font-bold uppercase pt-1 tracking-widest">
                {(outputs.tempat || inputs.tempat || 'PALEMBANG').toUpperCase()} — TAHUN{' '}
                {(inputs.tanggal || '2026').match(/\d{4}/)?.[0] || '2026'}
              </p>
            </div>
          </div>

          {inputs.tampilkanNomorHalaman && (
            <div className="mt-3 pt-1 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black avoid-break">
              {getPageNumberText(1, 4)}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          HALAMAN 2: DAFTAR ISI OTOMATIS & ABSTRAK KAJIAN ILMIAH (TERSENDIRI)
         ===================================================================== */}
      {showResearchCover && (
        <div
          className={`${paperClass} page-break-before flex flex-col justify-between`}
          style={paperStyle}
        >
          <div>
            {/* JUDUL HALAMAN 2: DAFTAR ISI (Tanpa Duplikasi Kop Surat — Kop Surat Hanya Satu di Halaman Isi Laporan) */}
            <div className="text-center mb-3 sm:mb-4 avoid-break">
              <h2
                className="font-bold text-[11.5pt] sm:text-[13pt] uppercase tracking-wider underline underline-offset-4"
                style={{ fontFamily: activeFontJudul }}
              >
                DAFTAR ISI
              </h2>
              <p className="text-[9pt] sm:text-[10pt] text-slate-700 mt-0.5">
                Dokumen Laporan Pelaksanaan Tugas & Kajian Intervensi Pekerjaan Sosial (RHK{' '}
                {inputs.rhk === 'custom' ? 'Khusus' : inputs.rhk})
              </p>
            </div>

            {/* ISI DAFTAR ISI OTOMATIS */}
            <div className="w-full border border-black p-3 sm:p-4 avoid-break">
              <div className="w-full flex items-center justify-between font-bold text-[9.5pt] sm:text-[10.5pt] border-b border-black pb-1.5 mb-2.5 uppercase gap-2">
                <span className="text-left">Bagian / Struktur Bab Laporan</span>
                <span className="text-right shrink-0">Halaman</span>
              </div>

              <div className="w-full space-y-1.5 sm:space-y-2 text-[9.5pt] sm:text-[11pt]">
                {(isSpecialMode
                  ? [
                      { label: 'HALAMAN SAMPUL (COVER PENELITIAN & IDENTITAS PELAKSANA)', page: '1' },
                      { label: 'DAFTAR ISI', page: '2' },
                      ...(isJournalActive
                        ? [{ label: 'ABSTRAK KAJIAN ILMIAH & KATA KUNCI (ABSTRACT & KEYWORDS)', page: '2' }]
                        : []),
                      { label: 'A. LATAR BELAKANG MASALAH & KONTEKS INTERVENSI', page: '3' },
                      { label: 'B. DASAR PELAKSANAAN KEGIATAN (LANDASAN HUKUM & OPERASIONAL)', page: '3' },
                      { label: 'C. TUJUAN KEGIATAN & INDIKATOR KEBERFUNGSIAN SOSIAL', page: '3' },
                      ...(isJournalActive
                        ? [
                            { label: '   • TINJAUAN PUSTAKA & KAJIAN JURNAL ILMIAH (LITERATURE REVIEW)', page: '3' },
                            { label: '   • METODOLOGI KAJIAN & DESAIN INTERVENSI PEKERJAAN SOSIAL', page: '3' }
                          ]
                        : []),
                      { label: 'D. PELAKSANAAN KEGIATAN INTERVENSI PEKERJAAN SOSIAL', page: '3' },
                      { label: 'E. HASIL KEGIATAN DAN PEMBAHASAN', page: '3' },
                      { label: 'F. KENDALA LAPANGAN DAN RENCANA TINDAK LANJUT (RTL)', page: '3' },
                      { label: 'G. SIMPULAN DAN SARAN REKOMENDASI', page: '3' },
                      ...(isJournalActive
                        ? [{ label: 'H. DAFTAR PUSTAKA / REFERENSI JURNAL ILMIAH (APA 7TH EDITION)', page: '3' }]
                        : []),
                      { label: 'TABEL MATRIKS PELAKSANAAN KEGIATAN (TANGGAL, NAMA, HASIL, KENDALA, SARAN)', page: '3' },
                      ...(isRppActive
                        ? [{ label: 'RPP HARIAN TERARAH PENGASUHAN & PENDIDIKAN ANAK', page: '4' }]
                        : []),
                      { label: 'LAMPIRAN DOKUMENTASI KEGIATAN', page: isRppActive ? '5' : '4' }
                    ]
                  : [
                      { label: 'HALAMAN SAMPUL (COVER PENELITIAN & IDENTITAS PELAKSANA)', page: '1' },
                      { label: 'DAFTAR ISI', page: '2' },
                      ...(isJournalActive
                        ? [{ label: 'ABSTRAK KAJIAN ILMIAH & KATA KUNCI (ABSTRACT & KEYWORDS)', page: '2' }]
                        : []),
                      { label: 'I. PENDAHULUAN (UMUM, MAKSUD & TUJUAN, RUANG LINGKUP, DASAR)', page: '3' },
                      ...(isJournalActive
                        ? [{ label: '   • TINJAUAN PUSTAKA & KAJIAN JURNAL ILMIAH PEKERJAAN SOSIAL', page: '3' }]
                        : []),
                      { label: 'II. KEGIATAN YANG DILAKSANAKAN', page: '3' },
                      { label: 'III. HASIL YANG DICAPAI', page: '3' },
                      { label: 'IV. SIMPULAN DAN SARAN (TERMASUK REKOMENDASI TINDAK LANJUT)', page: '3' },
                      { label: 'V. PENUTUP & PENGESAHAN', page: '3' },
                      ...(isJournalActive
                        ? [{ label: 'DAFTAR PUSTAKA / REFERENSI JURNAL ILMIAH (APA STYLE)', page: '3' }]
                        : []),
                      ...(isRppActive
                        ? [{ label: 'RPP HARIAN TERARAH PENGASUHAN & PENDIDIKAN ANAK', page: '4' }]
                        : []),
                      { label: 'LAMPIRAN DOKUMENTASI KEGIATAN', page: isRppActive ? '5' : '4' }
                    ]
                ).map((item, idx) => (
                  <div
                    key={idx}
                    className="w-full flex items-start sm:items-baseline justify-between gap-2 leading-snug"
                  >
                    <span
                      className={
                        item.label.startsWith('   •')
                          ? 'font-normal pl-3 sm:pl-4 text-left'
                          : 'font-semibold text-left'
                      }
                    >
                      {item.label}
                    </span>
                    <span
                      className="hidden sm:inline-block flex-1 min-w-[1.5rem] border-b-[1.5px] border-dotted border-black/80 mx-1.5"
                      aria-hidden="true"
                    />
                    <span className="font-bold shrink-0 text-right tabular-nums min-w-[3.2rem]">
                      Hal. {item.page}
                    </span>
                  </div>
                ))}
              </div>

              {/* DAFTAR TABEL & DAFTAR LAMPIRAN */}
              <div className="w-full mt-3 sm:mt-3.5 pt-2.5 border-t border-black/60 text-[9pt] sm:text-[10.5pt] space-y-1.5">
                <p className="font-bold uppercase text-left">Daftar Tabel & Lampiran:</p>
                <div className="w-full flex items-start sm:items-baseline justify-between gap-2 leading-snug">
                  <span className="text-left">
                    Tabel 1.1 Matriks Rekapitulasi Pelaksanaan Kegiatan, Hasil, Kendala, dan Saran
                  </span>
                  <span
                    className="hidden sm:inline-block flex-1 min-w-[1.5rem] border-b-[1.5px] border-dotted border-black/80 mx-1.5"
                    aria-hidden="true"
                  />
                  <span className="font-bold shrink-0 text-right tabular-nums min-w-[3.2rem]">
                    Hal. 3
                  </span>
                </div>
                <div className="w-full flex items-start sm:items-baseline justify-between gap-2 leading-snug">
                  <span className="text-left">
                    Lampiran 1. Dokumentasi Visual Pelaksanaan Intervensi & Bimbingan Peserta Didik
                  </span>
                  <span
                    className="hidden sm:inline-block flex-1 min-w-[1.5rem] border-b-[1.5px] border-dotted border-black/80 mx-1.5"
                    aria-hidden="true"
                  />
                  <span className="font-bold shrink-0 text-right tabular-nums min-w-[3.2rem]">
                    Hal. 4
                  </span>
                </div>
              </div>
            </div>

            {/* BAGIAN BAWAH HALAMAN 2: ABSTRAK KAJIAN ILMIAH & KATA KUNCI (JIKA JURNAL ILMIAH AKTIF) */}
            {isJournalActive && (
              <div className="mt-4 sm:mt-5 border-2 border-black p-3 sm:p-4 bg-slate-50/30 avoid-break">
                <div className="text-center border-b border-black pb-2 mb-2.5">
                  <h3 className="font-bold text-[10pt] sm:text-[11.5pt] uppercase tracking-wider">
                    ABSTRAK KAJIAN ILMIAH & RINGKASAN EKSEKUTIF (ABSTRACT)
                  </h3>
                  <p className="text-[8.5pt] sm:text-[9.5pt] font-semibold text-slate-800 mt-0.5">
                    {outputs.nama || inputs.nama} (NIP. {outputs.nip || inputs.nip}) —{' '}
                    {inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}
                  </p>
                </div>

                <div className="text-[9.5pt] sm:text-[10.5pt] text-justify leading-relaxed italic">
                  <Editable
                    html={outputs.khususAbstrak || fallbackSpecial.khususAbstrak}
                    onChange={(v) => handleContentEdit('khususAbstrak', v)}
                    className="block"
                  />
                </div>

                <div className="mt-2.5 pt-2 border-t border-black/40 text-[9pt] sm:text-[10pt]">
                  <strong>Kata Kunci (Keywords): </strong>
                  <Editable
                    html={outputs.khususKataKunci || fallbackSpecial.khususKataKunci}
                    onChange={(v) => handleContentEdit('khususKataKunci', v)}
                    className="italic font-semibold"
                  />
                </div>
              </div>
            )}
          </div>

          {inputs.tampilkanNomorHalaman && (
            <div className="mt-4 pt-2 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black avoid-break">
              {getPageNumberText(2, 4)}
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          HALAMAN 3: ISI LAPORAN (MODE KHUSUS BAB A-G/H vs MODE STANDAR BAB A-F)
         ===================================================================== */}
      {isSpecialMode ? (
        <>
          <div
            className={`${paperClass} ${showResearchCover ? 'page-break-before' : ''}`}
            style={paperStyle}
          >
            {renderKopSurat()}

            {/* JUDUL BAB ISI (2 Spasi di bawah Kop Naskah Dinas sesuai Permensos No. 8 Tahun 2022) */}
            <div
              className="title-section avoid-break text-center font-bold mb-4"
              style={{
                fontFamily: activeFontJudul,
                fontSize: activeSizeJudul,
              }}
            >
              <p className="uppercase m-0">
                {isJournalActive
                  ? 'LAPORAN PELAKSANAAN KEGIATAN & KAJIAN INTERVENSI ILMIAH'
                  : 'LAPORAN PELAKSANAAN KEGIATAN'}
              </p>
              <p className="uppercase m-0 leading-tight mt-0.5">
                <Editable
                  html={outputs.judul || inputs.judul}
                  onChange={(v) => handleContentEdit('judul', v)}
                />
              </p>
              <p className="text-[0.88em] font-semibold italic mt-1 mb-0.5 text-slate-800 normal-case leading-snug">
                Permasalahan:{' '}
                <Editable
                  html={outputs.subJudulPermasalahan || getSelectedProblemSubtitle(inputs)}
                  onChange={(v) => {
                    handleContentEdit('subJudulPermasalahan', v);
                    setInputs((prev) => ({ ...prev, subJudulPermasalahan: v }));
                  }}
                />
              </p>
              {inputs.nomorSurat && (
                <p className="text-[0.85em] font-normal my-0.5 text-black">
                  NOMOR:{' '}
                  <Editable
                    html={inputs.nomorSurat}
                    onChange={(v) => setInputs((prev) => ({ ...prev, nomorSurat: v }))}
                  />
                </p>
              )}
            </div>

            {/* BAB A s.d. G/H */}
            <div className="laporan-content space-y-3">
              <ol className="list-alpha font-bold pl-4 sm:pl-6 space-y-3">
                {/* A. Latar Belakang */}
                <li style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>Latar Belakang</span>
                  <Editable
                    html={outputs.khususLatarBelakang || fallbackSpecial.khususLatarBelakang}
                    onChange={(v) => handleContentEdit('khususLatarBelakang', v)}
                    className="font-normal block mt-1 text-justify whitespace-pre-line"
                  />
                </li>

                {/* B. Dasar Pelaksanaan Kegiatan */}
                <li style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>Dasar Pelaksanaan Kegiatan</span>
                  <div className="font-normal mt-1 text-justify">
                    <Editable
                      html={outputs.khususDasarPelaksanaan || fallbackSpecial.khususDasarPelaksanaan}
                      onChange={(v) => handleContentEdit('khususDasarPelaksanaan', v)}
                      className="block mb-1"
                    />
                    <div className="font-bold mt-1">1. Dasar Hukum:</div>
                    <ol className="list-num pl-3.5 sm:pl-5 mt-0.5 mb-1.5 space-y-0.5 font-normal leading-snug">
                      {DASAR_HUKUM_LIST.map((item, idx) => (
                        <li key={idx}>
                          <Editable
                            html={outputs[`dasarHukum_${idx}`] || item}
                            onChange={(v) => handleContentEdit(`dasarHukum_${idx}`, v)}
                          />
                        </li>
                      ))}
                    </ol>
                    <div className="font-bold mt-1">2. Dasar Pelaksanaan Operasional:</div>
                    <ol className="list-num pl-3.5 sm:pl-5 mt-0.5 space-y-0.5 font-normal leading-snug">
                      {Boolean(inputs.sertakanDetailSuratTugas) && (
                        <li>
                          Surat Tugas {inputs.pemberiTugas || 'Direktur / Pimpinan'} Nomor:{' '}
                          {inputs.nomorSuratTugas || 'ST-088/SRT.31/PLM/08/2026'} tanggal{' '}
                          {inputs.tanggalSuratTugas || inputs.tanggal || '10 Agustus 2026'}.
                        </li>
                      )}
                      {Boolean(inputs.aktifFiturPelatihan) && (
                        <li>
                          Kurikulum dan Modul Pelatihan Wali Asuh Sekolah Rakyat Tahun 2026,{' '}
                          {inputs.penyelenggaraPelatihan || 'Pusdiklatbangprof Kementerian Sosial RI'}.
                        </li>
                      )}
                      {DASAR_PELAKSANAAN_LIST.map((item, idx) => (
                        <li key={idx}>
                          <Editable
                            html={outputs[`dasarPelaksanaan_${idx}`] || item}
                            onChange={(v) => handleContentEdit(`dasarPelaksanaan_${idx}`, v)}
                          />
                        </li>
                      ))}
                    </ol>
                  </div>
                </li>

                {/* C. Tujuan Kegiatan & Tinjauan Pustaka Jurnal Ilmiah */}
                <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>
                    {isJournalActive
                      ? 'Tujuan Kegiatan & Tinjauan Pustaka Jurnal Ilmiah (Literature Review)'
                      : 'Tujuan Kegiatan'}
                  </span>
                  <Editable
                    html={outputs.khususTujuan || fallbackSpecial.khususTujuan}
                    onChange={(v) => handleContentEdit('khususTujuan', v)}
                    className="font-normal block mt-1 text-justify whitespace-pre-line"
                  />

                  {isJournalActive && (
                    <div className="mt-2 pt-2 border-t border-black/30 font-normal text-justify space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 no-print bg-indigo-50/80 p-2 rounded-lg border border-indigo-200 text-[10.5px]">
                        <span className="font-bold text-indigo-950 flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                          Sisipkan Kutipan Jurnal Ilmiah / Teori Peksos:
                        </span>
                        <select
                          defaultValue=""
                          onChange={(e) => {
                            const preset = SCIENTIFIC_JOURNAL_PRESETS.find((p) => p.id === e.target.value);
                            if (!preset) return;
                            setOutputs((prev) => {
                              const currentRefs =
                                Array.isArray(prev.khususReferensi) && prev.khususReferensi.length > 0
                                  ? prev.khususReferensi
                                  : fallbackSpecial.khususReferensi;
                              const updatedRefs = currentRefs.includes(preset.sitasiApa)
                                ? currentRefs
                                : [preset.sitasiApa, ...currentRefs];
                              return {
                                ...prev,
                                khususKajianTeori: `${preset.kutipanTeori}\n\n${
                                  prev.khususKajianTeori || fallbackSpecial.khususKajianTeori
                                }`.trim(),
                                khususReferensi: updatedRefs
                              };
                            });
                            e.target.value = '';
                          }}
                          className="p-1 border border-indigo-300 rounded bg-white text-slate-900 font-semibold cursor-pointer"
                        >
                          <option value="">— + Pilih Jurnal SINTA / Internasional —</option>
                          {SCIENTIFIC_JOURNAL_PRESETS.map((jp) => (
                            <option key={jp.id} value={jp.id}>
                              {jp.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <strong className="block">
                          Tinjauan Pustaka & Landasan Teori Jurnal Ilmiah:
                        </strong>
                        <Editable
                          html={outputs.khususKajianTeori || fallbackSpecial.khususKajianTeori}
                          onChange={(v) => handleContentEdit('khususKajianTeori', v)}
                          className="block mt-0.5 whitespace-pre-line"
                        />
                      </div>

                      <div>
                        <strong className="block">
                          Metodologi Kajian & Desain Intervensi Pekerjaan Sosial:
                        </strong>
                        <Editable
                          html={
                            outputs.khususMetodologiIlmiah ||
                            fallbackSpecial.khususMetodologiIlmiah
                          }
                          onChange={(v) => handleContentEdit('khususMetodologiIlmiah', v)}
                          className="block mt-0.5 whitespace-pre-line"
                        />
                      </div>
                    </div>
                  )}
                </li>

                {/* D. Pelaksanaan Kegiatan */}
                <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>Pelaksanaan Kegiatan</span>
                  <Editable
                    html={outputs.khususPelaksanaan || fallbackSpecial.khususPelaksanaan}
                    onChange={(v) => handleContentEdit('khususPelaksanaan', v)}
                    className="font-normal block mt-1 text-justify whitespace-pre-line"
                  />
                </li>

                {/* E. Hasil Kegiatan & Pembahasan Ilmiah */}
                <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>
                    {isJournalActive
                      ? 'Hasil Kegiatan dan Pembahasan'
                      : 'Hasil Kegiatan'}
                  </span>
                  <Editable
                    html={outputs.khususHasil || fallbackSpecial.khususHasil}
                    onChange={(v) => handleContentEdit('khususHasil', v)}
                    className="font-normal block mt-1 text-justify whitespace-pre-line"
                  />
                  {isJournalActive && (
                    <div className="mt-1.5 font-normal text-justify">
                      <strong>Analisis & Pembahasan Ilmiah: </strong>
                      <Editable
                        html={
                          outputs.khususPembahasanIlmiah ||
                          fallbackSpecial.khususPembahasanIlmiah
                        }
                        onChange={(v) => handleContentEdit('khususPembahasanIlmiah', v)}
                        className="block mt-0.5 whitespace-pre-line"
                      />
                    </div>
                  )}
                </li>

                {/* F. Kendala dan Tindak Lanjut */}
                <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>Kendala dan Tindak Lanjut</span>
                  <ol className="list-num font-normal pl-3.5 sm:pl-5 mt-1 space-y-1.5 text-justify">
                    <li>
                      <strong>Kendala yang Dihadapi:</strong>
                      <br />
                      <Editable
                        html={outputs.khususKendala || fallbackSpecial.khususKendala}
                        onChange={(v) => handleContentEdit('khususKendala', v)}
                        className="block mt-0.5"
                      />
                    </li>
                    <li>
                      <strong>Tindak Lanjut (Rencana Tindak Lanjut):</strong>
                      <br />
                      <Editable
                        html={outputs.khususTindakLanjut || fallbackSpecial.khususTindakLanjut}
                        onChange={(v) => handleContentEdit('khususTindakLanjut', v)}
                        className="block mt-0.5"
                      />
                    </li>
                  </ol>
                </li>

                {/* G. Simpulan dan Saran */}
                <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                  <span>Simpulan dan Saran</span>
                  <ol className="list-num font-normal pl-3.5 sm:pl-5 mt-1 space-y-1.5 text-justify">
                    <li>
                      <strong>Simpulan:</strong>
                      <br />
                      <Editable
                        html={outputs.khususSimpulan || fallbackSpecial.khususSimpulan}
                        onChange={(v) => handleContentEdit('khususSimpulan', v)}
                        className="block mt-0.5"
                      />
                    </li>
                    <li>
                      <strong>Saran:</strong>
                      <br />
                      <Editable
                        html={outputs.khususSaran || fallbackSpecial.khususSaran}
                        onChange={(v) => handleContentEdit('khususSaran', v)}
                        className="block mt-0.5 whitespace-pre-line"
                      />
                    </li>
                  </ol>
                </li>

                {/* H. Daftar Pustaka / Referensi Jurnal Ilmiah (APA 7th Edition) */}
                {isJournalActive && (
                  <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                    <div className="flex items-center justify-between gap-2">
                      <span>Daftar Pustaka / Referensi Jurnal Ilmiah (APA Style)</span>
                      <button
                        type="button"
                        onClick={handleAddReference}
                        className="no-print px-2 py-0.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-semibold rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Tambah Referensi APA</span>
                      </button>
                    </div>
                    <div className="font-normal mt-1.5 space-y-1.5 text-[10.5pt] text-justify">
                      {referencesList.map((refItem, refIdx) => (
                        <div
                          key={refIdx}
                          className="pl-4 -indent-4 sm:pl-6 sm:-indent-6 flex items-start justify-between gap-2 group"
                        >
                          <div className="flex-1">
                            <Editable
                              html={refItem}
                              onChange={(v) => handleUpdateReference(refIdx, v)}
                              className="block"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteReference(refIdx)}
                            className="no-print opacity-0 group-hover:opacity-100 p-0.5 text-red-600 hover:bg-red-50 rounded cursor-pointer shrink-0 indent-0"
                            title="Hapus Referensi"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </li>
                )}
              </ol>

              {/* TABEL MATRIKS PELAKSANAAN KEGIATAN */}
              <div className="mt-5 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 avoid-break">
                  <h3 className="font-bold text-[10pt] sm:text-[11pt] uppercase tracking-tight">
                    TABEL REKAPITULASI PELAKSANAAN KEGIATAN (RHK {inputs.rhk === 'custom' ? 'KHUSUS' : inputs.rhk})
                  </h3>
                  {!focusActive && (
                    <button
                      type="button"
                      onClick={handleAddTableRow}
                      className="no-print px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Baris</span>
                    </button>
                  )}
                </div>

                <div className="w-full print:overflow-visible">
                  <table className="report-data-table w-full border-collapse border border-black text-[9pt] sm:text-[9.5pt]">
                    <colgroup>
                      <col className="w-[5%]" />
                      <col className="w-[14%]" />
                      <col className={focusActive ? 'w-[19%]' : 'w-[18%]'} />
                      <col className={focusActive ? 'w-[24%]' : 'w-[23%]'} />
                      <col className={focusActive ? 'w-[19%]' : 'w-[17%]'} />
                      <col className={focusActive ? 'w-[19%]' : 'w-[17%]'} />
                      {!focusActive && <col className="w-[6%] no-print" />}
                    </colgroup>
                    <thead>
                      <tr className="bg-slate-100 text-center font-bold">
                        <th className="border border-black">No</th>
                        <th className="border border-black">Tanggal Kegiatan</th>
                        <th className="border border-black">Nama Kegiatan</th>
                        <th className="border border-black">Hasil Kegiatan</th>
                        <th className="border border-black">Kendala</th>
                        <th className="border border-black">Saran</th>
                        {!focusActive && <th className="border border-black no-print">Aksi</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map((row, rIdx) => (
                        <tr key={row.id || rIdx} className="align-top avoid-break">
                          <td
                            data-label="No"
                            className="report-cell-no border border-black text-center font-bold tabular-nums"
                          >
                            {rIdx + 1}
                          </td>
                          <td data-label="Tanggal Kegiatan" className="border border-black text-left tabular-nums">
                            <Editable
                              html={row.tanggal}
                              onChange={(v) => handleUpdateTableRow(rIdx, 'tanggal', v)}
                              className="block"
                            />
                          </td>
                          <td data-label="Nama Kegiatan" className="border border-black text-left font-semibold">
                            <Editable
                              html={row.namaKegiatan}
                              onChange={(v) => handleUpdateTableRow(rIdx, 'namaKegiatan', v)}
                              className="block"
                            />
                          </td>
                          <td data-label="Hasil Kegiatan" className="border border-black text-left leading-relaxed">
                            <Editable
                              html={row.hasilKegiatan}
                              onChange={(v) => handleUpdateTableRow(rIdx, 'hasilKegiatan', v)}
                              className="block"
                            />
                          </td>
                          <td data-label="Kendala" className="border border-black text-left leading-relaxed">
                            <Editable
                              html={row.kendala}
                              onChange={(v) => handleUpdateTableRow(rIdx, 'kendala', v)}
                              className="block"
                            />
                          </td>
                          <td data-label="Saran" className="border border-black text-left leading-relaxed">
                            <Editable
                              html={row.saran}
                              onChange={(v) => handleUpdateTableRow(rIdx, 'saran', v)}
                              className="block"
                            />
                          </td>
                          {!focusActive && (
                            <td
                              data-label="Hapus Baris"
                              className="report-cell-aksi border border-black text-center no-print"
                            >
                              <button
                                type="button"
                                onClick={() => handleDeleteTableRow(rIdx)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer inline-flex items-center justify-center"
                                title="Hapus Baris"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TANDA TANGAN */}
              {renderSignatureSection()}
            </div>

            {inputs.tampilkanNomorHalaman && (
              <div className="mt-auto pt-6 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black avoid-break shrink-0">
                {getPageNumberText(showResearchCover ? 3 : 1, showResearchCover ? 4 : 2)}
              </div>
            )}
          </div>
        </>
      ) : (
        /* =====================================================================
           MODE 2: FORMAT LAPORAN STANDAR (DEFAULT PERMENSOS NO. 8 TAHUN 2022)
           ===================================================================== */
        <div
          className={`${paperClass} ${showResearchCover ? 'page-break-before' : ''}`}
          style={paperStyle}
        >
          {showPageBreakLines && (
            <div className="absolute inset-0 pointer-events-none print:hidden overflow-hidden z-20">
              {[1, 2, 3].map((pageNum) => (
                <div
                  key={pageNum}
                  style={{ top: `${pageNum * paperHeightMm}mm` }}
                  className="absolute left-0 right-0 border-b-2 border-dashed border-blue-500/70 flex items-center justify-center -translate-y-1/2"
                >
                  <span className="bg-slate-900 text-white font-mono font-semibold text-[10px] px-3 py-0.5 rounded-full shadow-sm flex items-center gap-1.5">
                    <Scissors className="w-3 h-3 rotate-90 text-amber-300" />
                    <span>
                      Batas Akhir Halaman {pageNum} ({currentPaperSize} · {pageNum * paperHeightMm}mm)
                    </span>
                  </span>
                </div>
              ))}
            </div>
          )}

          {renderKopSurat()}

          {/* TITLE SECTION (2 Spasi di bawah Kop Naskah Dinas sesuai Permensos No. 8 Tahun 2022) */}
          <div
            className="title-section avoid-break text-center font-bold mb-3"
            style={{
              fontFamily: activeFontJudul,
              fontSize: activeSizeJudul,
            }}
          >
            <p className="uppercase m-0">LAPORAN TENTANG</p>
            <p className="uppercase m-0 leading-tight mt-0.5 mb-0.5">
              <Editable
                html={outputs.judul || inputs.judul}
                onChange={(v) => handleContentEdit('judul', v)}
              />
            </p>
            <p className="text-[0.88em] font-semibold italic mt-1 mb-0.5 text-slate-800 normal-case leading-snug">
              Permasalahan:{' '}
              <Editable
                html={outputs.subJudulPermasalahan || getSelectedProblemSubtitle(inputs)}
                onChange={(v) => {
                  handleContentEdit('subJudulPermasalahan', v);
                  setInputs((prev) => ({ ...prev, subJudulPermasalahan: v }));
                }}
              />
            </p>
            {inputs.nomorSurat && (
              <p className="text-[0.85em] font-normal my-0.5 text-black tracking-wider">
                NOMOR:{' '}
                <Editable
                  html={inputs.nomorSurat}
                  onChange={(v) => setInputs((prev) => ({ ...prev, nomorSurat: v }))}
                />
              </p>
            )}
            <p className="uppercase m-0">
              {inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG'}
            </p>
          </div>

          {/* CONTENT SECTIONS */}
          <div
            className="laporan-content flex-1 relative"
            style={{
              fontSize: activeSizeIsi,
              lineHeight: inputs.lineHeight || '1.5',
            }}
          >
            <ol className="list-roman font-bold pl-4 sm:pl-6 space-y-2.5">
              {/* I. Pendahuluan */}
              <li style={{ marginBottom: inputs.paragraphSpacing }}>
                <Editable
                  html={outputs.headerPendahuluan || 'Pendahuluan'}
                  onChange={(v) => handleContentEdit('headerPendahuluan', v)}
                />
                <ol className="list-num font-normal pl-4 sm:pl-6 mt-1.5 space-y-1.5">
                  <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                    <strong>
                      <Editable
                        html={outputs.headerUmum || 'Umum'}
                        onChange={(v) => handleContentEdit('headerUmum', v)}
                      />
                    </strong>
                    <br />
                    <Editable
                      html={outputs.umum}
                      onChange={(v) => handleContentEdit('umum', v)}
                      className="block mt-0.5 text-justify"
                    />
                  </li>

                  <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                    <strong>
                      <Editable
                        html={outputs.headerMaksudTujuan || 'Maksud dan Tujuan'}
                        onChange={(v) => handleContentEdit('headerMaksudTujuan', v)}
                      />
                    </strong>
                    <ol className="list-num-lower pl-4 sm:pl-6 mt-0.5 space-y-0.5">
                      <li style={{ marginBottom: inputs.paragraphSpacing }}>
                        <strong>
                          <Editable
                            html={outputs.headerMaksud || 'Maksud'}
                            onChange={(v) => handleContentEdit('headerMaksud', v)}
                          />
                        </strong>
                        <br />
                        <Editable
                          html={outputs.maksud}
                          onChange={(v) => handleContentEdit('maksud', v)}
                          className="block mt-0.5 text-justify"
                        />
                      </li>
                      <li style={{ marginBottom: inputs.paragraphSpacing }}>
                        <strong>
                          <Editable
                            html={outputs.headerTujuan || 'Tujuan'}
                            onChange={(v) => handleContentEdit('headerTujuan', v)}
                          />
                        </strong>
                        <br />
                        <Editable
                          html={outputs.tujuan}
                          onChange={(v) => handleContentEdit('tujuan', v)}
                          className="block mt-0.5 text-justify"
                        />
                      </li>
                    </ol>
                  </li>

                  <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                    <strong>
                      <Editable
                        html={outputs.headerRuangLingkup || 'Ruang Lingkup'}
                        onChange={(v) => handleContentEdit('headerRuangLingkup', v)}
                      />
                    </strong>
                    <br />
                    <Editable
                      html={outputs.ruang}
                      onChange={(v) => handleContentEdit('ruang', v)}
                      className="block mt-0.5 text-justify"
                    />
                  </li>

                  {/* 4. Dasar */}
                  <li style={{ marginBottom: inputs.paragraphSpacing }}>
                    <strong>
                      <Editable
                        html={outputs.headerDasar || 'Dasar'}
                        onChange={(v) => handleContentEdit('headerDasar', v)}
                      />
                    </strong>
                    <br />
                    <div className="block mt-1 text-justify">
                      <Editable
                        html={outputs.dasar}
                        onChange={(v) => handleContentEdit('dasar', v)}
                      />

                      <div className="mt-1.5 font-bold uppercase">
                        <Editable
                          html={outputs.headerDasarHukum || 'DASAR HUKUM'}
                          onChange={(v) => handleContentEdit('headerDasarHukum', v)}
                        />
                      </div>
                      <ol className="list-num pl-3.5 sm:pl-5 mt-0.5 mb-1 space-y-0.5 font-normal leading-snug">
                        {DASAR_HUKUM_LIST.map((item, idx) => (
                          <li key={idx}>
                            <Editable
                              html={outputs[`dasarHukum_${idx}`] || item}
                              onChange={(v) => handleContentEdit(`dasarHukum_${idx}`, v)}
                            />
                          </li>
                        ))}
                      </ol>

                      <div className="font-bold mt-1">
                        <Editable
                          html={outputs.headerDasarPelaksanaan || 'Dasar Pelaksanaan'}
                          onChange={(v) => handleContentEdit('headerDasarPelaksanaan', v)}
                        />
                      </div>
                      <div className="font-normal">Pelaksanaan kegiatan mengacu pada:</div>
                      <ol className="list-num pl-3.5 sm:pl-5 mt-0.5 space-y-0.5 font-normal leading-snug">
                        {Boolean(inputs.sertakanDetailSuratTugas) && (
                          <li>
                            <Editable
                              html={
                                outputs.dasarPelaksanaan_st ||
                                `Surat Tugas ${inputs.pemberiTugas || 'Direktur / Pimpinan'} Nomor: ${inputs.nomorSuratTugas || 'ST-088/SRT.31/PLM/08/2026'} tanggal ${inputs.tanggalSuratTugas || inputs.tanggal || '10 Agustus 2026'} perihal ${outputs.judul || inputs.judul}.`
                              }
                              onChange={(v) => handleContentEdit('dasarPelaksanaan_st', v)}
                            />
                          </li>
                        )}
                        {Boolean(inputs.aktifFiturPelatihan) && (
                          <li>
                            <Editable
                              html={
                                outputs.dasarPelaksanaan_modul ||
                                `Kurikulum dan Modul Pelatihan Wali Asuh Sekolah Rakyat Tahun 2026, ${inputs.penyelenggaraPelatihan || 'Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi (Pusdiklatbangprof) Kementerian Sosial RI'}.`
                              }
                              onChange={(v) => handleContentEdit('dasarPelaksanaan_modul', v)}
                            />
                          </li>
                        )}
                        {DASAR_PELAKSANAAN_LIST.map((item, idx) => (
                          <li key={idx}>
                            <Editable
                              html={outputs[`dasarPelaksanaan_${idx}`] || item}
                              onChange={(v) => handleContentEdit(`dasarPelaksanaan_${idx}`, v)}
                            />
                          </li>
                        ))}
                      </ol>
                    </div>
                  </li>

                  {/* 5. Tinjauan Pustaka & Kajian Jurnal Ilmiah (hanya jika diaktifkan lewat switch tersembunyi) */}
                  {isJournalActive && (
                    <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                      <strong>Tinjauan Pustaka & Kajian Jurnal Ilmiah</strong>
                      <br />
                      <Editable
                        html={outputs.khususKajianTeori || fallbackSpecial.khususKajianTeori}
                        onChange={(v) => handleContentEdit('khususKajianTeori', v)}
                        className="block mt-0.5 text-justify whitespace-pre-line"
                      />
                    </li>
                  )}
                </ol>
              </li>

              {/* II. Kegiatan yang Dilaksanakan */}
              <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                <Editable
                  html={outputs.headerKegiatan || 'Kegiatan yang Dilaksanakan'}
                  onChange={(v) => handleContentEdit('headerKegiatan', v)}
                />
                <br />
                <Editable
                  html={outputs.kegiatan}
                  onChange={(v) => handleContentEdit('kegiatan', v)}
                  className="font-normal block mt-0.5 text-justify"
                />
              </li>

              {/* III. Hasil yang Dicapai */}
              <li style={{ marginBottom: inputs.paragraphSpacing }}>
                <Editable
                  html={outputs.headerHasil || 'Hasil yang Dicapai'}
                  onChange={(v) => handleContentEdit('headerHasil', v)}
                />
                <br />
                <Editable
                  html={outputs.hasil}
                  onChange={(v) => handleContentEdit('hasil', v)}
                  className="font-normal block mt-0.5 text-justify"
                />
                {inputs.tampilkanTabelCapaian !== false && (
                  <div className="mt-2.5 mb-1 avoid-break font-normal">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9.5pt] font-bold uppercase tracking-tight text-black">
                        Ringkasan Sasaran &amp; Capaian Terukur (SKP)
                      </span>
                      {!focusActive && (
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              tampilkanTabelCapaian: false
                            }))
                          }
                          className="no-print text-[10px] font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                        >
                          Sembunyikan Tabel
                        </button>
                      )}
                    </div>
                    <table className="report-data-table w-full border-collapse border border-black text-[9.5pt]">
                      <colgroup>
                        <col className="w-[26%]" />
                        <col className="w-[14%]" />
                        <col className="w-[20%]" />
                        <col className="w-[20%]" />
                        <col className="w-[20%]" />
                      </colgroup>
                      <thead>
                        <tr className="bg-slate-100 text-center font-bold">
                          <th className="border border-black">Sasaran / Kelompok</th>
                          <th className="border border-black">Peserta</th>
                          <th className="border border-black">Waktu Pelaksanaan</th>
                          <th className="border border-black">Kondisi Awal</th>
                          <th className="border border-black">Capaian Akhir</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="align-top">
                          <td data-label="Sasaran / Kelompok" className="border border-black text-left">
                            <Editable
                              html={inputs.sasaranKelompok || 'Peserta Didik Asrama Binaan'}
                              onChange={(v) => setInputs((prev) => ({ ...prev, sasaranKelompok: v }))}
                            />
                          </td>
                          <td data-label="Peserta" className="border border-black text-center font-semibold tabular-nums">
                            <Editable
                              html={inputs.jumlahPeserta || '18 Anak'}
                              onChange={(v) => setInputs((prev) => ({ ...prev, jumlahPeserta: v }))}
                            />
                          </td>
                          <td data-label="Waktu Pelaksanaan" className="border border-black text-left">
                            <Editable
                              html={inputs.waktuPelaksanaan || '08.00 – 10.30 WIB'}
                              onChange={(v) => setInputs((prev) => ({ ...prev, waktuPelaksanaan: v }))}
                            />
                          </td>
                          <td data-label="Kondisi Awal" className="border border-black text-left">
                            <Editable
                              html={inputs.capaianSebelum || 'Sebagian anak belum konsisten'}
                              onChange={(v) => setInputs((prev) => ({ ...prev, capaianSebelum: v }))}
                            />
                          </td>
                          <td data-label="Capaian Akhir" className="border border-black text-left font-semibold">
                            <Editable
                              html={inputs.capaianSesudah || 'Terlaksana 100% & perilaku membaik'}
                              onChange={(v) => setInputs((prev) => ({ ...prev, capaianSesudah: v }))}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
                {isJournalActive && (
                  <div className="mt-1 font-normal text-justify">
                    <strong>Pembahasan Ilmiah: </strong>
                    <Editable
                      html={outputs.khususPembahasanIlmiah || fallbackSpecial.khususPembahasanIlmiah}
                      onChange={(v) => handleContentEdit('khususPembahasanIlmiah', v)}
                      className="block mt-0.5"
                    />
                  </div>
                )}
              </li>

              {/* IV. Simpulan dan Saran */}
              <li className="avoid-break" style={{ marginBottom: inputs.paragraphSpacing }}>
                <Editable
                  html={outputs.headerSimpulanSaran || 'Simpulan dan Saran'}
                  onChange={(v) => handleContentEdit('headerSimpulanSaran', v)}
                />
                <ol className="list-num font-normal pl-4 sm:pl-6 mt-1 space-y-1">
                  <li style={{ marginBottom: inputs.paragraphSpacing }}>
                    <strong>
                      <Editable
                        html={outputs.headerSimpulan || 'Simpulan'}
                        onChange={(v) => handleContentEdit('headerSimpulan', v)}
                      />
                    </strong>
                    <br />
                    <Editable
                      html={outputs.simpulan}
                      onChange={(v) => handleContentEdit('simpulan', v)}
                      className="block mt-0.5 text-justify"
                    />
                  </li>
                  <li style={{ marginBottom: inputs.paragraphSpacing }}>
                    <strong>
                      <Editable
                        html={outputs.headerSaran || 'Saran'}
                        onChange={(v) => handleContentEdit('headerSaran', v)}
                      />
                    </strong>
                    <br />
                    <Editable
                      html={outputs.saran}
                      onChange={(v) => handleContentEdit('saran', v)}
                      className="block mt-0.5 text-justify"
                    />
                  </li>
                  <li className="group/rekomendasi relative" style={{ marginBottom: inputs.paragraphSpacing }}>
                    <div className="flex flex-wrap items-center justify-between no-print mb-1.5 bg-slate-50 p-2 rounded-lg border border-slate-200 text-[11px] gap-1.5">
                      <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Variasi Rekomendasi Tindak Lanjut:
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {getRecommendationVariations({
                          rhk: inputs.rhk,
                          judul: inputs.judul,
                          permasalahan: inputs.permasalahan,
                          solusi: inputs.solusi
                        }).map((varItem, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setOutputs((prev) => ({ ...prev, rekomendasi: varItem.text }));
                            }}
                            className="px-2 py-0.5 bg-white hover:bg-slate-900 hover:text-white text-slate-800 text-[10.5px] font-semibold rounded border border-slate-200 transition-colors cursor-pointer"
                          >
                            <span>{varItem.label.split(' ')[0]} {varItem.label.split(' ')[1]}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <strong>
                      <Editable
                        html={outputs.headerRekomendasi || 'Rekomendasi Tindak Lanjut'}
                        onChange={(v) => handleContentEdit('headerRekomendasi', v)}
                      />
                    </strong>
                    <br />
                    <Editable
                      html={
                        outputs.rekomendasi ||
                        generateDynamicRecommendation({
                          rhk: inputs.rhk,
                          judul: inputs.judul,
                          permasalahan: inputs.permasalahan,
                          solusi: inputs.solusi
                        })
                      }
                      onChange={(v) => handleContentEdit('rekomendasi', v)}
                      className="font-normal block mt-0.5 text-justify whitespace-pre-line"
                    />
                  </li>
                </ol>
              </li>

              {/* V. Penutup + (Opsional Daftar Pustaka) + Kaki Laporan (Tanda Tangan) */}
              <li className="avoid-break penutup-signature-group" style={{ marginBottom: inputs.paragraphSpacing }}>
                <Editable
                  html={outputs.headerPenutup || 'Penutup'}
                  onChange={(v) => handleContentEdit('headerPenutup', v)}
                />
                <br />
                <Editable
                  html={outputs.penutup}
                  onChange={(v) => handleContentEdit('penutup', v)}
                  className="font-normal block mt-0.5 text-justify"
                />

                {isJournalActive && (
                  <div className="mt-3 pt-2 border-t border-black/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold uppercase text-[11pt]">
                        Daftar Pustaka / Referensi Jurnal Ilmiah (APA Style)
                      </span>
                      <button
                        type="button"
                        onClick={handleAddReference}
                        className="no-print px-2 py-0.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-semibold rounded flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Tambah Referensi</span>
                      </button>
                    </div>
                    <div className="font-normal space-y-1 text-[10pt] text-justify">
                      {referencesList.map((refItem, refIdx) => (
                        <div key={refIdx} className="pl-4 -indent-4 sm:pl-6 sm:-indent-6">
                          <Editable
                            html={refItem}
                            onChange={(v) => handleUpdateReference(refIdx, v)}
                            className="block"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {renderSignatureSection()}
              </li>
            </ol>
          </div>

          {inputs.tampilkanNomorHalaman && (
            <div className="mt-auto pt-6 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black border-t border-gray-100 print:border-none avoid-break shrink-0">
              <Editable
                html={getPageNumberText(showResearchCover ? 3 : 1, showResearchCover ? 4 : 2)}
                onChange={(v) => setInputs((prev) => ({ ...prev, formatNomorHalaman: v }))}
                className="font-medium"
              />
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          HALAMAN TAMBAHAN (SWITCH ON): TABEL LAPORAN KEGIATAN + FOTO UNLIMITED + TTD
         ===================================================================== */}
      {isExtraActivityActive && (
        <div
          className={`${paperClass} page-break-before flex flex-col relative`}
          style={paperStyle}
        >
          {renderKopSurat()}

          <div
            className="title-section avoid-break text-center font-bold mb-4"
            style={{
              fontFamily: activeFontJudul,
              fontSize: activeSizeJudul,
            }}
          >
            <p className="uppercase m-0 tracking-wide">LAPORAN KEGIATAN</p>
            <p className="text-[0.88em] font-semibold uppercase mt-0.5 m-0 leading-snug">
              {outputs.judul || inputs.judul}
            </p>
            <p className="text-[0.84em] font-semibold italic mt-0.5 text-slate-800 normal-case leading-snug">
              Permasalahan: {outputs.subJudulPermasalahan || getSelectedProblemSubtitle(inputs)}
            </p>
          </div>

          {/* Pilihan Laporan Tambahan Kegiatan per RHK, Skala Foto Laporan & Tombol Tambah Baris (Khusus Layar / Tidak Tercetak) */}
          {!focusActive && (
            <div className="no-print mb-3 p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-emerald-950">
                  Pilihan Laporan Tambahan Kegiatan RHK {inputs.rhk === 'custom' ? 'Khusus' : inputs.rhk} (Foto Unlimited):
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {/* Pengaturan Skala Foto di Laporan */}
                  <div className="flex flex-wrap items-center gap-1.5 bg-white px-2 sm:px-2.5 py-1 rounded-lg border border-emerald-300 text-[10.5px]">
                    <span className="font-bold text-slate-700">Skala Foto Laporan:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          skalaFotoLaporan: Math.max(40, (prev.skalaFotoLaporan || 100) - 10)
                        }))
                      }
                      className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                      title="Perkecil foto di tabel laporan"
                    >
                      -
                    </button>
                    <input
                      type="range"
                      min={40}
                      max={160}
                      step={5}
                      value={reportPhotoScale}
                      onChange={(e) =>
                        setInputs((prev) => ({
                          ...prev,
                          skalaFotoLaporan: parseInt(e.target.value, 10) || 100
                        }))
                      }
                      className="w-16 sm:w-20 accent-emerald-600 cursor-pointer"
                    />
                    <span className="font-mono font-bold text-emerald-800 tabular-nums min-w-[2.4rem] text-center">
                      {reportPhotoScale}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          skalaFotoLaporan: Math.min(160, (prev.skalaFotoLaporan || 100) + 10)
                        }))
                      }
                      className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                      title="Perbesar foto di tabel laporan"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, skalaFotoLaporan: 100 }))}
                      className="px-1.5 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddExtraActivityRow()}
                    className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Baris Kosong</span>
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {rhkActivityPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleAddExtraActivityRow(preset)}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-600 hover:text-white border border-emerald-300 text-[10.5px] font-semibold text-emerald-950 transition-colors cursor-pointer text-left"
                    title={preset.keterangan}
                  >
                    + {preset.namaKegiatan}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tabel Laporan Kegiatan: No | Nama Kegiatan | Foto (Unlimited) | Keterangan Kegiatan */}
          <div className="w-full print:overflow-visible flex-grow">
            <table className="report-data-table w-full border-collapse border border-black text-[9.5pt] sm:text-[10pt]">
              <colgroup>
                <col className="w-[6%]" />
                <col className={focusActive ? 'w-[24%]' : 'w-[23%]'} />
                <col className={focusActive ? 'w-[35%]' : 'w-[33%]'} />
                <col className={focusActive ? 'w-[35%]' : 'w-[32%]'} />
                {!focusActive && <col className="w-[6%] no-print" />}
              </colgroup>
              <thead>
                <tr className="bg-slate-100 text-center font-bold">
                  <th className="border border-black">No</th>
                  <th className="border border-black">Nama Kegiatan</th>
                  <th className="border border-black">Foto</th>
                  <th className="border border-black">Keterangan Kegiatan</th>
                  {!focusActive && <th className="border border-black no-print">Aksi</th>}
                </tr>
              </thead>
              <tbody>
                {extraActivityRows.map((row, rIdx) => {
                  const rowPhotoMaxHeightPx = Math.round(144 * (reportPhotoScale / 100));
                  const rowPhotoWidthPct = Math.min(100, Math.round(100 * (reportPhotoScale / 100)));
                  const useSingleColGrid =
                    (row.fotos?.length || 0) <= 1 || reportPhotoScale >= 120;
                  return (
                    <tr key={row.id || rIdx} className="align-top avoid-break">
                      <td
                        data-label="No"
                        className="report-cell-no border border-black text-center font-bold tabular-nums"
                      >
                        {rIdx + 1}
                      </td>
                      <td data-label="Nama Kegiatan" className="border border-black font-semibold text-left">
                        <Editable
                          html={row.namaKegiatan}
                          onChange={(v) => handleUpdateExtraActivityRow(rIdx, 'namaKegiatan', v)}
                          className="block"
                        />
                      </td>
                      <td data-label="Foto Dokumentasi" className="border border-black">
                        <div className="space-y-2">
                          {Array.isArray(row.fotos) && row.fotos.length > 0 ? (
                            <div
                              className={`grid gap-1.5 ${
                                useSingleColGrid ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                              }`}
                            >
                              {row.fotos.map((fotoSrc, pIdx) => (
                                <div
                                  key={pIdx}
                                  className="relative group/photo border border-slate-300 p-0.5 bg-white flex items-center justify-center"
                                >
                                  <img
                                    src={fotoSrc}
                                    alt={`Foto ${rIdx + 1}.${pIdx + 1}`}
                                    referrerPolicy="no-referrer"
                                    style={{
                                      maxHeight: `${rowPhotoMaxHeightPx}px`,
                                      width: `${rowPhotoWidthPct}%`,
                                    }}
                                    className="object-contain mx-auto"
                                  />
                                  {!focusActive && (
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteExtraActivityPhoto(rIdx, pIdx)}
                                      className="no-print absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded p-0.5 opacity-90 sm:opacity-0 sm:group-hover/photo:opacity-100 transition-opacity cursor-pointer"
                                      title="Hapus Foto Ini"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-[9.5pt] text-slate-400 italic text-center py-2">
                              Belum ada foto diunggah
                            </p>
                          )}

                          {!focusActive && (
                            <label className="no-print w-full py-1 px-2 bg-slate-100 hover:bg-slate-200 border border-dashed border-slate-400 rounded text-[10px] font-semibold text-slate-800 flex items-center justify-center gap-1 cursor-pointer">
                              <ImagePlus className="w-3.5 h-3.5 text-emerald-700" />
                              <span>+ Tambah Foto ({row.fotos?.length || 0} · Unlimited)</span>
                              <input
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={(e) => handleExtraActivityPhotoUpload(rIdx, e)}
                              />
                            </label>
                          )}
                        </div>
                      </td>
                      <td data-label="Keterangan Kegiatan" className="border border-black text-left leading-relaxed">
                        <Editable
                          html={row.keterangan}
                          onChange={(v) => handleUpdateExtraActivityRow(rIdx, 'keterangan', v)}
                          className="block"
                        />
                      </td>
                      {!focusActive && (
                        <td
                          data-label="Hapus Baris"
                          className="report-cell-aksi border border-black text-center no-print"
                        >
                          <button
                            type="button"
                            onClick={() => handleDeleteExtraActivityRow(rIdx)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer inline-flex items-center justify-center"
                            title="Hapus Baris Kegiatan"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Di akhir tabel: Tanda Tangan dan Nama */}
          {renderSignatureSection()}

          {inputs.tampilkanNomorHalaman && (
            <div className="mt-auto pt-6 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black border-t border-gray-100 print:border-none avoid-break shrink-0">
              {getPageNumberText(showResearchCover ? 4 : 2, showResearchCover ? 5 : 3)}
            </div>
          )}
        </div>
      )}

      {/* BAGIAN TERPISAH: RPP HARIAN TERARAH UNTUK PENGASUHAN DAN PENDIDIKAN ANAK */}
      {isRppActive && (
        <div
          className={`${paperClass} page-break-before flex flex-col relative`}
          style={{ ...paperStyle, fontFamily: activeFontIsi, fontSize: activeSizeIsi }}
        >
          {/* Non-print Quick Action Bar */}
          {!focusActive && (
            <div className="mb-4 p-3 rounded-xl bg-indigo-50/80 border border-indigo-200 no-print flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-700" />
                  <span className="text-xs font-bold text-indigo-950">
                    Dokumen Terpisah — RPP Harian ({RPP_HARIAN_PRESETS.length} Variasi RHK 1–6)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsRppModalOpen(true)}
                    className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Pustaka 100 RPP &amp; Variabel</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const picked = getRandomRppPreset(inputs.rhk, activeRppData.presetId);
                      setInputs((prev) => ({
                        ...prev,
                        aktifFiturRppHarian: true,
                        rppHarianData: cloneRppData(picked.data)
                      }));
                    }}
                    className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                    title="Acak variasi RPP sesuai RHK aktif"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Acak RPP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateRppField('tampilkanMateri', !(activeRppData.tampilkanMateri !== false))
                    }
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer border ${
                      activeRppData.tampilkanMateri !== false
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-slate-300'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Materi RPP: {activeRppData.tampilkanMateri !== false ? 'ON' : 'OFF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAddRppLangkah}
                    className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Langkah</span>
                  </button>
                </div>
              </div>

              {/* Baris Variabel Cepat: Durasi & Pendekatan */}
              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-indigo-200/70">
                <span className="text-[10.5px] font-bold text-indigo-900">Durasi:</span>
                <div className="flex flex-wrap gap-1">
                  {RPP_DURASI_OPTIONS.map((opt) => {
                    const isActiveDur = (activeRppData.durasiMenit || 60) === opt.menit;
                    return (
                      <button
                        key={opt.menit}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            aktifFiturRppHarian: true,
                            rppHarianData: scaleRppDuration(
                              prev.rppHarianData || activeRppData,
                              opt.menit
                            )
                          }))
                        }
                        className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer transition-colors ${
                          isActiveDur
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-indigo-900 border-indigo-200 hover:bg-indigo-100'
                        }`}
                      >
                        {opt.menit} mnt
                      </button>
                    );
                  })}
                </div>
                <span className="text-[10.5px] font-bold text-indigo-900 sm:ml-2">Pendekatan:</span>
                <select
                  value={activeRppData.pendekatanPembinaan || RPP_PENDEKATAN_OPTIONS[0]}
                  onChange={(e) => handleUpdateRppField('pendekatanPembinaan', e.target.value)}
                  className="px-2 py-0.5 rounded-md border border-indigo-200 bg-white text-[10.5px] font-medium text-indigo-950 cursor-pointer"
                >
                  {RPP_PENDEKATAN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {activeRppData.pendekatanPembinaan &&
                    !RPP_PENDEKATAN_OPTIONS.includes(activeRppData.pendekatanPembinaan as (typeof RPP_PENDEKATAN_OPTIONS)[number]) && (
                      <option value={activeRppData.pendekatanPembinaan}>
                        {activeRppData.pendekatanPembinaan}
                      </option>
                    )}
                </select>
              </div>

              {/* Pilihan Cepat Sesuai RHK Aktif (maks 4 kartu agar ringkas) */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] font-bold text-indigo-900 mr-0.5">
                  Rekomendasi RHK {inputs.rhk === 'custom' ? 'Semua' : inputs.rhk}:
                </span>
                {RPP_HARIAN_PRESETS.filter((p) =>
                  inputs.rhk && inputs.rhk !== 'custom' ? p.targetRhk === inputs.rhk : true
                )
                  .slice(0, 4)
                  .map((preset) => {
                    const isSelected = activeRppData.presetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          setInputs((prev) => ({
                            ...prev,
                            aktifFiturRppHarian: true,
                            rppHarianData: cloneRppData(preset.data)
                          }))
                        }
                        className={`px-2 py-1 rounded-lg border text-[10.5px] font-semibold transition-colors cursor-pointer text-left ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white hover:bg-indigo-600 hover:text-white border-indigo-200 text-indigo-950'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Kop Formal Mini RPP */}
          {renderKopSurat()}

          {/* Judul Dokumen Terpisah */}
          <div className="text-center mb-3 avoid-break">
            <h2
              className="font-bold uppercase tracking-tight"
              style={{ fontFamily: activeFontJudul, fontSize: activeSizeJudul }}
            >
              RENCANA PELAKSANAAN PEMBELAJARAN (RPP) HARIAN TERARAH
            </h2>
            <p className="text-[10.5pt] font-bold uppercase text-slate-900 mt-0.5">
              RHK {inputs.rhk === 'custom' ? 'KHUSUS' : inputs.rhk}: {activeRhkJudul}
            </p>
            <p className="text-[9.5pt] font-semibold uppercase text-slate-800 mt-0.5">
              PENGASUHAN DAN PENDIDIKAN ANAK ({inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG'})
            </p>
            <p className="text-[9pt] italic text-slate-700 mt-0.5">
              Dokumen Panduan Operasional Terpisah dari Lampiran Foto · Konteks: {getSelectedProblemSubtitle(inputs)}
            </p>
          </div>

          {/* Identitas RPP */}
          <div className="w-full print:overflow-visible mb-3 avoid-break">
            <table className="rpp-identity-table w-full border-collapse border border-black text-[9.5pt] sm:text-[10pt]">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[28%]" />
                <col className="w-[20%]" />
                <col className="w-[28%]" />
              </colgroup>
              <tbody>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Rujukan RHK / SKP</td>
                  <td className="border border-black px-2.5 py-1.5 align-top font-bold uppercase" colSpan={3}>
                    RHK {inputs.rhk === 'custom' ? 'KHUSUS' : inputs.rhk} — {activeRppData.judulRhk || activeRhkJudul}
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Penyusun / Wali Asuh</td>
                  <td className="border border-black px-2.5 py-1.5 align-top font-semibold">
                    <Editable
                      html={outputs.nama || inputs.nama}
                      onChange={(v) => handleContentEdit('nama', v)}
                      className="block"
                    />
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">NIP / NI PPPK</td>
                  <td className="border border-black px-2.5 py-1.5 align-top tabular-nums">
                    <Editable
                      html={outputs.nip || inputs.nip || '-'}
                      onChange={(v) => handleContentEdit('nip', v)}
                      className="block"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Topik Pembinaan</td>
                  <td className="border border-black px-2.5 py-1.5 align-top" colSpan={3}>
                    <Editable
                      html={activeRppData.topikPembinaan}
                      onChange={(v) => handleUpdateRppField('topikPembinaan', v)}
                      className="block font-semibold"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Fokus Adab & Kehidupan</td>
                  <td className="border border-black px-2.5 py-1.5 align-top" colSpan={3}>
                    <Editable
                      html={activeRppData.fokusAdabDanKehidupan}
                      onChange={(v) => handleUpdateRppField('fokusAdabDanKehidupan', v)}
                      className="block"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Alokasi Waktu</td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    <Editable
                      html={activeRppData.alokasiWaktu}
                      onChange={(v) => handleUpdateRppField('alokasiWaktu', v)}
                      className="block"
                    />
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Sasaran Peserta</td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    <Editable
                      html={activeRppData.sasaranPeserta}
                      onChange={(v) => handleUpdateRppField('sasaranPeserta', v)}
                      className="block"
                    />
                  </td>
                </tr>
                {(activeRppData.pendekatanPembinaan || activeRppData.metodeEvaluasi) && (
                  <tr>
                    <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Pendekatan</td>
                    <td className="border border-black px-2.5 py-1.5 align-top">
                      <Editable
                        html={activeRppData.pendekatanPembinaan || '-'}
                        onChange={(v) => handleUpdateRppField('pendekatanPembinaan', v)}
                        className="block"
                      />
                    </td>
                    <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Metode Evaluasi</td>
                    <td className="border border-black px-2.5 py-1.5 align-top">
                      <Editable
                        html={activeRppData.metodeEvaluasi || '-'}
                        onChange={(v) => handleUpdateRppField('metodeEvaluasi', v)}
                        className="block"
                      />
                    </td>
                  </tr>
                )}
                {activeRppData.sumberReferensi && (
                  <tr>
                    <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">Rujukan / Referensi</td>
                    <td className="border border-black px-2.5 py-1.5 align-top" colSpan={3}>
                      <Editable
                        html={activeRppData.sumberReferensi}
                        onChange={(v) => handleUpdateRppField('sumberReferensi', v)}
                        className="block italic"
                      />
                    </td>
                  </tr>
                )}
                {Array.isArray(activeRppData.variabelKustom) &&
                  activeRppData.variabelKustom
                    .filter((v) => v.label.trim() || v.nilai.trim())
                    .map((customVar) => (
                      <tr key={customVar.id}>
                        <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                          {customVar.label || 'Catatan Tambahan'}
                        </td>
                        <td className="border border-black px-2.5 py-1.5 align-top" colSpan={3}>
                          {customVar.nilai || '-'}
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {/* Jembatan Terstruktur: Tujuan Pengasuhan -> Tujuan Pembelajaran Terukur */}
          <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-2.5 mb-3 avoid-break">
            <div className="border border-black p-2.5 bg-slate-50/40">
              <div className="text-[9.5pt] font-bold uppercase border-b border-black pb-1 mb-1.5">
                A. Tujuan Pengasuhan Anak
              </div>
              <Editable
                html={activeRppData.tujuanPengasuhan}
                onChange={(v) => handleUpdateRppField('tujuanPengasuhan', v)}
                className="text-[9.5pt] leading-snug text-justify block"
              />
            </div>
            <div className="border border-black p-2.5 bg-slate-50/40">
              <div className="text-[9.5pt] font-bold uppercase border-b border-black pb-1 mb-1.5 flex items-center justify-between gap-1">
                <span>B. Tujuan Pembelajaran Terukur</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              </div>
              <Editable
                html={activeRppData.tujuanPembelajaranTerukur}
                onChange={(v) => handleUpdateRppField('tujuanPembelajaranTerukur', v)}
                className="text-[9.5pt] leading-snug text-justify block"
              />
            </div>
          </div>

          {/* C. Skema & Tahap-Tahap Pelaksanaan */}
          {activeRppData.tampilkanSkema !== false && (
            <div className="mb-3 avoid-break">
              <div className="flex items-center gap-1.5 text-[9.5pt] font-bold uppercase mb-1.5">
                <GitMerge className="w-3.5 h-3.5 shrink-0" />
                <span>C. Skema & Tahap-Tahap Pelaksanaan RPP Harian</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 print:grid-cols-5 gap-1.5">
                {activeRppData.skemaTahapan.map((stage, idx) => (
                  <div
                    key={idx}
                    className="border border-black p-2 bg-white flex flex-col justify-between relative"
                  >
                    <div>
                      <div className="text-[8.5pt] font-bold uppercase text-slate-700 border-b border-slate-300 pb-0.5 mb-1 flex items-center justify-between">
                        <span>{stage.nomor}</span>
                        {idx < activeRppData.skemaTahapan.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-slate-600 hidden md:inline print:inline" />
                        )}
                      </div>
                      <div className="text-[9pt] font-bold text-black leading-tight mb-0.5">
                        {stage.judul}
                      </div>
                      {stage.durasi && (
                        <div className="text-[7.5pt] font-semibold text-slate-600 mb-1 tabular-nums">
                          {stage.durasi}
                        </div>
                      )}
                      <div className="text-[8.5pt] text-slate-800 leading-snug">
                        {stage.ringkasan}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* D. Langkah-Langkah Kegiatan Belajar Terukur */}
          <div className="mb-3">
            <div className="text-[9.5pt] font-bold uppercase mb-1.5">
              D. Langkah-Langkah Kegiatan Terstruktur & Indikator Terukur
            </div>
            <div className="w-full print:overflow-visible">
              <table className="report-data-table w-full border-collapse border border-black text-[8.5pt] sm:text-[9.25pt]">
                <colgroup>
                  <col className={focusActive ? 'w-[6%]' : 'w-[5%]'} />
                  <col className={focusActive ? 'w-[20%]' : 'w-[19%]'} />
                  <col className={focusActive ? 'w-[26%]' : 'w-[25%]'} />
                  <col className={focusActive ? 'w-[24%]' : 'w-[23%]'} />
                  <col className={focusActive ? 'w-[24%]' : 'w-[22%]'} />
                  {!focusActive && <col className="w-[6%] no-print" />}
                </colgroup>
                <thead>
                  <tr className="bg-slate-100 text-center font-bold">
                    <th className="border border-black">No</th>
                    <th className="border border-black">Tahap & Waktu</th>
                    <th className="border border-black">Kegiatan Wali Asuh</th>
                    <th className="border border-black">Kegiatan Siswa</th>
                    <th className="border border-black">Indikator Terukur</th>
                    {!focusActive && <th className="border border-black no-print">Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {activeRppData.langkahKegiatan.map((step, sIdx) => (
                    <tr key={sIdx} className="align-top avoid-break">
                      <td
                        data-label="No"
                        className="report-cell-no border border-black text-center font-bold tabular-nums"
                      >
                        {sIdx + 1}
                      </td>
                      <td data-label="Tahap & Waktu" className="border border-black text-left">
                        <Editable
                          html={step.tahap}
                          onChange={(v) => handleUpdateRppLangkah(sIdx, 'tahap', v)}
                          className="font-bold block"
                        />
                        <Editable
                          html={step.namaLangkah}
                          onChange={(v) => handleUpdateRppLangkah(sIdx, 'namaLangkah', v)}
                          className="text-[8.5pt] block mt-0.5"
                        />
                        <div className="text-[8pt] text-slate-700 font-semibold mt-0.5 tabular-nums">
                          ({step.durasi})
                        </div>
                      </td>
                      <td data-label="Kegiatan Wali Asuh" className="border border-black text-left leading-relaxed">
                        <Editable
                          html={step.kegiatanWaliAsuh}
                          onChange={(v) => handleUpdateRppLangkah(sIdx, 'kegiatanWaliAsuh', v)}
                          className="block"
                        />
                      </td>
                      <td data-label="Kegiatan Siswa" className="border border-black text-left leading-relaxed">
                        <Editable
                          html={step.kegiatanSiswa}
                          onChange={(v) => handleUpdateRppLangkah(sIdx, 'kegiatanSiswa', v)}
                          className="block"
                        />
                      </td>
                      <td data-label="Indikator Terukur" className="border border-black text-left leading-relaxed font-medium">
                        <Editable
                          html={step.indikatorTerukur}
                          onChange={(v) => handleUpdateRppLangkah(sIdx, 'indikatorTerukur', v)}
                          className="block"
                        />
                      </td>
                      {!focusActive && (
                        <td
                          data-label="Hapus Langkah"
                          className="report-cell-aksi border border-black text-center no-print"
                        >
                          <button
                            type="button"
                            onClick={() => handleDeleteRppLangkah(sIdx)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer inline-flex items-center justify-center"
                            title="Hapus langkah"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* E. Brainstorming & F. Permainan Edukatif (Sopan Santun, Adab/Manner & Kecakapan Hidup) */}
          {(activeRppData.tampilkanBrainstorming !== false || activeRppData.tampilkanGame !== false) && (
            <div
              className={`grid grid-cols-1 ${
                activeRppData.tampilkanBrainstorming !== false && activeRppData.tampilkanGame !== false
                  ? 'md:grid-cols-2 print:grid-cols-2'
                  : ''
              } gap-2.5 mb-3 avoid-break`}
            >
              {activeRppData.tampilkanBrainstorming !== false && (
                <div className="border border-black p-2.5">
                  <div className="flex items-center gap-1.5 text-[9.5pt] font-bold uppercase border-b border-black pb-1 mb-1.5">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                    <span>E. Brainstorming Adab & Kehidupan</span>
                  </div>
                  <div className="text-[9pt] font-bold mb-1">
                    Tema: {activeRppData.brainstormingTopik}
                  </div>
                  <div className="text-[8.5pt] font-semibold mb-0.5">Pertanyaan Pemantik:</div>
                  <ul className="list-disc pl-4 text-[8.5pt] space-y-0.5 mb-2">
                    {activeRppData.brainstormingPemantik.map((q, idx) => (
                      <li key={idx}>{q}</li>
                    ))}
                  </ul>
                  <div className="text-[8.5pt] font-semibold mb-0.5">Nilai Sopan Santun & Adab:</div>
                  <ul className="list-disc pl-4 text-[8.5pt] space-y-0.5">
                    {activeRppData.brainstormingPoinNilai.map((v, idx) => (
                      <li key={idx}>{v}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeRppData.tampilkanGame !== false && (
                <div className="border border-black p-2.5">
                  <div className="flex items-center gap-1.5 text-[9.5pt] font-bold uppercase border-b border-black pb-1 mb-1.5">
                    <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                    <span>F. Game Edukatif Sopan Santun & Manner</span>
                  </div>
                  <div className="text-[9pt] font-bold mb-1">
                    {activeRppData.gameNama}
                  </div>
                  <div className="text-[8.5pt] mb-1">
                    <span className="font-semibold">Tujuan:</span> {activeRppData.gameTujuan}
                  </div>
                  <div className="text-[8.5pt] mb-1.5">
                    <span className="font-semibold">Alat & Media:</span> {activeRppData.gameAlat}
                  </div>
                  <div className="text-[8.5pt] font-semibold mb-0.5">Tahapan Bermain:</div>
                  <ol className="list-decimal pl-4 text-[8.5pt] space-y-0.5">
                    {activeRppData.gameAturanLangkah.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {/* G. Evaluasi Terukur & Catatan Pengesahan */}
          <div className="border border-black p-2.5 mb-4 avoid-break bg-slate-50/40">
            <div className="text-[9.5pt] font-bold uppercase mb-1">
              G. Evaluasi Terukur & Rencana Tindak Lanjut
            </div>
            <Editable
              html={activeRppData.evaluasiTerukur}
              onChange={(v) => handleUpdateRppField('evaluasiTerukur', v)}
              className="text-[9pt] leading-snug text-justify block mb-1.5"
            />
            <div className="text-[8.5pt] italic text-slate-800 border-t border-slate-300 pt-1">
              Catatan Persetujuan:{' '}
              <Editable
                html={activeRppData.catatanPersetujuan}
                onChange={(v) => handleUpdateRppField('catatanPersetujuan', v)}
                className="inline"
              />
            </div>
          </div>

          {/* Blok Persetujuan Dual-Sign-Off: Mengetahui Kepala Sekolah (Kiri) & Pengusul / Wali Asuh (Kanan) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-6 mt-2 pt-2 avoid-break text-[9.5pt]">
            {/* Kiri: Mengetahui Kepala Sekolah */}
            <div className="flex flex-col items-start">
              <div className="font-normal">Mengetahui,</div>
              <div className="font-bold">
                <Editable
                  html={inputs.kepsekJabatan || `Kepala ${inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}`}
                  onChange={(v) => setInputs((prev) => ({ ...prev, kepsekJabatan: v }))}
                  className="px-0.5"
                />
              </div>
              <div className="h-16 my-2 flex items-center text-[8.5pt] text-slate-400 italic">
                (Tanda Tangan & Stempel Pengesahan)
              </div>
              <div className="font-bold underline uppercase">
                <Editable
                  html={inputs.kepsekNama || '...............................................'}
                  onChange={(v) => {
                    const matchedKepsek = findSavedKepsekByName(v);
                    setInputs((prev) => ({
                      ...prev,
                      kepsekNama: v,
                      ...(matchedKepsek && isValidNip(matchedKepsek.nip)
                        ? { kepsekNip: matchedKepsek.nip }
                        : {}),
                    }));
                  }}
                  className="px-0.5"
                />
              </div>
              <div className="tabular-nums">
                NIP.{' '}
                <Editable
                  html={inputs.kepsekNip || '..............................'}
                  onChange={(v) => setInputs((prev) => ({ ...prev, kepsekNip: v }))}
                  className="inline px-0.5"
                />
              </div>
            </div>

            {/* Kanan: Pengusul / Wali Asuh */}
            <div className="flex flex-col items-start sm:items-end print:items-end">
              <div className="w-full sm:w-auto sm:min-w-[14rem]">
                <div>
                  {outputs.tempat || inputs.tempat}, {outputs.tanggal || inputs.tanggal}
                </div>
                <div className="font-bold">Pengusul / Wali Asuh,</div>
                <div className="min-h-16 my-2 flex items-center gap-2">
                  {inputs.qrCodeSrc && (
                    <img
                      src={inputs.qrCodeSrc}
                      alt="QR Pengusul"
                      className="w-12 h-12 object-contain border border-blue-200 p-0.5 rounded bg-white"
                    />
                  )}
                  {inputs.ttdSrc && (
                    <img
                      src={inputs.ttdSrc}
                      alt="TTD Pengusul"
                      className="max-h-14 max-w-[8rem] mix-blend-multiply object-contain"
                    />
                  )}
                  {!inputs.qrCodeSrc && !inputs.ttdSrc && (
                    <span className="text-[8.5pt] text-slate-400 italic">(TTD Pengusul)</span>
                  )}
                </div>
                <div className="font-bold underline uppercase">
                  <Editable
                    html={outputs.nama || inputs.nama}
                    onChange={(v) => handleContentEdit('nama', v)}
                    className="px-0.5"
                  />
                </div>
                <div className="tabular-nums">
                  NIP. {outputs.nip || inputs.nip || '-'}
                </div>
              </div>
            </div>
          </div>

          {inputs.tampilkanNomorHalaman && (
            <div className="mt-auto pt-5 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black border-t border-gray-100 print:border-none avoid-break shrink-0">
              {getPageNumberText(showResearchCover ? 4 : 2, showResearchCover ? 5 : 3)}
            </div>
          )}
        </div>
      )}

      {/* BAGIAN TERPISAH: MATERI AJAR & BAHAN PEMBINAAN SESUAI RPP */}
      {isRppActive && activeRppData.tampilkanMateri !== false && (
        <div
          className={`${paperClass} page-break-before flex flex-col relative`}
          style={{ ...paperStyle, fontFamily: activeFontIsi, fontSize: activeSizeIsi }}
        >
          {!focusActive && (
            <div className="mb-4 p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200 no-print flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-700" />
                <span className="text-xs font-bold text-emerald-950">
                  Lampiran Materi Ajar &amp; Bahan Pembinaan Sesuai RPP Harian
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleUpdateRppField('materiAjar', buildMateriFromRpp(activeRppData))}
                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Selaraskan dengan RPP</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsRppModalOpen(true)}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold rounded-lg cursor-pointer"
                >
                  Sunting Materi
                </button>
              </div>
            </div>
          )}

          {renderKopSurat()}

          <div className="text-center mb-3 avoid-break">
            <h2
              className="font-bold uppercase tracking-tight"
              style={{ fontFamily: activeFontJudul, fontSize: activeSizeJudul }}
            >
              MATERI AJAR &amp; BAHAN PEMBINAAN HARIAN
            </h2>
            <p className="text-[10.5pt] font-bold text-slate-900 mt-0.5">
              <Editable
                html={activeMateri.judulMateri}
                onChange={(v) => handleUpdateRppMateriField('judulMateri', v)}
                className="inline"
              />
            </p>
            <p className="text-[9.5pt] italic text-slate-700 mt-0.5">
              Pendamping RPP Harian · Sasaran: {activeRppData.sasaranPeserta} · RHK {inputs.rhk === 'custom' ? 'Khusus' : inputs.rhk}
            </p>
          </div>

          {/* Identitas Penyusun Materi (Wali Asuh sesuai Bagian Identitas Aplikasi) */}
          <div className="w-full print:overflow-visible mb-3 avoid-break">
            <table className="rpp-identity-table w-full border-collapse border border-black text-[9pt] sm:text-[9.5pt]">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[30%]" />
                <col className="w-[18%]" />
                <col className="w-[28%]" />
              </colgroup>
              <tbody>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Disusun Oleh (Wali Asuh)
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top font-semibold">
                    <Editable
                      html={outputs.nama || inputs.nama}
                      onChange={(v) => handleContentEdit('nama', v)}
                      className="block"
                    />
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    NIP / NI PPPK
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top tabular-nums">
                    <Editable
                      html={outputs.nip || inputs.nip || '-'}
                      onChange={(v) => handleContentEdit('nip', v)}
                      className="block"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Unit Kerja / Sekolah
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    {inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Tempat, Tanggal
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    {outputs.tempat || inputs.tempat}, {outputs.tanggal || inputs.tanggal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* I. Konsep Dasar */}
          <div className="border border-black p-2.5 mb-3 bg-slate-50/40 avoid-break">
            <div className="text-[9.5pt] font-bold uppercase border-b border-black pb-1 mb-1.5">
              I. Konsep Dasar &amp; Pengantar Pemahaman
            </div>
            <Editable
              html={activeMateri.ringkasanKonsep}
              onChange={(v) => handleUpdateRppMateriField('ringkasanKonsep', v)}
              className="text-[9.5pt] leading-relaxed text-justify block"
            />
          </div>

          {/* II. Pokok-Pokok Materi */}
          <div className="mb-3 avoid-break">
            <div className="text-[9.5pt] font-bold uppercase mb-1.5">
              II. Pokok-Pokok Materi &amp; Pedoman Sikap Harian
            </div>
            <div className="w-full print:overflow-visible">
              <table className="report-data-table w-full border-collapse border border-black text-[9pt] sm:text-[9.5pt]">
                <colgroup>
                  <col className="w-[7%]" />
                  <col className="w-[93%]" />
                </colgroup>
                <thead>
                  <tr className="bg-slate-100 font-bold text-center">
                    <th className="border border-black">No</th>
                    <th className="border border-black text-left">Uraian Materi &amp; Sikap yang Dibiasakan</th>
                  </tr>
                </thead>
                <tbody>
                  {activeMateri.poinIntiMateri.map((poin, idx) => (
                    <tr key={idx} className="align-top">
                      <td data-label="No" className="report-cell-no border border-black text-center font-bold tabular-nums">
                        {idx + 1}
                      </td>
                      <td data-label="Pokok Materi" className="border border-black text-left leading-relaxed">
                        <Editable
                          html={poin}
                          onChange={(v) => {
                            const nextPoints = activeMateri.poinIntiMateri.map((item, i) =>
                              i === idx ? v : item
                            );
                            handleUpdateRppMateriField('poinIntiMateri', nextPoints);
                          }}
                          className="block"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* III. Contoh Kasus Nyata & Praktik Tepat */}
          <div className="mb-3 avoid-break">
            <div className="text-[9.5pt] font-bold uppercase mb-1.5">
              III. Contoh Kasus Nyata &amp; Praktik Ucapan / Tindakan Tepat
            </div>
            <div className="w-full print:overflow-visible">
              <table className="report-data-table w-full border-collapse border border-black text-[8.75pt] sm:text-[9.25pt]">
                <colgroup>
                  <col className="w-[7%]" />
                  <col className="w-[43%]" />
                  <col className="w-[50%]" />
                </colgroup>
                <thead>
                  <tr className="bg-slate-100 font-bold text-center">
                    <th className="border border-black">No</th>
                    <th className="border border-black">Situasi Nyata di Asrama / Sekolah</th>
                    <th className="border border-black">Contoh Ucapan &amp; Sikap yang Diharapkan</th>
                  </tr>
                </thead>
                <tbody>
                  {activeMateri.contohNyataDialog.map((contoh, idx) => (
                    <tr key={idx} className="align-top">
                      <td data-label="No" className="report-cell-no border border-black text-center font-bold tabular-nums">
                        {idx + 1}
                      </td>
                      <td data-label="Situasi Nyata" className="border border-black text-left leading-relaxed">
                        <Editable
                          html={contoh.situasi}
                          onChange={(v) => handleUpdateRppMateriContoh(idx, 'situasi', v)}
                          className="block"
                        />
                      </td>
                      <td data-label="Praktik Tepat" className="border border-black text-left leading-relaxed font-medium">
                        <Editable
                          html={contoh.praktikTepat}
                          onChange={(v) => handleUpdateRppMateriContoh(idx, 'praktikTepat', v)}
                          className="block"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* IV. Lembar Aktivitas Siswa, Media & Pesan Kunci */}
          <div className="border border-black p-2.5 mb-3 avoid-break space-y-2">
            <div className="text-[9.5pt] font-bold uppercase border-b border-black pb-1">
              IV. Media, Aktivitas Praktik Siswa &amp; Pesan Kunci
            </div>
            <div className="text-[9pt]">
              <span className="font-bold">Media &amp; Alat Bahan:</span>{' '}
              <Editable
                html={activeMateri.mediaAlatBahan}
                onChange={(v) => handleUpdateRppMateriField('mediaAlatBahan', v)}
                className="inline"
              />
            </div>
            <div className="text-[9pt]">
              <span className="font-bold">Aktivitas ({activeMateri.aktivitasJudul}):</span>{' '}
              <Editable
                html={activeMateri.aktivitasTugas}
                onChange={(v) => handleUpdateRppMateriField('aktivitasTugas', v)}
                className="inline"
              />
            </div>
            <div className="text-[9pt]">
              <span className="font-bold">Target Bukti Capaian:</span>{' '}
              <Editable
                html={activeMateri.aktivitasTarget}
                onChange={(v) => handleUpdateRppMateriField('aktivitasTarget', v)}
                className="inline"
              />
            </div>
            <div className="border-t border-slate-300 pt-1.5 text-[9pt] italic text-slate-900">
              <span className="font-bold not-italic">Pesan Kunci Wali Asuh:</span>{' '}
              <Editable
                html={activeMateri.pesanKunciWaliAsuh}
                onChange={(v) => handleUpdateRppMateriField('pesanKunciWaliAsuh', v)}
                className="inline"
              />
            </div>
          </div>

          {/* Tanda Tangan Penyusun Materi (Wali Asuh sesuai Bagian Identitas) */}
          <div className="flex justify-end mt-2 pt-2 avoid-break text-[9.5pt]">
            <div className="w-full sm:w-auto sm:min-w-[15rem]">
              <div>
                {outputs.tempat || inputs.tempat}, {outputs.tanggal || inputs.tanggal}
              </div>
              <div className="font-bold">Penyusun Materi / Wali Asuh,</div>
              <div className="min-h-16 my-2 flex items-center gap-2">
                {inputs.qrCodeSrc && (
                  <img
                    src={inputs.qrCodeSrc}
                    alt="QR Wali Asuh"
                    className="w-12 h-12 object-contain border border-blue-200 p-0.5 rounded bg-white"
                  />
                )}
                {inputs.ttdSrc && (
                  <img
                    src={inputs.ttdSrc}
                    alt="TTD Wali Asuh"
                    className="max-h-14 max-w-[8rem] mix-blend-multiply object-contain"
                  />
                )}
                {!inputs.qrCodeSrc && !inputs.ttdSrc && (
                  <span className="text-[8.5pt] text-slate-400 italic">(TTD Wali Asuh)</span>
                )}
              </div>
              <div className="font-bold underline uppercase">
                <Editable
                  html={outputs.nama || inputs.nama}
                  onChange={(v) => handleContentEdit('nama', v)}
                  className="px-0.5"
                />
              </div>
              <div className="tabular-nums">
                NIP. {outputs.nip || inputs.nip || '-'}
              </div>
            </div>
          </div>

          {inputs.tampilkanNomorHalaman && (
            <div className="mt-auto pt-5 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black border-t border-gray-100 print:border-none avoid-break shrink-0">
              {getPageNumberText(showResearchCover ? 5 : 3, showResearchCover ? 6 : 4)}
            </div>
          )}
        </div>
      )}

      {/* BAGIAN TAMBAHAN: PANDUAN ICE BREAKING & PENYEGAR SUASANA KEGIATAN */}
      {isIceBreakingActive && (
        <div
          className={`${paperClass} page-break-before flex flex-col relative`}
          style={{ ...paperStyle, fontFamily: activeFontIsi, fontSize: activeSizeIsi }}
        >
          {!focusActive && (
            <div className="mb-4 p-3 rounded-xl bg-amber-50/90 border border-amber-200 no-print flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Smile className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-bold text-amber-950">
                    Fitur Tambahan — Ice Breaking &amp; Penyegar Suasana ({ICE_BREAKING_PRESETS.length} Pilihan)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const picked = getRandomIceBreakingPreset('all', activeIceBreaking.presetId);
                      setInputs((prev) => ({
                        ...prev,
                        aktifFiturIceBreaking: true,
                        iceBreakingData: cloneIceBreakingData(picked.data)
                      }));
                    }}
                    className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Acak Ice Breaking</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAddIceBreakingStep}
                    className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Langkah</span>
                  </button>
                </div>
              </div>

              <select
                value={activeIceBreaking.presetId || ''}
                onChange={(e) => {
                  const found = ICE_BREAKING_PRESETS.find((p) => p.id === e.target.value);
                  if (!found) return;
                  setInputs((prev) => ({
                    ...prev,
                    aktifFiturIceBreaking: true,
                    iceBreakingData: cloneIceBreakingData(found.data)
                  }));
                }}
                className="w-full px-2.5 py-1.5 text-[11px] border border-amber-200 rounded-lg bg-white text-slate-900 font-medium cursor-pointer"
              >
                <option value="">— Pilih dari {ICE_BREAKING_PRESETS.length} Ice Breaking Siap Pakai —</option>
                {ICE_BREAKING_KATEGORI_LIST.map((kat) => (
                  <optgroup key={kat} label={kat}>
                    {ICE_BREAKING_PRESETS.filter((p) => p.kategori === kat).map((item) => (
                      <option key={item.id} value={item.id}>
                        [{kat}] {item.data.judul} ({item.data.durasi})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          )}

          {renderKopSurat()}

          <div className="text-center mb-3 avoid-break">
            <h2
              className="font-bold uppercase tracking-tight"
              style={{ fontFamily: activeFontJudul, fontSize: activeSizeJudul }}
            >
              PANDUAN ICE BREAKING &amp; PENYEGAR SUASANA
            </h2>
            <p className="text-[10.5pt] font-bold text-slate-900 mt-0.5">
              <Editable
                html={activeIceBreaking.judul}
                onChange={(v) => handleUpdateIceBreakingField('judul', v)}
                className="inline"
              />
            </p>
            <p className="text-[9.5pt] italic text-slate-700 mt-0.5">
              Kategori: {activeIceBreaking.kategori} · {inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}
            </p>
          </div>

          {/* Identitas Ice Breaking & Pemandu Wali Asuh */}
          <div className="w-full print:overflow-visible mb-3 avoid-break">
            <table className="rpp-identity-table w-full border-collapse border border-black text-[9pt] sm:text-[9.5pt]">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[30%]" />
                <col className="w-[18%]" />
                <col className="w-[28%]" />
              </colgroup>
              <tbody>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Pemandu / Wali Asuh
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top font-semibold">
                    <Editable
                      html={outputs.nama || inputs.nama}
                      onChange={(v) => handleContentEdit('nama', v)}
                      className="block"
                    />
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Durasi Sesi
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    <Editable
                      html={activeIceBreaking.durasi}
                      onChange={(v) => handleUpdateIceBreakingField('durasi', v)}
                      className="block"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Sasaran Peserta
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    <Editable
                      html={activeIceBreaking.jumlahPeserta}
                      onChange={(v) => handleUpdateIceBreakingField('jumlahPeserta', v)}
                      className="block"
                    />
                  </td>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Alat &amp; Bahan
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top">
                    <Editable
                      html={activeIceBreaking.alatBahan}
                      onChange={(v) => handleUpdateIceBreakingField('alatBahan', v)}
                      className="block"
                    />
                  </td>
                </tr>
                <tr>
                  <td className="border border-black px-2.5 py-1.5 font-bold bg-slate-50 align-top">
                    Tujuan &amp; Manfaat
                  </td>
                  <td className="border border-black px-2.5 py-1.5 align-top" colSpan={3}>
                    <Editable
                      html={activeIceBreaking.tujuan}
                      onChange={(v) => handleUpdateIceBreakingField('tujuan', v)}
                      className="block"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tabel Langkah Pelaksanaan Ice Breaking */}
          <div className="mb-3 avoid-break">
            <div className="text-[9.5pt] font-bold uppercase mb-1.5">
              Alur &amp; Langkah Pelaksanaan Ice Breaking
            </div>
            <div className="w-full print:overflow-visible">
              <table className="report-data-table w-full border-collapse border border-black text-[9pt] sm:text-[9.5pt]">
                <colgroup>
                  <col className={focusActive ? 'w-[7%]' : 'w-[6%]'} />
                  <col className={focusActive ? 'w-[93%]' : 'w-[88%]'} />
                  {!focusActive && <col className="w-[6%] no-print" />}
                </colgroup>
                <thead>
                  <tr className="bg-slate-100 font-bold text-center">
                    <th className="border border-black">No</th>
                    <th className="border border-black text-left">Tahapan Kegiatan Penyegar Suasana</th>
                    {!focusActive && <th className="border border-black no-print">Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {activeIceBreaking.langkahPelaksanaan.map((stepText, idx) => (
                    <tr key={idx} className="align-top">
                      <td data-label="No" className="report-cell-no border border-black text-center font-bold tabular-nums">
                        {idx + 1}
                      </td>
                      <td data-label="Langkah" className="border border-black text-left leading-relaxed">
                        <Editable
                          html={stepText}
                          onChange={(v) => handleUpdateIceBreakingStep(idx, v)}
                          className="block"
                        />
                      </td>
                      {!focusActive && (
                        <td data-label="Hapus" className="report-cell-aksi border border-black text-center no-print">
                          <button
                            type="button"
                            onClick={() => handleDeleteIceBreakingStep(idx)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer inline-flex items-center justify-center"
                            title="Hapus langkah"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Variasi Seru */}
          <div className="border border-black p-2.5 mb-3 bg-slate-50/40 avoid-break">
            <div className="text-[9.5pt] font-bold uppercase mb-1">
              Variasi Pengembangan &amp; Tips Pemandu
            </div>
            <Editable
              html={activeIceBreaking.variasiSeru}
              onChange={(v) => handleUpdateIceBreakingField('variasiSeru', v)}
              className="text-[9pt] leading-relaxed block"
            />
          </div>

          {/* Tanda Tangan Pemandu Wali Asuh sesuai Bagian Identitas */}
          <div className="flex justify-end mt-2 pt-2 avoid-break text-[9.5pt]">
            <div className="w-full sm:w-auto sm:min-w-[15rem]">
              <div>
                {outputs.tempat || inputs.tempat}, {outputs.tanggal || inputs.tanggal}
              </div>
              <div className="font-bold">Pemandu Kegiatan / Wali Asuh,</div>
              <div className="min-h-16 my-2 flex items-center gap-2">
                {inputs.qrCodeSrc && (
                  <img
                    src={inputs.qrCodeSrc}
                    alt="QR Wali Asuh"
                    className="w-12 h-12 object-contain border border-blue-200 p-0.5 rounded bg-white"
                  />
                )}
                {inputs.ttdSrc && (
                  <img
                    src={inputs.ttdSrc}
                    alt="TTD Wali Asuh"
                    className="max-h-14 max-w-[8rem] mix-blend-multiply object-contain"
                  />
                )}
                {!inputs.qrCodeSrc && !inputs.ttdSrc && (
                  <span className="text-[8.5pt] text-slate-400 italic">(TTD Wali Asuh)</span>
                )}
              </div>
              <div className="font-bold underline uppercase">
                <Editable
                  html={outputs.nama || inputs.nama}
                  onChange={(v) => handleContentEdit('nama', v)}
                  className="px-0.5"
                />
              </div>
              <div className="tabular-nums">
                NIP. {outputs.nip || inputs.nip || '-'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HALAMAN TERAKHIR: LAMPIRAN DOKUMENTASI KEGIATAN */}
      <div
        className={`${paperClass} page-break-before flex flex-col items-center relative`}
        style={paperStyle}
      >
        <div
          className="text-center font-bold mb-4 uppercase w-full avoid-break"
          style={{
            fontFamily: activeFontJudul,
            fontSize: activeSizeJudul,
          }}
        >
          LAMPIRAN DOKUMENTASI KEGIATAN
        </div>

        <input
          type="file"
          ref={foto1InputRef}
          accept="image/*"
          className="hidden"
          onChange={(e) => handlePreviewPhotoUpload('foto1Src', e)}
        />
        <input
          type="file"
          ref={foto2InputRef}
          accept="image/*"
          className="hidden"
          onChange={(e) => handlePreviewPhotoUpload('foto2Src', e)}
        />
        <input
          type="file"
          ref={extraDocInputRef}
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleAddPreviewDocPhotos}
        />

        {/* Menu Atur Skala Foto Dokumentasi & Opsi Tambah Foto (Khusus Layar / Tidak Tercetak) */}
        {!focusActive && (
          <div className="no-print w-full mb-5 p-2.5 bg-blue-50/75 border border-blue-200 rounded-xl flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-bold text-slate-800">Skala Foto Dokumentasi:</span>
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-blue-200">
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = Math.max(40, docPhotoScale - 10);
                    setInputs((prev) => ({
                      ...prev,
                      skalaFotoDokumentasi: nextVal,
                      foto1Scale: nextVal,
                      foto2Scale: nextVal,
                      fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((p) => ({
                        ...p,
                        scale: nextVal
                      }))
                    }));
                  }}
                  className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                >
                  -
                </button>
                <input
                  type="range"
                  min={40}
                  max={160}
                  step={5}
                  value={docPhotoScale}
                  onChange={(e) => {
                    const nextVal = parseInt(e.target.value, 10) || 100;
                    setInputs((prev) => ({
                      ...prev,
                      skalaFotoDokumentasi: nextVal,
                      foto1Scale: nextVal,
                      foto2Scale: nextVal,
                      fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((p) => ({
                        ...p,
                        scale: nextVal
                      }))
                    }));
                  }}
                  className="w-20 sm:w-24 accent-blue-600 cursor-pointer"
                />
                <span className="font-mono font-bold text-blue-700 tabular-nums min-w-[2.5rem] text-center">
                  {docPhotoScale}%
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = Math.min(160, docPhotoScale + 10);
                    setInputs((prev) => ({
                      ...prev,
                      skalaFotoDokumentasi: nextVal,
                      foto1Scale: nextVal,
                      foto2Scale: nextVal,
                      fotoDokumentasiTambahan: (prev.fotoDokumentasiTambahan || []).map((p) => ({
                        ...p,
                        scale: nextVal
                      }))
                    }));
                  }}
                  className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                >
                  +
                </button>
              </div>
              <div className="flex items-center gap-1">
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
                    className={`px-2 py-1 rounded-md text-[10px] font-semibold border cursor-pointer ${
                      docPhotoScale === val
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {val}%
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => extraDocInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>+ Tambah Foto Dokumentasi</span>
            </button>
          </div>
        )}

        <div className="space-y-6 flex flex-col items-center justify-center w-full flex-grow">
          {inputs.foto1Src && (() => {
            const scale1 = (inputs.foto1Scale || docPhotoScale) / 100;
            const maxH1 = Math.round(300 * scale1);
            const widthPct1 = Math.min(100, Math.round(84 * scale1));
            return (
              <div className="w-full max-w-2xl flex flex-col items-center justify-center avoid-break relative group">
                <div
                  style={{ width: `${widthPct1}%`, height: `${maxH1}px` }}
                  className="relative flex items-center justify-center border border-gray-500 p-1.5 shadow-2xs bg-white overflow-hidden"
                >
                  <img
                    src={inputs.foto1Src}
                    alt="Dokumentasi 1"
                    referrerPolicy="no-referrer"
                    onClick={() => foto1InputRef.current?.click()}
                    title="Klik untuk mengganti Foto 1"
                    className="w-full h-full object-contain cursor-pointer"
                  />
                </div>
                {!focusActive && (
                  <div className="no-print mt-1.5 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-sans">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                      Skala: {inputs.foto1Scale || docPhotoScale}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          foto1Scale: Math.max(40, (prev.foto1Scale || docPhotoScale) - 10)
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          foto1Scale: Math.min(160, (prev.foto1Scale || docPhotoScale) + 10)
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => foto1InputRef.current?.click()}
                      className="px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" /> Ganti Foto 1
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto1Src: '' }))}
                      className="px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-700 font-semibold cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                )}
                <p className="text-sm mt-2 italic text-gray-900 font-bold cursor-text text-center m-0">
                  <Editable
                    html={inputs.foto1Caption || 'Foto 1. Pelaksanaan Kegiatan'}
                    onChange={(v) => setInputs((prev) => ({ ...prev, foto1Caption: v }))}
                  />
                </p>
                {(inputs.foto1Meta || !focusActive) && (
                  <p className={`text-[10.5px] mt-0.5 text-gray-600 text-center m-0 ${!inputs.foto1Meta ? 'no-print opacity-75' : ''}`}>
                    <Editable
                      html={inputs.foto1Meta || `${inputs.tanggal || 'Hari Pelaksanaan'} · ${inputs.kopUnitKerja || 'Asrama Sekolah Rakyat'}`}
                      onChange={(v) => setInputs((prev) => ({ ...prev, foto1Meta: v }))}
                    />
                  </p>
                )}
              </div>
            );
          })()}

          {inputs.foto2Src && (() => {
            const scale2 = (inputs.foto2Scale || docPhotoScale) / 100;
            const maxH2 = Math.round(300 * scale2);
            const widthPct2 = Math.min(100, Math.round(84 * scale2));
            return (
              <div className="w-full max-w-2xl flex flex-col items-center justify-center avoid-break relative group">
                <div
                  style={{ width: `${widthPct2}%`, height: `${maxH2}px` }}
                  className="relative flex items-center justify-center border border-gray-500 p-1.5 shadow-2xs bg-white overflow-hidden"
                >
                  <img
                    src={inputs.foto2Src}
                    alt="Dokumentasi 2"
                    referrerPolicy="no-referrer"
                    onClick={() => foto2InputRef.current?.click()}
                    title="Klik untuk mengganti Foto 2"
                    className="w-full h-full object-contain cursor-pointer"
                  />
                </div>
                {!focusActive && (
                  <div className="no-print mt-1.5 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-sans">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                      Skala: {inputs.foto2Scale || docPhotoScale}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          foto2Scale: Math.max(40, (prev.foto2Scale || docPhotoScale) - 10)
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setInputs((prev) => ({
                          ...prev,
                          foto2Scale: Math.min(160, (prev.foto2Scale || docPhotoScale) + 10)
                        }))
                      }
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => foto2InputRef.current?.click()}
                      className="px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" /> Ganti Foto 2
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputs((prev) => ({ ...prev, foto2Src: '' }))}
                      className="px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-700 font-semibold cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                )}
                <p className="text-sm mt-2 italic text-gray-900 font-bold cursor-text text-center m-0">
                  <Editable
                    html={inputs.foto2Caption || 'Foto 2. Kondisi Lapangan'}
                    onChange={(v) => setInputs((prev) => ({ ...prev, foto2Caption: v }))}
                  />
                </p>
                {(inputs.foto2Meta || !focusActive) && (
                  <p className={`text-[10.5px] mt-0.5 text-gray-600 text-center m-0 ${!inputs.foto2Meta ? 'no-print opacity-75' : ''}`}>
                    <Editable
                      html={inputs.foto2Meta || `${inputs.tanggal || 'Hari Pelaksanaan'} · ${inputs.kopUnitKerja || 'Asrama Sekolah Rakyat'}`}
                      onChange={(v) => setInputs((prev) => ({ ...prev, foto2Meta: v }))}
                    />
                  </p>
                )}
              </div>
            );
          })()}

          {/* Foto Dokumentasi Tambahan (Foto 3, 4, dst.) */}
          {extraDocPhotos.map((item, idx) => {
            if (!item.src) return null;
            const photoNum = idx + 3;
            const itemScalePct = item.scale || docPhotoScale;
            const scaleFactor = itemScalePct / 100;
            const maxH = Math.round(300 * scaleFactor);
            const widthPct = Math.min(100, Math.round(84 * scaleFactor));
            return (
              <div
                key={item.id}
                className="w-full max-w-2xl flex flex-col items-center justify-center avoid-break relative group"
              >
                <div
                  style={{ width: `${widthPct}%`, height: `${maxH}px` }}
                  className="relative flex items-center justify-center border border-gray-500 p-1.5 shadow-2xs bg-white overflow-hidden"
                >
                  <img
                    src={item.src}
                    alt={`Dokumentasi ${photoNum}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                {!focusActive && (
                  <div className="no-print mt-1.5 flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-sans">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                      Skala: {itemScalePct}%
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateExtraDocPhoto(item.id, {
                          scale: Math.max(40, itemScalePct - 10)
                        })
                      }
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateExtraDocPhoto(item.id, {
                          scale: Math.min(160, itemScalePct + 10)
                        })
                      }
                      className="px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-800 cursor-pointer"
                    >
                      +
                    </button>
                    <label className="px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold flex items-center gap-1 cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Ganti Foto {photoNum}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleReplaceExtraDocPhoto(item.id, e)}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => handleRemoveExtraDocPhoto(item.id)}
                      className="px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 text-red-700 font-semibold cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                )}
                <p className="text-sm mt-2 italic text-gray-900 font-bold cursor-text text-center m-0">
                  <Editable
                    html={item.caption || `Foto ${photoNum}. Dokumentasi Kegiatan`}
                    onChange={(v) => handleUpdateExtraDocPhoto(item.id, { caption: v })}
                  />
                </p>
                {(item.waktuLokasi || !focusActive) && (
                  <p className={`text-[10.5px] mt-0.5 text-gray-600 text-center m-0 ${!item.waktuLokasi ? 'no-print opacity-75' : ''}`}>
                    <Editable
                      html={item.waktuLokasi || `${inputs.tanggal || 'Hari Pelaksanaan'} · ${inputs.kopUnitKerja || 'Asrama Sekolah Rakyat'}`}
                      onChange={(v) => handleUpdateExtraDocPhoto(item.id, { waktuLokasi: v })}
                    />
                  </p>
                )}
              </div>
            );
          })}

          {hasPhotos && !focusActive && (
            <div className="no-print pt-2">
              <button
                type="button"
                onClick={() => extraDocInputRef.current?.click()}
                className="px-4 py-2 rounded-xl border border-dashed border-blue-400 bg-blue-50/60 hover:bg-blue-100/70 text-blue-800 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Foto Dokumentasi Lainnya</span>
              </button>
            </div>
          )}

          {!hasPhotos && !focusActive && (
            <div className="w-full max-w-2xl p-8 border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 bg-slate-50 avoid-break rounded-xl no-print">
              <div className="w-10 h-10 rounded-lg bg-slate-200/70 text-slate-700 flex items-center justify-center mb-2.5">
                <Camera className="w-5 h-5" />
              </div>
              <p className="font-semibold text-sm text-slate-800 mb-1">Upload Foto Dokumentasi Kegiatan</p>
              <p className="text-xs text-slate-500 mb-4 text-center max-w-md">
                Foto akan otomatis dikompresi, dapat diatur skalanya, dan ditampilkan pada halaman Lampiran Dokumentasi.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => foto1InputRef.current?.click()}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Unggah Foto 1
                </button>
                <button
                  type="button"
                  onClick={() => foto2InputRef.current?.click()}
                  className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Unggah Foto 2
                </button>
                <button
                  type="button"
                  onClick={() => extraDocInputRef.current?.click()}
                  className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" /> + Tambah Banyak Foto
                </button>
              </div>
            </div>
          )}
        </div>

        {inputs.tampilkanNomorHalaman && (
          <div className="mt-auto pt-6 w-full flex items-center justify-center text-[9pt] text-gray-500 print:text-black border-t border-gray-100 print:border-none avoid-break shrink-0">
            <Editable
              html={getPageNumberText(showResearchCover ? 4 : 2, showResearchCover ? 4 : 2)}
              onChange={(v) => setInputs((prev) => ({ ...prev, formatNomorHalaman: v }))}
              className="font-medium"
            />
          </div>
        )}
      </div>

      <RppHarianEditorModal
        isOpen={isRppModalOpen}
        onClose={() => setIsRppModalOpen(false)}
        inputs={inputs}
        setInputs={setInputs}
      />
    </div>
  );
};
