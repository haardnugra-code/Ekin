import { ReportInputs, ReportOutputs, ArchiveItem } from '../types';
import { ActiveTokenSession, DEMO_ACCOUNT_ID } from './tokenManager';
import { isValidNip } from './waliAsuhProfiles';

export const ADMIN_ACCOUNT_ID = 'ADMIN-LICENSE92';
const ACCOUNT_STORAGE_PREFIX = 'peksos_account_json_v1_';
const ACCOUNTS_REGISTRY_KEY = 'peksos_accounts_registry_json_v1';

export interface SchoolProfileSetup {
  namaSekolah: string;
  alamatSekolah: string;
  kotaSekolah: string;
  namaWaliAsuh: string;
  nipWaliAsuh: string;
  kepalaSekolah: string;
  nomorSuratFormat: string;
}

export interface TokenAccountJsonData {
  accountId: string;
  accountType: 'ADMIN' | 'PAID_USER' | 'DEMO';
  invoiceId: string;
  buyerName: string;
  createdAt: string;
  updatedAt: string;
  isFreshAccount: boolean;
  tutorialCompleted: boolean;
  schoolProfile: SchoolProfileSetup;
  inputs: ReportInputs;
  outputs: ReportOutputs;
  archives: ArchiveItem[];
}

export function getActiveAccountId(session?: ActiveTokenSession | null): string {
  if (!session || !session.isValid) {
    return ADMIN_ACCOUNT_ID;
  }
  if (session.isDemo) {
    return DEMO_ACCOUNT_ID;
  }
  if (session.isUnlimited || !session.code || session.code.toUpperCase() === ADMIN_ACCOUNT_ID) {
    return ADMIN_ACCOUNT_ID;
  }
  return session.code.trim().toUpperCase();
}

export function buildFreshInputsForNewPaidAccount(
  baseDefaults: ReportInputs,
  buyerName?: string
): ReportInputs {
  const cleanBuyer =
    buyerName &&
    buyerName.trim() &&
    buyerName.trim() !== 'M Ardian Nugraha' &&
    buyerName.trim() !== 'Pengguna e-Kinerja'
      ? buyerName.trim()
      : '';

  return {
    ...baseDefaults,
    nama: cleanBuyer,
    nip: '',
    tempat: '',
    nomorSurat: 'B-001/SRT/08/2026',
    kopInstansiUtama: 'KEMENTERIAN SOSIAL REPUBLIK INDONESIA',
    kopEselon1: 'PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI',
    kopEselon2: '',
    kopUnitKerja: '',
    kopAlamat: '',
    pemberiTugas: '',
    lokasiUpacara: '',
    pembinaUpacara: '',
    fasilitasKesehatanRujukan: '',
    ttdSrc: '',
    qrCodeSrc: '',
    foto1Src: '',
    foto2Src: '',
    fotoDokumentasiTambahan: [],
    aktifFiturLaporanKegiatanTambahan: false,
    laporanKegiatanTambahanRows: [],
    aktifFiturUpacara: false,
    aktifFiturKunjungan: false,
    sertakanDetailSuratTugas: false,
    aktifFiturPelatihan: false,
    modeLaporanKhusus: false,
    tampilkanCoverPenelitian: false,
    aktifFiturJurnalIlmiah: false,
  };
}

export function buildFreshOutputsForNewPaidAccount(
  baseOutputs: ReportOutputs,
  freshInputs: ReportInputs
): ReportOutputs {
  return {
    ...baseOutputs,
    tempat: freshInputs.tempat || '',
    nama: freshInputs.nama || '',
    nip: freshInputs.nip || '',
  };
}

