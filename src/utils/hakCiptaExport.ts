import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  AlignmentType,
  WidthType,
  BorderStyle,
  PageBreak,
  VerticalAlign,
  Footer,
  PageNumber,
} from 'docx';
import { saveAs } from 'file-saver';
import { ReportInputs } from '../types';

export interface HakCiptaMeta {
  judulCiptaan: string;
  subJudul: string;
  penciptaNama: string;
  penciptaNip: string;
  penciptaNik: string;
  penciptaNpwp: string;
  penciptaEmail: string;
  penciptaAlamat: string;
  penciptaKota: string;
  pemegangHakCipta: string;
  unitKerja: string;
  tanggalDiumumkan: string;
  negaraDiumumkan: string;
  uraianSingkat: string;
}

export interface RecommendedAppName {
  id: string;
  akronim: string;
  judulLengkap: string;
  tagline: string;
  alasanKuatDjki: string;
}

export const RECOMMENDED_APP_NAMES: RecommendedAppName[] = [
  {
    id: 'simpel-asuh',
    akronim: 'SIMPEL-ASUH',
    judulLengkap: 'SIMPEL-ASUH (Sistem Manajemen Pelaporan Kinerja dan Pengasuhan Harian Wali Asuh)',
    tagline: 'Sistem digital terintegrasi untuk laporan SKP, RPP pengasuhan, materi karakter, dan arsip asrama.',
    alasanKuatDjki: 'Akronim khas & deskriptif spesifik sektor pengasuhan asrama sehingga kecil risiko kemiripan merek/ciptaan di database DJKI.'
  },
  {
    id: 'si-walisra',
    akronim: 'SI-WALISRA',
    judulLengkap: 'SI-WALISRA (Sistem Informasi Kinerja Wali Asuh Sekolah Rakyat Terintegrasi)',
    tagline: 'Platform manajemen administrasi pengasuhan berbasis Tata Naskah Dinas dan RHK SKP.',
    alasanKuatDjki: 'Menggabungkan identitas profesi Wali Asuh & Sekolah Rakyat menjadi nama unik yang mudah diingat.'
  },
  {
    id: 'karya-asuh',
    akronim: 'KARYA-ASUH SR',
    judulLengkap: 'KARYA-ASUH SR (Aplikasi Penyusunan Laporan Kinerja, RPP Pengasuhan, dan Dokumentasi Asrama)',
    tagline: 'Instrumen kerja digital Wali Asuh mencakup 300+ kasus harian, 100 variasi RPP, dan ekspor naskah dinas.',
    alasanKuatDjki: 'Menonjolkan nilai orisinalitas karya pengasuhan terstruktur sekaligus mencerminkan luaran nyata aplikasi.'
  },
  {
    id: 'astra-asuh',
    akronim: 'ASTRA-ASUH',
    judulLengkap: 'ASTRA-ASUH (Asisten Digital Pelaporan Tata Naskah Dinas dan Modul Pengasuhan Anak)',
    tagline: 'Pendamping penyusunan naskah dinas Permensos, matriks SKP, dan modul adab perilaku anak.',
    alasanKuatDjki: 'Penamaan modern dan profesional, ideal bila kelak dikembangkan lintas unit kerja atau diseminasi nasional.'
  },
  {
    id: 'digi-asuh',
    akronim: 'DIGI-ASUH',
    judulLengkap: 'DIGI-ASUH (Platform Dokumentasi Kinerja Harian dan Pembelajaran Karakter Asrama Terpadu)',
    tagline: 'Sistem berbasis web untuk pencatatan bukti dukung kinerja dan perangkat ajar pengasuhan asrama.',
    alasanKuatDjki: 'Ringkas, mudah diucapkan, serta fokus pada fungsi transformasi digital pengasuhan.'
  }
];

const STORAGE_KEY_META = 'peksos_djki_hakcipta_meta_v1';

export function buildDefaultHakCiptaMetaFromInputs(inputs: ReportInputs): HakCiptaMeta {
  const defaultName = RECOMMENDED_APP_NAMES[0];
  const base: HakCiptaMeta = {
    judulCiptaan: defaultName.judulLengkap,
    subJudul: defaultName.tagline,
    penciptaNama: inputs.nama || 'Wali Asuh Sekolah Rakyat',
    penciptaNip: inputs.nip || '',
    penciptaNik: '',
    penciptaNpwp: '',
    penciptaEmail: 'by.nugra@gmail.com',
    penciptaAlamat: inputs.kopAlamat || 'Palembang, Sumatera Selatan',
    penciptaKota: inputs.tempat || 'Palembang',
    pemegangHakCipta: inputs.nama || 'Wali Asuh Sekolah Rakyat',
    unitKerja: inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang',
    tanggalDiumumkan: inputs.tanggal || '10 Agustus 2026',
    negaraDiumumkan: 'Indonesia',
    uraianSingkat:
      'Program komputer berbasis web untuk pengelolaan laporan kinerja harian (SKP/RHK) Wali Asuh sesuai standar Tata Naskah Dinas Permensos RI Nomor 8 Tahun 2022, dilengkapi basis data 300+ skenario kasus asrama, 100 variasi RPP Harian pengasuhan dan adab anak, modul materi ajar, ice breaking pengasuhan, tanda tangan digital QR Code, pengesahan pimpinan, serta generator ekspor Microsoft Word (.docx) dan PDF.'
  };
  try {
    const saved = localStorage.getItem(STORAGE_KEY_META);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...base,
        ...parsed,
        penciptaNama: parsed.penciptaNama || base.penciptaNama,
        penciptaNip: parsed.penciptaNip || base.penciptaNip,
        unitKerja: parsed.unitKerja || base.unitKerja,
      };
    }
  } catch {}
  return base;
}

