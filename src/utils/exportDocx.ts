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
  ImageRun,
  Footer,
  PageNumber,
  PageBreak,
  VerticalAlign,
  TableLayoutType,
  TabStopType,
  TabStopPosition,
  LeaderType
} from 'docx';
import { saveAs } from 'file-saver';
import { ReportInputs, ReportOutputs } from '../types';
import { DASAR_HUKUM_LIST, DASAR_PELAKSANAAN_LIST } from '../data/presets';
import { DEFAULT_KEMENSOS_LOGO } from './kemensosLogo';
import {
  getSelectedProblemSubtitle,
  buildDefaultLaporanKegiatanRows
} from './laporanKegiatanTambahan';
import { syncRppWithInputs, buildMateriFromRpp } from '../data/rppHarianPresets';
import { getOfficialRhkTitle } from '../data/thousandCasesMatrix';
import { buildDefaultIceBreaking } from '../data/iceBreakingData';

/**
 * Helper to convert Image Data URL or HTTP URL to Uint8Array for docx ImageRun
 */
async function getImageBuffer(url?: string): Promise<Uint8Array | null> {
  const targetUrl = url;
  if (!targetUrl || typeof targetUrl !== 'string' || !targetUrl.trim()) return null;
  try {
    if (targetUrl.startsWith('data:image/svg+xml')) {
      return await new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = 300;
          canvas.height = 300;
          const ctx = canvas.getContext('2d');
          if (!ctx) return resolve(null);
          ctx.drawImage(img, 0, 0, 300, 300);
          const pngDataUrl = canvas.toDataURL('image/png');
          const base64 = pngDataUrl.split(',')[1];
          const binary = window.atob(base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
          }
          resolve(bytes);
        };
        img.onerror = () => resolve(null);
        img.src = targetUrl;
      });
    } else if (targetUrl.startsWith('data:')) {
      const parts = targetUrl.split(',');
      if (parts.length < 2) return null;
      const base64Data = parts[1];
      const binaryString = window.atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      return bytes;
    } else {
      const response = await fetch(targetUrl);
      if (!response.ok) return null;
      const arrayBuffer = await response.arrayBuffer();
      return new Uint8Array(arrayBuffer);
    }
  } catch (err) {
    console.error('Gagal memproses gambar untuk docx:', err);
    return null;
  }
}

function getImageType(dataUrl?: string): 'png' | 'jpg' | 'gif' | 'bmp' {
  if (dataUrl && (dataUrl.includes('image/jpeg') || dataUrl.includes('image/jpg'))) {
    return 'jpg';
  }
  return 'png';
}

async function getScaledImageDimensions(
  url: string | undefined,
  maxBox: number
): Promise<{ width: number; height: number }> {
  if (!url) return { width: maxBox, height: maxBox };
  try {
    return await new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const nw = img.naturalWidth || maxBox;
        const nh = img.naturalHeight || maxBox;
        const ratio = Math.min(maxBox / nw, maxBox / nh);
        resolve({
          width: Math.max(24, Math.round(nw * ratio)),
          height: Math.max(24, Math.round(nh * ratio)),
        });
      };
      img.onerror = () => resolve({ width: maxBox, height: maxBox });
      img.src = url;
    });
  } catch {
    return { width: maxBox, height: maxBox };
  }
}

