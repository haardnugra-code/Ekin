import React, { useState } from 'react';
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
  RotateCcw
} from 'lucide-react';
import { ReportInputs, RppHarianData, RppSkemaStage, RppStepItem } from '../types';
import { RPP_HARIAN_PRESETS, buildDefaultRppHarian } from '../data/rppHarianPresets';
import { getSelectedProblemSubtitle } from '../utils/laporanKegiatanTambahan';

interface RppHarianEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputs: ReportInputs;
  setInputs: React.Dispatch<React.SetStateAction<ReportInputs>>;
  showToast?: (message: string, type?: 'success' | 'error' | 'info') => void;
}

type RppModalTab = 'ringkasan' | 'skema_langkah' | 'brainstorming_game' | 'persetujuan';

export const RppHarianEditorModal: React.FC<RppHarianEditorModalProps> = ({
  isOpen,
  onClose,
  inputs,
  setInputs,
  showToast
}) => {
  const [activeTab, setActiveTab] = useState<RppModalTab>('ringkasan');

  if (!isOpen) return null;

  const rpp: RppHarianData =
    inputs.rppHarianData ||
    buildDefaultRppHarian(inputs.rhk || '1', getSelectedProblemSubtitle(inputs));

  const updateRpp = (updater: (cur: RppHarianData) => RppHarianData) => {
    setInputs((prev) => {
      const current =
        prev.rppHarianData ||
        buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev));
      return {
        ...prev,
        aktifFiturRppHarian: true,
        rppHarianData: updater(current)
      };
    });
  };

  const handleApplyPreset = (presetId: string) => {
    const found = RPP_HARIAN_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setInputs((prev) => ({
      ...prev,
      aktifFiturRppHarian: true,
      rppHarianData: {
        ...found.data,
        skemaTahapan: found.data.skemaTahapan.map((s) => ({ ...s })),
        langkahKegiatan: found.data.langkahKegiatan.map((l) => ({ ...l })),
        brainstormingPemantik: [...found.data.brainstormingPemantik],
        brainstormingPoinNilai: [...found.data.brainstormingPoinNilai],
        gameAturanLangkah: [...found.data.gameAturanLangkah]
      }
    }));
    showToast?.(`Paket RPP "${found.label}" berhasil dimuat.`, 'success');
  };

  const handleResetToCurrentRhk = () => {
    const fresh = buildDefaultRppHarian(inputs.rhk || '1', getSelectedProblemSubtitle(inputs));
    setInputs((prev) => ({
      ...prev,
      aktifFiturRppHarian: true,
      rppHarianData: fresh
    }));
    showToast?.('RPP Harian dikembalikan ke susunan awal sesuai RHK aktif.', 'info');
  };

  const updateSkemaStage = (idx: number, field: keyof RppSkemaStage, val: string) => {
    updateRpp((cur) => {
      const next = cur.skemaTahapan.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      );
      return { ...cur, skemaTahapan: next };
    });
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
          durasi: '10 Menit'
        }
      ]
    }));
  };

  const removeSkemaStage = (idx: number) => {
    updateRpp((cur) => ({
      ...cur,
      skemaTahapan: cur.skemaTahapan.filter((_, i) => i !== idx)
    }));
  };

  const updateLangkahItem = (idx: number, field: keyof RppStepItem, val: string) => {
    updateRpp((cur) => {
      const next = cur.langkahKegiatan.map((item, i) =>
        i === idx ? { ...item, [field]: val } : item
      );
      return { ...cur, langkahKegiatan: next };
    });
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
          indikatorTerukur: 'Minimal 85% siswa menjalankan praktik dengan tepat.'
        }
      ]
    }));
  };

  const removeLangkahItem = (idx: number) => {
    updateRpp((cur) => ({
      ...cur,
      langkahKegiatan: cur.langkahKegiatan.filter((_, i) => i !== idx)
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-2.5 sm:p-4 overflow-y-auto no-print">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-4 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Kelola RPP Harian Pengasuhan & Pendidikan Anak
              </h3>
              <p className="text-xs text-slate-500">
                Terpisah dari lampiran biasa · Memuat skema tahap, brainstorming, game adab & persetujuan Kepsek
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
                  rppHarianData:
                    prev.rppHarianData ||
                    buildDefaultRppHarian(prev.rhk || '1', getSelectedProblemSubtitle(prev))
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
            { id: 'ringkasan', label: '1. Paket & Tujuan Pengasuhan' },
            { id: 'skema_langkah', label: '2. Skema & Langkah Terukur' },
            { id: 'brainstorming_game', label: '3. Brainstorming & Game Adab' },
            { id: 'persetujuan', label: '4. Evaluasi & Persetujuan Kepsek' }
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
          {activeTab === 'ringkasan' && (
            <div className="space-y-5">
              {/* Pilihan Paket Siap Pakai */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      Pilih Paket Fokus RPP Harian (Sesuai RHK & Pembinaan Adab)
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Memuat otomatis skema tahapan, langkah kegiatan, brainstorming, dan permainan edukatif.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetToCurrentRhk}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-semibold text-slate-700 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Sesuaikan RHK {inputs.rhk}</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {RPP_HARIAN_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset.id)}
                      className="text-left p-2.5 rounded-lg border border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[11px] font-bold text-blue-700">
                          RHK {preset.targetRhk}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">Terapkan</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-900 leading-snug">
                        {preset.label}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                        {preset.ringkasan}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Identitas RPP */}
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
                    Fokus Pola Perilaku, Sopan Santun, Adab & Kecakapan Hidup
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
                    Alokasi Waktu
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

              {/* Penghubung Tujuan Pengasuhan -> Langkah Belajar Terukur */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tujuan Pengasuhan (Karakter & Nilai Anak)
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

          {activeTab === 'skema_langkah' && (
            <div className="space-y-6">
              {/* Skema Alur Tahapan */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GitMerge className="w-4 h-4 text-blue-600" />
                    <h4 className="text-xs font-bold text-slate-900">
                      Skema & Tahap-Tahap Pelaksanaan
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

              {/* Langkah Kegiatan Belajar Terukur */}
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
                            onChange={(e) => updateLangkahItem(idx, 'kegiatanWaliAsuh', e.target.value)}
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
                            onChange={(e) => updateLangkahItem(idx, 'kegiatanSiswa', e.target.value)}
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
                            onChange={(e) => updateLangkahItem(idx, 'indikatorTerukur', e.target.value)}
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

          {activeTab === 'brainstorming_game' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Brainstorming */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Sesi Brainstorming Adab & Kehidupan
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
                          .filter(Boolean)
                      }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Poin Nilai Sopan Santun & Adab yang Disepakati (1 poin per baris)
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
                          .filter(Boolean)
                      }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white leading-relaxed"
                  />
                </div>
              </div>

              {/* Game / Permainan Edukatif */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-xs font-bold text-slate-900">
                    Game / Permainan Edukatif Manner & Sopan Santun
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
                    Media & Alat Sederhana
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
                          .filter(Boolean)
                      }))
                    }
                    className="w-full p-2 text-xs border border-slate-300 rounded-lg bg-white leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'persetujuan' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Evaluasi Terukur & Tindak Lanjut Pengasuhan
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
                    Blok Persetujuan Pengusul & Mengetahui Kepala Sekolah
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
                      <input
                        type="text"
                        value={inputs.kepsekNama ?? ''}
                        placeholder="Contoh: Drs. Ahmad Subagio, M.Pd."
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, kepsekNama: e.target.value }))
                        }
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
                        placeholder="197001012005011001"
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, kepsekNip: e.target.value }))
                        }
                        className="w-full p-2 text-xs border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-lg border border-slate-200 bg-white space-y-2.5">
                    <span className="block text-[11px] font-bold text-slate-800 uppercase tracking-wide">
                      Persetujuan Pengusul (Wali Asuh)
                    </span>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Nama Pengusul
                      </label>
                      <input
                        type="text"
                        value={inputs.nama}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, nama: e.target.value }))
                        }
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
            Perubahan tersimpan langsung ke pratinjau RPP Harian dan dokumen Word (.docx).
          </span>
          <button
            type="button"
            onClick={() => {
              setInputs((prev) => ({
                ...prev,
                aktifFiturRppHarian: true,
                rppHarianData: rpp
              }));
              showToast?.('RPP Harian Pengasuhan diterapkan ke dokumen.', 'success');
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Simpan & Terapkan ke Dokumen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
