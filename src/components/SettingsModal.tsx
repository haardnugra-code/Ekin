import React, { useState } from 'react';
import {
  Settings,
  X,
  Wifi,
  WifiOff,
  Key,
  CloudUpload,
  LogOut,
  Loader2,
  FileSpreadsheet,
  FileDown,
  Flag,
  HeartHandshake,
  FileSignature,
  GraduationCap,
  Sparkles,
  BookOpenCheck,
  BookOpen,
  Award,
  Layers,
  CheckCircle2,
  Sliders,
  ChevronDown,
  ChevronUp,
  Globe,
  RotateCcw,
  Eye,
  TableProperties,
  ImagePlus,
  Plus,
  Trash2,
  Shuffle,
  Smile,
  ShieldCheck,
} from 'lucide-react';
import { ReportInputs, LaporanKegiatanTambahanRow } from '../types';
import { TRAINING_MODULES, PEKSOS_INTERVENTION_GUIDES, DAILY_PRESETS } from '../data/presets';
import { getOfficialRhkTitle } from '../data/thousandCasesMatrix';
import { checkActiveTokenSession, getRemainingDays } from '../utils/tokenManager';
import { compressImage } from '../utils/imageCompressor';
import {
  getSelectedProblemSubtitle,
  getPresetsForRhk,
  buildDefaultLaporanKegiatanRows
} from '../utils/laporanKegiatanTambahan';
import {
  RPP_HARIAN_PRESETS,
  buildDefaultRppHarian,
  syncRppWithInputs,
  cloneRppData,
  getRandomRppPreset,
  RPP_PENDEKATAN_OPTIONS,
  RPP_DURASI_OPTIONS,
  scaleRppDuration,
} from '../data/rppHarianPresets';
import {
  ICE_BREAKING_PRESETS,
  ICE_BREAKING_KATEGORI_LIST,
  buildDefaultIceBreaking,
  cloneIceBreakingData,
  getRandomIceBreakingPreset,
} from '../data/iceBreakingData';
import defaultHeroPortrait from '../assets/images/hero_edukator_portrait_1796027880798.jpg';
import { findSavedKepsekByName, isValidNip } from '../utils/waliAsuhProfiles';
import {
  LandingPagePluginConfig,
  LandingThemeStyle,
  DEFAULT_LANDING_PLUGIN_CONFIG,
} from '../utils/landingPlugin';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isActuallyOffline: boolean;
  setIsOfflineModalOpen: (open: boolean) => void;
  setIsTokenManagerOpen: (open: boolean) => void;
  handleSaveGoogleSheet: () => void;
  isSavingSheet: boolean;
  handleExportDocx: () => void;
  isExportingDocx: boolean;
  handleLogout: () => void;
  inputs: ReportInputs;
  setInputs: React.Dispatch<React.SetStateAction<ReportInputs>>;
  onGenerateReport?: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  landingPluginConfig: LandingPagePluginConfig;
  setLandingPluginConfig: React.Dispatch<React.SetStateAction<LandingPagePluginConfig>>;
  onOpenLandingPreview: () => void;
  onOpenHakCipta?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  isActuallyOffline,
  setIsOfflineModalOpen,
  setIsTokenManagerOpen,
  handleSaveGoogleSheet,
  isSavingSheet,
  handleExportDocx,
  isExportingDocx,
  handleLogout,
  inputs,
  setInputs,
  onGenerateReport,
  onShowToast,
  landingPluginConfig,
  setLandingPluginConfig,
  onOpenLandingPreview,
  onOpenHakCipta,
}) => {
  const [activeKeluargaTab, setActiveKeluargaTab] = useState<'kunjungan' | 'konsultasi' | 'kesehatan' | 'intervensi'>(
    inputs.subTopikKeluargaKesehatan === 'kesehatan' || inputs.subTopikKeluargaKesehatan === 'kesehatan_anak'
      ? 'kesehatan'
      : inputs.subTopikKeluargaKesehatan === 'konsultasi' || inputs.subTopikKeluargaKesehatan === 'konsultasi_perkembangan'
      ? 'konsultasi'
      : 'kunjungan'
  );
  const [showPeksosGuide, setShowPeksosGuide] = useState<boolean>(false);
  const [selectedGuideIndex, setSelectedGuideIndex] = useState<number>(0);
  const [showHiddenJournalSwitch, setShowHiddenJournalSwitch] = useState<boolean>(() => {
    try {
      return (
        localStorage.getItem('peksos_hidden_journal_unlocked') === 'true' ||
        Boolean(inputs.aktifFiturJurnalIlmiah) ||
        Boolean(inputs.tampilkanCoverPenelitian) ||
        Boolean(inputs.modeLaporanKhusus)
      );
    } catch {
      return false;
    }
  });

  if (!isOpen) return null;

  const activeTokenSession = checkActiveTokenSession();

  const currentRhkPresets = getPresetsForRhk(inputs.rhk || '1');
  const kegiatanRows: LaporanKegiatanTambahanRow[] = inputs.laporanKegiatanTambahanRows || [];

  const handleToggleLaporanKegiatanTambahan = () => {
    const nextVal = !inputs.aktifFiturLaporanKegiatanTambahan;
    setInputs((prev) => ({
      ...prev,
      aktifFiturLaporanKegiatanTambahan: nextVal,
      laporanKegiatanTambahanRows:
        nextVal && (!prev.laporanKegiatanTambahanRows || prev.laporanKegiatanTambahanRows.length === 0)
          ? buildDefaultLaporanKegiatanRows(prev)
          : prev.laporanKegiatanTambahanRows,
    }));
    onShowToast(
      nextVal
        ? 'Fitur Tabel Laporan Kegiatan Tambahan diaktifkan (ON).'
        : 'Fitur Tabel Laporan Kegiatan Tambahan dinonaktifkan (OFF).',
      nextVal ? 'success' : 'info'
    );
  };

  const handleToggleRppHarian = () => {
    const nextVal = !inputs.aktifFiturRppHarian;
    setInputs((prev) => ({
      ...prev,
      aktifFiturRppHarian: nextVal,
      rppHarianData: syncRppWithInputs(
        prev.rppHarianData,
        prev.rhk || '1',
        prev.customTitle || prev.judul,
        getSelectedProblemSubtitle(prev)
      ),
    }));
    onShowToast(
      nextVal
        ? 'RPP Harian Pengasuhan diaktifkan & disesuaikan dengan Judul RHK aktif.'
        : 'RPP Harian Pengasuhan dinonaktifkan.',
      nextVal ? 'success' : 'info'
    );
  };

  const handleAddPresetKegiatanRow = (namaKegiatan: string, keterangan: string) => {
    const newRow: LaporanKegiatanTambahanRow = {
      id: `keg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      namaKegiatan,
      fotos: [],
      keterangan,
    };
    setInputs((prev) => ({
      ...prev,
      aktifFiturLaporanKegiatanTambahan: true,
      laporanKegiatanTambahanRows: [...(prev.laporanKegiatanTambahanRows || []), newRow],
    }));
    onShowToast(`Pilihan kegiatan RHK ${inputs.rhk || '1'} ditambahkan ke tabel.`, 'success');
  };

  const handleAddEmptyKegiatanRow = () => {
    const newRow: LaporanKegiatanTambahanRow = {
      id: `keg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      namaKegiatan: '',
      fotos: [],
      keterangan: '',
    };
    setInputs((prev) => ({
      ...prev,
      aktifFiturLaporanKegiatanTambahan: true,
      laporanKegiatanTambahanRows: [...(prev.laporanKegiatanTambahanRows || []), newRow],
    }));
  };

  const handleUpdateKegiatanRow = (
    rowId: string,
    patch: Partial<LaporanKegiatanTambahanRow>
  ) => {
    setInputs((prev) => ({
      ...prev,
      laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).map((r) =>
        r.id === rowId ? { ...r, ...patch } : r
      ),
    }));
  };

  const handleRemoveKegiatanRow = (rowId: string) => {
    setInputs((prev) => ({
      ...prev,
      laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).filter(
        (r) => r.id !== rowId
      ),
    }));
  };

  const handleUploadKegiatanRowPhotos = async (
    rowId: string,
    files: FileList | null
  ) => {
    if (!files || files.length === 0) return;
    try {
      const compressedList: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const compressed = await compressImage(files[i], {
          maxWidth: 1100,
          maxHeight: 1100,
          quality: 0.78,
        });
        compressedList.push(compressed);
      }
      setInputs((prev) => ({
        ...prev,
        laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).map((r) =>
          r.id === rowId ? { ...r, fotos: [...(r.fotos || []), ...compressedList] } : r
        ),
      }));
      onShowToast(`${compressedList.length} foto berhasil ditambahkan (unlimited).`, 'success');
    } catch {
      onShowToast('Gagal memproses unggahan foto kegiatan.', 'error');
    }
  };

  const handleRemoveKegiatanRowPhoto = (rowId: string, photoIdx: number) => {
    setInputs((prev) => ({
      ...prev,
      laporanKegiatanTambahanRows: (prev.laporanKegiatanTambahanRows || []).map((r) =>
        r.id === rowId
          ? { ...r, fotos: (r.fotos || []).filter((_, idx) => idx !== photoIdx) }
          : r
      ),
    }));
  };

  const handleApplyAndGenerate = (featureName: string) => {
    if (onGenerateReport) {
      setTimeout(() => {
        onGenerateReport();
      }, 50);
    }
    onShowToast(`Variabel ${featureName} berhasil diterapkan ke laporan!`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200 no-print">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-gray-100 overflow-hidden my-6 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-gray-200 bg-gray-50/90 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Settings className="w-5 h-5 text-slate-100" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-gray-900">
                Menu Pengaturan Fitur & Sistem
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Aktifkan (ON/OFF) Upacara, Kunjungan Ortu, Surat Tugas, Modul Diklat, Tabel Kegiatan & Sistem
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          {/* SECTION 0: PLUGIN LANDING PAGE (DIAKSES & DIATUR DARI SETTING) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#1C75FF]" />
                <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                  Plugin Landing Page (Akses & Kustomisasi)
                </h4>
              </div>
              <span className="text-[11px] font-semibold text-[#1C75FF]">
                {landingPluginConfig.enabled ? 'Plugin Aktif' : 'Plugin Nonaktif'}
              </span>
            </div>

            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                landingPluginConfig.enabled
                  ? 'bg-[#F8FAFF] border-[#C7DCFF] shadow-xs'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      landingPluginConfig.enabled
                        ? 'bg-[#1C75FF] text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-gray-900 block">
                      Aktifkan Plugin Landing Page
                    </span>
                    <p className="text-[11px] text-gray-500">
                      Kelola halaman depan promosi, tema visual, konten hero, dan tombol akses langsung.
                    </p>
                  </div>
                </div>

                {/* Switch ON / OFF Plugin Landing Page */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={landingPluginConfig.enabled}
                  onClick={() => {
                    const nextVal = !landingPluginConfig.enabled;
                    setLandingPluginConfig((prev) => ({ ...prev, enabled: nextVal }));
                    onShowToast(
                      nextVal
                        ? 'Plugin Landing Page berhasil diaktifkan (ON).'
                        : 'Plugin Landing Page dinonaktifkan (OFF).',
                      nextVal ? 'success' : 'info'
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    landingPluginConfig.enabled ? 'bg-[#1C75FF]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      landingPluginConfig.enabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {landingPluginConfig.enabled && (
                <div className="p-3.5 pt-3 border-t border-[#DCE9FF] space-y-3 bg-white/90 text-xs">
                  {/* Action Bar: Buka & Pratinjau Landing Page + Reset */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 cursor-pointer text-[11px] font-semibold text-gray-700">
                      <input
                        type="checkbox"
                        checked={landingPluginConfig.showOnStartup}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            showOnStartup: e.target.checked,
                          }))
                        }
                        className="rounded border-gray-300 text-[#1C75FF]"
                      />
                      <span>Tampilkan otomatis saat pertama buka aplikasi</span>
                    </label>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLandingPluginConfig({ ...DEFAULT_LANDING_PLUGIN_CONFIG });
                          onShowToast('Pengaturan Plugin Landing Page direset ke bawaan.', 'info');
                        }}
                        className="px-2.5 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenLandingPreview();
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-[#1B1D21] hover:bg-[#2C2F36] text-white font-semibold text-[11px] flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Buka Landing Page</span>
                      </button>
                    </div>
                  </div>

                  {/* Theme & Brand Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Tema Tampilan Landing Page
                      </label>
                      <select
                        value={landingPluginConfig.themeStyle}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            themeStyle: e.target.value as LandingThemeStyle,
                          }))
                        }
                        className="w-full text-[11px] p-2 border border-gray-200 rounded-xl bg-white font-medium text-gray-900 cursor-pointer"
                      >
                        <option value="soft_modern">Soft Modern (Biru Kobalt & Krem Hangat)</option>
                        <option value="institutional_clean">Institusional Putih Bersih</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Nama Brand / Judul Situs
                      </label>
                      <input
                        type="text"
                        value={landingPluginConfig.brandName}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            brandName: e.target.value,
                          }))
                        }
                        className="w-full text-[11px] p-2 border border-gray-200 rounded-xl bg-white"
                      />
                    </div>
                  </div>

                  {/* Headline, Outline Accent & Subheadline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Judul Utama (Teks Tebal)
                      </label>
                      <input
                        type="text"
                        value={landingPluginConfig.heroHeadline}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            heroHeadline: e.target.value,
                          }))
                        }
                        className="w-full text-[11px] p-2 border border-gray-200 rounded-xl bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Teks Highlight Garis Luar (Biru)
                      </label>
                      <input
                        type="text"
                        value={landingPluginConfig.heroAccentText}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            heroAccentText: e.target.value,
                          }))
                        }
                        className="w-full text-[11px] p-2 border border-gray-200 rounded-xl bg-white"
                      />
                    </div>
                  </div>

                  {/* Upload Foto Hero Landing Page */}
                  <div className="p-3 rounded-xl border border-[#DCE9FF] bg-[#F8FAFF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={landingPluginConfig.heroImageSrc || defaultHeroPortrait}
                        alt="Preview Foto Hero"
                        className="w-14 h-16 object-cover object-top rounded-xl border border-[#C7DCFF] bg-white shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="block text-[11px] font-bold text-gray-900">
                          Foto Utama Hero Landing Page
                        </span>
                        <p className="text-[10.5px] text-gray-500 leading-snug">
                          Upload foto pribadi atau dokumentasi sekolah untuk mengganti foto profil di bingkai lengkung landing page.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <label className="px-3 py-1.5 rounded-full bg-[#3B58A6] hover:bg-[#2E468A] text-white text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>Upload Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            try {
                              const compressed = await compressImage(file, {
                                maxWidth: 1000,
                                maxHeight: 1200,
                                quality: 0.84,
                              });
                              setLandingPluginConfig((prev) => ({
                                ...prev,
                                heroImageSrc: compressed,
                              }));
                              onShowToast('Foto hero landing page berhasil diunggah.', 'success');
                            } catch {
                              onShowToast('Gagal memproses foto hero landing page.', 'error');
                            } finally {
                              e.target.value = '';
                            }
                          }}
                          className="hidden"
                        />
                      </label>
                      {landingPluginConfig.heroImageSrc && (
                        <button
                          type="button"
                          onClick={() => {
                            setLandingPluginConfig((prev) => ({ ...prev, heroImageSrc: '' }));
                            onShowToast('Foto hero dikembalikan ke gambar bawaan.', 'info');
                          }}
                          className="px-2.5 py-1.5 rounded-full bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 text-[11px] font-semibold cursor-pointer"
                        >
                          Reset Foto
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                      Deskripsi Singkat (Subheadline)
                    </label>
                    <textarea
                      rows={2}
                      value={landingPluginConfig.heroSubheadline}
                      onChange={(e) =>
                        setLandingPluginConfig((prev) => ({
                          ...prev,
                          heroSubheadline: e.target.value,
                        }))
                      }
                      className="w-full text-[11px] p-2 border border-gray-200 rounded-xl bg-white"
                    />
                  </div>

                  {/* CTA & Contact Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Teks Tombol Utama
                      </label>
                      <input
                        type="text"
                        value={landingPluginConfig.ctaPrimaryText}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            ctaPrimaryText: e.target.value,
                          }))
                        }
                        className="w-full text-[11px] p-1.5 border border-gray-200 rounded-xl bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Label Paket Harga
                      </label>
                      <input
                        type="text"
                        value={landingPluginConfig.priceLabel}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            priceLabel: e.target.value,
                          }))
                        }
                        className="w-full text-[11px] p-1.5 border border-gray-200 rounded-xl bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                        Key Wali / WA Konfirmasi
                      </label>
                      <input
                        type="text"
                        value={landingPluginConfig.waliContactPhone}
                        onChange={(e) =>
                          setLandingPluginConfig((prev) => ({
                            ...prev,
                            waliContactPhone: e.target.value,
                          }))
                        }
                        className="w-full text-[11px] p-1.5 border border-gray-200 rounded-xl bg-white font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold text-gray-700 mb-1">
                      Teks Lencana Kapsul pada Foto Hero
                    </label>
                    <input
                      type="text"
                      value={landingPluginConfig.heroStatBadgeText}
                      onChange={(e) =>
                        setLandingPluginConfig((prev) => ({
                          ...prev,
                          heroStatBadgeText: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Arsip Kasus RHK 1–6"
                      className="w-full text-[11px] p-1.5 border border-gray-200 rounded-xl bg-white"
                    />
                  </div>

                  {/* Section Visibility Toggles */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {[
                      { key: 'showDashboardShowcase', label: 'Preview Bento' },
                      { key: 'showStatsSection', label: 'Statistik KPI' },
                      { key: 'showFeaturesSection', label: 'Daftar Fitur' },
                      { key: 'showPricingSection', label: 'Paket & WA Wali' },
                    ].map((sec) => {
                      const active = Boolean(
                        landingPluginConfig[sec.key as keyof LandingPagePluginConfig]
                      );
                      return (
                        <button
                          key={sec.key}
                          type="button"
                          onClick={() =>
                            setLandingPluginConfig((prev) => ({
                              ...prev,
                              [sec.key]: !prev[sec.key as keyof LandingPagePluginConfig],
                            }))
                          }
                          className={`py-1.5 px-2.5 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1B1D21] border-[#1B1D21] text-white'
                              : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {sec.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* SECTION A: PENGATURAN FITUR TAMBAHAN LAPORAN (ON / OFF) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                  Fitur Variabel Khusus Laporan (Mode ON / OFF)
                </h4>
              </div>
              <span className="text-[11px] font-semibold text-indigo-700">
                Klik ON untuk Membuka Variabel
              </span>
            </div>

            {/* 1. FITUR UPACARA BENDERA (RHK 1) */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.aktifFiturUpacara
                  ? 'bg-red-50/60 border-red-300 shadow-xs'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.aktifFiturUpacara
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <Flag className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-gray-900">
                        1. Variabel Laporan Upacara Bendera (RHK 1)
                      </span>
                      <span
                        className={`text-[9.5px] font-extrabold px-2 py-0.5 rounded-full ${
                          inputs.aktifFiturUpacara
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {inputs.aktifFiturUpacara ? 'ON (Aktif)' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Jenis upacara, pembina, peran wali asuh, amanat, dan ketertiban barisan
                    </p>
                  </div>
                </div>

                {/* Switch ON / OFF */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturUpacara)}
                  onClick={() => {
                    const nextVal = !inputs.aktifFiturUpacara;
                    setInputs((prev) => ({
                      ...prev,
                      aktifFiturUpacara: nextVal,
                      ...(nextVal ? { rhk: '1' } : {}),
                    }));
                    onShowToast(
                      nextVal
                        ? 'Fitur Upacara Bendera diaktifkan (ON)'
                        : 'Fitur Upacara Bendera dinonaktifkan (OFF)',
                      nextVal ? 'success' : 'info'
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.aktifFiturUpacara ? 'bg-red-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.aktifFiturUpacara ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Detail Variabel Upacara (Hanya muncul saat ON) */}
              {inputs.aktifFiturUpacara && (
                <div className="p-3.5 pt-2 border-t border-red-200/80 space-y-2.5 text-xs bg-white/80">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-red-900 uppercase tracking-wider">
                      Preset Cepat Laporan Upacara:
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setInputs((prev) => ({
                            ...prev,
                            rhk: '1',
                            aktifFiturUpacara: true,
                            dailyPreset: 'upacara',
                            skenario: '20',
                            jenisUpacara: 'Upacara Bendera Rutin Hari Senin',
                            judul: 'BIMBINGAN KEDISIPLINAN DAN KETERTIBAN UPACARA BENDERA HARI SENIN',
                            permasalahan:
                              'Siswa asrama menunjukkan kecenderungan kurang fokus, mengobrol di barisan peleton, dan beberapa atribut seragam upacara (topi/dasi) belum tertib saat upacara bendera hari Senin.',
                            solusi:
                              'Melakukan pengawalan langsung peleton barisan, melatih konsentrasi sikap tegap PBB, menginspeksi kelengkapan atribut seragam, serta menanamkan nilai nasionalisme dan kepatuhan tata upacara bendera.',
                          }));
                        }}
                        className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg text-[10.5px] font-bold text-red-950 transition-colors cursor-pointer"
                      >
                        🇮🇩 Upacara Senin
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setInputs((prev) => ({
                            ...prev,
                            rhk: '1',
                            aktifFiturUpacara: true,
                            dailyPreset: 'upacara_phbn',
                            skenario: '22',
                            jenisUpacara: 'Upacara Peringatan Hari Besar Nasional (PHBN)',
                            judul: 'PENDAMPINGAN DAN BIMBINGAN UPACARA PERINGATAN HARI BESAR NASIONAL (PHBN)',
                            permasalahan:
                              'Siswa kurang menghayati momentum upacara peringatan hari besar nasional (HUT RI/Hari Pahlawan/Sumpah Pemuda/Hardiknas) dan pasif saat mengheningkan cipta.',
                            solusi:
                              'Memberikan bimbingan refleksi historis nilai perjuangan pahlawan, memandu sikap khidmat penghormatan lambang negara, dan menumbuhkan rasa bangga sebagai tunas bangsa.',
                          }));
                        }}
                        className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg text-[10.5px] font-bold text-red-950 transition-colors cursor-pointer"
                      >
                        🎖️ Upacara PHBN
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setInputs((prev) => ({
                            ...prev,
                            rhk: '1',
                            aktifFiturUpacara: true,
                            dailyPreset: 'upacara_petugas',
                            skenario: '21',
                            jenisUpacara: 'Upacara Bendera (Pelatihan Petugas Upacara)',
                            judul: 'BIMBINGAN DAN PELATIHAN KESIAPAN MENTAL PETUGAS UPACARA BENDERA SISWA',
                            permasalahan:
                              'Petugas upacara siswa mengalami kecemasan performa (performance anxiety), grogi saat melangkah, dan kesulitan sinkronisasi tempo pengibaran bendera merah putih.',
                            solusi:
                              'Melaksanakan gladi kotor dan gladi bersih terarah, melatih teknik visualisasi positif serta regulasi emosi, dan mendampingi kekompakan tim petugas upacara.',
                          }));
                        }}
                        className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg text-[10.5px] font-bold text-red-950 transition-colors cursor-pointer"
                      >
                        ⭐ Petugas Upacara
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                      Pilihan Jenis Upacara
                    </label>
                    <select
                      value={inputs.jenisUpacara || 'Upacara Bendera Rutin Hari Senin'}
                      onChange={(e) => setInputs((prev) => ({ ...prev, jenisUpacara: e.target.value }))}
                      className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white font-medium text-gray-900 cursor-pointer"
                    >
                      <option value="Upacara Bendera Rutin Hari Senin">Upacara Bendera Rutin Hari Senin</option>
                      <option value="Upacara Peringatan Hari Kemerdekaan RI (17 Agustus)">Upacara Peringatan Hari Kemerdekaan RI (17 Agustus)</option>
                      <option value="Upacara Peringatan Hari Pahlawan (10 November)">Upacara Peringatan Hari Pahlawan (10 November)</option>
                      <option value="Upacara Peringatan Hari Sumpah Pemuda (28 Oktober)">Upacara Peringatan Hari Sumpah Pemuda (28 Oktober)</option>
                      <option value="Upacara Peringatan Hari Kesaktian Pancasila (1 Oktober)">Upacara Peringatan Hari Kesaktian Pancasila (1 Oktober)</option>
                      <option value="Upacara Peringatan Hari Pendidikan Nasional (2 Mei)">Upacara Peringatan Hari Pendidikan Nasional (2 Mei)</option>
                      <option value="Upacara Peringatan Hari Lahir Pancasila (1 Juni)">Upacara Peringatan Hari Lahir Pancasila (1 Juni)</option>
                      <option value="Upacara Peringatan Hari Santri Nasional">Upacara Peringatan Hari Santri Nasional</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Peran Wali Asuh
                      </label>
                      <input
                        type="text"
                        value={inputs.peranWaliAsuhUpacara ?? 'Pendamping dan Pengawas Barisan Peleton Siswa Asrama'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, peranWaliAsuhUpacara: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Pembina Upacara
                      </label>
                      <input
                        type="text"
                        value={inputs.pembinaUpacara ?? 'Kepala Sekolah / Direktur Sekolah Rakyat Terintegrasi 31 Palembang'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, pembinaUpacara: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Lokasi Upacara
                      </label>
                      <input
                        type="text"
                        value={inputs.lokasiUpacara ?? 'Lapangan Utama Sekolah Rakyat Terintegrasi 31 Palembang'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, lokasiUpacara: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Inti Amanat / Nilai Karakter
                      </label>
                      <input
                        type="text"
                        value={inputs.amanatUpacara ?? 'Penanaman Nilai Nasionalisme, Integritas, Kedisiplinan, dan Semangat Belajar Siswa'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, amanatUpacara: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Peserta Upacara
                      </label>
                      <input
                        type="text"
                        value={inputs.jumlahPesertaUpacara ?? 'Seluruh Siswa Asrama, Dewan Guru, dan Tenaga Kependidikan'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, jumlahPesertaUpacara: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Catatan Ketertiban & P3K
                      </label>
                      <input
                        type="text"
                        value={inputs.catatanKedisiplinanUpacara ?? 'Barisan tertib, atribut lengkap, 1 siswa ditangani di pos P3K'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, catatanKedisiplinanUpacara: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleApplyAndGenerate('Upacara Bendera')}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-red-100" />
                      <span>Terapkan & Susun Laporan Upacara</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 2. FITUR KUNJUNGAN ORANG TUA, KONSULTASI & KESEHATAN ANAK */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.aktifFiturKunjungan
                  ? 'bg-emerald-50/60 border-emerald-300 shadow-xs'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.aktifFiturKunjungan
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-gray-900">
                        2. Kunjungan Orang Tua, Konsultasi & Kesehatan Anak
                      </span>
                      <span
                        className={`text-[9.5px] font-extrabold px-2 py-0.5 rounded-full ${
                          inputs.aktifFiturKunjungan
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {inputs.aktifFiturKunjungan ? 'ON (Aktif)' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Data besuk orang tua, konsultasi pola asuh, penanganan UKS & penjelasan intervensi Peksos
                    </p>
                  </div>
                </div>

                {/* Switch ON / OFF */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturKunjungan)}
                  onClick={() => {
                    const nextVal = !inputs.aktifFiturKunjungan;
                    setInputs((prev) => ({
                      ...prev,
                      aktifFiturKunjungan: nextVal,
                    }));
                    onShowToast(
                      nextVal
                        ? 'Fitur Kunjungan Ortu & Kesehatan Anak diaktifkan (ON)'
                        : 'Fitur Kunjungan Ortu & Kesehatan Anak dinonaktifkan (OFF)',
                      nextVal ? 'success' : 'info'
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.aktifFiturKunjungan ? 'bg-emerald-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.aktifFiturKunjungan ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Detail Variabel Kunjungan Ortu & Kesehatan (Hanya muncul saat ON) */}
              {inputs.aktifFiturKunjungan && (
                <div className="p-3.5 pt-2 border-t border-emerald-200/80 space-y-3 text-xs bg-white/80">
                  {/* Preset Cepat */}
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '3',
                          aktifFiturKunjungan: true,
                          dailyPreset: 'kunjungan_ortu',
                          skenario: '20',
                          subTopikKeluargaKesehatan: 'kunjungan',
                          judul: 'KUNJUNGAN ORANG TUA DAN KONSULTASI PERKEMBANGAN ADAPTASI PESERTA DIDIK',
                          permasalahan:
                            'Orang tua berkunjung ke asrama untuk mengetahui perkembangan belajar dan penyesuaian perilaku anak, di mana siswa sempat mengalami kecemasan perpisahan (separation anxiety) dan perbedaan persepsi pola asuh antara keluarga dan asrama.',
                          solusi:
                            'Melaksanakan bimbingan kasus keluarga (Family Casework & Mediation), memaparkan catatan perkembangan anak secara objektif dengan pendekatan Person-in-Environment (PIE), serta menyepakati komitmen pola asuh kolaboratif (Parenting Alignment) demi kenyamanan anak di Sekolah Rakyat.',
                        }));
                        setActiveKeluargaTab('kunjungan');
                      }}
                      className="p-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg text-[10.5px] font-bold text-emerald-950 cursor-pointer"
                    >
                      👨‍👩‍👧 Kunjungan Ortu
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '2',
                          aktifFiturKunjungan: true,
                          dailyPreset: 'kesehatan_anak',
                          skenario: '22',
                          subTopikKeluargaKesehatan: 'kesehatan',
                          judul: 'PENDAMPINGAN DAN PEMANTAUAN KESEHATAN SERTA PERAWATAN DIRI PESERTA DIDIK',
                          permasalahan:
                            'Siswa asrama mengalami keluhan kesehatan fisik (demam subfebris/pusing/kelelahan psikosomatis) serta membutuhkan penanganan UKS dan pembiasaan hidup bersih dan sehat.',
                          solusi:
                            'Memberikan pertolongan pertama dan observasi di ruang UKS, menerapkan intervensi dukungan biopsikososial (Biopsychosocial Support & Health Advocacy), berkoordinasi dengan tenaga medis/Puskesmas, serta mengedukasi Pola Hidup Bersih dan Sehat (PHBS).',
                        }));
                        setActiveKeluargaTab('kesehatan');
                      }}
                      className="p-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-[10.5px] font-bold text-blue-950 cursor-pointer"
                    >
                      🩺 Kesehatan Siswa
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '3',
                          aktifFiturKunjungan: true,
                          dailyPreset: 'konsultasi_perkembangan',
                          skenario: '21',
                          subTopikKeluargaKesehatan: 'konsultasi',
                          judul: 'KONSULTASI PERKEMBANGAN AKADEMIK, KEMANDIRIAN, DAN KARAKTER ANAK BERSAMA ORANG TUA',
                          permasalahan:
                            'Dibutuhkan penyelarasan evaluasi perkembangan belajar, kemandirian harian (ADL), serta dinamika emosional anak antara lingkungan asrama dan ekspektasi orang tua siswa.',
                          solusi:
                            'Mengadakan sesi konsultasi tatap muka menggunakan teknik komunikasi terapeutik OARS, memaparkan rekam jejak pengasuhan, menyusun kontrak perilaku bersama (Behavioral Contract), dan merumuskan rencana tindak lanjut pengasuhan terintegrasi.',
                        }));
                        setActiveKeluargaTab('konsultasi');
                      }}
                      className="p-1.5 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg text-[10.5px] font-bold text-teal-950 cursor-pointer"
                    >
                      🤝 Pola Asuh
                    </button>
                  </div>

                  {/* Sub-tabs */}
                  <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKeluargaTab('kunjungan');
                        setInputs((p) => ({ ...p, subTopikKeluargaKesehatan: 'kunjungan' }));
                      }}
                      className={`flex-1 py-1 px-2 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        activeKeluargaTab === 'kunjungan' ? 'bg-emerald-600 text-white' : 'text-gray-700'
                      }`}
                    >
                      👨‍👩‍👧 Kunjungan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKeluargaTab('konsultasi');
                        setInputs((p) => ({ ...p, subTopikKeluargaKesehatan: 'konsultasi' }));
                      }}
                      className={`flex-1 py-1 px-2 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        activeKeluargaTab === 'konsultasi' ? 'bg-teal-600 text-white' : 'text-gray-700'
                      }`}
                    >
                      🤝 Konsultasi
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveKeluargaTab('kesehatan');
                        setInputs((p) => ({ ...p, subTopikKeluargaKesehatan: 'kesehatan' }));
                      }}
                      className={`flex-1 py-1 px-2 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        activeKeluargaTab === 'kesehatan' ? 'bg-blue-600 text-white' : 'text-gray-700'
                      }`}
                    >
                      🩺 Kesehatan
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveKeluargaTab('intervensi')}
                      className={`flex-1 py-1 px-2 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        activeKeluargaTab === 'intervensi' ? 'bg-indigo-600 text-white' : 'text-gray-700'
                      }`}
                    >
                      🧠 Teori Peksos
                    </button>
                  </div>

                  {activeKeluargaTab === 'kunjungan' && (
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                            Nama Orang Tua / Wali
                          </label>
                          <input
                            type="text"
                            value={inputs.namaOrangTuaWali ?? 'Bpk. Hendra & Ibu Suryani'}
                            onChange={(e) => setInputs((prev) => ({ ...prev, namaOrangTuaWali: e.target.value }))}
                            className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                            Hubungan Keluarga
                          </label>
                          <select
                            value={inputs.hubunganKeluarga ?? 'Orang Tua Kandung'}
                            onChange={(e) => setInputs((prev) => ({ ...prev, hubunganKeluarga: e.target.value }))}
                            className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white cursor-pointer"
                          >
                            <option value="Orang Tua Kandung">Orang Tua Kandung</option>
                            <option value="Wali Murid Resmi">Wali Murid Resmi</option>
                            <option value="Kakek / Nenek">Kakek / Nenek</option>
                            <option value="Paman / Bibi">Paman / Bibi</option>
                            <option value="Kerabat Keluarga">Kerabat Keluarga</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Waktu & Sesi Kunjungan
                        </label>
                        <input
                          type="text"
                          value={inputs.waktuKunjungan ?? 'Minggu, 10.00 - 12.30 WIB (Jam Kunjung Resmi)'}
                          onChange={(e) => setInputs((prev) => ({ ...prev, waktuKunjungan: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Catatan Observasi Interaksi & Respon Anak
                        </label>
                        <textarea
                          rows={2}
                          value={
                            inputs.catatanObservasiKeluarga ??
                            'Interaksi berlangsung hangat dan penuh keharuan. Siswa antusias menceritakan prestasinya di asrama, kecemasan perpisahan berangsur menurun.'
                          }
                          onChange={(e) => setInputs((prev) => ({ ...prev, catatanObservasiKeluarga: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>
                  )}

                  {activeKeluargaTab === 'konsultasi' && (
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Fokus Konsultasi Perkembangan (Akademik, ADL & Karakter)
                        </label>
                        <textarea
                          rows={2}
                          value={
                            inputs.fokusKonsultasiPerkembangan ??
                            'Kemandirian ibadah, kedisiplinan belajar malam, adaptasi pertemanan asrama, dan regulasi rindu keluarga.'
                          }
                          onChange={(e) => setInputs((prev) => ({ ...prev, fokusKonsultasiPerkembangan: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Kesepakatan Pola Asuh & Komitmen Keluarga (Parenting Alignment)
                        </label>
                        <textarea
                          rows={2}
                          value={
                            inputs.kesepakatanPolaAsuh ??
                            'Orang tua mendukung pembatasan gawai saat di rumah, memperkuat motivasi belajar anak, dan konsisten mematuhi jam kunjung asrama.'
                          }
                          onChange={(e) => setInputs((prev) => ({ ...prev, kesepakatanPolaAsuh: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>
                  )}

                  {activeKeluargaTab === 'kesehatan' && (
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Keluhan Kesehatan / Gejala Fisik Anak
                        </label>
                        <textarea
                          rows={2}
                          value={
                            inputs.keluhanKesehatanAnak ??
                            'Demam subfebris (38.1°C), pusing kepala, dan rasa lesu akibat kelelahan aktivitas belajar.'
                          }
                          onChange={(e) => setInputs((prev) => ({ ...prev, keluhanKesehatanAnak: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Tindakan Penanganan Awal UKS / P3K
                        </label>
                        <textarea
                          rows={2}
                          value={
                            inputs.tindakanKesehatanAwal ??
                            'Istirahat di ruang isolasi UKS, kompres hangat, pemberian paracetamol sesuai SOP medis, dan pemenuhan hidrasi air putih hangat.'
                          }
                          onChange={(e) => setInputs((prev) => ({ ...prev, tindakanKesehatanAwal: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                            Fasilitas Rujukan Medis
                          </label>
                          <input
                            type="text"
                            value={inputs.fasilitasKesehatanRujukan ?? 'Klinik Pratama / UKS Asrama Sekolah Rakyat Kemensos RI'}
                            onChange={(e) => setInputs((prev) => ({ ...prev, fasilitasKesehatanRujukan: e.target.value }))}
                            className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                            Status Kondisi Anak
                          </label>
                          <select
                            value={inputs.statusKondisiAnak ?? 'Istirahat Tirah Baring di UKS (Dalam Observasi Berkala)'}
                            onChange={(e) => setInputs((prev) => ({ ...prev, statusKondisiAnak: e.target.value }))}
                            className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white cursor-pointer"
                          >
                            <option value="Istirahat Tirah Baring di UKS (Dalam Observasi Berkala)">
                              Istirahat Tirah Baring di UKS
                            </option>
                            <option value="Rawat Jalan & Observasi di Kamar Asrama">
                              Rawat Jalan di Kamar Asrama
                            </option>
                            <option value="Dirujuk ke Puskesmas Pembantu / RSUD Terdekat">
                              Dirujuk ke Puskesmas / RSUD
                            </option>
                            <option value="Kondisi Membaik / Sembuh & Kembali Beraktivitas">
                              Sembuh & Kembali Beraktivitas
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeKeluargaTab === 'intervensi' && (
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Metode Intervensi Pekerjaan Sosial (Peksos)
                        </label>
                        <select
                          value={inputs.metodeIntervensiPeksos ?? 'Family Casework & Mediation'}
                          onChange={(e) => {
                            const val = e.target.value;
                            const matchedGuide = PEKSOS_INTERVENTION_GUIDES.find((g) => g.nama === val);
                            setInputs((prev) => ({
                              ...prev,
                              metodeIntervensiPeksos: val,
                              penjelasanIntervensiPeksos: matchedGuide
                                ? `${matchedGuide.definisiTeori} Tujuan intervensi: ${matchedGuide.tujuanUtama}. Langkah praktis: ${matchedGuide.langkahPraktis.join(' ')}`
                                : prev.penjelasanIntervensiPeksos,
                            }));
                          }}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white cursor-pointer font-semibold"
                        >
                          {PEKSOS_INTERVENTION_GUIDES.map((g) => (
                            <option key={g.id} value={g.nama}>
                              {g.singkatan} - {g.nama}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                          Penjelasan Intervensi Peksos (Teori & Langkah Praktis)
                        </label>
                        <textarea
                          rows={3}
                          value={inputs.penjelasanIntervensiPeksos ?? ''}
                          onChange={(e) => setInputs((prev) => ({ ...prev, penjelasanIntervensiPeksos: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>

                      {/* Collapsible Panduan Teori Lengkap */}
                      <button
                        type="button"
                        onClick={() => setShowPeksosGuide(!showPeksosGuide)}
                        className="w-full py-1.5 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 rounded-xl font-bold text-[11px] flex items-center justify-between cursor-pointer border border-indigo-200"
                      >
                        <span className="flex items-center gap-1.5">
                          <BookOpenCheck className="w-3.5 h-3.5 text-indigo-600" />
                          Baca Panduan 5 Teori Intervensi Peksos & Studi Kasus
                        </span>
                        {showPeksosGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      {showPeksosGuide && (
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2.5">
                          <div className="flex flex-wrap gap-1">
                            {PEKSOS_INTERVENTION_GUIDES.map((g, idx) => (
                              <button
                                key={g.id}
                                type="button"
                                onClick={() => setSelectedGuideIndex(idx)}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${
                                  selectedGuideIndex === idx
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-white border border-gray-200 text-gray-700'
                                }`}
                              >
                                {g.singkatan}
                              </button>
                            ))}
                          </div>
                          {(() => {
                            const g = PEKSOS_INTERVENTION_GUIDES[selectedGuideIndex] || PEKSOS_INTERVENTION_GUIDES[0];
                            return (
                              <div className="space-y-1.5 text-[11px]">
                                <p className="font-bold text-emerald-950">{g.nama}</p>
                                <p className="text-gray-700">{g.definisiTeori}</p>
                                <div className="space-y-1 pt-1">
                                  {g.langkahPraktis.map((st, i) => (
                                    <div key={i} className="bg-white p-1.5 rounded border border-gray-200 text-gray-800">
                                      {st}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleApplyAndGenerate('Kunjungan & Kesehatan')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-100" />
                      <span>Terapkan & Susun Laporan Peksos</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 3. FITUR SURAT TUGAS PIMPINAN / DIREKTUR (RHK 6) */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.sertakanDetailSuratTugas
                  ? 'bg-indigo-50/60 border-indigo-300 shadow-xs'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.sertakanDetailSuratTugas
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <FileSignature className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-gray-900">
                        3. Detail Surat Tugas Direktur / Pimpinan (RHK 6)
                      </span>
                      <span
                        className={`text-[9.5px] font-extrabold px-2 py-0.5 rounded-full ${
                          inputs.sertakanDetailSuratTugas
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {inputs.sertakanDetailSuratTugas ? 'ON (Aktif)' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Nomor Surat Tugas, Tanggal ST, Pemberi Tugas & Dasar Pelaksanaan Penugasan
                    </p>
                  </div>
                </div>

                {/* Switch ON / OFF */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.sertakanDetailSuratTugas)}
                  onClick={() => {
                    const nextVal = !inputs.sertakanDetailSuratTugas;
                    setInputs((prev) => ({
                      ...prev,
                      sertakanDetailSuratTugas: nextVal,
                    }));
                    onShowToast(
                      nextVal
                        ? 'Fitur Detail Surat Tugas diaktifkan (ON)'
                        : 'Fitur Detail Surat Tugas dinonaktifkan (OFF)',
                      nextVal ? 'success' : 'info'
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.sertakanDetailSuratTugas ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.sertakanDetailSuratTugas ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Detail Input Surat Tugas (Hanya muncul saat ON) */}
              {inputs.sertakanDetailSuratTugas && (
                <div className="p-3.5 pt-2 border-t border-indigo-200/80 space-y-2.5 text-xs bg-white/80">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '6',
                          sertakanDetailSuratTugas: true,
                          jenisPenugasan: 'pelatihan',
                          judul: 'PELATIHAN PENINGKATAN KAPASITAS PENGASUHAN DAN KESEJAHTERAAN SOSIAL',
                          permasalahan:
                            'Adanya penugasan resmi dari Direktur / Pimpinan untuk mengikuti Pelatihan Peningkatan Kapasitas Layanan Pengasuhan dan Kesejahteraan Sosial Peserta Didik.',
                          solusi:
                            'Mengikuti seluruh rangkaian sesi pelatihan secara aktif, menyusun resume materi, menerapkan modul pengasuhan terbaru, serta menyusun rencana aksi pengimbasan (cascade training) di lingkungan Sekolah Rakyat.',
                        }));
                      }}
                      className="p-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-[10.5px] font-bold text-indigo-950 cursor-pointer"
                    >
                      🎓 Penugasan Diklat
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '6',
                          sertakanDetailSuratTugas: true,
                          jenisPenugasan: 'operasional',
                          judul: 'PERGANTIAN TUGAS OPERASIONAL DAN SHIFT PIKET PENGASUHAN ASRAMA',
                          permasalahan:
                            'Penugasan pergantian tugas operasional dan shift piket pengasuhan asrama secara mendadak akibat berhalangannya petugas utama demi menjaga kontinuitas layanan dan keamanan peserta didik.',
                          solusi:
                            'Melaksanakan serah terima tugas (handover) operasional secara cermat, mengendalikan pengawasan penuh kegiatan asrama, serta mencatat logbook aktivitas layanan siswa selama masa pergantian tugas.',
                        }));
                      }}
                      className="p-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-[10.5px] font-bold text-indigo-950 cursor-pointer"
                    >
                      🔄 Piket Operasional
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '6',
                          sertakanDetailSuratTugas: true,
                          jenisPenugasan: 'mpls',
                          judul: 'PENDAMPINGAN KEGIATAN MASA PENGENALAN LINGKUNGAN SEKOLAH (MPLS) DAN ORIENTASI ASRAMA',
                          permasalahan:
                            'Penugasan khusus dari Direktur/Pimpinan sebagai Tim Panitia dan Pendamping Kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) dan Orientasi Kehidupan Asrama bagi Peserta Didik Baru.',
                          solusi:
                            'Mendampingi siswa baru dalam pengenalan tata tertib, fasilitas asrama, simulasi rutinitas harian, serta melaksanakan pendampingan awal cegah homesickness dan adaptasi psikososial.',
                        }));
                      }}
                      className="p-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-[10.5px] font-bold text-indigo-950 cursor-pointer"
                    >
                      🏫 Panitia MPLS
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const dronePreset = DAILY_PRESETS.tpl_rhk6_drone_sentra_lengkap;
                        setInputs((prev) => ({
                          ...prev,
                          rhk: '6',
                          dailyPreset: 'tpl_rhk6_drone_sentra_lengkap',
                          skenario: '',
                          sertakanDetailSuratTugas: true,
                          jenisPenugasan: 'drone',
                          pemberiTugas: 'Kepala Sekolah',
                          judul: getOfficialRhkTitle('6', dronePreset?.judul),
                          subJudulPermasalahan:
                            'Surat Tugas Kepala Sekolah: Penerbangan Drone, Penyiapan Pesawat & Pengawasan Sentra Budi Perkasa (Shoot Orbit & Tahapan Cinematik)',
                          permasalahan:
                            dronePreset?.permasalahan ||
                            'Penugasan resmi Kepala Sekolah untuk penerbangan drone, pengawasan penyiapan pesawat drone, serta pengawasan lingkungan Sentra Budi Perkasa mulai dari Shoot Orbit hingga tahapan cinematik.',
                          solusi:
                            dronePreset?.solusi ||
                            'Melaksanakan pengawasan pra-terbang pesawat drone, Shoot Orbit 360°, serta 6 tahapan cinematik di lingkungan Sentra Budi Perkasa dan melaporkannya kepada Kepala Sekolah.',
                          tahapanIntervensiPeksos: dronePreset?.mekanisme
                            ? dronePreset.mekanisme.join('\n')
                            : prev.tahapanIntervensiPeksos,
                        }));
                        handleApplyAndGenerate('Surat Tugas Drone Sentra Budi Perkasa');
                      }}
                      className="p-1.5 bg-sky-50 hover:bg-sky-100 border border-sky-300 rounded-lg text-[10.5px] font-bold text-sky-950 cursor-pointer"
                    >
                      🚁 Drone Sentra Budi Perkasa
                    </button>
                  </div>

                  <div>
                    <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                      Nomor Surat Tugas Penugasan
                    </label>
                    <input
                      type="text"
                      value={inputs.nomorSuratTugas ?? ''}
                      onChange={(e) => setInputs((prev) => ({ ...prev, nomorSuratTugas: e.target.value }))}
                      placeholder="misal: ST-088/SRT.31/PLM/08/2026"
                      className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Tanggal Surat Tugas
                      </label>
                      <input
                        type="text"
                        value={inputs.tanggalSuratTugas ?? ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, tanggalSuratTugas: e.target.value }))}
                        placeholder="misal: 10 Agustus 2026"
                        className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-semibold text-gray-800 mb-0.5">
                        Pemberi Tugas / Atasan
                      </label>
                      <input
                        type="text"
                        value={inputs.pemberiTugas ?? ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, pemberiTugas: e.target.value }))}
                        placeholder="Direktur Sekolah Rakyat Terintegrasi 31"
                        className="w-full text-xs p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleApplyAndGenerate('Surat Tugas')}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-100" />
                      <span>Terapkan & Susun Laporan Surat Tugas</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 4. FITUR VARIABEL MODUL PELATIHAN PUSDIKLATBANGPROF */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.aktifFiturPelatihan
                  ? 'bg-purple-50/60 border-purple-300 shadow-xs'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.aktifFiturPelatihan
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-gray-900">
                        4. Variabel Modul Pelatihan Pusdiklatbangprof
                      </span>
                      <span
                        className={`text-[9.5px] font-extrabold px-2 py-0.5 rounded-full ${
                          inputs.aktifFiturPelatihan
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {inputs.aktifFiturPelatihan ? 'ON (Aktif)' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Pilihan modul diklat Kemensos, alokasi JP, metode FGD, penyelenggara & rencana aksi
                    </p>
                  </div>
                </div>

                {/* Switch ON / OFF */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturPelatihan)}
                  onClick={() => {
                    const nextVal = !inputs.aktifFiturPelatihan;
                    setInputs((prev) => ({
                      ...prev,
                      aktifFiturPelatihan: nextVal,
                      ...(nextVal ? { sertakanDetailSuratTugas: true, rhk: '6', jenisPenugasan: 'pelatihan' } : {}),
                    }));
                    onShowToast(
                      nextVal
                        ? 'Fitur Variabel Modul Pelatihan diaktifkan (ON)'
                        : 'Fitur Variabel Modul Pelatihan dinonaktifkan (OFF)',
                      nextVal ? 'success' : 'info'
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.aktifFiturPelatihan ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.aktifFiturPelatihan ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Detail Variabel Modul Pelatihan (Hanya muncul saat ON) */}
              {inputs.aktifFiturPelatihan && (
                <div className="p-3.5 pt-2 border-t border-purple-200/80 space-y-2.5 text-xs bg-white/80">
                  <div>
                    <label className="block text-[10.5px] font-bold text-gray-800 mb-1">
                      Pilih Modul Pelatihan Resmi Pusdiklatbangprof Kemensos:
                    </label>
                    <select
                      value={inputs.modulPelatihan || ''}
                      onChange={(e) => {
                        const modKey = e.target.value;
                        if (modKey && TRAINING_MODULES[modKey]) {
                          const mod = TRAINING_MODULES[modKey];
                          setInputs((prev) => ({
                            ...prev,
                            rhk: '6',
                            aktifFiturPelatihan: true,
                            sertakanDetailSuratTugas: true,
                            jenisPenugasan: 'pelatihan',
                            modulPelatihan: mod.id,
                            namaPelatihan: mod.namaModul,
                            durasiPelatihan: mod.durasi,
                            metodePelatihan: mod.metode,
                            penyelenggaraPelatihan: mod.penyelenggara,
                            fasilitatorPelatihan: mod.fasilitator,
                            rencanaAksiPelatihan: mod.saranTindakLanjut,
                            judul: mod.judulLaporan,
                            permasalahan: mod.permasalahan,
                            solusi: mod.solusi,
                          }));
                        }
                      }}
                      className="w-full text-xs p-1.5 border border-purple-300 rounded-lg bg-white text-gray-900 font-semibold cursor-pointer"
                    >
                      <option value="">-- Pilih Modul Pelatihan Pusdiklatbangprof Kemensos --</option>
                      <option value="pencatatan_pelaporan">📋 Modul 7: Pencatatan & Pelaporan Kasus (5W+1H & Satgas SR)</option>
                      <option value="self_care">🛡️ Modul 7: Self-Care Pengasuh & Pencegahan Burnout (Agenda 30-60-90 Hari)</option>
                      <option value="helping_skills">🤝 Modul 7: Helping Skills & Komunikasi Empatik OARS (Active Listening)</option>
                      <option value="problem_solving">🧩 Modul 7: Pemecahan Masalah Partisipatif (Problem Solving Anak)</option>
                      <option value="modifikasi_perilaku">📈 Modul 5: Modifikasi Perilaku & Analisis ABC (Token Economy)</option>
                      <option value="pfa_trauma">🩺 Modul Khusus: Psychological First Aid (PFA) & Sensitif Trauma</option>
                      <option value="monitoring_adl">📊 Modul Instrumen: Monitoring Kemandirian Harian (ADL) Lampiran 4</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-700 mb-0.5">
                        Alokasi Waktu / Durasi
                      </label>
                      <input
                        type="text"
                        value={inputs.durasiPelatihan ?? '2 JP (2 x 45 Menit = 90 Menit)'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, durasiPelatihan: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-gray-700 mb-0.5">
                        Metode & Model Pembelajaran
                      </label>
                      <input
                        type="text"
                        value={inputs.metodePelatihan ?? 'FGD & Ceramah Interaktif'}
                        onChange={(e) => setInputs((prev) => ({ ...prev, metodePelatihan: e.target.value }))}
                        className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-700 mb-0.5">
                      Instansi Penyelenggara & Fasilitator
                    </label>
                    <input
                      type="text"
                      value={
                        inputs.penyelenggaraPelatihan ??
                        'Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi (Pusdiklatbangprof) Kemensos RI 2026'
                      }
                      onChange={(e) => setInputs((prev) => ({ ...prev, penyelenggaraPelatihan: e.target.value }))}
                      className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-gray-700 mb-0.5">
                      Rencana Pengimbasan & Tindak Lanjut Pasca-Diklat
                    </label>
                    <textarea
                      rows={2}
                      value={inputs.rencanaAksiPelatihan ?? ''}
                      onChange={(e) => setInputs((prev) => ({ ...prev, rencanaAksiPelatihan: e.target.value }))}
                      className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                    />
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleApplyAndGenerate('Modul Pelatihan')}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-purple-100" />
                      <span>Terapkan & Susun Laporan Pelatihan</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* FITUR 5: TABEL LAPORAN KEGIATAN TAMBAHAN (PER RHK & FOTO UNLIMITED) */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.aktifFiturLaporanKegiatanTambahan
                  ? 'bg-emerald-50/50 border-emerald-300 shadow-xs'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.aktifFiturLaporanKegiatanTambahan
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <TableProperties className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold text-gray-900">
                        5. Tabel Laporan Kegiatan Tambahan (Foto Unlimited)
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                          inputs.aktifFiturLaporanKegiatanTambahan
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {inputs.aktifFiturLaporanKegiatanTambahan ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Tambahan tabel Laporan Kegiatan (No, Nama Kegiatan, Foto Unlimited, Keterangan) & tanda tangan di akhir untuk setiap RHK.
                    </p>
                  </div>
                </div>

                {/* Switch ON/OFF */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturLaporanKegiatanTambahan)}
                  onClick={handleToggleLaporanKegiatanTambahan}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.aktifFiturLaporanKegiatanTambahan ? 'bg-emerald-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.aktifFiturLaporanKegiatanTambahan ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {inputs.aktifFiturLaporanKegiatanTambahan && (
                <div className="p-3.5 pt-2 border-t border-emerald-200/80 space-y-3 text-xs bg-white/85">
                  <div>
                    <span className="block text-[10.5px] font-bold text-emerald-950 mb-1.5">
                      Pilihan Laporan Tambahan Kegiatan RHK {inputs.rhk || '1'} (Klik untuk tambah baris):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentRhkPresets.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            handleAddPresetKegiatanRow(preset.namaKegiatan, preset.keterangan)
                          }
                          className="text-left px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[10.5px] font-semibold text-emerald-950 transition-colors cursor-pointer"
                        >
                          + {preset.namaKegiatan}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {kegiatanRows.map((row, idx) => (
                      <div
                        key={row.id}
                        className="p-2.5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold text-gray-800">
                            Baris #{idx + 1} · {(row.fotos || []).length} Foto
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveKegiatanRow(row.id)}
                            className="text-[10.5px] font-bold text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Hapus Baris</span>
                          </button>
                        </div>

                        <input
                          type="text"
                          value={row.namaKegiatan}
                          onChange={(e) =>
                            handleUpdateKegiatanRow(row.id, { namaKegiatan: e.target.value })
                          }
                          placeholder="Nama Kegiatan..."
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white font-semibold"
                        />

                        <textarea
                          rows={2}
                          value={row.keterangan}
                          onChange={(e) =>
                            handleUpdateKegiatanRow(row.id, { keterangan: e.target.value })
                          }
                          placeholder="Keterangan Kegiatan..."
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />

                        <div className="space-y-1.5">
                          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-bold cursor-pointer">
                            <ImagePlus className="w-3.5 h-3.5" />
                            <span>Tambah Foto (Unlimited)</span>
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
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 pt-1">
                              {row.fotos.map((src, pIdx) => (
                                <div key={pIdx} className="relative group">
                                  <img
                                    src={src}
                                    alt={`Foto ${pIdx + 1}`}
                                    className="w-full h-16 object-cover rounded-lg border border-gray-200 bg-white"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveKegiatanRowPhoto(row.id, pIdx)}
                                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                                    title="Hapus foto ini"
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

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleAddEmptyKegiatanRow}
                      className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Baris Kosong</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleApplyAndGenerate('Tabel Laporan Kegiatan Tambahan')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs shadow-2xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-100" />
                      <span>Terapkan & Susun Laporan</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* FITUR 6: RPP HARIAN TERARAH PENGASUHAN & PENDIDIKAN ANAK */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.aktifFiturRppHarian
                  ? 'bg-indigo-50/50 border-indigo-300 shadow-xs'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.aktifFiturRppHarian
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold text-gray-900">
                        6. RPP Harian Pengasuhan (Terpisah dari Lampiran)
                      </span>
                      <span className="text-[10.5px] font-bold text-indigo-700">
                        {inputs.aktifFiturRppHarian ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Menghubungkan tujuan pengasuhan dengan langkah terukur, skema tahap, brainstorming &amp; game adab sopan santun, beserta persetujuan Pengusul &amp; Kepala Sekolah.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturRppHarian)}
                  onClick={handleToggleRppHarian}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.aktifFiturRppHarian ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.aktifFiturRppHarian ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {inputs.aktifFiturRppHarian && (
                <div className="p-3.5 pt-2 border-t border-indigo-200/80 space-y-3 text-xs bg-white/85">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10.5px] font-bold text-indigo-950">
                        Pustaka {RPP_HARIAN_PRESETS.length} RPP Harian Berdasarkan RHK:
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const picked = getRandomRppPreset(inputs.rhk, inputs.rppHarianData?.presetId);
                          setInputs((prev) => ({
                            ...prev,
                            aktifFiturRppHarian: true,
                            rppHarianData: cloneRppData(picked.data),
                          }));
                          onShowToast(`RPP acak RHK ${picked.targetRhk}: "${picked.label}" diterapkan.`, 'success');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10.5px] font-semibold cursor-pointer"
                      >
                        <Shuffle className="w-3 h-3" />
                        <span>Acak dari 100 RPP</span>
                      </button>
                    </div>

                    <select
                      value={inputs.rppHarianData?.presetId || ''}
                      onChange={(e) => {
                        const found = RPP_HARIAN_PRESETS.find((item) => item.id === e.target.value);
                        if (!found) return;
                        setInputs((prev) => ({
                          ...prev,
                          aktifFiturRppHarian: true,
                          rppHarianData: cloneRppData(found.data),
                        }));
                        onShowToast(`Paket RPP "${found.label}" diterapkan.`, 'success');
                      }}
                      className="w-full p-2 text-xs border border-indigo-200 rounded-lg bg-white text-indigo-950 font-medium cursor-pointer"
                    >
                      <option value="">— Pilih dari {RPP_HARIAN_PRESETS.length} RPP Harian (RHK 1–6) —</option>
                      {['1', '2', '3', '4', '5', '6'].map((rhkNum) => (
                        <optgroup key={rhkNum} label={`RHK ${rhkNum}`}>
                          {RPP_HARIAN_PRESETS.filter((p) => p.targetRhk === rhkNum).map((preset) => (
                            <option key={preset.id} value={preset.id}>
                              [RHK {preset.targetRhk}] {preset.label} ({preset.pendekatanPembinaan})
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>

                    {/* Variabel Fleksibel Cepat */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      <div>
                        <span className="block text-[10px] font-bold text-gray-700 mb-1">
                          Variabel Durasi Sesi
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {RPP_DURASI_OPTIONS.map((opt) => {
                            const activeDur = (inputs.rppHarianData?.durasiMenit || 60) === opt.menit;
                            return (
                              <button
                                key={opt.menit}
                                type="button"
                                onClick={() => {
                                  const base =
                                    inputs.rppHarianData ||
                                    buildDefaultRppHarian(inputs.rhk || '1', getSelectedProblemSubtitle(inputs));
                                  setInputs((prev) => ({
                                    ...prev,
                                    aktifFiturRppHarian: true,
                                    rppHarianData: scaleRppDuration(base, opt.menit),
                                  }));
                                  onShowToast(`Durasi RPP disesuaikan menjadi ${opt.menit} menit.`, 'info');
                                }}
                                className={`px-2 py-1 rounded-md text-[10.5px] font-semibold border cursor-pointer ${
                                  activeDur
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-indigo-50 text-indigo-950 border-indigo-200 hover:bg-indigo-100'
                                }`}
                              >
                                {opt.menit} Menit
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-700 mb-1">
                          Variabel Pendekatan Pembinaan
                        </label>
                        <select
                          value={inputs.rppHarianData?.pendekatanPembinaan || RPP_PENDEKATAN_OPTIONS[0]}
                          onChange={(e) => {
                            const base =
                              inputs.rppHarianData ||
                              buildDefaultRppHarian(inputs.rhk || '1', getSelectedProblemSubtitle(inputs));
                            setInputs((prev) => ({
                              ...prev,
                              aktifFiturRppHarian: true,
                              rppHarianData: { ...base, pendekatanPembinaan: e.target.value },
                            }));
                          }}
                          className="w-full p-1.5 text-[11px] border border-gray-300 rounded-lg bg-white cursor-pointer"
                        >
                          {RPP_PENDEKATAN_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10.5px] font-bold text-gray-700 mb-1">
                        Nama Kepala Sekolah (Mengetahui)
                      </label>
                      <input
                        type="text"
                        value={inputs.kepsekNama || ''}
                        placeholder="Drs. Ahmad Subagio, M.Pd."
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
                        className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10.5px] font-bold text-gray-700 mb-1">
                        NIP Kepala Sekolah
                      </label>
                      <input
                        type="text"
                        value={inputs.kepsekNip || ''}
                        placeholder="197001012005011001"
                        onChange={(e) => setInputs((prev) => ({ ...prev, kepsekNip: e.target.value }))}
                        className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* FITUR 7: ICE BREAKING & PENYEGAR SUASANA KEGIATAN */}
            <div
              className={`rounded-2xl border transition-all overflow-hidden ${
                inputs.aktifFiturIceBreaking
                  ? 'bg-amber-50/50 border-amber-300 shadow-xs'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      inputs.aktifFiturIceBreaking
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <Smile className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold text-gray-900">
                        7. Ice Breaking &amp; Penyegar Suasana ({ICE_BREAKING_PRESETS.length} Pilihan)
                      </span>
                      <span className="text-[10.5px] font-bold text-amber-700">
                        {inputs.aktifFiturIceBreaking ? 'ON' : 'OFF'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Menambahkan halaman panduan ice breaking pembuka/penghangat suasana lengkap dengan tujuan, alat, langkah, dan variasi seru.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturIceBreaking)}
                  onClick={() => {
                    const nextVal = !Boolean(inputs.aktifFiturIceBreaking);
                    setInputs((prev) => ({
                      ...prev,
                      aktifFiturIceBreaking: nextVal,
                      iceBreakingData:
                        prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1'),
                    }));
                    onShowToast(
                      nextVal
                        ? 'Fitur Ice Breaking diaktifkan.'
                        : 'Fitur Ice Breaking dimatikan.',
                      nextVal ? 'success' : 'info'
                    );
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inputs.aktifFiturIceBreaking ? 'bg-amber-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                      inputs.aktifFiturIceBreaking ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {inputs.aktifFiturIceBreaking && (
                <div className="p-3.5 pt-2 border-t border-amber-200/80 space-y-3 text-xs bg-white/85">
                  {(() => {
                    const activeIb =
                      inputs.iceBreakingData || buildDefaultIceBreaking(inputs.rhk || '1');
                    const patchIb = (patch: Partial<typeof activeIb>) => {
                      setInputs((prev) => ({
                        ...prev,
                        aktifFiturIceBreaking: true,
                        iceBreakingData: {
                          ...(prev.iceBreakingData || buildDefaultIceBreaking(prev.rhk || '1')),
                          ...patch,
                        },
                      }));
                    };
                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10.5px] font-bold text-amber-950">
                            Pilih atau Acak dari {ICE_BREAKING_PRESETS.length} Variasi Ice Breaking:
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const picked = getRandomIceBreakingPreset('all', activeIb.presetId);
                              setInputs((prev) => ({
                                ...prev,
                                aktifFiturIceBreaking: true,
                                iceBreakingData: cloneIceBreakingData(picked.data),
                              }));
                              onShowToast(`Ice breaking "${picked.data.judul}" diterapkan.`, 'success');
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10.5px] font-semibold cursor-pointer"
                          >
                            <Shuffle className="w-3 h-3" />
                            <span>Acak Ice Breaking</span>
                          </button>
                        </div>

                        <select
                          value={activeIb.presetId || ''}
                          onChange={(e) => {
                            const found = ICE_BREAKING_PRESETS.find((p) => p.id === e.target.value);
                            if (!found) return;
                            setInputs((prev) => ({
                              ...prev,
                              aktifFiturIceBreaking: true,
                              iceBreakingData: cloneIceBreakingData(found.data),
                            }));
                            onShowToast(`Ice breaking "${found.data.judul}" diterapkan.`, 'success');
                          }}
                          className="w-full p-2 text-xs border border-amber-200 rounded-lg bg-white text-slate-900 font-medium cursor-pointer"
                        >
                          <option value="">— Pilih dari {ICE_BREAKING_PRESETS.length} Ice Breaking —</option>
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

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <div className="sm:col-span-2">
                            <label className="block text-[10px] font-bold text-gray-700 mb-1">
                              Judul Ice Breaking
                            </label>
                            <input
                              type="text"
                              value={activeIb.judul}
                              onChange={(e) => patchIb({ judul: e.target.value })}
                              className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 mb-1">
                              Durasi
                            </label>
                            <input
                              type="text"
                              value={activeIb.durasi}
                              onChange={(e) => patchIb({ durasi: e.target.value })}
                              className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 mb-1">
                              Jumlah &amp; Sasaran Peserta
                            </label>
                            <input
                              type="text"
                              value={activeIb.jumlahPeserta}
                              onChange={(e) => patchIb({ jumlahPeserta: e.target.value })}
                              className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 mb-1">
                              Alat &amp; Bahan
                            </label>
                            <input
                              type="text"
                              value={activeIb.alatBahan}
                              onChange={(e) => patchIb({ alatBahan: e.target.value })}
                              className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-gray-700 mb-1">
                            Tujuan Suasana &amp; Manfaat
                          </label>
                          <input
                            type="text"
                            value={activeIb.tujuan}
                            onChange={(e) => patchIb({ tujuan: e.target.value })}
                            className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-gray-700 mb-1">
                            Langkah Pelaksanaan (1 langkah per baris)
                          </label>
                          <textarea
                            rows={3}
                            value={activeIb.langkahPelaksanaan.join('\n')}
                            onChange={(e) =>
                              patchIb({
                                langkahPelaksanaan: e.target.value
                                  .split('\n')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="w-full p-2 text-xs border border-gray-300 rounded-lg bg-white leading-relaxed"
                          />
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>

          {/* SECTION B: PENGATURAN SISTEM, JARINGAN & AKUN */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
              <Settings className="w-4 h-4 text-gray-600" />
              <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                Pengaturan Sistem, Jaringan & Akun
              </h4>
            </div>

            {/* User Profile Summary */}
            <div className="p-3.5 bg-blue-50/80 border border-blue-200/80 rounded-2xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
                  {inputs.nama
                    ? inputs.nama
                        .split(' ')
                        .filter(Boolean)
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()
                    : 'WA'}
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-950">
                    {inputs.nama || 'Wali Asuh (Belum Diisi)'}
                  </p>
                  <p className="text-[10.5px] text-blue-800 font-medium">
                    NIP: {inputs.nip || '-'}
                  </p>
                  <p className="text-[10px] text-blue-600 font-semibold uppercase mt-0.5">
                    Wali Asuh / Pekerja Sosial
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-full border border-blue-300 shrink-0">
                Pengguna Aktif
              </span>
            </div>

            {/* 1. Mode Jaringan / Offline */}
            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  {isActuallyOffline ? (
                    <WifiOff className="w-4 h-4 text-amber-600" />
                  ) : (
                    <Wifi className="w-4 h-4 text-emerald-600" />
                  )}
                  <span className="text-xs font-bold text-gray-900">
                    Status Jaringan: {isActuallyOffline ? 'Mode Offline' : 'Mode Online'}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500">
                  {isActuallyOffline
                    ? 'Aplikasi berjalan secara lokal tanpa koneksi internet.'
                    : 'Terhubung ke server & Google Sheets secara real-time.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setIsOfflineModalOpen(true);
                }}
                className="px-3 py-1.5 bg-white border border-gray-300 hover:border-gray-400 text-gray-800 font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0 shadow-2xs"
              >
                Atur Jaringan
              </button>
            </div>

            {/* 2. Token Akses 1 Bulan */}
            <div className="p-3.5 bg-purple-50/60 border border-purple-200/80 rounded-2xl flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-purple-700" />
                  <span className="text-xs font-bold text-purple-950">Token Akses Web 1 Bulan</span>
                </div>
                <p className="text-[11px] text-purple-800">
                  {activeTokenSession.isValid
                    ? `Sesi Token: ${activeTokenSession.code} (${getRemainingDays(
                        activeTokenSession.expiresAt || ''
                      )} hari lagi)`
                    : 'Buat dan bagikan kode token 30 hari untuk pengguna e-Kinerja.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setIsTokenManagerOpen(true);
                }}
                className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0 shadow-xs"
              >
                Kelola Token
              </button>
            </div>

            {/* 3. Unduh Word (.docx) & Google Sheets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-blue-50/60 border border-blue-200/80 rounded-2xl flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-blue-950 block">Unduh Word (.docx)</span>
                  <span className="text-[10.5px] text-blue-800">Ekspor dokumen laporan</span>
                </div>
                <button
                  type="button"
                  onClick={handleExportDocx}
                  disabled={isExportingDocx}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0 flex items-center gap-1"
                >
                  {isExportingDocx ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
                  <span>.docx</span>
                </button>
              </div>

              <div className="p-3.5 bg-emerald-50/60 border border-emerald-200/80 rounded-2xl flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-emerald-950 block">Google Sheets</span>
                  <span className="text-[10.5px] text-emerald-800">Sinkronisasi spreadsheet</span>
                </div>
                <button
                  type="button"
                  onClick={handleSaveGoogleSheet}
                  disabled={isSavingSheet}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0 flex items-center gap-1"
                >
                  {isSavingSheet ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CloudUpload className="w-3.5 h-3.5" />}
                  <span>Simpan</span>
                </button>
              </div>
            </div>

            {/* 3B. Pusat Persiapan Hak Cipta DJKI Kemenkum RI */}
            {onOpenHakCipta && (
              <div className="p-3.5 bg-slate-900 text-white rounded-2xl flex items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold block">Pusat Persiapan Hak Cipta (DJKI Kemenkum RI)</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Pilihan nama resmi aplikasi, isian e-HakCipta, Surat Pernyataan &amp; Manual Book (.docx).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenHakCipta();
                  }}
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0"
                >
                  Buka Kit Hak Cipta
                </button>
              </div>
            )}

            {/* 4. Keluar dari Akun */}
            <div className="p-3.5 bg-red-50/50 border border-red-200/70 rounded-2xl flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-red-950 block">Keluar dari Akun (Logout)</span>
                <p className="text-[11px] text-red-700">
                  Mengakhiri sesi e-Kinerja dan kembali ke halaman login utama.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  handleLogout();
                }}
                className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0 shadow-xs flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            </div>
            {/* 5. SWITCH TERSEMBUNYI — MODE ALTERNATIF JURNAL & COVER PENELITIAN */}
            {showHiddenJournalSwitch && (
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-700" />
                    <div>
                      <span className="text-xs font-extrabold text-indigo-950 block">
                        Switch Tersembunyi — Mode Alternatif Jurnal & Cover Penelitian
                      </span>
                      <span className="text-[10.5px] text-indigo-700 block">
                        Default aplikasi menggunakan Laporan Kerja Dinas Formal (Permensos RI No. 8/2022). Aktifkan opsi di bawah hanya jika membutuhkan format Jurnal/Penelitian.
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setInputs((prev) => ({
                        ...prev,
                        aktifFiturJurnalIlmiah: false,
                        tampilkanCoverPenelitian: false,
                        modeLaporanKhusus: false,
                      }));
                      try {
                        localStorage.removeItem('peksos_hidden_journal_unlocked');
                      } catch {}
                      setShowHiddenJournalSwitch(false);
                      onShowToast('Dikembalikan ke Mode Laporan Kerja Formal (Permensos 8/2022).', 'info');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-indigo-800 hover:bg-indigo-100 text-[10.5px] font-bold cursor-pointer shrink-0"
                  >
                    Tutup & Kunci Mode Formal
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = !Boolean(inputs.aktifFiturJurnalIlmiah);
                      setInputs((prev) => ({
                        ...prev,
                        aktifFiturJurnalIlmiah: nextVal,
                        ...(nextVal ? { tampilkanCoverPenelitian: true } : {}),
                      }));
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      inputs.aktifFiturJurnalIlmiah
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'bg-white border-gray-200 text-gray-800'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">Jurnal Ilmiah (APA)</span>
                    <span className="text-[10px] opacity-80">
                      {inputs.aktifFiturJurnalIlmiah ? 'Status: AKTIF' : 'Status: OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setInputs((prev) => ({
                        ...prev,
                        tampilkanCoverPenelitian: !Boolean(prev.tampilkanCoverPenelitian),
                      }))
                    }
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      inputs.tampilkanCoverPenelitian
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-gray-200 text-gray-800'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">Cover & Daftar Isi</span>
                    <span className="text-[10px] opacity-80">
                      {inputs.tampilkanCoverPenelitian ? 'Status: AKTIF' : 'Status: OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setInputs((prev) => ({
                        ...prev,
                        modeLaporanKhusus: !Boolean(prev.modeLaporanKhusus),
                      }))
                    }
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      inputs.modeLaporanKhusus
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-gray-200 text-gray-800'
                    }`}
                  >
                    <span className="text-[11px] font-bold block">Format Khusus A–G</span>
                    <span className="text-[10px] opacity-80">
                      {inputs.modeLaporanKhusus ? 'Status: AKTIF' : 'Default: Formal I–V'}
                    </span>
                  </button>
                </div>

                {(inputs.aktifFiturJurnalIlmiah || inputs.tampilkanCoverPenelitian || inputs.modeLaporanKhusus) && (
                  <div className="space-y-2 pt-1 border-t border-indigo-200/70">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-700 mb-0.5">
                          Gaya Cover Penelitian
                        </label>
                        <select
                          value={inputs.gayaCoverPenelitian || 'penelitian_resmi'}
                          onChange={(e) =>
                            setInputs((prev) => ({
                              ...prev,
                              gayaCoverPenelitian: e.target.value as ReportInputs['gayaCoverPenelitian']
                            }))
                          }
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white font-semibold"
                        >
                          <option value="penelitian_resmi">Cover Penelitian & Kajian Ilmiah Resmi</option>
                          <option value="akademis_modern">Cover Karya Tulis Ilmiah Modern</option>
                          <option value="kedinasan_klasik">Cover Naskah Dinas Bingkai Ganda</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-700 mb-0.5">
                          Identitas Terbitan Jurnal
                        </label>
                        <input
                          type="text"
                          value={
                            inputs.namaJurnalIlmiah ??
                            'Jurnal Praktik Pekerjaan Sosial & Pengasuhan Terintegrasi — Vol. 4 No. 2 Tahun 2026'
                          }
                          onChange={(e) => setInputs((prev) => ({ ...prev, namaJurnalIlmiah: e.target.value }))}
                          className="w-full text-[11px] p-1.5 border border-gray-300 rounded-lg bg-white"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleApplyAndGenerate('Mode Alternatif Jurnal')}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Terapkan & Susun Mode Jurnal</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              const next = !showHiddenJournalSwitch;
              setShowHiddenJournalSwitch(next);
              try {
                if (next) {
                  localStorage.setItem('peksos_hidden_journal_unlocked', 'true');
                } else {
                  localStorage.removeItem('peksos_hidden_journal_unlocked');
                }
              } catch {}
              onShowToast(
                next
                  ? 'Switch tersembunyi Mode Jurnal & Cover Penelitian dibuka.'
                  : 'Switch tersembunyi Mode Jurnal disembunyikan.',
                'info'
              );
            }}
            className="text-[10.5px] text-gray-500 hover:text-gray-700 font-medium cursor-pointer select-none"
            title="e-Kinerja SRT 31 Palembang"
          >
            e-Kinerja SRT 31 Palembang v2.6
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
          >
            Selesai & Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