function syncRegistryIndex(accountData: TokenAccountJsonData): void {
  try {
    const raw = localStorage.getItem(ACCOUNTS_REGISTRY_KEY);
    const registry: Record<
      string,
      {
        accountId: string;
        accountType: 'ADMIN' | 'PAID_USER' | 'DEMO';
        invoiceId: string;
        buyerName: string;
        namaSekolah: string;
        namaWaliAsuh: string;
        isFreshAccount: boolean;
        tutorialCompleted: boolean;
        archivesCount: number;
        updatedAt: string;
      }
    > = raw ? JSON.parse(raw) : {};

    registry[accountData.accountId] = {
      accountId: accountData.accountId,
      accountType: accountData.accountType,
      invoiceId: accountData.invoiceId,
      buyerName: accountData.buyerName,
      namaSekolah: accountData.inputs?.kopUnitKerja || accountData.schoolProfile?.namaSekolah || '',
      namaWaliAsuh: accountData.inputs?.nama || accountData.schoolProfile?.namaWaliAsuh || '',
      isFreshAccount: accountData.isFreshAccount,
      tutorialCompleted: accountData.tutorialCompleted,
      archivesCount: Array.isArray(accountData.archives) ? accountData.archives.length : 0,
      updatedAt: accountData.updatedAt,
    };

    localStorage.setItem(ACCOUNTS_REGISTRY_KEY, JSON.stringify(registry));
  } catch (err) {
    console.warn('Gagal menyinkronkan indeks JSON akun:', err);
  }
}

export function getAccountsRegistrySummary(): Record<
  string,
  {
    accountId: string;
    accountType: 'ADMIN' | 'PAID_USER' | 'DEMO';
    invoiceId: string;
    buyerName: string;
    namaSekolah: string;
    namaWaliAsuh: string;
    isFreshAccount: boolean;
    tutorialCompleted: boolean;
    archivesCount: number;
    updatedAt: string;
  }
> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_REGISTRY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/**
 * Dipanggil ketika pembayaran selesai dikonfirmasi untuk token tertentu.
 * Membuat akun JSON tersendiri dalam keadaan FRESH (kosong & siap mengikuti tutorial).
 */
export function initializeFreshPaidAccountJson(
  tokenCode: string,
  invoiceId: string,
  buyerName: string,
  baseDefaults: ReportInputs,
  baseOutputs: ReportOutputs
): TokenAccountJsonData {
  const cleanCode = tokenCode.trim().toUpperCase();
  const nowIso = new Date().toISOString();
  const freshInputs = buildFreshInputsForNewPaidAccount(baseDefaults, buyerName);
  const freshOutputs = buildFreshOutputsForNewPaidAccount(baseOutputs, freshInputs);

  const freshAccount: TokenAccountJsonData = {
    accountId: cleanCode,
    accountType: 'PAID_USER',
    invoiceId: invoiceId || `INV-${Date.now().toString().slice(-6)}`,
    buyerName: buyerName || '',
    createdAt: nowIso,
    updatedAt: nowIso,
    isFreshAccount: true,
    tutorialCompleted: false,
    schoolProfile: {
      namaSekolah: '',
      alamatSekolah: '',
      kotaSekolah: '',
      namaWaliAsuh: freshInputs.nama,
      nipWaliAsuh: '',
      kepalaSekolah: '',
      nomorSuratFormat: freshInputs.nomorSurat,
    },
    inputs: freshInputs,
    outputs: freshOutputs,
    archives: [],
  };

  try {
    localStorage.setItem(
      `${ACCOUNT_STORAGE_PREFIX}${cleanCode}`,
      JSON.stringify(freshAccount)
    );
    syncRegistryIndex(freshAccount);
  } catch (err) {
    console.warn('Gagal menyimpan akun JSON fresh:', err);
  }

  return freshAccount;
}

/**
 * Memuat data JSON akun berdasarkan accountId.
 * - Untuk ADMIN-LICENSE92: Akun tetap (permanen) dengan profil default / data admin yang sudah ada.
 * - Untuk Token Pembayaran (SRT31-...): Akun terpisah masing-masing pembayaran; jika baru pertama dibuka, dalam keadaan fresh & tutorial aktif.
 */
