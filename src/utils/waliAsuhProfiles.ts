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

export interface KepsekProfile {
  nama: string;
  nip: string;
  jabatan?: string;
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
const KEPSEK_PROFILES_STORAGE_KEY = 'peksos_kepsek_profiles_v1';
const AUTO_CONFIG_STORAGE_KEY = 'peksos_wali_asuh_auto_config_v1';
const LAST_ACTIVE_IDENTITY_KEY = 'peksos_last_active_wali_identity_v1';

const INVALID_PLACEHOLDERS = new Set([
  '',
  '-',
  'nama wali asuh',
  'wali asuh',
  'pengguna e-kinerja',
  '(belum diisi)',
  '(nama kepala sekolah)',
  '................................',
  '...............................................',
]);

const BUILTIN_SEED_PROFILES: WaliAsuhProfile[] = [
  {
    id: 'builtin-ardian',
    nama: 'M Ardian Nugraha',
    nip: '199202042026221001',
    tempat: 'Palembang',
    jabatan: 'Wali Asuh / Pekerja Sosial',
    kepsekJabatan: 'Kepala Sekolah Rakyat Terintegrasi 31 Palembang',
    updatedAt: '2026-07-30T00:00:00.000Z',
  },
  {
    id: 'builtin-demo',
    nama: 'Pengguna Demo Wali Asuh',
    nip: '199001012026011001',
    tempat: 'Palembang',
    jabatan: 'Wali Asuh / Pekerja Sosial',
    kepsekJabatan: 'Kepala Sekolah Rakyat Terintegrasi 31 Palembang',
    updatedAt: '2026-07-30T00:00:00.000Z',
  },
];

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

export function isValidNip(nip?: string | null): boolean {
  const clean = stripHtmlPlain(nip || '').trim();
  if (!clean) return false;
  const lower = clean.toLowerCase();
  if (INVALID_PLACEHOLDERS.has(lower)) return false;
  if (lower === 'nip' || lower === 'nip.' || lower === '-' || lower === '0') return false;
  if (/^[.\-_\s]+$/.test(clean)) return false;
  return clean.length >= 4;
}

function normalizeNameCore(raw: string): string {
  const plain = stripHtmlPlain(raw || '').toLowerCase();
  const withoutTrailingTitles = plain.split(',')[0].trim();
  return withoutTrailingTitles
    .replace(/^(drs\.|dr\.|h\.|hj\.|ir\.|prof\.|bpk\.|ibu)\s+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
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
  const cleanNip = stripHtmlPlain(inputs.nip || '');
  const cleanKepsekNip = stripHtmlPlain(inputs.kepsekNip || '');
  const prev = getLastActiveWaliIdentity();
  const payload: ActiveWaliIdentity = {
    nama: cleanNama,
    nip: isValidNip(cleanNip) ? cleanNip : prev?.nama?.toLowerCase() === cleanNama.toLowerCase() ? prev.nip : '',
    tempat: stripHtmlPlain(inputs.tempat || '') || prev?.tempat || '',
    kepsekJabatan: stripHtmlPlain(inputs.kepsekJabatan || '') || prev?.kepsekJabatan || '',
    kepsekNama: stripHtmlPlain(inputs.kepsekNama || '') || prev?.kepsekNama || '',
    kepsekNip: isValidNip(cleanKepsekNip) ? cleanKepsekNip : prev?.kepsekNip || '',
    kopUnitKerja: stripHtmlPlain(inputs.kopUnitKerja || '') || prev?.kopUnitKerja || '',
    kopAlamat: stripHtmlPlain(inputs.kopAlamat || '') || prev?.kopAlamat || '',
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(LAST_ACTIVE_IDENTITY_KEY, JSON.stringify(payload));
  } catch {}
}

export function getSavedWaliProfiles(): WaliAsuhProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((p) => p && isValidWaliName(p.nama));
        if (valid.length > 0) return valid;
      }
    }
  } catch {}
  return [...BUILTIN_SEED_PROFILES];
}

