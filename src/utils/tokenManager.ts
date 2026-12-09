export interface AccessToken {
  id: string;
  code: string;
  invoiceId: string;
  label: string;
  createdAt: string; // ISO String
  expiresAt: string; // ISO String
  durationDays: number; // default 30
  isActive: boolean;
  isPaid: boolean; // WAJIB true agar bisa login
  paymentStatus: 'UNPAID' | 'PAID';
  paymentConfirmedAt?: string;
  paymentRef?: string; // No. Referensi / Nama Pengirim bukti bayar
  paymentProofName?: string; // Nama file bukti transfer
  usedCount: number; // login count
  quotaTotal: number; // default 25 generate laporan per Rp 25.000
  quotaUsed: number; // jumlah generate laporan yang sudah dipakai
  pricePaid: number; // default 25000
  buyerName?: string;
  paymentMethod?: string;
  lastUsedAt?: string;
}

export interface ActiveTokenSession {
  isValid: boolean;
  code?: string;
  invoiceId?: string;
  buyerName?: string;
  label?: string;
  expiresAt?: string;
  quotaTotal?: number;
  quotaUsed?: number;
  quotaRemaining?: number;
  isUnlimited?: boolean;
  isExhausted?: boolean;
  isUnpaid?: boolean;
  isDemo?: boolean;
  ipMasked?: string;
}

export interface DemoStatusInfo {
  limit: number;
  usedCount: number;
  remaining: number;
  exhausted: boolean;
  ipMasked: string;
}

export const DEMO_ACCOUNT_ID = 'DEMO-IP-TRIAL';
export const ADMIN_LICENSE_PASSWORD = 'License92';
export const WALI_CONFIRMATION_KEY = '081352264191';
export const WALI_CONFIRMATION_WA = '6281352264191';
export const PACKAGE_PRICE_IDR = 25000;
export const PACKAGE_QUOTA_GENERATES = 25;

// Token bearer demo disimpan hanya di memori runtime (tidak disimpan ke localStorage/sessionStorage)
let inMemoryDemoToken: string | null = null;
let inMemoryDemoSession: ActiveTokenSession | null = null;

export function clearDemoSession(): void {
  inMemoryDemoToken = null;
  inMemoryDemoSession = null;
}

export function getDemoAuthToken(): string | null {
  return inMemoryDemoToken;
}

export async function fetchDemoStatus(): Promise<DemoStatusInfo> {
  try {
    const res = await fetch('/api/demo/status', { method: 'GET' });
    if (!res.ok) {
      throw new Error('Status demo tidak tersedia');
    }
    const data = await res.json();
    return {
      limit: typeof data.limit === 'number' ? data.limit : 1,
      usedCount: typeof data.usedCount === 'number' ? data.usedCount : 0,
      remaining: typeof data.remaining === 'number' ? data.remaining : 1,
      exhausted: Boolean(data.exhausted),
      ipMasked: typeof data.ipMasked === 'string' ? data.ipMasked : 'IP Anda',
    };
  } catch {
    return {
      limit: 1,
      usedCount: 0,
      remaining: 1,
      exhausted: false,
      ipMasked: 'IP Anda',
    };
  }
}

export async function loginAsDemoByIp(): Promise<{
  valid: boolean;
  message: string;
  exhausted?: boolean;
  status?: DemoStatusInfo;
}> {
  try {
    const res = await fetch('/api/demo/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    const status: DemoStatusInfo = {
      limit: typeof data.limit === 'number' ? data.limit : 1,
      usedCount: typeof data.usedCount === 'number' ? data.usedCount : 0,
      remaining: typeof data.remaining === 'number' ? data.remaining : 0,
      exhausted: Boolean(data.exhausted),
      ipMasked: typeof data.ipMasked === 'string' ? data.ipMasked : 'IP Anda',
    };

    if (!res.ok || !data.success || !data.token) {
      clearDemoSession();
      return {
        valid: false,
        exhausted: Boolean(data.exhausted),
        status,
        message:
          data.message ||
          'Kuota demo (1 laporan per IP Address) untuk jaringan Anda sudah terpakai.',
      };
    }

    localStorage.removeItem(ACTIVE_SESSION_TOKEN_KEY);
    inMemoryDemoToken = String(data.token);
    inMemoryDemoSession = {
      isValid: true,
      code: DEMO_ACCOUNT_ID,
      invoiceId: 'DEMO-IP-1X',
      buyerName: `Pengguna Demo (${status.ipMasked})`,
      label: `Mode Demo Gratis · 1x Laporan / IP (${status.ipMasked})`,
      expiresAt: data.expiresAt || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      quotaTotal: status.limit,
      quotaUsed: status.usedCount,
      quotaRemaining: status.remaining,
      isUnlimited: false,
      isExhausted: status.exhausted,
      isDemo: true,
      ipMasked: status.ipMasked,
    };

    return {
      valid: true,
      status,
      message:
        data.message ||
        `Berhasil masuk Mode Demo (${status.ipMasked}) — tersedia 1 kuota buat laporan.`,
    };
  } catch {
    return {
      valid: false,
      message: 'Gagal terhubung ke server verifikasi IP Demo. Pastikan server aktif.',
    };
  }
}