export function loadAccountJson(
  accountId: string,
  adminDefaultInputs: ReportInputs,
  adminDefaultOutputs: ReportOutputs,
  meta?: { invoiceId?: string; buyerName?: string }
): TokenAccountJsonData {
  const cleanId = (accountId || ADMIN_ACCOUNT_ID).trim().toUpperCase();
  const storageKey = `${ACCOUNT_STORAGE_PREFIX}${cleanId}`;

  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed: TokenAccountJsonData = JSON.parse(raw);
      const cleanBuyer =
        meta?.buyerName &&
        meta.buyerName.trim() &&
        meta.buyerName.trim() !== 'M Ardian Nugraha' &&
        meta.buyerName.trim() !== 'Pengguna e-Kinerja'
          ? meta.buyerName.trim()
          : '';
      const rawInNip = parsed.inputs?.nip || '';
      const fallbackAccountNip =
        cleanId === DEMO_ACCOUNT_ID
          ? '199001012026011001'
          : cleanId === ADMIN_ACCOUNT_ID
          ? adminDefaultInputs.nip
          : '';
      const resolvedInNip = isValidNip(rawInNip)
        ? rawInNip
        : isValidNip(parsed.schoolProfile?.nipWaliAsuh)
        ? parsed.schoolProfile.nipWaliAsuh
        : fallbackAccountNip;

      const mergedInputs: ReportInputs = {
        ...adminDefaultInputs,
        ...parsed.inputs,
        nip: resolvedInNip,
        ...(parsed.accountType === 'PAID_USER' && !parsed.inputs?.nama && cleanBuyer
          ? { nama: cleanBuyer }
          : {}),
      };
      const rawOutNama = (parsed.outputs?.nama || '').trim();
      const rawOutNip = (parsed.outputs?.nip || '').trim();
      const rawOutTempat = (parsed.outputs?.tempat || '').trim();
      const isDottedPlaceholder = (val: string) => /^\.+$/.test(val);
      return {
        ...parsed,
        accountId: cleanId,
        inputs: mergedInputs,
        outputs: {
          ...adminDefaultOutputs,
          ...parsed.outputs,
          nama:
            !rawOutNama || isDottedPlaceholder(rawOutNama)
              ? mergedInputs.nama
              : rawOutNama,
          nip: isValidNip(rawOutNip) ? rawOutNip : mergedInputs.nip,
          tempat:
            !rawOutTempat || isDottedPlaceholder(rawOutTempat)
              ? mergedInputs.tempat
              : rawOutTempat,
        },
        archives: Array.isArray(parsed.archives) ? parsed.archives : [],
      };
    }
  } catch (err) {
    console.warn('Gagal membaca akun JSON dari localStorage:', err);
  }

  const nowIso = new Date().toISOString();

  // Jika akun ADMIN: Tetap menggunakan data admin yang sudah ada (permanen)
  if (cleanId === ADMIN_ACCOUNT_ID) {
    let legacyInputs = adminDefaultInputs;
    let legacyOutputs = adminDefaultOutputs;
    let legacyArchives: ArchiveItem[] = [];

    try {
      const savedInputs = localStorage.getItem('peksos_inputs_draft');
      if (savedInputs) {
        const parsedIn = JSON.parse(savedInputs);
        // Hanya gunakan legacy draft untuk admin jika masih berisi nama admin atau tidak kosong
        if (parsedIn && parsedIn.nama) {
          legacyInputs = { ...adminDefaultInputs, ...parsedIn };
        }
      }
      const savedOutputs = localStorage.getItem('peksos_outputs_draft');
      if (savedOutputs) {
        legacyOutputs = { ...adminDefaultOutputs, ...JSON.parse(savedOutputs) };
      }
      const savedArchives = localStorage.getItem('peksos_archives');
      if (savedArchives) {
        legacyArchives = JSON.parse(savedArchives);
      }
    } catch {}

    const adminAccount: TokenAccountJsonData = {
      accountId: ADMIN_ACCOUNT_ID,
      accountType: 'ADMIN',
      invoiceId: 'ADMIN-PERMANENT',
      buyerName: legacyInputs.nama || 'M Ardian Nugraha',
      createdAt: nowIso,
      updatedAt: nowIso,
      isFreshAccount: false,
      tutorialCompleted: true,
      schoolProfile: {
        namaSekolah: legacyInputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG',
        alamatSekolah: legacyInputs.kopAlamat || adminDefaultInputs.kopAlamat,
        kotaSekolah: legacyInputs.tempat || 'Palembang',
        namaWaliAsuh: legacyInputs.nama || 'M Ardian Nugraha',
        nipWaliAsuh: legacyInputs.nip || '199202042026221001',
        kepalaSekolah: legacyInputs.pemberiTugas || 'Direktur Sekolah Rakyat Terintegrasi 31',
        nomorSuratFormat: legacyInputs.nomorSurat || 'B-104/SRT.31/PLM/07/2026',
      },
      inputs: legacyInputs,
      outputs: legacyOutputs,
      archives: legacyArchives,
    };

    try {
      localStorage.setItem(storageKey, JSON.stringify(adminAccount));
      syncRegistryIndex(adminAccount);
    } catch {}

    return adminAccount;
  }

  if (cleanId === DEMO_ACCOUNT_ID) {
    const demoInputs: ReportInputs = {
      ...adminDefaultInputs,
      nama: 'Pengguna Demo Wali Asuh',
      nip: '199001012026011001',
    };
    const demoOutputs: ReportOutputs = {
      ...adminDefaultOutputs,
      nama: demoInputs.nama,
      nip: demoInputs.nip,
    };
    return {
      accountId: DEMO_ACCOUNT_ID,
      accountType: 'DEMO',
      invoiceId: meta?.invoiceId || 'DEMO-IP-1X',
      buyerName: meta?.buyerName || 'Pengguna Demo',
      createdAt: nowIso,
      updatedAt: nowIso,
      isFreshAccount: false,
      tutorialCompleted: true,
      schoolProfile: {
        namaSekolah: demoInputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG',
        alamatSekolah: demoInputs.kopAlamat,
        kotaSekolah: demoInputs.tempat || 'Palembang',
        namaWaliAsuh: demoInputs.nama,
        nipWaliAsuh: demoInputs.nip,
        kepalaSekolah: demoInputs.pemberiTugas || 'Direktur Sekolah Rakyat Terintegrasi 31',
        nomorSuratFormat: demoInputs.nomorSurat,
      },
      inputs: demoInputs,
      outputs: demoOutputs,
      archives: [],
    };
  }

  // Jika akun pengguna berbayar (Token baru): Buat akun JSON fresh tersendiri
  return initializeFreshPaidAccountJson(
    cleanId,
    meta?.invoiceId || `INV-${cleanId}`,
    meta?.buyerName || '',
    adminDefaultInputs,
    adminDefaultOutputs
  );
}

