import { RppHarianData, RppMateriAjar, RppMateriContoh } from '../types';

const RHK_CONCEPT_LEAD: Record<string, string> = {
  '1': 'Disiplin belajar tidak cukup dibangun lewat aturan tertulis saja, melainkan lewat kebiasaan harian yang tenang, meja belajar tertata, dan rasa percaya diri saat bertanya maupun mengerjakan tugas sekolah.',
  '2': 'Kemandirian di asrama berawal dari kemampuan mengurus barang pribadi, kebersihan badan, serta tanggung jawab piket harian tanpa harus selalu diingatkan berulang kali oleh wali asuh.',
  '3': 'Sopan santun dan tata krama bukan sekadar hafalan teori, melainkan cerminan penghormatan terhadap sesama teman sekamar, guru, pengasuh, serta lingkungan tempat kita tinggal bersama.',
  '4': 'Kemampuan mengelola emosi saat lelah, kesal, atau rindu rumah membantu siswa menyelesaikan perselisihan secara dewasa tanpa teriakan, ejekan, maupun tindakan yang melukai teman.',
  '5': 'Keamanan dan kenyamanan lingkungan sekolah berasrama adalah tanggung jawab bersama, mulai dari kepatuhan jadwal kembali ke asrama, etika memakai gawai, hingga menjaga fasilitas umum tetap terawat.',
  '6': 'Pelaksanaan tugas resmi kepala sekolah maupun kepanitiaan lapangan menuntut kesiapan fisik, ketelitian urutan kerja, komunikasi sopan, dan laporan tertulis yang dapat dipertanggungjawabkan.',
};

const RHK_CONTOH_FALLBACK: Record<string, RppMateriContoh[]> = {
  '1': [
    {
      situasi: 'Teman sekamar mengajak mengobrol atau bercanda saat jam belajar malam sudah dimulai.',
      praktikTepat: 'Mengingatkan dengan nada lembut: "Kita fokus selesaikan tugas 25 menit dulu ya, nanti setelah selesai baru kita ngobrol sebentar."',
    },
    {
      situasi: 'Merasa bingung dengan penjelasan tugas atau lupa membawa buku catatan saat pelajaran berlangsung.',
      praktikTepat: 'Mengangkat tangan lebih dulu, mengucap "Permisi Pak/Bu, saya ingin bertanya bagian ini," lalu mencatat penjelasan dengan rapi.',
    },
    {
      situasi: 'Waktu tidur hampir tiba sementara tas sekolah dan perlengkapan esok pagi masih berantakan.',
      praktikTepat: 'Meluangkan 10 menit sebelum tidur untuk memasukkan buku sesuai jadwal esok hari agar pagi tidak terburu-buru.',
    },
  ],
  '2': [
    {
      situasi: 'Melihat lantai kamar mulai berdebu atau ember cucian menumpuk di dekat kamar mandi asrama.',
      praktikTepat: 'Langsung mengambil sapu atau merapikan cucian sesuai jadwal piket tanpa saling melempar tugas kepada teman sekamar.',
    },
    {
      situasi: 'Merasa malas melipat selimut setelah bangun tidur karena sudah hampir waktu apel pagi.',
      praktikTepat: 'Melipat selimut dan merapikan bantal segera setelah turun dari ranjang (cukup 2 menit) sebelum bersiap ke kamar mandi.',
    },
    {
      situasi: 'Uang saku atau barang pribadi teman tertinggal di meja umum atau tempat jemuran.',
      praktikTepat: 'Mengamankan barang tersebut dan langsung menyerahkannya ke wali asuh atau pemiliknya secara jujur.',
    },
  ],
  '3': [
    {
      situasi: 'Ingin meminta bantuan teman atau meminjam alat tulis di kelas maupun di ruang belajar asrama.',
      praktikTepat: 'Mengawali dengan kata "Tolong", memakai barang dengan hati-hati, mengembalikan tepat waktu, dan menutup dengan "Terima kasih".',
    },
    {
      situasi: 'Berjalan melewati orang tua, kepala sekolah, guru, atau wali asuh yang sedang berbincang di lorong.',
      praktikTepat: 'Menundukkan bahu sedikit, memelankan langkah, tersenyum, dan mengucap "Permisi Pak/Bu" dengan suara ramah.',
    },
    {
      situasi: 'Sedang mengambil makanan di ruang makan saat antrean cukup panjang dan teman di depan bergerak pelan.',
      praktikTepat: 'Tetap sabar menunggu giliran tanpa mendorong, mengambil porsi secukupnya agar tidak bersisa, dan merapikan piring sendiri.',
    },
  ],
  '4': [
    {
      situasi: 'Merasa kesal karena barang pribadi dipindah tanpa izin atau mendengar ucapan teman yang kurang enak didengar.',
      praktikTepat: 'Menarik napas pelan 3 kali untuk menenangkan diri, lalu berbicara empat mata memakai kalimat "Saya kurang nyaman kalau..." tanpa membentak.',
    },
    {
      situasi: 'Melihat teman baru tampak murung, menyendiri di sudut kamar, atau rindu rumah (homesick) di malam hari.',
      praktikTepat: 'Mendekat dengan tulus, menanyakan kabar dengan ramah, mendengarkan ceritanya tanpa mengejek, dan mengajak bergabung kegiatan ringan.',
    },
    {
      situasi: 'Melihat ada teman yang menjadi bahan olok-olok atau dijauhi oleh kelompok bermain.',
      praktikTepat: 'Tidak ikut menertawakan, merangkul teman tersebut agar tidak sendirian, dan segera melapor ke wali asuh bila ada tekanan berulang.',
    },
  ],
  '5': [
    {
      situasi: 'Menerima pesan atau unggahan grup yang belum jelas kebenarannya atau berpotensi menyinggung teman sekolah.',
      praktikTepat: 'Menahan diri untuk tidak meneruskan pesan tersebut, memastikan kebenaran ke pembina/guru, dan menjaga etika berbahasa di dunia maya.',
    },
    {
      situasi: 'Menemukan kran air asrama bocor, lampu berkedip, atau gerbang area luar terbuka di luar jam izin.',
      praktikTepat: 'Tidak mengabaikan temuan; segera mematikan aliran seperlunya dan melapor ke wali asuh atau petugas piket keamanan sekolah.',
    },
    {
      situasi: 'Jadwal kembali ke asrama setelah kegiatan luar hampir habis sementara teman masih ingin singgah.',
      praktikTepat: 'Mengajak rombongan pulang tepat waktu sesuai batas izin demi keselamatan bersama dan kelancaran absensi malam.',
    },
  ],
  '6': [
    {
      situasi: 'Menerima penugasan resmi lapangan atau persiapan area pengawasan drone dan dokumentasi kegiatan sekolah.',
      praktikTepat: 'Membaca surat tugas dan daftar periksa terlebih dahulu, memeriksa keamanan area bebas kerumunan dan hambatan atas, baru memberi tanda siap.',
    },
    {
      situasi: 'Terjadi perubahan cuaca, angin kencang, atau kendala teknis saat pendampingan kegiatan resmi berlangsung.',
      praktikTepat: 'Segera menyampaikan informasi secara tenang kepada penanggung jawab kegiatan tanpa panik, serta mencatat kejadian di buku kendala.',
    },
    {
      situasi: 'Tugas lapangan atau piket kepemimpinan kamar telah selesai dilaksanakan.',
      praktikTepat: 'Merapikan kembali seluruh peralatan, mengecek kelengkapan anggota/aset, dan menyerahkan laporan serah terima singkat kepada pembina.',
    },
  ],
};