export async function consumeDemoGenerateQuota(): Promise<{
  allowed: boolean;
  remaining: number;
  total: number;
  code?: string;
  isUnlimited?: boolean;
  isDemo?: boolean;
  exhausted?: boolean;
  message?: string;
}> {
  if (!inMemoryDemoToken || !inMemoryDemoSession?.isValid) {
    return {
      allowed: false,
      remaining: 0,
      total: 1,
      isDemo: true,
      exhausted: false,
      message: 'Sesi demo tidak aktif atau halaman baru dimuat ulang. Silakan login demo ulang.',
    };
  }

  try {
    const res = await fetch('/api/demo/consume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${inMemoryDemoToken}`,
      },
    });
    const data = await res.json();
    const limit = typeof data.limit === 'number' ? data.limit : 1;
    const usedCount = typeof data.usedCount === 'number' ? data.usedCount : 1;
    const remaining = typeof data.remaining === 'number' ? data.remaining : 0;
    const ipMasked = typeof data.ipMasked === 'string' ? data.ipMasked : inMemoryDemoSession.ipMasked;

    inMemoryDemoSession = {
      ...inMemoryDemoSession,
      quotaTotal: limit,
      quotaUsed: usedCount,
      quotaRemaining: remaining,
      isExhausted: remaining <= 0,
      ipMasked,
    };

    if (!res.ok || !data.allowed) {
      return {
        allowed: false,
        remaining,
        total: limit,
        code: DEMO_ACCOUNT_ID,
        isDemo: true,
        exhausted: true,
        message:
          data.message ||
          'Kuota demo 1 laporan untuk IP Address Anda sudah habis! Silakan aktivasi token Rp 25.000 (25 Laporan).',
      };
    }

    return {
      allowed: true,
      remaining,
      total: limit,
      code: DEMO_ACCOUNT_ID,
      isDemo: true,
      isUnlimited: false,
      message: data.message,
    };
  } catch {
    return {
      allowed: false,
      remaining: 0,
      total: 1,
      isDemo: true,
      message: 'Tidak dapat memverifikasi kuota demo ke server IP. Pastikan koneksi server aktif.',
    };
  }
}

// Gunakan key v3 agar sesi gratis lama direset dan wajib melalui konfirmasi pembayaran
const TOKEN_STORAGE_KEY = 'peksos_access_tokens_v3';
const ACTIVE_SESSION_TOKEN_KEY = 'peksos_active_session_token_v3';

// Tidak ada token gratis bawaan — pengguna tidak bisa login sebelum membayar & konfirmasi pembayaran
export const DEFAULT_TOKENS: AccessToken[] = [];

export function mintUniqueTokenCode(quotaTotal: number = PACKAGE_QUOTA_GENERATES): string {
  const randomHex = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `SRT31-${quotaTotal}G-${randomHex}`;
}

