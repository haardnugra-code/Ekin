import React, { useState } from 'react';
import {
  GraduationCap,
  UserCheck,
  Building2,
  Sliders,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileJson,
  TableProperties,
  Image,
  BookOpen,
  X,
  ShieldCheck,
} from 'lucide-react';
import { ReportInputs } from '../types';
import { TokenAccountJsonData, downloadAccountJsonFile } from '../utils/accountJsonStore';
import { buildDefaultLaporanKegiatanRows } from '../utils/laporanKegiatanTambahan';
import {
  findSavedProfileByName,
  getSavedWaliProfiles,
  isValidNip,
} from '../utils/waliAsuhProfiles';

interface FreshAccountTutorialModalProps {
  isOpen: boolean;
  accountData: TokenAccountJsonData;
  inputs: ReportInputs;
  setInputs: React.Dispatch<React.SetStateAction<ReportInputs>>;
  onCompleteTutorial: (updatedInputs: ReportInputs) => void;
  onClose: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const FreshAccountTutorialModal: React.FC<FreshAccountTutorialModalProps> = ({
  isOpen,
  accountData,
  inputs,
  setInputs,
  onCompleteTutorial,
  onClose,
  onShowToast,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  if (!isOpen) return null;

  const handleSchoolNameChange = (schoolName: string) => {
    const cleanSchool = schoolName;
    const cityPart = inputs.tempat || 'Kota Sekolah';
    setInputs((prev) => ({
      ...prev,
      kopUnitKerja: cleanSchool,
      pemberiTugas: prev.pemberiTugas || (cleanSchool ? `Direktur / Kepala ${cleanSchool}` : ''),
      lokasiUpacara: cleanSchool ? `Lapangan Utama ${cleanSchool}` : prev.lokasiUpacara,
      pembinaUpacara: cleanSchool ? `Kepala Sekolah / Direktur ${cleanSchool}` : prev.pembinaUpacara,
      fasilitasKesehatanRujukan: cleanSchool
        ? `Ruang UKS Asrama & Klinik Pratama ${cleanSchool}`
        : prev.fasilitasKesehatanRujukan,
      tempat: prev.tempat || (cleanSchool.includes(' ') ? '' : cityPart),
    }));
  };

  const handleFinish = () => {
    const finalInputs: ReportInputs = {
      ...inputs,
      nama: inputs.nama.trim() || 'Nama Wali Asuh',
      nip: inputs.nip.trim() || '-',
      tempat: inputs.tempat.trim() || 'Jakarta',
      kopUnitKerja: inputs.kopUnitKerja.trim() || 'SEKOLAH RAKYAT TERINTEGRASI',
      kopAlamat:
        inputs.kopAlamat.trim() ||
        'Alamat Lengkap Sekolah Rakyat Terintegrasi, Kementerian Sosial Republik Indonesia',
      pemberiTugas:
        inputs.pemberiTugas.trim() ||
        `Kepala ${inputs.kopUnitKerja.trim() || 'Sekolah Rakyat Terintegrasi'}`,
    };
    setInputs(finalInputs);
    onCompleteTutorial(finalInputs);
  };

  return (
    <div className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200 no-print">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-[#DCE3F5] overflow-hidden my-4 flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-[#E2E8F5] bg-[#F4F7FC] flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#3B58A6] text-white flex items-center justify-center shadow-xs shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold">
                  {accountData.accountType === 'ADMIN'
                    ? 'AKUN ADMIN TETAP (JSON)'
                    : 'AKUN BARU FRESH (JSON TERPISAH)'}
                </span>
                <span className="text-[11px] font-mono font-bold text-[#3B58A6]">
                  ID: {accountData.accountId}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#1E2025] mt-1">
                Tutorial & Pengaturan Awal Akun Sekolah
              </h3>
              <p className="text-xs text-[#5C6475] mt-0.5">
                Setiap pembayaran memiliki akun JSON tersendiri dalam keadaan fresh. Sesuaikan Nama Wali Asuh, Nama Sekolah, dan fitur laporan Anda di bawah ini.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-white transition-all cursor-pointer"
            title="Tutup Tutorial"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="px-5 sm:px-6 py-3 bg-white border-b border-[#ECEEF2] grid grid-cols-4 gap-2 shrink-0">
          {[
            { num: 1, label: '1. Wali Asuh', icon: UserCheck },
            { num: 2, label: '2. Nama Sekolah', icon: Building2 },
            { num: 3, label: '3. Setting Laporan', icon: Sliders },
            { num: 4, label: '4. Panduan & JSON', icon: Sparkles },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = step === item.num;
            const isDone = step > item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
                className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#EEF2FA] border-[#3B58A6] text-[#284083]'
                    : isDone
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800'
                    : 'bg-gray-50 border-gray-200 text-gray-500 hover:text-gray-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[11px] font-bold truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Step Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {/* STEP 1: IDENTITAS WALI ASUH */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#EEF2FA] border border-[#CBD5EE] text-xs text-[#284083] leading-relaxed">
                <strong>Tutorial Langkah 1 — Mengisi Identitas Wali Asuh:</strong>
                <p className="mt-1 text-[#374151]">
                  Karena akun pembayaran Anda baru selesai diaktifkan (fresh), kolom identitas masih bersih. Silakan isi <strong>Nama Lengkap & Gelar</strong>, <strong>NIP</strong>, serta <strong>Kota Sekolah</strong> agar otomatis tercantum di lembar pengesahan, tanda tangan tabel kegiatan, dan QR Code validasi.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2025] mb-1">
                    Nama Lengkap Wali Asuh / Pekerja Sosial (Beserta Gelar) *
                  </label>
                  <datalist id="tutorial-wali-nama-datalist">
                    {getSavedWaliProfiles().map((p) => (
                      <option key={p.id} value={p.nama}>
                        {p.nip ? `NIP. ${p.nip}` : ''}
                      </option>
                    ))}
                  </datalist>
                  <input
                    type="text"
                    list="tutorial-wali-nama-datalist"
                    value={inputs.nama}
                    onChange={(e) => {
                      const nextNama = e.target.value;
                      const matched = findSavedProfileByName(nextNama);
                      setInputs((prev) => ({
                        ...prev,
                        nama: nextNama,
                        ...(matched && isValidNip(matched.nip) ? { nip: matched.nip } : {}),
                        ...(matched?.tempat && !prev.tempat ? { tempat: matched.tempat } : {}),
                      }));
                    }}
                    placeholder="Contoh: Budi Santoso, S.Tr.Sos"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2025] mb-1">
                      NIP / Nomor Induk Pegawai *
                    </label>
                    <input
                      type="text"
                      value={inputs.nip}
                      onChange={(e) => setInputs((prev) => ({ ...prev, nip: e.target.value }))}
                      placeholder="Contoh: 199405122026221002"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs font-mono text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2025] mb-1">
                      Kota / Tempat Penandatanganan Laporan *
                    </label>
                    <input
                      type="text"
                      value={inputs.tempat}
                      onChange={(e) => setInputs((prev) => ({ ...prev, tempat: e.target.value }))}
                      placeholder="Contoh: Bandung / Surabaya / Palembang"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: IDENTITAS SEKOLAH & KOP SURAT */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#EEF2FA] border border-[#CBD5EE] text-xs text-[#284083] leading-relaxed">
                <strong>Tutorial Langkah 2 — Menyesuaikan Nama Sekolah & Kop Surat:</strong>
                <p className="mt-1 text-[#374151]">
                  Masukkan <strong>Nama Sekolah / Unit Kerja</strong> dan <strong>Alamat Lengkap Sekolah</strong>. Kop surat akan otomatis mengikuti Tata Naskah Dinas Permensos RI No. 8 Tahun 2022 dengan 1 baris Eselon I (<em>PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI</em>).
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#1E2025] mb-1">
                    Nama Sekolah / Unit Kerja (Tampil Tebal di Kop Surat & Isi Laporan) *
                  </label>
                  <input
                    type="text"
                    value={inputs.kopUnitKerja}
                    onChange={(e) => handleSchoolNameChange(e.target.value.toUpperCase())}
                    placeholder="Contoh: SEKOLAH RAKYAT TERINTEGRASI 12 BANDUNG"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs font-bold uppercase text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E2025] mb-1">
                    Alamat Lengkap Sekolah, Kode Pos & Email (Baris Bawah Kop Surat) *
                  </label>
                  <textarea
                    rows={2}
                    value={inputs.kopAlamat}
                    onChange={(e) => setInputs((prev) => ({ ...prev, kopAlamat: e.target.value }))}
                    placeholder="Contoh: Jl. Raya Pendidikan No. 45, Kec. Coblong, Kota Bandung, Kode Pos 40132, email: srt12bandung@kemensos.go.id"
                    className="w-full px-3.5 py-2 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2025] mb-1">
                      Pejabat Pemberi Tugas / Kepala Sekolah
                    </label>
                    <input
                      type="text"
                      value={inputs.pemberiTugas}
                      onChange={(e) =>
                        setInputs((prev) => ({ ...prev, pemberiTugas: e.target.value }))
                      }
                      placeholder="Contoh: Kepala Sekolah Rakyat Terintegrasi"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2025] mb-1">
                      Format Nomor Surat Dinas Sekolah
                    </label>
                    <input
                      type="text"
                      value={inputs.nomorSurat}
                      onChange={(e) =>
                        setInputs((prev) => ({ ...prev, nomorSurat: e.target.value }))
                      }
                      placeholder="Contoh: B-001/SRT/08/2026"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5EE] rounded-xl text-xs font-mono text-[#1E2025] focus:outline-none focus:border-[#3B58A6]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SETTINGAN LAPORAN & FITUR SEKOLAH */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#EEF2FA] border border-[#CBD5EE] text-xs text-[#284083] leading-relaxed">
                <strong>Tutorial Langkah 3 — Menyesuaikan Settingan Laporan Sekolah:</strong>
                <p className="mt-1 text-[#374151]">
                  Pilih fitur pelaporan yang diterapkan di sekolah Anda. Anda juga dapat mengubah pengaturan ini kapan pun melalui menu <strong>Pengaturan</strong> atau panel kiri.
                </p>
              </div>

              {/* Switch Tabel Laporan Kegiatan Tambahan */}
              <div className="p-3.5 rounded-2xl border border-[#DCE3F5] bg-[#F8FAFF] flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#3B58A6] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <TableProperties className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1E2025]">
                      Aktifkan Tabel "LAPORAN KEGIATAN" & Foto Unlimited
                    </div>
                    <p className="text-[11px] text-[#5C6475] mt-0.5">
                      Menambahkan tabel (No, Nama Kegiatan, Foto Unlimited, Keterangan Kegiatan) beserta tanda tangan Wali Asuh di akhir tabel.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={Boolean(inputs.aktifFiturLaporanKegiatanTambahan)}
                  onClick={() => {
                    const nextVal = !inputs.aktifFiturLaporanKegiatanTambahan;
                    setInputs((prev) => ({
                      ...prev,
                      aktifFiturLaporanKegiatanTambahan: nextVal,
                      laporanKegiatanTambahanRows:
                        nextVal &&
                        (!prev.laporanKegiatanTambahanRows ||
                          prev.laporanKegiatanTambahanRows.length === 0)
                          ? buildDefaultLaporanKegiatanRows(prev)
                          : prev.laporanKegiatanTambahanRows,
                    }));
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    inputs.aktifFiturLaporanKegiatanTambahan ? 'bg-[#3B58A6]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition ${
                      inputs.aktifFiturLaporanKegiatanTambahan ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Pengaturan Skala Foto Laporan & Dokumentasi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl border border-gray-200 bg-white space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1E2025] flex items-center gap-1.5">
                      <Image className="w-3.5 h-3.5 text-[#3B58A6]" /> Skala Foto di Laporan
                    </span>
                    <span className="text-xs font-bold text-[#3B58A6] tabular-nums">
                      {inputs.skalaFotoLaporan || 100}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    step={5}
                    value={inputs.skalaFotoLaporan || 100}
                    onChange={(e) =>
                      setInputs((prev) => ({
                        ...prev,
                        skalaFotoLaporan: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#3B58A6] cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-2xl border border-gray-200 bg-white space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1E2025] flex items-center gap-1.5">
                      <Image className="w-3.5 h-3.5 text-emerald-600" /> Skala Foto Dokumentasi
                    </span>
                    <span className="text-xs font-bold text-emerald-700 tabular-nums">
                      {inputs.skalaFotoDokumentasi || 100}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    step={5}
                    value={inputs.skalaFotoDokumentasi || 100}
                    onChange={(e) =>
                      setInputs((prev) => ({
                        ...prev,
                        skalaFotoDokumentasi: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Ukuran Kertas & Fitur Tambahan Sekolah */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl border border-gray-200 bg-white">
                  <label className="block text-xs font-bold text-[#1E2025] mb-1.5">
                    Ukuran Kertas Naskah Dinas
                  </label>
                  <select
                    value={inputs.paperSize}
                    onChange={(e) =>
                      setInputs((prev) => ({
                        ...prev,
                        paperSize: e.target.value as 'A4' | 'F4' | 'Letter',
                      }))
                    }
                    className="w-full text-xs p-2 border border-gray-200 rounded-xl bg-gray-50 font-semibold text-[#1E2025]"
                  >
                    <option value="A4">Kertas A4 (Standar Permensos No. 8/2022)</option>
                    <option value="F4">Kertas F4 / Folio Dinas</option>
                  </select>
                </div>

                <div className="p-3 rounded-2xl border border-gray-200 bg-white space-y-1.5">
                  <span className="block text-xs font-bold text-[#1E2025]">
                    Opsi Lampiran Khusus Sekolah
                  </span>
                  <label className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(inputs.sertakanDetailSuratTugas)}
                      onChange={(e) =>
                        setInputs((prev) => ({
                          ...prev,
                          sertakanDetailSuratTugas: e.target.checked,
                        }))
                      }
                      className="rounded border-gray-300 text-[#3B58A6]"
                    />
                    <span>Sertakan Dasar Nomor Surat Tugas</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#374151] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(inputs.aktifFiturKunjungan)}
                      onChange={(e) =>
                        setInputs((prev) => ({
                          ...prev,
                          aktifFiturKunjungan: e.target.checked,
                        }))
                      }
                      className="rounded border-gray-300 text-[#3B58A6]"
                    />
                    <span>Sertakan Kunjungan Ortu / Kesehatan</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: PANDUAN PENGGUNAAN & PENYIMPANAN AKUN JSON */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
                <strong>Tutorial Langkah 4 — Cara Menyusun Laporan & Cadangan Akun JSON:</strong>
                <p className="mt-1">
                  Pengaturan sekolah Anda siap diterapkan! Seluruh data di akun ini disimpan dalam struktur <strong>JSON khusus akun {accountData.accountId}</strong> yang terpisah dari akun pembayaran lainnya.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl border border-[#DCE3F5] bg-[#F8FAFF] space-y-1.5">
                  <div className="font-bold text-[#3B58A6] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>1. Pilih RHK 1–6</span>
                  </div>
                  <p className="text-[11px] text-[#5C6475] leading-relaxed">
                    Saat memilih RHK di panel kiri, laporan otomatis tersusun dengan judul resmi RHK dan subjudul permasalahan yang dipilih.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl border border-[#DCE3F5] bg-[#F8FAFF] space-y-1.5">
                  <div className="font-bold text-[#3B58A6] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>2. Bahasa Alami &amp; Beragam</span>
                  </div>
                  <p className="text-[11px] text-[#5C6475] leading-relaxed">
                    Setiap kali laporan disusun, susunan kalimatnya dirangkai berbeda agar terasa wajar seperti tulisan sendiri.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl border border-[#DCE3F5] bg-[#F8FAFF] space-y-1.5">
                  <div className="font-bold text-[#3B58A6] flex items-center gap-1.5">
                    <FileJson className="w-4 h-4" />
                    <span>3. Akun JSON Mandiri</span>
                  </div>
                  <p className="text-[11px] text-[#5C6475] leading-relaxed">
                    Data sekolah, nama Wali Asuh, dan arsip laporan tersimpan otomatis di JSON akun Anda serta dapat diunduh sebagai file <code>.json</code>.
                  </p>
                </div>
              </div>

              {/* Ringkasan Konfigurasi Akun JSON Saat Ini */}
              <div className="p-4 rounded-2xl border border-gray-200 bg-gray-50 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#1E2025] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                    Ringkasan Akun JSON ({accountData.accountId})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      downloadAccountJsonFile({
                        ...accountData,
                        inputs,
                      });
                      onShowToast(
                        `File JSON Akun ${accountData.accountId} berhasil diunduh!`,
                        'success'
                      );
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#EEF2FA] border border-[#CBD5EE] text-[#284083] font-bold text-[11px] flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileJson className="w-3.5 h-3.5" />
                    <span>Unduh Akun (.JSON)</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#5C6475] pt-1">
                  <div>
                    Wali Asuh:{' '}
                    <strong className="text-[#1E2025]">
                      {inputs.nama || '(Belum diisi)'}
                    </strong>
                  </div>
                  <div>
                    NIP:{' '}
                    <strong className="text-[#1E2025] font-mono">
                      {inputs.nip || '(Belum diisi)'}
                    </strong>
                  </div>
                  <div className="sm:col-span-2">
                    Sekolah / Unit Kerja:{' '}
                    <strong className="text-[#1E2025]">
                      {inputs.kopUnitKerja || '(Belum diisi)'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-4 sm:p-5 border-t border-[#E2E8F5] bg-[#F8FAFF] flex items-center justify-between gap-3 shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)}
              className="px-4 py-2.5 rounded-xl border border-[#CBD5EE] bg-white hover:bg-gray-50 text-xs font-bold text-[#374151] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-500 cursor-pointer"
            >
              Lewati Sementara
            </button>
          )}

          <div className="flex items-center gap-2">
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4)}
                className="px-5 py-2.5 rounded-xl bg-[#3B58A6] hover:bg-[#2F478A] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Lanjut Langkah {step + 1}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simpan Pengaturan Sekolah & Mulai Laporan</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