function sanitizeFilename(raw: string): string {
  return (raw || 'HakCipta')
    .replace(/[^a-zA-Z0-9_\-\s]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 60);
}

/**
 * Ekspor Surat Pernyataan Hak Cipta (Program Komputer) sesuai standar formulir DJKI Kemenkum RI.
 */
export async function exportSuratPernyataanHakCiptaDocx(meta: HakCiptaMeta): Promise<void> {
  const noBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const identityRows: [string, string][] = [
    ['Nama Lengkap Pencipta', meta.penciptaNama || '....................................................'],
    ['NIP / Identitas Kepegawaian', meta.penciptaNip || '-'],
    ['NIK (Nomor Induk Kependudukan)', meta.penciptaNik || '....................................................'],
    ['NPWP', meta.penciptaNpwp || '....................................................'],
    ['Kewarganegaraan', 'Indonesia'],
    ['Alamat Domisili', meta.penciptaAlamat || '....................................................'],
    ['Alamat Surel (E-mail)', meta.penciptaEmail || 'by.nugra@gmail.com'],
    ['Unit Kerja / Instansi', meta.unitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'],
  ];

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Times New Roman',
            size: 24,
            color: '000000',
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1418, bottom: 1418, left: 1701, right: 1418 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [
              new TextRun({
                text: 'SURAT PERNYATAAN HAK CIPTA',
                bold: true,
                underline: {},
                size: 28,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 280 },
            children: [
              new TextRun({
                text: '(Pendaftaran Pencatatan Ciptaan Program Komputer — DJKI Kementerian Hukum RI)',
                italics: true,
                size: 20,
              }),
            ],
          }),

          new Paragraph({
            spacing: { after: 140 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: 'Yang bertanda tangan di bawah ini, selaku Pencipta dan Pemegang Hak Cipta:',
                size: 24,
              }),
            ],
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: noBorder,
              bottom: noBorder,
              left: noBorder,
              right: noBorder,
              insideHorizontal: noBorder,
              insideVertical: noBorder,
            },
            rows: identityRows.map(
              ([label, value]) =>
                new TableRow({
                  cantSplit: true,
                  children: [
                    new TableCell({
                      width: { size: 35, type: WidthType.PERCENTAGE },
                      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                      children: [new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: label, size: 23 })] })],
                    }),
                    new TableCell({
                      width: { size: 4, type: WidthType.PERCENTAGE },
                      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                      children: [new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: ':', size: 23 })] })],
                    }),
                    new TableCell({
                      width: { size: 61, type: WidthType.PERCENTAGE },
                      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                      children: [
                        new Paragraph({
                          spacing: { after: 60 },
                          children: [new TextRun({ text: value, bold: label === 'Nama Lengkap Pencipta', size: 23 })],
                        }),
                      ],
                    }),
                  ],
                })
            ),
          }),

          new Paragraph({
            spacing: { before: 160, after: 120 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: 'Dengan ini menyatakan bahwa Karya Ciptaan berupa:',
                size: 24,
              }),
            ],
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: noBorder,
              bottom: noBorder,
              left: noBorder,
              right: noBorder,
              insideHorizontal: noBorder,
              insideVertical: noBorder,
            },
            rows: [
              ['Jenis Ciptaan', 'Karya Lainnya — Program Komputer'],
              ['Judul Ciptaan', meta.judulCiptaan],
              ['Pemegang Hak Cipta', meta.pemegangHakCipta || meta.penciptaNama],
              ['Diumumkan Pertama Kali', `${meta.penciptaKota || 'Palembang'}, ${meta.negaraDiumumkan || 'Indonesia'}, tanggal ${meta.tanggalDiumumkan}`],
            ].map(
              ([label, value]) =>
                new TableRow({
                  cantSplit: true,
                  children: [
                    new TableCell({
                      width: { size: 35, type: WidthType.PERCENTAGE },
                      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                      children: [new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: label, size: 23 })] })],
                    }),
                    new TableCell({
                      width: { size: 4, type: WidthType.PERCENTAGE },
                      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                      children: [new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: ':', size: 23 })] })],
                    }),
                    new TableCell({
                      width: { size: 61, type: WidthType.PERCENTAGE },
                      borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                      children: [
                        new Paragraph({
                          spacing: { after: 60 },
                          children: [new TextRun({ text: value, bold: label === 'Judul Ciptaan', size: 23 })],
                        }),
                      ],
                    }),
                  ],
                })
            ),
          }),

          new Paragraph({
            spacing: { before: 180, after: 120 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: 'Adalah benar-benar hasil karya intelektual asli saya sendiri, tidak meniru, menjiplak, atau melanggar Hak Kekayaan Intelektual pihak lain, serta tidak sedang dalam sengketa hukum dengan pihak mana pun di dalam maupun di luar negeri.',
                size: 24,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 140 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: 'Apabila di kemudian hari pernyataan ini terbukti tidak benar atau menimbulkan tuntutan hukum dari pihak ketiga, saya bersedia bertanggung jawab penuh sesuai ketentuan peraturan perundang-undangan yang berlaku di Negara Kesatuan Republik Indonesia (Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta) dan membebaskan Direktorat Jenderal Kekayaan Intelektual Kementerian Hukum RI dari segala tuntutan hukum.',
                size: 24,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 280 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: 'Demikian Surat Pernyataan ini dibuat dengan sebenar-benarnya dalam keadaan sadar tanpa paksaan dari pihak mana pun untuk dipergunakan sebagai kelengkapan permohonan Pencatatan Ciptaan Program Komputer secara elektronik (e-HakCipta).',
                size: 24,
              }),
            ],
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: noBorder,
              bottom: noBorder,
              left: noBorder,
              right: noBorder,
              insideHorizontal: noBorder,
              insideVertical: noBorder,
            },
            rows: [
              new TableRow({
                cantSplit: true,
                children: [
                  new TableCell({
                    width: { size: 52, type: WidthType.PERCENTAGE },
                    borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                    children: [],
                  }),
                  new TableCell({
                    width: { size: 48, type: WidthType.PERCENTAGE },
                    borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: `${meta.penciptaKota || 'Palembang'}, ${meta.tanggalDiumumkan}`,
                            size: 23,
                          }),
                        ],
                      }),
                      new Paragraph({
                        spacing: { after: 180 },
                        children: [new TextRun({ text: 'Yang Membuat Pernyataan,', size: 23 })],
                      }),
                      new Paragraph({
                        spacing: { before: 200, after: 200 },
                        children: [
                          new TextRun({
                            text: '[ Bubuhkan Meterai Rp10.000 & Tanda Tangan ]',
                            italics: true,
                            size: 19,
                            color: '555555',
                          }),
                        ],
                      }),
                      new Paragraph({
                        spacing: { before: 120 },
                        children: [
                          new TextRun({
                            text: meta.penciptaNama || '(Nama Lengkap Pencipta)',
                            bold: true,
                            underline: {},
                            size: 23,
                          }),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: meta.penciptaNip ? `NIP. ${meta.penciptaNip}` : 'Pencipta / Pemegang Hak Cipta',
                            size: 22,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Surat_Pernyataan_Hak_Cipta_${sanitizeFilename(meta.judulCiptaan)}.docx`);
}

function getManualBookData(meta: HakCiptaMeta) {
  const modulesList: [string, string, string][] = [
    [
      '1. Dashboard & Kalender Kinerja',
      'Menampilkan ringkasan arsip laporan, sisa kuota token, pintasan cepat RHK 1–6, serta kalender pemetaan riwayat laporan per tanggal.',
      'Memudahkan pengawasan produktivitas harian dan penelusuran arsip bulanan.'
    ],
    [
      '2. Basis Data Kasus & RHK (RHK 1 s.d. RHK 6)',
      'Menyediakan lebih dari 300 skenario permasalahan harian anak asrama beserta intervensi pekerjaan sosial terstruktur per RHK.',
      'Mempercepat pelaporan kinerja harian sesuai indikator SKP ASN/PPPK Wali Asuh.'
    ],
    [
      '3. Generator Naskah Dinas Permensos 8/2022',
      'Menyusun format baku Bab I–V (Pendahuluan, Kegiatan, Hasil + Tabel Capaian Terukur SKP, Simpulan & Saran, Penutup) lengkap dengan dasar hukum bernomor resmi.',
      'Menjamin keseragaman Tata Naskah Dinas Kementerian Sosial RI & validitas pelaporan.'
    ],
    [
      '4. Modul RPP Harian Pengasuhan (100 Variasi)',
      'Dokumen RPP terarah terpisah dari lampiran laporan utama, berisi skema pengasuhan, brainstorming adab/manner, permainan edukatif, materi ajar terbuka, serta pengesahan Kepala Sekolah.',
      'Menghubungkan laporan kinerja dengan perencanaan pendidikan karakter peserta didik.'
    ],
    [
      '5. Modul Ice Breaking & Penyegar Suasana',
      'Koleksi permainan pembuka fokus, konsentrasi, dan kekompakan kelompok anak asrama lengkap dengan alur pelaksanaan dan durasi.',
      'Membangun suasana pengasuhan yang partisipatif sebelum penyampaian materi inti.'
    ],
    [
      '6. Profil Otomatis Wali Asuh & Pengesahan',
      'Mengisi otomatis nama Wali Asuh, NIP/NI PPPK, Kepala Sekolah, QR Tanda Tangan Elektronik, serta Kop Surat instansi di seluruh dokumen.',
      'Menghilangkan input berulang saat berganti sesi atau mereset draf laporan.'
    ],
    [
      '7. Lampiran Foto Dokumentasi & TTD Digital',
      'Unggah foto kegiatan tak terbatas dengan kompresi otomatis, skala foto fleksibel, keterangan waktu/lokasi, serta QR Code pengesahan.',
      'Menghadirkan bukti dukung visual yang rapi dan mudah diverifikasi pimpinan.'
    ],
    [
      '8. Ekspor Multi-Format & Kit Hak Cipta DJKI',
      'Ekspor Microsoft Word (.docx/.doc) presisi A4/F4/Legal, cetak PDF, simpan/muat arsip penuh (.json), serta Pusat Persiapan Hak Cipta DJKI.',
      'Memastikan bukti dukung SKP dan dokumen pencatatan HKI siap pakai kapan saja.'
    ]
  ];

  const stepGuides: { judul: string; detail: string }[] = [
    {
      judul: 'Langkah 1 — Akses Masuk & Pengaturan Awal Instansi',
      detail: 'Masuk ke aplikasi menggunakan kode token atau sesi akun Anda. Pada penggunaan perdana, lengkapi Nama Satuan Pendidikan (Kop Unit Kerja), alamat instansi, serta unggah logo resmi instansi melalui menu Tutorial Sekolah atau Tab Identitas.'
    },
    {
      judul: 'Langkah 2 — Mengatur Profil Otomatis Wali Asuh, NIP & Kepala Sekolah',
      detail: 'Buka Panel Input sebelah kiri lalu pilih Tab Identitas. Masukkan Nama Lengkap Wali Asuh beserta gelar, NIP/NI PPPK, serta Nama, NIP, dan Jabatan Kepala Sekolah. Sistem otomatis menyimpan profil sehingga ketika Anda memilih nama dari daftar atau mereset draf, NIP dan identitas pengesah terisi seketika.'
    },
    {
      judul: 'Langkah 3 — Memilih RHK, Skenario Kasus & Mengisi Capaian Terukur (SKP)',
      detail: 'Pada Tab Isi Laporan, pilih kategori RHK 1 s.d. RHK 6 dan tentukan salah satu skenario permasalahan harian dari 300+ referensi kasus asrama. Lengkapi kolom Data Sasaran & Capaian Terukur (Kelompok Sasaran, Jumlah Peserta, Waktu Pelaksanaan, Kondisi Awal, dan Capaian Akhir), lalu klik tombol "Buat Laporan".'
    },
    {
      judul: 'Langkah 4 — Mengaktifkan RPP Harian, Materi Pengasuhan & Ice Breaking',
      detail: 'Buka bagian Opsi Format & Fitur Khusus pada Tab Isi Laporan (atau menu Pengaturan) untuk mengaktifkan RPP Harian Pengasuhan (tersedia 100 variasi RPP siap pilih beserta skema, brainstorming adab/manner, permainan, dan Materi Ajar Terbuka) serta Ice Breaking penyegar suasana.'
    },
    {
      judul: 'Langkah 5 — Penyuntingan Langsung & Penambahan Foto Dokumentasi',
      detail: 'Klik langsung teks mana pun pada lembar pratinjau kertas di sebelah kanan untuk menyempurnakan redaksi kata. Buka Tab Foto & Pengesahan untuk mengunggah foto kegiatan, mengisi waktu dan lokasi pengambilan foto, mengatur skala ukuran foto, serta mengaktifkan QR Tanda Tangan Digital dan opsi Mengetahui Kepala Sekolah pada laporan utama.'
    },
    {
      judul: 'Langkah 6 — Ekspor ke Microsoft Word (.docx), Cetak PDF & Simpan Arsip JSON',
      detail: 'Klik tombol "Word" di bilah atas untuk mengunduh berkas Microsoft Word (.docx) yang ukurannya telah disesuaikan ke A4/F4/Legal, atau klik "PDF" untuk mencetak langsung. Simpan laporan ke Riwayat Arsip atau unduh berkas cadangan .json agar seluruh pengaturan dan isi laporan dapat dipulihkan utuh kapan saja.'
    }
  ];

  const faqList: [string, string][] = [
    [
      'NIP atau Nama Kepala Sekolah kosong setelah klik Reset Draf',
      'Pilih kembali profil Anda pada daftar Profil Wali Asuh Tersimpan di Tab Identitas atau ketik ulang nama yang pernah tersimpan; sistem akan langsung mengisi NIP dan data pengesah otomatis.'
    ],
    [
      'Hasil cetak PDF terpotong di tengah paragraf Penutup atau Tanda Tangan',
      'Pastikan ukuran kertas pada dialog cetak browser (A4/F4/Legal) sama dengan pilihan ukuran kertas di sidebar Tab Format & Kop, dan atur skala cetak ke 100%.'
    ],
    [
      'Ingin menggabungkan Manual Book dengan kode sumber untuk daftar DJKI',
      'Buka file Manual Book (.docx) di Microsoft Word, tambahkan tangkapan layar aplikasi dan potongan source code awal-akhir di halaman lampiran, lalu pilih File > Save As > PDF.'
    ],
    [
      'Aplikasi dipakai di asrama tanpa koneksi internet stabil',
      'Aplikasi tetap dapat menyusun laporan, menghasilkan QR Code, menyimpan arsip lokal, dan mengekspor berkas Word/PDF secara luring (offline).'
    ]
  ];

  return { modulesList, stepGuides, faqList };
}

/**
 * Ekspor Buku Panduan Lengkap Aplikasi & Deskripsi Program Komputer (.docx)
 * — Berfungsi ganda sebagai panduan pengguna harian Wali Asuh sekaligus lampiran e-HakCipta DJKI.
 */
export async function exportManualBookHakCiptaDocx(meta: HakCiptaMeta): Promise<void> {
  const cellBorder = {
    top: { style: BorderStyle.SINGLE, size: 6, color: '334155' },
    bottom: { style: BorderStyle.SINGLE, size: 6, color: '334155' },
    left: { style: BorderStyle.SINGLE, size: 6, color: '334155' },
    right: { style: BorderStyle.SINGLE, size: 6, color: '334155' },
  };

  const { modulesList, stepGuides, faqList } = getManualBookData(meta);

  const footer = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: 'Buku Panduan Aplikasi · ', size: 18, color: '64748B', font: 'Arial' }),
          new TextRun({ text: 'Halaman ', size: 18, color: '64748B', font: 'Arial' }),
          new TextRun({ children: [PageNumber.CURRENT], size: 18, color: '64748B', font: 'Arial' }),
          new TextRun({ text: ' dari ', size: 18, color: '64748B', font: 'Arial' }),
          new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, color: '64748B', font: 'Arial' }),
        ],
      }),
    ],
  });

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: 'Arial',
            size: 22,
            color: '000000',
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1418, bottom: 1418, left: 1701, right: 1418 },
          },
        },
        footers: { default: footer },
        children: [
          // HALAMAN SAMPUL (COVER)
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 700, after: 120 },
            children: [
              new TextRun({
                text: 'BUKU PANDUAN PENGGUNAAN APLIKASI & DESKRIPSI PROGRAM KOMPUTER',
                bold: true,
                size: 28,
                color: '1E3A8A',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 320 },
            children: [
              new TextRun({
                text: '(Panduan Operasional Pengguna & Lampiran Permohonan Hak Cipta DJKI Kementerian Hukum RI)',
                italics: true,
                size: 20,
                color: '475569',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 260, after: 140 },
            children: [
              new TextRun({
                text: meta.judulCiptaan.toUpperCase(),
                bold: true,
                size: 32,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 680 },
            children: [
              new TextRun({
                text: meta.subJudul,
                italics: true,
                size: 22,
                color: '334155',
              }),
            ],
          }),
          new Table({
            width: { size: 92, type: WidthType.PERCENTAGE },
            alignment: AlignmentType.CENTER,
            rows: [
              ['Judul Aplikasi / Ciptaan', meta.judulCiptaan],
              ['Jenis Ciptaan (DJKI)', 'Karya Lainnya — Program Komputer'],
              ['Pencipta / Penyusun', `${meta.penciptaNama}${meta.penciptaNip ? ` (NIP. ${meta.penciptaNip})` : ''}`],
              ['Pemegang Hak Cipta', meta.pemegangHakCipta || meta.penciptaNama],
              ['Unit Kerja / Instansi', meta.unitKerja],
              ['Tempat & Tanggal Diumumkan', `${meta.penciptaKota}, ${meta.negaraDiumumkan} — ${meta.tanggalDiumumkan}`],
              ['Surel Dukungan / Kontak', meta.penciptaEmail || 'by.nugra@gmail.com'],
            ].map(
              ([k, v]) =>
                new TableRow({
                  cantSplit: true,
                  children: [
                    new TableCell({
                      width: { size: 36, type: WidthType.PERCENTAGE },
                      shading: { fill: 'F1F5F9' },
                      borders: cellBorder,
                      verticalAlign: VerticalAlign.CENTER,
                      children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: k, bold: true, size: 20 })] })],
                    }),
                    new TableCell({
                      width: { size: 64, type: WidthType.PERCENTAGE },
                      borders: cellBorder,
                      verticalAlign: VerticalAlign.CENTER,
                      children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: v, size: 20 })] })],
                    }),
                  ],
                })
            ),
          }),

          new Paragraph({ children: [new PageBreak()] }),

          // DAFTAR ISI RINGKAS
          new Paragraph({
            spacing: { after: 140 },
            keepNext: true,
            children: [new TextRun({ text: 'DAFTAR ISI PANDUAN', bold: true, size: 26, color: '1E3A8A' })],
          }),
          ...[
            'BAB I. PENDAHULUAN & TUJUAN APLIKASI',
            'BAB II. ARSITEKTUR TEKNIS & KEBUTUHAN SISTEM',
            'BAB III. PETA MODUL & FITUR UTAMA APLIKASI',
            'BAB IV. PETUNJUK OPERASIONAL LANGKAH DEMI LANGKAH',
            'BAB V. TANYA JAWAB & PEMECAHAN MASALAH (FAQ)',
            'BAB VI. KETERANGAN HAK CIPTA & PENUTUP',
          ].map(
            (toc) =>
              new Paragraph({
                spacing: { after: 80 },
                indent: { left: 240 },
                children: [new TextRun({ text: toc, bold: true, size: 21 })],
              })
          ),

          new Paragraph({ spacing: { before: 220, after: 100 }, keepNext: true, children: [new TextRun({ text: 'BAB I. PENDAHULUAN & TUJUAN APLIKASI', bold: true, size: 24 })] }),
          new Paragraph({
            spacing: { after: 120 },
            alignment: AlignmentType.JUSTIFIED,
            children: [new TextRun({ text: meta.uraianSingkat, size: 22 })],
          }),
          new Paragraph({
            spacing: { after: 160 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: `Aplikasi ${meta.judulCiptaan} dikembangkan untuk membantu Wali Asuh di lingkungan sekolah berasrama (Sekolah Rakyat Terintegrasi) menyusun laporan kinerja harian SKP (RHK 1–6), merancang RPP Harian Pengasuhan beserta brainstorming adab dan permainan edukatif, menyiapkan materi ajar karakter, mengelola ice breaking, hingga mengekspor dokumen Word (.docx/.doc) dan PDF sesuai standar Tata Naskah Dinas Kementerian Sosial RI secara cepat, seragam, dan akuntabel.`,
                size: 22,
              }),
            ],
          }),

          // BAB II
          new Paragraph({
            spacing: { before: 140, after: 100 },
            keepNext: true,
            children: [new TextRun({ text: 'BAB II. ARSITEKTUR TEKNIS & KEBUTUHAN SISTEM', bold: true, size: 24 })],
          }),
          ...[
            '1. Antarmuka Web Modern: Dibangun dengan TypeScript, React 19, dan Tailwind CSS sehingga tampil responsif baik pada laptop kerja maupun perangkat seluler.',
            '2. Mesin Pembentuk Dokumen OpenXML: Menggunakan pustaka docx untuk memproduksi berkas Microsoft Word (.docx) berukuran persis A4 (210×297 mm), F4 (215×330 mm), dan Legal, lengkap dengan gaya huruf dan margin kedinasan.',
            '3. Penyimpanan Mandiri & Portabilitas: Mendukung penyimpanan draf otomatis secara lokal (luring/offline), pemulihan arsip JSON penuh, pembuatan QR Code tanda tangan digital tanpa server eksternal, serta sinkronisasi Google Sheets.'
          ].map(
            (tech) =>
              new Paragraph({
                spacing: { after: 80 },
                alignment: AlignmentType.JUSTIFIED,
                children: [new TextRun({ text: tech, size: 22 })],
              })
          ),

          // BAB III
          new Paragraph({
            spacing: { before: 160, after: 100 },
            keepNext: true,
            children: [new TextRun({ text: 'BAB III. PETA MODUL & FITUR UTAMA APLIKASI', bold: true, size: 24 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                tableHeader: true,
                cantSplit: true,
                children: [
                  { t: 'Modul Program', w: 28 },
                  { t: 'Fungsi & Kemampuan Teknis', w: 42 },
                  { t: 'Manfaat Operasional', w: 30 },
                ].map(
                  (h) =>
                    new TableCell({
                      width: { size: h.w, type: WidthType.PERCENTAGE },
                      shading: { fill: 'E2E8F0' },
                      borders: cellBorder,
                      children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 }, children: [new TextRun({ text: h.t, bold: true, size: 20 })] })],
                    })
                ),
              }),
              ...modulesList.map(
                ([mod, fn, manf]) =>
                  new TableRow({
                    cantSplit: true,
                    children: [
                      new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, borders: cellBorder, children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: mod, bold: true, size: 19 })] })] }),
                      new TableCell({ width: { size: 42, type: WidthType.PERCENTAGE }, borders: cellBorder, children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: fn, size: 19 })] })] }),
                      new TableCell({ width: { size: 30, type: WidthType.PERCENTAGE }, borders: cellBorder, children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: manf, size: 19 })] })] }),
                    ],
                  })
              ),
            ],
          }),

          // BAB IV
          new Paragraph({
            spacing: { before: 220, after: 100 },
            keepNext: true,
            children: [new TextRun({ text: 'BAB IV. PETUNJUK OPERASIONAL LANGKAH DEMI LANGKAH', bold: true, size: 24 })],
          }),
          ...stepGuides.flatMap((step) => [
            new Paragraph({
              spacing: { before: 80, after: 40 },
              keepNext: true,
              children: [new TextRun({ text: step.judul, bold: true, size: 22, color: '1E3A8A' })],
            }),
            new Paragraph({
              spacing: { after: 90 },
              alignment: AlignmentType.JUSTIFIED,
              children: [new TextRun({ text: step.detail, size: 22 })],
            }),
          ]),

          // BAB V
          new Paragraph({
            spacing: { before: 180, after: 100 },
            keepNext: true,
            children: [new TextRun({ text: 'BAB V. TANYA JAWAB & PEMECAHAN MASALAH (FAQ)', bold: true, size: 24 })],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                tableHeader: true,
                cantSplit: true,
                children: [
                  { t: 'Kendala / Pertanyaan', w: 38 },
                  { t: 'Solusi Praktis', w: 62 },
                ].map(
                  (h) =>
                    new TableCell({
                      width: { size: h.w, type: WidthType.PERCENTAGE },
                      shading: { fill: 'F1F5F9' },
                      borders: cellBorder,
                      children: [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 }, children: [new TextRun({ text: h.t, bold: true, size: 20 })] })],
                    })
                ),
              }),
              ...faqList.map(
                ([q, a]) =>
                  new TableRow({
                    cantSplit: true,
                    children: [
                      new TableCell({ width: { size: 38, type: WidthType.PERCENTAGE }, borders: cellBorder, children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: q, bold: true, size: 19 })] })] }),
                      new TableCell({ width: { size: 62, type: WidthType.PERCENTAGE }, borders: cellBorder, children: [new Paragraph({ spacing: { before: 60, after: 60 }, children: [new TextRun({ text: a, size: 19 })] })] }),
                    ],
                  })
              ),
            ],
          }),

          // BAB VI
          new Paragraph({
            spacing: { before: 200, after: 80 },
            keepNext: true,
            children: [new TextRun({ text: 'BAB VI. KETERANGAN HAK CIPTA & PENUTUP', bold: true, size: 24 })],
          }),
          new Paragraph({
            spacing: { after: 120 },
            alignment: AlignmentType.JUSTIFIED,
            children: [
              new TextRun({
                text: `Buku panduan penggunaan aplikasi ini disusun secara resmi oleh Pencipta (${meta.penciptaNama}) untuk menjadi pedoman kerja Wali Asuh serta kelengkapan lampiran Deskripsi Program Komputer pada permohonan pencatatan hak cipta Direktorat Jenderal Kekayaan Intelektual (DJKI) Kementerian Hukum Republik Indonesia.`,
                size: 22,
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Buku_Panduan_Aplikasi_${sanitizeFilename(meta.judulCiptaan)}.docx`);
}

/**
 * Ekspor Buku Panduan Aplikasi versi Word Klasik (.doc) yang kompatibel dengan Microsoft Word 97–2003/2024.
 */
export function exportManualBookAplikasiDoc(meta: HakCiptaMeta): void {
  const { modulesList, stepGuides, faqList } = getManualBookData(meta);
  const esc = (s: string) =>
    (s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const htmlDoc = `
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>${esc(meta.judulCiptaan)} - Buku Panduan Aplikasi</title>
<style>
  @page { size: A4; margin: 2.5cm 2.5cm 2.5cm 3cm; }
  body { font-family: Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #000000; }
  h1 { font-size: 15pt; color: #1E3A8A; text-align: center; margin-bottom: 6pt; }
  h2 { font-size: 12.5pt; color: #0F172A; margin-top: 16pt; margin-bottom: 6pt; border-bottom: 1px solid #CBD5E1; padding-bottom: 3pt; }
  h3 { font-size: 11pt; color: #1E3A8A; margin-top: 10pt; margin-bottom: 3pt; }
  p { text-align: justify; margin: 0 0 8pt 0; }
  table { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt 0; }
  th, td { border: 1px solid #334155; padding: 6pt 8pt; vertical-align: top; font-size: 10pt; text-align: left; }
  th { background-color: #E2E8F0; font-weight: bold; text-align: center; }
  .center { text-align: center; }
  .page-break { page-break-before: always; }
</style>
</head>
<body>
  <div style="margin-top:40pt;">
    <h1>BUKU PANDUAN PENGGUNAAN APLIKASI &amp; DESKRIPSI PROGRAM KOMPUTER</h1>
    <p class="center" style="font-style:italic;color:#475569;margin-bottom:24pt;">(Panduan Operasional Pengguna &amp; Lampiran Hak Cipta DJKI Kementerian Hukum RI)</p>
    <h1 style="font-size:17pt;color:#000;margin-bottom:8pt;">${esc(meta.judulCiptaan.toUpperCase())}</h1>
    <p class="center" style="font-style:italic;margin-bottom:32pt;">${esc(meta.subJudul)}</p>
    <table>
      <tr><th style="width:36%;text-align:left;background:#F1F5F9;">Judul Aplikasi / Ciptaan</th><td>${esc(meta.judulCiptaan)}</td></tr>
      <tr><th style="text-align:left;background:#F1F5F9;">Jenis Ciptaan</th><td>Karya Lainnya — Program Komputer</td></tr>
      <tr><th style="text-align:left;background:#F1F5F9;">Pencipta / Penyusun</th><td>${esc(meta.penciptaNama)}${meta.penciptaNip ? ` (NIP. ${esc(meta.penciptaNip)})` : ''}</td></tr>
      <tr><th style="text-align:left;background:#F1F5F9;">Pemegang Hak Cipta</th><td>${esc(meta.pemegangHakCipta || meta.penciptaNama)}</td></tr>
      <tr><th style="text-align:left;background:#F1F5F9;">Unit Kerja / Instansi</th><td>${esc(meta.unitKerja)}</td></tr>
      <tr><th style="text-align:left;background:#F1F5F9;">Tempat &amp; Tanggal</th><td>${esc(meta.penciptaKota)}, ${esc(meta.negaraDiumumkan)} — ${esc(meta.tanggalDiumumkan)}</td></tr>
      <tr><th style="text-align:left;background:#F1F5F9;">Surel Kontak</th><td>${esc(meta.penciptaEmail || 'by.nugra@gmail.com')}</td></tr>
    </table>
  </div>

  <div class="page-break"></div>

  <h2>BAB I. PENDAHULUAN &amp; TUJUAN APLIKASI</h2>
  <p>${esc(meta.uraianSingkat)}</p>
  <p>Aplikasi ${esc(meta.judulCiptaan)} disusun untuk membantu Wali Asuh di lingkungan sekolah berasrama dalam menyusun laporan kinerja harian SKP (RHK 1–6), RPP Harian Pengasuhan, materi ajar karakter, ice breaking, serta ekspor naskah dinas resmi.</p>

  <h2>BAB II. ARSITEKTUR TEKNIS &amp; KEBUTUHAN SISTEM</h2>
  <p>1. Antarmuka Web Modern berbasis TypeScript, React 19, dan Tailwind CSS yang responsif pada komputer maupun ponsel.</p>
  <p>2. Mesin pembentuk berkas Microsoft Word presisi A4, F4 (215×330 mm), dan Legal sesuai standar Permensos RI Nomor 8 Tahun 2022.</p>
  <p>3. Penyimpanan lokal otomatis (dukungan mode luring), arsip JSON portabel, serta QR Code Tanda Tangan Digital.</p>

  <h2>BAB III. PETA MODUL &amp; FITUR UTAMA APLIKASI</h2>
  <table>
    <thead>
      <tr>
        <th style="width:28%;">Modul Program</th>
        <th style="width:42%;">Fungsi &amp; Kemampuan Teknis</th>
        <th style="width:30%;">Manfaat Operasional</th>
      </tr>
    </thead>
    <tbody>
      ${modulesList
        .map(
          ([m, f, b]) =>
            `<tr><td><b>${esc(m)}</b></td><td>${esc(f)}</td><td>${esc(b)}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>BAB IV. PETUNJUK OPERASIONAL LANGKAH DEMI LANGKAH</h2>
  ${stepGuides
    .map((s) => `<h3>${esc(s.judul)}</h3><p>${esc(s.detail)}</p>`)
    .join('')}

  <h2>BAB V. TANYA JAWAB &amp; PEMECAHAN MASALAH (FAQ)</h2>
  <table>
    <thead>
      <tr>
        <th style="width:38%;">Kendala / Pertanyaan</th>
        <th style="width:62%;">Solusi Praktis</th>
      </tr>
    </thead>
    <tbody>
      ${faqList
        .map(([q, a]) => `<tr><td><b>${esc(q)}</b></td><td>${esc(a)}</td></tr>`)
        .join('')}
    </tbody>
  </table>

  <h2>BAB VI. KETERANGAN HAK CIPTA &amp; PENUTUP</h2>
  <p>Buku panduan penggunaan aplikasi ini disusun oleh ${esc(meta.penciptaNama)} untuk pedoman operasional Wali Asuh serta kelengkapan lampiran pendaftaran Program Komputer di DJKI Kementerian Hukum Republik Indonesia.</p>
</body>
</html>`.trim();

  const blob = new Blob(['\ufeff', htmlDoc], { type: 'application/msword;charset=utf-8' });
  saveAs(blob, `Buku_Panduan_Aplikasi_${sanitizeFilename(meta.judulCiptaan)}.doc`);
}