const RHK_KEY_MESSAGE: Record<string, string> = {
  '1': 'Prestasi yang kuat lahir dari kebiasaan kecil yang dijaga konsisten setiap hari, dimulai dari meja belajarmu sendiri.',
  '2': 'Anak yang mandiri mampu merawat dirinya, menata ruang tidurnya, dan hadir sebagai penolong bagi lingkungan asramanya.',
  '3': 'Kecerdasan tanpa adab akan terasa hambar; sopan santunlah yang membuat kehadiran kita selalu dihormati di mana pun berada.',
  '4': 'Ketenangan hati saat marah dan empati saat teman kesulitan adalah tanda kedewasaan karakter yang sesungguhnya.',
  '5': 'Lingkungan sekolah yang aman dimulai dari kedisiplinan setiap individu menjaga aturan, lisan, dan fasilitas bersama.',
  '6': 'Amanah sekecil apa pun jika dikerjakan dengan prosedur yang tertib dan hati yang jujur akan melahirkan kepercayaan besar.',
};

function cleanSentence(text: string): string {
  return (text || '').replace(/\s+/g, ' ').trim();
}

function normalizeRhkKey(rhk?: string): string {
  if (rhk && ['1', '2', '3', '4', '5', '6'].includes(rhk)) {
    return rhk;
  }
  return '3';
}

