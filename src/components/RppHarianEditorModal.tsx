import React, { useState, useMemo } from 'react';
import {
  X,
  BookOpen,
  Lightbulb,
  Gamepad2,
  Plus,
  Trash2,
  CheckCircle2,
  GitMerge,
  UserCheck,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  Library,
  FileText,
  RefreshCw,
} from 'lucide-react';
import {
  ReportInputs,
  RppHarianData,
  RppSkemaStage,
  RppStepItem,
  RppCustomVariable,
  RppMateriAjar,
  RppMateriContoh,
} from '../types';
import {
  RPP_HARIAN_PRESETS,
  RPP_PENDEKATAN_OPTIONS,
  RPP_WAKTU_OPTIONS,
  RPP_SASARAN_OPTIONS,
  RPP_DURASI_OPTIONS,
  RPP_METODE_EVALUASI_OPTIONS,
  RPP_GAYA_BAHASA_OPTIONS,
  cloneRppData,
  buildDefaultRppHarian,
  syncRppWithInputs,
  getRandomRppPreset,
  applyRppVariablePresetForRhk,
  scaleRppDuration,
  buildMateriFromRpp,
} from '../data/rppHarianPresets';
import { getOfficialRhkTitle } from '../data/thousandCasesMatrix';
import {
  WaliAsuhProfile,
  KepsekProfile,
  getSavedWaliProfiles,
  getSavedKepsekProfiles,
  upsertWaliProfile,
  saveWaliAutoConfig,
  findSavedProfileByName,
  findSavedKepsekByName,
  isValidWaliName,
  isValidNip,
} from '../utils/waliAsuhProfiles';
import { getSelectedProblemSubtitle } from '../utils/laporanKegiatanTambahan';

interface RppHarianEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputs: ReportInputs;
  setInputs: React.Dispatch<React.SetStateAction<ReportInputs>>;
  showToast?: (message: string, type?: 'success' | 'error' | 'info') => void;
}

type RppModalTab =
  | 'pustaka'
  | 'variabel'
  | 'materi'
  | 'skema_langkah'
  | 'brainstorming_game'
  | 'persetujuan';

