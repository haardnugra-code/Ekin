import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  X,
  Copy,
  Check,
  FileDown,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Loader2,
  UserCheck,
} from 'lucide-react';
import { ReportInputs } from '../types';
import {
  HakCiptaMeta,
  RECOMMENDED_APP_NAMES,
  buildDefaultHakCiptaMetaFromInputs,
  exportSuratPernyataanHakCiptaDocx,
  exportManualBookHakCiptaDocx,
  exportManualBookAplikasiDoc,
} from '../utils/hakCiptaExport';

interface HakCiptaModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputs: ReportInputs;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const STORAGE_KEY_META = 'peksos_djki_hakcipta_meta_v1';
const STORAGE_KEY_CHECKLIST = 'peksos_djki_hakcipta_checklist_v1';

const CHECKLIST_ITEMS = [
  {
    id: 'ktp',
    title: 'Scan KTP Pencipta & Pemegang Hak Cipta (PDF/JPG)',
    desc: 'Pastikan NIK dan alamat pada formulir e-HakCipta sama persis dengan KTP.'
  },
  {
    id: 'npwp',
    title: 'Nomor NPWP Pencipta (Opsional namun disarankan)',
    desc: 'Digunakan bila mengajukan melalui akun perorangan / instansi resmi.'
  },
  {
    id: 'surat',
    title: 'Surat Pernyataan Bermeterai Rp10.000 (PDF)',
    desc: 'Unduh versi .docx dari menu ini, lengkapi NIK/alamat, bubuhi meterai & tanda tangan, lalu simpan sebagai PDF.'
  },
  {
    id: 'manual',
    title: 'Contoh Ciptaan: Manual Book + Screenshot + Cuplikan Kode Awal & Akhir (PDF)',
    desc: 'Unduh Manual Book .docx dari menu ini, tambahkan screenshot layar utama aplikasi dan potongan kode awal-akhir, lalu ekspor ke 1 berkas PDF.'
  },
  {
    id: 'akun',
    title: 'Akun & Submit di Portal Resmi e-hakcipta.dgip.go.id',
    desc: 'Pilih Jenis: Karya Lainnya -> Sub-jenis: Program Komputer, lalu bayar kode billing PNBP DJKI.'
  }
];