function normalizeToken(t: Partial<AccessToken>): AccessToken {
  const quotaTotal =
    typeof t.quotaTotal === 'number' && t.quotaTotal > 0 ? t.quotaTotal : PACKAGE_QUOTA_GENERATES;
  const quotaUsed = typeof t.quotaUsed === 'number' && t.quotaUsed >= 0 ? t.quotaUsed : 0;
  const isPaid = Boolean(t.isPaid);
  const rawCode = (t.code || '').trim().toUpperCase();
  const safeCode = isPaid
    ? rawCode && rawCode !== 'SRT31-25G-UNPAID' && rawCode !== 'BELUM-TERBIT'
      ? rawCode
      : mintUniqueTokenCode(quotaTotal)
    : rawCode === 'SRT31-25G-UNPAID'
    ? ''
    : rawCode;

  return {
    id: t.id || `tok-${Date.now()}`,
    code: safeCode,
    invoiceId: t.invoiceId || `INV-${Date.now().toString().slice(-6)}`,
    label: t.label || 'Paket 25 Laporan Kerja',
    createdAt: t.createdAt || new Date().toISOString(),
    expiresAt: t.expiresAt || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    durationDays: t.durationDays || 30,
    isActive: t.isActive !== undefined ? t.isActive : true,
    isPaid,
    paymentStatus: isPaid ? 'PAID' : 'UNPAID',
    paymentConfirmedAt: t.paymentConfirmedAt,
    paymentRef: t.paymentRef,
    paymentProofName: t.paymentProofName,
    usedCount: t.usedCount || 0,
    quotaTotal,
    quotaUsed,
    pricePaid: typeof t.pricePaid === 'number' ? t.pricePaid : PACKAGE_PRICE_IDR,
    buyerName: t.buyerName,
    paymentMethod: t.paymentMethod,
    lastUsedAt: t.lastUsedAt,
  };
}

export function getStoredTokens(): AccessToken[] {
  try {
    const raw = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(DEFAULT_TOKENS));
      return DEFAULT_TOKENS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return DEFAULT_TOKENS;
    }
    return parsed.map(normalizeToken);
  } catch {
    return DEFAULT_TOKENS;
  }
}

export function saveTokens(tokens: AccessToken[]): void {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens));
  } catch (err) {
    console.error('Failed to save tokens to localStorage:', err);
  }
}

/**
 * Tahap 1: Membuat Tagihan Pembayaran Manual Rp 25.000 dengan status BELUM DIBAYAR (isPaid: false).
 * Token TIDAK digenerate sebelum pengguna melakukan Konfirmasi Pembayaran Manual.
 */