export const RppHarianEditorModal: React.FC<RppHarianEditorModalProps> = ({
  isOpen,
  onClose,
  inputs,
  setInputs,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState<RppModalTab>('pustaka');
  const [rhkFilter, setRhkFilter] = useState<string>(() =>
    inputs.rhk && ['1', '2', '3', '4', '5', '6'].includes(inputs.rhk) ? inputs.rhk : 'all'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [pendekatanFilter, setPendekatanFilter] = useState<string>('all');
  const [savedWaliProfiles, setSavedWaliProfiles] = useState<WaliAsuhProfile[]>(() =>
    getSavedWaliProfiles()
  );
  const [savedKepsekProfiles, setSavedKepsekProfiles] = useState<KepsekProfile[]>(() =>
    getSavedKepsekProfiles()
  );

  React.useEffect(() => {
    if (isOpen) {
      setRhkFilter(
        inputs.rhk && ['1', '2', '3', '4', '5', '6'].includes(inputs.rhk) ? inputs.rhk : 'all'
      );
      setSavedWaliProfiles(getSavedWaliProfiles());
      setSavedKepsekProfiles(getSavedKepsekProfiles());
    }
  }, [isOpen, inputs.rhk]);

  const activeRhkJudul = useMemo(
    () => getOfficialRhkTitle(inputs.rhk || '1', inputs.customTitle || inputs.judul),
    [inputs.rhk, inputs.customTitle, inputs.judul]
  );

  const rpp: RppHarianData = useMemo(
    () =>
      syncRppWithInputs(
        inputs.rppHarianData,
        inputs.rhk || '1',
        inputs.customTitle || inputs.judul,
        getSelectedProblemSubtitle(inputs)
      ),
    [inputs]
  );

  const activeMateri: RppMateriAjar = useMemo(
    () => rpp.materiAjar || buildMateriFromRpp(rpp),
    [rpp]
  );

  const filteredPresets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RPP_HARIAN_PRESETS.filter((preset) => {
      if (rhkFilter !== 'all' && preset.targetRhk !== rhkFilter) return false;
      if (pendekatanFilter !== 'all' && preset.pendekatanPembinaan !== pendekatanFilter) {
        return false;
      }
      if (!q) return true;
      return (
        preset.label.toLowerCase().includes(q) ||
        preset.ringkasan.toLowerCase().includes(q) ||
        preset.sumberReferensi.toLowerCase().includes(q) ||
        preset.data.gameNama.toLowerCase().includes(q) ||
        preset.data.fokusAdabDanKehidupan.toLowerCase().includes(q)
      );
    });
  }, [rhkFilter, searchQuery, pendekatanFilter]);

  const rhkCounts = useMemo(() => {
    const counts: Record<string, number> = { all: RPP_HARIAN_PRESETS.length };
    ['1', '2', '3', '4', '5', '6'].forEach((k) => {
      counts[k] = RPP_HARIAN_PRESETS.filter((p) => p.targetRhk === k).length;
    });
    return counts;
  }, []);

  if (!isOpen) return null;

  const updateRpp = (updater: (cur: RppHarianData) => RppHarianData) => {
    setInputs((prev) => {
      const current = syncRppWithInputs(
        prev.rppHarianData,
        prev.rhk || '1',
        prev.customTitle || prev.judul,
        getSelectedProblemSubtitle(prev)
      );
      return {
        ...prev,
        aktifFiturRppHarian: true,
        rppHarianData: updater(current),
      };
    });
  };

  const handleApplyPreset = (presetId: string) => {
    const found = RPP_HARIAN_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setInputs((prev) => {
      const cloned = cloneRppData(found.data);
      const isCustom = prev.rhk === 'custom';
      return {
        ...prev,
        aktifFiturRppHarian: true,
        rppHarianData: {
          ...cloned,
          targetRhk: isCustom ? 'custom' : found.targetRhk,
          judulRhk: isCustom
            ? getOfficialRhkTitle('custom', prev.customTitle || prev.judul)
            : getOfficialRhkTitle(found.targetRhk),
        },
      };
    });
    showToast?.(`RPP RHK ${found.targetRhk}: "${found.label}" berhasil diterapkan.`, 'success');
  };

  const handleRandomPick = () => {
    const targetRhk = rhkFilter !== 'all' ? rhkFilter : inputs.rhk || 'all';
    const picked = getRandomRppPreset(targetRhk, rpp.presetId);
    setInputs((prev) => {
      const cloned = cloneRppData(picked.data);
      const isCustom = prev.rhk === 'custom';
      return {
        ...prev,
        aktifFiturRppHarian: true,
        rppHarianData: {
          ...cloned,
          targetRhk: isCustom ? 'custom' : picked.targetRhk,
          judulRhk: isCustom
            ? getOfficialRhkTitle('custom', prev.customTitle || prev.judul)
            : getOfficialRhkTitle(picked.targetRhk),
        },
      };
    });
    showToast?.(`Variasi RPP dipilih: "${picked.label}" (RHK ${picked.targetRhk}).`, 'success');
  };

  const handleApplyRhkVariables = () => {
    const target = inputs.rhk && inputs.rhk !== 'custom' ? inputs.rhk : '1';
    updateRpp((cur) => applyRppVariablePresetForRhk(cur, target));
    showToast?.(`Variabel RPP disesuaikan untuk RHK ${target}.`, 'info');
  };

  const handleResetToCurrentRhk = () => {
    const fresh = buildDefaultRppHarian(
      inputs.rhk || '1',
      getSelectedProblemSubtitle(inputs),
      inputs.customTitle || inputs.judul
    );
    setInputs((prev) => ({
      ...prev,
      aktifFiturRppHarian: true,
      rppHarianData: fresh,
    }));
    showToast?.('RPP Harian disinkronkan ulang sesuai Judul RHK aktif.', 'info');
  };

  const updateSkemaStage = (idx: number, field: keyof RppSkemaStage, val: string) => {
    updateRpp((cur) => ({
      ...cur,
      skemaTahapan: cur.skemaTahapan.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }));
  };

  const addSkemaStage = () => {
    updateRpp((cur) => ({
      ...cur,
      skemaTahapan: [
        ...cur.skemaTahapan,
        {
          nomor: `Tahap ${cur.skemaTahapan.length + 1}`,
          judul: 'Tahap Lanjutan',
          ringkasan: 'Uraian singkat tahapan kegiatan',
          durasi: '10 Menit',
        },
      ],
    }));
  };

  const removeSkemaStage = (idx: number) => {
    updateRpp((cur) => ({
      ...cur,
      skemaTahapan: cur.skemaTahapan.filter((_, i) => i !== idx),
    }));
  };

  const updateLangkahItem = (idx: number, field: keyof RppStepItem, val: string) => {
    updateRpp((cur) => ({
      ...cur,
      langkahKegiatan: cur.langkahKegiatan.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }));
  };

  const addLangkahItem = () => {
    updateRpp((cur) => ({
      ...cur,
      langkahKegiatan: [
        ...cur.langkahKegiatan,
        {
          id: `rpp-step-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          tahap: `Tahap ${cur.langkahKegiatan.length + 1}`,
          namaLangkah: 'Langkah Pembinaan Terarah',
          durasi: '10 Menit',
          kegiatanWaliAsuh: 'Memfasilitasi dan memberi teladan langsung kepada anak.',
          kegiatanSiswa: 'Mengikuti arahan dengan tertib dan mempraktikkan sikap santun.',
          indikatorTerukur: 'Minimal 85% siswa menjalankan praktik dengan tepat.',
        },
      ],
    }));
  };

  const removeLangkahItem = (idx: number) => {
    updateRpp((cur) => ({
      ...cur,
      langkahKegiatan: cur.langkahKegiatan.filter((_, i) => i !== idx),
    }));
  };

  const addCustomVariable = () => {
    updateRpp((cur) => ({
      ...cur,
      variabelKustom: [
        ...(cur.variabelKustom || []),
        {
          id: `var-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          label: 'Lokasi / Media Khusus',
          nilai: 'Aula Utama Asrama / Papan Tulis & Kartu Peraga',
        },
      ],
    }));
  };

  const updateCustomVariable = (
    idx: number,
    field: keyof RppCustomVariable,
    val: string
  ) => {
    updateRpp((cur) => ({
      ...cur,
      variabelKustom: (cur.variabelKustom || []).map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }));
  };

  const removeCustomVariable = (idx: number) => {
    updateRpp((cur) => ({
      ...cur,
      variabelKustom: (cur.variabelKustom || []).filter((_, i) => i !== idx),
    }));
  };

  const updateMateri = (updater: (cur: RppMateriAjar, fullRpp: RppHarianData) => RppMateriAjar) => {
    updateRpp((cur) => {
      const currentMateri = cur.materiAjar || buildMateriFromRpp(cur);
      return {
        ...cur,
        tampilkanMateri: cur.tampilkanMateri ?? true,
        materiAjar: updater(currentMateri, cur),
      };
    });
  };

  const handleSyncMateriFromRpp = () => {
    updateRpp((cur) => ({
      ...cur,
      tampilkanMateri: true,
      materiAjar: buildMateriFromRpp(cur),
    }));
    showToast?.('Materi Ajar diselaraskan dengan topik & isi RPP terbaru.', 'success');
  };

  const updateMateriContoh = (idx: number, field: keyof RppMateriContoh, val: string) => {
    updateMateri((cur) => ({
      ...cur,
      contohNyataDialog: cur.contohNyataDialog.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      ),
    }));
  };

  const addMateriContoh = () => {
    updateMateri((cur) => ({
      ...cur,
      contohNyataDialog: [
        ...cur.contohNyataDialog,
        {
          situasi: 'Situasi baru di kamar asrama atau ruang belajar bersama.',
          praktikTepat: 'Respon santun, jujur, dan langkah penyelesaian yang disepakati.',
        },
      ],
    }));
  };

  const removeMateriContoh = (idx: number) => {
    updateMateri((cur) => ({
      ...cur,
      contohNyataDialog: cur.contohNyataDialog.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto no-print">
      <div className="bg-white rounded-2xl max-w-5xl w-full shadow-2xl border border-slate-200 overflow-hidden my-4 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Pustaka 100 RPP Harian &amp; Variabel Fleksibel (RHK 1–6)
              </h3>
              <p className="text-xs text-slate-500">
                Bebas disesuaikan dengan kondisi kamar, durasi, metode, referensi rujukan, serta persetujuan Kepsek
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setInputs((prev) => ({
                  ...prev,
                  aktifFiturRppHarian: !Boolean(prev.aktifFiturRppHarian),
                  rppHarianData: syncRppWithInputs(
                    prev.rppHarianData,
                    prev.rhk || '1',
                    prev.customTitle || prev.judul,
                    getSelectedProblemSubtitle(prev)
                  ),
                }))
              }
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                inputs.aktifFiturRppHarian
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Status: {inputs.aktifFiturRppHarian ? 'ON (Tampil)' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
              title="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-4 sm:px-6 pt-3 pb-0 border-b border-slate-200 bg-white flex items-center gap-1 overflow-x-auto shrink-0">
          {[
            { id: 'pustaka', label: `1. Pustaka 100 RPP (${RPP_HARIAN_PRESETS.length})` },
            { id: 'variabel', label: '2. Variabel & Identitas' },
            { id: 'materi', label: '3. Materi Ajar RPP' },
            { id: 'skema_langkah', label: '4. Skema & Langkah' },
            { id: 'brainstorming_game', label: '5. Brainstorming & Game' },
            { id: 'persetujuan', label: '6. Evaluasi & Kepsek' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as RppModalTab)}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-700 bg-blue-50/50'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto flex-1 bg-white">
          {/* TAB 1: PUSTAKA 100 RPP BERDASARKAN BERBAGAI RHK & REFERENSI */}
          {activeTab === 'pustaka' && (
            <div className="space-y-4">
              {/* RPP Aktif Sekarang */}
              <div className="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/60 flex flex-wrap items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <div className="text-[10.5px] font-bold uppercase tracking-wide text-indigo-700">
                    RPP Aktif Selaras RHK {inputs.rhk === 'custom' ? 'Khusus' : inputs.rhk}: {activeRhkJudul}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {rpp.topikPembinaan}
                  </div>
                  {rpp.sumberReferensi && (
                    <div className="text-[11px] text-slate-600 truncate mt-0.5">
                      Referensi: {rpp.sumberReferensi}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleRandomPick}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Acak RPP {rhkFilter === 'all' ? 'RHK' : `RHK ${rhkFilter}`}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('variabel')}
                    className="px-3 py-1.5 rounded-lg border border-indigo-300 bg-white hover:bg-indigo-100 text-indigo-900 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Atur Variabel</span>
                  </button>
                </div>
              </div>

              {/* Filter & Pencarian */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: `Semua RHK (${rhkCounts.all})` },
                    { id: '1', label: `RHK 1 · Belajar (${rhkCounts['1']})` },
                    { id: '2', label: `RHK 2 · Kemandirian (${rhkCounts['2']})` },
                    { id: '3', label: `RHK 3 · Adab & Santun (${rhkCounts['3']})` },
                    { id: '4', label: `RHK 4 · Emosi & Empati (${rhkCounts['4']})` },
                    { id: '5', label: `RHK 5 · Keamanan (${rhkCounts['5']})` },
                    { id: '6', label: `RHK 6 · Tugas & Kepemimpinan (${rhkCounts['6']})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setRhkFilter(pill.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        rhkFilter === pill.id
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="sm:col-span-2 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari topik RPP, nama game, adab, atau referensi (misal: PHBS, drone, jujur, homesick)..."
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <select
                    value={pendekatanFilter}
                    onChange={(e) => setPendekatanFilter(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="all">Semua Pendekatan ({RPP_HARIAN_PRESETS.length})</option>
                    {RPP_PENDEKATAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Daftar Kartu RPP */}
              <div className="text-[11px] font-semibold text-slate-500 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Library className="w-3.5 h-3.5 text-slate-600" />
                  Menampilkan {filteredPresets.length} dari {RPP_HARIAN_PRESETS.length} RPP Harian
                </span>
                <button
                  type="button"
                  onClick={handleResetToCurrentRhk}
                  className="text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Kaitkan ke Subjudul RHK Aktif</span>
                </button>
              </div>

              {filteredPresets.length === 0 ? (
                <div className="p-8 text-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-500">
                  Tidak ada RPP yang cocok dengan kata kunci "{searchQuery}". Coba hapus filter atau ubah kata pencarian.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                  {filteredPresets.map((preset) => {
                    const isSelected = rpp.presetId === preset.id;
                    return (
                      <div
                        key={preset.id}
                        className={`p-3 rounded-xl border transition-all flex flex-col justify-between gap-2 ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-500/30'
                            : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10.5px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                              RHK {preset.targetRhk}
                            </span>
                            <span className="text-[10px] font-medium text-indigo-700 truncate">
                              {preset.pendekatanPembinaan}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900 leading-snug">
                            {preset.label}
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 leading-relaxed line-clamp-2">
                            {preset.ringkasan}
                          </p>
                          <div className="text-[10px] text-slate-500 mt-1.5 truncate">
                            Game: <span className="font-semibold text-slate-700">{preset.data.gameNama}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            Rujukan: {preset.sumberReferensi}
                          </div>
                        </div>

                        <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="text-[10px] text-slate-500">
                            {preset.data.langkahKegiatan.length} langkah · {preset.data.alokasiWaktu.split(' ')[0]} mnt
                          </span>
                          <button
                            type="button"
                            onClick={() => handleApplyPreset(preset.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-900 hover:bg-blue-600 text-white'
                            }`}
                          >
                            {isSelected ? 'Sedang Dipakai' : 'Terapkan RPP'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: VARIABEL FLEKSIBEL & IDENTITAS */}
          {activeTab === 'variabel' && (
            <div className="space-y-5">
              {/* Panel Variabel RPP Dinamis */}
              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                      <span>Variabel RPP Dinamis (Sesuaikan Agar Tidak Kaku)</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Ubah pendekatan, alokasi durasi otomatis, sesi waktu, sasaran kelompok, referensi, maupun blok yang ingin ditampilkan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyRhkVariables}
                    className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-indigo-100 border border-indigo-300 text-[11px] font-semibold text-indigo-900 cursor-pointer"
                  >
                    Terapkan Setelan Rekomendasi RHK {inputs.rhk === 'custom' ? '1' : inputs.rhk}
                  </button>
                </div>

                {/* Durasi Cepat + Skala Proporsional */}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">
                    Pilih Durasi Paket (Otomatis Menyesuaikan Waktu Setiap Tahap &amp; Langkah)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {RPP_DURASI_OPTIONS.map((opt) => {
                      const activeDur = (rpp.durasiMenit || 60) === opt.menit;
                      return (
                        <button
                          key={opt.menit}
                          type="button"
                          onClick={() =>
                            updateRpp((cur) => scaleRppDuration(cur, opt.menit, cur.waktuPelaksanaan))
                          }
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                            activeDur
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pilihan Variabel Utama */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Pendekatan Pembinaan
                    </label>
                    <select
                      value={rpp.pendekatanPembinaan || ''}
                      onChange={(e) =>
                        updateRpp((cur) => ({ ...cur, pendekatanPembinaan: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="">-- Pilih Pendekatan --</option>
                      {RPP_PENDEKATAN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Sesi Waktu Pelaksanaan
                    </label>
                    <select
                      value={rpp.waktuPelaksanaan || ''}
                      onChange={(e) =>
                        updateRpp((cur) =>
                          scaleRppDuration(cur, cur.durasiMenit || 60, e.target.value)
                        )
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="">-- Pilih Sesi Waktu --</option>
                      {RPP_WAKTU_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Metode Evaluasi
                    </label>
                    <select
                      value={rpp.metodeEvaluasi || ''}
                      onChange={(e) =>
                        updateRpp((cur) => ({ ...cur, metodeEvaluasi: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="">-- Pilih Metode Evaluasi --</option>
                      {RPP_METODE_EVALUASI_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Sasaran Kelompok (Preset Cepat)
                    </label>
                    <select
                      value={
                        RPP_SASARAN_OPTIONS.includes(rpp.sasaranPeserta as any)
                          ? rpp.sasaranPeserta
                          : '__custom'
                      }
                      onChange={(e) => {
                        if (e.target.value !== '__custom') {
                          updateRpp((cur) => ({ ...cur, sasaranPeserta: e.target.value }));
                        }
                      }}
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="__custom">Tulis Sendiri di Kolom Bawah</option>
                      {RPP_SASARAN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Gaya Penyajian RPP
                    </label>
                    <select
                      value={rpp.gayaBahasaRpp || 'Hangat & Kekeluargaan'}
                      onChange={(e) =>
                        updateRpp((cur) => ({ ...cur, gayaBahasaRpp: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      {RPP_GAYA_BAHASA_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Rujukan / Sumber Referensi
                    </label>
                    <input
                      type="text"
                      value={rpp.sumberReferensi || ''}
                      onChange={(e) =>
                        updateRpp((cur) => ({ ...cur, sumberReferensi: e.target.value }))
                      }
                      placeholder="Contoh: Kemensos RI / Thomas Lickona / Kemenkes PHBS"
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                </div>

                {/* Sakelar Fleksibilitas Komponen */}
                <div className="pt-2 border-t border-indigo-200/70">
                  <span className="block text-[11px] font-semibold text-slate-700 mb-2">
                    Komponen yang Ditampilkan (Nonaktifkan bila sesi singkat / formal):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        key: 'tampilkanSkema' as const,
                        label: 'Blok Diagram Skema 5 Tahap',
                        val: rpp.tampilkanSkema !== false,
                      },
                      {
                        key: 'tampilkanBrainstorming' as const,
                        label: 'Blok Brainstorming Adab',
                        val: rpp.tampilkanBrainstorming !== false,
                      },
                      {
                        key: 'tampilkanGame' as const,
                        label: 'Blok Game Edukatif',
                        val: rpp.tampilkanGame !== false,
                      },
                      {
                        key: 'tampilkanMateri' as const,
                        label: 'Halaman Materi Ajar RPP',
                        val: rpp.tampilkanMateri !== false,
                      },
                    ].map((tgl) => (
                      <button
                        key={tgl.key}
                        type="button"
                        onClick={() =>
                          updateRpp((cur) => ({ ...cur, [tgl.key]: !tgl.val }))
                        }
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                          tgl.val
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white border-slate-300 text-slate-600'
                        }`}
                      >
                        {tgl.label}: {tgl.val ? 'Tampil' : 'Sembunyikan'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Variabel Kustom Bebas */}
                <div className="pt-2 border-t border-indigo-200/70 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-700">
                      Variabel Tambahan Sendiri (Lokasi, Media, Pendamping, dll.)
                    </span>
                    <button
                      type="button"
                      onClick={addCustomVariable}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Tambah Variabel</span>
                    </button>
                  </div>
                  {Array.isArray(rpp.variabelKustom) && rpp.variabelKustom.length > 0 && (
                    <div className="space-y-1.5">
                      {rpp.variabelKustom.map((cv, cIdx) => (
                        <div key={cv.id || cIdx} className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            value={cv.label}
                            onChange={(e) =>
                              updateCustomVariable(cIdx, 'label', e.target.value)
                            }
                            placeholder="Nama Variabel (misal: Lokasi)"
                            className="col-span-4 p-2 text-xs font-semibold border border-slate-300 rounded-lg bg-white"
                          />
                          <input
                            type="text"
                            value={cv.nilai}
                            onChange={(e) =>
                              updateCustomVariable(cIdx, 'nilai', e.target.value)
                            }
                            placeholder="Isi nilai variabel"
                            className="col-span-7 p-2 text-xs border border-slate-300 rounded-lg bg-white"
                          />
                          <button
                            type="button"
                            onClick={() => removeCustomVariable(cIdx)}
                            className="col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex justify-center cursor-pointer"
                            title="Hapus variabel"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Identitas & Tujuan RPP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Topik Pembinaan RPP Harian
                  </label>
                  <input
                    type="text"
                    value={rpp.topikPembinaan}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, topikPembinaan: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fokus Pola Perilaku, Sopan Santun, Adab &amp; Kecakapan Hidup
                  </label>
                  <input
                    type="text"
                    value={rpp.fokusAdabDanKehidupan}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, fokusAdabDanKehidupan: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Alokasi Waktu (Teks Tampil)
                  </label>
                  <input
                    type="text"
                    value={rpp.alokasiWaktu}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, alokasiWaktu: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sasaran Peserta Didik
                  </label>
                  <input
                    type="text"
                    value={rpp.sasaranPeserta}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, sasaranPeserta: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tujuan Pengasuhan (Karakter &amp; Nilai Anak)
                  </label>
                  <textarea
                    rows={4}
                    value={rpp.tujuanPengasuhan}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, tujuanPengasuhan: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tujuan Pembelajaran Terukur (Capaian Nyata)
                  </label>
                  <textarea
                    rows={4}
                    value={rpp.tujuanPembelajaranTerukur}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, tujuanPembelajaranTerukur: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MATERI AJAR & BAHAN PEMBINAAN SESUAI RPP */}
          {activeTab === 'materi' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 flex flex-wrap items-center justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-indigo-700" />
                    <span>Materi Ajar &amp; Bahan Pembinaan Sesuai RPP Harian</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Materi ini otomatis menyesuaikan RHK dan topik RPP yang dipilih, serta ikut tercetak rapi di pratinjau maupun ekspor Word (.docx).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      updateRpp((cur) => ({
                        ...cur,
                        tampilkanMateri: !(cur.tampilkanMateri !== false),
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                      rpp.tampilkanMateri !== false
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-slate-300 text-slate-600'
                    }`}
                  >
                    Materi di Dokumen: {rpp.tampilkanMateri !== false ? 'Tampil' : 'Disembunyikan'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSyncMateriFromRpp}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Selaraskan Materi dari RPP</span>
                  </button>
                </div>
              </div>

              <div className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="text-slate-700">
                  <span className="font-bold text-slate-900">Penyusun Materi (Sesuai Tab Identitas):</span>{' '}
                  Wali Asuh <span className="font-semibold text-indigo-800">{inputs.nama || '-'}</span>{' '}
                  <span className="text-slate-500 tabular-nums">(NIP. {inputs.nip || '-'})</span>
                </div>
                <span className="text-slate-500 font-medium">
                  {inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Judul Materi Ajar / Bahan Pembinaan
                  </label>
                  <input
                    type="text"
                    value={activeMateri.judulMateri}
                    onChange={(e) =>
                      updateMateri((cur) => ({ ...cur, judulMateri: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Uraian Konsep Dasar &amp; Latar Pemahaman Anak
                  </label>
                  <textarea
                    rows={3}
                    value={activeMateri.ringkasanKonsep}
                    onChange={(e) =>
                      updateMateri((cur) => ({ ...cur, ringkasanKonsep: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pokok-Pokok Materi &amp; Pedoman Sikap (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={activeMateri.poinIntiMateri.join('\n')}
                    onChange={(e) =>
                      updateMateri((cur) => ({
                        ...cur,
                        poinIntiMateri: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 leading-relaxed"
                  />
                </div>

                {/* Contoh Situasi Nyata & Praktik Tepat */}
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h5 className="text-xs font-bold text-slate-900">
                        Contoh Kasus Nyata &amp; Praktik Ucapan / Sikap yang Diharapkan
                      </h5>
                      <p className="text-[11px] text-slate-500">
                        Dipakai wali asuh untuk memberi contoh konkret di asrama maupun kelas.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addMateriContoh}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Contoh</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {activeMateri.contohNyataDialog.map((contoh, cIdx) => (
                      <div
                        key={cIdx}
                        className="p-2.5 rounded-lg border border-slate-200 bg-white grid grid-cols-1 sm:grid-cols-12 gap-2 items-start"
                      >
                        <div className="sm:col-span-5">
                          <label className="block text-[10px] font-semibold text-slate-600 mb-1">
                            Situasi Nyata {cIdx + 1}
                          </label>
                          <textarea
                            rows={2}
                            value={contoh.situasi}
                            onChange={(e) =>
                              updateMateriContoh(cIdx, 'situasi', e.target.value)
                            }
                            className="w-full p-2 text-[11px] border border-slate-300 rounded bg-white"
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label className="block text-[10px] font-semibold text-slate-600 mb-1">
                            Contoh Ucapan / Tindakan Tepat
                          </label>
                          <textarea
                            rows={2}
                            value={contoh.praktikTepat}
                            onChange={(e) =>
                              updateMateriContoh(cIdx, 'praktikTepat', e.target.value)
                            }
                            className="w-full p-2 text-[11px] border border-slate-300 rounded bg-white"
                          />
                        </div>
                        <div className="sm:col-span-1 flex sm:justify-center pt-4">
                          {activeMateri.contohNyataDialog.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeMateriContoh(cIdx)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                              title="Hapus contoh"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lembar Aktivitas Siswa & Media */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Judul Aktivitas / Lembar Praktik Siswa
                    </label>
                    <input
                      type="text"
                      value={activeMateri.aktivitasJudul}
                      onChange={(e) =>
                        updateMateri((cur) => ({ ...cur, aktivitasJudul: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Media &amp; Alat Bahan Pengajaran
                    </label>
                    <input
                      type="text"
                      value={activeMateri.mediaAlatBahan}
                      onChange={(e) =>
                        updateMateri((cur) => ({ ...cur, mediaAlatBahan: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Instruksi Tugas Praktik Siswa
                    </label>
                    <textarea
                      rows={2}
                      value={activeMateri.aktivitasTugas}
                      onChange={(e) =>
                        updateMateri((cur) => ({ ...cur, aktivitasTugas: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Target Bukti Keberhasilan Siswa
                    </label>
                    <textarea
                      rows={2}
                      value={activeMateri.aktivitasTarget}
                      onChange={(e) =>
                        updateMateri((cur) => ({ ...cur, aktivitasTarget: e.target.value }))
                      }
                      className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pesan Kunci Penutup Wali Asuh
                  </label>
                  <input
                    type="text"
                    value={activeMateri.pesanKunciWaliAsuh}
                    onChange={(e) =>
                      updateMateri((cur) => ({ ...cur, pesanKunciWaliAsuh: e.target.value }))
                    }
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SKEMA & LANGKAH TERUKUR */}
          {activeTab === 'skema_langkah' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GitMerge className="w-4 h-4 text-blue-600" />
                    <h4 className="text-xs font-bold text-slate-900">
                      Skema &amp; Tahap-Tahap Pelaksanaan
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={addSkemaStage}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer hover:bg-slate-800"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Tahap Skema</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {rpp.skemaTahapan.map((st, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 relative"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <input
                          type="text"
                          value={st.nomor}
                          onChange={(e) => updateSkemaStage(idx, 'nomor', e.target.value)}
                          className="w-24 px-2 py-1 text-[11px] font-bold border border-slate-300 rounded bg-white"
                          placeholder="Tahap 1"
                        />
                        <input
                          type="text"
                          value={st.durasi}
                          onChange={(e) => updateSkemaStage(idx, 'durasi', e.target.value)}
                          className="w-20 px-2 py-1 text-[10.5px] border border-slate-300 rounded bg-white"
                          placeholder="10 Menit"
                        />
                        {rpp.skemaTahapan.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSkemaStage(idx)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                            title="Hapus tahap"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={st.judul}
                        onChange={(e) => updateSkemaStage(idx, 'judul', e.target.value)}
                        className="w-full px-2 py-1 text-xs font-semibold border border-slate-300 rounded bg-white"
                        placeholder="Judul tahap"
                      />
                      <textarea
                        rows={2}
                        value={st.ringkasan}
                        onChange={(e) => updateSkemaStage(idx, 'ringkasan', e.target.value)}
                        className="w-full px-2 py-1 text-[11px] border border-slate-300 rounded bg-white"
                        placeholder="Fokus ringkas"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      Rincian Langkah-Langkah Kegiatan Belajar Terukur
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Setiap baris berisi peran wali asuh, aktivitas siswa, durasi, dan indikator capaian yang terukur.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addLangkahItem}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer hover:bg-blue-700"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Langkah</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {rpp.langkahKegiatan.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
                          <input
                            type="text"
                            value={item.tahap}
                            onChange={(e) => updateLangkahItem(idx, 'tahap', e.target.value)}
                            className="px-2.5 py-1.5 text-xs font-bold border border-slate-300 rounded bg-white"
                            placeholder="Tahap"
                          />
                          <input
                            type="text"
                            value={item.namaLangkah}
                            onChange={(e) => updateLangkahItem(idx, 'namaLangkah', e.target.value)}
                            className="px-2.5 py-1.5 text-xs font-semibold border border-slate-300 rounded bg-white"
                            placeholder="Nama langkah kegiatan"
                          />
                          <input
                            type="text"
                            value={item.durasi}
                            onChange={(e) => updateLangkahItem(idx, 'durasi', e.target.value)}
                            className="px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white"
                            placeholder="Durasi (misal: 15 Menit)"
                          />
                        </div>
                        {rpp.langkahKegiatan.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeLangkahItem(idx)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                            title="Hapus langkah"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div>
                          <label className="block text-[10.5px] font-semibold text-slate-600 mb-1">
                            Kegiatan Wali Asuh
                          </label>
                          <textarea
                            rows={2}
                            value={item.kegiatanWaliAsuh}
                            onChange={(e) =>
                              updateLangkahItem(idx, 'kegiatanWaliAsuh', e.target.value)
                            }
                            className="w-full p-2 text-[11px] border border-slate-300 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-semibold text-slate-600 mb-1">
                            Kegiatan Peserta Didik
                          </label>
                          <textarea
                            rows={2}
                            value={item.kegiatanSiswa}
                            onChange={(e) =>
                              updateLangkahItem(idx, 'kegiatanSiswa', e.target.value)
                            }
                            className="w-full p-2 text-[11px] border border-slate-300 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-semibold text-slate-600 mb-1">
                            Indikator Capaian Terukur
                          </label>
                          <textarea
                            rows={2}
                            value={item.indikatorTerukur}
                            onChange={(e) =>
                              updateLangkahItem(idx, 'indikatorTerukur', e.target.value)
                            }
                            className="w-full p-2 text-[11px] border border-slate-300 rounded bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BRAINSTORMING & GAME ADAB */}
          {activeTab === 'brainstorming_game' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Sesi Brainstorming Adab &amp; Kehidupan
                  </h4>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Judul / Tema Diskusi
                  </label>
                  <input
                    type="text"
                    value={rpp.brainstormingTopik}
                    onChange={(e) =>
                      updateRpp((cur) => ({ ...cur, brainstormingTopik: e.target.value }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Pertanyaan Pemantik (1 pertanyaan per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={rpp.brainstormingPemantik.join('\n')}
                    onChange={(e) =>
                      updateRpp((cur) => ({
                        ...cur,
                        brainstormingPemantik: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Poin Nilai Sopan Santun &amp; Adab (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={rpp.brainstormingPoinNilai.join('\n')}
                    onChange={(e) =>
                      updateRpp((cur) => ({
                        ...cur,
                        brainstormingPoinNilai: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white leading-relaxed"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Game Edukatif Manner &amp; Sopan Santun
                  </h4>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Nama Permainan
                  </label>
                  <input
                    type="text"
                    value={rpp.gameNama}
                    onChange={(e) => updateRpp((cur) => ({ ...cur, gameNama: e.target.value }))}
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Tujuan Pembentukan Perilaku
                  </label>
                  <input
                    type="text"
                    value={rpp.gameTujuan}
                    onChange={(e) => updateRpp((cur) => ({ ...cur, gameTujuan: e.target.value }))}
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Media &amp; Alat Sederhana
                  </label>
                  <input
                    type="text"
                    value={rpp.gameAlat}
                    onChange={(e) => updateRpp((cur) => ({ ...cur, gameAlat: e.target.value }))}
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Alur Langkah Permainan (1 langkah per baris)
                  </label>
                  <textarea
                    rows={5}
                    value={rpp.gameAturanLangkah.join('\n')}
                    onChange={(e) =>
                      updateRpp((cur) => ({
                        ...cur,
                        gameAturanLangkah: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: EVALUASI & PERSETUJUAN KEPSEK */}
          {activeTab === 'persetujuan' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Evaluasi Terukur &amp; Tindak Lanjut Pengasuhan
                </label>
                <textarea
                  rows={3}
                  value={rpp.evaluasiTerukur}
                  onChange={(e) =>
                    updateRpp((cur) => ({ ...cur, evaluasiTerukur: e.target.value }))
                  }
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 leading-relaxed"
                />
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-4">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-slate-800" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Blok Persetujuan Pengusul &amp; Mengetahui Kepala Sekolah
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg border border-slate-200 bg-white space-y-2.5">
                    <span className="block text-[11px] font-bold text-slate-800 uppercase tracking-wide">
                      Mengetahui Kepala Sekolah
                    </span>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Jabatan Pimpinan
                      </label>
                      <input
                        type="text"
                        value={inputs.kepsekJabatan ?? 'Kepala Sekolah Rakyat Terintegrasi 31 Palembang'}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, kepsekJabatan: e.target.value }))
                        }
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Nama Kepala Sekolah
                      </label>
                      <datalist id="rpp-kepsek-nama-datalist">
                        {savedKepsekProfiles.map((k) => (
                          <option key={`${k.nama}-${k.nip}`} value={k.nama}>
                            {k.nip ? `NIP. ${k.nip}` : ''}
                          </option>
                        ))}
                      </datalist>
                      <input
                        type="text"
                        list="rpp-kepsek-nama-datalist"
                        value={inputs.kepsekNama ?? ''}
                        placeholder="Contoh: Drs. Ahmad Subagio, M.Pd."
                        onChange={(e) => {
                          const nextKepsek = e.target.value;
                          const matchedKepsek = findSavedKepsekByName(nextKepsek);
                          setInputs((prev) => ({
                            ...prev,
                            kepsekNama: nextKepsek,
                            ...(matchedKepsek && isValidNip(matchedKepsek.nip)
                              ? { kepsekNip: matchedKepsek.nip }
                              : {}),
                          }));
                        }}
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        NIP Kepala Sekolah
                      </label>
                      <input
                        type="text"
                        value={inputs.kepsekNip ?? ''}
                        placeholder="NIP Kepsek terisi otomatis / ketik..."
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, kepsekNip: e.target.value }))
                        }
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border border-slate-200 bg-white space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="block text-[11px] font-bold text-slate-800 uppercase tracking-wide">
                        Persetujuan Pengusul (Wali Asuh)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (!isValidWaliName(inputs.nama)) {
                            showToast?.('Isi Nama Pengusul terlebih dahulu.', 'info');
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
                          setSavedWaliProfiles(profiles);
                          if (savedProfile) {
                            showToast?.(`Profil "${savedProfile.nama}" tersimpan otomatis.`, 'success');
                          }
                        }}
                        className="text-[10.5px] font-semibold text-blue-600 hover:underline cursor-pointer"
                      >
                        Simpan ke Daftar Wali Asuh
                      </button>
                    </div>
                    {savedWaliProfiles.length > 0 && (
                      <div>
                        <label className="block text-[10.5px] font-semibold text-slate-500 mb-1">
                          Pilih Cepat Profil Wali Asuh Tersimpan (Otomatis)
                        </label>
                        <select
                          value=""
                          onChange={(e) => {
                            const found = savedWaliProfiles.find((p) => p.id === e.target.value);
                            if (found) {
                              saveWaliAutoConfig({ activeProfileId: found.id });
                              setInputs((prev) => ({
                                ...prev,
                                nama: found.nama,
                                nip: isValidNip(found.nip) ? found.nip : prev.nip,
                                tempat: found.tempat || prev.tempat,
                                ...(found.kepsekNama && !prev.kepsekNama
                                  ? { kepsekNama: found.kepsekNama }
                                  : {}),
                                ...(found.kepsekNip && !isValidNip(prev.kepsekNip)
                                  ? { kepsekNip: found.kepsekNip }
                                  : {}),
                              }));
                              showToast?.(
                                `Nama & NIP Pengusul otomatis diisi: ${found.nama}${found.nip ? ` (${found.nip})` : ''}`,
                                'success'
                              );
                            }
                          }}
                          className="w-full p-1.5 text-[11px] border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                        >
                          <option value="">-- Pilih untuk mengisi nama &amp; NIP otomatis --</option>
                          {savedWaliProfiles.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.nama}{p.nip ? ` (${p.nip})` : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Nama Pengusul
                      </label>
                      <datalist id="rpp-wali-nama-datalist">
                        {savedWaliProfiles.map((p) => (
                          <option key={p.id} value={p.nama}>
                            {p.nip ? `NIP. ${p.nip}` : ''}
                          </option>
                        ))}
                      </datalist>
                      <input
                        type="text"
                        list="rpp-wali-nama-datalist"
                        value={inputs.nama}
                        onChange={(e) => {
                          const nextNama = e.target.value;
                          const matched = findSavedProfileByName(nextNama);
                          setInputs((prev) => ({
                            ...prev,
                            nama: nextNama,
                            ...(matched && isValidNip(matched.nip) ? { nip: matched.nip } : {}),
                            ...(matched?.tempat && !prev.tempat ? { tempat: matched.tempat } : {}),
                          }));
                        }}
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        NIP / Identitas Pengusul
                      </label>
                      <input
                        type="text"
                        value={inputs.nip}
                        placeholder="NIP terisi otomatis / ketik..."
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, nip: e.target.value }))
                        }
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Catatan Pengesahan RPP
                      </label>
                      <textarea
                        rows={2}
                        value={rpp.catatanPersetujuan}
                        onChange={(e) =>
                          updateRpp((cur) => ({ ...cur, catatanPersetujuan: e.target.value }))
                        }
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span className="text-[11px] text-slate-500">
            Menyediakan {RPP_HARIAN_PRESETS.length} pilihan RPP lintas RHK 1–6 dan variabel dinamis untuk dokumen Word (.docx).
          </span>
          <button
            type="button"
            onClick={() => {
              setInputs((prev) => ({
                ...prev,
                aktifFiturRppHarian: true,
                rppHarianData: rpp,
              }));
              showToast?.('RPP Harian Pengasuhan diterapkan ke dokumen.', 'success');
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Simpan &amp; Terapkan ke Dokumen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