function parseHtmlToTextRuns(htmlString: string, baseOptions: { size?: number; font?: string } = {}): TextRun[] {
  if (!htmlString) return [];
  const size = baseOptions.size || 24;

  if (!/<[a-z][\s\S]*>/i.test(htmlString)) {
    return [new TextRun({ text: htmlString, size, font: baseOptions.font })];
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<body>${htmlString}</body>`, 'text/html');
    const runs: TextRun[] = [];

    function traverse(node: Node, currentFormat: { bold?: boolean; italics?: boolean; underline?: boolean }) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || '';
        if (text) {
          runs.push(
            new TextRun({
              text,
              bold: currentFormat.bold,
              italics: currentFormat.italics,
              underline: currentFormat.underline ? {} : undefined,
              size,
              font: baseOptions.font,
            })
          );
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        const tag = el.tagName.toLowerCase();
        const newFormat = { ...currentFormat };

        if (tag === 'b' || tag === 'strong') newFormat.bold = true;
        if (tag === 'i' || tag === 'em') newFormat.italics = true;
        if (tag === 'u') newFormat.underline = true;

        if (tag === 'br') {
          runs.push(new TextRun({ text: '\n', size }));
        } else {
          el.childNodes.forEach((child) => traverse(child, newFormat));
        }
      }
    }

    doc.body.childNodes.forEach((child) => traverse(child, {}));
    return runs.length > 0 ? runs : [new TextRun({ text: htmlString, size })];
  } catch {
    return [new TextRun({ text: htmlString.replace(/<[^>]+>/g, ''), size })];
  }
}

export async function generateDocxBlob(inputs: ReportInputs, outputs: ReportOutputs) {
  // 1. Fetch / Convert images
  // 1. Fetch / Convert images
  const logoBuffer = await getImageBuffer(inputs.logoSrc);
  const logo2Buffer = (inputs.showLogo2 !== false && inputs.logo2Src) ? await getImageBuffer(inputs.logo2Src) : null;
  const qrBuffer = await getImageBuffer(inputs.qrCodeSrc);
  const ttdBuffer = await getImageBuffer(inputs.ttdSrc);
  const foto1Buffer = await getImageBuffer(inputs.foto1Src);
  const foto2Buffer = await getImageBuffer(inputs.foto2Src);

  // 2. Kop Surat Table
  const noBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const thinBorder = { style: BorderStyle.SINGLE, size: 8, color: '000000' };

  const hasLogo1 = !!logoBuffer;
  const hasLogo2 = !!logo2Buffer;
  const textWidth = (hasLogo1 && hasLogo2) ? 68 : (hasLogo1 || hasLogo2) ? 84 : 100;

  const kopTextCell = new TableCell({
    width: { size: textWidth, type: WidthType.PERCENTAGE },
    verticalAlign: VerticalAlign.CENTER,
    borders: { top: noBorder, bottom: thinBorder, left: noBorder, right: noBorder },
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: inputs.kopInstansiUtama || 'KEMENTERIAN SOSIAL REPUBLIK INDONESIA', bold: true, size: 22 }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text:
              inputs.kopEselon1 &&
              inputs.kopEselon1.trim().toUpperCase() !== 'SEKRETARIAT JENDERAL' &&
              !inputs.kopEselon1.toUpperCase().includes('PUSAT PENDIDIKAN')
                ? inputs.kopEselon1
                : 'PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI',
            bold: true,
            size: 22
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({ text: inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG', bold: true, size: 24 }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: inputs.kopAlamat || 'Jl. Komp. Sosial, Km. 5, Kel. Sukabangun, Kec. Sukarami, Kota Palembang, Prov. Sumatera Selatan, Kode Pos 30151, email: srt31palembang@gmail.com',
            size: 15,
          }),
        ],
      }),
    ],
  });

  const kopTableCells: TableCell[] = [];
  if (hasLogo1) {
    kopTableCells.push(
      new TableCell({
        width: { size: 16, type: WidthType.PERCENTAGE },
        verticalAlign: VerticalAlign.CENTER,
        borders: { top: noBorder, bottom: thinBorder, left: noBorder, right: noBorder },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new ImageRun({
                data: logoBuffer!,
                transformation: { width: 70, height: 70 },
                type: getImageType(inputs.logoSrc),
              }),
            ],
          }),
        ],
      })
    );
  }
  kopTableCells.push(kopTextCell);
  if (hasLogo2) {
    kopTableCells.push(
      new TableCell({
        width: { size: 16, type: WidthType.PERCENTAGE },
        verticalAlign: VerticalAlign.CENTER,
        borders: { top: noBorder, bottom: thinBorder, left: noBorder, right: noBorder },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new ImageRun({
                data: logo2Buffer!,
                transformation: { width: 70, height: 70 },
                type: getImageType(inputs.logo2Src),
              }),
            ],
          }),
        ],
      })
    );
  }

  const kopTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: noBorder,
      left: noBorder,
      right: noBorder,
      bottom: thinBorder,
      insideHorizontal: noBorder,
      insideVertical: noBorder,
    },
    rows: [
      new TableRow({
        children: kopTableCells,
      }),
    ],
  });

  // 3. Body Content (Standar vs Mode Laporan Khusus)
  const bodyElements: (Paragraph | Table)[] = [];

  const isSpecialMode = Boolean(inputs.modeLaporanKhusus);
  const problemSubtitle = (outputs.subJudulPermasalahan || getSelectedProblemSubtitle(inputs)).trim();

  // List Dasar Pelaksanaan (shared)
  const dasarPelaksanaanItems: string[] = [];
  if (Boolean(inputs.sertakanDetailSuratTugas)) {
    dasarPelaksanaanItems.push(
      `Surat Tugas ${inputs.pemberiTugas || 'Direktur / Pimpinan'} Nomor: ${inputs.nomorSuratTugas || 'ST-088/SRT.31/PLM/08/2026'} tanggal ${inputs.tanggalSuratTugas || inputs.tanggal || '10 Agustus 2026'} perihal ${outputs.judul || inputs.judul}.`
    );
  }
  if (Boolean(inputs.aktifFiturPelatihan)) {
    dasarPelaksanaanItems.push(
      `Kurikulum dan Modul Pelatihan Wali Asuh Sekolah Rakyat Tahun 2026, ${inputs.penyelenggaraPelatihan || 'Pusat Pendidikan, Pelatihan, dan Pengembangan Profesi (Pusdiklatbangprof) Kementerian Sosial RI'}.`
    );
  }
  dasarPelaksanaanItems.push(...DASAR_PELAKSANAAN_LIST);

  const showCoverPenelitian = Boolean(inputs.tampilkanCoverPenelitian);
  const showJurnalIlmiah = Boolean(inputs.aktifFiturJurnalIlmiah);
  const rhkLabelText =
    inputs.rhk === 'custom'
      ? `RHK KHUSUS (${inputs.customTitle || 'RENCANA HASIL KERJA TAMBAHAN'})`
      : `RHK ${inputs.rhk} — ${
          inputs.rhk === '1'
            ? 'RENCANA KERJA PENGASUHAN'
            : inputs.rhk === '2'
              ? 'ASSESMEN HOLISTIK & PEMETAAN MASALAH'
              : inputs.rhk === '3'
                ? 'INTERVENSI PENDAMPINGAN KASUS'
                : inputs.rhk === '4'
                  ? 'MONITORING PERKEMBANGAN PESERTA DIDIK'
                  : inputs.rhk === '5'
                    ? 'TERMINASI & RUJUKAN LAYANAN'
                    : 'EVALUASI & PENCATATAN PELAPORAN'
        }`;

  // =========================================================================
  // HALAMAN 1: COVER PENELITIAN & LAPORAN KAJIAN (BERDIRI SENDIRI)
  // =========================================================================
  if (showCoverPenelitian || isSpecialMode) {
    bodyElements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 40 },
        children: [
          new TextRun({
            text: (
              inputs.namaJurnalIlmiah ||
              'Jurnal Praktik Pekerjaan Sosial & Pengasuhan Sekolah Rakyat (JPPS-SR)'
            ).toUpperCase(),
            bold: true,
            size: 18
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 180 },
        children: [
          new TextRun({
            text: 'DOKUMEN KAJIAN ILMIAH & LAPORAN PELAKSANAAN TUGAS KEDINASAN',
            italics: true,
            size: 18
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 100, after: 60 },
        children: [
          new TextRun({
            text:
              inputs.gayaCoverPenelitian === 'akademis_modern'
                ? 'LAPORAN KAJIAN ILMIAH & PRAKTIK PEKERJAAN SOSIAL'
                : inputs.gayaCoverPenelitian === 'kedinasan_klasik'
                  ? 'LAPORAN PELAKSANAAN TUGAS PEKERJA SOSIAL / WALI ASUH'
                  : 'LAPORAN KAJIAN INTERVENSI & PELAKSANAAN TUGAS PEKERJAAN SOSIAL',
            bold: true,
            size: 28
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: rhkLabelText,
            bold: true,
            size: 22
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 40 },
        children: [
          new TextRun({
            text: (outputs.judul || inputs.judul).toUpperCase(),
            bold: true,
            size: 28
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: `Permasalahan: ${problemSubtitle}`,
            bold: true,
            italics: true,
            size: 21
          })
        ]
      })
    );

    if (inputs.subJudulCoverPenelitian) {
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: inputs.subJudulCoverPenelitian,
              italics: true,
              size: 22
            })
          ]
        })
      );
    }

    if (inputs.nomorSurat) {
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 140 },
          children: [
            new TextRun({
              text: `NOMOR DOKUMEN: ${inputs.nomorSurat}`,
              bold: true,
              size: 20
            })
          ]
        })
      );
    }

    bodyElements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80, after: 180 },
        children: [
          new TextRun({
            text:
              inputs.keteranganCoverPenelitian ||
              'Disusun sebagai Dokumen Pertanggungjawaban Kinerja Aparatur Sipil Negara (SKP) dan Catatan Pendampingan Peserta Didik',
            italics: true,
            size: 20
          })
        ]
      })
    );

    // Logo Tengah Cover Penelitian (Presisi Tengah & Proporsional)
    if (hasLogo1 && logoBuffer && inputs.showLogo2 && hasLogo2 && logo2Buffer) {
      const dim1 = await getScaledImageDimensions(inputs.logoSrc, 118);
      const dim2 = await getScaledImageDimensions(inputs.logo2Src, 118);
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 260, after: 260 },
          children: [
            new ImageRun({
              data: logoBuffer,
              transformation: dim1,
              type: getImageType(inputs.logoSrc)
            }),
            new TextRun({ text: '        ' }),
            new ImageRun({
              data: logo2Buffer,
              transformation: dim2,
              type: getImageType(inputs.logo2Src)
            })
          ]
        })
      );
    } else if ((hasLogo1 && logoBuffer) || (inputs.showLogo2 && hasLogo2 && logo2Buffer)) {
      const activeSrc = hasLogo1 && logoBuffer ? inputs.logoSrc : inputs.logo2Src;
      const activeBuf = hasLogo1 && logoBuffer ? logoBuffer : logo2Buffer!;
      const dim = await getScaledImageDimensions(activeSrc, 144);
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 280, after: 280 },
          children: [
            new ImageRun({
              data: activeBuf,
              transformation: dim,
              type: getImageType(activeSrc)
            })
          ]
        })
      );
    }

    // Kotak Identitas Penyusun / Peneliti
    bodyElements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 160, after: 40 },
        children: [
          new TextRun({
            text: 'DISUSUN OLEH PENELITI / PELAKSANA INTERVENSI:',
            bold: true,
            size: 20
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: outputs.nama || inputs.nama,
            bold: true,
            underline: {},
            size: 24
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: `NIP. ${outputs.nip || inputs.nip}`,
            bold: true,
            size: 22
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 220 },
        children: [
          new TextRun({
            text: outputs.jabatan || 'Pekerja Sosial Ahli Pertama / Wali Asuh',
            italics: true,
            size: 20
          })
        ]
      }),
      // Footer Instansi Cover Penelitian
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200, after: 40 },
        children: [
          new TextRun({
            text: (inputs.kopInstansiUtama || 'KEMENTERIAN SOSIAL REPUBLIK INDONESIA').toUpperCase(),
            bold: true,
            size: 24
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: (
              inputs.kopEselon1 &&
              inputs.kopEselon1.trim().toUpperCase() !== 'SEKRETARIAT JENDERAL' &&
              !inputs.kopEselon1.toUpperCase().includes('PUSAT PENDIDIKAN')
                ? inputs.kopEselon1
                : 'PUSAT PENDIDIKAN, PELATIHAN, DAN PENGEMBANGAN PROFESI'
            ).toUpperCase(),
            bold: true,
            size: 22
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: (inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG').toUpperCase(),
            bold: true,
            size: 24
          })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [
          new TextRun({
            text: `${(outputs.tempat || inputs.tempat || 'PALEMBANG').toUpperCase()} — ${outputs.tanggal || inputs.tanggal || 'TAHUN 2026'}`,
            bold: true,
            size: 22
          })
        ]
      }),
      // Page Break ke Halaman 2 (Daftar Isi)
      new Paragraph({
        children: [new PageBreak()]
      })
    );

    // =========================================================================
    // HALAMAN 2: DAFTAR ISI OTOMATIS & ABSTRAK KAJIAN ILMIAH (TANPA DUPLIKASI KOP SURAT)
    // =========================================================================
    bodyElements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 60 },
        children: [
          new TextRun({ text: 'DAFTAR ISI', bold: true, underline: {}, size: 28 })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: 'Sistematika Laporan Pelaksanaan Tugas & Kajian Ilmiah Pekerjaan Sosial',
            italics: true,
            size: 20
          })
        ]
      })
    );

    const tocEntries = isSpecialMode
      ? [
          ['HALAMAN SAMPUL PENELITIAN (COVER)', '1'],
          ['DAFTAR ISI & ABSTRAK KAJIAN ILMIAH', '2'],
          ...(showJurnalIlmiah
            ? [['ABSTRAK EKSEKUTIF & KATA KUNCI (ABSTRACT & KEYWORDS)', '2']]
            : []),
          ['BAB I — A. LATAR BELAKANG PERMASALAHAN', '3'],
          ['BAB II — B. DASAR PELAKSANAAN & LANDASAN HUKUM', '3'],
          ['BAB III — C. TUJUAN KEGIATAN & TARGET CAPAIAN', '3'],
          ...(showJurnalIlmiah
            ? [
                ['   1. Tinjauan Pustaka & Landasan Teori Jurnal Ilmiah (Literature Review)', '3'],
                ['   2. Metodologi Kajian & Desain Intervensi Pekerjaan Sosial', '4']
              ]
            : []),
          ['BAB IV — D. PELAKSANAAN KEGIATAN & PROSEDUR INTERVENSI', '4'],
          ['BAB V — E. HASIL KEGIATAN & PEMBAHASAN ILMIAH', '4'],
          ['BAB VI — F. KENDALA LAPANGAN DAN TINDAK LANJUT', '5'],
          ['BAB VII — G. SIMPULAN DAN REKOMENDASI KEBIJAKAN', '5'],
          ...(showJurnalIlmiah
            ? [['DAFTAR PUSTAKA / REFERENSI JURNAL ILMIAH (APA STYLE)', '5']]
            : []),
          ['TABEL MATRIKS PELAKSANAAN KEGIATAN, HASIL, KENDALA, DAN SARAN', '6'],
          ...(inputs.aktifFiturRppHarian
            ? [['RPP HARIAN TERARAH PENGASUHAN & PENDIDIKAN ANAK', '7']]
            : []),
          ['LAMPIRAN DOKUMENTASI VISUAL KEGIATAN', inputs.aktifFiturRppHarian ? '8' : '7']
        ]
      : [
          ['HALAMAN SAMPUL PENELITIAN (COVER)', '1'],
          ['DAFTAR ISI & ABSTRAK KAJIAN ILMIAH', '2'],
          ['A. PENDAHULUAN (Umum, Maksud & Tujuan, Ruang Lingkup, Dasar)', '3'],
          ...(showJurnalIlmiah
            ? [['   5. Tinjauan Pustaka & Kajian Literatur Jurnal Ilmiah', '3']]
            : []),
          ['B. KEGIATAN YANG DILAKSANAKAN', '4'],
          ['C. HASIL YANG DICAPAI & PEMBAHASAN ILMIAH', '4'],
          ['D. SIMPULAN DAN SARAN', '5'],
          ...(showJurnalIlmiah
            ? [['E. DAFTAR PUSTAKA / REFERENSI JURNAL ILMIAH (APA STYLE)', '5']]
            : []),
          ['F. PENUTUP & PENGESAHAN', '5'],
          ...(inputs.aktifFiturRppHarian
            ? [['RPP HARIAN TERARAH PENGASUHAN & PENDIDIKAN ANAK', '6']]
            : []),
          ['LAMPIRAN DOKUMENTASI VISUAL KEGIATAN', inputs.aktifFiturRppHarian ? '7' : '6']
        ];

    tocEntries.forEach(([title, page]) => {
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { after: 60 },
          tabStops: [
            {
              type: TabStopType.RIGHT,
              position: TabStopPosition.MAX,
              leader: LeaderType.DOT
            }
          ],
          children: [
            new TextRun({
              text: title,
              bold: !title.startsWith('   '),
              size: 22
            }),
            new TextRun({
              text: `\tHal. ${page}`,
              bold: true,
              size: 22
            })
          ]
        })
      );
    });

    // ABSTRAK KAJIAN ILMIAH & KATA KUNCI DI HALAMAN 2
    if (showJurnalIlmiah) {
      bodyElements.push(
        new Paragraph({
          spacing: { before: 200, after: 60 },
          children: [
            new TextRun({
              text: 'ABSTRAK KAJIAN ILMIAH (EXECUTIVE ABSTRACT)',
              bold: true,
              underline: {},
              size: 24
            })
          ]
        }),
        new Paragraph({
          spacing: { after: 80 },
          alignment: AlignmentType.JUSTIFIED,
          children: [
            ...parseHtmlToTextRuns(
              outputs.khususAbstrak ||
                `Laporan kajian ilmiah dan pelaksanaan tugas ini mendokumentasikan praktik pekerjaan sosial pada ${inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'} dengan fokus pada ${outputs.judul || inputs.judul}.`
            )
          ]
        }),
        new Paragraph({
          spacing: { after: 60 },
          alignment: AlignmentType.JUSTIFIED,
          children: [
            new TextRun({ text: 'Kata Kunci (Keywords): ', bold: true, size: 22 }),
            new TextRun({
              text:
                outputs.khususKataKunci ||
                'Pekerjaan Sosial, Pengasuhan Asrama, Sekolah Rakyat, Intervensi Sosial, Permensos No. 8 Tahun 2022',
              italics: true,
              size: 22
            })
          ]
        }),
        new Paragraph({
          spacing: { after: 120 },
          alignment: AlignmentType.JUSTIFIED,
          children: [
            new TextRun({ text: 'Metodologi Kajian: ', bold: true, size: 22 }),
            new TextRun({
              text:
                inputs.metodologiPenelitian ||
                'Studi Kasus Pendampingan Peserta Didik di Asrama Sekolah Rakyat',
              size: 22
            })
          ]
        })
      );
    }

    // Page Break ke Halaman 3 (Isi Laporan Utama)
    bodyElements.push(
      new Paragraph({
        children: [new PageBreak()]
      })
    );
  }

  if (isSpecialMode) {
    bodyElements.push(
      kopTable,
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 80 },
        children: [new TextRun({ text: 'LAPORAN KHUSUS PELAKSANAAN KEGIATAN', bold: true, size: 28 })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({ text: (outputs.judul || inputs.judul).toUpperCase(), bold: true, size: 26 })
        ]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: inputs.nomorSurat ? 80 : 180 },
        children: [
          new TextRun({ text: `Permasalahan: ${problemSubtitle}`, bold: true, italics: true, size: 21 })
        ]
      })
    );

    if (inputs.nomorSurat) {
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 180 },
          children: [new TextRun({ text: `NOMOR: ${inputs.nomorSurat}`, size: 22 })]
        })
      );
    }

    // A. Latar Belakang
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 100 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'A. Latar Belakang\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.khususLatarBelakang || outputs.umum)
        ]
      })
    );

    // B. Dasar Pelaksanaan Kegiatan
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 80 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'B. Dasar Pelaksanaan Kegiatan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.khususDasarPelaksanaan || outputs.dasar)
        ]
      }),
      new Paragraph({
        spacing: { before: 60, after: 40 },
        indent: { left: 360 },
        children: [new TextRun({ text: '1. Landasan Hukum:', bold: true, size: 24 })]
      })
    );

    DASAR_HUKUM_LIST.forEach((item, idx) => {
      bodyElements.push(
        new Paragraph({
          spacing: { after: 40 },
          indent: { left: 720 },
          alignment: AlignmentType.JUSTIFIED,
          children: [new TextRun({ text: `${idx + 1}. ${item}`, size: 24 })]
        })
      );
    });

    bodyElements.push(
      new Paragraph({
        spacing: { before: 80, after: 40 },
        indent: { left: 360 },
        children: [new TextRun({ text: '2. Dasar Operasional Pelaksanaan:', bold: true, size: 24 })]
      })
    );

    dasarPelaksanaanItems.forEach((item, idx) => {
      bodyElements.push(
        new Paragraph({
          spacing: { after: 40 },
          indent: { left: 720 },
          alignment: AlignmentType.JUSTIFIED,
          children: [new TextRun({ text: `${idx + 1}. ${item}`, size: 24 })]
        })
      );
    });

    // C. Tujuan Kegiatan (+ Tinjauan Pustaka & Metodologi Kajian Ilmiah jika aktif)
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 100 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'C. Tujuan Kegiatan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.khususTujuan || outputs.tujuan)
        ]
      })
    );

    if (showJurnalIlmiah) {
      bodyElements.push(
        new Paragraph({
          spacing: { before: 80, after: 80 },
          indent: { left: 360 },
          alignment: AlignmentType.JUSTIFIED,
          children: [
            new TextRun({
              text: '1. Tinjauan Pustaka & Landasan Teori Jurnal Ilmiah (Literature Review)\n',
              bold: true,
              size: 24
            }),
            ...parseHtmlToTextRuns(
              outputs.khususKajianTeori ||
                'Intervensi mengacu pada pendekatan Ecological Systems Theory (Bronfenbrenner) serta Strengths-Based Perspective dalam pekerjaan sosial (Saleebey, 2013).'
            )
          ]
        }),
        new Paragraph({
          spacing: { before: 60, after: 100 },
          indent: { left: 360 },
          alignment: AlignmentType.JUSTIFIED,
          children: [
            new TextRun({
              text: '2. Metodologi Kajian & Desain Intervensi Pekerjaan Sosial\n',
              bold: true,
              size: 24
            }),
            ...parseHtmlToTextRuns(
              outputs.khususMetodologiIlmiah ||
                `Kajian ini menggunakan pendekatan ${inputs.metodologiPenelitian || 'Studi Kasus Pendampingan Peserta Didik di Asrama Sekolah Rakyat'}.`
            )
          ]
        })
      );
    }

    // D. Pelaksanaan Kegiatan
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 100 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'D. Pelaksanaan Kegiatan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.khususPelaksanaan || outputs.kegiatan)
        ]
      })
    );

    // E. Hasil Kegiatan (+ Pembahasan Ilmiah jika aktif)
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 100 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({
            text: showJurnalIlmiah ? 'E. Hasil Kegiatan dan Pembahasan Ilmiah\n' : 'E. Hasil Kegiatan\n',
            bold: true,
            size: 24
          }),
          ...parseHtmlToTextRuns(outputs.khususHasil || outputs.hasil)
        ]
      })
    );

    if (showJurnalIlmiah && outputs.khususPembahasanIlmiah) {
      bodyElements.push(
        new Paragraph({
          spacing: { before: 60, after: 100 },
          indent: { left: 360 },
          alignment: AlignmentType.JUSTIFIED,
          children: [
            new TextRun({
              text: 'Pembahasan Hasil Pembinaan:\n',
              bold: true,
              size: 24
            }),
            ...parseHtmlToTextRuns(outputs.khususPembahasanIlmiah)
          ]
        })
      );
    }

    // F. Kendala dan Tindak Lanjut
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 60 },
        children: [new TextRun({ text: 'F. Kendala dan Tindak Lanjut', bold: true, size: 24 })]
      }),
      new Paragraph({
        spacing: { after: 60 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '1. Kendala Lapangan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(
            outputs.khususKendala ||
              `Terdapat dinamika adaptasi dan hambatan konsentrasi awal peserta didik terkait ${inputs.permasalahan}.`
          )
        ]
      }),
      new Paragraph({
        spacing: { after: 100 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '2. Tindak Lanjut Penyelesaian\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(
            outputs.khususTindakLanjut ||
              `Melaksanakan tindak lanjut pendampingan terstruktur: ${inputs.solusi}.`
          )
        ]
      })
    );

    // G. Simpulan dan Saran
    bodyElements.push(
      new Paragraph({
        spacing: { before: 140, after: 60 },
        children: [new TextRun({ text: 'G. Simpulan dan Saran', bold: true, size: 24 })]
      }),
      new Paragraph({
        spacing: { after: 60 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '1. Simpulan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.khususSimpulan || outputs.simpulan)
        ]
      }),
      new Paragraph({
        spacing: { after: 140 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '2. Saran\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.khususSaran || outputs.saran)
        ]
      })
    );

    // DAFTAR PUSTAKA / REFERENSI JURNAL ILMIAH (APA STYLE)
    if (showJurnalIlmiah && outputs.khususReferensi && outputs.khususReferensi.length > 0) {
      bodyElements.push(
        new Paragraph({
          spacing: { before: 140, after: 80 },
          children: [
            new TextRun({
              text: 'H. Daftar Pustaka / Referensi Jurnal Ilmiah (APA 7th Edition)',
              bold: true,
              size: 24
            })
          ]
        })
      );

      outputs.khususReferensi.forEach((ref, idx) => {
        bodyElements.push(
          new Paragraph({
            spacing: { after: 60 },
            indent: { left: 720, hanging: 360 },
            alignment: AlignmentType.JUSTIFIED,
            children: [new TextRun({ text: `[${idx + 1}] ${ref}`, size: 22 })]
          })
        );
      });
    }

    // TABEL PELAKSANAAN KEGIATAN (Tanggal Kegiatan | Nama Kegiatan | Hasil Kegiatan | Kendala | Saran)
    bodyElements.push(
      new Paragraph({
        spacing: { before: 160, after: 100 },
        children: [
          new TextRun({
            text: 'TABEL MATRIKS PELAKSANAAN KEGIATAN, HASIL, KENDALA, DAN SARAN',
            bold: true,
            size: 24
          })
        ]
      })
    );

    const cellBorder = {
      top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      right: { style: BorderStyle.SINGLE, size: 6, color: '000000' }
    };

    const tableRowsData =
      outputs.tabelKegiatan && outputs.tabelKegiatan.length > 0
        ? outputs.tabelKegiatan
        : [
            {
              id: '1',
              tanggal: outputs.tanggal || inputs.tanggal || '30 Juli 2026',
              namaKegiatan: outputs.judul || inputs.judul,
              hasilKegiatan: outputs.khususHasil || outputs.hasil,
              kendala: outputs.khususKendala || inputs.permasalahan,
              saran: outputs.khususSaran || outputs.saran
            }
          ];

    const activityTableRows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          { label: 'No', width: 6 },
          { label: 'Tanggal Kegiatan', width: 15 },
          { label: 'Nama Kegiatan', width: 21 },
          { label: 'Hasil Kegiatan', width: 22 },
          { label: 'Kendala', width: 18 },
          { label: 'Saran', width: 18 }
        ].map(
          (col) =>
            new TableCell({
              width: { size: col.width, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: cellBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: col.label, bold: true, size: 20 })]
                })
              ]
            })
        )
      }),
      ...tableRowsData.map(
        (row, idx) =>
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 6, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new TextRun({ text: `${idx + 1}.`, bold: true, size: 20 })]
                  })
                ]
              }),
              new TableCell({
                width: { size: 15, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.LEFT,
                    children: [new TextRun({ text: row.tanggal || '-', size: 20 })]
                  })
                ]
              }),
              new TableCell({
                width: { size: 21, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.LEFT,
                    children: [new TextRun({ text: row.namaKegiatan || '-', bold: true, size: 20 })]
                  })
                ]
              }),
              new TableCell({
                width: { size: 22, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.LEFT,
                    children: [new TextRun({ text: row.hasilKegiatan || '-', size: 20 })]
                  })
                ]
              }),
              new TableCell({
                width: { size: 18, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.LEFT,
                    children: [new TextRun({ text: row.kendala || '-', size: 20 })]
                  })
                ]
              }),
              new TableCell({
                width: { size: 18, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({
                    alignment: AlignmentType.LEFT,
                    children: [new TextRun({ text: row.saran || '-', size: 20 })]
                  })
                ]
              })
            ]
          })
      )
    ];

    bodyElements.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
        rows: activityTableRows
      }),
      new Paragraph({
        spacing: { before: 160, after: 180 },
        alignment: AlignmentType.JUSTIFIED,
        children: [...parseHtmlToTextRuns(outputs.penutup)]
      })
    );
  } else {
    // FORMAT STANDAR
    bodyElements.push(kopTable);

    // Judul
    bodyElements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 80 },
        children: [new TextRun({ text: 'LAPORAN TENTANG', bold: true, size: 28 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({ text: (outputs.judul || inputs.judul).toUpperCase(), bold: true, size: 26 }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: inputs.nomorSurat ? 80 : 180 },
        children: [
          new TextRun({ text: `Permasalahan: ${problemSubtitle}`, bold: true, italics: true, size: 21 }),
        ],
      })
    );

    if (inputs.nomorSurat) {
      bodyElements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 180 },
          children: [
            new TextRun({ text: `NOMOR: ${inputs.nomorSurat}`, size: 22 }),
          ],
        })
      );
    }

    bodyElements.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 280 },
        children: [
          new TextRun({
            text: (inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG').toUpperCase(),
            bold: true,
            size: 24,
          }),
        ],
      }),
      // I. Pendahuluan (Permensos RI Nomor 8 Tahun 2022)
      new Paragraph({
        spacing: { before: 120, after: 120 },
        children: [new TextRun({ text: 'I. Pendahuluan', bold: true, size: 24 })],
      }),
      // 1. Umum
      new Paragraph({
        spacing: { after: 120 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '1. Umum\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.umum),
        ],
      }),
      // 2. Maksud dan Tujuan
      new Paragraph({
        spacing: { after: 60 },
        indent: { left: 360 },
        children: [new TextRun({ text: '2. Maksud dan Tujuan', bold: true, size: 24 })],
      }),
      new Paragraph({
        spacing: { after: 60 },
        indent: { left: 720 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'a. Maksud\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.maksud),
        ],
      }),
      new Paragraph({
        spacing: { after: 120 },
        indent: { left: 720 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'b. Tujuan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.tujuan),
        ],
      }),
      // 3. Ruang Lingkup
      new Paragraph({
        spacing: { after: 120 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '3. Ruang Lingkup\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.ruang),
        ],
      }),
      // 4. Dasar
      new Paragraph({
        spacing: { after: 80 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '4. Dasar\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.dasar),
        ],
      }),
      new Paragraph({
        spacing: { before: 80, after: 40 },
        indent: { left: 360 },
        children: [new TextRun({ text: 'DASAR HUKUM:', bold: true, size: 24 })],
      })
    );

    // List Dasar Hukum
    DASAR_HUKUM_LIST.forEach((item, idx) => {
      bodyElements.push(
        new Paragraph({
          spacing: { after: 40 },
          indent: { left: 720 },
          alignment: AlignmentType.JUSTIFIED,
          children: [new TextRun({ text: `${idx + 1}. ${item}`, size: 24 })],
        })
      );
    });

    bodyElements.push(
      new Paragraph({
        spacing: { before: 100, after: 40 },
        indent: { left: 360 },
        children: [
          new TextRun({ text: 'Dasar Pelaksanaan:\n', bold: true, size: 24 }),
          new TextRun({ text: 'Pelaksanaan kegiatan mengacu pada:', size: 24 }),
        ],
      })
    );

    dasarPelaksanaanItems.forEach((item, idx) => {
      bodyElements.push(
        new Paragraph({
          spacing: { after: 40 },
          indent: { left: 720 },
          alignment: AlignmentType.JUSTIFIED,
          children: [new TextRun({ text: `${idx + 1}. ${item}`, size: 24 })],
        })
      );
    });

    // II. Kegiatan yang Dilaksanakan
    bodyElements.push(
      new Paragraph({
        spacing: { before: 160, after: 120 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'II. Kegiatan yang Dilaksanakan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.kegiatan),
        ],
      }),
      // III. Hasil yang Dicapai
      new Paragraph({
        spacing: { before: 160, after: 100 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'III. Hasil yang Dicapai\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.hasil),
        ],
      })
    );

    if (inputs.tampilkanTabelCapaian !== false) {
      const skpBorder = {
        top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
        bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
        left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
        right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      };
      bodyElements.push(
        new Paragraph({
          spacing: { before: 80, after: 60 },
          keepNext: true,
          indent: { left: 360 },
          children: [
            new TextRun({
              text: 'Ringkasan Sasaran & Capaian Terukur (SKP):',
              bold: true,
              size: 21,
            }),
          ],
        }),
        new Table({
          width: { size: 95, type: WidthType.PERCENTAGE },
          alignment: AlignmentType.RIGHT,
          layout: TableLayoutType.FIXED,
          margins: { top: 70, bottom: 70, left: 90, right: 90, marginUnitType: WidthType.DXA },
          rows: [
            new TableRow({
              tableHeader: true,
              cantSplit: true,
              children: [
                { label: 'Sasaran / Kelompok', width: 26 },
                { label: 'Peserta', width: 14 },
                { label: 'Waktu Pelaksanaan', width: 20 },
                { label: 'Kondisi Awal', width: 20 },
                { label: 'Capaian Akhir', width: 20 },
              ].map(
                (col) =>
                  new TableCell({
                    width: { size: col.width, type: WidthType.PERCENTAGE },
                    shading: { fill: 'F1F5F9' },
                    verticalAlign: VerticalAlign.CENTER,
                    borders: skpBorder,
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [new TextRun({ text: col.label, bold: true, size: 19 })],
                      }),
                    ],
                  })
              ),
            }),
            new TableRow({
              cantSplit: true,
              children: [
                { val: inputs.sasaranKelompok || 'Peserta Didik Asrama Binaan', w: 26, bold: false, align: AlignmentType.LEFT },
                { val: inputs.jumlahPeserta || '18 Anak', w: 14, bold: true, align: AlignmentType.CENTER },
                { val: inputs.waktuPelaksanaan || '08.00 – 10.30 WIB', w: 20, bold: false, align: AlignmentType.LEFT },
                { val: inputs.capaianSebelum || 'Sebagian anak belum konsisten', w: 20, bold: false, align: AlignmentType.LEFT },
                { val: inputs.capaianSesudah || 'Terlaksana 100% & perilaku membaik', w: 20, bold: true, align: AlignmentType.LEFT },
              ].map(
                (cell) =>
                  new TableCell({
                    width: { size: cell.w, type: WidthType.PERCENTAGE },
                    verticalAlign: VerticalAlign.TOP,
                    borders: skpBorder,
                    children: [
                      new Paragraph({
                        alignment: cell.align,
                        children: [new TextRun({ text: cell.val, bold: cell.bold, size: 19 })],
                      }),
                    ],
                  })
              ),
            }),
          ],
        })
      );
    }

    bodyElements.push(
      // IV. Simpulan dan Saran
      new Paragraph({
        spacing: { before: 160, after: 60 },
        keepNext: true,
        children: [new TextRun({ text: 'IV. Simpulan dan Saran', bold: true, size: 24 })],
      }),
      new Paragraph({
        spacing: { after: 60 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '1. Simpulan\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.simpulan),
        ],
      }),
      new Paragraph({
        spacing: { after: 60 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '2. Saran\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.saran),
        ],
      }),
      new Paragraph({
        spacing: { after: 120 },
        indent: { left: 360 },
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: '3. Rekomendasi Tindak Lanjut\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(
            outputs.rekomendasi ||
            '1. Pendampingan berkala oleh Wali Asuh.\n2. Evaluasi perkembangan perilaku peserta didik secara berkelanjutan.'
          ),
        ],
      }),
      // V. Penutup
      new Paragraph({
        spacing: { before: 160, after: 200 },
        keepNext: true,
        alignment: AlignmentType.JUSTIFIED,
        children: [
          new TextRun({ text: 'V. Penutup\n', bold: true, size: 24 }),
          ...parseHtmlToTextRuns(outputs.penutup),
        ],
      })
    );
  }

  // 4. Signature Section Builder (Reusable for Main Report & Optional Laporan Kegiatan Page)
  const buildSignatureTable = () => {
    const sigChildren: (Paragraph | Table)[] = [
      new Paragraph({
        children: [
          new TextRun({ text: `Dibuat di       : ${outputs.tempat || inputs.tempat}`, size: 24 }),
        ],
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: `Pada Tanggal : ${outputs.tanggal || inputs.tanggal}`, size: 24 }),
        ],
      }),
    ];

    const sigImages: ImageRun[] = [];
    if (qrBuffer) {
      sigImages.push(
        new ImageRun({
          data: qrBuffer,
          transformation: { width: 55, height: 55 },
          type: getImageType(inputs.qrCodeSrc),
        })
      );
    }
    if (ttdBuffer) {
      sigImages.push(
        new ImageRun({
          data: ttdBuffer,
          transformation: { width: 100, height: 45 },
          type: getImageType(inputs.ttdSrc),
        })
      );
    }

    if (sigImages.length > 0) {
      sigChildren.push(
        new Paragraph({
          spacing: { before: 40, after: 80 },
          children: sigImages,
        })
      );
    } else {
      sigChildren.push(
        new Paragraph({
          spacing: { before: 400, after: 400 },
          children: [new TextRun({ text: ' ', size: 24 })],
        })
      );
    }

    sigChildren.push(
      new Paragraph({
        children: [
          new TextRun({
            text: outputs.nama || inputs.nama,
            bold: true,
            underline: {},
            size: 24,
          }),
        ],
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: `NIP. ${outputs.nip || inputs.nip}`,
            size: 24,
          }),
        ],
      })
    );

    const showDualKepsek = Boolean(inputs.sertakanPengesahanKepsekUtama);
    const leftKepsekChildren: (Paragraph | Table)[] = showDualKepsek
      ? [
          new Paragraph({
            children: [new TextRun({ text: 'Mengetahui,', size: 24 })],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: inputs.kepsekJabatan || 'Kepala Sekolah',
                bold: true,
                size: 24,
              }),
            ],
          }),
          new Paragraph({
            spacing: { before: 420, after: 420 },
            children: [new TextRun({ text: ' ', size: 24 })],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: inputs.kepsekNama || '(Nama Kepala Sekolah)',
                bold: true,
                underline: {},
                size: 24,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `NIP. ${inputs.kepsekNip || '........................'}`,
                size: 24,
              }),
            ],
          }),
        ]
      : [];

    return new Table({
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
              width: { size: showDualKepsek ? 52 : 55, type: WidthType.PERCENTAGE },
              borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
              children: leftKepsekChildren,
            }),
            new TableCell({
              width: { size: showDualKepsek ? 48 : 45, type: WidthType.PERCENTAGE },
              borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
              children: sigChildren,
            }),
          ],
        }),
      ],
    });
  };

  const signatureTable = buildSignatureTable();

  // 5. Optional Switch-ON "LAPORAN KEGIATAN" Table (No, Nama Kegiatan, Foto Unlimited, Keterangan Kegiatan + TTD)
  const docElements: (Paragraph | Table)[] = [];

  if (Boolean(inputs.aktifFiturLaporanKegiatanTambahan)) {
    const extraRows =
      Array.isArray(inputs.laporanKegiatanTambahanRows) && inputs.laporanKegiatanTambahanRows.length > 0
        ? inputs.laporanKegiatanTambahanRows
        : buildDefaultLaporanKegiatanRows(inputs);

    const blackBorder = {
      top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
    };

    const extraTableRows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          { label: 'No', width: 7 },
          { label: 'Nama Kegiatan', width: 24 },
          { label: 'Foto', width: 35 },
          { label: 'Keterangan Kegiatan', width: 34 },
        ].map(
          (col) =>
            new TableCell({
              width: { size: col.width, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: blackBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: col.label, bold: true, size: 21 })],
                }),
              ],
            })
        ),
      }),
    ];

    const reportPhotoScaleFactor = Math.max(0.4, Math.min(1.6, (inputs.skalaFotoLaporan || 100) / 100));
    const reportPhotoW = Math.round(175 * reportPhotoScaleFactor);
    const reportPhotoH = Math.round(120 * reportPhotoScaleFactor);

    for (let rIdx = 0; rIdx < extraRows.length; rIdx++) {
      const row = extraRows[rIdx];
      const fotoParagraphs: Paragraph[] = [];
      const rowFotos = Array.isArray(row.fotos) ? row.fotos : [];

      for (let pIdx = 0; pIdx < rowFotos.length; pIdx++) {
        const src = rowFotos[pIdx];
        const buf = await getImageBuffer(src);
        if (buf) {
          fotoParagraphs.push(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 60, after: 60 },
              children: [
                new ImageRun({
                  data: buf,
                  transformation: { width: reportPhotoW, height: reportPhotoH },
                  type: getImageType(src),
                }),
              ],
            })
          );
        }
      }

      if (fotoParagraphs.length === 0) {
        fotoParagraphs.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: '-', size: 20 })],
          })
        );
      }

      extraTableRows.push(
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 7, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.TOP,
              borders: blackBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: `${rIdx + 1}.`, bold: true, size: 21 })],
                }),
              ],
            }),
            new TableCell({
              width: { size: 24, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.TOP,
              borders: blackBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  children: [
                    new TextRun({ text: row.namaKegiatan || '-', bold: true, size: 21 }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 35, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.TOP,
              borders: blackBorder,
              children: fotoParagraphs,
            }),
            new TableCell({
              width: { size: 34, type: WidthType.PERCENTAGE },
              verticalAlign: VerticalAlign.TOP,
              borders: blackBorder,
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  children: parseHtmlToTextRuns(row.keterangan || '-', { size: 21 }),
                }),
              ],
            }),
          ],
        })
      );
    }

    docElements.push(
      new Paragraph({
        children: [new PageBreak()],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 40 },
        children: [new TextRun({ text: 'LAPORAN KEGIATAN', bold: true, size: 28 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({ text: (outputs.judul || inputs.judul).toUpperCase(), bold: true, size: 22 }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 180 },
        children: [
          new TextRun({ text: `Permasalahan: ${problemSubtitle}`, bold: true, italics: true, size: 20 }),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
        rows: extraTableRows,
      }),
      new Paragraph({
        spacing: { before: 200, after: 40 },
        children: [],
      }),
      buildSignatureTable()
    );
  }

  // 5b. Dedicated Standalone Section: RPP HARIAN TERARAH UNTUK PENGASUHAN DAN PENDIDIKAN ANAK
  if (inputs.aktifFiturRppHarian) {
    const activeRhkTitleForRpp = getOfficialRhkTitle(
      inputs.rhk || '1',
      inputs.customTitle || outputs.judul || inputs.judul
    );
    const rppData = syncRppWithInputs(
      inputs.rppHarianData,
      inputs.rhk || '1',
      inputs.customTitle || outputs.judul || inputs.judul,
      getSelectedProblemSubtitle(inputs)
    );
    const cellBorder = {
      top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
    };

    const rppStagesCols =
      rppData.tampilkanSkema !== false && rppData.skemaTahapan.length > 0 ? rppData.skemaTahapan : [];
    const stageWidthPct = rppStagesCols.length > 0 ? Math.floor(100 / rppStagesCols.length) : 100;

    const rppIdentityRows: TableRow[] = [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Rujukan RHK / SKP', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 76, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, columnSpan: 3, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: `RHK ${inputs.rhk === 'custom' ? 'KHUSUS' : inputs.rhk} — ${rppData.judulRhk || activeRhkTitleForRpp}`, bold: true, size: 20 })] })] }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Penyusun / Wali Asuh', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: outputs.nama || inputs.nama, bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 20, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'NIP / NI PPPK', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: outputs.nip || inputs.nip || '-', size: 20 })] })] }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Topik Pembinaan', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 76, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, columnSpan: 3, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(`<strong>${rppData.topikPembinaan}</strong>`, { size: 20 }) })] }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Fokus Adab & Kehidupan', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 76, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, columnSpan: 3, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(rppData.fokusAdabDanKehidupan, { size: 20 }) })] }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Alokasi Waktu', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(rppData.alokasiWaktu, { size: 20 }) })] }),
          new TableCell({ width: { size: 20, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Sasaran Peserta', bold: true, size: 20 })] })] }),
          new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(rppData.sasaranPeserta, { size: 20 }) })] }),
        ],
      }),
    ];

    if (rppData.pendekatanPembinaan || rppData.metodeEvaluasi) {
      rppIdentityRows.push(
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Pendekatan', bold: true, size: 20 })] })] }),
            new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(rppData.pendekatanPembinaan || '-', { size: 20 }) })] }),
            new TableCell({ width: { size: 20, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Metode Evaluasi', bold: true, size: 20 })] })] }),
            new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(rppData.metodeEvaluasi || '-', { size: 20 }) })] }),
          ],
        })
      );
    }

    if (rppData.sumberReferensi) {
      rppIdentityRows.push(
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Rujukan / Referensi', bold: true, size: 20 })] })] }),
            new TableCell({ width: { size: 76, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, columnSpan: 3, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: rppData.sumberReferensi, italics: true, size: 19 })] })] }),
          ],
        })
      );
    }

    if (Array.isArray(rppData.variabelKustom)) {
      rppData.variabelKustom
        .filter((v) => v.label.trim() || v.nilai.trim())
        .forEach((customVar) => {
          rppIdentityRows.push(
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: customVar.label || 'Catatan Tambahan', bold: true, size: 20 })] })] }),
                new TableCell({ width: { size: 76, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, columnSpan: 3, borders: cellBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(customVar.nilai || '-', { size: 20 }) })] }),
              ],
            })
          );
        });
    }

    const showRppBrainstorming = rppData.tampilkanBrainstorming !== false;
    const showRppGame = rppData.tampilkanGame !== false;
    const efColumnWidth = showRppBrainstorming && showRppGame ? 50 : 100;
    const efCells: TableCell[] = [];
    if (showRppBrainstorming) {
      efCells.push(
        new TableCell({
          width: { size: efColumnWidth, type: WidthType.PERCENTAGE },
          verticalAlign: VerticalAlign.TOP,
          borders: cellBorder,
          children: [
            new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'E. BRAINSTORMING ADAB & KEHIDUPAN', bold: true, size: 20 })] }),
            new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: `Tema: ${rppData.brainstormingTopik}`, bold: true, size: 19 })] }),
            new Paragraph({ children: [new TextRun({ text: 'Pertanyaan Pemantik:', bold: true, size: 18 })] }),
            ...rppData.brainstormingPemantik.map(
              (q) => new Paragraph({ children: [new TextRun({ text: `• ${q}`, size: 18 })] })
            ),
            new Paragraph({ spacing: { before: 60 }, children: [new TextRun({ text: 'Nilai Sopan Santun & Adab:', bold: true, size: 18 })] }),
            ...rppData.brainstormingPoinNilai.map(
              (v) => new Paragraph({ children: [new TextRun({ text: `• ${v}`, size: 18 })] })
            ),
          ],
        })
      );
    }
    if (showRppGame) {
      efCells.push(
        new TableCell({
          width: { size: efColumnWidth, type: WidthType.PERCENTAGE },
          verticalAlign: VerticalAlign.TOP,
          borders: cellBorder,
          children: [
            new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'F. GAME EDUKATIF SOPAN SANTUN & MANNER', bold: true, size: 20 })] }),
            new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: rppData.gameNama, bold: true, size: 19 })] }),
            new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `Tujuan: ${rppData.gameTujuan}`, size: 18 })] }),
            new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: `Alat & Media: ${rppData.gameAlat}`, size: 18 })] }),
            new Paragraph({ children: [new TextRun({ text: 'Tahapan Bermain:', bold: true, size: 18 })] }),
            ...rppData.gameAturanLangkah.map(
              (step, sIdx) => new Paragraph({ children: [new TextRun({ text: `${sIdx + 1}. ${step}`, size: 18 })] })
            ),
          ],
        })
      );
    }

    const rppStepRows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: 6, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: cellBorder,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'No', bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 20, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: cellBorder,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Tahap & Waktu', bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 26, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: cellBorder,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Kegiatan Wali Asuh', bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 24, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: cellBorder,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Kegiatan Siswa', bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 24, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: cellBorder,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Indikator Terukur', bold: true, size: 20 })] })],
          }),
        ],
      }),
      ...rppData.langkahKegiatan.map(
        (step, idx) =>
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 6, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(idx + 1), bold: true, size: 19 })] })],
              }),
              new TableCell({
                width: { size: 20, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [
                  new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: step.tahap, bold: true, size: 19 })] }),
                  new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: step.namaLangkah, size: 19 })] }),
                  new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: `(${step.durasi})`, italics: true, size: 18 })] }),
                ],
              }),
              new TableCell({
                width: { size: 26, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(step.kegiatanWaliAsuh, { size: 19 }) })],
              }),
              new TableCell({
                width: { size: 24, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(step.kegiatanSiswa, { size: 19 }) })],
              }),
              new TableCell({
                width: { size: 24, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: cellBorder,
                children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(step.indikatorTerukur, { size: 19 }) })],
              }),
            ],
          })
      ),
    ];

    const pengusulImages: ImageRun[] = [];
    if (qrBuffer) {
      pengusulImages.push(
        new ImageRun({
          data: qrBuffer,
          transformation: { width: 50, height: 50 },
          type: getImageType(inputs.qrCodeSrc),
        })
      );
    }
    if (ttdBuffer) {
      pengusulImages.push(
        new ImageRun({
          data: ttdBuffer,
          transformation: { width: 95, height: 42 },
          type: getImageType(inputs.ttdSrc),
        })
      );
    }

    const rppApprovalTable = new Table({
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
          children: [
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
              children: [
                new Paragraph({ children: [new TextRun({ text: 'Mengetahui,', size: 21 })] }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text:
                        inputs.kepsekJabatan ||
                        `Kepala ${inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}`,
                      bold: true,
                      size: 21,
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { before: 420, after: 420 },
                  children: [new TextRun({ text: ' ', size: 20 })],
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: inputs.kepsekNama || '...............................................',
                      bold: true,
                      underline: {},
                      size: 21,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `NIP. ${inputs.kepsekNip || '..............................'}`,
                      size: 21,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              borders: { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `${outputs.tempat || inputs.tempat}, ${outputs.tanggal || inputs.tanggal}`,
                      size: 21,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [new TextRun({ text: 'Pengusul / Wali Asuh,', bold: true, size: 21 })],
                }),
                pengusulImages.length > 0
                  ? new Paragraph({ spacing: { before: 60, after: 80 }, children: pengusulImages })
                  : new Paragraph({
                      spacing: { before: 420, after: 420 },
                      children: [new TextRun({ text: ' ', size: 20 })],
                    }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: outputs.nama || inputs.nama,
                      bold: true,
                      underline: {},
                      size: 21,
                    }),
                  ],
                }),
                new Paragraph({
                  children: [new TextRun({ text: `NIP. ${outputs.nip || inputs.nip || '-'}`, size: 21 })],
                }),
              ],
            }),
          ],
        }),
      ],
    });

    docElements.push(
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80, after: 40 },
        children: [
          new TextRun({
            text: 'RENCANA PELAKSANAAN PEMBELAJARAN (RPP) HARIAN TERARAH',
            bold: true,
            size: 26,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: `RHK ${inputs.rhk === 'custom' ? 'KHUSUS' : inputs.rhk}: ${(rppData.judulRhk || activeRhkTitleForRpp).toUpperCase()}`,
            bold: true,
            size: 21,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: `PENGASUHAN DAN PENDIDIKAN ANAK (${(inputs.kopUnitKerja || 'SEKOLAH RAKYAT TERINTEGRASI 31 PALEMBANG').toUpperCase()})`,
            bold: true,
            size: 20,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: `Dokumen Panduan Operasional Terpisah dari Lampiran Foto · Konteks: ${getSelectedProblemSubtitle(inputs)}`,
            italics: true,
            size: 19,
          }),
        ],
      }),
      // Tabel Identitas RPP
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 80, bottom: 80, left: 100, right: 100, marginUnitType: WidthType.DXA },
        rows: rppIdentityRows,
      }),
      new Paragraph({ spacing: { before: 120, after: 40 }, children: [] }),
      // Tujuan Pengasuhan -> Tujuan Pembelajaran Terukur
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
        rows: [
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                shading: { fill: 'F8FAFC' },
                borders: cellBorder,
                children: [
                  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'A. TUJUAN PENGASUHAN ANAK', bold: true, size: 20 })] }),
                  new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(rppData.tujuanPengasuhan, { size: 19 }) }),
                ],
              }),
              new TableCell({
                width: { size: 50, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                shading: { fill: 'F8FAFC' },
                borders: cellBorder,
                children: [
                  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'B. TUJUAN PEMBELAJARAN TERUKUR', bold: true, size: 20 })] }),
                  new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(rppData.tujuanPembelajaranTerukur, { size: 19 }) }),
                ],
              }),
            ],
          }),
        ],
      }),
      ...(rppStagesCols.length > 0
        ? [
            new Paragraph({
              spacing: { before: 140, after: 60 },
              children: [new TextRun({ text: 'C. SKEMA & TAHAP-TAHAP PELAKSANAAN RPP HARIAN', bold: true, size: 20 })],
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              layout: TableLayoutType.FIXED,
              margins: { top: 80, bottom: 80, left: 90, right: 90, marginUnitType: WidthType.DXA },
              rows: [
                new TableRow({
                  cantSplit: true,
                  children: rppStagesCols.map(
                    (st, i) =>
                      new TableCell({
                        width: { size: stageWidthPct, type: WidthType.PERCENTAGE },
                        verticalAlign: VerticalAlign.TOP,
                        borders: cellBorder,
                        children: [
                          new Paragraph({
                            spacing: { after: 40 },
                            children: [
                              new TextRun({
                                text: `${st.nomor}${st.durasi ? ` (${st.durasi})` : ''}${i < rppStagesCols.length - 1 ? ' →' : ''}`,
                                bold: true,
                                size: 18,
                              }),
                            ],
                          }),
                          new Paragraph({
                            spacing: { after: 40 },
                            children: [new TextRun({ text: st.judul, bold: true, size: 19 })],
                          }),
                          new Paragraph({
                            children: [new TextRun({ text: st.ringkasan, size: 18 })],
                          }),
                        ],
                      })
                  ),
                }),
              ],
            }),
          ]
        : []),
      new Paragraph({
        spacing: { before: 140, after: 60 },
        children: [new TextRun({ text: 'D. LANGKAH-LANGKAH KEGIATAN TERSTRUKTUR & INDIKATOR TERUKUR', bold: true, size: 20 })],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 90, bottom: 90, left: 100, right: 100, marginUnitType: WidthType.DXA },
        rows: rppStepRows,
      }),
      ...(efCells.length > 0
        ? [
            new Paragraph({ spacing: { before: 140, after: 40 }, children: [] }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              layout: TableLayoutType.FIXED,
              margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
              rows: [
                new TableRow({
                  cantSplit: true,
                  children: efCells,
                }),
              ],
            }),
          ]
        : []),
      new Paragraph({ spacing: { before: 120, after: 40 }, children: [] }),
      // G. Evaluasi & Catatan Persetujuan
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
        rows: [
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 100, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                shading: { fill: 'F8FAFC' },
                borders: cellBorder,
                children: [
                  new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'G. EVALUASI TERUKUR & RENCANA TINDAK LANJUT', bold: true, size: 20 })] }),
                  new Paragraph({ alignment: AlignmentType.LEFT, spacing: { after: 60 }, children: parseHtmlToTextRuns(rppData.evaluasiTerukur, { size: 19 }) }),
                  new Paragraph({ children: [new TextRun({ text: `Catatan Persetujuan: ${rppData.catatanPersetujuan}`, italics: true, size: 18 })] }),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({ spacing: { before: 160, after: 40 }, children: [] }),
      rppApprovalTable
    );

    if (rppData.tampilkanMateri !== false) {
      const materiData = rppData.materiAjar || buildMateriFromRpp(rppData);

      const materiPoinRows: TableRow[] = [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 7, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: cellBorder,
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'No', bold: true, size: 20 })] })],
            }),
            new TableCell({
              width: { size: 93, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: cellBorder,
              children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: 'Uraian Materi & Pedoman Sikap Harian', bold: true, size: 20 })] })],
            }),
          ],
        }),
        ...materiData.poinIntiMateri.map(
          (poin, idx) =>
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({
                  width: { size: 7, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  borders: cellBorder,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(idx + 1), bold: true, size: 19 })] })],
                }),
                new TableCell({
                  width: { size: 93, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  borders: cellBorder,
                  children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(poin, { size: 19 }) })],
                }),
              ],
            })
        ),
      ];

      const materiContohRows: TableRow[] = [
        new TableRow({
          tableHeader: true,
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 7, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: cellBorder,
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'No', bold: true, size: 20 })] })],
            }),
            new TableCell({
              width: { size: 43, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: cellBorder,
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Situasi Nyata di Asrama / Sekolah', bold: true, size: 20 })] })],
            }),
            new TableCell({
              width: { size: 50, type: WidthType.PERCENTAGE },
              shading: { fill: 'F1F5F9' },
              verticalAlign: VerticalAlign.CENTER,
              borders: cellBorder,
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Contoh Ucapan & Sikap yang Diharapkan', bold: true, size: 20 })] })],
            }),
          ],
        }),
        ...materiData.contohNyataDialog.map(
          (contoh, idx) =>
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({
                  width: { size: 7, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  borders: cellBorder,
                  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(idx + 1), bold: true, size: 19 })] })],
                }),
                new TableCell({
                  width: { size: 43, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  borders: cellBorder,
                  children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(contoh.situasi, { size: 19 }) })],
                }),
                new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  borders: cellBorder,
                  children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(contoh.praktikTepat, { size: 19 }) })],
                }),
              ],
            })
        ),
      ];

      docElements.push(
        new Paragraph({ children: [new PageBreak()] }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 80, after: 40 },
          children: [
            new TextRun({
              text: 'MATERI AJAR & BAHAN PEMBINAAN HARIAN',
              bold: true,
              size: 26,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: materiData.judulMateri,
              bold: true,
              size: 21,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 140 },
          children: [
            new TextRun({
              text: `Pendamping RPP Harian · Sasaran: ${rppData.sasaranPeserta} · RHK ${inputs.rhk === 'custom' ? 'Khusus' : inputs.rhk}`,
              italics: true,
              size: 19,
            }),
          ],
        }),
        // Identitas Penyusun Materi (Wali Asuh sesuai Bagian Identitas Aplikasi)
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          layout: TableLayoutType.FIXED,
          margins: { top: 80, bottom: 80, left: 100, right: 100, marginUnitType: WidthType.DXA },
          rows: [
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Disusun Oleh (Wali Asuh)', bold: true, size: 19 })] })] }),
                new TableCell({ width: { size: 30, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: outputs.nama || inputs.nama, bold: true, size: 19 })] })] }),
                new TableCell({ width: { size: 18, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'NIP / NI PPPK', bold: true, size: 19 })] })] }),
                new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: outputs.nip || inputs.nip || '-', size: 19 })] })] }),
              ],
            }),
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Unit Kerja / Sekolah', bold: true, size: 19 })] })] }),
                new TableCell({ width: { size: 30, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang', size: 19 })] })] }),
                new TableCell({ width: { size: 18, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Tempat, Tanggal', bold: true, size: 19 })] })] }),
                new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: cellBorder, children: [new Paragraph({ children: [new TextRun({ text: `${outputs.tempat || inputs.tempat}, ${outputs.tanggal || inputs.tanggal}`, size: 19 })] })] }),
              ],
            }),
          ],
        }),
        new Paragraph({ spacing: { before: 100, after: 40 }, children: [] }),
        // I. Konsep Dasar
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          layout: TableLayoutType.FIXED,
          margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
          rows: [
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  shading: { fill: 'F8FAFC' },
                  borders: cellBorder,
                  children: [
                    new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'I. KONSEP DASAR & PENGANTAR PEMAHAMAN', bold: true, size: 20 })] }),
                    new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(materiData.ringkasanKonsep, { size: 19 }) }),
                  ],
                }),
              ],
            }),
          ],
        }),
        new Paragraph({
          spacing: { before: 140, after: 60 },
          children: [new TextRun({ text: 'II. POKOK-POKOK MATERI & PEDOMAN SIKAP HARIAN', bold: true, size: 20 })],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          layout: TableLayoutType.FIXED,
          margins: { top: 80, bottom: 80, left: 100, right: 100, marginUnitType: WidthType.DXA },
          rows: materiPoinRows,
        }),
        new Paragraph({
          spacing: { before: 140, after: 60 },
          children: [new TextRun({ text: 'III. CONTOH KASUS NYATA & PRAKTIK UCAPAN / TINDAKAN TEPAT', bold: true, size: 20 })],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          layout: TableLayoutType.FIXED,
          margins: { top: 80, bottom: 80, left: 100, right: 100, marginUnitType: WidthType.DXA },
          rows: materiContohRows,
        }),
        new Paragraph({ spacing: { before: 140, after: 40 }, children: [] }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          layout: TableLayoutType.FIXED,
          margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
          rows: [
            new TableRow({
              cantSplit: true,
              children: [
                new TableCell({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  verticalAlign: VerticalAlign.TOP,
                  borders: cellBorder,
                  children: [
                    new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'IV. MEDIA, AKTIVITAS PRAKTIK SISWA & PESAN KUNCI', bold: true, size: 20 })] }),
                    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Media & Alat Bahan: ', bold: true, size: 19 }), ...parseHtmlToTextRuns(materiData.mediaAlatBahan, { size: 19 })] }),
                    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: `Aktivitas (${materiData.aktivitasJudul}): `, bold: true, size: 19 }), ...parseHtmlToTextRuns(materiData.aktivitasTugas, { size: 19 })] }),
                    new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'Target Bukti Capaian: ', bold: true, size: 19 }), ...parseHtmlToTextRuns(materiData.aktivitasTarget, { size: 19 })] }),
                    new Paragraph({ children: [new TextRun({ text: 'Pesan Kunci Wali Asuh: ', bold: true, size: 19 }), new TextRun({ text: materiData.pesanKunciWaliAsuh, italics: true, size: 19 })] }),
                  ],
                }),
              ],
            }),
          ],
        }),
        new Paragraph({ spacing: { before: 160, after: 40 }, children: [] }),
        buildSignatureTable()
      );
    }
  }

  // 5c. Dedicated Standalone Section: PANDUAN ICE BREAKING & PENYEGAR SUASANA KEGIATAN
  if (inputs.aktifFiturIceBreaking) {
    const ibData = inputs.iceBreakingData || buildDefaultIceBreaking(inputs.rhk || '1');
    const ibBorder = {
      top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
      right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
    };

    const ibStepRows: TableRow[] = [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: 7, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: ibBorder,
            children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'No', bold: true, size: 20 })] })],
          }),
          new TableCell({
            width: { size: 93, type: WidthType.PERCENTAGE },
            shading: { fill: 'F1F5F9' },
            verticalAlign: VerticalAlign.CENTER,
            borders: ibBorder,
            children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: 'Tahapan Kegiatan Penyegar Suasana', bold: true, size: 20 })] })],
          }),
        ],
      }),
      ...ibData.langkahPelaksanaan.map(
        (stepText, idx) =>
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 7, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: ibBorder,
                children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: String(idx + 1), bold: true, size: 19 })] })],
              }),
              new TableCell({
                width: { size: 93, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                borders: ibBorder,
                children: [new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(stepText, { size: 19 }) })],
              }),
            ],
          })
      ),
    ];

    docElements.push(
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80, after: 40 },
        children: [
          new TextRun({
            text: 'PANDUAN ICE BREAKING & PENYEGAR SUASANA',
            bold: true,
            size: 26,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: ibData.judul,
            bold: true,
            size: 21,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 140 },
        children: [
          new TextRun({
            text: `Kategori: ${ibData.kategori} · ${inputs.kopUnitKerja || 'Sekolah Rakyat Terintegrasi 31 Palembang'}`,
            italics: true,
            size: 19,
          }),
        ],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 80, bottom: 80, left: 100, right: 100, marginUnitType: WidthType.DXA },
        rows: [
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: ibBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Pemandu / Wali Asuh', bold: true, size: 19 })] })] }),
              new TableCell({ width: { size: 30, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: ibBorder, children: [new Paragraph({ children: [new TextRun({ text: outputs.nama || inputs.nama, bold: true, size: 19 })] })] }),
              new TableCell({ width: { size: 18, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: ibBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Durasi Sesi', bold: true, size: 19 })] })] }),
              new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: ibBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(ibData.durasi, { size: 19 }) })] }),
            ],
          }),
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: ibBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Sasaran Peserta', bold: true, size: 19 })] })] }),
              new TableCell({ width: { size: 30, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: ibBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(ibData.jumlahPeserta, { size: 19 }) })] }),
              new TableCell({ width: { size: 18, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: ibBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Alat & Bahan', bold: true, size: 19 })] })] }),
              new TableCell({ width: { size: 28, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, borders: ibBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(ibData.alatBahan, { size: 19 }) })] }),
            ],
          }),
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({ width: { size: 24, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, shading: { fill: 'F8FAFC' }, borders: ibBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Tujuan & Manfaat', bold: true, size: 19 })] })] }),
              new TableCell({ width: { size: 76, type: WidthType.PERCENTAGE }, verticalAlign: VerticalAlign.TOP, columnSpan: 3, borders: ibBorder, children: [new Paragraph({ children: parseHtmlToTextRuns(ibData.tujuan, { size: 19 }) })] }),
            ],
          }),
        ],
      }),
      new Paragraph({
        spacing: { before: 140, after: 60 },
        children: [new TextRun({ text: 'ALUR & LANGKAH PELAKSANAAN ICE BREAKING', bold: true, size: 20 })],
      }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 80, bottom: 80, left: 100, right: 100, marginUnitType: WidthType.DXA },
        rows: ibStepRows,
      }),
      new Paragraph({ spacing: { before: 120, after: 40 }, children: [] }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        margins: { top: 90, bottom: 90, left: 110, right: 110, marginUnitType: WidthType.DXA },
        rows: [
          new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: 100, type: WidthType.PERCENTAGE },
                verticalAlign: VerticalAlign.TOP,
                shading: { fill: 'F8FAFC' },
                borders: ibBorder,
                children: [
                  new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'VARIASI PENGEMBANGAN & TIPS PEMANDU', bold: true, size: 19 })] }),
                  new Paragraph({ alignment: AlignmentType.LEFT, children: parseHtmlToTextRuns(ibData.variasiSeru, { size: 19 }) }),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({ spacing: { before: 160, after: 40 }, children: [] }),
      buildSignatureTable()
    );
  }

  const extraDocItems = Array.isArray(inputs.fotoDokumentasiTambahan)
    ? inputs.fotoDokumentasiTambahan.filter((item) => Boolean(item.src))
    : [];
  const extraDocBuffers: {
    buf: Uint8Array;
    src: string;
    caption: string;
    meta?: string;
    scale: number;
    dims: { width: number; height: number };
  }[] = [];

  for (let i = 0; i < extraDocItems.length; i++) {
    const item = extraDocItems[i];
    const buf = await getImageBuffer(item.src);
    if (buf) {
      const scaleVal = item.scale || inputs.skalaFotoDokumentasi || 100;
      const factor = Math.max(0.4, Math.min(1.6, scaleVal / 100));
      const dims = await getScaledImageDimensions(item.src, Math.round(340 * factor));
      extraDocBuffers.push({
        buf,
        src: item.src,
        caption: item.caption || `Foto ${i + 3}. Dokumentasi Kegiatan`,
        meta: item.waktuLokasi || '',
        scale: scaleVal,
        dims,
      });
    }
  }

  if (foto1Buffer || foto2Buffer || extraDocBuffers.length > 0) {
    docElements.push(
      new Paragraph({
        children: [new PageBreak()],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 200 },
        keepNext: true,
        children: [
          new TextRun({ text: 'LAMPIRAN DOKUMENTASI KEGIATAN', bold: true, size: 26 }),
        ],
      })
    );

    const photoRows: TableRow[] = [];
    const baseDocScale = inputs.skalaFotoDokumentasi || 100;

    const pushDocPhotoRow = (
      buf: Uint8Array,
      src: string,
      captionText: string,
      scalePct: number,
      metaText?: string,
      precomputedDims?: { width: number; height: number }
    ) => {
      const factor = Math.max(0.4, Math.min(1.6, scalePct / 100));
      const w = precomputedDims?.width || Math.round(340 * factor);
      const h = precomputedDims?.height || Math.round(220 * factor);
      const cellParagraphs: Paragraph[] = [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 120, after: 80 },
          children: [
            new ImageRun({
              data: buf,
              transformation: { width: w, height: h },
              type: getImageType(src),
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: metaText ? 40 : 120 },
          children: [
            new TextRun({
              text: captionText,
              bold: true,
              italics: true,
              size: 21,
            }),
          ],
        }),
      ];
      if (metaText) {
        cellParagraphs.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 120 },
            children: [
              new TextRun({
                text: metaText,
                size: 18,
                color: '555555',
              }),
            ],
          })
        );
      }
      photoRows.push(
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: 100, type: WidthType.PERCENTAGE },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 6, color: '94A3B8' },
                bottom: { style: BorderStyle.SINGLE, size: 6, color: '94A3B8' },
                left: { style: BorderStyle.SINGLE, size: 6, color: '94A3B8' },
                right: { style: BorderStyle.SINGLE, size: 6, color: '94A3B8' },
              },
              children: cellParagraphs,
            }),
          ],
        })
      );
    };

    if (foto1Buffer) {
      const f1Scale = inputs.foto1Scale || baseDocScale;
      const f1Dims = await getScaledImageDimensions(
        inputs.foto1Src,
        Math.round(340 * Math.max(0.4, Math.min(1.6, f1Scale / 100)))
      );
      pushDocPhotoRow(
        foto1Buffer,
        inputs.foto1Src,
        inputs.foto1Caption || 'Foto 1. Pelaksanaan Kegiatan',
        f1Scale,
        inputs.foto1Meta || '',
        f1Dims
      );
    }

    if (foto2Buffer) {
      const f2Scale = inputs.foto2Scale || baseDocScale;
      const f2Dims = await getScaledImageDimensions(
        inputs.foto2Src,
        Math.round(340 * Math.max(0.4, Math.min(1.6, f2Scale / 100)))
      );
      pushDocPhotoRow(
        foto2Buffer,
        inputs.foto2Src,
        inputs.foto2Caption || 'Foto 2. Kondisi Lapangan',
        f2Scale,
        inputs.foto2Meta || '',
        f2Dims
      );
    }

    for (const extraItem of extraDocBuffers) {
      pushDocPhotoRow(
        extraItem.buf,
        extraItem.src,
        extraItem.caption,
        extraItem.scale,
        extraItem.meta,
        extraItem.dims
      );
    }

    docElements.push(
      new Table({
        width: { size: 85, type: WidthType.PERCENTAGE },
        alignment: AlignmentType.CENTER,
        rows: photoRows,
      })
    );
  }

  // 6. Footer (Page numbers)
  // Resolve clean font family name for Word (Permensos No. 8 Tahun 2022 default: Arial)
  const rawFont = (inputs.fontIsi || 'Arial, sans-serif').split(',')[0].replace(/['"]/g, '').trim();
  const docxFontName = rawFont || 'Arial';

  // Convert CSS font size (e.g. "12pt") to Word half-points (12pt = 24)
  const parsedPt = parseFloat((inputs.sizeIsi || '12pt').replace(/[^0-9.]/g, ''));
  const docxFontSizeHalfPt = !isNaN(parsedPt) && parsedPt > 0 ? Math.round(parsedPt * 2) : 24;

  // Convert CSS margin (e.g. "2cm", "2.5cm", "3cm", "25mm") to Word twips (1 cm = 567 twips, 1 mm = 56.7 twips)
  const parseMarginToTwips = (val: string | undefined, fallbackCm: number): number => {
    if (!val) return Math.round(fallbackCm * 567);
    const trimmed = val.trim().toLowerCase();
    const num = parseFloat(trimmed.replace(/[^0-9.]/g, ''));
    if (isNaN(num) || num <= 0) return Math.round(fallbackCm * 567);
    if (trimmed.endsWith('mm')) return Math.round(num * 56.7);
    return Math.round(num * 567);
  };

  // Permensos RI No. 8 Tahun 2022 Default Margins: Top 2cm (1134), Bottom 2.5cm (1418), Left 3cm (1701), Right 2cm (1134)
  const marginTopTwips = parseMarginToTwips(inputs.marginTop, 2.0);
  const marginBottomTwips = parseMarginToTwips(inputs.marginBottom, 2.5);
  const marginLeftTwips = parseMarginToTwips(inputs.marginLeft, 3.0);
  const marginRightTwips = parseMarginToTwips(inputs.marginRight, 2.0);

  // Parse custom page format (e.g. "- {n} -", "Hal {n} dari {total}")
  const formatTemplate = (inputs.formatNomorHalaman || '- {n} -').trim() || '- {n} -';
  const footerRuns: TextRun[] = [];
  const tokenRegex = /(\{n\}|\{total\})/gi;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(formatTemplate)) !== null) {
    if (match.index > lastIdx) {
      footerRuns.push(
        new TextRun({
          text: formatTemplate.slice(lastIdx, match.index),
          size: 20,
          font: docxFontName,
        })
      );
    }
    const token = match[0].toLowerCase();
    footerRuns.push(
      new TextRun({
        children: [token === '{total}' ? PageNumber.TOTAL_PAGES : PageNumber.CURRENT],
        size: 20,
        font: docxFontName,
      })
    );
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < formatTemplate.length) {
    footerRuns.push(
      new TextRun({
        text: formatTemplate.slice(lastIdx),
        size: 20,
        font: docxFontName,
      })
    );
  }
  if (footerRuns.length === 0) {
    footerRuns.push(new TextRun({ children: [PageNumber.CURRENT], size: 20, font: docxFontName }));
  }

  const footer = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: footerRuns,
      }),
    ],
  });

  // Exact Word page size dimensions in twips (1 mm = 56.6929 twips)
  const paperDimensionsMap: Record<'A4' | 'F4' | 'Legal', { width: number; height: number }> = {
    A4: { width: 11906, height: 16838 },    // 210mm x 297mm
    F4: { width: 12189, height: 18709 },    // 215mm x 330mm
    Legal: { width: 12240, height: 20160 }, // 8.5in x 14in
  };
  const selectedPaperDims = paperDimensionsMap[inputs.paperSize || 'A4'] || paperDimensionsMap.A4;

  // 7. Assemble Document (Sesuai Permensos RI Nomor 8 Tahun 2022)
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: docxFontName,
            size: docxFontSizeHalfPt, // Default 24 = 12pt
            color: '000000',
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: selectedPaperDims.width,
              height: selectedPaperDims.height,
            },
            margin: {
              top: marginTopTwips,       // Default 2 cm (1134 twips)
              bottom: marginBottomTwips, // Default 2.5 cm (1418 twips)
              left: marginLeftTwips,     // Default 3 cm (1701 twips)
              right: marginRightTwips,   // Default 2 cm (1134 twips)
            },
          },
        },
        footers: inputs.tampilkanNomorHalaman ? { default: footer } : undefined,
        children: [
          ...bodyElements,
          signatureTable,
          ...docElements,
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const filename = getSkpFileName(inputs, outputs);
  return { blob, filename };
}

