import React, { useState, useEffect } from 'react';
import {
  Key,
  Lock,
  CheckCircle2,
  Copy,
  Check,
  CreditCard,
  QrCode,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  AlertTriangle,
  Upload,
  Receipt,
  Phone,
  MessageCircle,
  Sparkles,
  Loader2,
  Globe,
} from 'lucide-react';
import {
  AccessToken,
  DemoStatusInfo,
  getStoredTokens,
  validateAndUseToken,
  createUnpaidTokenOrder,
  confirmPaymentAndActivateToken,
  topUpTokenQuota,
  toggleTokenPaymentStatus,
  verifyAdminPassword,
  loginAsAdmin,
  fetchDemoStatus,
  loginAsDemoByIp,
  generateToken,
  toggleTokenStatus,
  deleteToken,
  PACKAGE_PRICE_IDR,
  PACKAGE_QUOTA_GENERATES,
  WALI_CONFIRMATION_KEY,
  WALI_CONFIRMATION_WA,
} from '../utils/tokenManager';

interface LoginModalProps {
  onLoginSuccess: () => void;
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  exhaustedMessage?: string | null;
  waliContactPhone?: string;
  priceLabel?: string;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  onLoginSuccess,
  showToast,
  exhaustedMessage,
  waliContactPhone = WALI_CONFIRMATION_KEY,
  priceLabel = 'Rp 25.000 / 25 Laporan',
}) => {
  const [allTokens, setAllTokens] = useState<AccessToken[]>(() => getStoredTokens());
  const hasAnyPaidActiveToken = allTokens.some(
    (t) => t.isPaid && t.isActive && t.quotaTotal - t.quotaUsed > 0
  );

  const [activeTab, setActiveTab] = useState<'buy_token' | 'use_token'>(
    exhaustedMessage || !hasAnyPaidActiveToken ? 'buy_token' : 'use_token'
  );
  const [tokenCode, setTokenCode] = useState('');
  const [exhaustedTokenCode, setExhaustedTokenCode] = useState<string | null>(null);
  const [unpaidTokenTarget, setUnpaidTokenTarget] = useState<AccessToken | null>(null);

  // Step 1 & Step 2 Payment Confirmation State (Rp 25.000 = 25 Generate)
  const [buyerName, setBuyerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<
    'Transfer Bank Manual' | 'QRIS Manual' | 'E-Wallet Manual'
  >('Transfer Bank Manual');
  const [pendingOrder, setPendingOrder] = useState<AccessToken | null>(null);
  const [paymentRef, setPaymentRef] = useState('');
  const [paymentProofName, setPaymentProofName] = useState('');
  const [hasCheckedPaidDeclaration, setHasCheckedPaidDeclaration] = useState(false);
  const [isConfirmingPayment, setIsConfirmingPayment] = useState(false);
  const [confirmedPaidToken, setConfirmedPaidToken] = useState<AccessToken | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Hidden Administrator Panel State (Password: License92)
  const [showHiddenAdmin, setShowHiddenAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showPasswordText, setShowPasswordText] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [newAdminTokenLabel, setNewAdminTokenLabel] = useState('');
  const [newAdminTokenQuota, setNewAdminTokenQuota] = useState(25);

  // Demo Login (1x Laporan per IP Address)
  const [demoStatus, setDemoStatus] = useState<DemoStatusInfo | null>(null);
  const [isLoadingDemoStatus, setIsLoadingDemoStatus] = useState<boolean>(true);
  const [isDemoLoggingIn, setIsDemoLoggingIn] = useState<boolean>(false);

  const refreshTokensList = () => {
    setAllTokens(getStoredTokens());
  };

  useEffect(() => {
    refreshTokensList();
    let active = true;
    setIsLoadingDemoStatus(true);
    fetchDemoStatus()
      .then((status) => {
        if (active) setDemoStatus(status);
      })
      .finally(() => {
        if (active) setIsLoadingDemoStatus(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDemoLoginClick = async () => {
    setIsDemoLoggingIn(true);
    try {
      const res = await loginAsDemoByIp();
      if (res.status) {
        setDemoStatus(res.status);
      }
      if (res.valid) {
        showToast(res.message, 'success');
        onLoginSuccess();
      } else {
        setActiveTab('buy_token');
        showToast(res.message, 'error');
      }
    } finally {
      setIsDemoLoggingIn(false);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    showToast(`Kode Token ${code} berhasil disalin!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = tokenCode.trim();
    if (!trimmed) {
      showToast('Masukkan kode token akses Anda terlebih dahulu.', 'error');
      return;
    }

    const result = validateAndUseToken(trimmed);
    if (result.valid) {
      showToast(result.message, 'success');
      onLoginSuccess();
    } else {
      if (result.isUnpaid && result.token) {
        setUnpaidTokenTarget(result.token);
        setPendingOrder(result.token);
      }
      if (result.isExhausted && result.token) {
        setExhaustedTokenCode(result.token.code);
        setPendingOrder(result.token);
      }
      showToast(result.message, 'error');
    }
  };

  // TAHAP 1: Buat Tagihan Rp 25.000 (Status: BELUM DIBAYAR — Belum bisa login!)
  const handleCreateOrderStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim()) {
      showToast('Harap isi nama pemesan terlebih dahulu.', 'error');
      return;
    }
    const order = createUnpaidTokenOrder(buyerName, paymentMethod);
    setPendingOrder(order);
    setConfirmedPaidToken(null);
    setPaymentRef('');
    setPaymentProofName('');
    setHasCheckedPaidDeclaration(false);
    refreshTokensList();
    showToast(
      `Tagihan ${order.invoiceId} (Rp 25.000) berhasil dibuat! Silakan lakukan pembayaran dan isi Konfirmasi Telah Membayar agar token aktif.`,
      'info'
    );
  };

  // TAHAP 2: Konfirmasi Telah Membayar Rp 25.000 (Wajib agar token aktif & bisa login)
  const handleConfirmPaymentStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingOrder) return;

    if (!paymentRef.trim() || paymentRef.trim().length < 3) {
      showToast(
        'Wajib mengisi Nomor Referensi Transaksi / Nama Pengirim Rekening bukti pembayaran!',
        'error'
      );
      return;
    }

    if (!hasCheckedPaidDeclaration) {
      showToast(
        'Harap centang pernyataan bahwa Anda benar-benar telah membayar Rp 25.000.',
        'error'
      );
      return;
    }

    setIsConfirmingPayment(true);
    setTimeout(() => {
      const res = confirmPaymentAndActivateToken(
        pendingOrder.id,
        paymentRef,
        paymentProofName || 'Bukti Transfer Manual'
      );
      setIsConfirmingPayment(false);

      if (res.success && res.token) {
        setConfirmedPaidToken(res.token);
        setPendingOrder(null);
        setUnpaidTokenTarget(null);
        setExhaustedTokenCode(null);
        setTokenCode(res.token.code);
        refreshTokensList();
        showToast(res.message, 'success');
      } else {
        showToast(res.message, 'error');
      }
    }, 350);
  };

  const handleProofFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentProofName(file.name);
      showToast(`Bukti pembayaran "${file.name}" dilampirkan.`, 'info');
    }
  };

  const handleStartTopUpForToken = (tok: AccessToken) => {
    setPendingOrder(tok);
    setConfirmedPaidToken(null);
    setPaymentRef('');
    setPaymentProofName('');
    setHasCheckedPaidDeclaration(false);
    setActiveTab('buy_token');
    showToast(
      `Silakan selesaikan pembayaran manual Rp 25.000 dan konfirmasi untuk menerbitkan/mengaktifkan token (${tok.invoiceId}).`,
      'info'
    );
  };

  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPassword(adminPassword)) {
      setIsAdminUnlocked(true);
      refreshTokensList();
      showToast('Hidden Panel Administrator berhasil dibuka.', 'success');
    } else {
      showToast('Password Administrator salah! Gunakan password lisensi resmi.', 'error');
    }
  };

  const handleAdminUnlimitedLogin = () => {
    const res = loginAsAdmin(adminPassword || '313131');
    if (res.valid) {
      showToast(res.message, 'success');
      onLoginSuccess();
    }
  };

  const handleAdminCreateCustomToken = (e: React.FormEvent) => {
    e.preventDefault();
    const created = generateToken(
      newAdminTokenLabel || `Token Khusus (${newAdminTokenQuota} Laporan)`,
      30,
      newAdminTokenQuota,
      PACKAGE_PRICE_IDR,
      newAdminTokenLabel || 'Pelanggan Jasa Laporan',
      'Lisensi Admin',
      true
    );
    setNewAdminTokenLabel('');
    refreshTokensList();
    showToast(
      `Token Lunas ${created.code} (${newAdminTokenQuota} Laporan) berhasil dibuat oleh Admin!`,
      'success'
    );
  };

  const handleAdminTopUpToken = (id: string, code: string) => {
    topUpTokenQuota(id, 25, 'Top-Up oleh Admin');
    refreshTokensList();
    showToast(`Kuota token ${code} berhasil ditambah +25 laporan!`, 'success');
  };

  const handleAdminTogglePayment = (id: string) => {
    toggleTokenPaymentStatus(id);
    refreshTokensList();
    showToast('Status konfirmasi pembayaran token diperbarui.', 'info');
  };

  const handleAdminToggleStatus = (id: string) => {
    toggleTokenStatus(id);
    refreshTokensList();
    showToast('Status aktif token diperbarui.', 'info');
  };

  const handleAdminDeleteToken = (id: string, code: string) => {
    deleteToken(id);
    refreshTokensList();
    showToast(`Token ${code} telah dihapus.`, 'info');
  };

  const paidTokens = allTokens.filter((t) => t.isPaid);
  const totalRevenue = paidTokens.reduce((acc, t) => acc + (t.pricePaid || PACKAGE_PRICE_IDR), 0);

  const cleanWaPhone = (waliContactPhone || WALI_CONFIRMATION_KEY).replace(/[^0-9]/g, '');
  const waNumber = cleanWaPhone.startsWith('0')
    ? '62' + cleanWaPhone.slice(1)
    : cleanWaPhone || WALI_CONFIRMATION_WA;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white border border-[#DCE3F5] rounded-3xl p-5 sm:p-7 shadow-[0_8px_30px_rgba(45,69,135,0.08)] space-y-5 text-[#1E2025]">
        {/* Alert Banner if Quota Exhausted */}
        {exhaustedMessage && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-bold text-amber-900">
                Kuota 25 Laporan Habis — Silakan Isi Ulang &amp; Konfirmasi Pembayaran
              </div>
              <p className="text-xs text-amber-800 leading-relaxed">{exhaustedMessage}</p>
            </div>
          </div>
        )}

        {/* Header & Discreet Admin Button */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#3B58A6]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#3B58A6]">
                {priceLabel} · Key Wali {waliContactPhone}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1E2025] tracking-tight mt-0.5">
              Aktivasi & Login Token Laporan
            </h2>
            <p className="text-xs text-[#5C6475] mt-1">
              Token akses diterbitkan <strong className="text-[#1E2025]">setelah konfirmasi pembayaran manual</strong> ke Key Wali ({waliContactPhone}).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowHiddenAdmin((prev) => !prev)}
            title="Panel Lisensi"
            className="text-[11px] text-[#64748B] hover:text-[#1E2025] px-2.5 py-1 rounded-lg border border-[#E2E8F5] hover:border-[#CBD5EE] bg-[#F8FAFF] transition-colors cursor-pointer shrink-0"
          >
            {showHiddenAdmin ? 'Tutup Panel' : 'Admin'}
          </button>
        </div>

        {/* Demo Login Banner (1x Generate Laporan per IP Address) */}
        <div
          className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            demoStatus?.exhausted
              ? 'bg-slate-50 border-slate-200'
              : 'bg-[#F4F7FE] border-[#C9D6F2]'
          }`}
        >
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#284083]">
                <Sparkles className="w-3.5 h-3.5 text-[#3B58A6]" />
                <span>Uji Coba Demo Gratis (1x Laporan / IP Address)</span>
              </span>
              {!isLoadingDemoStatus && demoStatus && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md tabular-nums ${
                    demoStatus.exhausted
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}
                >
                  {demoStatus.exhausted
                    ? `Terpakai (0/${demoStatus.limit})`
                    : `Tersedia (${demoStatus.remaining}/${demoStatus.limit})`}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#5C6475] leading-relaxed">
              {demoStatus?.exhausted
                ? `Kuota uji coba untuk IP (${demoStatus.ipMasked}) sudah terpakai 1x. Aktifkan paket token Rp 25.000 di bawah untuk membuat hingga 25 laporan.`
                : `Masuk langsung tanpa token untuk mencoba menyusun & mengunduh 1 laporan lengkap (dibatasi 1 kali per alamat IP${
                    demoStatus?.ipMasked ? `: ${demoStatus.ipMasked}` : ''
                  }).`}
            </p>
          </div>

          <button
            type="button"
            disabled={isLoadingDemoStatus || isDemoLoggingIn || Boolean(demoStatus?.exhausted)}
            onClick={handleDemoLoginClick}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap ${
              demoStatus?.exhausted
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-[#1E2025] hover:bg-[#2F3542] text-white cursor-pointer shadow-xs disabled:opacity-60'
            }`}
          >
            {isDemoLoggingIn ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Membuka Demo...</span>
              </>
            ) : demoStatus?.exhausted ? (
              <>
                <Globe className="w-3.5 h-3.5" />
                <span>Kuota IP Habis</span>
              </>
            ) : (
              <>
                <ArrowRight className="w-3.5 h-3.5" />
                <span>Masuk Demo (1x/IP)</span>
              </>
            )}
          </button>
        </div>

        {/* Navigation Tabs: 1. Bayar & Konfirmasi | 2. Masuk Pakai Token */}
        <div className="grid grid-cols-2 gap-1.5 bg-[#EEF2FA] p-1.5 rounded-xl border border-[#DCE3F5]">
          <button
            type="button"
            onClick={() => setActiveTab('buy_token')}
            className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'buy_token'
                ? 'bg-[#3B58A6] text-white shadow-xs'
                : 'text-[#4B5568] hover:text-[#1E2025]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>1. Bayar & Konfirmasi</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('use_token')}
            className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'use_token'
                ? 'bg-[#3B58A6] text-white shadow-xs'
                : 'text-[#4B5568] hover:text-[#1E2025]'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>2. Masuk Pakai Token</span>
          </button>
        </div>

        {/* TAB 1: MEKANISME PEMBAYARAN MANUAL & PENERBITAN TOKEN SETELAH KONFIRMASI */}
        {activeTab === 'buy_token' && (
          <div className="space-y-4">
            {/* Step Progress Indicator */}
            <div className="grid grid-cols-3 gap-2 text-[11px]">
              <div
                className={`p-2 rounded-lg border text-center font-semibold ${
                  !pendingOrder && !confirmedPaidToken
                    ? 'bg-[#EEF2FA] border-[#3B58A6] text-[#284083]'
                    : 'bg-[#F8FAFF] border-[#E2E8F5] text-[#64748B]'
                }`}
              >
                1. Buat Tagihan Manual
              </div>
              <div
                className={`p-2 rounded-lg border text-center font-semibold ${
                  pendingOrder && !confirmedPaidToken
                    ? 'bg-[#EEF2FA] border-[#3B58A6] text-[#284083]'
                    : 'bg-[#F8FAFF] border-[#E2E8F5] text-[#64748B]'
                }`}
              >
                2. Konfirmasi Pembayaran
              </div>
              <div
                className={`p-2 rounded-lg border text-center font-semibold ${
                  confirmedPaidToken
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                    : 'bg-[#F8FAFF] border-[#E2E8F5] text-[#64748B]'
                }`}
              >
                3. Token Akses Terbit
              </div>
            </div>

            {/* STEP 1: FORM PEMESANAN TAGIHAN */}
            {!pendingOrder && !confirmedPaidToken && (
              <form onSubmit={handleCreateOrderStep1} className="space-y-3.5">
                <div className="bg-[#F8FAFF] border border-[#DCE3F5] rounded-xl p-3.5 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-[#1E2025]">
                      Paket 25 Laporan Kerja Formal
                    </div>
                    <div className="text-[11px] text-[#5C6475]">
                      Pembayaran manual · Token diterbitkan setelah konfirmasi pembayaran
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-[#3B58A6] tabular-nums">
                      Rp {PACKAGE_PRICE_IDR.toLocaleString('id-ID')}
                    </div>
                    <div className="text-[10px] text-[#64748B]">25 Laporan</div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#374151] mb-1.5">
                    Nama Pemesan / Wali Asuh
                  </label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Contoh: M Ardian Nugraha, S.Tr.Sos"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] placeholder-[#94A3B8] focus:outline-none focus:border-[#3B58A6]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#374151] mb-1.5">
                    Pilih Metode Pembayaran Manual
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        'Transfer Bank Manual',
                        'QRIS Manual',
                        'E-Wallet Manual',
                      ] as const
                    ).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                          paymentMethod === method
                            ? 'bg-[#EEF2FA] border-[#3B58A6] text-[#284083]'
                            : 'bg-white border-[#DCE3F5] text-[#5C6475] hover:text-[#1E2025]'
                        }`}
                      >
                        {method === 'QRIS Manual' ? (
                          <QrCode className="w-3.5 h-3.5" />
                        ) : (
                          <CreditCard className="w-3.5 h-3.5" />
                        )}
                        <span className="text-center leading-tight">{method}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900 leading-relaxed">
                  <strong>Penting:</strong> Pembayaran dilakukan secara <strong>manual</strong>. Kode Token Akses <strong>tidak langsung muncul</strong> sebelum Anda menyelesaikan konfirmasi pembayaran di Tahap 2 ke Key Wali (<strong>{waliContactPhone}</strong>).
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#3B58A6] hover:bg-[#2F478A] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Receipt className="w-4 h-4" />
                  <span>Buat Tagihan Pembayaran Manual (Rp 25.000)</span>
                </button>
              </form>
            )}

            {/* STEP 2: FORM KONFIRMASI TELAH MEMBAYAR RP 25.000 */}
            {pendingOrder && !confirmedPaidToken && (
              <form
                onSubmit={handleConfirmPaymentStep2}
                className="bg-[#F8FAFF] border border-[#CBD5EE] rounded-2xl p-4 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-2 border-b border-[#DCE3F5] pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B58A6] block">
                      MENUNGGU PEMBAYARAN MANUAL & KONFIRMASI
                    </span>
                    <div className="text-xs font-bold text-[#1E2025] mt-0.5">
                      No. Tagihan: <span className="font-mono">{pendingOrder.invoiceId}</span>
                    </div>
                    <div className="text-[11px] text-[#5C6475]">
                      Pemesan: {pendingOrder.buyerName} · {pendingOrder.paymentMethod}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-extrabold text-[#3B58A6] tabular-nums block">
                      Rp 25.000
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-semibold">
                      BELUM LUNAS
                    </span>
                  </div>
                </div>

                {/* Status Token Masih Terkunci Sebelum Konfirmasi */}
                <div className="bg-white border border-[#DCE3F5] rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#5C6475]">Status Penerbitan Token Akses:</span>
                    <span className="text-[10px] font-bold text-amber-700 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> MENUNGGU KONFIRMASI PEMBAYARAN
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#EEF2FA] border border-[#CBD5EE] text-[11px] text-[#284083] leading-relaxed">
                    Kode Token Akses (25 Laporan) akan <strong>diterbitkan otomatis segera setelah Anda mengirim konfirmasi pembayaran</strong> di bawah ini.
                  </div>
                </div>

                {/* Instruksi Pembayaran & Nomor Konfirmasi Key Wali */}
                <div className="bg-white border border-[#DCE3F5] rounded-xl p-3 text-[11px] text-[#374151] space-y-2.5">
                  <div className="space-y-1">
                    <div className="font-semibold text-[#1E2025]">
                      1. Instruksi Pembayaran ({pendingOrder.paymentMethod}):
                    </div>
                    <p className="text-[#5C6475]">
                      Transfer tepat <strong className="text-[#1E2025]">Rp 25.000</strong> untuk aktivasi kuota{' '}
                      <strong className="text-[#1E2025]">25 Laporan</strong>.
                    </p>
                  </div>

                  {/* Box Konfirmasi Pembayaran Key Wali */}
                  <div className="bg-emerald-50/80 border border-emerald-200 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> Konfirmasi Pembayaran Key Wali
                      </div>
                      <div className="text-xs font-extrabold text-[#1E2025] font-mono tracking-wide">
                        {waliContactPhone}
                      </div>
                      <div className="text-[10px] text-[#5C6475]">
                        Kirim bukti bayar ke Key Wali, lalu isi referensi di bawah agar Token Akses terbit
                      </div>
                    </div>
                    <a
                      href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                        `Halo Key Wali (${waliContactPhone}), saya ingin konfirmasi pembayaran paket 25 Laporan (Rp 25.000).\nNo. Tagihan: ${pendingOrder.invoiceId}\nNama: ${pendingOrder.buyerName}\nMetode: ${pendingOrder.paymentMethod}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[11px] rounded-lg flex items-center justify-center gap-1.5 transition-colors shrink-0 shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat Key Wali</span>
                    </a>
                  </div>
                </div>

                {/* Input Nomor Referensi / Nama Pengirim */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E2025] mb-1">
                    Nomor Referensi Transfer / Nama Rekening Pengirim / Konfirmasi Key Wali *
                  </label>
                  <input
                    type="text"
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    placeholder={`Contoh: Konfirmasi Key Wali ${waliContactPhone} / TRX-882910`}
                    className="w-full px-3 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] placeholder-[#94A3B8] focus:outline-none focus:border-[#3B58A6]"
                    required
                  />
                </div>

                {/* Upload Bukti Pembayaran (Opsional Pendukung) */}
                <div>
                  <label className="block text-[11px] font-medium text-[#5C6475] mb-1">
                    Lampirkan Bukti Transfer / Screenshot Pembayaran
                  </label>
                  <label className="flex items-center justify-between px-3 py-2 bg-white border border-dashed border-[#CBD5EE] hover:border-[#3B58A6] rounded-xl cursor-pointer transition-colors">
                    <span className="text-[11px] text-[#5C6475] truncate">
                      {paymentProofName || 'Pilih file gambar / screenshot bukti bayar...'}
                    </span>
                    <span className="text-[11px] font-semibold text-[#3B58A6] flex items-center gap-1 shrink-0 ml-2">
                      <Upload className="w-3.5 h-3.5" /> Unggah
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleProofFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Checkbox Pernyataan Telah Membayar */}
                <label className="flex items-start gap-2.5 cursor-pointer select-none bg-white p-2.5 rounded-xl border border-[#DCE3F5]">
                  <input
                    type="checkbox"
                    checked={hasCheckedPaidDeclaration}
                    onChange={(e) => setHasCheckedPaidDeclaration(e.target.checked)}
                    className="mt-0.5 rounded border-gray-300 text-[#3B58A6] focus:ring-[#3B58A6]"
                  />
                  <span className="text-[11px] text-[#374151] leading-snug">
                    Saya menyatakan telah melakukan pembayaran sebesar{' '}
                    <strong className="text-[#1E2025]">Rp 25.000</strong> dan melakukan konfirmasi pembayaran ke{' '}
                    <strong className="text-[#3B58A6]">Key Wali ({waliContactPhone})</strong> untuk paket 25 Laporan.
                  </span>
                </label>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setPendingOrder(null)}
                    className="px-3 py-2.5 rounded-xl border border-[#CBD5EE] text-xs font-semibold text-[#5C6475] hover:text-[#1E2025] hover:bg-white cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isConfirmingPayment}
                    className="flex-1 py-2.5 bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isConfirmingPayment
                        ? 'Memverifikasi Pembayaran...'
                        : 'Konfirmasi Pembayaran & Terbitkan Token'}
                    </span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: TOKEN SUDAH DITERBITKAN & LUNAS TERKONFIRMASI */}
            {confirmedPaidToken && (
              <div className="bg-emerald-50/90 border border-emerald-300 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Pembayaran Terkonfirmasi — Token Akses Terbit!
                  </span>
                  <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-md border border-emerald-300">
                    Sisa {confirmedPaidToken.quotaTotal - confirmedPaidToken.quotaUsed}/
                    {confirmedPaidToken.quotaTotal} Laporan
                  </span>
                </div>

                <div className="bg-white border border-emerald-200 rounded-xl p-3 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] text-[#64748B] uppercase tracking-wider">
                      Kode Token Akses Anda ({confirmedPaidToken.invoiceId})
                    </div>
                    <div className="text-sm font-mono font-bold text-[#1E2025] tracking-wider mt-0.5">
                      {confirmedPaidToken.code}
                    </div>
                    <div className="text-[10px] text-emerald-700 mt-0.5">
                      Ref Bayar: {confirmedPaidToken.paymentRef}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmedPaidToken.code)}
                    className="px-3 py-1.5 rounded-lg bg-[#EEF2FA] hover:bg-[#DCE3F5] text-xs font-semibold text-[#284083] flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedCode === confirmedPaidToken.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="bg-white/90 border border-emerald-200 rounded-xl p-2.5 text-[11px] text-emerald-900 leading-relaxed">
                  <strong>Akun Baru Fresh (JSON Terpisah):</strong> Pembayaran ini memiliki akun JSON tersendiri. Saat masuk, Anda akan langsung dipandu <strong>Tutorial Pengaturan Awal</strong> untuk mengisi Nama Sekolah, Nama Wali Asuh, dan settingan laporan sekolah Anda.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const res = validateAndUseToken(confirmedPaidToken.code);
                      if (res.valid) {
                        showToast(res.message, 'success');
                        onLoginSuccess();
                      } else {
                        showToast(res.message, 'error');
                      }
                    }}
                    className="py-2.5 bg-[#3B58A6] hover:bg-[#2F478A] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Langsung Masuk dengan Token Ini</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmedPaidToken(null)}
                    className="py-2.5 bg-white hover:bg-gray-50 border border-[#CBD5EE] text-[#374151] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Buat Pesanan Baru
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MASUK PAKAI KODE TOKEN */}
        {activeTab === 'use_token' && (
          <div className="space-y-4">
            <form onSubmit={handleTokenSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Masukkan Kode Token yang Sudah Dikonfirmasi Pembayarannya
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={tokenCode}
                    onChange={(e) => setTokenCode(e.target.value.toUpperCase())}
                    placeholder="Contoh: PEKSOS-25GEN-XXXX"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs font-mono uppercase tracking-wider text-[#1E2025] placeholder-[#94A3B8] focus:outline-none focus:border-[#3B58A6]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#3B58A6] hover:bg-[#2F478A] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Verifikasi Pembayaran & Masuk Aplikasi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Jika pengguna mencoba login dengan tagihan yang BELUM dikonfirmasi pembayarannya */}
            {unpaidTokenTarget && !unpaidTokenTarget.isPaid && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-3.5 space-y-2.5">
                <div className="text-xs font-bold text-red-800 flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> Pembayaran Manual Belum Dikonfirmasi ({unpaidTokenTarget.invoiceId})
                </div>
                <p className="text-[11px] text-red-700 leading-relaxed">
                  Tagihan ini berstatus <strong>BELUM LUNAS</strong> dan Token Akses belum diterbitkan. Silakan konfirmasi pembayaran Rp 25.000 ke Key Wali ({waliContactPhone}) terlebih dahulu.
                </p>
                <button
                  type="button"
                  onClick={() => handleStartTopUpForToken(unpaidTokenTarget)}
                  className="w-full py-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Konfirmasi Pembayaran Sekarang (Rp 25.000)</span>
                </button>
              </div>
            )}

            {/* Jika token kehabisan kuota 25 laporan */}
            {exhaustedTokenCode && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-2.5">
                <div className="text-xs font-bold text-amber-900">
                  Kuota 25 Laporan pada Token {exhaustedTokenCode} Telah Habis
                </div>
                <p className="text-[11px] text-amber-800">
                  Untuk menambah +25 laporan lagi, silakan lakukan pembayaran ulang Rp 25.000 dan konfirmasi pembayaran.
                </p>
                {pendingOrder && (
                  <button
                    type="button"
                    onClick={() => handleStartTopUpForToken(pendingOrder)}
                    className="w-full py-2 bg-[#3B58A6] hover:bg-[#2F478A] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Isi Ulang +25 Laporan &amp; Konfirmasi Pembayaran</span>
                  </button>
                )}
              </div>
            )}

            {/* Daftar Riwayat Token & Tagihan di Perangkat Ini */}
            {allTokens.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#E2E8F5]">
                <div className="text-[11px] font-semibold text-[#5C6475]">
                  Riwayat Pesanan & Token di Perangkat Ini:
                </div>
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {allTokens.map((tok) => {
                    const rem = Math.max(0, tok.quotaTotal - tok.quotaUsed);
                    return (
                      <div
                        key={tok.id}
                        className="p-2.5 rounded-xl bg-[#F8FAFF] border border-[#DCE3F5] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-mono font-bold text-[#1E2025] truncate">
                              {tok.isPaid ? tok.code : `TAGIHAN: ${tok.invoiceId || 'MANUAL'}`}
                            </span>
                            {tok.isPaid ? (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
                                LUNAS · TOKEN AKTIF
                              </span>
                            ) : (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-bold">
                                MENUNGGU KONFIRMASI BAYAR
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-[#5C6475]">
                            {tok.isPaid
                              ? `${tok.buyerName} · Sisa ${rem}/${tok.quotaTotal} Laporan`
                              : `${tok.buyerName} · Token terbit setelah konfirmasi pembayaran`}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!tok.isPaid ? (
                            <button
                              type="button"
                              onClick={() => handleStartTopUpForToken(tok)}
                              className="px-2.5 py-1 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-[10px] font-bold cursor-pointer"
                            >
                              Konfirmasi Bayar
                            </button>
                          ) : rem > 0 ? (
                            <button
                              type="button"
                              onClick={() => {
                                setTokenCode(tok.code);
                                const res = validateAndUseToken(tok.code);
                                if (res.valid) {
                                  showToast(res.message, 'success');
                                  onLoginSuccess();
                                } else {
                                  showToast(res.message, 'error');
                                }
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#3B58A6] hover:bg-[#2F478A] text-white text-[10px] font-semibold cursor-pointer"
                            >
                              Pakai
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleStartTopUpForToken(tok)}
                              className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-bold cursor-pointer"
                            >
                              Isi Ulang Rp 25rb
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* HIDDEN ADMINISTRATOR PANEL */}
        {showHiddenAdmin && (
          <div className="pt-4 border-t border-[#DCE3F5] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#284083]">
                <Lock className="w-3.5 h-3.5" />
                <span>Hidden Panel Administrator</span>
              </div>
              {isAdminUnlocked && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                  Lisensi Aktif
                </span>
              )}
            </div>

            {!isAdminUnlocked ? (
              <form onSubmit={handleUnlockAdmin} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type={showPasswordText ? 'text' : 'password'}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Masukkan Password Lisensi Admin..."
                    className="w-full pl-3 pr-9 py-2 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] placeholder-[#94A3B8] focus:outline-none focus:border-[#3B58A6]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordText((p) => !p)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E2025] cursor-pointer"
                  >
                    {showPasswordText ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-[#3B58A6] hover:bg-[#2F478A] text-white font-semibold text-xs rounded-xl cursor-pointer"
                >
                  Buka
                </button>
              </form>
            ) : (
              <div className="bg-[#F8FAFF] border border-[#DCE3F5] rounded-2xl p-3.5 space-y-3.5">
                {/* Ringkasan Statistik Admin */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white border border-[#DCE3F5] rounded-xl p-2.5">
                    <div className="text-[10px] text-[#64748B]">Token Lunas Terkonfirmasi</div>
                    <div className="text-sm font-bold text-[#1E2025] tabular-nums">
                      {paidTokens.length} / {allTokens.length} Token
                    </div>
                  </div>
                  <div className="bg-white border border-[#DCE3F5] rounded-xl p-2.5">
                    <div className="text-[10px] text-[#64748B]">Total Pembayaran Terkonfirmasi</div>
                    <div className="text-sm font-bold text-emerald-700 tabular-nums">
                      Rp {totalRevenue.toLocaleString('id-ID')}
                    </div>
                  </div>
                </div>

                {/* Tombol Login Admin Unlimited */}
                <button
                  type="button"
                  onClick={handleAdminUnlimitedLogin}
                  className="w-full py-2 bg-[#1E2025] hover:bg-[#2F3542] text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Masuk Langsung sebagai Admin (Tanpa Batas)</span>
                </button>

                {/* Form Buat Token Lunas oleh Admin */}
                <form onSubmit={handleAdminCreateCustomToken} className="space-y-2 pt-2 border-t border-[#DCE3F5]">
                  <div className="text-[11px] font-semibold text-[#374151]">
                    Buat Token Lunas Instan (Bypass / Manual Admin):
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={newAdminTokenLabel}
                      onChange={(e) => setNewAdminTokenLabel(e.target.value)}
                      placeholder="Nama pembeli..."
                      className="col-span-2 px-2.5 py-1.5 bg-white border border-[#CBD5EE] rounded-lg text-xs text-[#1E2025]"
                    />
                    <input
                      type="number"
                      min={1}
                      max={1000}
                      value={newAdminTokenQuota}
                      onChange={(e) => setNewAdminTokenQuota(Number(e.target.value) || 25)}
                      className="px-2.5 py-1.5 bg-white border border-[#CBD5EE] rounded-lg text-xs text-[#1E2025] tabular-nums"
                      title="Jumlah Kuota Laporan"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-[#3B58A6] hover:bg-[#2F478A] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Terbitkan Token Lunas ({newAdminTokenQuota} Laporan)</span>
                  </button>
                </form>

                {/* Daftar Semua Token & Kontrol Verifikasi Pembayaran */}
                <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1 pt-1">
                  {allTokens.map((t) => {
                    const rem = Math.max(0, t.quotaTotal - t.quotaUsed);
                    return (
                      <div
                        key={t.id}
                        className="p-2 rounded-lg bg-white border border-[#DCE3F5] flex items-center justify-between gap-2 text-[11px]"
                      >
                        <div className="min-w-0">
                          <div className="font-mono font-bold text-[#1E2025] truncate">
                            {t.code}
                          </div>
                          <div className="text-[10px] text-[#5C6475] truncate">
                            {t.buyerName} · {t.isPaid ? `LUNAS (${t.paymentRef || 'Admin'})` : 'BELUM BAYAR'} · Sisa {rem}/{t.quotaTotal}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleAdminTogglePayment(t.id)}
                            title={t.isPaid ? 'Batalkan Status Lunas' : 'Setujui Lunas'}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                              t.isPaid
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {t.isPaid ? 'Lunas' : 'Unpaid'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdminTopUpToken(t.id, t.code)}
                            title="Tambah +25 Laporan"
                            className="px-1.5 py-0.5 rounded bg-[#EEF2FA] hover:bg-[#DCE3F5] text-[10px] font-semibold text-[#284083] cursor-pointer"
                          >
                            +25
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdminToggleStatus(t.id)}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                              t.isActive
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {t.isActive ? 'On' : 'Off'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAdminDeleteToken(t.id, t.code)}
                            className="p-1 text-[#64748B] hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
