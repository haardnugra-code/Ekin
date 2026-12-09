import { ReportInputs } from '../types';

export interface WaliAsuhProfile {
  id: string;
  nama: string;
  nip: string;
  tempat: string;
  jabatan: string;
  kepsekJabatan?: string;
  kepsekNama?: string;
  kepsekNip?: string;
  kopUnitKerja?: string;
  updatedAt: string;
}

export interface WaliAutoConfig {
  autoSyncEnabled: boolean;
  autoRememberOnReset: boolean;
  activeProfileId: string | null;
}

export interface ActiveWaliIdentity {
  nama: string;
  nip: string;
  tempat: string;
  kepsekJabatan?: string;
  kepsekNama?: string;
  kepsekNip?: string;
  kopUnitKerja?: string;
  kopAlamat?: string;
  updatedAt: string;
}

const PROFILES_STORAGE_KEY = 'peksos_wali_asuh_profiles_v1';
const AUTO_CONFIG_STORAGE_KEY = 'peksos_wali_asuh_auto_config_v1';
const LAST_ACTIVE_IDENTITY_KEY = 'peksos_last_active_wali_identity_v1';

const INVALID_PLACEHOLDERS = new Set([
  '',
  '-',
  'nama wali asuh',
  'wali asuh',
  'pengguna e-kinerja',
  '................................',
  '...............................................',
]);

export function stripHtmlPlain(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isValidWaliName(name?: string | null): boolean {
  const clean = stripHtmlPlain(name || '').toLowerCase();
  if (!clean) return false;
  if (INVALID_PLACEHOLDERS.has(clean)) return false;
  if (/^\.+$/.test(clean)) return false;
  return clean.length >= 2;
}

export function getWaliAutoConfig(): WaliAutoConfig {
  try {
    const raw = localStorage.getItem(AUTO_CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        autoSyncEnabled:
          parsed.autoSyncEnabled !== undefined ? Boolean(parsed.autoSyncEnabled) : true,
        autoRememberOnReset:
          parsed.autoRememberOnReset !== undefined ? Boolean(parsed.autoRememberOnReset) : true,
        activeProfileId: typeof parsed.activeProfileId === 'string' ? parsed.activeProfileId : null,
      };
    }
  } catch {}
  return {
    autoSyncEnabled: true,
    autoRememberOnReset: true,
    activeProfileId: null,
  };
}