export function createUnpaidTokenOrder(
  buyerName: string,
  paymentMethod: string = 'Transfer Bank Manual'
): AccessToken {
  const invoiceNum = Math.floor(100000 + Math.random() * 900000);
  const invoiceId = `INV-25K-${invoiceNum}`;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const cleanBuyer = buyerName.trim() || 'Pengguna e-Kinerja';

  const newOrder: AccessToken = {
    id: `tok-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
    code: '',
    invoiceId,
    label: `Paket 25 Laporan — ${cleanBuyer}`,
    createdAt: now.toISOString(),
    expiresAt,
    durationDays: 30,
    isActive: true,
    isPaid: false,
    paymentStatus: 'UNPAID',
    usedCount: 0,
    quotaTotal: PACKAGE_QUOTA_GENERATES,
    quotaUsed: 0,
    pricePaid: PACKAGE_PRICE_IDR,
    buyerName: cleanBuyer,
    paymentMethod,
  };

  const currentTokens = getStoredTokens();
  saveTokens([newOrder, ...currentTokens]);
  return newOrder;
}

/**
 * Tahap 2: Konfirmasi Telah Membayar Manual Rp 25.000.
 * Memvalidasi nomor referensi / nama pengirim & bukti bayar, lalu MENERBITKAN (generate)
 * kode token unik dan mengaktifkan isPaid = true.
 */
export function confirmPaymentAndActivateToken(
  tokenIdOrInvoiceOrCode: string,
  paymentRef: string,
  paymentProofName?: string
): { success: boolean; message: string; token?: AccessToken } {
  const cleanRef = paymentRef.trim();
  if (!cleanRef || cleanRef.length < 3) {
    return {
      success: false,
      message: 'Wajib mengisi Nomor Referensi Transaksi / Nama Pengirim / Key Wali sebagai bukti pembayaran manual!',
    };
  }

  const tokens = getStoredTokens();
  const targetUpper = tokenIdOrInvoiceOrCode.trim().toUpperCase();
  let activatedToken: AccessToken | undefined;
  const nowIso = new Date().toISOString();

  const updated = tokens.map((t) => {
    if (
      t.id === tokenIdOrInvoiceOrCode ||
      t.invoiceId.toUpperCase() === targetUpper ||
      (t.code && t.code.toUpperCase() === targetUpper)
    ) {
      const currentRem = Math.max(0, t.quotaTotal - t.quotaUsed);
      const nextQuotaTotal = currentRem <= 0 ? PACKAGE_QUOTA_GENERATES : t.quotaTotal;
      const nextQuotaUsed = currentRem <= 0 ? 0 : t.quotaUsed;
      const mintedCode =
        t.code && t.code.startsWith('SRT31-')
          ? t.code
          : mintUniqueTokenCode(nextQuotaTotal);

      activatedToken = {
        ...t,
        code: mintedCode,
        isPaid: true,
        paymentStatus: 'PAID',
        paymentConfirmedAt: nowIso,
        paymentRef: cleanRef,
        paymentProofName: paymentProofName || t.paymentProofName || 'Bukti Transfer Manual',
        isActive: true,
        quotaTotal: nextQuotaTotal,
        quotaUsed: nextQuotaUsed,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };
      return activatedToken;
    }
    return t;
  });

  if (!activatedToken) {
    return {
      success: false,
      message: 'Data tagihan pembayaran tidak ditemukan. Silakan buat tagihan baru.',
    };
  }

  saveTokens(updated);
  return {
    success: true,
    message: `Konfirmasi pembayaran manual Rp 25.000 (${cleanRef}) berhasil! Token ${activatedToken.code} telah diterbitkan (25 kuota laporan aktif).`,
    token: activatedToken,
  };
}

/**
 * Digunakan oleh Administrator (License92) untuk membuat token yang langsung berstatus LUNAS (PAID)
 * atau belum lunas.
 */
export function generateToken(
  label: string,
  durationDays: number = 30,
  quotaTotal: number = PACKAGE_QUOTA_GENERATES,
  pricePaid: number = PACKAGE_PRICE_IDR,
  buyerName?: string,
  paymentMethod?: string,
  isPaid: boolean = true
): AccessToken {
  const randomHex = Math.random().toString(36).substring(2, 7).toUpperCase();
  const invoiceNum = Math.floor(100000 + Math.random() * 900000);
  const code = `SRT31-${quotaTotal}G-${randomHex}`;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000).toISOString();

  const newToken: AccessToken = {
    id: `tok-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
    code,
    invoiceId: `INV-ADM-${invoiceNum}`,
    label: label.trim() || `Paket ${quotaTotal} Laporan Kerja`,
    createdAt: now.toISOString(),
    expiresAt,
    durationDays,
    isActive: true,
    isPaid,
    paymentStatus: isPaid ? 'PAID' : 'UNPAID',
    paymentConfirmedAt: isPaid ? now.toISOString() : undefined,
    paymentRef: isPaid ? 'Diterbitkan oleh Admin (License92)' : undefined,
    usedCount: 0,
    quotaTotal,
    quotaUsed: 0,
    pricePaid,
    buyerName: buyerName?.trim() || 'Pengguna e-Kinerja',
    paymentMethod: paymentMethod || 'Verifikasi Admin',
  };

  const currentTokens = getStoredTokens();
  saveTokens([newToken, ...currentTokens]);
  return newToken;
}

/**
 * Isi ulang (Top-Up) kuota generate laporan (+25 generate) setelah konfirmasi pembayaran ulang Rp 25.000.
 */
export function topUpTokenQuota(
  tokenIdOrCode: string,
  additionalQuota: number = PACKAGE_QUOTA_GENERATES,
  paymentRef: string = 'Top-Up Terkonfirmasi'
): AccessToken | null {
  const tokens = getStoredTokens();
  const cleanTarget = tokenIdOrCode.trim().toUpperCase();
  let updatedToken: AccessToken | null = null;

  const updatedList = tokens.map((t) => {
    if (t.id === tokenIdOrCode || t.code.toUpperCase() === cleanTarget) {
      const remainingBefore = Math.max(0, t.quotaTotal - t.quotaUsed);
      const nextTotal = remainingBefore + additionalQuota;
      updatedToken = {
        ...t,
        quotaTotal: nextTotal,
        quotaUsed: 0,
        pricePaid: (t.pricePaid || PACKAGE_PRICE_IDR) + PACKAGE_PRICE_IDR,
        isActive: true,
        isPaid: true,
        paymentStatus: 'PAID',
        paymentConfirmedAt: new Date().toISOString(),
        paymentRef: paymentRef || t.paymentRef || 'Top-Up Rp 25.000',
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };
      return updatedToken;
    }
    return t;
  });

  if (updatedToken) {
    saveTokens(updatedList);
  }
  return updatedToken;
}

