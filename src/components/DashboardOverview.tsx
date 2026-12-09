import React from 'react';
import {
  FileText,
  Calendar,
  BookMarked,
  Key,
  ArrowRight,
  Printer,
  FileDown,
  Clock,
  Settings,
  BellRing,
  CheckCircle2,
  Globe,
  Plus,
} from 'lucide-react';
import { ArchiveItem, ReportInputs } from '../types';
import { ActiveTokenSession } from '../utils/tokenManager';
import { RHK_DATA, DAILY_PRESETS } from '../data/presets';

interface DashboardOverviewProps {
  inputs: ReportInputs;
  archives: ArchiveItem[];
  tokenSession: ActiveTokenSession;
  needsRegenerate?: boolean;
  hasGeneratedToday?: boolean;
  lastGeneratedTimeLabel?: string | null;
  onQuickGenerateNow?: () => void;
  onStartNewReport: (rhk?: string) => void;
  onOpenEditor: () => void;
  onOpenPustaka: () => void;
  onOpenCalendar: () => void;
  onOpenTokenManager: () => void;
  onOpenSettings: () => void;
  onOpenLandingPreview?: () => void;
  isLandingEnabled?: boolean;
  onLoadArchive: (id: number) => void;
  onExportDocx: () => void;
  onPrint: () => void;
  onDownloadManualBookDocx?: () => void;
  onDownloadManualBookDoc?: () => void;
}