function persistProfiles(profiles: WaliAsuhProfile[]): void {
  try {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {}
}

export function getSavedKepsekProfiles(): KepsekProfile[] {
  try {
    const raw = localStorage.getItem(KEPSEK_PROFILES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((p) => p && isValidWaliName(p.nama));
  } catch {
    return [];
  }
}

export function upsertKepsekProfile(input: {
  nama?: string;
  nip?: string;
  jabatan?: string;
}): KepsekProfile[] {
  const cleanNama = stripHtmlPlain(input.nama || '');
  const cleanNip = stripHtmlPlain(input.nip || '');
  if (!isValidWaliName(cleanNama) || !isValidNip(cleanNip)) {
    return getSavedKepsekProfiles();
  }
  const existing = getSavedKepsekProfiles();
  const targetLower = cleanNama.toLowerCase();
  const idx = existing.findIndex(
    (k) => k.nama.trim().toLowerCase() === targetLower || k.nip.trim() === cleanNip
  );
  const entry: KepsekProfile = {
    nama: cleanNama,
    nip: cleanNip,
    jabatan: stripHtmlPlain(input.jabatan || ''),
    updatedAt: new Date().toISOString(),
  };
  const nextList =
    idx >= 0
      ? existing.map((item, i) => (i === idx ? entry : item))
      : [entry, ...existing].slice(0, 20);
  try {
    localStorage.setItem(KEPSEK_PROFILES_STORAGE_KEY, JSON.stringify(nextList));
  } catch {}
  return nextList;
}

export function findSavedKepsekByName(nama?: string | null): KepsekProfile | null {
  const clean = stripHtmlPlain(nama || '').toLowerCase();
  if (!isValidWaliName(clean)) return null;
  const profiles = getSavedKepsekProfiles();
  const exact = profiles.find((p) => p.nama.trim().toLowerCase() === clean);
  if (exact) return exact;
  const core = normalizeNameCore(clean);
  if (core.length >= 3) {
    const coreMatch = profiles.find((p) => normalizeNameCore(p.nama) === core);
    if (coreMatch) return coreMatch;
  }
  const lastActive = getLastActiveWaliIdentity();
  if (
    lastActive &&
    isValidWaliName(lastActive.kepsekNama) &&
    isValidNip(lastActive.kepsekNip) &&
    (lastActive.kepsekNama!.trim().toLowerCase() === clean ||
      normalizeNameCore(lastActive.kepsekNama!) === core)
  ) {
    return {
      nama: lastActive.kepsekNama!,
      nip: lastActive.kepsekNip!,
      jabatan: lastActive.kepsekJabatan,
      updatedAt: lastActive.updatedAt,
    };
  }
  return null;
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

  const rawNip = stripHtmlPlain(input.nip || '');
  const cleanNip = isValidNip(rawNip) ? rawNip : '';
  const cleanKepsekNip = stripHtmlPlain(input.kepsekNip || '');
  const existing = getSavedWaliProfiles();
  const normalizedTarget = cleanNama.toLowerCase();

  const matchIndex = existing.findIndex(
    (p) =>
      (input.id && p.id === input.id) ||
      p.nama.trim().toLowerCase() === normalizedTarget ||
      (cleanNip && p.nip.trim() === cleanNip)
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
      kepsekNip: isValidNip(cleanKepsekNip) ? cleanKepsekNip : current.kepsekNip,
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
      kepsekNip: isValidNip(cleanKepsekNip) ? cleanKepsekNip : '',
      kopUnitKerja: stripHtmlPlain(input.kopUnitKerja || ''),
      updatedAt: nowIso,
    };
    nextList = [savedProfile, ...existing].slice(0, 30);
  }

  persistProfiles(nextList);
  saveWaliAutoConfig({ activeProfileId: savedProfile.id });
  if (input.kepsekNama && isValidNip(cleanKepsekNip)) {
    upsertKepsekProfile({
      nama: input.kepsekNama,
      nip: cleanKepsekNip,
      jabatan: input.kepsekJabatan,
    });
  }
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
  if (isValidWaliName(inputs.kepsekNama) && isValidNip(inputs.kepsekNip)) {
    upsertKepsekProfile({
      nama: inputs.kepsekNama,
      nip: inputs.kepsekNip,
      jabatan: inputs.kepsekJabatan,
    });
  }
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
  const profiles = [...getSavedWaliProfiles(), ...BUILTIN_SEED_PROFILES];
  const exact = profiles.find((p) => p.nama.trim().toLowerCase() === clean && isValidNip(p.nip));
  if (exact) return exact;
  const exactAny = profiles.find((p) => p.nama.trim().toLowerCase() === clean);
  if (exactAny) return exactAny;
  const core = normalizeNameCore(clean);
  if (core.length >= 3) {
    const coreMatch = profiles.find((p) => normalizeNameCore(p.nama) === core && isValidNip(p.nip));
    if (coreMatch) return coreMatch;
  }
  const lastActive = getLastActiveWaliIdentity();
  if (
    lastActive &&
    isValidNip(lastActive.nip) &&
    (lastActive.nama.trim().toLowerCase() === clean || normalizeNameCore(lastActive.nama) === core)
  ) {
    return {
      id: 'last-active-identity',
      nama: lastActive.nama,
      nip: lastActive.nip,
      tempat: lastActive.tempat || 'Palembang',
      jabatan: 'Wali Asuh / Pekerja Sosial',
      kepsekJabatan: lastActive.kepsekJabatan,
      kepsekNama: lastActive.kepsekNama,
      kepsekNip: lastActive.kepsekNip,
      kopUnitKerja: lastActive.kopUnitKerja,
      updatedAt: lastActive.updatedAt,
    };
  }
  return null;
}

export function resolveAutomaticIdentityPatch(
  baseInputs: ReportInputs,
  buyerName?: string,
  fallbackNip?: string
): Partial<ReportInputs> {
  const lastActive = getLastActiveWaliIdentity();
  const activeProfile = getActiveWaliProfile();
  const patch: Partial<ReportInputs> = {};
  const hasCurrentValidNip = isValidNip(baseInputs.nip);
  const hasCurrentValidKepsekNip = isValidNip(baseInputs.kepsekNip);

  if (isValidWaliName(baseInputs.nama)) {
    const cleanNama = stripHtmlPlain(baseInputs.nama);
    patch.nama = cleanNama;
    if (!hasCurrentValidNip) {
      const matched = findSavedProfileByName(cleanNama);
      if (matched && isValidNip(matched.nip)) {
        patch.nip = matched.nip;
      } else if (
        lastActive &&
        normalizeNameCore(lastActive.nama) === normalizeNameCore(cleanNama) &&
        isValidNip(lastActive.nip)
      ) {
        patch.nip = lastActive.nip;
      } else if (isValidNip(fallbackNip)) {
        patch.nip = stripHtmlPlain(fallbackNip || '');
      }
    }
    if (!isValidWaliName(baseInputs.kepsekNama) && lastActive?.kepsekNama) {
      patch.kepsekNama = lastActive.kepsekNama;
    }
    if (!hasCurrentValidKepsekNip) {
      const targetKepsekName = patch.kepsekNama || baseInputs.kepsekNama;
      const matchedKepsek = findSavedKepsekByName(targetKepsekName);
      if (matchedKepsek && isValidNip(matchedKepsek.nip)) {
        patch.kepsekNip = matchedKepsek.nip;
      } else if (lastActive && isValidNip(lastActive.kepsekNip)) {
        patch.kepsekNip = lastActive.kepsekNip;
      }
    }
    if (!baseInputs.kepsekJabatan && lastActive?.kepsekJabatan) {
      patch.kepsekJabatan = lastActive.kepsekJabatan;
    }
  } else if (lastActive && isValidWaliName(lastActive.nama)) {
    patch.nama = lastActive.nama;
    if (!hasCurrentValidNip && isValidNip(lastActive.nip)) patch.nip = lastActive.nip;
    if (!baseInputs.tempat && lastActive.tempat) patch.tempat = lastActive.tempat;
    if (!isValidWaliName(baseInputs.kepsekNama) && lastActive.kepsekNama) {
      patch.kepsekNama = lastActive.kepsekNama;
    }
    if (!hasCurrentValidKepsekNip && isValidNip(lastActive.kepsekNip)) {
      patch.kepsekNip = lastActive.kepsekNip;
    }
    if (!baseInputs.kepsekJabatan && lastActive.kepsekJabatan) {
      patch.kepsekJabatan = lastActive.kepsekJabatan;
    }
  } else if (activeProfile && isValidWaliName(activeProfile.nama)) {
    patch.nama = activeProfile.nama;
    if (!hasCurrentValidNip && isValidNip(activeProfile.nip)) patch.nip = activeProfile.nip;
    if (!baseInputs.tempat && activeProfile.tempat) patch.tempat = activeProfile.tempat;
    if (!isValidWaliName(baseInputs.kepsekNama) && activeProfile.kepsekNama) {
      patch.kepsekNama = activeProfile.kepsekNama;
    }
    if (!hasCurrentValidKepsekNip && isValidNip(activeProfile.kepsekNip)) {
      patch.kepsekNip = activeProfile.kepsekNip;
    }
    if (!baseInputs.kepsekJabatan && activeProfile.kepsekJabatan) {
      patch.kepsekJabatan = activeProfile.kepsekJabatan;
    }
  } else if (isValidWaliName(buyerName)) {
    const cleanBuyer = stripHtmlPlain(buyerName || '');
    patch.nama = cleanBuyer;
    const matched = findSavedProfileByName(cleanBuyer);
    if (!hasCurrentValidNip && matched && isValidNip(matched.nip)) {
      patch.nip = matched.nip;
    } else if (!hasCurrentValidNip && isValidNip(fallbackNip)) {
      patch.nip = stripHtmlPlain(fallbackNip || '');
    }
  }

  return patch;
}