export function saveWaliAutoConfig(patch: Partial<WaliAutoConfig>): WaliAutoConfig {
  const next = { ...getWaliAutoConfig(), ...patch };
  try {
    localStorage.setItem(AUTO_CONFIG_STORAGE_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function getLastActiveWaliIdentity(): ActiveWaliIdentity | null {
  try {
    const raw = localStorage.getItem(LAST_ACTIVE_IDENTITY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && isValidWaliName(parsed.nama)) {
      return parsed;
    }
  } catch {}
  return null;
}

export function saveLastActiveWaliIdentity(inputs: Partial<ReportInputs>): void {
  const cfg = getWaliAutoConfig();
  if (!cfg.autoSyncEnabled) return;
  const cleanNama = stripHtmlPlain(inputs.nama || '');
  if (!isValidWaliName(cleanNama)) return;
  const payload: ActiveWaliIdentity = {
    nama: cleanNama,
    nip: stripHtmlPlain(inputs.nip || ''),
    tempat: stripHtmlPlain(inputs.tempat || ''),
    kepsekJabatan: stripHtmlPlain(inputs.kepsekJabatan || ''),
    kepsekNama: stripHtmlPlain(inputs.kepsekNama || ''),
    kepsekNip: stripHtmlPlain(inputs.kepsekNip || ''),
    kopUnitKerja: stripHtmlPlain(inputs.kopUnitKerja || ''),
    kopAlamat: stripHtmlPlain(inputs.kopAlamat || ''),
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(LAST_ACTIVE_IDENTITY_KEY, JSON.stringify(payload));
  } catch {}
}

export function getSavedWaliProfiles(): WaliAsuhProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((p) => p && isValidWaliName(p.nama));
  } catch {
    return [];
  }
}

function persistProfiles(profiles: WaliAsuhProfile[]): void {
  try {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {}
}

export function upsertWaliProfile(input: {
  id?: string;
  nama: string;
  nip?: string;
  tempat?: string;
  jabatan?: string;
  kepsekJabatan?: string;
  kepsekNama?: string;
  kepsekNip?: string;
  kopUnitKerja?: string;
}): { profiles: WaliAsuhProfile[]; savedProfile: WaliAsuhProfile | null } {
  const cleanNama = stripHtmlPlain(input.nama);
  if (!isValidWaliName(cleanNama)) {
    return { profiles: getSavedWaliProfiles(), savedProfile: null };
  }

  const cleanNip = stripHtmlPlain(input.nip || '');
  const existing = getSavedWaliProfiles();
  const normalizedTarget = cleanNama.toLowerCase();

  const matchIndex = existing.findIndex(
    (p) =>
      (input.id && p.id === input.id) ||
      p.nama.trim().toLowerCase() === normalizedTarget ||
      (cleanNip && cleanNip !== '-' && p.nip.trim() === cleanNip)
  );

  const nowIso = new Date().toISOString();
  let savedProfile: WaliAsuhProfile;
  let nextList: WaliAsuhProfile[];

  if (matchIndex >= 0) {
    const current = existing[matchIndex];
    savedProfile = {
      ...current,
      nama: cleanNama,
      nip: cleanNip || current.nip || '',
      tempat: stripHtmlPlain(input.tempat || '') || current.tempat || 'Palembang',
      jabatan: stripHtmlPlain(input.jabatan || '') || current.jabatan || 'Wali Asuh / Pekerja Sosial',
      kepsekJabatan:
        input.kepsekJabatan !== undefined
          ? stripHtmlPlain(input.kepsekJabatan)
          : current.kepsekJabatan,
      kepsekNama:
        input.kepsekNama !== undefined ? stripHtmlPlain(input.kepsekNama) : current.kepsekNama,
      kepsekNip:
        input.kepsekNip !== undefined ? stripHtmlPlain(input.kepsekNip) : current.kepsekNip,
      kopUnitKerja:
        input.kopUnitKerja !== undefined
          ? stripHtmlPlain(input.kopUnitKerja)
          : current.kopUnitKerja,
      updatedAt: nowIso,
    };
    nextList = [...existing];
    nextList[matchIndex] = savedProfile;
  } else {
    savedProfile = {
      id: input.id || `wali-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      nama: cleanNama,
      nip: cleanNip,
      tempat: stripHtmlPlain(input.tempat || '') || 'Palembang',
      jabatan: stripHtmlPlain(input.jabatan || '') || 'Wali Asuh / Pekerja Sosial',
      kepsekJabatan: stripHtmlPlain(input.kepsekJabatan || ''),
      kepsekNama: stripHtmlPlain(input.kepsekNama || ''),
      kepsekNip: stripHtmlPlain(input.kepsekNip || ''),
      kopUnitKerja: stripHtmlPlain(input.kopUnitKerja || ''),
      updatedAt: nowIso,
    };
    nextList = [savedProfile, ...existing].slice(0, 30);
  }

  persistProfiles(nextList);
  saveWaliAutoConfig({ activeProfileId: savedProfile.id });
  return { profiles: nextList, savedProfile };
}

export function deleteWaliProfile(id: string): WaliAsuhProfile[] {
  const next = getSavedWaliProfiles().filter((p) => p.id !== id);
  persistProfiles(next);
  const cfg = getWaliAutoConfig();
  if (cfg.activeProfileId === id) {
    saveWaliAutoConfig({ activeProfileId: next[0]?.id || null });
  }
  return next;
}

export function getActiveWaliProfile(): WaliAsuhProfile | null {
  const profiles = getSavedWaliProfiles();
  if (profiles.length === 0) return null;
  const cfg = getWaliAutoConfig();
  if (cfg.activeProfileId) {
    const found = profiles.find((p) => p.id === cfg.activeProfileId);
    if (found) return found;
  }
  return profiles[0];
}

export function getNextRotatedWaliProfile(currentNama?: string): WaliAsuhProfile | null {
  const profiles = getSavedWaliProfiles();
  if (profiles.length <= 1) return profiles[0] || null;
  const cleanCurrent = stripHtmlPlain(currentNama || '').toLowerCase();
  const currentIndex = profiles.findIndex((p) => p.nama.trim().toLowerCase() === cleanCurrent);
  const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % profiles.length : 0;
  const nextProfile = profiles[nextIndex];
  if (nextProfile) {
    saveWaliAutoConfig({ activeProfileId: nextProfile.id });
  }
  return nextProfile || null;
}

export function syncActiveProfileFromInputs(inputs: Partial<ReportInputs>): void {
  saveLastActiveWaliIdentity(inputs);
  const cfg = getWaliAutoConfig();
  if (!cfg.autoSyncEnabled) return;
  if (!isValidWaliName(inputs.nama)) return;
  upsertWaliProfile({
    nama: inputs.nama || '',
    nip: inputs.nip || '',
    tempat: inputs.tempat || '',
    kepsekJabatan: inputs.kepsekJabatan,
    kepsekNama: inputs.kepsekNama,
    kepsekNip: inputs.kepsekNip,
    kopUnitKerja: inputs.kopUnitKerja,
  });
}

export function findSavedProfileByName(nama?: string | null): WaliAsuhProfile | null {
  const clean = stripHtmlPlain(nama || '').toLowerCase();
  if (!isValidWaliName(clean)) return null;
  const profiles = getSavedWaliProfiles();
  return profiles.find((p) => p.nama.trim().toLowerCase() === clean) || null;
}

export function resolveAutomaticIdentityPatch(
  baseInputs: ReportInputs,
  buyerName?: string
): Partial<ReportInputs> {
  const lastActive = getLastActiveWaliIdentity();
  const activeProfile = getActiveWaliProfile();
  const patch: Partial<ReportInputs> = {};

  if (isValidWaliName(baseInputs.nama)) {
    const cleanNama = stripHtmlPlain(baseInputs.nama);
    patch.nama = cleanNama;
    if (!stripHtmlPlain(baseInputs.nip || '')) {
      const matched = findSavedProfileByName(cleanNama);
      if (matched?.nip) {
        patch.nip = matched.nip;
      } else if (
        lastActive &&
        lastActive.nama.trim().toLowerCase() === cleanNama.toLowerCase() &&
        lastActive.nip
      ) {
        patch.nip = lastActive.nip;
      }
    }
    if (!baseInputs.kepsekNama && lastActive?.kepsekNama) patch.kepsekNama = lastActive.kepsekNama;
    if (!baseInputs.kepsekNip && lastActive?.kepsekNip) patch.kepsekNip = lastActive.kepsekNip;
    if (!baseInputs.kepsekJabatan && lastActive?.kepsekJabatan) {
      patch.kepsekJabatan = lastActive.kepsekJabatan;
    }
  } else if (lastActive && isValidWaliName(lastActive.nama)) {
    patch.nama = lastActive.nama;
    if (!baseInputs.nip && lastActive.nip) patch.nip = lastActive.nip;
    if (!baseInputs.tempat && lastActive.tempat) patch.tempat = lastActive.tempat;
    if (!baseInputs.kepsekNama && lastActive.kepsekNama) patch.kepsekNama = lastActive.kepsekNama;
    if (!baseInputs.kepsekNip && lastActive.kepsekNip) patch.kepsekNip = lastActive.kepsekNip;
    if (!baseInputs.kepsekJabatan && lastActive.kepsekJabatan) {
      patch.kepsekJabatan = lastActive.kepsekJabatan;
    }
  } else if (activeProfile && isValidWaliName(activeProfile.nama)) {
    patch.nama = activeProfile.nama;
    if (!baseInputs.nip && activeProfile.nip) patch.nip = activeProfile.nip;
    if (!baseInputs.tempat && activeProfile.tempat) patch.tempat = activeProfile.tempat;
    if (!baseInputs.kepsekNama && activeProfile.kepsekNama) patch.kepsekNama = activeProfile.kepsekNama;
    if (!baseInputs.kepsekNip && activeProfile.kepsekNip) patch.kepsekNip = activeProfile.kepsekNip;
    if (!baseInputs.kepsekJabatan && activeProfile.kepsekJabatan) {
      patch.kepsekJabatan = activeProfile.kepsekJabatan;
    }
  } else if (isValidWaliName(buyerName)) {
    const cleanBuyer = stripHtmlPlain(buyerName || '');
    patch.nama = cleanBuyer;
    const matched = findSavedProfileByName(cleanBuyer);
    if (!baseInputs.nip && matched?.nip) patch.nip = matched.nip;
  }

  return patch;
}