export function toggleTokenPaymentStatus(id: string): AccessToken[] {
  const tokens = getStoredTokens();
  const updated = tokens.map((t) => {
    if (t.id === id) {
      const nextPaid = !t.isPaid;
      const mintedCode =
        nextPaid && (!t.code || !t.code.startsWith('SRT31-'))
          ? mintUniqueTokenCode(t.quotaTotal || PACKAGE_QUOTA_GENERATES)
          : t.code;
      return {
        ...t,
        code: mintedCode,
        isPaid: nextPaid,
        paymentStatus: (nextPaid ? 'PAID' : 'UNPAID') as 'PAID' | 'UNPAID',
        paymentConfirmedAt: nextPaid ? new Date().toISOString() : undefined,
        paymentRef: nextPaid ? t.paymentRef || 'Disetujui Admin' : undefined,
      };
    }
    return t;
  });
  saveTokens(updated);
  return updated;
}

export function verifyAdminPassword(password: string): boolean {
  const clean = password.trim();
  return (
    clean === ADMIN_LICENSE_PASSWORD ||
    clean === '313131' ||
    clean === WALI_CONFIRMATION_KEY ||
    clean.toLowerCase() === 'license92'
  );
}

export function loginAsAdmin(password: string): { valid: boolean; message: string } {
  if (!verifyAdminPassword(password)) {
    return {
      valid: false,
      message: 'Password / Key Konfirmasi Wali tidak sesuai.',
    };
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();

  clearDemoSession();
  localStorage.setItem(
    ACTIVE_SESSION_TOKEN_KEY,
    JSON.stringify({
      code: 'ADMIN-LICENSE92',
      label: 'Administrator / Wali Terverifikasi (Kuota Tanpa Batas)',
      expiresAt,
      authenticatedAt: now.toISOString(),
      quotaTotal: 999999,
      quotaUsed: 0,
      isUnlimited: true,
      isPaid: true,
    })
  );

  return {
    valid: true,
    message: 'Verifikasi Key Wali / Administrator berhasil! Kuota penyusunan laporan aktif.',
  };
}

export function validateAndUseToken(code: string): {
  valid: boolean;
  message: string;
  token?: AccessToken;
  isExhausted?: boolean;
  isUnpaid?: boolean;
} {
  const cleanCode = code.trim();
  if (!cleanCode) {
    return { valid: false, message: 'Kode token tidak boleh kosong.' };
  }

  // Izinkan jika pengguna langsung mengetik Key Konfirmasi Wali (081352264191) atau password admin (313131 / License92)
  if (verifyAdminPassword(cleanCode)) {
    const adminRes = loginAsAdmin(cleanCode);
    return { valid: adminRes.valid, message: adminRes.message };
  }

  const upperCode = cleanCode.toUpperCase();
  if (upperCode === 'BELUM-TERBIT' || upperCode === 'MENUNGGU-KONFIRMASI') {
    return {
      valid: false,
      message: `Token belum diterbitkan! Silakan lakukan pembayaran manual Rp 25.000 dan konfirmasi pembayaran ke Key Wali (${WALI_CONFIRMATION_KEY}) terlebih dahulu.`,
    };
  }

  const tokens = getStoredTokens();
  const found = tokens.find((t) => t.code && t.code.toUpperCase() === upperCode);

  if (!found) {
    return {
      valid: false,
      message: `Kode token tidak ditemukan! Anda tidak dapat masuk sebelum membayar manual Rp 25.000 dan melakukan Konfirmasi Pembayaran ke Key Wali (${WALI_CONFIRMATION_KEY}) agar token diterbitkan.`,
    };
  }

  // CEK WAJIB BAYAR: Tidak akan bisa login jika belum membayar & konfirmasi pembayaran
  if (!found.isPaid || found.paymentStatus !== 'PAID') {
    return {
      valid: false,
      isUnpaid: true,
      token: found,
      message: `Masuk ditolak! Tagihan ${found.invoiceId} belum dibayar. Silakan selesaikan pembayaran manual Rp 25.000 dan konfirmasi ke Key Wali (${WALI_CONFIRMATION_KEY}) agar token diterbitkan.`,
    };
  }

  if (!found.isActive) {
    return { valid: false, message: 'Token ini telah dinonaktifkan oleh Administrator.' };
  }

  const now = new Date();
  const expiry = new Date(found.expiresAt);

  if (now > expiry) {
    return { valid: false, message: `Token telah kadaluarsa pada ${expiry.toLocaleDateString('id-ID')}.` };
  }

  const remaining = Math.max(0, found.quotaTotal - found.quotaUsed);
  if (remaining <= 0) {
    return {
      valid: false,
      isExhausted: true,
      token: found,
      message: `Kuota ${found.quotaTotal} laporan pada token ${found.code} telah habis! Silakan bayar lagi Rp 25.000 dan konfirmasi pembayaran ke Key Wali (${WALI_CONFIRMATION_KEY}) untuk mendapat 25 kuota laporan baru.`,
    };
  }

  // Update login count & last used
  const updatedTokens = tokens.map((t) => {
    if (t.id === found.id) {
      return {
        ...t,
        usedCount: t.usedCount + 1,
        lastUsedAt: now.toISOString(),
      };
    }
    return t;
  });
  saveTokens(updatedTokens);

  clearDemoSession();
  localStorage.setItem(
    ACTIVE_SESSION_TOKEN_KEY,
    JSON.stringify({
      code: found.code,
      label: found.label,
      expiresAt: found.expiresAt,
      authenticatedAt: now.toISOString(),
      quotaTotal: found.quotaTotal,
      quotaUsed: found.quotaUsed,
      isUnlimited: false,
      isPaid: true,
    })
  );

  return {
    valid: true,
    message: `Pembayaran terverifikasi! Berhasil masuk — tersisa ${remaining} dari ${found.quotaTotal} kuota laporan.`,
    token: found,
  };
}

export function checkActiveTokenSession(): ActiveTokenSession {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_TOKEN_KEY);
    if (!raw) {
      if (inMemoryDemoSession && inMemoryDemoSession.isValid && inMemoryDemoToken) {
        const exp = inMemoryDemoSession.expiresAt ? new Date(inMemoryDemoSession.expiresAt) : null;
        if (!exp || new Date() <= exp) {
          return inMemoryDemoSession;
        }
        clearDemoSession();
      }
      return { isValid: false };
    }

    const session = JSON.parse(raw);
    if (!session || !session.expiresAt) return { isValid: false };

    const now = new Date();
    const expiry = new Date(session.expiresAt);

    if (now > expiry) {
      localStorage.removeItem(ACTIVE_SESSION_TOKEN_KEY);
      return { isValid: false };
    }

    if (session.isUnlimited || session.code === 'ADMIN-LICENSE92') {
      return {
        isValid: true,
        code: session.code,
        label: session.label || 'Administrator (Unlimited)',
        expiresAt: session.expiresAt,
        quotaTotal: 999999,
        quotaUsed: 0,
        quotaRemaining: 999999,
        isUnlimited: true,
      };
    }

    const tokens = getStoredTokens();
    const found = tokens.find((t) => t.code.toUpperCase() === String(session.code).toUpperCase());

    if (!found || !found.isActive) {
      localStorage.removeItem(ACTIVE_SESSION_TOKEN_KEY);
      return { isValid: false };
    }

    // Jika status bayar belum terkonfirmasi / dibatalkan, langsung blokir sesi login
    if (!found.isPaid || found.paymentStatus !== 'PAID') {
      localStorage.removeItem(ACTIVE_SESSION_TOKEN_KEY);
      return {
        isValid: false,
        isUnpaid: true,
        code: found.code,
        label: found.label,
      };
    }

    const quotaTotal = found.quotaTotal || PACKAGE_QUOTA_GENERATES;
    const quotaUsed = found.quotaUsed || 0;
    const quotaRemaining = Math.max(0, quotaTotal - quotaUsed);

    if (quotaRemaining <= 0) {
      return {
        isValid: false,
        isExhausted: true,
        code: found.code,
        label: found.label,
        expiresAt: found.expiresAt,
        quotaTotal,
        quotaUsed,
        quotaRemaining: 0,
      };
    }

    return {
      isValid: true,
      expiresAt: found.expiresAt,
      code: found.code,
      invoiceId: found.invoiceId,
      buyerName: found.buyerName,
      label: found.label,
      quotaTotal,
      quotaUsed,
      quotaRemaining,
      isUnlimited: false,
    };
  } catch {
    return { isValid: false };
  }
}