/**
 * Generate automatic SKP filename format: SKP_[Bulan_Tahun]_[Tanggal]_[RHK]_[Nama].docx
 */
export function getSkpFileName(inputs: ReportInputs, outputs: ReportOutputs): string {
  // Determine Month and Year from tanggalPicker or outputs.tanggal
  let monthYear = '';
  if (inputs.tanggalPicker) {
    const d = new Date(inputs.tanggalPicker);
    if (!isNaN(d.getTime())) {
      const months = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      monthYear = `${months[d.getMonth()]}_${d.getFullYear()}`;
    }
  }

  if (!monthYear) {
    monthYear = 'Bulan_Ini';
  }

  // Clean Tanggal
  const rawTanggal = outputs.tanggal || inputs.tanggal || inputs.tanggalPicker || 'Tanggal';
  const cleanTanggal = rawTanggal
    .trim()
    .replace(/[^a-zA-Z0-9-]/g, '_')
    .replace(/_+/g, '_');

  // Clean RHK
  const rawRhk = (inputs.rhk || '1').toString().trim();
  const cleanRhk = `RHK_${rawRhk.replace(/[^a-zA-Z0-9-]/g, '_')}`;

  // Clean Nama
  const rawNama = (inputs.nama || '').trim();
  const cleanNama = rawNama ? `_${rawNama.replace(/[^a-zA-Z0-9-]/g, '_')}` : '';

  return `SKP_${monthYear}_Tgl_${cleanTanggal}_${cleanRhk}${cleanNama}.docx`;
}

/**
 * Generate & Save Blob locally
 */
export async function exportReportToDocx(inputs: ReportInputs, outputs: ReportOutputs): Promise<string> {
  const { blob, filename } = await generateDocxBlob(inputs, outputs);
  saveAs(blob, filename);
  return filename;
}

