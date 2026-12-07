import { WALI_CONFIRMATION_KEY } from './tokenManager';

export type LandingThemeStyle = 'soft_modern' | 'institutional_clean';

export interface LandingPagePluginConfig {
  enabled: boolean;
  showOnStartup: boolean;
  themeStyle: LandingThemeStyle;
  brandName: string;
  heroKicker: string;
  heroHeadline: string;
  heroAccentText: string;
  heroSubheadline: string;
  heroImageSrc: string;
  heroStatBadgeText: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  priceLabel: string;
  waliContactPhone: string;
  showStatsSection: boolean;
  showFeaturesSection: boolean;
  showDashboardShowcase: boolean;
  showPricingSection: boolean;
}

const LANDING_PLUGIN_STORAGE_KEY = 'peksos_landing_plugin_config_v2';

export const DEFAULT_LANDING_PLUGIN_CONFIG: LandingPagePluginConfig = {
  enabled: true,
  showOnStartup: true,
  themeStyle: 'soft_modern',
  brandName: 'e-Kinerja Wali Asuh',
  heroKicker: 'Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi · Permensos RI No. 8/2022',
  heroHeadline: 'Tingkatkan Kinerja Dengan',
  heroAccentText: 'Laporan Kerja Formal',
  heroSubheadline:
    'Aplikasi penyusunan laporan kerja harian dan berkala sesuai Tata Naskah Dinas Permensos RI Nomor 8 Tahun 2022, dengan susunan kalimat beragam yang rapi serta siap diunduh ke Word dan PDF.',
  heroImageSrc: '',
  heroStatBadgeText: 'Arsip Kasus RHK 1–6',
  ctaPrimaryText: 'Buka Dashboard',
  ctaSecondaryText: 'Susun Laporan',
  priceLabel: 'Rp 25.000 / 25 Laporan',
  waliContactPhone: WALI_CONFIRMATION_KEY,
  showStatsSection: false,
  showFeaturesSection: false,
  showDashboardShowcase: false,
  showPricingSection: true,
};

export function loadLandingPluginConfig(): LandingPagePluginConfig {
  try {
    const raw = localStorage.getItem(LANDING_PLUGIN_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_LANDING_PLUGIN_CONFIG };
    const parsed = JSON.parse(raw);
    const cleanTheme: LandingThemeStyle =
      parsed.themeStyle === 'institutional_clean' ? 'institutional_clean' : 'soft_modern';
    return {
      ...DEFAULT_LANDING_PLUGIN_CONFIG,
      ...parsed,
      themeStyle: cleanTheme,
    };
  } catch {
    return { ...DEFAULT_LANDING_PLUGIN_CONFIG };
  }
}

export function saveLandingPluginConfig(config: LandingPagePluginConfig): void {
  try {
    localStorage.setItem(LANDING_PLUGIN_STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.warn('Gagal menyimpan konfigurasi Plugin Landing Page:', err);
  }
}

export function resetLandingPluginConfig(): LandingPagePluginConfig {
  saveLandingPluginConfig(DEFAULT_LANDING_PLUGIN_CONFIG);
  return { ...DEFAULT_LANDING_PLUGIN_CONFIG };
}