export const HakCiptaModal: React.FC<HakCiptaModalProps> = ({
  isOpen,
  onClose,
  inputs,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'nama' | 'dokumen' | 'panduan'>('nama');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [exportingType, setExportingType] = useState<'surat' | 'manual' | null>(null);

  const [meta, setMeta] = useState<HakCiptaMeta>(() => buildDefaultHakCiptaMetaFromInputs(inputs));

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHECKLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_META, JSON.stringify(meta));
    } catch {}
  }, [meta]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CHECKLIST, JSON.stringify(checkedIds));
    } catch {}
  }, [checkedIds]);

  if (!isOpen) return null;

  const handleCopy = async (fieldId: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldId);
      onShowToast(`${label} berhasil disalin ke clipboard!`, 'success');
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      onShowToast('Gagal menyalin teks. Silakan salin secara manual.', 'error');
    }
  };

  const handleApplyRecommendedName = (item: (typeof RECOMMENDED_APP_NAMES)[number]) => {
    setMeta((prev) => ({
      ...prev,
      judulCiptaan: item.judulLengkap,
      subJudul: item.tagline,
    }));
    onShowToast(`Nama ciptaan "${item.akronim}" diterapkan ke formulir DJKI.`, 'success');
  };

  const handleSyncFromProfile = () => {
    setMeta((prev) => ({
      ...prev,
      penciptaNama: inputs.nama || prev.penciptaNama,
      penciptaNip: inputs.nip || prev.penciptaNip,
      penciptaKota: inputs.tempat || prev.penciptaKota,
      unitKerja: inputs.kopUnitKerja || prev.unitKerja,
      pemegangHakCipta: inputs.nama || prev.pemegangHakCipta,
      tanggalDiumumkan: inputs.tanggal || prev.tanggalDiumumkan,
    }));
    onShowToast('Identitas pencipta disinkronkan dari profil laporan aktif.', 'success');
  };

  const handleExportSurat = async () => {
    setExportingType('surat');
    try {
      await exportSuratPernyataanHakCiptaDocx(meta);
      onShowToast('Surat Pernyataan Hak Cipta (.docx) berhasil diunduh!', 'success');
    } catch (err) {
      console.error(err);
      onShowToast('Gagal mengekspor Surat Pernyataan Hak Cipta.', 'error');
    } finally {
      setExportingType(null);
    }
  };

  const handleExportManualBook = async () => {
    setExportingType('manual');
    try {
      await exportManualBookHakCiptaDocx(meta);
      onShowToast('Buku Panduan Aplikasi (.docx) berhasil diunduh!', 'success');
    } catch (err) {
      console.error(err);
      onShowToast('Gagal mengekspor Buku Panduan (.docx).', 'error');
    } finally {
      setExportingType(null);
    }
  };

  const handleExportManualBookDoc = () => {
    try {
      exportManualBookAplikasiDoc(meta);
      onShowToast('Buku Panduan Aplikasi versi Word Klasik (.doc) berhasil diunduh!', 'success');
    } catch (err) {
      console.error(err);
      onShowToast('Gagal mengekspor Buku Panduan (.doc).', 'error');
    }
  };

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto no-print">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-4 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-slate-900 truncate">
                Pusat Persiapan Hak Cipta (DJKI Kemenkum RI)
              </h3>
              <p className="text-xs text-slate-600 truncate">
                Rekomendasi nama resmi, metadata e-HakCipta, Surat Pernyataan &amp; Manual Book siap daftar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 pt-3 border-b border-slate-200 bg-white flex items-center gap-1.5 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('nama')}
            className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'nama'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1. Nama &amp; Metadata DJKI</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dokumen')}
            className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'dokumen'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>2. Pencipta &amp; Unduh Berkas (.docx)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('panduan')}
            className={`px-3.5 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'panduan'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>3. Checklist Daftar ({checkedIds.length}/{CHECKLIST_ITEMS.length})</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'nama' && (
            <>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-900 uppercase tracking-tight">
                    Rekomendasi Nama Aplikasi Unik untuk Pencatatan DJKI
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Klik untuk pilih otomatis
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {RECOMMENDED_APP_NAMES.map((item) => {
                    const isSelected = meta.judulCiptaan === item.judulLengkap;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleApplyRecommendedName(item)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-900'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-extrabold tracking-wide">
                            {item.akronim}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500 text-white">
                              Dipilih
                            </span>
                          )}
                        </div>
                        <p className={`text-xs font-semibold mb-1 ${isSelected ? 'text-slate-100' : 'text-slate-800'}`}>
                          {item.judulLengkap}
                        </p>
                        <p className={`text-[11px] leading-snug ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.alasanKuatDjki}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form Metadata Copy-Paste ke e-HakCipta */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-900">
                    Isian Siap Salin untuk Portal e-hakcipta.dgip.go.id
                  </span>
                  <span className="text-[10.5px] font-semibold text-emerald-700">
                    Program Komputer · POP HC
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-slate-700">Judul Ciptaan</label>
                    <button
                      type="button"
                      onClick={() => handleCopy('judul', meta.judulCiptaan, 'Judul Ciptaan')}
                      className="text-[11px] font-bold text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {copiedField === 'judul' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedField === 'judul' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={meta.judulCiptaan}
                    onChange={(e) => setMeta((prev) => ({ ...prev, judulCiptaan: e.target.value }))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl bg-white font-semibold text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold text-slate-500">Jenis &amp; Sub-Jenis Ciptaan</span>
                      <span className="block text-xs font-bold text-slate-900 truncate">Karya Lainnya — Program Komputer</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('jenis', 'Program Komputer', 'Sub-jenis Ciptaan')}
                      className="text-[11px] font-bold text-blue-700 hover:underline shrink-0 cursor-pointer"
                    >
                      Salin
                    </button>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold text-slate-500">Tempat &amp; Negara Diumumkan</span>
                      <span className="block text-xs font-bold text-slate-900 truncate">
                        {meta.penciptaKota || 'Palembang'}, {meta.negaraDiumumkan}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'kota',
                          `${meta.penciptaKota || 'Palembang'}, ${meta.negaraDiumumkan}`,
                          'Tempat Diumumkan'
                        )
                      }
                      className="text-[11px] font-bold text-blue-700 hover:underline shrink-0 cursor-pointer"
                    >
                      Salin
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-slate-700">
                      Uraian Singkat Ciptaan (Kolom Deskripsi DJKI)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleCopy('uraian', meta.uraianSingkat, 'Uraian Singkat')}
                      className="text-[11px] font-bold text-blue-700 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {copiedField === 'uraian' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedField === 'uraian' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={meta.uraianSingkat}
                    onChange={(e) => setMeta((prev) => ({ ...prev, uraianSingkat: e.target.value }))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl bg-white leading-relaxed text-slate-800"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'dokumen' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-blue-50/70 border border-blue-200 rounded-2xl p-3.5">
                <div className="min-w-0">
                  <span className="block text-xs font-extrabold text-slate-900">
                    Identitas Pencipta &amp; Pemegang Hak Cipta
                  </span>
                  <span className="block text-[11px] text-slate-600">
                    Data ini otomatis dicetak ke dalam Surat Pernyataan &amp; Halaman Sampul Manual Book (.docx).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleSyncFromProfile}
                  className="px-3 py-1.5 rounded-xl bg-white border border-blue-300 hover:bg-blue-100 text-blue-800 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Sinkronkan dari Profil Aktif</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Nama Lengkap Pencipta (Sesuai KTP)
                  </label>
                  <input
                    type="text"
                    value={meta.penciptaNama}
                    onChange={(e) => setMeta((prev) => ({ ...prev, penciptaNama: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    NIP / NI PPPK Pencipta
                  </label>
                  <input
                    type="text"
                    value={meta.penciptaNip}
                    onChange={(e) => setMeta((prev) => ({ ...prev, penciptaNip: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    NIK Pencipta (16 Digit KTP)
                  </label>
                  <input
                    type="text"
                    value={meta.penciptaNik}
                    onChange={(e) => setMeta((prev) => ({ ...prev, penciptaNik: e.target.value }))}
                    placeholder="Isi NIK sesuai KTP..."
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    NPWP (Opsional)
                  </label>
                  <input
                    type="text"
                    value={meta.penciptaNpwp}
                    onChange={(e) => setMeta((prev) => ({ ...prev, penciptaNpwp: e.target.value }))}
                    placeholder="Isi NPWP bila ada..."
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    E-mail Terdaftar Akun DJKI
                  </label>
                  <input
                    type="email"
                    value={meta.penciptaEmail}
                    onChange={(e) => setMeta((prev) => ({ ...prev, penciptaEmail: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Pemegang Hak Cipta
                  </label>
                  <input
                    type="text"
                    value={meta.pemegangHakCipta}
                    onChange={(e) => setMeta((prev) => ({ ...prev, pemegangHakCipta: e.target.value }))}
                    placeholder="Nama pencipta atau instansi"
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Kota Pertama Kali Diumumkan
                  </label>
                  <input
                    type="text"
                    value={meta.penciptaKota}
                    onChange={(e) => setMeta((prev) => ({ ...prev, penciptaKota: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Tanggal Pertama Kali Diumumkan
                  </label>
                  <input
                    type="text"
                    value={meta.tanggalDiumumkan}
                    onChange={(e) => setMeta((prev) => ({ ...prev, tanggalDiumumkan: e.target.value }))}
                    className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Alamat Lengkap Domisili (Sesuai KTP)
                </label>
                <input
                  type="text"
                  value={meta.penciptaAlamat}
                  onChange={(e) => setMeta((prev) => ({ ...prev, penciptaAlamat: e.target.value }))}
                  className="w-full text-xs p-2 border border-slate-200 rounded-xl bg-white"
                />
              </div>

              {/* Ekspor Berkas Resmi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="block text-xs font-extrabold text-slate-900 mb-1">
                      1. Surat Pernyataan Hak Cipta (.docx)
                    </span>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Format resmi DJKI Kemenkum RI siap bubuh e-Meterai / Meterai Rp10.000 &amp; tanda tangan, lalu simpan sebagai PDF.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportSurat}
                    disabled={exportingType !== null}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {exportingType === 'surat' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <FileDown className="w-3.5 h-3.5" />
                    )}
                    <span>Unduh Surat Pernyataan (.docx)</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="block text-xs font-extrabold text-slate-900 mb-1">
                      2. Buku Panduan Aplikasi (.docx &amp; .doc)
                    </span>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Berisi Halaman Sampul, Daftar Isi, serta Bab I–VI (Tujuan, Arsitektur, Peta Modul, Panduan Langkah demi Langkah &amp; FAQ) siap dipakai pengguna dan syarat DJKI.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleExportManualBook}
                      disabled={exportingType !== null}
                      className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {exportingType === 'manual' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5" />
                      )}
                      <span>Unduh Buku Panduan (.docx)</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleExportManualBookDoc}
                      className="w-full py-2 px-3 rounded-xl bg-white border border-blue-200 hover:bg-blue-50 text-blue-800 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Unduh Versi Word Klasik (.doc)</span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'panduan' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 space-y-1.5">
                <span className="block text-xs font-extrabold text-emerald-950">
                  Alur Ringkas Pendaftaran di Portal e-HakCipta DJKI (POP HC)
                </span>
                <p className="text-[11px] text-emerald-900 leading-relaxed">
                  Setelah mengunduh Surat Pernyataan dan Manual Book (.docx) dari tab sebelah, buka di Microsoft Word lalu simpan ke format <strong>PDF</strong> sebelum diunggah ke situs resmi DJKI.
                </p>
              </div>

              <div className="space-y-2">
                {CHECKLIST_ITEMS.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50/60 border-emerald-300'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 mt-0.5 ${
                          isChecked ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                      />
                      <div className="min-w-0">
                        <span
                          className={`block text-xs font-bold ${
                            isChecked ? 'text-emerald-950 line-through' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="block text-[11px] text-slate-600 mt-0.5 leading-snug">
                          {item.desc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">Alamat Portal Resmi Pendaftaran:</span>
                  <span className="font-mono text-[11px] text-blue-700">https://e-hakcipta.dgip.go.id</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('portal', 'https://e-hakcipta.dgip.go.id', 'Alamat Portal DJKI')}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 font-bold text-[11px] text-slate-800 flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Salin Tautan DJKI</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500 font-medium">
            Judul Aktif: <strong className="text-slate-800">{meta.judulCiptaan.split('(')[0].trim()}</strong>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