export function consumeGenerateQuota(): {
  allowed: boolean;
  remaining: number;
  total: number;
  code?: string;
  isUnlimited?: boolean;
  message?: string;
} {
  const session = checkActiveTokenSession();

  if (!session.isValid) {
    return {
      allowed: false,
      remaining: 0,
      total: PACKAGE_QUOTA_GENERATES,
      code: session.code,
      message: session.isExhausted
        ? `Kuota ${session.quotaTotal || 25} laporan Anda telah habis! Silakan bayar Rp 25.000 dan konfirmasi pembayaran untuk mendapat 25 kuota laporan lagi.`
        : 'Anda belum masuk atau belum melakukan konfirmasi pembayaran Rp 25.000 (25 Laporan).',
    };
  }

  if (session.isUnlimited) {
    return {
      allowed: true,
      remaining: 999999,
      total: 999999,
      code: session.code,
      isUnlimited: true,
    };
  }

  const tokens = getStoredTokens();
  const targetCode = String(session.code || '').toUpperCase();
  const found = tokens.find((t) => t.code.toUpperCase() === targetCode);

  if (!found || !found.isPaid) {
    return {
      allowed: false,
      remaining: 0,
      total: PACKAGE_QUOTA_GENERATES,
      message: 'Token belum melakukan konfirmasi pembayaran Rp 25.000.',
    };
  }

  const currentRemaining = Math.max(0, found.quotaTotal - found.quotaUsed);
  if (currentRemaining <= 0) {
    return {
      allowed: false,
      remaining: 0,
      total: found.quotaTotal,
      code: found.code,
      message: `Kuota ${found.quotaTotal} laporan Anda telah habis! Silakan bayar Rp 25.000 dan konfirmasi pembayaran untuk mendapat 25 kuota laporan lagi.`,
    };
  }

  const nextUsed = found.quotaUsed + 1;
  const nextRemaining = Math.max(0, found.quotaTotal - nextUsed);

  const updatedTokens = tokens.map((t) => {
    if (t.id === found.id) {
      return {
        ...t,
        quotaUsed: nextUsed,
        lastUsedAt: new Date().toISOString(),
      };
    }
    return t;
  });

  saveTokens(updatedTokens);

  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_TOKEN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      localStorage.setItem(
        ACTIVE_SESSION_TOKEN_KEY,
        JSON.stringify({
          ...parsed,
          quotaUsed: nextUsed,
          quotaTotal: found.quotaTotal,
        })
      );
    }
  } catch {}

  return {
    allowed: true,
    remaining: nextRemaining,
    total: found.quotaTotal,
    code: found.code,
    isUnlimited: false,
  };
}

export function clearActiveTokenSession(): void {
  localStorage.removeItem(ACTIVE_SESSION_TOKEN_KEY);
  clearDemoSession();
}

export function toggleTokenStatus(id: string): AccessToken[] {
  const tokens = getStoredTokens();
  const updated = tokens.map((t) => (t.id === id ? { ...t, isActive: !t.isActive } : t));
  saveTokens(updated);
  return updated;
}

export function deleteToken(id: string): AccessToken[] {
  const tokens = getStoredTokens();
  const updated = tokens.filter((t) => t.id !== id);
  saveTokens(updated);
  return updated;
}

export function getRemainingDays(expiresAtStr: string): number {
  const now = Date.now();
  const exp = new Date(expiresAtStr).getTime();
  const diffMs = exp - now;
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}