const RHK_CARDS = [
  { id: '1', title: 'Bimbingan & Pengajaran', desc: 'KBM, literasi & pendampingan belajar siswa' },
  { id: '2', title: 'Kemandirian Siswa', desc: 'Disiplin asrama, kebersihan & tata tertib' },
  { id: '3', title: 'Aspek Kehidupan', desc: 'Makan, gizi, istirahat & perawatan kesehatan' },
  { id: '4', title: 'Spiritual & Emosional', desc: 'Ibadah berjamaah, karakter & konseling emosi' },
  { id: '5', title: 'Pendampingan ABK', desc: 'Dukungan khusus adaptasi & aksesibilitas' },
  { id: '6', title: 'Penugasan Pimpinan', desc: 'Surat tugas Kepala Sekolah, drone & kegiatan khusus' },
];

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  inputs,
  archives,
  tokenSession,
  needsRegenerate,
  hasGeneratedToday,
  lastGeneratedTimeLabel,
  onQuickGenerateNow,
  onStartNewReport,
  onOpenEditor,
  onOpenPustaka,
  onOpenCalendar,
  onOpenTokenManager,
  onOpenSettings,
  onOpenLandingPreview,
  isLandingEnabled,
  onLoadArchive,
  onExportDocx,
  onPrint,
  onDownloadManualBookDocx,
  onDownloadManualBookDoc,
}) => {
  const totalTemplates =
    Object.values(RHK_DATA).reduce((acc, item) => acc + item.scenarios.length, 0) +
    Object.keys(DAILY_PRESETS).length;

  const rhkCounts: Record<string, number> = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0 };
  archives.forEach((a) => {
    const key = ['1', '2', '3', '4', '5', '6'].includes(a.rhk) ? a.rhk : '1';
    rhkCounts[key] += 1;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Simple Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#6B7280] truncate">
            {inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'} · {inputs.nama || 'Wali Asuh'}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#111315] mt-0.5">
            Dashboard e-Kinerja
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {isLandingEnabled && onOpenLandingPreview && (
            <button
              type="button"
              onClick={onOpenLandingPreview}
              className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-xs font-semibold text-[#374151] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-[#3B58A6]" />
              <span>Landing Page</span>
            </button>
          )}
          {onDownloadManualBookDoc && (
            <button
              type="button"
              onClick={onDownloadManualBookDoc}
              className="px-3.5 py-2 rounded-lg border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-xs font-semibold text-blue-900 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              title="Unduh Buku Panduan Penggunaan Aplikasi (.doc)"
            >
              <FileDown className="w-3.5 h-3.5 text-blue-700" />
              <span>Panduan (.doc)</span>
            </button>
          )}
          {onDownloadManualBookDocx && (
            <button
              type="button"
              onClick={onDownloadManualBookDocx}
              className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-xs font-semibold text-[#374151] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              title="Unduh Buku Panduan Penggunaan Aplikasi (.docx)"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>Panduan (.docx)</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenSettings}
            className="px-3.5 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-xs font-semibold text-[#374151] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-3.5 h-3.5 text-[#6B7280]" />
            <span>Pengaturan</span>
          </button>
          <button
            type="button"
            onClick={onOpenEditor}
            className="px-4 py-2 rounded-lg bg-[#1C75FF] hover:bg-[#155EE0] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Buka Editor Laporan</span>
          </button>
        </div>
      </div>

      {/* Contextual Generate Reminder Banner */}
      {needsRegenerate ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BellRing className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-xs sm:text-sm font-semibold text-amber-950">
              Ada perubahan pada RHK {inputs.rhk} yang belum diterapkan ke laporan.
            </p>
          </div>
          {onQuickGenerateNow && (
            <button
              type="button"
              onClick={onQuickGenerateNow}
              className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
            >
              <span>Terapkan Sekarang</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : !hasGeneratedToday ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BellRing className="w-4 h-4 text-[#1C75FF] shrink-0" />
            <p className="text-xs sm:text-sm font-medium text-[#1E3A8A]">
              Pilih salah satu RHK di bawah untuk langsung menyusun laporan hari ini.
            </p>
          </div>
          {onQuickGenerateNow && (
            <button
              type="button"
              onClick={onQuickGenerateNow}
              className="px-3.5 py-1.5 rounded-lg bg-[#1C75FF] hover:bg-[#155EE0] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
            >
              <span>Buat Laporan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-emerald-900 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Laporan hari ini sudah disusun{lastGeneratedTimeLabel ? ` (${lastGeneratedTimeLabel})` : ''}.
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenEditor}
            className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer shrink-0"
          >
            Lihat Preview →
          </button>
        </div>
      )}

      {/* Simple 3-Column KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Arsip Tersimpan</p>
            <p className="text-2xl font-bold text-[#111315] tabular-nums mt-0.5">
              {archives.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCalendar}
            className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB] text-xs font-semibold text-[#374151] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-[#1C75FF]" />
            <span>Kalender</span>
          </button>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#6B7280]">
              {tokenSession.isDemo ? 'Kuota Mode Demo (1x/IP)' : 'Sisa Kuota Token'}
            </p>
            <p className="text-2xl font-bold text-[#111315] tabular-nums mt-0.5">
              {tokenSession.isUnlimited
                ? 'Tanpa Batas'
                : tokenSession.isDemo
                ? `${tokenSession.quotaRemaining ?? 0}/1`
                : `${tokenSession.quotaRemaining ?? 25}/${tokenSession.quotaTotal ?? 25}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenTokenManager}
            className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB] text-xs font-semibold text-[#374151] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Key className="w-3.5 h-3.5 text-amber-600" />
            <span>Token</span>
          </button>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Contoh Kasus RHK</p>
            <p className="text-2xl font-bold text-[#111315] tabular-nums mt-0.5">
              {totalTemplates}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPustaka}
            className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB] text-xs font-semibold text-[#374151] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <BookMarked className="w-3.5 h-3.5 text-emerald-600" />
            <span>Pustaka</span>
          </button>
        </div>
      </div>

      {/* Quick Start Grid by RHK 1-6 */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#111315]">
              Pilih RHK untuk Langsung Buat Laporan
            </h2>
            <p className="text-xs text-[#6B7280]">
              Klik salah satu RHK di bawah untuk otomatis menyusun naskah dinas di Editor.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {RHK_CARDS.map((card) => {
            const isActive = inputs.rhk === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onStartNewReport(card.id)}
                className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'border-[#1C75FF] bg-[#F4F8FF]'
                    : 'border-[#E5E7EB] bg-white hover:border-[#93C5FD] hover:bg-[#F9FAFB]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1C75FF]">RHK {card.id}</span>
                  <span className="text-[11px] font-medium text-[#6B7280] tabular-nums">
                    {rhkCounts[card.id] || 0} arsip
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#111315]">{card.title}</h3>
                  <p className="text-xs text-[#6B7280] mt-0.5 line-clamp-2">{card.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Saved Archives */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#111315]">
              Arsip Laporan Terbaru
            </h2>
            <p className="text-xs text-[#6B7280]">
              Dokumen yang tersimpan siap diedit, dicetak PDF, atau diekspor ke Word.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onExportDocx}
              className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#F9FAFB] text-xs font-semibold text-[#111315] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5 text-[#1C75FF]" />
              <span>Word</span>
            </button>
            <button
              type="button"
              onClick={onPrint}
              className="px-3 py-1.5 rounded-lg bg-[#111315] hover:bg-[#27272A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak PDF</span>
            </button>
          </div>
        </div>

        {archives.length === 0 ? (
          <div className="py-8 text-center border border-dashed border-[#E5E7EB] rounded-lg space-y-2.5 bg-[#FAFAFA]">
            <FileText className="w-7 h-7 text-[#9CA3AF] mx-auto" />
            <p className="text-sm font-semibold text-[#111315]">Belum ada arsip laporan tersimpan</p>
            <p className="text-xs text-[#6B7280] max-w-md mx-auto">
              Buka Editor Laporan dan klik Buat Laporan untuk mulai menyimpan arsip otomatis.
            </p>
            <button
              type="button"
              onClick={onOpenEditor}
              className="px-4 py-2 rounded-lg bg-[#111315] hover:bg-[#27272A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Buat Laporan Pertama</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#F3F4F6]">
            {archives.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#111315] truncate">
                    {item.judul || 'Laporan e-Kinerja Wali Asuh'}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-[#6B7280] mt-0.5 flex-wrap tabular-nums">
                    <span className="font-semibold text-[#1C75FF]">RHK {item.rhk}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{item.nomorSurat || 'Tanpa Nomor'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.timestamp}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onLoadArchive(item.id);
                    onOpenEditor();
                  }}
                  className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] hover:bg-[#111315] hover:text-white text-[#111315] text-xs font-semibold transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
                >
                  Buka di Editor
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
