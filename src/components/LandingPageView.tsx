import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  Sliders,
  MessageCircle,
  Phone,
  Upload,
  RotateCcw,
  CheckCircle2,
  Loader2,
  Key,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LandingPagePluginConfig } from '../utils/landingPlugin';
import {
  WALI_CONFIRMATION_WA,
  fetchDemoStatus,
  loginAsDemoByIp,
  DemoStatusInfo,
} from '../utils/tokenManager';
import { compressImage } from '../utils/imageCompressor';
import { LoginModal } from './LoginModal';
import defaultHeroPortrait from '../assets/images/hero_edukator_portrait_1796027880798.jpg';

interface LandingPageViewProps {
  config: LandingPagePluginConfig;
  totalTemplates: number;
  archivesCount: number;
  isLoggedIn: boolean;
  onEnterDashboard: () => void;
  onEnterEditor: () => void;
  onOpenSettingsPlugin?: () => void;
  onUpdateConfig?: React.Dispatch<React.SetStateAction<LandingPagePluginConfig>>;
  onShowToast?: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onLoginSuccess?: () => void;
  exhaustedMessage?: string | null;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  config,
  totalTemplates,
  archivesCount,
  isLoggedIn,
  onEnterDashboard,
  onEnterEditor,
  onOpenSettingsPlugin,
  onUpdateConfig,
  onShowToast,
  onLoginSuccess,
  exhaustedMessage,
}) => {
  const [isUploadingPhoto, setIsUploadingPhoto] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [showTokenPanelWhileLoggedIn, setShowTokenPanelWhileLoggedIn] = useState<boolean>(false);
  const [demoStatus, setDemoStatus] = useState<DemoStatusInfo | null>(null);
  const [isDemoLoading, setIsDemoLoading] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (isLoggedIn) return;
    let active = true;
    fetchDemoStatus().then((st) => {
      if (active) setDemoStatus(st);
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn]);

  const isInstitutional = config.themeStyle === 'institutional_clean';
  const pageBg = isInstitutional ? 'bg-white text-[#1E2025]' : 'bg-[#FCFBF9] text-[#1E2025]';
  const mutedText = 'text-[#5C6475]';
  const cobaltAccent = '#3B58A6';

  const cleanWaPhone = (config.waliContactPhone || '081352264191').replace(/[^0-9]/g, '');
  const waHref = `https://wa.me/${
    cleanWaPhone.startsWith('0') ? '62' + cleanWaPhone.slice(1) : cleanWaPhone || WALI_CONFIRMATION_WA
  }?text=${encodeURIComponent(
    `Halo Key Wali (${config.waliContactPhone || '081352264191'}), saya ingin konfirmasi pembayaran manual ${config.priceLabel} untuk layanan ${config.brandName}.`
  )}`;

  const brandParts = (config.brandName || 'e-Kinerja Wali Asuh').trim().split(/\s+/);
  const brandFirstWord = brandParts[0] || 'e-Kinerja';
  const brandRestWords = brandParts.slice(1).join(' ');
  const currentHeroImg = !imgError && config.heroImageSrc ? config.heroImageSrc : defaultHeroPortrait;

  const handleHeroPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUpdateConfig) return;

    setIsUploadingPhoto(true);
    setImgError(false);
    try {
      const compressed = await compressImage(file, {
        maxWidth: 1000,
        maxHeight: 1200,
        quality: 0.84,
      });
      onUpdateConfig((prev) => ({
        ...prev,
        heroImageSrc: compressed,
      }));
      if (onShowToast) {
        onShowToast('Foto utama landing page berhasil diperbarui.', 'success');
      }
    } catch {
      if (onShowToast) {
        onShowToast('Gagal memproses foto landing page.', 'error');
      }
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleResetHeroPhoto = () => {
    if (!onUpdateConfig) return;
    setImgError(false);
    onUpdateConfig((prev) => ({
      ...prev,
      heroImageSrc: '',
    }));
    if (onShowToast) {
      onShowToast('Foto dikembalikan ke gambar bawaan.', 'info');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrimaryAction = () => {
    if (isLoggedIn) {
      onEnterDashboard();
    } else {
      scrollToSection('landing-login');
    }
  };

  const handleSecondaryAction = () => {
    if (isLoggedIn) {
      onEnterEditor();
    } else {
      scrollToSection('landing-login');
    }
  };

  const handleHeroDemoLogin = async () => {
    if (!onLoginSuccess) {
      scrollToSection('landing-login');
      return;
    }
    setIsDemoLoading(true);
    try {
      const res = await loginAsDemoByIp();
      if (res.status) {
        setDemoStatus(res.status);
      }
      if (res.valid) {
        onShowToast?.(res.message, 'success');
        onLoginSuccess();
      } else {
        onShowToast?.(res.message, 'error');
        scrollToSection('landing-login');
      }
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[90] overflow-y-auto flex flex-col justify-between no-print ${pageBg}`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Top Bar: Clean 3-Zone Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5EAF5]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#landing-beranda"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('landing-beranda');
            }}
            className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 flex items-center gap-1"
          >
            <span className="text-[#1E2025]">{brandFirstWord}</span>
            {brandRestWords && <span style={{ color: cobaltAccent }}>{brandRestWords}</span>}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#5C6475]">
            <button
              type="button"
              onClick={() => scrollToSection('landing-program')}
              className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E2025] transition-colors"
            >
              Ringkasan Fitur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('landing-login')}
              className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E2025] transition-colors"
            >
              Aktivasi Token
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('landing-kontak')}
              className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E2025] transition-colors"
            >
              Konfirmasi Wali
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {isLoggedIn && onOpenSettingsPlugin ? (
              <button
                type="button"
                onClick={onOpenSettingsPlugin}
                className="text-xs sm:text-[13px] font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap text-[#5C6475] hover:text-[#1E2025]"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Atur Landing</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection('landing-login')}
                className="text-xs sm:text-[13px] font-medium cursor-pointer whitespace-nowrap text-[#5C6475] hover:text-[#1E2025]"
              >
                Masuk Token
              </button>
            )}

            <button
              type="button"
              onClick={handlePrimaryAction}
              className="px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
              style={{ backgroundColor: cobaltAccent }}
            >
              {isLoggedIn ? config.ctaPrimaryText : 'Aktivasi / Masuk'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Clean Distraction-Free Hero Split */}
        <section
          id="landing-beranda"
          className="max-w-[1120px] mx-auto px-4 sm:px-8 py-10 sm:py-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: cobaltAccent }}>
                {config.heroKicker}
              </p>

              <h1
                style={{ textWrap: 'balance' }}
                className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.15] text-[#1E2025]"
              >
                {config.heroHeadline}{' '}
                <span style={{ color: cobaltAccent }}>{config.heroAccentText}</span>
              </h1>

              <p className={`text-sm sm:text-base leading-relaxed max-w-[54ch] mx-auto lg:mx-0 ${mutedText}`}>
                {config.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: cobaltAccent }}
                >
                  <span>{config.ctaPrimaryText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleSecondaryAction}
                  className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#1E2025] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {config.ctaSecondaryText}
                </button>

                {!isLoggedIn && onLoginSuccess && (
                  <button
                    type="button"
                    disabled={isDemoLoading}
                    onClick={handleHeroDemoLogin}
                    className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap border ${
                      demoStatus?.exhausted
                        ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                        : 'border-[#1E2025] bg-[#1E2025] text-white hover:bg-[#2E323B]'
                    }`}
                    title="Masuk Demo tanpa token untuk membuat 1 laporan per alamat IP"
                  >
                    {isDemoLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span>
                      {demoStatus?.exhausted
                        ? 'Kuota Demo IP Habis (0/1)'
                        : 'Coba Demo Gratis (1x/IP)'}
                    </span>
                  </button>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#5C6475]">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                  style={{ color: cobaltAccent }}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Key Wali: {config.waliContactPhone || '081352264191'}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Contoh Kasus RHK 1–6 Lengkap</span>
              </div>
            </div>

            {/* Right Column: Clean Portrait Frame with Upload Photo Option */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] aspect-[4/4.3] rounded-2xl overflow-hidden border border-[#DCE3F5] bg-[#EEF2FA] shadow-sm">
                {!imgError ? (
                  <img
                    src={currentHeroImg}
                    alt="Foto Profil Utama Wali Asuh dan Pendamping Sosial"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#284083] p-6 text-center">
                    <ShieldCheck className="w-10 h-10 mb-2 opacity-80" />
                    <span className="text-sm font-semibold">{config.brandName}</span>
                  </div>
                )}

                {onUpdateConfig && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleHeroPhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploadingPhoto}
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-[#1E2025] border border-[#D3DCF2] shadow-xs text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
                      title="Upload foto sendiri untuk mengganti gambar ini"
                    >
                      {isUploadingPhoto ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#3B58A6]" />
                      ) : (
                        <Upload className="w-3.5 h-3.5 text-[#3B58A6]" />
                      )}
                      <span>{isUploadingPhoto ? 'Memproses...' : 'Ganti Foto'}</span>
                    </button>

                    {config.heroImageSrc && (
                      <button
                        type="button"
                        onClick={handleResetHeroPhoto}
                        className="p-1.5 rounded-lg bg-white/95 hover:bg-white text-[#1E2025] border border-[#D3DCF2] shadow-xs cursor-pointer"
                        title="Kembalikan foto bawaan"
                      >
                        <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Compact 3-Column Feature Strip */}
        <section id="landing-program" className="border-t border-[#E6ECF8] bg-white">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1E2025]">
                Standar Kerja Formal Kemensos RI
              </h2>
              <span className={`text-xs font-medium tabular-nums ${mutedText}`}>
                RHK 1–6 Lengkap · {archivesCount} Arsip Tersimpan
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-xl p-5 border border-[#E5EAF5] bg-[#FAFBFE] space-y-1.5">
                <div className="text-xs font-semibold" style={{ color: cobaltAccent }}>
                  01 · Permensos RI No. 8/2022
                </div>
                <h3 className="text-sm font-bold text-[#1E2025]">Struktur Naskah Dinas Resmi</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Judul terkunci sesuai RHK 1–6 disertai subjudul masalah, margin dinas, dan kop tunggal unit kerja.
                </p>
              </div>

              <div className="rounded-xl p-5 border border-[#E5EAF5] bg-[#FAFBFE] space-y-1.5">
                <div className="text-xs font-semibold" style={{ color: cobaltAccent }}>
                  02 · Bahasa Alami &amp; Beragam
                </div>
                <h3 className="text-sm font-bold text-[#1E2025]">Setiap Laporan Tertulis Berbeda</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Setiap laporan disusun dengan kalimat yang wajar seperti tulisan sendiri, tidak kaku, dan siap diunduh ke Word atau PDF.
                </p>
              </div>

              <div className="rounded-xl p-5 border border-[#E5EAF5] bg-[#FAFBFE] space-y-1.5">
                <div className="text-xs font-semibold" style={{ color: cobaltAccent }}>
                  03 · Dokumentasi Fleksibel
                </div>
                <h3 className="text-sm font-bold text-[#1E2025]">Tabel Kegiatan & Foto Unlimited</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Lampirkan foto tak terbatas, atur skala foto laporan dan dokumentasi, serta tanda tangan digital QR.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Login & Token Activation Section */}
        {(!isLoggedIn || showTokenPanelWhileLoggedIn) && onLoginSuccess && (
          <section id="landing-login" className="border-t border-[#E6ECF8] bg-[#F4F7FC] py-10">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-8">
              <LoginModal
                onLoginSuccess={onLoginSuccess}
                showToast={(msg, type) => {
                  if (onShowToast) onShowToast(msg, type);
                }}
                exhaustedMessage={exhaustedMessage}
                waliContactPhone={config.waliContactPhone || '081352264191'}
                priceLabel={config.priceLabel || 'Rp 25.000 / 25 Laporan'}
              />
            </div>
          </section>
        )}

        {/* Simple Manual Payment Confirmation Strip */}
        {config.showPricingSection && (
          <section id="landing-kontak" className="border-t border-[#E6ECF8] bg-white">
            <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-9 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#16A34A]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{config.priceLabel} · Pembayaran Manual</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1E2025]">
                  Konfirmasi Pembayaran untuk Mendapatkan Token Akses
                </h3>
                <p className={`text-xs sm:text-sm ${mutedText}`}>
                  Kirim bukti konfirmasi ke Key Wali{' '}
                  <strong className="font-mono text-[#1E2025]">
                    {config.waliContactPhone || '081352264191'}
                  </strong>
                  . Akun baru otomatis tersimpan terpisah dalam JSON sekolah Anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konfirmasi WA</span>
                </a>
                {isLoggedIn && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowTokenPanelWhileLoggedIn((prev) => !prev);
                      setTimeout(() => scrollToSection('landing-login'), 80);
                    }}
                    className="px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#1E2025] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>{showTokenPanelWhileLoggedIn ? 'Tutup Token' : 'Kelola Token'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: cobaltAccent }}
                >
                  <span>{isLoggedIn ? 'Buka Dashboard' : 'Masuk Token'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t py-4 border-[#E5EAF5] bg-[#FAFBFE]">
        <div
          className={`max-w-[1120px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-xs ${mutedText}`}
        >
          <span>{config.brandName} · Pusdiklatbangprof Kemensos RI</span>
          <span>Key Wali: {config.waliContactPhone || '081352264191'}</span>
        </div>
      </footer>
    </div>
  );
};