export function saveAccountJson(
  accountId: string,
  currentAccount: TokenAccountJsonData,
  patch: Partial<TokenAccountJsonData>
): TokenAccountJsonData {
  const cleanId = (accountId || currentAccount.accountId || ADMIN_ACCOUNT_ID).trim().toUpperCase();
  const storageKey = `${ACCOUNT_STORAGE_PREFIX}${cleanId}`;
  const nowIso = new Date().toISOString();

  const nextInputs = patch.inputs ? patch.inputs : currentAccount.inputs;
  const updated: TokenAccountJsonData = {
    ...currentAccount,
    ...patch,
    accountId: cleanId,
    updatedAt: nowIso,
    schoolProfile: patch.schoolProfile || {
      namaSekolah: nextInputs.kopUnitKerja || currentAccount.schoolProfile?.namaSekolah || '',
      alamatSekolah: nextInputs.kopAlamat || currentAccount.schoolProfile?.alamatSekolah || '',
      kotaSekolah: nextInputs.tempat || currentAccount.schoolProfile?.kotaSekolah || '',
      namaWaliAsuh: nextInputs.nama || currentAccount.schoolProfile?.namaWaliAsuh || '',
      nipWaliAsuh: nextInputs.nip || currentAccount.schoolProfile?.nipWaliAsuh || '',
      kepalaSekolah: nextInputs.pemberiTugas || currentAccount.schoolProfile?.kepalaSekolah || '',
      nomorSuratFormat: nextInputs.nomorSurat || currentAccount.schoolProfile?.nomorSuratFormat || '',
    },
  };

  try {
    localStorage.setItem(storageKey, JSON.stringify(updated));
    syncRegistryIndex(updated);
  } catch (err) {
    console.warn('Gagal menyimpan perubahan JSON akun:', err);
  }

  return updated;
}

export function downloadAccountJsonFile(accountData: TokenAccountJsonData): void {
  const cleanSchool = (accountData.inputs?.kopUnitKerja || 'Sekolah_Baru')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 32);
  const fileName = `Akun_${accountData.accountId}_${cleanSchool}.json`;
  const jsonStr = JSON.stringify(accountData, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
