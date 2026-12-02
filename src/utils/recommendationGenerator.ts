export interface RecommendationInputs {
  rhk?: string;
  judul?: string;
  permasalahan?: string;
  solusi?: string;
}

export type RecommendationStyle = 'balanced' | 'technical' | 'collaborative' | 'habituation';

/**
 * Generates dynamic, non-monotonous recommendations based on report inputs (topic, problem, solution, RHK)
 */
export function generateDynamicRecommendation(
  inputs: RecommendationInputs,
  style: RecommendationStyle = 'balanced'
): string {
  const p = (inputs.permasalahan || '').trim();
  const s = (inputs.solusi || '').trim();
  const j = (inputs.judul || 'bimbingan dan pengasuhan peserta didik').trim();

  const mLower = p ? p.toLowerCase() : 'dinamika dan kendala perilaku peserta didik';
  const sLower = s ? s.toLowerCase() : 'pendampingan dan bimbingan pengasuhan harian';
  const jLower = j.toLowerCase();

  // Detect theme category to make contextual nuances sharper
  let category: 'keagamaan' | 'akademik' | 'kebersihan' | 'sosial_emosional' | 'kedisiplinan' | 'penugasan_direktur' | 'keluarga_kunjungan' | 'kesehatan_anak' | 'umum' = 'umum';
  if (
    inputs.rhk === '6' ||
    jLower.includes('penugasan') ||
    jLower.includes('surat tugas') ||
    jLower.includes('pelatihan') ||
    jLower.includes('bimtek') ||
    jLower.includes('mpls') ||
    jLower.includes('operasional') ||
    jLower.includes('piket') ||
    mLower.includes('penugasan') ||
    mLower.includes('surat tugas') ||
    mLower.includes('direktur') ||
    mLower.includes('kepala sekolah') ||
    mLower.includes('drone') ||
    mLower.includes('sentra budi perkasa') ||
    mLower.includes('shoot orbit') ||
    mLower.includes('cinematik')
  ) {
    category = 'penugasan_direktur';
  } else if (
    jLower.includes('orang tua') ||
    jLower.includes('kunjungan') ||
    jLower.includes('konsultasi') ||
    jLower.includes('pola asuh') ||
    jLower.includes('family') ||
    mLower.includes('orang tua') ||
    mLower.includes('wali siswa') ||
    mLower.includes('besuk')
  ) {
    category = 'keluarga_kunjungan';
  } else if (
    jLower.includes('kesehatan') ||
    jLower.includes('anak sakit') ||
    jLower.includes('uks') ||
    jLower.includes('medis') ||
    jLower.includes('biopsikososial') ||
    mLower.includes('kesehatan') ||
    mLower.includes('sakit di asrama') ||
    mLower.includes('demam') ||
    mLower.includes('psikosomatis')
  ) {
    category = 'kesehatan_anak';
  } else if (
    jLower.includes('ibadah') ||
    jLower.includes('shalat') ||
    jLower.includes('mengaji') ||
    mLower.includes('shalat') ||
    mLower.includes('mengaji') ||
    mLower.includes('azan') ||
    mLower.includes('ibadah')
  ) {
    category = 'keagamaan';
  } else if (
    jLower.includes('belajar') ||
    jLower.includes('pengajaran') ||
    jLower.includes('konsentrasi') ||
    mLower.includes('belajar') ||
    mLower.includes('konsentrasi') ||
    mLower.includes('pr') ||
    mLower.includes('literasi') ||
    mLower.includes('tugas')
  ) {
    category = 'akademik';
  } else if (
    jLower.includes('cuci') ||
    jLower.includes('kamar') ||
    jLower.includes('kebersihan') ||
    jLower.includes('hygiene') ||
    mLower.includes('pakaian') ||
    mLower.includes('kebersihan') ||
    mLower.includes('piket') ||
    mLower.includes('mandi')
  ) {
    category = 'kebersihan';
  } else if (
    jLower.includes('emosi') ||
    jLower.includes('etika') ||
    jLower.includes('sosialisasi') ||
    mLower.includes('emosi') ||
    mLower.includes('sosial') ||
    mLower.includes('berkelahi') ||
    mLower.includes('marah') ||
    mLower.includes('perilaku')
  ) {
    category = 'sosial_emosional';
  } else if (
    jLower.includes('rutinitas') ||
    jLower.includes('bangun') ||
    jLower.includes('disiplin') ||
    jLower.includes('upacara') ||
    mLower.includes('terlambat') ||
    mLower.includes('upacara') ||
    mLower.includes('bangun')
  ) {
    category = 'kedisiplinan';
  }

  if (style === 'technical') {
    const pt1 = `1. Menerapkan secara konsisten pendekatan intervensi, yakni dengan ${sLower} sebagai langkah terukur penanganan masalah ${mLower}.`;
    let pt2 = `2. Melakukan penataan lingkungan pengasuhan dan pengkondisian iklim asrama yang kondusif (ecological perspective) untuk mendukung perubahan perilaku peserta didik.`;
    if (category === 'penugasan_direktur') {
      if (jLower.includes('self-care') || jLower.includes('burnout')) {
        pt2 = `2. Menjadwalkan evaluasi berkala implementasi Agenda Self-Care 30-60-90 Hari serta pembiasaan Jurnal Syukur untuk menjaga stabilitas kesehatan mental dan mencegah risiko vicarious trauma pada Wali Asuh.`;
      } else if (jLower.includes('pencatatan') || jLower.includes('pelaporan')) {
        pt2 = `2. Menerapkan instrumen formulir catatan kasus objektif berbasis 5W+1H serta memantapkan alur koordinasi eskalasi laporan bersama Tim Satgas Sekolah Rakyat (Satgas SR).`;
      } else if (jLower.includes('helping') || jLower.includes('oars') || jLower.includes('listening')) {
        pt2 = `2. Mengaplikasikan teknik Active Listening dan komunikasi empatik OARS dalam interaksi sehari-hari guna memperkuat figur lekat (attachment figure) yang aman bagi anak asrama.`;
      } else if (jLower.includes('perilaku') || jLower.includes('abc')) {
        pt2 = `2. Menerapkan instrumen analisis ABC (Antecedent-Behavior-Consequence) dan sistem token economy secara konsisten untuk membentuk kebiasaan adaptif peserta didik.`;
      } else if (mLower.includes('drone') || mLower.includes('sentra budi perkasa') || mLower.includes('orbit') || mLower.includes('cinematik')) {
        pt2 = `2. Menegakkan daftar periksa keselamatan pra-terbang pesawat drone (propeller, baterai LiPo, kalibrasi IMU/kompas, GPS lock), mengawal eksekusi Shoot Orbit serta seluruh tahapan cinematik secara aman di Sentra Budi Perkasa, dan mengamankan arsip footage video.`;
      } else {
        pt2 = `2. Menyusun laporan hasil pelaksanaan tugas kedinasan dan rekomendasi tindak lanjut penugasan sesuai standar operasional yang ditetapkan oleh Direktur/Pimpinan.`;
      }
    } else if (category === 'keluarga_kunjungan') {
      pt2 = `2. Mengaplikasikan teknik Family Casework, pemetaan ecomap Person-in-Environment (PIE), serta penyusunan kontrak perilaku tertulis (Behavioral Contract) untuk menyelaraskan pola asuh suportif antara keluarga dan asrama.`;
    } else if (category === 'kesehatan_anak') {
      pt2 = `2. Menerapkan protokol dukungan biopsikososial (Biopsychosocial Support): pemantauan tanda vital berkala di UKS, observasi psikosomatis stres belajar, serta edukasi Pola Hidup Bersih dan Sehat (PHBS) asrama.`;
    } else if (category === 'akademik') {
      pt2 = `2. Mengoptimalkan teknik modifikasi perilaku (behavioral modification) dan penyediaan ruang belajar minim distraksi saat jam belajar mandiri malam.`;
    } else if (category === 'keagamaan') {
      pt2 = `2. Menetapkan jadwal pembiasaan spiritual terstruktur disertai sistem token/reinforcement positif untuk memotivasi partisipasi ibadah peserta didik.`;
    } else if (category === 'kedisiplinan') {
      if (jLower.includes('upacara') || mLower.includes('upacara')) {
        pt2 = `2. Mengoptimalkan pemeriksaan kelengkapan atribut seragam pra-upacara di asrama serta latihan baris-berbaris (PBB) dasar guna memperkuat ketahanan fisik dan sikap khidmat siswa.`;
      } else {
        pt2 = `2. Menerapkan jadwal rutinitas harian terstruktur dan pembiasaan jam bangun pagi teratur untuk mengikis perilaku indisipliner siswa.`;
      }
    }
    const pt3 = `3. Mengembangkan instrumen pemantauan mandiri (self-monitoring) dan pencatatan poin perkembangan harian guna mengukur efektivitas intervensi Peksos secara objektif.`;
    return `${pt1}\n${pt2}\n${pt3}`;
  }

  if (style === 'collaborative') {
    const pt1 = `1. Merekomendasikan penguatan tim pendampingan terpadu (Wali Asuh, Pekerja Sosial, dan tim pengasuh asrama) dalam mendukung pelaksanaan ${jLower}.`;
    let pt2 = `2. Mengintensifkan koordinasi dan komunikasi berkala dengan wali kelas, guru pendamping, serta orang tua/wali siswa guna memantau perkembangan ${mLower} secara sinergis.`;
    if (category === 'penugasan_direktur') {
      pt2 = `2. Melakukan koordinasi dan pelaporan berkala kepada Direktur/Pimpinan pemberi penugasan serta melakukan sosialisasi pengimbasan materi modul pelatihan kepada seluruh rekan Wali Asuh di Sekolah Rakyat.`;
    } else if (category === 'keluarga_kunjungan') {
      pt2 = `2. Mengukuhkan kemitraan Home-Dormitory Partnership melalui sesi konsultasi terjadwal, komunikasi telepon berkala, serta koordinasi terbuka antara orang tua, wali asuh, dan konselor sekolah.`;
    } else if (category === 'kesehatan_anak') {
      pt2 = `2. Menggalang sinergi lintas profesi antara Wali Asuh, petugas medis UKS/Puskesmas, pengelola dapur gizi asrama, dan orang tua dalam memantau rekam pemulihan kesehatan siswa.`;
    } else if (category === 'keagamaan') {
      pt2 = `2. Menggalang sinergi dengan Pembina Asrama, Guru Agama, serta tokoh pengasuh dalam membina kedisiplinan dan kesadaran spiritual peserta didik.`;
    } else if (category === 'kebersihan') {
      pt2 = `2. Menggalang kolaborasi antar-teman sebaya kamar asrama (peer support) serta pengawasan rutin pengasuh dalam menjaga kerapian dan kebersihan lingkungan.`;
    }
    const pt3 = `3. Menyediakan ruang konsultasi dan evaluasi kasus (case conference) secara berkala apabila ditemukan kendala baru dalam pengasuhan peserta didik.`;
    return `${pt1}\n${pt2}\n${pt3}`;
  }

  if (style === 'habituation') {
    const pt1 = `1. Mengoptimalkan program pembiasaan harian yang relevan dengan ${jLower} yang diselaraskan melalui ${sLower} agar menjadi habituasi positif yang melekat.`;
    let pt2 = `2. Memberikan penguatan emosional yang empati dan apresiatif (positive reinforcement) atas setiap peningkatan kecil yang ditunjukkan oleh peserta didik.`;
    if (category === 'keluarga_kunjungan') {
      pt2 = `2. Membiasakan orang tua memberikan kata-kata afirmasi positif dan motivasi ketahanan mental saat anak asrama menjalani masa bimbingan jauh dari keluarga.`;
    } else if (category === 'kesehatan_anak') {
      pt2 = `2. Membiasakan rutinitas sarapan pagi bergizi seimbang, tidur malam tepat waktu, dan olahraga kebugaran teratur sebagai bagian dari gaya hidup sehat anak asrama.`;
    }
    const pt3 = `3. Merekomendasikan pelaporan rekam jejak pengasuhan secara berkala kepada pimpinan Sekolah Rakyat Terintegrasi 31 Palembang sebagai wujud akuntabilitas kinerja.`;
    return `${pt1}\n${pt2}\n${pt3}`;
  }

  // Default 'balanced' style
  const p1 = `1. Merekomendasikan keberlanjutan intervensi pengasuhan secara terstruktur, yaitu dengan ${sLower} guna memfasilitasi pengentasan kendala ${mLower} pada peserta didik.`;
  
  let p2 = `2. Merekomendasikan koordinasi dan evaluasi berkala antara Wali Asuh, Pekerja Sosial, dan pimpinan unit/sekolah dalam menjaga konsistensi pembinaan karakter anak.`;
  if (category === 'penugasan_direktur') {
    if (jLower.includes('self-care') || jLower.includes('burnout')) {
      p2 = `2. Merekomendasikan integrasi jadwal perawatan diri (self-care) dan ruang refleksi emosional rutin guna menjaga ketahanan mental pengasuh asrama secara berkelanjutan.`;
    } else if (jLower.includes('pencatatan') || jLower.includes('pelaporan')) {
      p2 = `2. Merekomendasikan penerapan formulir pelaporan standar dan rapat bulanan Tim Satgas Sekolah Rakyat (Satgas SR) untuk memastikan perlindungan optimal peserta didik.`;
    } else if (mLower.includes('drone') || mLower.includes('sentra budi perkasa') || mLower.includes('orbit') || mLower.includes('cinematik')) {
      p2 = `2. Merekomendasikan evaluasi rutin hasil dokumentasi udara Shoot Orbit dan tahapan cinematik lingkungan Sentra Budi Perkasa bersama Kepala Sekolah serta pengarsipan log keselamatan pesawat drone.`;
    } else {
      p2 = `2. Merekomendasikan tindak lanjut hasil pelatihan/penugasan Direktur/Pimpinan agar materi modul Pusdiklatbangprof Kemensos RI dapat terintegrasi dengan standar pengasuhan asrama.`;
    }
  } else if (category === 'keluarga_kunjungan') {
    p2 = `2. Merekomendasikan tindak lanjut mediasi keluarga (Family Mediation) dan penyelarasan komitmen pola asuh (Parenting Alignment) agar konsistensi nilai kedisiplinan siswa tetap terjaga baik di asrama maupun di rumah.`;
  } else if (category === 'kesehatan_anak') {
    p2 = `2. Merekomendasikan pemantauan kesehatan fisik dan psikososial secara berkesinambungan, kelengkapan logistik P3K di asrama, serta pelaporan berkala status pemulihan anak kepada orang tua.`;
  } else if (category === 'keagamaan') {
    p2 = `2. Merekomendasikan koordinasi rutin bersama Pembina Asrama dan Wali Kelas dalam memantau konsistensi ibadah serta penguatan motivasi spiritual peserta didik.`;
  } else if (category === 'akademik') {
    p2 = `2. Merekomendasikan kolaborasi berkala antara Wali Asuh, Pekerja Sosial, dan guru pendamping sekolah untuk memantau progress akademis serta daya fokus belajar mandiri siswa.`;
  } else if (category === 'kebersihan') {
    p2 = `2. Merekomendasikan penerapan kontrol sosial kelompok (group contingency) dan piket harian di kamar asrama dengan pendampingan langsung dari pengasuh.`;
  } else if (category === 'sosial_emosional') {
    p2 = `2. Merekomendasikan bimbingan kelompok (social group work) dan konseling suportif secara konsisten guna mengasah regulasi emosi serta etika berinteraksi di asrama.`;
  } else if (category === 'kedisiplinan') {
    p2 = `2. Merekomendasikan pemantauan ritme harian yang konsisten di asrama, penegakan disiplin ramah anak, serta evaluasi keteraturan waktu siswa.`;
  }

  const p3 = `3. Memfasilitasi pendokumentasian rekam perkembangan perilaku anak serta evaluasi berkala sebagai bahan rujukan tindak lanjut pengasuhan lanjutan.`;

  return `${p1}\n${p2}\n${p3}`;
}

/**
 * Returns a list of recommendation variations for UI selection/rotation
 */
export function getRecommendationVariations(inputs: RecommendationInputs): { label: string; text: string; style: RecommendationStyle }[] {
  return [
    {
      label: '🎯 Berimbang & Terstruktur (Standar Peksos)',
      style: 'balanced',
      text: generateDynamicRecommendation(inputs, 'balanced')
    },
    {
      label: '🔬 Teknis Intervensi & Modifikasi Perilaku',
      style: 'technical',
      text: generateDynamicRecommendation(inputs, 'technical')
    },
    {
      label: '🤝 Kolaboratif & Lintas Sektor (Sekolah/Orang Tua)',
      style: 'collaborative',
      text: generateDynamicRecommendation(inputs, 'collaborative')
    },
    {
      label: '🌱 Habituasi & Pembiasaan Karakter Jangka Panjang',
      style: 'habituation',
      text: generateDynamicRecommendation(inputs, 'habituation')
    }
  ];
}