function buildContextualExamples(rpp: RppHarianData, rhkKey: string): RppMateriContoh[] {
  const baseExamples = RHK_CONTOH_FALLBACK[rhkKey] || RHK_CONTOH_FALLBACK['3'];
  const topikLower = cleanSentence(rpp.topikPembinaan).toLowerCase();

  // Beri contoh pertama yang spesifik merujuk langkah praktik & topik RPP aktif
  const firstStep = rpp.langkahKegiatan.find((s) =>
    s.tahap.toLowerCase().includes('praktik') || s.namaLangkah.toLowerCase().includes('praktik')
  ) || rpp.langkahKegiatan[2] || rpp.langkahKegiatan[0];

  const dynamicFirst: RppMateriContoh = {
    situasi: `Penerapan langsung saat kegiatan "${cleanSentence(rpp.topikPembinaan)}" berlangsung di ${
      rpp.waktuPelaksanaan ? rpp.waktuPelaksanaan.toLowerCase() : 'lingkungan asrama'
    }.`,
    praktikTepat: firstStep
      ? `${cleanSentence(firstStep.kegiatanSiswa)} (${cleanSentence(firstStep.indikatorTerukur)})`
      : `Menjalankan sikap ${topikLower} secara tertib dan penuh tanggung jawab.`,
  };

  if (topikLower.includes('drone') || topikLower.includes('penugasan') || topikLower.includes('sinematik')) {
    return [
      dynamicFirst,
      {
        situasi: 'Persiapan lepas landas pesawat drone di area lapangan Sentra atau halaman sekolah.',
        praktikTepat: 'Memastikan baterai penuh, baling-baling terpasang kokoh, zona aman radius aman bebas kerumunan siswa, serta kompas terkalibrasi sebelum terbang.',
      },
      {
        situasi: 'Pengambilan gerak orbit dan penutupan dokumentasi udara.',
        praktikTepat: 'Menjaga ketinggian aman di atas atap/pepohonan, menggerakkan tuas kamera secara halus dan konstan, lalu mencatat waktu terbang dan hasil file sebelum berkemas.',
      },
    ];
  }

  return [dynamicFirst, baseExamples[0], baseExamples[1]];
}

export function buildMateriFromRpp(rpp: RppHarianData): RppMateriAjar {
  const rhkKey = normalizeRhkKey(rpp.targetRhk);
  const conceptLead = RHK_CONCEPT_LEAD[rhkKey] || RHK_CONCEPT_LEAD['3'];
  const keyMessage = RHK_KEY_MESSAGE[rhkKey] || RHK_KEY_MESSAGE['3'];
  const cleanTopic = cleanSentence(rpp.topikPembinaan || 'Pembinaan Karakter Harian');
  const cleanFocus = cleanSentence(rpp.fokusAdabDanKehidupan || 'Pembiasaan adab dan kecakapan hidup');

  const poinInti: string[] = [];
  if (cleanFocus) {
    poinInti.push(`Prinsip Utama: ${cleanFocus}.`);
  }
  (rpp.brainstormingPoinNilai || []).forEach((val) => {
    const cleaned = cleanSentence(val);
    if (cleaned && poinInti.length < 5) {
      poinInti.push(cleaned);
    }
  });
  if (rpp.langkahKegiatan.length > 0) {
    const practiceStep =
      rpp.langkahKegiatan.find((s) => s.tahap.toLowerCase().includes('praktik')) ||
      rpp.langkahKegiatan[Math.min(3, rpp.langkahKegiatan.length - 1)];
    if (practiceStep && poinInti.length < 5) {
      poinInti.push(`Langkah Terapan: ${cleanSentence(practiceStep.kegiatanWaliAsuh)}`);
    }
  }

  const ringkasanKonsep = `${conceptLead} Pada sesi "${cleanTopic}", fokus utama diarahkan pada ${cleanFocus.toLowerCase()}. ${cleanSentence(
    rpp.tujuanPengasuhan
  )}`;

  const mediaParts = [cleanSentence(rpp.gameAlat), 'Papan tulis / buku catatan refleksi harian']
    .filter(Boolean)
    .join(', ');

  return {
    judulMateri: `Bahan Ajar & Panduan Praktik: ${cleanTopic}`,
    ringkasanKonsep,
    poinIntiMateri:
      poinInti.length > 0
        ? poinInti
        : [
            `Memahami makna dan manfaat ${cleanTopic.toLowerCase()} dalam kehidupan sehari-hari.`,
            'Mempraktikkan ucapan, sikap tubuh, dan tindakan nyata secara konsisten.',
            'Saling mengingatkan antar teman sekamar dengan cara yang santun dan penuh empati.',
          ],
    contohNyataDialog: buildContextualExamples(rpp, rhkKey),
    aktivitasJudul: `Lembar Praktik Harian: ${cleanSentence(rpp.gameNama || cleanTopic)}`,
    aktivitasTugas: `Peserta mempraktikkan langsung ${cleanFocus.toLowerCase()} secara berpasangan atau beregu melalui kegiatan "${cleanSentence(
      rpp.gameNama || 'Simulasi Terbimbing'
    )}", lalu menuliskan satu komitmen kebiasaan baik yang akan dijalankan hari ini.`,
    aktivitasTarget: cleanSentence(
      rpp.evaluasiTerukur ||
        rpp.tujuanPembelajaranTerukur ||
        'Minimal 85% siswa mampu mempraktikkan sikap sesuai panduan secara konsisten.'
    ),
    mediaAlatBahan: mediaParts,
    pesanKunciWaliAsuh: `${keyMessage} (${rpp.sumberReferensi ? `Rujukan: ${cleanSentence(rpp.sumberReferensi)}` : 'Panduan Pengasuhan Harian Asrama'}).`,
  };
}
