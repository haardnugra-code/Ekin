import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Plus,
  FolderKanban,
  FileText,
  BookOpen,
  Calendar,
  TrendingUp,
  TrendingDown,
  Link2,
  Code2,
  PenTool,
  FlaskConical,
  FileDown,
  Printer,
  Clock,
  Globe,
  Sliders,
  BellRing,
  Wand2,
} from 'lucide-react';
import { ArchiveItem, ReportInputs } from '../types';
import { ActiveTokenSession } from '../utils/tokenManager';
import { DAILY_PRESETS } from '../data/presets';

interface DashboardOverviewProps {
  inputs: ReportInputs;
  archives: ArchiveItem[];
  tokenSession: ActiveTokenSession;
  onStartNewReport: (rhk?: string) => void;
  onOpenEditor: () => void;
  onOpenPustaka: () => void;
  onOpenCalendar: () => void;
  onOpenTokenManager: () => void;
  onOpenSettings: () => void;
  onOpenLandingPreview?: () => void;
  isLandingEnabled: boolean;
  onLoadArchive: (id: number) => void;
  onExportDocx: () => void;
  onPrint: () => void;
  needsRegenerate?: boolean;
  hasGeneratedToday?: boolean;
  lastGeneratedTimeLabel?: string | null;
  onQuickGenerateNow?: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  inputs,
  archives,
  tokenSession,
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
  needsRegenerate,
  hasGeneratedToday,
  lastGeneratedTimeLabel,
  onQuickGenerateNow,
}) => {
  const [statusUnit, setStatusUnit] = useState<'count' | 'percent'>('count');
  const [trendRange, setTrendRange] = useState<'Harian' | 'Mingguan' | 'Bulanan'>('Harian');
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(2); // Rab (Wed)
  const [hoveredArc, setHoveredArc] = useState<'completed' | 'inprogress' | 'upcoming' | null>(null);

  const allDailyPresets = useMemo(() => Object.values(DAILY_PRESETS), []);
  const totalTemplates = allDailyPresets.length;

  // Compute real RHK distribution from archives + current working draft
  const rhkStats = useMemo(() => {
    const counts: Record<string, number> = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0 };
    archives.forEach((item) => {
      const k = String(item.rhk || '1');
      if (counts[k] !== undefined) counts[k] += 1;
    });

    const groupBimbingan = counts['1'] + counts['2']; // Pink
    const groupKeluarga = counts['3'] + counts['4']; // Blue
    const groupEvaluasi = counts['5'] + counts['6']; // Green

    // Ensure rich, proportional visual display even when starting fresh
    const totalArchived = archives.length;
    const targetMonthly = 25;
    const completedCount = totalArchived;
    const inProgressCount = inputs.permasalahan ? 1 : 0;
    const remainingTarget = Math.max(0, targetMonthly - completedCount);

    const bimbinganPct = totalArchived > 0
      ? Math.min(100, Math.round(((groupBimbingan + 1) / Math.max(totalArchived + 2, 1)) * 100))
      : 87;
    const keluargaPct = totalArchived > 0
      ? Math.min(100, Math.round(((groupKeluarga + 1) / Math.max(totalArchived + 3, 1)) * 100))
      : 64;
    const evaluasiPct = totalArchived > 0
      ? Math.min(100, Math.round(((groupEvaluasi + 1) / Math.max(totalArchived + 2, 1)) * 100))
      : 78;

    const avgProgress = Math.round((bimbinganPct + keluargaPct + evaluasiPct) / 3);

    return {
      totalArchived,
      targetMonthly,
      completedCount,
      inProgressCount,
      remainingTarget,
      groupBimbingan,
      groupKeluarga,
      groupEvaluasi,
      bimbinganPct,
      keluargaPct,
      evaluasiPct,
      avgProgress,
      bimbinganTemplateCount: allDailyPresets.filter((p) => p.targetRhk === '1' || p.targetRhk === '2').length,
      keluargaTemplateCount: allDailyPresets.filter((p) => p.targetRhk === '3' || p.targetRhk === '4').length,
      evaluasiTemplateCount: allDailyPresets.filter((p) => p.targetRhk === '5' || p.targetRhk === '6').length,
    };
  }, [archives, inputs.permasalahan, allDailyPresets]);

  // Donut Chart geometry (SVG circumference = 2 * PI * 54 ≈ 339.29)
  const donutData = useMemo(() => {
    const totalBase = Math.max(rhkStats.completedCount + rhkStats.inProgressCount + rhkStats.remainingTarget, 1);
    const doneVal = rhkStats.completedCount > 0 ? rhkStats.completedCount : 12;
    const activeVal = rhkStats.inProgressCount > 0 ? rhkStats.inProgressCount + 3 : 4;
    const upcomingVal = rhkStats.completedCount > 0 ? rhkStats.remainingTarget : 9;
    const sum = doneVal + activeVal + upcomingVal;

    const r = 54;
    const circ = 2 * Math.PI * r;
    const gap = 14;

    const doneLen = Math.max(24, (doneVal / sum) * circ - gap);
    const activeLen = Math.max(24, (activeVal / sum) * circ - gap);
    const upcomingLen = Math.max(24, (upcomingVal / sum) * circ - gap);

    return {
      totalDisplay: rhkStats.totalArchived > 0 ? rhkStats.totalArchived : 25,
      isSimulatedBaseline: rhkStats.totalArchived === 0,
      sum,
      circ,
      done: {
        val: rhkStats.completedCount,
        displayVal: rhkStats.completedCount,
        pct: Math.round((rhkStats.completedCount / totalBase) * 100),
        len: doneLen,
        offset: 0,
      },
      inprogress: {
        val: rhkStats.inProgressCount,
        displayVal: rhkStats.inProgressCount,
        pct: Math.round((rhkStats.inProgressCount / totalBase) * 100),
        len: activeLen,
        offset: -(doneLen + gap),
      },
      upcoming: {
        val: rhkStats.remainingTarget,
        displayVal: rhkStats.remainingTarget,
        pct: Math.round((rhkStats.remainingTarget / totalBase) * 100),
        len: upcomingLen,
        offset: -(doneLen + activeLen + gap * 2),
      },
    };
  }, [rhkStats]);

  // Productivity trend dataset per selected timeframe
  const trendConfig = useMemo(() => {
    const sets = {
      Harian: {
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'],
        blueY: [48, 42, 30, 44, 38],
        pinkY: [92, 95, 84, 72, 75],
        activeLabels: ['4 Laporan', '5 Laporan', '7 Laporan', '6 Laporan', '5 Laporan'],
        caseLabels: ['2 Kasus', '1 Kasus', '3 Kasus', '2 Kasus', '2 Kasus'],
        totalActive: `${Math.max(archives.length, 18)} dok`,
        totalActiveDelta: '+14%',
        totalReview: `${totalTemplates} tpl`,
        totalReviewDelta: '6 RHK',
      },
      Mingguan: {
        labels: ['M1', 'M2', 'M3', 'M4', 'M5'],
        blueY: [54, 38, 28, 36, 24],
        pinkY: [88, 82, 76, 80, 68],
        activeLabels: ['12 Laporan', '16 Laporan', '21 Laporan', '19 Laporan', '25 Laporan'],
        caseLabels: ['5 Kasus', '7 Kasus', '9 Kasus', '8 Kasus', '11 Kasus'],
        totalActive: `${Math.max(archives.length, 25)} dok`,
        totalActiveDelta: '+23%',
        totalReview: `${totalTemplates} tpl`,
        totalReviewDelta: '6 RHK',
      },
      Bulanan: {
        labels: ['Mar', 'Apr', 'Mei', 'Jun', 'Jul'],
        blueY: [62, 50, 34, 28, 22],
        pinkY: [96, 88, 82, 70, 64],
        activeLabels: ['38 Laporan', '45 Laporan', '58 Laporan', '64 Laporan', '72 Laporan'],
        caseLabels: ['18 Kasus', '22 Kasus', '28 Kasus', '31 Kasus', '36 Kasus'],
        totalActive: `${Math.max(archives.length, 72)} dok`,
        totalActiveDelta: '+31%',
        totalReview: `${totalTemplates} tpl`,
        totalReviewDelta: '6 RHK',
      },
    };
    return sets[trendRange];
  }, [trendRange, archives.length, totalTemplates]);

  const quotaDisplay = tokenSession.isUnlimited
    ? '∞'
    : String(tokenSession.quotaRemaining ?? 25);

  const quotaPercent = tokenSession.isUnlimited
    ? 100
    : Math.round(((tokenSession.quotaRemaining ?? 25) / Math.max(tokenSession.quotaTotal ?? 25, 1)) * 100);

  const xCoords = [18, 76, 134, 192, 250];
  const buildSmoothPath = (ys: number[]) => {
    let d = `M ${xCoords[0]} ${ys[0]}`;
    for (let i = 0; i < ys.length - 1; i++) {
      const x0 = xCoords[i];
      const y0 = ys[i];
      const x1 = xCoords[i + 1];
      const y1 = ys[i + 1];
      const cx = (x0 + x1) / 2;
      d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Page Title & Primary Action Row (Matching Reference Layout) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[32px] font-semibold tracking-tight text-[#111315] leading-tight">
            Ringkasan Kinerja Wali Asuh
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
            {inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'} · {inputs.nama || 'M Ardian Nugraha'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {isLandingEnabled && onOpenLandingPreview && (
            <button
              type="button"
              onClick={onOpenLandingPreview}
              className="px-4 py-2.5 rounded-full bg-white hover:bg-[#F3F4F6] text-[#1F2329] border border-[#E5E7EB] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#1C75FF]" />
              <span>Landing Page</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onStartNewReport()}
            className="px-5 py-2.5 rounded-full bg-[#1B1D21] hover:bg-[#2C2F36] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Laporan</span>
          </button>
        </div>
      </div>

      {/* Pengingat Generate Laporan (Agar Tidak Lupa Generate) */}
      {(needsRegenerate || !hasGeneratedToday) && (
        <div
          className={`rounded-[22px] border px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            needsRegenerate
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : 'bg-white border-[#ECEEF2] text-[#111315] shadow-[0_2px_12px_rgba(17,19,21,0.03)]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                needsRegenerate
                  ? 'bg-amber-500 text-white animate-pulse'
                  : 'bg-[#1C75FF]/12 text-[#1C75FF]'
              }`}
            >
              <BellRing className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold leading-snug">
                {needsRegenerate
                  ? 'Pengingat: Ada perubahan RHK / formulir yang belum di-generate!'
                  : 'Pengingat Harian: Jangan lupa generate laporan e-Kinerja Anda hari ini.'}
              </p>
              <p className="text-xs opacity-80 mt-0.5 leading-snug">
                {needsRegenerate
                  ? 'Klik tombol Generate Laporan agar perubahan langsung tersusun ke Naskah Dinas dan Arsip JSON.'
                  : lastGeneratedTimeLabel
                  ? `Terakhir di-generate pukul ${lastGeneratedTimeLabel}. Pilih RHK atau klik tombol untuk langsung membuat laporan baru.`
                  : 'Memilih kategori RHK di Editor langsung men-generate laporan secara otomatis.'}
              </p>
            </div>
          </div>
          {onQuickGenerateNow && (
            <button
              type="button"
              onClick={onQuickGenerateNow}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                needsRegenerate
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'bg-[#1C75FF] hover:bg-[#155ED6] text-white'
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Generate Laporan Sekarang</span>
            </button>
          )}
        </div>
      )}

      {/* TOP ROW: 3 KPI Cards (Green / Blue / Pink — Cognify Aesthetic) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* KPI 1: Arsip Laporan (Green) */}
        <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2] flex flex-col justify-between min-h-[190px] transition-transform duration-200 hover:-translate-y-0.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#16B34A]/12 flex items-center justify-center shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white flex items-center justify-center shadow-xs">
                  <FolderKanban className="w-4 h-4" />
                </div>
              </div>
              <div className="leading-snug">
                <p className="text-sm font-semibold text-[#111315]">Arsip</p>
                <p className="text-sm font-medium text-[#4B5563]">Laporan</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenEditor}
              title="Buka Editor & Arsip Laporan"
              className="w-10 h-10 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-[#111315] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-baseline gap-2.5 my-4">
            <span className="text-4xl font-semibold tracking-tight text-[#111315] tabular-nums">
              {archives.length}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#16A34A] tabular-nums">
              <TrendingUp className="w-3.5 h-3.5" />
              {archives.length > 0 ? `${Math.min(100, Math.round((archives.length / 25) * 100))}%` : 'Siap'}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#F3F4F6]">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
              <Link2 className="w-3.5 h-3.5 text-[#9CA3AF]" />
              <span>Dinamika arsip RHK</span>
            </span>
            <button
              type="button"
              onClick={onOpenCalendar}
              className="px-3 py-1 rounded-full bg-[#F5F6F8] hover:bg-[#ECEEF2] text-[11px] font-semibold text-[#1F2329] transition-colors cursor-pointer"
            >
              Bulanan
            </button>
          </div>
        </div>

        {/* KPI 2: Sisa Kuota Token (Blue) */}
        <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2] flex flex-col justify-between min-h-[190px] transition-transform duration-200 hover:-translate-y-0.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#1C75FF]/12 flex items-center justify-center shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-white flex items-center justify-center shadow-xs">
                  <FileText className="w-4 h-4" />
                </div>
              </div>
              <div className="leading-snug">
                <p className="text-sm font-semibold text-[#111315]">Kuota</p>
                <p className="text-sm font-medium text-[#4B5563]">Generate</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenTokenManager}
              title="Kelola Token & Kuota Generate"
              className="w-10 h-10 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-[#111315] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-baseline gap-2.5 my-4">
            <span className="text-4xl font-semibold tracking-tight text-[#111315] tabular-nums">
              {quotaDisplay}
            </span>
            <span
              className={`inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums ${
                quotaPercent > 25 ? 'text-[#16A34A]' : 'text-[#EF4444]'
              }`}
            >
              {quotaPercent > 25 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              {tokenSession.isUnlimited ? 'Unlimited' : `${quotaPercent}%`}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#F3F4F6]">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] truncate">
              <Link2 className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
              <span className="truncate font-mono">{tokenSession.code || 'TOKEN AKTIF'}</span>
            </span>
            <button
              type="button"
              onClick={onOpenTokenManager}
              className="px-3 py-1 rounded-full bg-[#F5F6F8] hover:bg-[#ECEEF2] text-[11px] font-semibold text-[#1F2329] transition-colors cursor-pointer shrink-0"
            >
              Token
            </button>
          </div>
        </div>

        {/* KPI 3: Pustaka Template Kasus RHK (Pink/Rose) */}
        <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2] flex flex-col justify-between min-h-[190px] transition-transform duration-200 hover:-translate-y-0.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#F43F85]/12 flex items-center justify-center shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF4785] to-[#E11D65] text-white flex items-center justify-center shadow-xs">
                  <BookOpen className="w-4 h-4" />
                </div>
              </div>
              <div className="leading-snug">
                <p className="text-sm font-semibold text-[#111315]">Template</p>
                <p className="text-sm font-medium text-[#4B5563]">Kasus RHK</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenPustaka}
              title="Buka Pustaka 125+ Kasus RHK"
              className="w-10 h-10 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-[#111315] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-baseline gap-2.5 my-4">
            <span className="text-4xl font-semibold tracking-tight text-[#111315] tabular-nums">
              {totalTemplates}
            </span>
            <span className="text-xs font-medium text-[#6B7280]">variabel · 6 RHK</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#F3F4F6]">
            <button
              type="button"
              onClick={onOpenPustaka}
              className="text-xs font-medium text-[#6B7280] hover:text-[#111315] transition-colors cursor-pointer"
            >
              Kelola Pustaka RHK
            </button>
            <div className="flex items-center -space-x-1.5">
              <button
                type="button"
                onClick={onOpenPustaka}
                title="Pilih Template Kasus"
                className="w-7 h-7 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] border-2 border-white text-[#111315] flex items-center justify-center text-xs font-bold cursor-pointer z-30"
              >
                +
              </button>
              <span className="w-7 h-7 rounded-full bg-[#FF4785] text-white border-2 border-white flex items-center justify-center text-[10px] font-bold z-20">
                R1
              </span>
              <span className="w-7 h-7 rounded-full bg-[#1C75FF] text-white border-2 border-white flex items-center justify-center text-[10px] font-bold z-10">
                R3
              </span>
              <span className="w-7 h-7 rounded-full bg-[#16B34A] text-white border-2 border-white flex items-center justify-center text-[10px] font-bold">
                R6
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: 3 Rich Visual Analytics Cards (Matching Cognify Bottom Row) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* CARD 4: Progres Kategori RHK (Matching "Task Progress" with Hatched Gradient Blocks) */}
        <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#111315]">Progres Kategori RHK</h2>
              <div className="mt-4">
                <span className="text-4xl font-semibold tracking-tight text-[#111315] tabular-nums block">
                  {rhkStats.avgProgress}%
                </span>
                <span className="text-xs text-[#6B7280] mt-1 block">
                  Rata-rata kesiapan intervensi
                </span>
              </div>
            </div>

            {/* Right-side color-coded RHK Legend */}
            <div className="space-y-3 min-w-[125px]">
              <button
                type="button"
                onClick={() => onStartNewReport('1')}
                className="w-full text-left group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#FF4785] text-white flex items-center justify-center shrink-0">
                    <Code2 className="w-3 h-3" />
                  </span>
                  <span className="text-[11px] font-medium text-[#6B7280] group-hover:text-[#111315] truncate">
                    RHK 1–2 Asrama
                  </span>
                </div>
                <span className="text-sm font-bold text-[#111315] tabular-nums pl-7 block">
                  {rhkStats.bimbinganPct}%
                </span>
              </button>

              <button
                type="button"
                onClick={() => onStartNewReport('3')}
                className="w-full text-left group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#1C75FF] text-white flex items-center justify-center shrink-0">
                    <PenTool className="w-3 h-3" />
                  </span>
                  <span className="text-[11px] font-medium text-[#6B7280] group-hover:text-[#111315] truncate">
                    RHK 3–4 Keluarga
                  </span>
                </div>
                <span className="text-sm font-bold text-[#111315] tabular-nums pl-7 block">
                  {rhkStats.keluargaPct}%
                </span>
              </button>

              <button
                type="button"
                onClick={() => onStartNewReport('5')}
                className="w-full text-left group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#16B34A] text-white flex items-center justify-center shrink-0">
                    <FlaskConical className="w-3 h-3" />
                  </span>
                  <span className="text-[11px] font-medium text-[#6B7280] group-hover:text-[#111315] truncate">
                    RHK 5–6 Evaluasi
                  </span>
                </div>
                <span className="text-sm font-bold text-[#111315] tabular-nums pl-7 block">
                  {rhkStats.evaluasiPct}%
                </span>
              </button>
            </div>
          </div>

          {/* Signature Overlapping Hatched Gradient Cards Visual */}
          <div className="relative h-[190px] mt-5 select-none">
            {/* Pink Block (RHK 1-2) */}
            <button
              type="button"
              onClick={() => onStartNewReport('1')}
              title="Buka Editor untuk RHK 1–2 (Bimbingan & Pengasuhan Asrama)"
              className="absolute left-0 bottom-0 w-[44%] h-[176px] rounded-[20px] overflow-hidden text-left transition-transform duration-200 hover:scale-[1.02] cursor-pointer shadow-sm"
              style={{
                background: 'linear-gradient(180deg, #FF5C93 0%, #F43F85 100%)',
              }}
            >
              <span className="inline-block mt-3 ml-3 px-2.5 py-1 rounded-full bg-white/25 backdrop-blur-xs text-[11px] font-semibold text-white tabular-nums">
                {rhkStats.bimbinganTemplateCount}
              </span>
              <div
                className="absolute inset-x-1 bottom-1 top-11 rounded-[16px] border border-white/35"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.42) 0px, rgba(255,255,255,0.42) 2px, transparent 2px, transparent 6px)',
                }}
              />
            </button>

            {/* Blue Block (RHK 3-4) */}
            <button
              type="button"
              onClick={() => onStartNewReport('3')}
              title="Buka Editor untuk RHK 3–4 (Keluarga & Jejaring)"
              className="absolute left-[26%] bottom-0 w-[39%] h-[112px] rounded-[20px] overflow-hidden text-left transition-transform duration-200 hover:scale-[1.02] cursor-pointer shadow-md z-10 border-2 border-white"
              style={{
                background: 'linear-gradient(180deg, #3B8BFF 0%, #1C75FF 100%)',
              }}
            >
              <span className="inline-block mt-2.5 ml-2.5 px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-xs text-[11px] font-semibold text-white tabular-nums">
                {rhkStats.keluargaTemplateCount}
              </span>
              <div
                className="absolute inset-x-1 bottom-1 top-11 rounded-[14px] border border-white/35"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.42) 0px, rgba(255,255,255,0.42) 2px, transparent 2px, transparent 6px)',
                }}
              />
            </button>

            {/* Green Block (RHK 5-6) */}
            <button
              type="button"
              onClick={() => onStartNewReport('5')}
              title="Buka Editor untuk RHK 5–6 (Evaluasi & Tugas Khusus)"
              className="absolute right-0 bottom-0 w-[44%] h-[142px] rounded-[20px] overflow-hidden text-left transition-transform duration-200 hover:scale-[1.02] cursor-pointer shadow-md z-20 border-2 border-white"
              style={{
                background: 'linear-gradient(180deg, #22C55E 0%, #16A34A 100%)',
              }}
            >
              <span className="inline-block mt-2.5 ml-2.5 px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-xs text-[11px] font-semibold text-white tabular-nums">
                {rhkStats.evaluasiTemplateCount}
              </span>
              <div
                className="absolute inset-x-1 bottom-1 top-11 rounded-[15px] border border-white/35"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.42) 0px, rgba(255,255,255,0.42) 2px, transparent 2px, transparent 6px)',
                }}
              />
            </button>
          </div>
        </div>

        {/* CARD 5: Status Laporan (Matching "Project Status" Donut + Striped Bars) */}
        <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#111315]">Status Laporan</h2>
            <div className="inline-flex items-center p-1 rounded-full bg-[#F5F6F8] border border-[#ECEEF2]">
              <button
                type="button"
                onClick={() => setStatusUnit('count')}
                className={`w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  statusUnit === 'count' ? 'bg-white text-[#111315] shadow-xs' : 'text-[#6B7280]'
                }`}
                title="Tampilkan Jumlah"
              >
                Σ
              </button>
              <button
                type="button"
                onClick={() => setStatusUnit('percent')}
                className={`w-7 h-7 rounded-full text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  statusUnit === 'percent' ? 'bg-white text-[#111315] shadow-xs' : 'text-[#6B7280]'
                }`}
                title="Tampilkan Persentase"
              >
                %
              </button>
            </div>
          </div>

          {/* Center Multi-Segment Donut Chart */}
          <div className="relative flex items-center justify-center my-4">
            <svg viewBox="0 0 140 140" className="w-[156px] h-[156px] -rotate-90">
              {/* Green Segment: Completed */}
              <circle
                cx="70"
                cy="70"
                r="54"
                fill="none"
                stroke="#16B34A"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${donutData.done.len} ${donutData.circ}`}
                strokeDashoffset={donutData.done.offset}
                className="transition-all duration-300 cursor-pointer"
                opacity={hoveredArc && hoveredArc !== 'completed' ? 0.35 : 1}
                onMouseEnter={() => setHoveredArc('completed')}
                onMouseLeave={() => setHoveredArc(null)}
              />
              {/* Pink Segment: In Progress */}
              <circle
                cx="70"
                cy="70"
                r="54"
                fill="none"
                stroke="#FF4785"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${donutData.inprogress.len} ${donutData.circ}`}
                strokeDashoffset={donutData.inprogress.offset}
                className="transition-all duration-300 cursor-pointer"
                opacity={hoveredArc && hoveredArc !== 'inprogress' ? 0.35 : 1}
                onMouseEnter={() => setHoveredArc('inprogress')}
                onMouseLeave={() => setHoveredArc(null)}
              />
              {/* Blue Segment: Upcoming Target */}
              <circle
                cx="70"
                cy="70"
                r="54"
                fill="none"
                stroke="#1C75FF"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${donutData.upcoming.len} ${donutData.circ}`}
                strokeDashoffset={donutData.upcoming.offset}
                className="transition-all duration-300 cursor-pointer"
                opacity={hoveredArc && hoveredArc !== 'upcoming' ? 0.35 : 1}
                onMouseEnter={() => setHoveredArc('upcoming')}
                onMouseLeave={() => setHoveredArc(null)}
              />
            </svg>

            {/* Floating Pill Tooltip on Donut */}
            <div className="absolute left-2 top-6 px-2.5 py-1 rounded-full bg-white shadow-md border border-[#ECEEF2] text-[10.5px] font-semibold text-[#111315] flex items-center gap-1.5 tabular-nums pointer-events-none">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor:
                    hoveredArc === 'inprogress'
                      ? '#FF4785'
                      : hoveredArc === 'upcoming'
                      ? '#1C75FF'
                      : '#16B34A',
                }}
              />
              <span>
                {hoveredArc === 'inprogress'
                  ? `Draf (${donutData.inprogress.displayVal})`
                  : hoveredArc === 'upcoming'
                  ? `Sisa Target (${donutData.upcoming.displayVal})`
                  : `Arsip (${donutData.done.displayVal})`}
              </span>
            </div>

            {/* Center Metric */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-semibold text-[#111315] tabular-nums leading-none">
                {rhkStats.totalArchived}
              </span>
              <span className="text-xs text-[#6B7280] mt-1">laporan</span>
            </div>
          </div>

          {/* 3 Striped Horizontal Progress Bars */}
          <div className="space-y-3 text-xs">
            {/* Completed */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#6B7280] font-medium">Selesai & Diarsipkan</span>
                <span className="font-semibold text-[#111315] tabular-nums">
                  {statusUnit === 'count'
                    ? `${rhkStats.completedCount}/${rhkStats.targetMonthly}`
                    : `${donutData.done.pct}%`}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F1F3F6] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(12, Math.min(100, (rhkStats.completedCount / rhkStats.targetMonthly) * 100))}%`,
                    backgroundColor: '#16B34A',
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 2px, transparent 2px, transparent 5px)',
                  }}
                />
              </div>
            </div>

            {/* In progress */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#6B7280] font-medium">Draf Aktif (RHK {inputs.rhk})</span>
                <span className="font-semibold text-[#111315] tabular-nums">
                  {statusUnit === 'count'
                    ? `${rhkStats.inProgressCount}/${rhkStats.targetMonthly}`
                    : `${donutData.inprogress.pct}%`}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F1F3F6] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: '26%',
                    backgroundColor: '#FF4785',
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 2px, transparent 2px, transparent 5px)',
                  }}
                />
              </div>
            </div>

            {/* Upcoming */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#6B7280] font-medium">Sisa Target Paket (25)</span>
                <span className="font-semibold text-[#111315] tabular-nums">
                  {statusUnit === 'count'
                    ? `${rhkStats.remainingTarget}/${rhkStats.targetMonthly}`
                    : `${donutData.upcoming.pct}%`}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F1F3F6] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(16, Math.min(100, (rhkStats.remainingTarget / rhkStats.targetMonthly) * 100))}%`,
                    backgroundColor: '#1C75FF',
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, rgba(255,255,255,0.35) 0px, rgba(255,255,255,0.35) 2px, transparent 2px, transparent 5px)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* CARD 6: Tren Produktivitas (Matching "Productivity Trend" Dual Spline Chart) */}
        <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#111315]">Tren Produktivitas</h2>
            <button
              type="button"
              onClick={() =>
                setTrendRange((prev) =>
                  prev === 'Harian' ? 'Mingguan' : prev === 'Mingguan' ? 'Bulanan' : 'Harian'
                )
              }
              className="px-3 py-1.5 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] border border-[#ECEEF2] text-xs font-semibold text-[#111315] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
              <span>{trendRange}</span>
            </button>
          </div>

          {/* Inner Soft Gray Chart Frame */}
          <div className="mt-4 p-3.5 rounded-[20px] bg-[#F7F8FA] border border-[#F0F1F4]">
            {/* Legend Pills matching reference */}
            <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#1B1D21] text-white text-[11px] font-medium flex items-center gap-1.5 tabular-nums">
                <span className="w-2 h-2 rounded-full bg-[#3B8BFF]" />
                <span>{trendConfig.activeLabels[selectedDayIdx]}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white text-[#111315] border border-[#E5E7EB] text-[11px] font-medium flex items-center gap-1.5 tabular-nums">
                <span className="w-2 h-2 rounded-full bg-[#FF4785]" />
                <span>{trendConfig.caseLabels[selectedDayIdx]}</span>
              </span>
            </div>

            {/* Dual Smooth Spline SVG */}
            <div className="relative h-[126px] w-full">
              <svg viewBox="0 0 268 118" className="w-full h-full overflow-visible">
                {/* Vertical guide line at selected day */}
                <line
                  x1={xCoords[selectedDayIdx]}
                  y1="8"
                  x2={xCoords[selectedDayIdx]}
                  y2="112"
                  stroke="#E5E7EB"
                  strokeWidth="1.5"
                />

                {/* Blue Curve */}
                <path
                  d={buildSmoothPath(trendConfig.blueY)}
                  fill="none"
                  stroke="#1C75FF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Pink Curve */}
                <path
                  d={buildSmoothPath(trendConfig.pinkY)}
                  fill="none"
                  stroke="#FF4785"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />

                {/* Active Blue Point */}
                <circle
                  cx={xCoords[selectedDayIdx]}
                  cy={trendConfig.blueY[selectedDayIdx]}
                  r="8"
                  fill="#1C75FF"
                  opacity="0.18"
                />
                <circle
                  cx={xCoords[selectedDayIdx]}
                  cy={trendConfig.blueY[selectedDayIdx]}
                  r="4"
                  fill="#1C75FF"
                />

                {/* Active Pink Point */}
                <circle
                  cx={xCoords[selectedDayIdx]}
                  cy={trendConfig.pinkY[selectedDayIdx]}
                  r="8"
                  fill="#FF4785"
                  opacity="0.18"
                />
                <circle
                  cx={xCoords[selectedDayIdx]}
                  cy={trendConfig.pinkY[selectedDayIdx]}
                  r="4"
                  fill="#FF4785"
                />
              </svg>
            </div>

            {/* Interactive Day Selector Buttons */}
            <div className="grid grid-cols-5 gap-1 mt-1">
              {trendConfig.labels.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    selectedDayIdx === idx
                      ? 'bg-white text-[#111315] border border-[#1B1D21] font-semibold shadow-2xs'
                      : 'text-[#6B7280] hover:text-[#111315]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Summary Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-4 mt-2">
            <div>
              <span className="text-[11px] text-[#6B7280] block">Total Dokumen Aktif</span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-xl font-semibold text-[#111315] tabular-nums">
                  {trendConfig.totalActive}
                </span>
                <span className="text-[11px] font-semibold text-[#16A34A] tabular-nums">
                  ↑ {trendConfig.totalActiveDelta}
                </span>
              </div>
            </div>
            <div>
              <span className="text-[11px] text-[#6B7280] block">Pustaka Intervensi</span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-xl font-semibold text-[#111315] tabular-nums">
                  {trendConfig.totalReview}
                </span>
                <span className="text-[11px] font-semibold text-[#1C75FF] tabular-nums">
                  {trendConfig.totalReviewDelta}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT ARCHIVES & QUICK WORKSPACE ACTIONS */}
      <div className="bg-white rounded-[26px] p-5 sm:p-6 shadow-[0_2px_16px_rgba(17,19,21,0.04)] border border-[#ECEEF2]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F3F4F6]">
          <div>
            <h2 className="text-base font-semibold text-[#111315]">
              Akses Cepat Dokumen & Arsip Terbaru
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Lanjutkan penyuntingan dokumen aktif atau muat ulang arsip laporan yang sudah tersimpan.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={onExportDocx}
              className="px-3.5 py-2 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-[#111315] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-[#1C75FF]" />
              <span>Unduh Word</span>
            </button>
            <button
              type="button"
              onClick={onPrint}
              className="px-3.5 py-2 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-[#111315] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#16B34A]" />
              <span>Cetak PDF</span>
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="px-3.5 py-2 rounded-full bg-[#F5F6F8] hover:bg-[#EAECEF] text-[#111315] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-[#FF4785]" />
              <span>Plugin & Pengaturan</span>
            </button>
          </div>
        </div>

        {archives.length === 0 ? (
          <div className="py-8 text-center space-y-3">
            <p className="text-sm font-medium text-[#374151]">
              Belum ada arsip laporan yang disimpan di perangkat ini.
            </p>
            <p className="text-xs text-[#6B7280] max-w-md mx-auto">
              Buka Editor Laporan untuk menyusun laporan RHK pertama Anda — setiap klik Generate otomatis menyimpan nomor surat dan arsip JSON.
            </p>
            <button
              type="button"
              onClick={onOpenEditor}
              className="mt-1 px-5 py-2.5 rounded-full bg-[#1B1D21] hover:bg-[#2C2F36] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Buka Editor Laporan Sekarang</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#F3F4F6] mt-2">
            {archives.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAFAFB] rounded-xl px-2 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#111315] truncate">
                    {item.judul || 'Laporan e-Kinerja Wali Asuh'}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-[#6B7280] mt-0.5 flex-wrap">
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
                  className="px-3.5 py-1.5 rounded-full bg-[#F5F6F8] hover:bg-[#1B1D21] hover:text-white text-[#111315] text-xs font-semibold transition-colors cursor-pointer shrink-0 self-start sm:self-center"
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
