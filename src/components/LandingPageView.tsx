import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  Sliders,
  MessageCircle,
  FileText,
  BookOpen,
  ShieldCheck,
  Phone,
  Upload,
  RotateCcw,
  Globe,
  Mail,
  CheckCircle2,
  Loader2,
  Key,
} from 'lucide-react';
import { LandingPagePluginConfig } from '../utils/landingPlugin';
import { WALI_CONFIRMATION_WA } from '../utils/tokenManager';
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

const FourPointStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16 0C17.2 10.2 21.8 14.8 32 16C21.8 17.2 17.2 21.8 16 32C14.8 21.8 10.2 17.2 0 16C10.2 14.8 14.8 10.2 16 0Z" />
  </svg>
);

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
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [showTokenPanelWhileLoggedIn, setShowTokenPanelWhileLoggedIn] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isInstitutional = config.themeStyle === 'institutional_clean';

  const pageBg = isInstitutional
    ? 'bg-white text-[#1E2025]'
    : 'bg-[#FCFBF9] text-[#1E2025]';

  const navBg = isInstitutional
    ? 'bg-[#EEF2FA]/95 border-[#DCE3F5]'
    : 'bg-[#DCE3F5]/95 border-[#CBD5EE]';

  const surfaceCard =
    'bg-white border-[#E2E8F5] shadow-[0_6px_24px_rgba(45,69,135,0.06)]';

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

  const heroSlides = [
    {
      headline: config.heroHeadline || 'Tingkatkan Kinerja Dengan',
      accent: config.heroAccentText || 'Laporan Kerja Formal',
      subheadline: config.heroSubheadline,
    },
    {
      headline: 'Ribuan Variasi Parafrase',
      accent: 'Anti-Duplikat Otomatis',
      subheadline:
        'Setiap hasil generate memadukan basis pengetahuan Pekerjaan Sosial & ratusan template asrama sehingga naskah dinas selalu unik dan sesuai konteks lapangan.',
    },
    {
      headline: 'Dokumentasi Kegiatan &',
      accent: 'Foto Tak Terbatas',
      subheadline:
        'Tambahkan tabel Laporan Kegiatan per RHK dengan foto unlimited, pengaturan skala foto, tanda tangan QR digital, serta ekspor langsung ke Word (.docx) dan PDF.',
    },
  ];

  const activeSlide = heroSlides[activeSlideIdx] || heroSlides[0];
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
        onShowToast('Foto hero landing page berhasil diperbarui!', 'success');
      }
    } catch {
      if (onShowToast) {
        onShowToast('Gagal memproses foto hero landing page.', 'error');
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
      onShowToast('Foto hero dikembalikan ke gambar bawaan.', 'info');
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

  return (
    <div
      className={`fixed inset-0 z-[90] overflow-y-auto flex flex-col justify-between no-print ${pageBg}`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Top Navigation Bar (Periwinkle / Soft Slate Header Matching Reference) */}
      <header className={`sticky top-0 z-30 backdrop-blur-md border-b ${navBg}`}>
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Clean Brand Wordmark */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('landing-beranda');
            }}
            className="text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap shrink-0 flex items-center gap-1"
          >
            <span className="text-[#1E2025]">{brandFirstWord}</span>
            {brandRestWords && (
              <span style={{ color: cobaltAccent }}>{brandRestWords}</span>
            )}
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-[13px] font-medium">
            <button
              type="button"
              onClick={() => scrollToSection('landing-beranda')}
              className="whitespace-nowrap shrink-0 cursor-pointer font-semibold transition-colors"
              style={{ color: cobaltAccent }}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('landing-program')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:underline ${mutedText}`}
            >
              Program RHK
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('landing-login')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:underline ${mutedText}`}
            >
              Aktivasi & Token
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('landing-kontak')}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:underline ${mutedText}`}
            >
              Kontak Wali
            </button>
          </nav>

          {/* Zone 3: Primary Action & Login/Settings */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {isLoggedIn && onOpenSettingsPlugin ? (
              <button
                type="button"
                onClick={onOpenSettingsPlugin}
                className={`text-xs sm:text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${mutedText} hover:text-[#1E2025]`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Atur Landing Page</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => scrollToSection('landing-login')}
                className={`text-xs sm:text-[13px] font-semibold cursor-pointer whitespace-nowrap transition-colors ${mutedText} hover:text-[#1E2025]`}
              >
                Masuk Token
              </button>
            )}

            <button
              type="button"
              onClick={handlePrimaryAction}
              className="px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold text-white transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
              style={{ backgroundColor: cobaltAccent }}
            >
              {isLoggedIn ? config.ctaPrimaryText : 'Aktivasi / Masuk'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* HERO SECTION (Matching Reference Split Architecture + Cobalt Arch + Uploadable Photo) */}
        <section
          id="landing-beranda"
          className="relative max-w-[1160px] mx-auto px-4 sm:px-8 pt-8 pb-10 sm:py-14 lg:py-16 overflow-hidden"
        >
          {/* Decorative Subtle Four-Point Geometric Stars */}
          <FourPointStar className="hidden sm:block absolute top-8 left-[28%] w-5 h-5 text-[#BCC8E6] pointer-events-none" />
          <FourPointStar className="hidden sm:block absolute top-14 left-[54%] w-6 h-6 text-[#BCC8E6] rotate-12 pointer-events-none" />
          <FourPointStar className="hidden sm:block absolute bottom-20 left-[44%] w-5 h-5 text-[#CBD5EE] pointer-events-none" />
          <FourPointStar className="hidden sm:block absolute bottom-10 left-[18%] w-4 h-4 text-[#C4D0EB] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 relative z-10">
            {/* LEFT COLUMN: Typography Headline + Outline Accent + Dual CTA + Call Us */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <p className={`text-xs font-medium tracking-wide ${mutedText}`}>
                {config.heroKicker}
              </p>

              <h1
                style={{ textWrap: 'balance' }}
                className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.14]"
              >
                <span className="text-[#1E2025]">
                  {activeSlide.headline}{' '}
                </span>
                <span
                  className="inline-block font-extrabold"
                  style={{
                    color: 'transparent',
                    WebkitTextStroke: `1.6px ${cobaltAccent}`,
                  }}
                >
                  {activeSlide.accent}
                </span>
              </h1>

              <p
                className={`text-sm sm:text-[15px] leading-relaxed max-w-[50ch] mx-auto lg:mx-0 ${mutedText}`}
              >
                {activeSlide.subheadline}
              </p>

              {/* CTA Pair */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shadow-sm"
                  style={{ backgroundColor: cobaltAccent }}
                >
                  <span>{config.ctaPrimaryText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleSecondaryAction}
                  className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold border bg-white border-[#B9C2D3] hover:bg-[#F3F6FC] text-[#2F3747] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {config.ctaSecondaryText}
                </button>
              </div>

              {/* Social Icons & "Call Us / Hubungi Wali" Strip */}
              <div className="pt-3 flex flex-col items-center lg:items-start gap-2.5">
                <div className="flex items-center gap-2.5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp Key Wali"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105"
                    style={{ backgroundColor: cobaltAccent }}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection('landing-program')}
                    title="Program RHK"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 cursor-pointer"
                    style={{ backgroundColor: cobaltAccent }}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('landing-login')}
                    title="Aktivasi & Login Token"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105 cursor-pointer"
                    style={{ backgroundColor: cobaltAccent }}
                  >
                    <Globe className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Konfirmasi Pembayaran"
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:scale-105"
                    style={{ backgroundColor: cobaltAccent }}
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold hover:underline"
                  style={{ color: cobaltAccent }}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Hubungi Wali : {config.waliContactPhone || '081352264191'}</span>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: Signature Cobalt Arch Frame + Uploadable Photo + Floating Counter Pill */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="relative w-full max-w-[360px] sm:max-w-[420px] pt-4 pl-4 sm:pl-6">
                {/* Outer Offset Cobalt Outline Arch */}
                <div
                  className="absolute inset-0 -top-1 left-2 right-4 bottom-3 rounded-tl-[160px] sm:rounded-tl-[200px] rounded-tr-[24px] rounded-bl-[24px] rounded-br-[96px] pointer-events-none"
                  style={{ border: `1.5px solid ${cobaltAccent}` }}
                />

                {/* Filled Cobalt Arch Container Hosting the Photo */}
                <div
                  className="relative w-full aspect-[4/4.2] rounded-tl-[155px] sm:rounded-tl-[195px] rounded-tr-[22px] rounded-bl-[22px] rounded-br-[92px] overflow-hidden shadow-lg"
                  style={{ backgroundColor: cobaltAccent }}
                >
                  {!imgError ? (
                    <img
                      src={currentHeroImg}
                      alt="Foto Profil Utama Wali Asuh dan Pendamping Sosial"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center bg-gradient-to-br from-[#3B58A6] to-[#233975]">
                      <ShieldCheck className="w-12 h-12 mb-2 opacity-85" />
                      <span className="text-sm font-semibold">{config.brandName}</span>
                    </div>
                  )}

                  {/* Direct Photo Upload Button Overlay (Always Accessible on Landing Page) */}
                  {onUpdateConfig && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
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
                        className="px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#1E2025] border border-[#D3DCF2] shadow-md text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95"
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
                          className="p-1.5 rounded-full bg-white/95 hover:bg-white text-[#1E2025] border border-[#D3DCF2] shadow-md cursor-pointer"
                          title="Kembalikan foto bawaan"
                        >
                          <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Floating Cobalt Capsule Card at Bottom-Left (Matching "30K Enrolled Students") */}
                <div
                  className="relative sm:absolute sm:-left-6 sm:bottom-5 mt-3 sm:mt-0 mx-auto sm:mx-0 w-fit z-20 rounded-full px-3.5 py-2 border-2 border-white shadow-lg flex items-center gap-3 text-white"
                  style={{ backgroundColor: cobaltAccent }}
                >
                  <div className="flex -space-x-2 shrink-0">
                    <span className="w-7 h-7 rounded-full bg-[#E8EEF9] text-[#284083] border-2 border-white text-[10px] font-bold flex items-center justify-center">
                      WA
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#FFE4B5] text-[#7A4A00] border-2 border-white text-[10px] font-bold flex items-center justify-center">
                      PS
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#D1FAE5] text-[#065F46] border-2 border-white text-[10px] font-bold flex items-center justify-center">
                      SR
                    </span>
                  </div>
                  <div className="leading-tight pr-1">
                    <div className="text-xs font-bold tabular-nums">
                      {config.heroStatBadgeText || '1.000+ Kasus RHK'}
                    </div>
                    <div className="text-[10px] text-white/85 font-medium">
                      Terverifikasi Permensos
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Center Interactive Carousel Dots (Matching Screenshot) */}
          <div className="flex items-center justify-center gap-2.5 pt-8 sm:pt-10">
            {heroSlides.map((_, idx) => {
              const isActive = activeSlideIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    isActive ? 'w-6' : 'w-2.5'
                  }`}
                  style={{
                    backgroundColor: isActive ? cobaltAccent : '#222630',
                  }}
                />
              );
            })}
          </div>
        </section>

        {/* SECTION: AKTIVASI, KONFIRMASI PEMBAYARAN MANUAL & LOGIN TOKEN */}
        {(!isLoggedIn || showTokenPanelWhileLoggedIn) && onLoginSuccess && (
          <section
            id="landing-login"
            className="border-t border-[#E6ECF8] bg-[#F4F7FC] py-10 sm:py-12"
          >
            <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
              <LoginModal
                onLoginSuccess={onLoginSuccess}
                showToast={(msg, type) => {
                  if (onShowToast) onShowToast(msg, type);
                }}
                exhaustedMessage={exhaustedMessage}
                waliContactPhone={config.waliContactPhone || '081352264191'}
                priceLabel={config.priceLabel || 'Rp 25.000 / 25 Generate'}
              />
            </div>
          </section>
        )}

        {/* SECTION: PROGRAM RHK & KEUNGGULAN NASKAH DINAS */}
        <section
          id="landing-program"
          className="border-t border-[#E6ECF8] bg-white"
        >
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: cobaltAccent }}>
                  Tata Naskah Dinas Permensos RI No. 8 Tahun 2022
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
                  Struktur Kerja Formal Pekerja Sosial & Wali Asuh
                </h2>
              </div>
              <span className={`text-xs font-medium tabular-nums ${mutedText}`}>
                {totalTemplates}+ Template Kasus · {archivesCount} Arsip Tersimpan
              </span>
            </div>

            {(config.showStatsSection || config.showDashboardShowcase) && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className={`rounded-2xl p-5 border ${surfaceCard}`}>
                  <div className="flex items-center gap-2 text-xs font-semibold mb-1.5">
                    <BookOpen className="w-4 h-4 text-[#3B58A6]" />
                    <span>Template & Variasi RHK</span>
                  </div>
                  <div className="text-2xl font-bold tabular-nums">{totalTemplates}+</div>
                  <p className={`text-xs mt-1 ${mutedText}`}>
                    Mencakup RHK 1–6 serta 125+ dinamika pembinaan asrama harian.
                  </p>
                </div>
                <div className={`rounded-2xl p-5 border ${surfaceCard}`}>
                  <div className="flex items-center gap-2 text-xs font-semibold mb-1.5">
                    <FileText className="w-4 h-4 text-[#16A34A]" />
                    <span>Arsip Laporan Lokal</span>
                  </div>
                  <div className="text-2xl font-bold tabular-nums">{archivesCount}</div>
                  <p className={`text-xs mt-1 ${mutedText}`}>
                    Tersimpan rapi untuk cetak ulang PDF atau ekspor Word kapan saja.
                  </p>
                </div>
                <div className={`rounded-2xl p-5 border ${surfaceCard}`}>
                  <div className="flex items-center gap-2 text-xs font-semibold mb-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#3B58A6]" />
                    <span>Standar Penulisan</span>
                  </div>
                  <div className="text-sm font-bold">Permensos RI No. 8/2022</div>
                  <p className={`text-xs mt-1 ${mutedText}`}>
                    Format Arial 12pt, margin dinas resmi, kop tunggal & validasi QR.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className={`rounded-2xl p-5 border space-y-2 ${surfaceCard}`}>
                <div className="text-xs font-bold" style={{ color: cobaltAccent }}>
                  01. Format Naskah Dinas Formal
                </div>
                <h3 className="text-sm font-bold">Struktur Laporan I–V Kemensos</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Judul resmi terkunci sesuai RHK disertai subjudul permasalahan yang dipilih dan kop tunggal Pusdiklatbangprof.
                </p>
              </div>
              <div className={`rounded-2xl p-5 border space-y-2 ${surfaceCard}`}>
                <div className="text-xs font-bold" style={{ color: cobaltAccent }}>
                  02. Parafrase Unik Anti-Duplikat
                </div>
                <h3 className="text-sm font-bold">20.000+ Kombinasi Kalimat</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Setiap klik generate menyusun kalimat berbeda berbasis teori Pekerjaan Sosial agar laporan tidak monoton.
                </p>
              </div>
              <div className={`rounded-2xl p-5 border space-y-2 ${surfaceCard}`}>
                <div className="text-xs font-bold" style={{ color: cobaltAccent }}>
                  03. Tabel Kegiatan & Foto Unlimited
                </div>
                <h3 className="text-sm font-bold">Skala Foto & Dokumentasi Fleksibel</h3>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Atur skala foto laporan dan lampiran dokumentasi dengan bebas, tambah foto dokumentasi unlimited, serta tanda tangan akhir.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: WALI ASUH & MANUAL PAYMENT CONFIRMATION */}
        {config.showPricingSection && (
          <section
            id="landing-wali"
            className="max-w-[1160px] mx-auto px-4 sm:px-8 py-10 sm:py-12"
          >
            <div
              id="landing-kontak"
              className={`rounded-3xl p-6 sm:p-8 border flex flex-col md:flex-row md:items-center justify-between gap-6 ${surfaceCard}`}
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span className="text-sm font-bold">{config.priceLabel}</span>
                  <span className={`text-xs ${mutedText}`}>· Mekanisme Pembayaran Manual</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                  Konfirmasi Pembayaran & Aktivasi Token Akses
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                  Setelah melakukan pembayaran manual, kirim bukti konfirmasi ke Key Wali{' '}
                  <strong className="font-mono text-current">{config.waliContactPhone || '081352264191'}</strong>.
                  Token akses 30 hari / kuota generate akan diterbitkan setelah konfirmasi diverifikasi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konfirmasi ({config.waliContactPhone || '081352264191'})</span>
                </a>
                {isLoggedIn && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowTokenPanelWhileLoggedIn((prev) => !prev);
                      setTimeout(() => scrollToSection('landing-login'), 80);
                    }}
                    className="px-4 py-3 rounded-full border border-[#CBD5EE] bg-[#F8FAFF] hover:bg-[#EEF2FA] text-[#284083] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Key className="w-4 h-4" />
                    <span>{showTokenPanelWhileLoggedIn ? 'Tutup Panel Token' : 'Kelola Token'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePrimaryAction}
                  className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: cobaltAccent }}
                >
                  <span>{isLoggedIn ? 'Masuk Dashboard' : 'Aktivasi & Masuk'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Quiet Minimal Footer */}
      <footer className="border-t py-5 border-[#E5EAF5] bg-white">
        <div
          className={`max-w-[1160px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 text-xs ${mutedText}`}
        >
          <span>{config.brandName} · Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi Kemensos RI</span>
          <span>Konfirmasi Key Wali: {config.waliContactPhone || '081352264191'}</span>
        </div>
      </footer>
    </div>
  );
};
