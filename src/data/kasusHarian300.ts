import { DailyPreset } from "../types";
import { OFFICIAL_RHK_TITLES } from "./thousandCasesMatrix";

interface RawKasusHarian {
  kode: string;
  judulKasus: string;
  sumberReferensi: string;
  permasalahan: string;
  solusi: string;
}

const RHK1_KASUS: RawKasusHarian[] = [
  {
    kode: "rhk1_01",
    judulKasus: "Keengganan Bangun Pagi Menjelang Apel Sekolah",
    sumberReferensi: "Pedoman Disiplin Asrama Sekolah Rakyat",
    permasalahan: "Siswa masih tertidur pulas saat bel bangun pukul 04.45 WIB sehingga terlambat mempersiapkan seragam dan hampir tertinggal barisan apel pagi.",
    solusi: "Membiasakan jadwal tidur maksimal pukul 21.30 WIB, membangunkan secara persuasif dengan sapaan hangat, serta memeriksa kelengkapan seragam sejak malam sebelumnya."
  },
  {
    kode: "rhk1_02",
    judulKasus: "Mogok Masuk Kelas Akibat Cemas Ulangan Harian",
    sumberReferensi: "Konseling Pendidikan Remaja Asrama",
    permasalahan: "Siswa menangis di ruang tamu asrama dan menolak berangkat ke kelas karena merasa belum siap menghadapi ulangan harian Matematika.",
    solusi: "Memberikan pendampingan empatik selama 15 menit, membantu latihan pernapasan tenang, berkoordinasi dengan guru mata pelajaran, lalu mengantar siswa masuk kelas."
  },
  {
    kode: "rhk1_03",
    judulKasus: "Seragam Kusut dan Atribut Sekolah Tidak Lengkap",
    sumberReferensi: "Tata Tertib Kerapian Sekolah Berasrama",
    permasalahan: "Saat pemeriksaan pagi di selasar asrama, siswa mengenakan kemeja kusut tanpa dasi dan papan nama karena menumpuk pakaian di sudut lemari.",
    solusi: "Membimbing teknik menyetrika aman di ruang cuci asrama, melatih siswa menyusun seragam harian di gantungan baju sebelum tidur, serta melakukan cek atribut pagi."
  },
  {
    kode: "rhk1_04",
    judulKasus: "Kesulitan Konsentrasi Saat Jam Belajar Malam",
    sumberReferensi: "Psikologi Belajar Anak Asrama",
    permasalahan: "Siswa sering melamun, mencoret-coret buku, dan mengajak teman sebangkunya mengobrol saat jadwal belajar malam berlangsung di aula.",
    solusi: "Memindahkan posisi duduk ke barisan depan dekat wali asuh, memecah tugas belajar menjadi sesi 25 menit fokus dan 5 menit istirahat, serta memberi umpan balik langsung."
  },
  {
    kode: "rhk1_05",
    judulKasus: "Menunda Tugas Sekolah Hingga Tengah Malam",
    sumberReferensi: "Manajemen Waktu Siswa Boarding School",
    permasalahan: "Siswa baru membuka buku PR setelah lampu kamar dimatikan sehingga keesokan harinya mengantuk berat saat pelajaran jam pertama.",
    solusi: "Menyusun jadwal prioritas belajar sore selepas mandi, memantau buku penghubung tugas setiap pukul 19.30 WIB, dan mewajibkan istirahat tepat waktu."
  },
  {
    kode: "rhk1_06",
    judulKasus: "Lupa Membawa Buku Paket dan Alat Tulis ke Kelas",
    sumberReferensi: "Pembiasaan Kemandirian Akademik",
    permasalahan: "Dalam satu minggu siswa tercatat tiga kali kembali ke asrama saat jam pelajaran berlangsung untuk mengambil buku catatan yang tertinggal di kamar.",
    solusi: "Menerapkan daftar periksa isi tas sebelum tidur malam berdasarkan jadwal pelajaran besok dan memeriksa kesiapan tas bersama ketua kamar."
  },
  {
    kode: "rhk1_07",
    judulKasus: "Rasa Malu Bertanya Ketika Belum Memahami Pelajaran",
    sumberReferensi: "Pedagogi Inklusif Sekolah Asrama",
    permasalahan: "Siswa memilih diam di kelas meski tertinggal materi IPA karena takut ditertawakan teman sebayanya.",
    solusi: "Membuka klinik belajar kecil di ruang belajar asrama pada sore hari, melatih keberanian bertanya lewat simulasi tanya jawab, dan berkomunikasi dengan wali kelas."
  },
  {
    kode: "rhk1_08",
    judulKasus: "Mengantuk Berat Selama Jam Pelajaran Pagi",
    sumberReferensi: "Kesehatan Tidur dan Kesiapan Belajar",
    permasalahan: "Guru kelas melaporkan siswa tertidur di meja saat jam kedua karena diam-diam begadang mengobrol di kamar setelah jam malam.",
    solusi: "Melakukan pengawasan keliling kamar pukul 22.00 WIB secara konsisten, membatasi aktivitas fisik berat sebelum tidur, dan memastikan asupan sarapan cukup."
  },
  {
    kode: "rhk1_09",
    judulKasus: "Enggan Mengikuti Upacara Bendera Hari Senin",
    sumberReferensi: "Pembinaan Karakter Kebangsaan Asrama",
    permasalahan: "Siswa beralasan pusing ringan dan bersembunyi di kamar mandi asrama untuk menghindari barisan upacara bendera pagi.",
    solusi: "Memastikan kondisi fisik siswa telah sarapan dan cukup minum air putih, memberi pemahaman makna kedisiplinan, serta mendampingi di barisan peleton."
  },
  {
    kode: "rhk1_10",
    judulKasus: "Ketergantungan Menyalin Tugas Teman Sekamar",
    sumberReferensi: "Integritas Akademik Lingkungan Asrama",
    permasalahan: "Siswa terbiasa meminta buku jawaban teman sekamar sebelum berangkat sekolah tanpa mencoba mengerjakan soal secara mandiri.",
    solusi: "Mengajak siswa berdialog tentang kejujuran belajar, membimbing pengerjaan dua contoh soal pertama, dan memisahkan meja belajar sementara saat jam PR."
  },
  {
    kode: "rhk1_11",
    judulKasus: "Penurunan Nilai Harian Setelah Masuk Asrama Bulan Pertama",
    sumberReferensi: "Adaptasi Akademik Siswa Baru",
    permasalahan: "Nilai kuis bahasa Inggris dan IPS menurun drastis karena siswa masih canggung mengatur waktu antara rutinitas asrama dan tuntutan kelas.",
    solusi: "Menyusun jadwal pendampingan belajar intensif tiga kali sepekan, memetakan materi yang tertinggal, serta memotivasi secara personal tanpa membandingkan."
  },
  {
    kode: "rhk1_12",
    judulKasus: "Kehilangan Motivasi Membaca di Ruang Perpustakaan",
    sumberReferensi: "Gerakan Literasi Sekolah Berasrama",
    permasalahan: "Siswa lebih memilih duduk di koridor atau melamun saat jadwal literasi wajib di perpustakaan asrama berlangsung.",
    solusi: "Mengizinkan siswa memilih buku bacaan sesuai minat awal seperti kisah petualangan atau biografi tokoh, lalu mendiskusikan satu paragraf menarik setiap sore."
  },
  {
    kode: "rhk1_13",
    judulKasus: "Ketakutan Berbicara Saat Presentasi Kelompok",
    sumberReferensi: "Pengembangan Kepercayaan Diri Anak",
    permasalahan: "Siswa menolak maju ke depan kelas bersama kelompoknya, tangan berkeringat dingin, dan meminta pindah ke tugas menulis saja.",
    solusi: "Melatih presentasi singkat 2 menit di depan teman sekamar saat malam kebersamaan, memberi penguatan pujian spesifik, dan mendampingi diskusi kelompok."
  },
  {
    kode: "rhk1_14",
    judulKasus: "Sepatu Sekolah Kotor dan Tidak Dikenakan Sesuai Aturan",
    sumberReferensi: "Standar Kerapian Harian Sekolah Rakyat",
    permasalahan: "Siswa memakai sandal jepit menuju area sekolah karena sepatu hitamnya basah kehujanan kemarin sore dan lupa dikeringkan.",
    solusi: "Membantu pengeringan sepatu dengan koran di ruang jemur beratap, menyiapkan aturan perawatan alas kaki sore hari, serta berkoordinasi dengan petugas sarana."
  },
  {
    kode: "rhk1_15",
    judulKasus: "Bolos Jam Ekstrakurikuler Pramuka Sore",
    sumberReferensi: "Pembinaan Minat dan Bakat Asrama",
    permasalahan: "Setelah bel pulang sekolah, siswa pulang ke kamar dan mengganti seragam untuk menghindari latihan pramuka wajib.",
    solusi: "Melakukan pencatatan kehadiran bersama pembina pramuka, menggali hambatan yang dirasakan siswa di lapangan, dan memberi peran aktif dalam regu."
  },
  {
    kode: "rhk1_16",
    judulKasus: "Tulisan Catatan Pelajaran Tidak Rapi dan Tidak Terbaca",
    sumberReferensi: "Keterampilan Mencatat Efektif Siswa",
    permasalahan: "Saat diperiksa di asrama, buku catatan siswa penuh coretan acak dan banyak materi penting tidak tercatat lengkap sehingga sulit dipelajari ulang.",
    solusi: "Mengajarkan format catatan berpoin dengan tanggal dan judul jelas, serta memberi apresiasi mingguan bagi kerapian catatan selama jam belajar malam."
  },
  {
    kode: "rhk1_17",
    judulKasus: "Terlambat Kembali ke Kelas Setelah Jam Istirahat",
    sumberReferensi: "Manajemen Transisi Jam Sekolah",
    permasalahan: "Siswa kerap kembali ke asrama saat jam istirahat siang dan terlambat lima belas menit memasuki jam pelajaran berikutnya.",
    solusi: "Membatasi akses kembali ke kamar asrama selama jam efektif sekolah kecuali izin tertulis wali kelas dan memastikan kebutuhan minum tercukupi dari pagi."
  },
  {
    kode: "rhk1_18",
    judulKasus: "Kesulitan Menghafal Materi Pelajaran Berbasis Teks",
    sumberReferensi: "Strategi Belajar Anak di Asrama",
    permasalahan: "Siswa cepat putus asa saat menghafal kosakata atau definisi IPS karena hanya membaca berulang tanpa memahami maknanya.",
    solusi: "Memperkenalkan kartu belajar buatan tangan dan metode tanya jawab berpasangan dengan teman sekamar selama 20 menit setelah salat magrib."
  },
  {
    kode: "rhk1_19",
    judulKasus: "Menolak Mengikuti Remedial dari Guru Mata Pelajaran",
    sumberReferensi: "Komunikasi Wali Asuh dan Sekolah",
    permasalahan: "Siswa merasa malu dianggap kurang pintar jika harus menghadiri jadwal perbaikan nilai pada jam tambahan siang hari.",
    solusi: "Mengubah cara pandang siswa bahwa remedial adalah kesempatan memperkuat pemahaman, lalu mendampingi pendaftaran jadwal remedial bersama guru kelas."
  },
  {
    kode: "rhk1_20",
    judulKasus: "Menggunakan Waktu Belajar Malam untuk Bermain Kartu",
    sumberReferensi: "Pengawasan Ketertiban Ruang Belajar",
    permasalahan: "Siswa dan tiga teman sekamar kedapatan menyembunyikan kartu permainan di balik buku paket saat jam wajib belajar malam.",
    solusi: "Menyimpan sementara alat permainan hingga akhir pekan, memindahkan kelompok tersebut ke meja pantau wali asuh, dan membuat kesepakatan jam bermain."
  },
  {
    kode: "rhk1_21",
    judulKasus: "Kebingungan Mengikuti Instruksi Soal Cerita Berhitung",
    sumberReferensi: "Bimbingan Belajar Harian Asrama",
    permasalahan: "Siswa mampu menghitung operasi dasar tetapi salah menjawab soal cerita karena terburu-buru membaca kalimat soal.",
    solusi: "Melatih kebiasaan menggarisbawahi kata kunci dan menuliskan hal yang diketahui terlebih dahulu setiap mendampingi PR sore hari."
  },
  {
    kode: "rhk1_22",
    judulKasus: "Enggan Mengikuti Senam Pagi Sebelum Masuk Kelas",
    sumberReferensi: "Kebugaran Jasmani Sekolah Berasrama",
    permasalahan: "Siswa berdiri diam di barisan belakang dan tidak mengikuti gerakan senam pagi bersama sebelum memasuki ruang kelas.",
    solusi: "Menjadikan senam pagi lebih ceria lewat posisi barisan bersama sahabat akrab dan memantau kondisi kesehatan sendi serta stamina siswa."
  },
  {
    kode: "rhk1_23",
    judulKasus: "Merasa Tertekan oleh Target Nilai Orang Tua",
    sumberReferensi: "Pendampingan Emosional Siswa Asrama",
    permasalahan: "Setelah menerima telepon akhir pekan dari keluarga, siswa tampak cemas berlebih dan takut pulang jika peringkat kelasnya tidak masuk lima besar.",
    solusi: "Menenangkan kondisi emosional siswa, memfokuskan evaluasi pada kemajuan usaha harian, serta berkomunikasi santun dengan orang tua saat jadwal kunjungan."
  },
  {
    kode: "rhk1_24",
    judulKasus: "Menolak Bergabung dengan Kelompok Belajar Asrama",
    sumberReferensi: "Dinamika Kelompok Belajar Sekolah Rakyat",
    permasalahan: "Siswa menyendiri di sudut ruangan saat pembagian kelompok belajar malam karena merasa tidak cocok dengan anggota kelompoknya.",
    solusi: "Membagi peran tugas yang adil di dalam kelompok dan mengawali sesi belajar dengan permainan ice breaking singkat agar suasana mencair."
  },
  {
    kode: "rhk1_25",
    judulKasus: "Ketinggalan Informasi Pengumuman Tugas Praktik Sekolah",
    sumberReferensi: "Koordinasi Wali Kelas dan Wali Asuh",
    permasalahan: "Siswa tidak menyiapkan bahan praktik kerajinan dari kertas karton karena lupa mencatat pengumuman guru dua hari sebelumnya.",
    solusi: "Menyediakan papan agenda kelas di ruang tengah asrama serta membiasakan siswa mengecek jadwal praktik setiap hari Senin dan Kamis."
  },
  {
    kode: "rhk1_26",
    judulKasus: "Sering Meminta Izin ke Kamar Saat Jam Pelajaran Aktif",
    sumberReferensi: "Disiplin Lingkungan Belajar Sekolah",
    permasalahan: "Dalam sehari siswa berulang kali meminta izin meninggalkan kelas menuju asrama dengan alasan mengambil sapu tangan atau minum.",
    solusi: "Memastikan siswa membawa botol minum pribadi dan perlengkapan lengkap dari asrama setiap pukul 06.45 WIB serta membatasi akses pintu asrama di jam belajar."
  },
  {
    kode: "rhk1_27",
    judulKasus: "Cepat Menyerah Saat Mendapat Soal Latihan Sulit",
    sumberReferensi: "Penguatan Ketekunan Belajar Anak",
    permasalahan: "Baru mencoba satu soal dan salah, siswa langsung menutup buku sambil berkata dirinya tidak berbakat pada pelajaran tersebut.",
    solusi: "Menunjukkan bagian langkah yang sudah benar untuk membesarkan hatinya, lalu membimbing penyelesaian soal secara bertahap hingga berhasil."
  },
  {
    kode: "rhk1_28",
    judulKasus: "Kerapuhan Pengelolaan Alat Praktikum Sekolah",
    sumberReferensi: "Tanggung Jawab Fasilitas Pendidikan",
    permasalahan: "Siswa menghilangkan penggaris, busur, dan jangka pinjaman sekolah setelah dibawa pulang ke kamar asrama untuk mengerjakan tugas.",
    solusi: "Membuat tempat pensil berlabel nama pemilik dan memeriksa kelengkapan alat kembali sebelum dan sesudah tugas praktik malam selesai."
  },
  {
    kode: "rhk1_29",
    judulKasus: "Kurang Tertib Saat Apel Pulang Sekolah",
    sumberReferensi: "Tata Tertib Transisi Sekolah ke Asrama",
    permasalahan: "Siswa langsung berlari mendahului barisan menuju kamar begitu bel pulang berbunyi tanpa mengikuti doa dan arahan penutup.",
    solusi: "Mengatur barisan berurutan per kamar dengan pendampingan wali asuh serta memberi poin ketertiban positif bagi kamar yang paling rapi."
  },
  {
    kode: "rhk1_30",
    judulKasus: "Kesulitan Membaca Lancar pada Siswa Jenjang Awal",
    sumberReferensi: "Pendampingan Literasi Dasar Asrama",
    permasalahan: "Siswa masih mengeja terbata-bata saat diminta membaca paragraf pendek sehingga merasa tertinggal dibandingkan teman seusianya.",
    solusi: "Menyediakan sesi membaca berpasangan 15 menit setiap sore dengan bahan bacaan bergambar secara sabar dan bebas ejekan dari teman."
  },
  {
    kode: "rhk1_31",
    judulKasus: "Menunda Persiapan Lomba Cerdas Cermat Antar Kelas",
    sumberReferensi: "Pembinaan Prestasi Akademik Asrama",
    permasalahan: "Siswa terpilih sebagai wakil kelas namun terlihat kurang bersemangat latihan soal karena bingung mengatur waktu dengan jadwal piket kamar.",
    solusi: "Menyesuaikan sementara giliran piket harian agar tidak bentrok dengan latihan lomba dan menyusun jadwal latihan terarah selama 45 menit per hari."
  },
  {
    kode: "rhk1_32",
    judulKasus: "Kebiasaan Membaca Sambil Tiduran di Tempat Tidur",
    sumberReferensi: "Ergonomi dan Kesehatan Mata Siswa",
    permasalahan: "Siswa selalu membaca buku pelajaran sambil tengkurap di kasur kamar dengan pencahayaan redup sehingga cepat pusing dan mengantuk.",
    solusi: "Mengarahkan siswa memindahkan seluruh aktivitas membaca ke meja belajar ruang tengah dengan penerangan lampu yang cukup dan posisi duduk tegak."
  },
  {
    kode: "rhk1_33",
    judulKasus: "Mengeluh Bosan Selama Jam Pelajaran Tambahan Sore",
    sumberReferensi: "Variasi Belajar Non-Formal Asrama",
    permasalahan: "Siswa terlihat gelisah, mengetuk-ngetuk meja, dan berkali-kali melihat jam dinding ketika bimbingan belajar sore berlangsung.",
    solusi: "Menyelingi kegiatan belajar dengan kuis singkat berdiri dan permainan tebak kata edukatif di pertengahan sesi agar fokus siswa pulih."
  },
  {
    kode: "rhk1_34",
    judulKasus: "Tidak Menyerahkan Surat Pemberitahuan Sekolah ke Wali Asuh",
    sumberReferensi: "Administrasi Pengasuhan dan Sekolah",
    permasalahan: "Undangan kegiatan sekolah dan laporan perkembangan mingguan dibiarkan terlipat di dasar tas siswa selama empat hari.",
    solusi: "Menerapkan rutinitas pemeriksaan tas setiap Jumat sore dan menyediakan kotak serah terima surat antara pihak sekolah dan pengasuh asrama."
  },
  {
    kode: "rhk1_35",
    judulKasus: "Merasa Tersaingi Secara Tidak Sehat dengan Teman Sekelas",
    sumberReferensi: "Iklim Sosial Akademik Sekolah Rakyat",
    permasalahan: "Siswa enggan meminjamkan catatan pelajaran kepada teman yang sakit karena takut nilainya tersusul saat ujian mendatang.",
    solusi: "Menanamkan nilai gotong royong dan kepedulian sesama warga asrama melalui dialog kelompok serta memberi contoh bahwa berbagi ilmu memperkuat ingatan."
  },
  {
    kode: "rhk1_36",
    judulKasus: "Kesulitan Menghubungkan Teori Kelas dengan Praktik Harian",
    sumberReferensi: "Pembelajaran Kontekstual Berbasis Asrama",
    permasalahan: "Siswa menganggap pelajaran IPA dan kewarganegaraan hanya hafalan kertas tanpa kaitannya dengan kehidupan nyata di asrama.",
    solusi: "Mengajak siswa mengamati langsung pemilahan sampah asrama, pengukuran air bersih, dan musyawarah kamar sebagai penerapan nyata pelajaran kelas."
  },
  {
    kode: "rhk1_37",
    judulKasus: "Panik Saat Jadwal Ujian Praktik Olahraga Tiba",
    sumberReferensi: "Kesiapan Psikofisik Siswa Asrama",
    permasalahan: "Siswa mengeluh perut mulas dan tidak percaya diri menjelang ujian lari dan ketangkasan olahraga di lapangan sekolah.",
    solusi: "Membimbing pemanasan ringan sejak dua hari sebelumnya di halaman asrama, meyakinkan bahwa penilaian utama adalah usaha terbaik, serta mendampingi di lapangan."
  },
  {
    kode: "rhk1_38",
    judulKasus: "Menggunakan Bahasa Tidak Santun Saat Berdiskusi di Kelas",
    sumberReferensi: "Etika Akademik dan Sopan Santun",
    permasalahan: "Siswa sering memotong pembicaraan guru atau mengejek jawaban teman yang keliru dengan suara keras di ruang belajar.",
    solusi: "Melatih aturan angkat tangan sebelum berbicara, membiasakan ucapan permisi dan terima kasih, serta memberi teguran halus secara empat mata seusai sesi."
  },
  {
    kode: "rhk1_39",
    judulKasus: "Enggan Menggunakan Sepatu Hitam Sesuai Ketentuan Hari Efektif",
    sumberReferensi: "Penegakan Tata Tertib Sekolah",
    permasalahan: "Siswa lebih memilih memakai sepatu olahraga berwarna mencolok di hari Senin-Kamis karena merasa lebih empuk.",
    solusi: "Memeriksa kondisi alas sepatu hitam siswa apakah kekecilan atau lecet, berkoordinasi untuk penggantian ukuran jika perlu, dan melatih kepatuhan jadwal seragam."
  },
  {
    kode: "rhk1_40",
    judulKasus: "Kebiasaan Mengulur Waktu Saat Persiapan Berangkat Sekolah",
    sumberReferensi: "Manajemen Waktu Pagi di Asrama",
    permasalahan: "Meskipun sudah mandi lebih awal, siswa lambat berpakaian dan berlama-lama bercermin sehingga memicu keterlambatan satu kamar.",
    solusi: "Memasang penanda waktu visual 10 menit sebelum apel pagi dan melatih kerja sama saling mengingatkan antarpenghuni kamar."
  },
  {
    kode: "rhk1_41",
    judulKasus: "Kesulitan Mengatur Kerapian Portofolio Hasil Karya Kelas",
    sumberReferensi: "Pembinaan Keterampilan Administrasi Pribadi",
    permasalahan: "Lembar tugas prakarya dan ulangan yang sudah dinilai guru tercecer di kolong kasur dan terlipat tidak karuan.",
    solusi: "Membagikan map plastik berlabel nama untuk setiap siswa dan mengecek penyimpanan berkas belajar setiap hari Sabtu pagi."
  },
  {
    kode: "rhk1_42",
    judulKasus: "Ragu Memilih Kegiatan Ekstrakurikuler Bakat Minat",
    sumberReferensi: "Pengembangan Potensi Peserta Didik",
    permasalahan: "Siswa berpindah-pindah cabang ekstrakurikuler tiga kali dalam sebulan karena hanya ikut-ikutan pilihan teman akrabnya.",
    solusi: "Menggali ketertarikan alami siswa melalui pengamatan aktivitas waktu luang dan mendampingi siswa bertahan minimal satu semester pada pilihan paling diminati."
  },
  {
    kode: "rhk1_43",
    judulKasus: "Tidak Menjaga Kebersihan Buku Pelajaran Pinjaman Sekolah",
    sumberReferensi: "Tanggung Jawab Barang Inventaris Belajar",
    permasalahan: "Sampul buku paket sekolah robek dan halaman buku terkena tumpahan minuman saat dibaca di ruang santai asrama.",
    solusi: "Melaksanakan kegiatan bersama menyampul buku dengan sampul plastik rapi dan menetapkan aturan bebas minuman di dekat buku pelajaran."
  },
  {
    kode: "rhk1_44",
    judulKasus: "Ketidakhadiran di Kelas Setelah Keluhan Pusing Ringan",
    sumberReferensi: "Koordinasi Layanan Kesehatan dan Akademik",
    permasalahan: "Siswa meminta izin tidak masuk sekolah seharian di UKS/kamar asrama meski suhu tubuh normal setelah diperiksa petugas kesehatan.",
    solusi: "Melakukan pemeriksaan awal bersama petugas kesehatan, menggali kemungkinan adanya masalah pergaulan di kelas, dan mengarahkan siswa mengikuti kelas secara bertahap."
  },
  {
    kode: "rhk1_45",
    judulKasus: "Kurang Aktif Mengikuti Diskusi Kelompok Tugas Proyek",
    sumberReferensi: "Pembelajaran Kolaboratif Siswa Asrama",
    permasalahan: "Saat mengerjakan poster kelompok di aula asrama, siswa hanya duduk memandangi teman-temannya bekerja tanpa menyumbangkan gagasan.",
    solusi: "Memberikan tugas konkret yang sesuai kemampuannya seperti mewarnai judul atau merapikan garis tepi agar siswa merasa kontribusinya berarti."
  },
  {
    kode: "rhk1_46",
    judulKasus: "Bingung Menyiapkan Bahan Presentasi Daring atau Slide Sederhana",
    sumberReferensi: "Literasi Digital Dasar Sekolah Rakyat",
    permasalahan: "Siswa kesulitan menyusun poin ringkas untuk presentasi kelas karena menyalin seluruh paragraf panjang dari buku ke papan atau lembar tugas.",
    solusi: "Membimbing teknik meringkas tiga kalimat utama per topik menggunakan peta pikiran sederhana sebelum siswa tampil di depan kelas."
  },
  {
    kode: "rhk1_47",
    judulKasus: "Kehilangan Fokus Belajar Menjelang Jadwal Pulang Liburan",
    sumberReferensi: "Stabilitas Ritme Belajar Asrama",
    permasalahan: "Tiga hari menjelang libur semester, siswa mulai malas mengikuti jam belajar malam dan sibuk mengemas tas pulang lebih awal.",
    solusi: "Mengemas koper hanya pada sore hari menjelang kepulangan dan mengisi jam belajar malam terakhir dengan kuis refleksi materi secara menyenangkan."
  },
  {
    kode: "rhk1_48",
    judulKasus: "Kesulitan Mengucapkan Kalimat Permohonan Maaf ke Guru",
    sumberReferensi: "Pendidikan Adab Peserta Didik",
    permasalahan: "Setelah lupa mengerjakan tugas kelas, siswa memilih menghindar saat berpapasan dengan guru di lorong sekolah alih-alih mengakui kelalaiannya.",
    solusi: "Melatih kalimat permintaan maaf yang santun dan bertanggung jawab bersama wali asuh lalu mendampingi siswa menemui guru dengan sikap hormat."
  },
  {
    kode: "rhk1_49",
    judulKasus: "Kelelahan Fisik Akibat Jadwal Latihan Tambahan Terlalu Padat",
    sumberReferensi: "Keseimbangan Akademik dan Istirahat Anak",
    permasalahan: "Siswa mengikuti terlalu banyak kegiatan sore sepulang sekolah sehingga tampak lesu dan tidak bertenaga saat belajar malam.",
    solusi: "Meninjau ulang jadwal harian siswa bersama koordinator kesiswaan agar tersedia jeda istirahat siang dan waktu relaksasi minimal satu jam per hari."
  },
  {
    kode: "rhk1_50",
    judulKasus: "Kurang Siap Menghadapi Penilaian Akhir Semester Pertama",
    sumberReferensi: "Pendampingan Evaluasi Belajar Asrama",
    permasalahan: "Menjelang pekan ujian akhir semester, siswa bingung menentukan mata pelajaran mana yang harus dipelajari lebih dulu sehingga merasa kewalahan.",
    solusi: "Membantu menyusun tabel jadwal ulang kaji materi per hari selama dua minggu sebelum ujian dan memantau capaian ringkasan tiap malam."
  }
];

const RHK2_KASUS: RawKasusHarian[] = [
  {
    kode: "rhk2_01",
    judulKasus: "Menolak Makan Sayur dan Lauk Sehat di Ruang Makan",
    sumberReferensi: "Pedoman Gizi Seimbang Anak Asrama",
    permasalahan: "Saat makan siang bersama, siswa menyisihkan seluruh sayur dan hanya makan nasi dengan kerupuk sehingga asupan serat dan vitaminnya kurang.",
    solusi: "Memberikan edukasi manfaat sayur dengan bahasa sederhana, mengajak mencoba porsi kecil terlebih dahulu, dan mengapresiasi keberanian siswa mencicipi menu baru."
  },
  {
    kode: "rhk2_02",
    judulKasus: "Menyisakan Makanan Terlalu Banyak di Piring",
    sumberReferensi: "Pendidikan Adab Makan dan Anti-Mubazir",
    permasalahan: "Siswa mengambil nasi dan lauk dalam jumlah berlebih saat antre prasmanan namun tidak sanggup menghabiskannya.",
    solusi: "Membiasakan aturan mengambil porsi secukupnya dengan prinsip boleh menambah jika masih lapar serta menanamkan rasa syukur atas rezeki makanan."
  },
  {
    kode: "rhk2_03",
    judulKasus: "Pakaian Berserakan di Lantai dan Kolong Tempat Tidur",
    sumberReferensi: "Tata Kelola Kamar Asrama Sekolah Rakyat",
    permasalahan: "Ditemukan tumpukan baju kotor bercampur pakaian bersih di ujung kasur dan kolong ranjang sehingga kamar berbau lembap.",
    solusi: "Membimbing pemilahan baju kotor ke keranjang cucian berventilasi, melatih cara melipat rapi ke dalam lemari, dan melakukan inspeksi kamar rutin."
  },
  {
    kode: "rhk2_04",
    judulKasus: "Lupa Mengangkat Jemuran Pakaian Hingga Malam Hari",
    sumberReferensi: "Pembiasaan Kemandirian Sehari-Hari",
    permasalahan: "Pakaian seragam dan handuk siswa masih tergantung di tali jemuran luar hingga terkena embun malam dan hujan sore.",
    solusi: "Menetapkan pengingat jadwal angkat jemuran bersama setiap pukul 16.30 WIB serta memberi label nama pada setiap jepitan dan gantungan pakaian."
  },
  {
    kode: "rhk2_05",
    judulKasus: "Enggan Mandi Sore Setelah Bermain di Lapangan",
    sumberReferensi: "Perilaku Hidup Bersih dan Sehat Asrama",
    permasalahan: "Siswa langsung berbaring di kasur dengan seragam olahraga yang berkeringat deras dan menolak antre mandi sore.",
    solusi: "Menjelaskan risiko gatal kulit dan jamur akibat keringat menumpuk, mengatur giliran kamar mandi agar antrean tertib, serta memeriksa perlengkapan mandi."
  },
  {
    kode: "rhk2_06",
    judulKasus: "Pakaian Sering Tertukar atau Hilang di Ruang Cuci",
    sumberReferensi: "Sistem Inventaris Barang Pribadi Siswa",
    permasalahan: "Siswa mengeluh kaus dalam dan kaus kakinya hilang setiap habis dicuci karena bentuk dan warnanya sama persis dengan milik teman sekamar.",
    solusi: "Melaksanakan penandaan inisial nama menggunakan spidol kain permanen di kerah atau bagian dalam pakaian serta memisahkan keranjang cuci per kamar."
  },
  {
    kode: "rhk2_07",
    judulKasus: "Kasur Tidak Dirapikan Saat Meninggalkan Kamar Pagi",
    sumberReferensi: "Standar Kebersihan Ruang Tidur Asrama",
    permasalahan: "Setelah bangun pagi, selimut dibiarkan kusut menggumpal dan bantal terjatuh ke lantai tanpa dirapikan sebelum apel sekolah.",
    solusi: "Melatih langkah cepat merapikan tempat tidur dalam 3 menit setelah bangun tidur dan mengadakan penilaian kamar paling rapi setiap pekan."
  },
  {
    kode: "rhk2_08",
    judulKasus: "Lupa Menggosok Gigi Sebelum Tidur Malam",
    sumberReferensi: "Kesehatan Gigi dan Mulut Anak Asrama",
    permasalahan: "Beberapa siswa langsung naik ke ranjang setelah belajar malam tanpa menyikat gigi dan mencuci kaki terlebih dahulu.",
    solusi: "Menyediakan waktu khusus 10 menit sebelum lampu padam untuk antre sikat gigi bersama yang dipantau wali asuh di area wastafel."
  },
  {
    kode: "rhk2_09",
    judulKasus: "Menumpuk Sampah Bungkus Jajanan di Laci Lemari",
    sumberReferensi: "Sanitasi Lingkungan Kamar Tidur",
    permasalahan: "Saat pemeriksaan lemari mingguan ditemukan plastik bekas makanan ringan dan remah roti yang mulai mengundang semut di sudut lemari.",
    solusi: "Membersihkan laci bersama siswa, melarang menyimpan makanan terbuka di dalam lemari pakaian, dan menyediakan tempat sampah tertutup di teras kamar."
  },
  {
    kode: "rhk2_10",
    judulKasus: "Keluhan Gatal Kulit Akibat Handuk Jarang Dijemur",
    sumberReferensi: "Pencegahan Penyakit Menular Asrama",
    permasalahan: "Siswa mengalami biang keringat dan gatal di punggung karena memakai handuk basah yang digulung di dalam tas atau digantung di tempat gelap.",
    solusi: "Mengedukasi kewajiban menjemur handuk di rak terbuka terkena sinar matahari setiap selesai mandi dan memeriksakan kondisi kulit ke petugas kesehatan."
  },
  {
    kode: "rhk2_11",
    judulKasus: "Tidak Mengantre Tertib Saat Pembagian Jatah Makan",
    sumberReferensi: "Etika Ruang Makan Komunal",
    permasalahan: "Siswa menyelak barisan depan di loket pengambilan lauk sehingga memicu protes dan keributan kecil dengan teman lainnya.",
    solusi: "Membiasakan baris satu lajur berdasarkan giliran kamar, menegaskan larangan menyerobot antrean, dan menunjuk petugas piket ruang makan secara bergilir."
  },
  {
    kode: "rhk2_12",
    judulKasus: "Menolak Minum Air Putih Secara Cukup Sepanjang Hari",
    sumberReferensi: "Hidrasi Sehat Anak Sekolah Berasrama",
    permasalahan: "Siswa mengeluh bibir kering dan mudah lelah siang hari karena jarang membawa atau mengisi ulang botol minum air putih.",
    solusi: "Mewajibkan pengisian botol minum pribadi setiap pagi dan sore di galon air minum layak konsumsi serta mengingatkan jeda minum antar kegiatan."
  },
  {
    kode: "rhk2_13",
    judulKasus: "Lupa Mencuci Peralatan Makan Setelah Selesai Makan",
    sumberReferensi: "Kemandirian Kebersihan Diri Anak",
    permasalahan: "Piring dan sendok kotor ditinggalkan begitu saja di meja makan asrama atau ditumpuk di bak cuci hingga berbau.",
    solusi: "Menerapkan aturan satu siswa mencuci piring dan sendoknya masing-masing secara bersih lalu meletakkan rapi di rak pengering sebelum keluar ruang makan."
  },
  {
    kode: "rhk2_14",
    judulKasus: "Mengabaikan Luka Gores Ringan di Kaki Saat Bermain",
    sumberReferensi: "Pertolongan Pertama Lingkungan Asrama",
    permasalahan: "Siswa membiarkan luka lecet di lutut tanpa dibersihkan sehingga mulai memerah dan terasa perih saat malam hari.",
    solusi: "Membimbing pencucian luka dengan air mengalir dan antiseptik di ruang kesehatan asrama serta mengajarkan pentingnya segera melapor bila terluka."
  },
  {
    kode: "rhk2_15",
    judulKasus: "Kesulitan Mencuci Pakaian Dalam Secara Mandiri",
    sumberReferensi: "Keterampilan Bina Diri Anak Asrama",
    permasalahan: "Siswa usia awal belum terbiasa mengucek dan membilas pakaian pribadinya dengan sabun cuci sehingga pakaian masih berbau sabun atau kotor.",
    solusi: "Memberikan demonstrasi praktis cara merendam, mengucek, membilas hingga bersih, dan memeras pakaian di area cuci khusus anak."
  },
  {
    kode: "rhk2_16",
    judulKasus: "Menggunakan Perlengkapan Mandi Milik Teman Tanpa Izin",
    sumberReferensi: "Tata Tertib Kepemilikan Barang Pribadi",
    permasalahan: "Sabun, sampo, dan handuk milik siswa lain dipakai bergantian tanpa izin sehingga memicu pertengkaran dan risiko penularan penyakit kulit.",
    solusi: "Menyediakan keranjang mandi pribadi berlabel nama untuk setiap siswa dan menjelaskan batas pemakaian barang pribadi demi kesehatan bersama."
  },
  {
    kode: "rhk2_17",
    judulKasus: "Kuku Tangan Panjang dan Kotor Menghitam",
    sumberReferensi: "Inspeksi Kebersihan Mingguan Asrama",
    permasalahan: "Saat pemeriksaan rutin hari Jumat pagi ditemukan banyak siswa memiliki kuku tangan panjang dan kotor setelah aktivitas luar ruang.",
    solusi: "Mengadakan gerakan potong kuku bersama setiap hari Jumat pagi dengan pemotong kuku higienis yang dibersihkan sebelum dan sesudah dipakai."
  },
  {
    kode: "rhk2_18",
    judulKasus: "Tidak Menghabiskan Sarapan Pagi Sebelum Ke Sekolah",
    sumberReferensi: "Ketahanan Fisik dan Konsentrasi Pagi",
    permasalahan: "Siswa terburu-buru keluar ruang makan dan baru menyuap tiga sendok sarapan karena takut terlambat apel pagi.",
    solusi: "Memajukan waktu menuju ruang makan sepuluh menit lebih awal dan memastikan seluruh siswa mendapat waktu makan tenang minimal 15 menit."
  },
  {
    kode: "rhk2_19",
    judulKasus: "Membuang Sisa Makanan ke Saluran Air Wastafel",
    sumberReferensi: "Pemeliharaan Sanitasi Ruang Makan",
    permasalahan: "Sisa nasi dan tulang lauk langsung dibuang ke lubang wastafel sehingga saluran pembuangan air mampet dan berbau tidak sedap.",
    solusi: "Menempatkan ember sisa makanan berjarak dekat sebelum bak cuci piring dan membiasakan siswa membuang sisa makanan ke tempat sampah organik lebih dulu."
  },
  {
    kode: "rhk2_20",
    judulKasus: "Enggan Menggunakan Alas Kaki Saat Keluar Kamar",
    sumberReferensi: "Kebiasaan Sehat Lingkungan Asrama",
    permasalahan: "Siswa sering berjalan bertelanjang kaki di halaman berbatu atau kamar mandi umum sehingga telapak kaki kotor terbawa ke atas kasur.",
    solusi: "Menyediakan rak sandal rapi di depan pintu kamar dan mengingatkan keharusan memakai sandal jepit khusus saat menuju kamar mandi atau halaman."
  },
  {
    kode: "rhk2_21",
    judulKasus: "Demam Ringan Mendadak di Malam Hari",
    sumberReferensi: "Prosedur Tanggap Kesehatan Malam Asrama",
    permasalahan: "Siswa mengeluh badan meriang dan menggigil pukul 23.00 WIB saat kondisi asrama sudah sepi.",
    solusi: "Mengukur suhu tubuh dengan termometer, memberikan kompres hangat dan air minum cukup, memindahkan ke ruang rawat sementara, dan berkoordinasi dengan tenaga kesehatan."
  },
  {
    kode: "rhk2_22",
    judulKasus: "Ketidakrapian Penataan Sepatu di Rak Koridor",
    sumberReferensi: "Kerapian Area Publik Asrama",
    permasalahan: "Sepatu sekolah dan sandal berserakan menghalangi pintu masuk kamar hingga menyulitkan teman yang hendak melintas.",
    solusi: "Memberi stiker batas posisi pada setiap tingkat rak sepatu dan menunjuk petugas piket sore merapikan barisan alas kaki."
  },
  {
    kode: "rhk2_23",
    judulKasus: "Penolakan Minum Obat Sesuai Resep Petugas Kesehatan",
    sumberReferensi: "Pendampingan Pemulihan Kesehatan Anak",
    permasalahan: "Siswa menyembunyikan tablet vitamin atau obat sirup di bawah bantal karena merasa rasanya pahit.",
    solusi: "Mendampingi langsung siswa saat jadwal minum obat sesudah makan dengan air manis hangat atau buah pencuci mulut dan mencatat pada kartu pantau kesehatan."
  },
  {
    kode: "rhk2_24",
    judulKasus: "Pintu Kamar Mandi Tidak Ditutup Rapat dan Kran Air Lupa Dimatikan",
    sumberReferensi: "Hemat Energi dan Air di Asrama",
    permasalahan: "Air bak mandi meluap membasahi selasar karena siswa meninggalkan kamar mandi dalam keadaan kran masih terbuka.",
    solusi: "Memasang stiker pengingat hemat air di dekat pintu kamar mandi dan melatih petugas piket kamar mengecek kondisi kran setelah jam mandi selesai."
  },
  {
    kode: "rhk2_25",
    judulKasus: "Menunda Penggantian Sprei Tempat Tidur Lebih dari Dua Minggu",
    sumberReferensi: "Kebersihan Tempat Tidur Asrama",
    permasalahan: "Sprei kasur siswa tampak kusam, berdebu, dan berbau apek karena belum dicuci berpekan-pekan.",
    solusi: "Menetapkan hari Sabtu pekan ganjil dan genap sebagai jadwal wajib penggantian dan pencucian sprei serta menjemur bantal secara serentak."
  },
  {
    kode: "rhk2_26",
    judulKasus: "Alergi Makanan Laut Saat Menu Lauk Ikan Disajikan",
    sumberReferensi: "Keamanan Pangan dan Alergi Siswa",
    permasalahan: "Setelah makan malam berbahan ikan laut tertentu, muncul ruam gatal ringan di leher siswa yang ternyata memiliki riwayat alergi.",
    solusi: "Segera melaporkan kondisi ke petugas kesehatan dan dapur asrama untuk pencatatan daftar pantangan makan siswa serta menyiapkan lauk pengganti aman."
  },
  {
    kode: "rhk2_27",
    judulKasus: "Menggunakan Pakaian Lembap Saat Beraktivitas",
    sumberReferensi: "Pencegahan Masuk Angin dan Penyakit Kulit",
    permasalahan: "Karena pakaian kering habis terpakai, siswa nekat mengenakan kaus setengah basah dari jemuran saat kegiatan sore.",
    solusi: "Mengatur siklus cuci pakaian dua hari sekali agar stok baju kering selalu tersedia serta meminjamkan pakaian cadangan asrama sementara."
  },
  {
    kode: "rhk2_28",
    judulKasus: "Kebiasaan Mengorek Makanan dengan Tangan Sebelum Cuci Tangan",
    sumberReferensi: "Edukasi Cuci Tangan Pakai Sabun",
    permasalahan: "Siswa langsung duduk mengambil lauk atau camilan selepas bermain tanah tanpa mencuci tangan terlebih dahulu.",
    solusi: "Mewajibkan seluruh siswa mencuci tangan dengan sabun di wastafel pintu masuk ruang makan sebelum mengambil nampan makan."
  },
  {
    kode: "rhk2_29",
    judulKasus: "Menolak Olahraga Pagi Karena Alasan Badan Lemas",
    sumberReferensi: "Pemantauan Kebugaran Anak Asrama",
    permasalahan: "Siswa duduk di pinggir lapangan setiap kegiatan olahraga pagi akhir pekan dan enggan ikut peregangan ringan.",
    solusi: "Memastikan apakah ada keluhan kesehatan serius atau sekadar kurang tidur, lalu melibatkan siswa secara bertahap dimulai dari jalan santai."
  },
  {
    kode: "rhk2_30",
    judulKasus: "Rambut Tidak Terawat dan Muncul Kutu Rambut di Kamar",
    sumberReferensi: "Kesehatan Rambut dan Kebersihan Kolektif",
    permasalahan: "Ditemukan keluhan gatal berulang di kepala beberapa siswa satu kamar akibat penularan kutu rambut dan pemakaian sisir bersama.",
    solusi: "Melakukan pemeriksaan rambut seluruh penghuni kamar bersama petugas kesehatan, memberikan penanganan sampo khusus, dan melarang pinjam-meminjam sisir maupun kerudung."
  },
  {
    kode: "rhk2_31",
    judulKasus: "Kesulitan Mengelola Uang Saku Mingguan untuk Kebutuhan Pribadi",
    sumberReferensi: "Literasi Pengelolaan Kebutuhan Diri",
    permasalahan: "Siswa menghabiskan seluruh jatah uang sakunya pada hari pertama untuk jajanan manis sehingga kehabisan uang saat butuh membeli perlengkapan tulis.",
    solusi: "Membimbing siswa membagi kebutuhan mingguan ke dalam amplop tabungan kecil dan mencatat pengeluaran sederhana bersama wali asuh."
  },
  {
    kode: "rhk2_32",
    judulKasus: "Lupa Mematikan Kipas Angin dan Lampu Kamar Siang Hari",
    sumberReferensi: "Tata Tertib Kelistrikan Asrama",
    permasalahan: "Saat seluruh penghuni berangkat ke sekolah, lampu kamar dan kipas angin sering ditemukan masih menyala sepanjang siang.",
    solusi: "Menunjuk anggota piket harian sebagai pemeriksa sakelar terakhir sebelum mengunci pintu kamar pagi hari."
  },
  {
    kode: "rhk2_33",
    judulKasus: "Sembelit Akibat Kurang Bergerak dan Kurang Konsumsi Buah",
    sumberReferensi: "Pemantauan Pencernaan Anak Asrama",
    permasalahan: "Siswa mengeluh sakit perut bagian bawah dan sulit buang air besar selama tiga hari karena menolak makan buah pepaya dan pisang.",
    solusi: "Memberikan asupan air hangat, memotivasi konsumsi buah potong yang manis dan lembut, serta mengonsultasikan kondisi ke petugas kesehatan asrama."
  },
  {
    kode: "rhk2_34",
    judulKasus: "Menumpuk Tas Sekolah di Atas Kasur yang Baru Dirapikan",
    sumberReferensi: "Penataan Ruang Pribadi Siswa",
    permasalahan: "Sepulang sekolah, tas yang penuh debu diletakkan langsung di atas bantal dan selimut sehingga sprei cepat kotor.",
    solusi: "Menyediakan gantungan atau rak khusus tas sekolah di samping lemari masing-masing dan membiasakan melepas sepatu serta menaruh tas di rak lebih dulu."
  },
  {
    kode: "rhk2_35",
    judulKasus: "Tidak Menjaga Kebersihan Toilet Setelah Menggunakan",
    sumberReferensi: "Etika Penggunaan Fasilitas Bersama",
    permasalahan: "Ditemukan lantai toilet asrama licin dan tidak disiram bersih setelah dipakai siswa pada jam padat pagi.",
    solusi: "Memasang panduan singkat tata cara menyiram dan membersihkan bekas pakai di balik pintu kamar mandi serta menjadwalkan piket kontrol antar kamar."
  },
  {
    kode: "rhk2_36",
    judulKasus: "Menyimpan Makanan Basah Basi di Bawah Ranjang",
    sumberReferensi: "Pengawasan Keamanan Pangan Siswa",
    permasalahan: "Siswa menyembunyikan sisa nasi kotak kegiatan luar untuk dimakan malam hari hingga berbau basi dan berisiko menyebabkan sakit perut.",
    solusi: "Menjelaskan bahaya keracunan makanan basi secara ramah dan mengatur agar konsumsi makanan dihabiskan di ruang makan dalam batas waktu aman."
  },
  {
    kode: "rhk2_37",
    judulKasus: "Sakit Gigi Mendadak Akibat Konsumsi Manis Berlebih",
    sumberReferensi: "Kesehatan Siswa dan Kontrol Konsumsi Gula",
    permasalahan: "Siswa memegang pipinya sambil menangis malam hari karena gigi berlubang nyeri setelah makan permen menjelang tidur.",
    solusi: "Memberikan pertolongan awal kumur air garam hangat sesuai arahan petugas kesehatan dan menjadwalkan pemeriksaan ke puskesmas/dokter gigi keesokan hari."
  },
  {
    kode: "rhk2_38",
    judulKasus: "Mengabaikan Jadwal Jemur Kasur Berkala di Halaman",
    sumberReferensi: "Perawatan Sarana Tidur Asrama",
    permasalahan: "Beberapa kamar enggan menurunkan kasur busa saat kerja bakti penjemuran bulanan sehingga kasur terasa pengap.",
    solusi: "Mengatur kegiatan gotong royong penjemuran kasur per blok kamar dengan pembagian tugas angkat ringan secara bersama-sama."
  },
  {
    kode: "rhk2_39",
    judulKasus: "Kurang Tertib Mengenakan Pakaian Sopan di Area Terbuka Asrama",
    sumberReferensi: "Adab Berpakaian di Lingkungan Berasrama",
    permasalahan: "Siswa kerap berjalan keluar menuju teras kamar atau ruang makan hanya dengan celana sangat pendek atau kaus singlet.",
    solusi: "Menetapkan aturan pakaian santai yang tetap rapi dan menutup aurat/sopan ketika keluar dari area kamar tidur."
  },
  {
    kode: "rhk2_40",
    judulKasus: "Kehilangan Barang Pribadi Akibat Lemari Tidak Dikunci",
    sumberReferensi: "Keamanan Barang Pribadi Warga Asrama",
    permasalahan: "Siswa sering meninggalkan gembok lemari terbuka tanpa dikunci saat bermain di lapangan sehingga barang kecilnya berpindah tangan.",
    solusi: "Membiasakan siswa mengunci lemari setiap hendak meninggalkan kamar dan menyimpan kunci cadangan bersama wali asuh untuk kondisi darurat."
  },
  {
    kode: "rhk2_41",
    judulKasus: "Menolak Tidur Siang Saat Kondisi Badan Kelelahan",
    sumberReferensi: "Manajemen Istirahat Siswa Usia Dini/SD",
    permasalahan: "Siswa usia awal terus berlarian di lorong pada jam istirahat siang sehingga sore harinya rewel dan mudah menangis.",
    solusi: "Menciptakan suasana kamar tenang dengan mematikan lampu utama selama 45 menit selepas makan siang dan membacakan cerita pengantar istirahat."
  },
  {
    kode: "rhk2_42",
    judulKasus: "Penggunaan Deterjen Berlebihan Saat Mencuci Seragam",
    sumberReferensi: "Keterampilan Hidup Mandiri Anak Asrama",
    permasalahan: "Siswa menuangkan hampir setengah bungkus deterjen untuk mencuci dua potong baju hingga sulit dibilas bersih dan menyebabkan kulit tangan kering.",
    solusi: "Memberikan takaran tutup botol deterjen yang tepat untuk satu ember cucian dan mendampingi langsung praktik mencuci pada akhir pekan."
  },
  {
    kode: "rhk2_43",
    judulKasus: "Mimisan Ringan Saat Cuaca Terik di Lapangan",
    sumberReferensi: "Penanganan Kesehatan Harian Anak",
    permasalahan: "Siswa mengalami mimisan ringan setelah beraktivitas fisik di tengah terik matahari siang dan tampak panik melihat darah.",
    solusi: "Menenangkan siswa, mendudukkan dengan posisi kepala sedikit condong ke depan, menekan lembut pangkal hidung 10 menit, dan memeriksakan ke unit kesehatan."
  },
  {
    kode: "rhk2_44",
    judulKasus: "Enggan Memakan Buah Potong Saat Pembagian Kudapan Sore",
    sumberReferensi: "Pembiasaan Pola Makan Sehat Anak",
    permasalahan: "Siswa membuang jatah buah semangka atau pisang sore hari dan meminta ganti camilan kemasan.",
    solusi: "Melibatkan siswa menyiapkan buah potong segar secara menarik di ruang makan dan menjelaskan manfaat vitamin bagi kebugaran bermain."
  },
  {
    kode: "rhk2_45",
    judulKasus: "Lupa Membawa Jaket Saat Kegiatan Malam di Udara Dingin",
    sumberReferensi: "Perawatan Diri Terhadap Perubahan Cuaca",
    permasalahan: "Pada malam berangin, siswa mengikuti kegiatan luar gedung hanya mengenakan kaus tipis hingga menggigil kedinginan.",
    solusi: "Memeriksa kesiapan pakaian hangat sebelum kegiatan malam dimulai dan membiasakan kewaspadaan cuaca harian."
  },
  {
    kode: "rhk2_46",
    judulKasus: "Kamar Mandi Bau Akibat Sabun Batangan Ditinggal di Lantai",
    sumberReferensi: "Kebersihan Kamar Mandi Bersama",
    permasalahan: "Sisa sabun licin tertinggal di lantai saluran air dan membuat beberapa siswa hampir terpeleset saat mandi pagi.",
    solusi: "Menyediakan wadah sabun berlubang di tiap bilik dan mewajibkan penyiraman lantai bersih sebelum keluar dari kamar mandi."
  },
  {
    kode: "rhk2_47",
    judulKasus: "Kebiasaan Menggigit Kuku Saat Merasa Bosan atau Cemas",
    sumberReferensi: "Perilaku Kebersihan dan Pengelolaan Stres",
    permasalahan: "Wali asuh mendapati siswa sering menggigit ujung jarinya saat duduk menunggu giliran makan atau menonton tayangan edukasi.",
    solusi: "Mengingatkan dengan sentuhan ramah tanpa mempermalukan, menjaga kuku tetap pendek bersih, serta menggali apakah ada rasa cemas yang dipendam."
  },
  {
    kode: "rhk2_48",
    judulKasus: "Tidak Menjaga Kebersihan Meja Makan Setelah Menumpahkan Kuah",
    sumberReferensi: "Tanggung Jawab Ruang Publik Asrama",
    permasalahan: "Kuah sayur yang tumpah di meja dibiarkan begitu saja hingga mengotori seragam teman yang duduk di sesi makan berikutnya.",
    solusi: "Menyediakan lap meja bersih di setiap sudut ruang makan dan melatih tanggung jawab langsung membersihkan tumpahan sendiri."
  },
  {
    kode: "rhk2_49",
    judulKasus: "Pusing Akibat Terlalu Lama Menatap Layar Saat Jam Bebas",
    sumberReferensi: "Pengaturan Penggunaan Layar di Asrama",
    permasalahan: "Saat jadwal penggunaan komputer atau televisi asrama dibuka akhir pekan, siswa enggan beranjak hingga matanya merah dan kepala berat.",
    solusi: "Menerapkan batasan waktu layar maksimal 45 menit bergantian dengan aktivitas fisik ringan di halaman terbuka."
  },
  {
    kode: "rhk2_50",
    judulKasus: "Kesulitan Beradaptasi dengan Menu Lauk Sederhana Asrama",
    sumberReferensi: "Syukur dan Kemandirian Kehidupan Asrama",
    permasalahan: "Siswa terbiasa makan makanan cepat saji di rumah sehingga mengeluh dan enggan menyentuh lauk tahu, tempe, serta tumis sayuran di asrama.",
    solusi: "Berdialog hangat mengenai kesetaraan hidup bersama di asrama, mengajak makan bersama satu meja dengan wali asuh, dan memantau pemenuhan kalori harian."
  }
];

const RHK3_KASUS: RawKasusHarian[] = [
  {
    kode: "rhk3_01",
    judulKasus: "Menunda Shalat Subuh Berjamaah Saat Panggilan Muazin",
    sumberReferensi: "Pembinaan Ibadah Harian Asrama",
    permasalahan: "Siswa masih bergelung dalam selimut saat teman sekamarnya sudah berjalan menuju musala untuk menunaikan shalat subuh berjamaah.",
    solusi: "Membangunkan dengan lembut sebelum waktu subuh tiba, membimbing wudu bersama dengan air hangat bila cuaca dingin, dan memberi teladan hadir paling awal."
  },
  {
    kode: "rhk3_02",
    judulKasus: "Bercanda dan Mengobrol Saat Berada di Saf Shalat",
    sumberReferensi: "Adab Beribadah di Masjid/Musala Sekolah",
    permasalahan: "Ketika doa bersama dan shalat berjamaah berlangsung, dua siswa di saf belakang saling menyenggol bahu dan tertawa tertahan.",
    solusi: "Mengatur posisi berdiri agar dipisahkan oleh wali asuh atau kakak pembina serta menjelaskan adab menjaga kekhusyukan di rumah ibadah."
  },
  {
    kode: "rhk3_03",
    judulKasus: "Berbicara Kasar dan Memaki Saat Emosi Memuncak",
    sumberReferensi: "Pendidikan Akhlak dan Sopan Santun Bicara",
    permasalahan: "Saat kalah dalam permainan futsal sore, siswa melontarkan kata-kata makian kasar kepada teman satu timnya.",
    solusi: "Menghentikan permainan sejenak untuk pendinginan emosi, mengajak meminta maaf secara jantan, dan melatih kosakata pengganti yang santun saat kecewa."
  },
  {
    kode: "rhk3_04",
    judulKasus: "Lupa Membaca Doa Sebelum dan Sesudah Makan",
    sumberReferensi: "Pembiasaan Spiritual Sehari-Hari",
    permasalahan: "Siswa langsung menyuap makanan begitu duduk di ruang makan tanpa menunggu aba-aba doa bersama.",
    solusi: "Menjadikan pembacaan doa makan dipimpin bergilir oleh tiap kamar sebelum seluruh penghuni mulai makan secara serentak."
  },
  {
    kode: "rhk3_05",
    judulKasus: "Enggan Mengikuti Kegiatan Mengaji atau Pembinaan Rohani Sore",
    sumberReferensi: "Kurikulum Karakter Keagamaan Asrama",
    permasalahan: "Siswa bersembunyi di belakang kamar mandi atau beralasan capek agar tidak mengikuti halaqah mengaji selepas asar.",
    solusi: "Menggali kendala bacaan yang dirasakan siswa, memasukkannya pada kelompok pendampingan yang sabar dan hangat, serta menyisipkan kisah keteladanan inspiratif."
  },
  {
    kode: "rhk3_06",
    judulKasus: "Tidak Menyapa atau Memberi Salam Saat Berpapasan dengan Guru",
    sumberReferensi: "Budaya 5S (Senyum Salam Sapa Sopan Santun)",
    permasalahan: "Siswa menunduk atau langsung berjalan cepat melewati guru dan petugas asrama tanpa menyapa maupun mengangguk hormat.",
    solusi: "Membiasakan praktik langsung 5S setiap pagi saat keluar kamar dan mengapresiasi setiap siswa yang menyapa hangat warga sekolah."
  },
  {
    kode: "rhk3_07",
    judulKasus: "Perlengkapan Ibadah Kotor dan Ditinggalkan Sembarangan",
    sumberReferensi: "Penghormatan Sarana Ibadah Pribadi",
    permasalahan: "Sarung, mukena, dan sajadah siswa diletakkan menumpuk di lantai musala tanpa dilipat setelah selesai shalat.",
    solusi: "Menyediakan loker atau gantungan perlengkapan ibadah berlabel nama dan mengecek kerapian lipatan sebelum meninggalkan musala."
  },
  {
    kode: "rhk3_08",
    judulKasus: "Berbohong Untuk Menghindari Sanksi Keterlambatan",
    sumberReferensi: "Penanaman Nilai Kejujuran Anak Asrama",
    permasalahan: "Siswa mengaku sudah izin sakit kepada guru kelas padahal dirinya tertinggal di kamar asrama karena ketiduran.",
    solusi: "Menyelesaikan masalah secara tenang tanpa hukuman fisik yang memicu ketakutan, menegaskan bahwa berkata jujur lebih dihargai daripada alasan palsu."
  },
  {
    kode: "rhk3_09",
    judulKasus: "Mengganggu Teman yang Sedang Menjalankan Ibadah",
    sumberReferensi: "Toleransi dan Ketertiban Ruang Ibadah",
    permasalahan: "Siswa yang belum mendapat giliran atau berbeda keyakinan berteriak di teras dekat ruang doa saat teman lain sedang beribadah khidmat.",
    solusi: "Menanamkan sikap saling menghormati waktu ibadah setiap warga asrama dan mengalihkan aktivitas bermain ke lapangan terbuka."
  },
  {
    kode: "rhk3_10",
    judulKasus: "Kesulitan Mengakui Kesalahan Saat Merusak Barang Teman",
    sumberReferensi: "Pembinaan Tanggung Jawab Moral",
    permasalahan: "Gelas minum milik teman pecah tersenggol, namun siswa melempar tuduhan ke anak lain karena takut dimarahi.",
    solusi: "Memfasilitasi pertemuan jujur empat mata, menekankan nilai keberanian mengakui kekhilafan, dan membimbing cara bertanggung jawab memperbaiki keadaan."
  },
  {
    kode: "rhk3_11",
    judulKasus: "Tidak Menghormati Petugas Kebersihan dan Dapur Asrama",
    sumberReferensi: "Pendidikan Kesetaraan dan Adab Sosial",
    permasalahan: "Siswa memerintah petugas dapur dengan nada tinggi dan mengotori lantai yang baru saja dipel petugas kebersihan.",
    solusi: "Mengajak siswa menyampaikan terima kasih secara langsung kepada pekerja dapur dan kebersihan serta mewajibkan melepas alas kaki saat lantai masih basah."
  },
  {
    kode: "rhk3_12",
    judulKasus: "Enggan Meminta Tolong dan Terima Kasih dengan Santun",
    sumberReferensi: "Pembiasaan Tiga Kata Ajaib (Maaf, Tolong, Terima Kasih)",
    permasalahan: "Saat meminta bantuan mengambilkan barang, siswa hanya berteriak memanggil teman dengan nada perintah tanpa kata tolong.",
    solusi: "Menerapkan permainan pembiasaan tiga kata ajaib di ruang makan dan kamar serta memberi umpan balik positif langsung ketika siswa berbicara santun."
  },
  {
    kode: "rhk3_13",
    judulKasus: "Kurang Tertib Antre Mengambil Air Wudu Sebelum Shalat",
    sumberReferensi: "Adab Kebersihan dan Ketertiban Ibadah",
    permasalahan: "Siswa saling mencipratkan air di tempat wudu sehingga pakaian teman sekamarnya basah menjelang masuk saf.",
    solusi: "Menempatkan wali asuh di area wudu saat waktu padat dan mengajarkan adab berwudu hemat air serta tenang."
  },
  {
    kode: "rhk3_14",
    judulKasus: "Mengolok-olok Logat Daerah atau Latar Belakang Keluarga Teman",
    sumberReferensi: "Kebhinekaan dan Empati Sosial Asrama",
    permasalahan: "Siswa menirukan dialek bahasa daerah teman barunya di ruang makan hingga membuat teman tersebut malu dan murung.",
    solusi: "Menjelaskan bahwa keragaman suku dan daerah di Sekolah Rakyat adalah kekayaan bersama serta mengajak siswa saling bertukar cerita budaya asal."
  },
  {
    kode: "rhk3_15",
    judulKasus: "Mengabaikan Waktu Doa Malam Bersama Sebelum Tidur",
    sumberReferensi: "Refleksi Harian dan Pembinaan Rohani",
    permasalahan: "Saat seluruh penghuni kamar berkumpul melakukan refleksi dan doa malam, siswa tetap sibuk memainkan tali sepatu atau berbaring membelakangi.",
    solusi: "Memberikan peran bergilir kepada siswa sebagai pemimpin doa malam agar merasa dilibatkan dan dihargai di dalam kamarnya."
  },
  {
    kode: "rhk3_16",
    judulKasus: "Mengambil Buah atau Jatah Makanan Teman Tanpa Izin",
    sumberReferensi: "Amanah dan Penghormatan Hak Milik",
    permasalahan: "Jatah susu atau kue sore teman yang dititipkan di meja kamar hilang dimakan oleh penghuni lain tanpa pemberitahuan.",
    solusi: "Menyelesaikan secara kekeluargaan dengan refleksi tentang amanah, mengganti hak teman dengan tertib, dan melatih kebiasaan meminta izin."
  },
  {
    kode: "rhk3_17",
    judulKasus: "Bersikap Acuh Tak Acuh Saat Ada Teman Jatuh atau Sakit",
    sumberReferensi: "Penumbuhan Rasa Empati dan Kepedulian",
    permasalahan: "Ketika teman sekamarnya terpeleset di teras, beberapa siswa justru tertawa menonton tanpa menolong membangunkan.",
    solusi: "Menghentikan tawa dengan teguran mendidik, mendemonstrasikan cara menolong yang cepat, dan mendiskusikan dampak luka perasaan akibat ditertawakan."
  },
  {
    kode: "rhk3_18",
    judulKasus: "Enggan Berbagi Ruang atau Permainan dengan Siswa Baru",
    sumberReferensi: "Akhlak Menyambut Tamu dan Kawan Baru",
    permasalahan: "Siswa lama menguasai seluruh meja tenis atau bola asrama dan menolak memberi giliran kepada siswa pindahan baru.",
    solusi: "Menetapkan aturan main bergantian maksimal 15 menit per pasang dan menugaskan siswa lama menjadi pendamping adaptasi bagi warga baru."
  },
  {
    kode: "rhk3_19",
    judulKasus: "Menjawab Nasihat Wali Asuh dengan Nada Membantah",
    sumberReferensi: "Adab Komunikasi Anak kepada Orang Lebih Tua",
    permasalahan: "Saat diingatkan agar menurunkan volume suara pada malam hari, siswa menjawab dengan nada tinggi dan menggerutu keras.",
    solusi: "Menunggu situasi mereda, lalu berdialog empat mata tentang cara menyampaikan pendapat atau keberatan secara tenang dan tetap hormat."
  },
  {
    kode: "rhk3_20",
    judulKasus: "Melewatkan Shalat Ashar Karena Terlalu Asyik Bermain Bola",
    sumberReferensi: "Keseimbangan Waktu Bermain dan Ibadah",
    permasalahan: "Ketika azan asar berkumandang, pertandingan bola tetap berlanjut hingga waktu magrib hampir tiba.",
    solusi: "Menetapkan aturan menghentikan seluruh aktivitas lapangan 10 menit sebelum waktu ibadah sehingga seluruh pemain memiliki waktu mandi dan persiapan."
  },
  {
    kode: "rhk3_21",
    judulKasus: "Merasa Paling Benar dan Sulit Menerima Masukan Teman",
    sumberReferensi: "Kerendahan Hati dalam Pergaulan Asrama",
    permasalahan: "Dalam diskusi piket kamar, siswa bersikeras mempertahankan pendapatnya dan marah bila idenya tidak dipilih mayoritas.",
    solusi: "Melatih praktik musyawarah kamar yang adil serta memberi pemahaman bahwa menerima masukan bukan tanda kekalahan."
  },
  {
    kode: "rhk3_22",
    judulKasus: "Tidak Menjaga Kebersihan Kitab Suci dan Buku Keagamaan",
    sumberReferensi: "Adab Terhadap Ilmu dan Kitab Suci",
    permasalahan: "Al-Qur'an dan buku doa diletakkan di lantai sejajar alas kaki atau ditindih tas sekolah di rak kamar.",
    solusi: "Menyediakan rak khusus bagian atas yang bersih di kamar dan musala serta membiasakan meletakkan buku ibadah di tempat terhormat."
  },
  {
    kode: "rhk3_23",
    judulKasus: "Memiliki Sikap Pilih-Pilih Teman Berdasarkan Kemampuan Materi",
    sumberReferensi: "Nilai Persaudaraan Sosial Sekolah Rakyat",
    permasalahan: "Siswa membanggakan perlengkapan baru dari rumah dan meremehkan perlengkapan sederhana milik temannya.",
    solusi: "Menyelenggarakan sesi berbagi cerita rasa syukur dan membiasakan pemakaian perlengkapan standar seragam asrama agar tercipta kesetaraan."
  },
  {
    kode: "rhk3_24",
    judulKasus: "Kesulitan Menghafal Bacaan Doa Harian Wajib",
    sumberReferensi: "Pendampingan Praktik Ibadah Harian",
    permasalahan: "Siswa tampak menunduk diam saat membaca doa harian bersama karena belum hafal urutannya dan malu ketahuan teman.",
    solusi: "Memberikan pendampingan khusus secara privat 10 menit sehabis magrib menggunakan kartu doa bergambar hingga hafal lancar."
  },
  {
    kode: "rhk3_25",
    judulKasus: "Tidak Jujur Mengaku Telah Melaksanakan Piket Kebersihan",
    sumberReferensi: "Integritas Pelaksanaan Amanah Harian",
    permasalahan: "Siswa mencentang daftar cek piket kamar sudah selesai padahal lantai kamar belum disapu.",
    solusi: "Melakukan verifikasi bersama ketua kamar dan wali asuh serta mengajarkan bahwa amanah yang dikerjakan sungguh-sungguh membentuk kehormatan diri."
  },
  {
    kode: "rhk3_26",
    judulKasus: "Makan dan Minum Sambil Berdiri atau Berjalan di Selasar",
    sumberReferensi: "Adab Makan Minum Lingkungan Berasrama",
    permasalahan: "Siswa membawa gelas minuman atau roti sambil berjalan-jalan di koridor sekolah dan kamar.",
    solusi: "Mengingatkan kebiasaan duduk tenang saat makan dan minum di area yang ditentukan demi kesopanan serta mencegah tersedak atau tumpah."
  },
  {
    kode: "rhk3_27",
    judulKasus: "Mengganggu Ketenangan Doa Lintas Agama di Ruang Pembinaan",
    sumberReferensi: "Pendidikan Toleransi Beragama Anak",
    permasalahan: "Siswa tertawa melihat tata cara doa teman berbeda keyakinan saat kegiatan pembinaan kerohanian serentak.",
    solusi: "Memberikan pembinaan khusus mengenai nilai Pancasila sila pertama dan memisahkan ruang doa bila diperlukan tanpa mengurangi rasa saling menghormati."
  },
  {
    kode: "rhk3_28",
    judulKasus: "Membiasakan Diri Menepati Janji Pengembalian Barang Pinjaman",
    sumberReferensi: "Akhlak Amanah Dalam Kehidupan Sehari-Hari",
    permasalahan: "Siswa meminjam gunting, pulpen, atau alat olahraga milik asrama dan membiarkannya terbengkalai di kolong kasur hingga dicari banyak orang.",
    solusi: "Menerapkan buku catat pinjam barang sederhana dan melatih tanggung jawab mengembalikan dalam kondisi utuh sebelum pukul 20.00 WIB."
  },
  {
    kode: "rhk3_29",
    judulKasus: "Sikap Terlalu Berlebihan Dalam Bercanda Fisik",
    sumberReferensi: "Batas Kesopanan Pergaulan Sebaya",
    permasalahan: "Candaan menepuk kepala atau menarik celana teman di selasar nyaris memicu perkelahian karena membuat korban malu dan kesal.",
    solusi: "Menetapkan aturan batas sentuhan tubuh yang sopan serta mengarahkan candaan menjadi permainan tim yang sehat dan saling menghargai."
  },
  {
    kode: "rhk3_30",
    judulKasus: "Kurang Sabar Mendengarkan Ceramah atau Pengarahan Singkat",
    sumberReferensi: "Etika Majelis dan Adab Menyimak",
    permasalahan: "Baru lima menit pengarahan wali asuh berjalan, siswa sudah berbisik dengan teman sebelah dan memainkan botol air.",
    solusi: "Menjaga durasi arahan tetap ringkas padat sekitar 7 menit dan melibatkan siswa menjawab satu pertanyaan kunci di akhir sesi."
  },
  {
    kode: "rhk3_31",
    judulKasus: "Enggan Menyantuni atau Membantu Teman yang Kesulitan Fisik",
    sumberReferensi: "Penguatan Sikap Dermawan dan Gotong Royong",
    permasalahan: "Ketika teman membawa ember berat atau sakit kaki, siswa yang sehat di dekatnya hanya lewat tanpa menawarkan bantuan.",
    solusi: "Membentuk budaya tolong-menolong antarkamar dengan mengapresiasi secara terbuka tindakan kebaikan spontan yang dilakukan siswa setiap pekan."
  },
  {
    kode: "rhk3_32",
    judulKasus: "Keluhan Merasa Diperlakukan Tidak Adil dalam Pembagian Jadwal Muazin",
    sumberReferensi: "Keadilan Peran Ibadah Asrama",
    permasalahan: "Siswa kecewa karena merasa namanya jarang dipilih sebagai petugas azan atau pembaca doa harian.",
    solusi: "Membuat daftar giliran petugas ibadah secara terbuka di papan musala dan memberi kesempatan latihan suara bersama terlebih dahulu."
  },
  {
    kode: "rhk3_33",
    judulKasus: "Mengabaikan Ucapan Salam Orang Tua saat Sambung Telepon",
    sumberReferensi: "Adab Berbakti Kepada Orang Tua dari Jauh",
    permasalahan: "Saat jadwal menelepon keluarga akhir pekan, siswa berbicara terburu-buru dengan nada ketus hanya meminta kiriman barang tanpa menanyakan kabar.",
    solusi: "Membimbing etika menyapa, menanyakan kesehatan orang tua, serta mengucapkan terima kasih sebelum menutup percakapan telepon."
  },
  {
    kode: "rhk3_34",
    judulKasus: "Membuang Sampah Sembarangan Meski Tempat Sampah Dekat",
    sumberReferensi: "Kebersihan Sebagai Wujud Keimanan",
    permasalahan: "Bungkus tisu dan sisa kertas dijatuhkan di teras musala padahal tong sampah hanya berjarak tiga langkah.",
    solusi: "Menerapkan gerakan ambil satu sampah tiap melewati selasar dan menanamkan kesadaran bahwa menjaga kebersihan adalah bagian dari akhlak terpuji."
  },
  {
    kode: "rhk3_35",
    judulKasus: "Mudah Mengeluh dan Mengumpat Saat Jadwal Piket Berat",
    sumberReferensi: "Pembinaan Kesabaran dan Keikhlasan Bekerja",
    permasalahan: "Saat mendapat giliran menyapu halaman asrama selepas hujan, siswa terus mengomel sepanjang kerja bakti berlangsung.",
    solusi: "Mendampingi langsung sambil ikut memegang sapu bersama siswa serta menanamkan nilai berkah dari bekerja bakti untuk kenyamanan bersama."
  },
  {
    kode: "rhk3_36",
    judulKasus: "Menyembunyikan Perasaan Sedih Melalui Sikap Keras Kepala",
    sumberReferensi: "Konseling Akhlak dan Keseimbangan Batin",
    permasalahan: "Siswa mendadak menolak semua ajakan ibadah berjamaah dan membentak temannya karena sebenarnya sedang rindu berat pada neneknya di kampung.",
    solusi: "Membuka ruang curhat aman secara personal bersama wali asuh dan memfasilitasi doa khusus bersama untuk kesehatan keluarga di rumah."
  },
  {
    kode: "rhk3_37",
    judulKasus: "Tidak Menjaga Posisi Aurat Saat Ganti Pakaian di Kamar Bersama",
    sumberReferensi: "Pendidikan Adab Privasi dan Malu Anak",
    permasalahan: "Siswa masih sering berganti pakaian secara terbuka di tengah kamar tanpa memperhatikan privasi diri dan kenyamanan teman.",
    solusi: "Mengatur penggunaan bilik ganti atau area tirai tertutup di kamar serta menanamkan kesadaran menjaga kehormatan tubuh sejak dini."
  },
  {
    kode: "rhk3_38",
    judulKasus: "Membesar-besarkan Kesalahan Kecil Teman di Depan Umum",
    sumberReferensi: "Adab Menasihati Tanpa Mempermalukan",
    permasalahan: "Ketika teman salah melafalkan bacaan atau menjatuhkan sendok, siswa langsung berteriak mempermalukannya di depan satu ruang makan.",
    solusi: "Mengajarkan cara mengingatkan teman dengan berbisik pelan atau menolong diam-diam tanpa menjatuhkan harga diri teman."
  },
  {
    kode: "rhk3_39",
    judulKasus: "Tidak Khidmat Saat Menyanyikan Lagu Kebangsaan dan Doa Pembuka",
    sumberReferensi: "Kesungguhan Sikap Dalam Kegiatan Formal",
    permasalahan: "Siswa berdiri membungkuk, memasukkan tangan ke saku celana, dan melihat ke sekeliling saat kegiatan formal dimulai.",
    solusi: "Melatih sikap sempurna yang tegak, pandangan lurus ke depan, serta menjelaskan makna penghormatan dalam acara resmi."
  },
  {
    kode: "rhk3_40",
    judulKasus: "Mengabaikan Adab Memasuki Kamar Teman Tanpa Mengetuk Pintu",
    sumberReferensi: "Sopan Santun Bertamu di Lingkungan Asrama",
    permasalahan: "Siswa langsung mendorong pintu kamar lain dan masuk mengambil barang tanpa mengetuk atau mengucapkan salam permisi.",
    solusi: "Membiasakan aturan ketuk pintu tiga kali, ucapkan salam, dan tunggu jawaban sebelum melangkah masuk ke kamar orang lain."
  },
  {
    kode: "rhk3_41",
    judulKasus: "Mudah Tersinggung Oleh Gurauan Ringan dan Menyimpan Dendam",
    sumberReferensi: "Pengolahan Hati dan Pemaafan Anak",
    permasalahan: "Setelah berselisih paham ringan tiga hari lalu, siswa masih membuang muka dan menolak satu kelompok belajar dengan temannya.",
    solusi: "Memfasilitasi pertemuan rekonsiliasi hangat di ruang pengasuhan dengan bersalaman dan memulai lembaran pertemanan baru."
  },
  {
    kode: "rhk3_42",
    judulKasus: "Enggan Mengucapkan Salam Penutup Saat Meninggalkan Ruangan",
    sumberReferensi: "Adab Berpamitan Lingkungan Sekolah Rakyat",
    permasalahan: "Seusai berkonsultasi di ruang guru atau kantor asrama, siswa langsung melenggang pergi begitu saja tanpa berpamitan.",
    solusi: "Melatih gerak refleks menoleh, mengangguk sopan, dan mengucapkan permisi terima kasih setiap selesai berurusan di ruang kantor."
  },
  {
    kode: "rhk3_43",
    judulKasus: "Menggunakan Waktu Kultum Malam untuk Mengantuk Berlebihan",
    sumberReferensi: "Efektivitas Pembinaan Spiritual Malam",
    permasalahan: "Beberapa siswa menyandarkan kepala ke dinding dan tertidur saat sesi tausiyah atau refleksi malam baru berjalan 5 menit.",
    solusi: "Mengubah penyampaian tausiyah menjadi format dialog tanya jawab interaktif dua arah serta mengatur durasi agar selesai sebelum jam kantuk memuncak."
  },
  {
    kode: "rhk3_44",
    judulKasus: "Menunda-Nunda Mengembalikan Sandal Pinjaman Musala",
    sumberReferensi: "Ketertiban Sarana Ibadah Umum",
    permasalahan: "Sandal wudu musala kerap dipakai siswa sampai ke kamar asrama hingga jamaah berikutnya kekurangan sandal saat hendak wudu.",
    solusi: "Memberi warna penanda mencolok pada sandal khusus area wudu dan menunjuk piket kamar mengembalikan sandal yang terbawa keluar."
  },
  {
    kode: "rhk3_45",
    judulKasus: "Kurang Menghargai Hasil Karya Teman yang Dipajang di Mading",
    sumberReferensi: "Apresiasi dan Akhlak Terhadap Karya Sesama",
    permasalahan: "Siswa mencoret atau mencabut gambar karya teman yang ditempel di papan pajangan asrama karena merasa gambarnya lebih bagus.",
    solusi: "Mengajak siswa memahami usaha di balik setiap karya dan mengajak membuat catatan apresiasi kecil untuk ditempel di dekat karya teman."
  },
  {
    kode: "rhk3_46",
    judulKasus: "Tidak Menjalankan Puasa Sunnah atau Ibadah Bersama Sesuai Komitmen",
    sumberReferensi: "Konsistensi Latihan Pengendalian Diri",
    permasalahan: "Siswa yang mendaftar ikut kegiatan ibadah sunnah diam-diam membatalkan komitmennya tanpa alasan kesehatan saat siang hari.",
    solusi: "Membina pemahaman bahwa ibadah dijalankan berdasarkan kesiapan pribadi tanpa paksaan, namun bila berjanji hendaknya dijaga dengan jujur."
  },
  {
    kode: "rhk3_47",
    judulKasus: "Menggunakan Bahasa Slang Kasar dari Tayangan Hiburan",
    sumberReferensi: "Filter Bahasa dan Adab Pergaulan Modern",
    permasalahan: "Siswa menirukan ucapan kasar atau ejekan dari video singkat yang ditontonnya selama liburan pulang ke dalam percakapan asrama.",
    solusi: "Melaksanakan diskusi ringan mengenai pilihan kata bermartabat serta mengganti istilah kasar dengan kosakata khas pembiasaan karakter asrama."
  },
  {
    kode: "rhk3_48",
    judulKasus: "Memilih Duduk Menyendiri Saat Acara Makan Besar Bersama",
    sumberReferensi: "Kebersamaan dan Ukhuwah Warga Asrama",
    permasalahan: "Pada malam keakraban seluruh asrama, siswa enggan duduk melingkar bersama teman sekamar dan memilih menyantap makanan di tangga.",
    solusi: "Mengajak siswa bergabung perlahan melalui permainan pembuka yang ramah sehingga timbul rasa hangat dan diterima dalam kelompok."
  },
  {
    kode: "rhk3_49",
    judulKasus: "Enggan Melakukan Kerja Bakti Pembersihan Tempat Ibadah Akhir Pekan",
    sumberReferensi: "Khidmat Lingkungan Spiritual Asrama",
    permasalahan: "Siswa menghindari jadwal membersihkan sajadah dan kaca musala pada Sabtu pagi dengan alasan sudah menyapu kamar.",
    solusi: "Membagi tugas secara merata dengan waktu maksimal 20 menit dan mengapresiasi keterlibatan seluruh warga sebagai bentuk cinta kebersihan."
  },
  {
    kode: "rhk3_50",
    judulKasus: "Belum Terbiasa Melakukan Evaluasi Diri Menjelang Tidur",
    sumberReferensi: "Pembiasaan Muhasabah dan Refleksi Harian",
    permasalahan: "Siswa masih sering membiarkan konflik kecil hari itu menggantung hingga terbawa menjadi kekesalan pada hari berikutnya.",
    solusi: "Membimbing sesi refleksi lima menit sebelum lampu dimatikan untuk saling memaafkan kekhilafan hari ini dan menyebut satu hal yang patut disyukuri."
  }
];

const RHK4_KASUS: RawKasusHarian[] = [
  {
    kode: "rhk4_01",
    judulKasus: "Rindu Kampung Halaman Mendadak pada Malam Hari (Homesick)",
    sumberReferensi: "Adaptasi Psikososial Anak Asrama Baru",
    permasalahan: "Siswa menangis tersedu di tempat tidur pukul 21.00 WIB, memeluk bantal, dan meminta dipulangkan malam itu juga karena rindu ibu di rumah.",
    solusi: "Mendampingi dengan tenang di ruang konseling hangat, mendengarkan ceritanya tanpa memutus, mengajak menulis pesan rindu atau gambar untuk keluarga, dan memantau hingga tertidur pulas."
  },
  {
    kode: "rhk4_02",
    judulKasus: "Ledakan Amarah dan Melempar Benda Saat Kalah Lomba",
    sumberReferensi: "Regulasi Emosi Anak Usia Sekolah",
    permasalahan: "Merasa kecewa karena timnya kalah bermain tarik tambang, siswa menendang botol minum dan berteriak marah di tengah lapangan.",
    solusi: "Mengamankan area sekitar, memberi waktu 5 menit teknik napas tenang di tempat teduh, lalu membantu siswa menamai perasaannya serta belajar sportivitas."
  },
  {
    kode: "rhk4_03",
    judulKasus: "Penarikan Diri dan Membisu Seharian di Sudut Kamar",
    sumberReferensi: "Deteksi Dini Kesehatan Mental Remaja Asrama",
    permasalahan: "Siswa yang biasanya ceria mendadak diam membisu sejak pagi, menolak diajak berbicara oleh teman sekamarnya, dan menatap kosong ke jendela.",
    solusi: "Mendekati secara pribadi tanpa memaksa bicara segera, memastikan kebutuhan makan dan kesehatannya terpenuhi, serta melakukan asesmen sosial secara lembut."
  },
  {
    kode: "rhk4_04",
    judulKasus: "Perselisihan Kepemilikan Tempat Tidur dan Lemari Kamar",
    sumberReferensi: "Mediasi Konflik Antar Penghuni Kamar",
    permasalahan: "Dua siswa bertengkar hebat memperebutkan ranjang bagian bawah dekat jendela dan saling mendorong barang keluar kamar.",
    solusi: "Melakukan mediasi seimbang dengan mendengar versi kedua belah pihak, menerapkan sistem undian atau rotasi tempat tidur per semester secara adil."
  },
  {
    kode: "rhk4_05",
    judulKasus: "Perundungan Verbal (Body Shaming) Terhadap Teman Sekamar",
    sumberReferensi: "Pencegahan Kekerasan dan Bullying Sekolah Rakyat",
    permasalahan: "Seorang siswa mendapat julukan fisik yang menyakitkan dari dua teman kamarnya hingga kehilangan selera makan dan takut kembali ke kamar.",
    solusi: "Menghentikan julukan seketika, memberikan perlindungan psikologis kepada korban, memanggil pelaku untuk refleksi empati, serta memantau ketat dinamika kamar."
  },
  {
    kode: "rhk4_06",
    judulKasus: "Mengompol Kembali Saat Masa Stres Adaptasi",
    sumberReferensi: "Psikologi Perkembangan Anak Usia Awal",
    permasalahan: "Siswa kelas awal mengalami kejadian mengompol dua kali dalam seminggu karena tekanan adaptasi lingkungan baru dan takut gelap saat ke toilet.",
    solusi: "Menjaga kerahasiaan kondisi anak agar tidak diejek teman, membantu mencuci sprei diam-diam, menyalakan lampu redup koridor toilet, dan mengajak ke kamar kecil sebelum tidur."
  },
  {
    kode: "rhk4_07",
    judulKasus: "Ketakutan Berlebihan Terhadap Suara Petir Saat Hujan Malam",
    sumberReferensi: "Pendampingan Emosional Situasional",
    permasalahan: "Saat hujan deras disertai kilat malam hari, siswa gemetar ketakutan di pojok kasur sambil menutup telinga dan menangis.",
    solusi: "Hadir langsung di kamar mendampingi penghuni dengan cerita menenangkan, memastikan jendela kamar tertutup rapat, dan melatih teknik menenangkan diri."
  },
  {
    kode: "rhk4_08",
    judulKasus: "Kecemburuan Sosial Saat Teman Menerima Kunjungan Keluarga",
    sumberReferensi: "Manajemen Perasaan Anak di Panti/Asrama",
    permasalahan: "Siswa tampak murung dan bersikap sinis kepada teman sekamarnya yang baru dikunjungi orang tua karena keluarganya sendiri jauh dan jarang menjenguk.",
    solusi: "Memberikan perhatian kehangatan ekstra dari wali asuh, menjadwalkan komunikasi panggilan suara dengan wali/keluarganya, dan menguatkan ikatan persaudaraan kamar."
  },
  {
    kode: "rhk4_09",
    judulKasus: "Perilaku Mencubit atau Memukul Saat Merasa Terpojok",
    sumberReferensi: "Pengendalian Agresivitas Fisik Anak",
    permasalahan: "Ketika diejek saat mengantre air minum, siswa langsung memukul lengan temannya dengan keras hingga memar ringan.",
    solusi: "Memisahkan keduanya, menangani memar dengan kompres dingin, membina tanggung jawab permintaan maaf, serta mengajarkan cara meminta bantuan pengasuh tanpa kekerasan."
  },
  {
    kode: "rhk4_10",
    judulKasus: "Ketergantungan Berlebihan pada Satu Orang Pengasuh Tertentu",
    sumberReferensi: "Kemandirian Emosional Warga Asrama",
    permasalahan: "Siswa menolak mengikuti kegiatan bila wali asuh favoritnya sedang jadwal libur tugas dan hanya mau makan bila disuapi atau ditemani olehnya.",
    solusi: "Membangun jembatan kepercayaan secara bertahap bersama wali asuh pengganti melalui kegiatan permainan bersama agar rasa aman anak tetap terjaga."
  },
  {
    kode: "rhk4_11",
    judulKasus: "Pengucilan Seorang Siswa oleh Kelompok Kamar (Geng Kecil)",
    sumberReferensi: "Inklusivitas Sosial Asrama Sekolah Rakyat",
    permasalahan: "Tiga siswa bersekongkol tidak mengajak bicara satu teman kamarnya dan sengaja mengunci pintu saat teman tersebut baru pulang sekolah.",
    solusi: "Membubarkan praktik pengucilan segera, mengadakan musyawarah kamar membahas dampak luka sosial, serta melakukan penataan ulang kelompok piket bersama."
  },
  {
    kode: "rhk4_12",
    judulKasus: "Mengalami Mimpi Buruk Berulang dan Terbangun Menangis",
    sumberReferensi: "Dukungan Kesehatan Jiwa Anak Berasrama",
    permasalahan: "Siswa kerap terbangun pukul 02.00 WIB sambil berteriak ketakutan akibat mimpi buruk terkait masalah keluarga sebelum masuk asrama.",
    solusi: "Menenangkan dengan segelas air hangat, membantu kembali tidur dengan rasa aman, serta mencatat riwayat trauma untuk tindak lanjut konselor sekolah."
  },
  {
    kode: "rhk4_13",
    judulKasus: "Tindakan Merusak Fasilitas Kamar Saat Merasa Kesal",
    sumberReferensi: "Penanganan Ekspresi Marah Destruktif",
    permasalahan: "Setelah ditegur wali asuh karena melanggar jam tidur, siswa menendang pintu lemari hingga engselnya terlepas.",
    solusi: "Menunggu emosi reda sebelum berbicara, membimbing siswa ikut membantu memperbaiki engsel bersama petugas sarana sebagai wujud tanggung jawab."
  },
  {
    kode: "rhk4_14",
    judulKasus: "Kecemasan Menghadapi Pergantian Wali Kelas atau Teman Sekamar",
    sumberReferensi: "Kesiapan Menghadapi Perubahan Lingkungan",
    permasalahan: "Ketika jadwal rotasi kamar semester baru diumumkan, siswa menangis menolak pindah kamar dan khawatir tidak memiliki teman.",
    solusi: "Memperkenalkan penghuni kamar baru melalui kegiatan santai dua hari sebelum kepindahan serta menugaskan minimal satu kawan akrab untuk masa transisi."
  },
  {
    kode: "rhk4_15",
    judulKasus: "Kebiasaan Mengadu Berlebihan untuk Menjatuhkan Teman",
    sumberReferensi: "Dinamika Komunikasi Sehat Anak Asrama",
    permasalahan: "Siswa selalu mencari-cari kesalahan kecil temannya setiap hari untuk dilaporkan kepada pengasuh demi mendapat pujian atau membalas kekesalan.",
    solusi: "Mengajarkan perbedaan antara melapor demi keselamatan dan mengadu untuk menjatuhkan, serta mengarahkan siswa menyelesaikan hal sepele langsung secara baik."
  },
  {
    kode: "rhk4_16",
    judulKasus: "Menunjukkan Tanda Stres Psikosomatis Saat Jadwal Padat",
    sumberReferensi: "Asesmen Biopsikososial Pekerjaan Sosial",
    permasalahan: "Setiap Senin pagi atau menjelang penilaian, siswa mengeluhkan sakit perut melilit padahal pemeriksaan medis tidak menemukan gangguan fisik.",
    solusi: "Menggali sumber tekanan pikiran secara lembut, mengajarkan relaksasi otot ringan, dan berkoordinasi dengan guru kelas untuk dukungan bertahap."
  },
  {
    kode: "rhk4_17",
    judulKasus: "Sulit Bergaul dengan Teman Berbeda Usia di Asrama",
    sumberReferensi: "Harmoni Lintas Usia di Lingkungan Asrama",
    permasalahan: "Siswa kelas lebih tinggi bersikap semena-mena menyuruh adik kelas mencucikan sepatunya atau mengambilkan makanan.",
    solusi: "Menegakkan larangan tegas segala bentuk perpeloncoan dan perbudakan sebaya, serta membina peran kakak asuh sebagai pelindung, bukan penindas."
  },
  {
    kode: "rhk4_18",
    judulKasus: "Krisis Percaya Diri Akibat Kondisi Ekonomi Keluarga",
    sumberReferensi: "Penguatan Martabat Siswa Sekolah Rakyat",
    permasalahan: "Siswa merasa minder saat menceritakan pekerjaan orang tuanya di depan teman-teman dan takut dianggap rendah.",
    solusi: "Meneguhkan nilai kehormatan setiap pekerjaan halal, menegaskan kesetaraan derajat seluruh siswa Sekolah Rakyat, dan memuji ketangguhan siswa."
  },
  {
    kode: "rhk4_19",
    judulKasus: "Menulis Pesan Putus Asa di Buku Catatan Pribadi",
    sumberReferensi: "Protokol Perlindungan dan Keselamatan Jiwa Anak",
    permasalahan: "Wali asuh menemukan coretan kalimat kekecewaan mendalam dan perasaan tidak berguna di halaman belakang buku gambar siswa.",
    solusi: "Melakukan pendampingan penuh kasih segera secara tertutup, menjauhkan benda berisiko di kamar, serta merujuk asesmen mendalam bersama psikolog/pekerja sosial."
  },
  {
    kode: "rhk4_20",
    judulKasus: "Perselisihan Akibat Gosip dan Salah Paham Pesan Berantai",
    sumberReferensi: "Resolusi Konflik Sosial Asrama",
    permasalahan: "Dua kelompok kamar saling bermusuhan selama dua hari gara-gara isu keliru yang disampaikan tidak utuh oleh pihak ketiga.",
    solusi: "Mempertemukan perwakilan kedua kamar dalam forum klarifikasi terbuka untuk mengecek kebenaran informasi dan melatih adab tabayyun."
  },
  {
    kode: "rhk4_21",
    judulKasus: "Kesulitan Mengendalikan Tawa Saat Suasana Duka atau Serius",
    sumberReferensi: "Kepekaan Empati Situasional Anak",
    permasalahan: "Saat pengarahan kejadian musibah keluarga salah satu teman berlangsung, siswa justru tertawa cekikikan sehingga menyinggung suasana.",
    solusi: "Mengajak berbicara secara personal tentang bagaimana perasaan saat berada di posisi orang yang berduka serta melatih kepekaan ekspresi sosial."
  },
  {
    kode: "rhk4_22",
    judulKasus: "Kecewa Berat Tidak Terpilih Sebagai Ketua Kamar atau Pengurus",
    sumberReferensi: "Pendidikan Demokrasi dan Jiwa Besar",
    permasalahan: "Siswa yang kalah suara dalam pemilihan ketua kamar langsung menolak ikut kerja bakti dan mengkritik seluruh program kamar.",
    solusi: "Mengapresiasi semangat kepemimpinannya, memberi amanah peran penting lain seperti koordinator olahraga, dan melatih jiwa besar menerima hasil musyawarah."
  },
  {
    kode: "rhk4_23",
    judulKasus: "Trauma Ringan Akibat Jatuh di Lapangan Saat Bermain",
    sumberReferensi: "Pemulihan Kepercayaan Diri Pasca Cedera",
    permasalahan: "Setelah terjatuh dan terkilir ringan dua minggu lalu, siswa takut berlari kembali dan selalu menghindar dari permainan bersama.",
    solusi: "Memastikan pemulihan medis telah tuntas, mendampingi olahraga peregangan pelan di halaman, dan membangkitkan rasa aman gerak secara bertahap."
  },
  {
    kode: "rhk4_24",
    judulKasus: "Menjadi Korban Pemerasan Uang Jajan oleh Oknum Teman",
    sumberReferensi: "Perlindungan Anak dari Eksploitasi Sebaya",
    permasalahan: "Siswa selalu kehabisan uang jajan di hari pertama karena dipaksa menyerahkan sebagian uangnya oleh anak yang lebih besar.",
    solusi: "Melindungi pelapor secara aman, menindaklanjuti pelaku dengan pembinaan disiplin ketat bersama kepala asrama, serta menitipkan uang saku di sistem tabungan pengasuh."
  },
  {
    kode: "rhk4_25",
    judulKasus: "Perilaku Cari Perhatian Dengan Berpura-Pura Sakit",
    sumberReferensi: "Pemahaman Kebutuhan Afeksi Anak",
    permasalahan: "Siswa berulang kali mengeluh sesak atau pingsan buatan setiap kali suasana kelas maupun asrama terasa menuntut tanggung jawab baru.",
    solusi: "Memberikan pemeriksaan fisik objektif tanpa memperkuat drama perhatian negatif, lalu menyediakan waktu interaksi hangat yang sehat di luar keluhan sakit."
  },
  {
    kode: "rhk4_26",
    judulKasus: "Konflik Antara Dua Siswa Karena Kehilangan Pulpen atau Penghapus",
    sumberReferensi: "Keterampilan Penyelesaian Sengketa Sederhana",
    permasalahan: "Hanya karena pulpen seharga dua ribu rupiah hilang, dua siswa saling dorong dan merobek buku masing-masing.",
    solusi: "Menghentikan pertengkaran, membantu memeriksa bersama barang yang terselip di tas, dan mengganti buku yang robek lewat kesepakatan damai."
  },
  {
    kode: "rhk4_27",
    judulKasus: "Sikap Terlalu Pendiam dan Sulit Mengungkapkan Kebutuhan Dasar",
    sumberReferensi: "Advokasi Anak Pemalu di Asrama",
    permasalahan: "Karena malu berbicara, siswa menahan lapar saat porsinya kurang atau tetap memakai sepatu sempit meski kakinya lecet.",
    solusi: "Membuka komunikasi non-verbal melalui buku kotak pesan harian di ruang pengasuh dan melatih kalimat permintaan sederhana yang aman."
  },
  {
    kode: "rhk4_28",
    judulKasus: "Pengaruh Buruk Teman Sekamar yang Sering Mengajak Melanggar Aturan",
    sumberReferensi: "Pembinaan Pergaulan Sehat Asrama",
    permasalahan: "Siswa yang awalnya penurut mulai ikut-ikutan melanggar jam malam karena terus didesak dan diancam tidak dianggap teman oleh ketua kamarnya.",
    solusi: "Menguatkan kemampuan berkata tidak pada ajakan keliru melalui simulasi peran, serta mengevaluasi komposisi penghuni kamar."
  },
  {
    kode: "rhk4_29",
    judulKasus: "Perubahan Sikap Drastis Setelah Mendengar Kabar Masalah Keluarga",
    sumberReferensi: "Dukungan Krisis Psikososial Anak",
    permasalahan: "Setelah mengetahui orang tuanya sakit keras atau mengalami kesulitan ekonomi di desa, siswa menjadi sangat mudah tersinggung dan murung.",
    solusi: "Menyediakan pendampingan konseling intensif, memfasilitasi doa serta komunikasi terpantau dengan keluarga, dan berkoordinasi dengan pekerja sosial terkait bantuan."
  },
  {
    kode: "rhk4_30",
    judulKasus: "Mengalami Kesepian Meski Berada di Tengah Banyak Teman",
    sumberReferensi: "Kesejahteraan Emosional Lingkungan Ramai",
    permasalahan: "Siswa merasa dirinya hanya figuran dalam pergaulan asrama karena belum menemukan teman dengan minat hobi yang sejalan.",
    solusi: "Memfasilitasi klub minat kecil seperti menggambar, berkebun, atau catur sore hari agar siswa bertemu kawan dengan kesamaan kegemaran."
  },
  {
    kode: "rhk4_31",
    judulKasus: "Perilaku Impulsif Memotong Pembicaraan dan Mengambil Barang",
    sumberReferensi: "Pembinaan Kontrol Diri Anak",
    permasalahan: "Siswa sering langsung menyambar makanan atau mainan dari tangan teman tanpa menunggu giliran karena belum mampu menahan dorongan sesaat.",
    solusi: "Melatih permainan tunggu aba-aba seperti lampu merah-hijau dan membiasakan hitungan lima detik sebelum bertindak."
  },
  {
    kode: "rhk4_32",
    judulKasus: "Ketakutan Ditinggal Sendirian di Kamar Saat Jadwal Sekolah",
    sumberReferensi: "Rasa Aman Anak Dalam Ruang Asrama",
    permasalahan: "Ketika sedang izin sakit di asrama saat anak lain bersekolah, siswa menangis cemas merasa ditinggalkan seorang diri.",
    solusi: "Menempatkan siswa sakit di ruang perawatan yang selalu berdekatan dengan pos jaga wali asuh atau petugas kesehatan agar terpantau penuh."
  },
  {
    kode: "rhk4_33",
    judulKasus: "Saling Mengadu Kekuatan Fisik Berbahaya di Lorong Kamar",
    sumberReferensi: "Keamanan Permainan Fisik Anak Asrama",
    permasalahan: "Beberapa siswa meniru adegan gulat atau tendangan dari tayangan laga hingga hampir membenturkan kepala teman ke dinding.",
    solusi: "Melarang keras permainan kontak fisik berbahaya dan menyalurkan energi gerak anak ke olahraga resmi seperti pencak silat atau senam terawasi."
  },
  {
    kode: "rhk4_34",
    judulKasus: "Sikap Terlalu Sensitif Saat Diberi Koreksi oleh Pembina",
    sumberReferensi: "Ketangguhan Mental dan Kemampuan Menerima Kritik",
    permasalahan: "Setiap kali diingatkan agar merapikan sandal, siswa langsung menangis dan menganggap pembina membenci dirinya.",
    solusi: "Mengawali koreksi dengan pengakuan hal baik yang sudah dilakukan siswa terlebih dahulu serta menegaskan bahwa koreksi ditujukan pada perilaku, bukan pribadi."
  },
  {
    kode: "rhk4_35",
    judulKasus: "Persaingan Tidak Sehat Memperebutkan Perhatian Wali Asuh",
    sumberReferensi: "Keadilan Afeksi Pengasuhan Kolektif",
    permasalahan: "Dua siswa saling mendorong agar bisa duduk paling dekat dengan wali asuh saat kegiatan malam berlangsung.",
    solusi: "Menetapkan aturan tempat duduk melingkar bergilir dan memastikan setiap anak mendapat waktu sapaan pribadi yang adil setiap harinya."
  },
  {
    kode: "rhk4_36",
    judulKasus: "Kebiasaan Mengunci Diri di Kamar Mandi Terlalu Lama Saat Sedih",
    sumberReferensi: "Keselamatan dan Pengawasan Area Tertutup",
    permasalahan: "Saat sedang kesal dengan teman, siswa masuk ke bilik kamar mandi dan mengunci pintu selama hampir satu jam.",
    solusi: "Mengetuk pintu dengan lembut untuk memastikan keselamatan siswa dan menyediakan sudut tenang terbuka di ruang pengasuhan sebagai tempat meredakan emosi."
  },
  {
    kode: "rhk4_37",
    judulKasus: "Kesulitan Memahami Batas Bercanda Dengan Lawan Jenis di Area Bersama",
    sumberReferensi: "Pendidikan Pergaulan Sehat Remaja Asrama",
    permasalahan: "Di area selasar sekolah bersama, siswa remaja masih sering bercanda berlebihan dengan saling melempar topi atau menarik tas teman lawan jenis.",
    solusi: "Memberikan pembinaan terpisah tentang batas kesopanan interaksi lawan jenis, saling menjaga jarak hormat, dan etika pergaulan remaja."
  },
  {
    kode: "rhk4_38",
    judulKasus: "Merasa Canggung Menjalin Komunikasi Setelah Konflik Lama",
    sumberReferensi: "Pemulihan Hubungan Pertemanan",
    permasalahan: "Meskipun sudah bersalaman damai, dua siswa yang sempat bertengkar masih saling menghindari dalam tugas piket maupun olahraga.",
    solusi: "Memasangkan keduanya dalam tugas kolaboratif ringan seperti menata kursi aula bersama agar komunikasi kembali mengalir alami."
  },
  {
    kode: "rhk4_39",
    judulKasus: "Kegelisahan Menjelang Kedatangan Tamu atau Pejabat Pengawas",
    sumberReferensi: "Kesiapan Psikologis Siswa Dalam Kunjungan Formal",
    permasalahan: "Siswa merasa tegang dan takut salah bicara saat diminta menyambut tamu kunjungan kerja di asrama.",
    solusi: "Melakukan simulasi santai cara menyambut tamu dengan senyum alami dan menegaskan bahwa kejujuran sikap jauh lebih penting daripada hafalan kaku."
  },
  {
    kode: "rhk4_40",
    judulKasus: "Kebiasaan Menimbun Barang Temuan Tanpa Melapor",
    sumberReferensi: "Kejujuran dan Kepedulian Sosial Asrama",
    permasalahan: "Siswa menemukan jam tangan atau botol minum terjatuh di lapangan namun menyimpannya di tas tanpa menyerahkan ke pos barang temuan.",
    solusi: "Menjelaskan perasaan kehilangan pemilik barang dan menciptakan kotak 'Temuan Jujur' dengan penghargaan bulanan bagi pelapor."
  },
  {
    kode: "rhk4_41",
    judulKasus: "Rasa Takut Berlebihan Saat Harus Tidur Dengan Lampu Kamar Mati",
    sumberReferensi: "Kenyamanan Psikologis Ruang Tidur Anak",
    permasalahan: "Sejak lampu kamar dimatikan total pukul 22.00 WIB, siswa langsung menutup kepala ketakutan dan tidak bisa tidur nyenyak.",
    solusi: "Menyediakan lampu tidur redup di sudut kamar yang tidak menyilaukan mata teman lain serta menenangkan anak sebelum jam istirahat."
  },
  {
    kode: "rhk4_42",
    judulKasus: "Sulit Menerima Kekalahan Tim dalam Pertandingan Persahabatan",
    sumberReferensi: "Pembinaan Jiwa Sportif Anak",
    permasalahan: "Seusai pertandingan voli antar asrama, siswa menyalahkan satu temannya terus-menerus karena dianggap menyebabkan kekalahan.",
    solusi: "Melakukan evaluasi tim secara kolektif, melarang budaya menyalahkan satu orang, serta membiasakan jabat tangan penghormatan kepada lawan."
  },
  {
    kode: "rhk4_43",
    judulKasus: "Gejala Kecemasan Sosial Saat Acara Ulang Tahun atau Pertunjukan",
    sumberReferensi: "Dukungan Siswa Introvert di Lingkungan Kolektif",
    permasalahan: "Siswa berkeringat dingin dan meminta pulang ke kamar di tengah keramaian pentas seni asrama karena merasa sesak di kerumunan.",
    solusi: "Memperbolehkan siswa berada di baris tepi yang tenang bersama wali asuh tanpa memaksakan tampil di tengah keramaian."
  },
  {
    kode: "rhk4_44",
    judulKasus: "Salah Paham Terhadap Teguran Halus Wali Asuh",
    sumberReferensi: "Komunikasi Afektif Pengasuh dan Anak",
    permasalahan: "Siswa salah menangkap kalimat nasihat pengasuh dan menceritakannya ke teman lain seolah dirinya akan dikeluarkan dari asrama.",
    solusi: "Mengonfirmasi ulang pemahaman anak dengan pertanyaan lembut dan meluruskan kabar keliru tersebut dalam lingkaran kamar."
  },
  {
    kode: "rhk4_45",
    judulKasus: "Mencoret Tembok Kamar dengan Kata-Kata Kekesalan",
    sumberReferensi: "Penyaluran Ekspresi Sehat dan Kerapian Asrama",
    permasalahan: "Di balik pintu kamar mandi ditemukan tulisan protes dan kekesalan menggunakan spidol hitam.",
    solusi: "Menyediakan kotak aspirasi tertulis mingguan bagi siswa agar keluhan tersampaikan santun, lalu mengajak membersihkan coretan bersama."
  },
  {
    kode: "rhk4_46",
    judulKasus: "Perilaku Menjilat atau Memuji Berlebihan Demi Imbalan",
    sumberReferensi: "Keikhlasan dan Kemandirian Relasi Sosial",
    permasalahan: "Siswa selalu mengikuti ke mana pun pengasuh berjalan dan membawakan barang hanya dengan harapan mendapat perlakuan khusus.",
    solusi: "Mengapresiasi niat membantu sambil tetap memberlakukan aturan kamar secara adil dan merata kepada semua anak asuh."
  },
  {
    kode: "rhk4_47",
    judulKasus: "Kelelahan Emosional Akibat Menjadi Tempat Curhat Semua Teman",
    sumberReferensi: "Keseimbangan Peran Ketua Kamar Sebaya",
    permasalahan: "Siswa yang ditunjuk sebagai ketua kamar tampak murung dan lelah karena terus menampung keluhan teman-temannya tanpa berani melapor ke wali asuh.",
    solusi: "Mengambil alih penanganan persoalan berat kepada wali asuh dan meringankan beban ketua kamar agar tetap menikmati masa belajar dan bermainnya."
  },
  {
    kode: "rhk4_48",
    judulKasus: "Sikap Apatis Saat Pemilihan Agenda Rekreasi Akhir Bulan",
    sumberReferensi: "Peningkatan Partisipasi Sosial Siswa",
    permasalahan: "Siswa hanya menjawab terserah pada setiap musyawarah kamar dan kemudian mengeluh di belakang karena kegiatan tidak sesuai harapannya.",
    solusi: "Melatih siswa menuliskan satu usulan pribadi di kertas kecil sebelum diskusi dimulai agar suaranya tetap terwakili."
  },
  {
    kode: "rhk4_49",
    judulKasus: "Kesedihan Mendalam Saat Teman Akrab Pindah Sekolah",
    sumberReferensi: "Pendampingan Kehilangan Relasi Pertemanan",
    permasalahan: "Setelah sahabat sekamarnya pindah mengikuti tugas orang tua, siswa kehilangan semangat bermain dan duduk sendirian setiap sore.",
    solusi: "Menghargai perasaan kehilangan tersebut, mengadakan perpisahan hangat yang berkesan, lalu perlahan menghubungkannya dengan teman kamar lainnya."
  },
  {
    kode: "rhk4_50",
    judulKasus: "Kebiasaan Mengeluhkan Peraturan Tanpa Mencoba Solusi Konstruktif",
    sumberReferensi: "Pembinaan Kritis dan Solutif Anak Asrama",
    permasalahan: "Siswa sering memprovokasi teman-temannya agar tidak mematuhi jadwal piket karena menganggap jam pelaksanaannya tidak masuk akal.",
    solusi: "Mengundang siswa berdiskusi menyusun jadwal alternatif yang tetap memenuhi standar kebersihan sehingga aturan terasa dimiliki bersama."
  }
];

const RHK5_KASUS: RawKasusHarian[] = [
  {
    kode: "rhk5_01",
    judulKasus: "Upaya Melompati Pagar Asrama Setelah Jam Malam (Minggat)",
    sumberReferensi: "Protokol Keamanan dan Ketertiban Asrama",
    permasalahan: "Dua siswa kedapatan mendekati pagar belakang asrama membawa tas ransel kecil pada pukul 22.30 WIB dengan niat keluar tanpa izin.",
    solusi: "Mengamankan siswa dengan pendekatan tenang, mengamankan perimeter asrama, menggali alasan kuat di balik niat keluar, dan berkoordinasi dengan pimpinan asrama serta orang tua."
  },
  {
    kode: "rhk5_02",
    judulKasus: "Penemuan Rokok di Dalam Lipatan Pakaian Lemari",
    sumberReferensi: "Kawasan Tanpa Rokok Sekolah Rakyat",
    permasalahan: "Saat inspeksi berkala lemari asrama ditemukan dua batang rokok dan korek api disembunyikan di dalam kaus kaki siswa.",
    solusi: "Mengamankan barang temuan dengan berita acara, melakukan konseling kesehatan mengenai bahaya nikotin remaja, serta melibatkan pembinaan disiplin berjenjang."
  },
  {
    kode: "rhk5_03",
    judulKasus: "Menyembunyikan Ponsel Pribadi di Kamar Melampaui Aturan",
    sumberReferensi: "Tata Tertib Penggunaan Gawai di Asrama",
    permasalahan: "Siswa diam-diam membawa telepon genggam cadangan yang tidak dititipkan ke loker pengasuh dan memakainya hingga larut malam.",
    solusi: "Menitipkan gawai di loker aman pengasuhan sesuai tata tertib, memanggil siswa untuk memahami risiko gangguan tidur dan konten tak layak, serta memberi jadwal hubungi keluarga resmi."
  },
  {
    kode: "rhk5_04",
    judulKasus: "Pelanggaran Batas Wilayah Asrama Putra dan Asrama Putri",
    sumberReferensi: "Keamanan Zona Privat Lingkungan Asrama",
    permasalahan: "Siswa putra melintasi garis batas koridor menuju area asrama putri di luar jam kegiatan bersama dengan alasan meminjam buku.",
    solusi: "Mengarahkan siswa kembali ke area umum ruang temu, menegaskan aturan zona aman terpisah, dan menugaskan piket pengawasan akses penghubung."
  },
  {
    kode: "rhk5_05",
    judulKasus: "Membawa Benda Tajam Berbahaya ke Dalam Kamar Tidur",
    sumberReferensi: "Standar Keselamatan Lingkungan Pendidikan",
    permasalahan: "Ditemukan pisau lipat kecil di dalam kotak alat siswa yang dibawa dari rumah tanpa izin dan tanpa keperluan praktikum sekolah.",
    solusi: "Mengamankan benda tajam di ruang tata tertib asrama segera, memeriksa keamanan seluruh laci, dan menjelaskan bahwa barang tersebut hanya boleh dipinjam dengan pengawasan guru."
  },
  {
    kode: "rhk5_06",
    judulKasus: "Menyalakan Korek Api atau Obat Nyamuk Bakar di Dekat Kasur",
    sumberReferensi: "Pencegahan Bahaya Kebakaran Asrama",
    permasalahan: "Siswa membakar kertas dan obat nyamuk bakar di atas tutup kaleng persis di bawah tirai jendela kamar asrama.",
    solusi: "Memadamkan sumber api seketika, mengganti perlindungan nyamuk dengan losion aman atau kelambu, serta memberikan penyuluhan tanggap darurat kebakaran."
  },
  {
    kode: "rhk5_07",
    judulKasus: "Terlambat Kembali ke Asrama Setelah Jadwal Izin Akhir Pekan",
    sumberReferensi: "Disiplin Perizinan Keluar Masuk Asrama",
    permasalahan: "Batas kembali ke asrama ditetapkan pukul 17.00 WIB hari Minggu, namun siswa baru tiba pukul 20.30 WIB tanpa kabar pemberitahuan.",
    solusi: "Menghubungi orang tua untuk konfirmasi perjalanan sejak pukul 17.30 WIB, menyambut kedatangan dengan pemeriksaan kelengkapan, dan mengingatkan kewajiban lapor bila ada kendala jalan."
  },
  {
    kode: "rhk5_08",
    judulKasus: "Merusak Kunci atau Gerendel Pintu Kamar Secara Sengaja",
    sumberReferensi: "Pemeliharaan Aset Keamanan Asrama",
    permasalahan: "Agar bisa keluar masuk kamar tanpa suara saat malam, siswa mengganjal dan membengkokkan lidah kunci pintu kamar.",
    solusi: "Melaporkan kerusakan kepada teknisi sarana untuk perbaikan segera dan mendiskusikan pentingnya penguncian kamar demi perlindungan keselamatan bersama."
  },
  {
    kode: "rhk5_09",
    judulKasus: "Menerima Kiriman Paket atau Makanan dari Luar Pagar",
    sumberReferensi: "Kontrol Keamanan Akses Pagar Sekolah",
    permasalahan: "Siswa meminta orang luar melempar bungkusan makanan lewat pagar belakang asrama tanpa melalui pos pemeriksaan keamanan.",
    solusi: "Menjelaskan bahaya keamanan barang dari luar yang tidak terperiksa, berkoordinasi dengan petugas keamanan gerbang, dan mengarahkan seluruh titipan lewat meja resepsionis."
  },
  {
    kode: "rhk5_10",
    judulKasus: "Pemakaian Terminal Listrik Sambung Berlebihan di Dekat Ranjang",
    sumberReferensi: "Keselamatan Instalasi Listrik Ruang Tidur",
    permasalahan: "Siswa mencolokkan kabel sambung bercabang yang sudah longgar dan terbuka isolasinya di bawah bantal tempat tidur.",
    solusi: "Mencabut kabel berisiko tersebut segera, mengganti dengan jalur resmi yang terpasang aman di dinding ruang tengah, dan melarang pengisian daya di atas kasur."
  },
  {
    kode: "rhk5_11",
    judulKasus: "Pertengkaran Fisik Antar Kelompok Kamar Saat Jam Bebas",
    sumberReferensi: "Penanganan Ketertiban Massal Asrama",
    permasalahan: "Ketegangan akibat perebutan lapangan basket sore meluas menjadi saling dorong dan adu mulut antara penghuni dua kamar berbeda.",
    solusi: "Membubarkan kerumunan secepatnya, memisahkan kedua pihak di ruang berbeda, melakukan mediasi kepala asrama, dan menyusun kesepakatan jadwal pemakaian lapangan."
  },
  {
    kode: "rhk5_12",
    judulKasus: "Mengonsumsi Minuman Kemasan Bercampur Bahan Tidak Wajar",
    sumberReferensi: "Pengawasan Penyalahgunaan Zat Lingkungan Siswa",
    permasalahan: "Siswa kedapatan meracik minuman energi dicampur obat batuk sachet di teras belakang berdasarkan tren berbahaya yang didengarnya.",
    solusi: "Mengamankan bahan sisa segera, memeriksakan kondisi medis siswa ke klinik/puskesmas, melakukan edukasi keras bahaya penyalahgunaan obat, serta memanggil wali."
  },
  {
    kode: "rhk5_13",
    judulKasus: "Mengunci Kamar dari Dalam dan Tidak Merespons Panggilan Apel",
    sumberReferensi: "Prosedur Darurat Akses Kamar Pengasuhan",
    permasalahan: "Saat seluruh anak sudah berbaris, satu kamar terkunci dari dalam dengan jendela tertutup gorden rapat tanpa sahutan ketika diketuk.",
    solusi: "Menggunakan kunci induk pengasuh untuk membuka pintu dengan didampingi petugas keamanan guna memastikan keselamatan anak di dalam kamar."
  },
  {
    kode: "rhk5_14",
    judulKasus: "Mengintip atau Merekam Tanpa Izin di Area Privat",
    sumberReferensi: "Perlindungan Privasi dan Martabat Warga Asrama",
    permasalahan: "Ditemukan perilaku melanggar privasi berupa memanjat celah ventilasi kamar mandi oleh seorang siswa untuk menjahili temannya.",
    solusi: "Menutup celah ventilasi dengan kawat ram rapat secara permanen, menindak tegas perilaku pelanggaran privasi sesuai tata tertib berat, serta memberikan pendampingan khusus."
  },
  {
    kode: "rhk5_15",
    judulKasus: "Bermain di Atap atau Balkon Tanpa Pengaman",
    sumberReferensi: "Keselamatan Fisik Bangunan Bertingkat",
    permasalahan: "Siswa memanjat jendela lantai dua untuk mengambil bola yang tersangkut di talang atap tanpa memakai alat pengaman atau melapor.",
    solusi: "Mengamankan siswa turun dengan hati-hati, mengunci pembatas bukaan jendela lantai atas, dan menegaskan aturan wajib melapor ke petugas sarana bila bola tersangkut."
  },
  {
    kode: "rhk5_16",
    judulKasus: "Menyembunyikan Hewan Liar atau Peliharaan di Lemari Kamar",
    sumberReferensi: "Ketertiban Kebersihan dan Keamanan Asrama",
    permasalahan: "Siswa membawa kucing liar atau reptil kecil dari semak luar ke dalam laci kamar tanpa sepengetahuan wali asuh.",
    solusi: "Mengeluarkan hewan secara aman agar tidak melukai anak atau menyebarkan penyakit, membersihkan disinfektan lemari, dan mengalihkan minat penyayang hewan ke edukasi lingkungan."
  },
  {
    kode: "rhk5_17",
    judulKasus: "Menggunakan Kata Sandi atau Akun Milik Petugas Tanpa Izin",
    sumberReferensi: "Keamanan Informasi dan Aset Digital Sekolah",
    permasalahan: "Saat berada di ruang komputer sekolah, siswa mencoba menebak kata sandi komputer administrasi dan mengubah pengaturan jaringan.",
    solusi: "Membatasi akses akun siswa pada profil terbatas, menjelaskan etika keamanan digital, dan memberikan pembinaan penggunaan komputer secara bertanggung jawab."
  },
  {
    kode: "rhk5_18",
    judulKasus: "Lalai Mengunci Pintu Utama Asrama Saat Jadwal Piket Malam",
    sumberReferensi: "Standar Keamanan Pintu Akses Asrama",
    permasalahan: "Pintu gerbang lorong asrama masih terbuka lebar pukul 23.00 WIB karena petugas piket langsung tertidur.",
    solusi: "Membuat daftar periksa penguncian pintu malam yang ditandatangani langsung bersama wali asuh jaga setiap pukul 22.15 WIB."
  },
  {
    kode: "rhk5_19",
    judulKasus: "Mengadakan Transaksi Jual Beli Terlarang di Lingkungan Asrama",
    sumberReferensi: "Tata Tertib Ekonomi dan Anti-Pungutan Siswa",
    permasalahan: "Siswa membawa barang titipan dari luar untuk dijual mahal kepada sesama teman dengan sistem utang berbunga.",
    solusi: "Menghentikan praktik utang piutang antar siswa, mengembalikan barang ke orang tua, dan mengarahkan siswa pada koperasi jujur resmi sekolah."
  },
  {
    kode: "rhk5_20",
    judulKasus: "Keluar Area Sekolah Menggunakan Alasan Surat Izin Palsu",
    sumberReferensi: "Integritas Administrasi Perizinan Siswa",
    permasalahan: "Siswa meniru tanda tangan wali kelas pada lembar izin keluar pagar untuk pergi ke warung internet di luar kompleks.",
    solusi: "Menerapkan sistem verifikasi ganda lewat buku izin berstempel resmi dan konfirmasi langsung pesan pengasuh dengan pos satpam sebelum siswa keluar gerbang."
  },
  {
    kode: "rhk5_21",
    judulKasus: "Lantai Koridor Licin Akibat Kebocoran Pipa Saat Jam Ramai",
    sumberReferensi: "Tanggap Cepat Keselamatan Sarana Asrama",
    permasalahan: "Sambungan pipa kamar mandi bocor membasahi jalur tangga utama tepat saat puluhan siswa hendak turun apel pagi.",
    solusi: "Memasang tanda peringatan darurat segera, mengalihkan rute turun melalui tangga cadangan, meletakkan keset kering, dan memanggil teknisi pipa."
  },
  {
    kode: "rhk5_22",
    judulKasus: "Membawa Cairan Pembersih Kimia ke Area Permainan Anak",
    sumberReferensi: "Pengamanan Bahan Berbahaya di Asrama",
    permasalahan: "Botol cairan pembersih lantai ditemukan dibuka anak-anak di teras karena rak gudang kebersihan tidak terkunci rapat.",
    solusi: "Menyimpan seluruh bahan kimia pembersih di lemari gudang tinggi yang selalu terkunci dan hanya diambil sesuai takaran saat kerja bakti terawasi."
  },
  {
    kode: "rhk5_23",
    judulKasus: "Mengadakan Pertemuan Rahasia Tengah Malam di Ruang Kosong",
    sumberReferensi: "Pencegahan Aktivitas Malam Tidak Terpantau",
    permasalahan: "Beberapa siswa berkumpul diam-diam di gudang atau ruang kelas gelap pukul 24.00 WIB dengan alasan acara inisiasi anggota baru.",
    solusi: "Membubarkan kumpulan seketika melalui patroli malam rutin, mengunci seluruh ruang kelas selepas jam belajar, dan menindak tegas segala praktik inisiasi tak resmi."
  },
  {
    kode: "rhk5_24",
    judulKasus: "Menyalakan Petasan atau Kembang Api di Area Taman Asrama",
    sumberReferensi: "Keamanan Kebisingan dan Kebakaran Sekolah",
    permasalahan: "Saat malam libur nasional, terdengar letusan petasan kecil dari halaman samping dekat asrama yang mengejutkan penghuni dan hampir mengenai jemuran.",
    solusi: "Mengumpulkan sisa petasan, menyisir tas siswa terkait potensi penyimpanan petasan lain, serta menjelaskan bahaya luka bakar dan ketenangan lingkungan."
  },
  {
    kode: "rhk5_25",
    judulKasus: "Kehilangan Uang Kas Kamar di Ruang Tidur",
    sumberReferensi: "Pengamanan Dana Bersama Warga Kamar",
    permasalahan: "Amplop uang tabungan kebersamaan kamar dilaporkan hilang dari dalam lemari tidak terkunci.",
    solusi: "Mengumpulkan penghuni kamar untuk mencari secara jujur tanpa menuduh sembarangan dan memindahkan seluruh penyimpanan kas kamar ke buku catat wali asuh."
  },
  {
    kode: "rhk5_26",
    judulKasus: "Penumpukan Barang Bekas di Tangga Darurat Asrama",
    sumberReferensi: "Kesiapan Jalur Evakuasi Bangunan",
    permasalahan: "Kardus rusak, ember pecah, dan bangku patah ditumpuk sementara di area tangga darurat hingga mempersempit jalur keluar.",
    solusi: "Mengosongkan jalur tangga darurat hari itu juga ke gudang sortir barang rusak dan memastikan rambu jalur evakuasi selalu terlihat jelas."
  },
  {
    kode: "rhk5_27",
    judulKasus: "Masuknya Orang Asing Tanpa Identitas ke Halaman Belakang",
    sumberReferensi: "Koordinasi Keamanan Perimeter Sekolah Rakyat",
    permasalahan: "Terpantau warga luar melintas mencari rumput di batas belakang gedung asrama tanpa melapor ke pos penjagaan depan.",
    solusi: "Berkoordinasi dengan petugas keamanan sekolah untuk pengamanan humanis, menutup celah pagar rusak, serta mengimbau siswa tidak berinteraksi dengan orang tak dikenal."
  },
  {
    kode: "rhk5_28",
    judulKasus: "Alat Pemadam Api Ringan (APAR) Dijadikan Mainan Oleh Siswa",
    sumberReferensi: "Pemeliharaan Alat Keselamatan Gedung",
    permasalahan: "Pin pengaman tabung APAR di koridor ditemukan lepas akibat ditarik-tarik siswa saat bercanda pulang sekolah.",
    solusi: "Memeriksa tekanan dan memasang kembali segel pengaman APAR bersama petugas sarana serta mengadakan edukasi fungsi vital alat keselamatan."
  },
  {
    kode: "rhk5_29",
    judulKasus: "Bermain di Dekat Parit atau Kolam Penampungan Air Saat Hujan",
    sumberReferensi: "Pencegahan Kecelakaan Lingkungan Alam Asrama",
    permasalahan: "Siswa bermain perahu kertas di tepi saluran drainase berarus deras saat hujan sore tanpa pengawasan.",
    solusi: "Memanggil seluruh anak kembali ke selasar beratap kering, memasang pagar pembatas area saluran dalam, dan mengalihkan kegiatan ke permainan dalam ruang."
  },
  {
    kode: "rhk5_30",
    judulKasus: "Mengendarai Sepeda atau Kendaraan Petugas Tanpa Izin",
    sumberReferensi: "Keselamatan Lalu Lintas Area Kampus Asrama",
    permasalahan: "Dua siswa mencoba menaiki sepeda motor petugas kebersihan yang kuncinya tertinggal di halaman belakang.",
    solusi: "Mengamankan kunci kendaraan segera, mengingatkan petugas agar tidak meninggalkan kunci terpasang, serta membina siswa terkait larangan mengendarai kendaraan di kampus."
  },
  {
    kode: "rhk5_31",
    judulKasus: "Pemadaman Listrik Mendadak di Malam Hari",
    sumberReferensi: "Prosedur Tanggap Darurat Pemadaman Asrama",
    permasalahan: "Seluruh kawasan asrama padam total akibat gangguan jaringan listrik pukul 20.45 WIB sehingga beberapa kamar panik berteriak.",
    solusi: "Menyalakan lampu darurat di tiap lorong utama, mengecek seluruh penghuni tetap berada di kamar masing-masing dengan tenang, dan menghubungi teknisi."
  },
  {
    kode: "rhk5_32",
    judulKasus: "Tindakan Vandalisme Mencoret Bangku Taman dan Papan Nama",
    sumberReferensi: "Pemeliharaan Ketertiban Fasilitas Umum",
    permasalahan: "Ditemukan goresan nama kelompok menggunakan batu tajam pada permukaan bangku taman beton sekolah.",
    solusi: "Mengidentifikasi penanggung jawab secara persuasif, mengarahkan perbaikan dan pengecatan ulang bangku taman di akhir pekan, serta menanamkan rasa memiliki fasilitas."
  },
  {
    kode: "rhk5_33",
    judulKasus: "Penggunaan Headset Terlalu Keras Hingga Tidak Mendengar Bel Darurat",
    sumberReferensi: "Keselamatan Pendengaran dan Kewaspadaan Siswa",
    permasalahan: "Saat simulasi evakuasi dan panggilan pengumuman asrama, seorang siswa di pojok perpustakaan tetap duduk karena telinganya tertutup headset penuh.",
    solusi: "Membatasi volume maksimal pemakaian pelantang telinga hanya pada jam belajar komputer resmi dan mewajibkan satu sisi telinga tetap peka lingkungan."
  },
  {
    kode: "rhk5_34",
    judulKasus: "Siswa Pingsan Mendadak Saat Upacara di Lapangan Terbuka",
    sumberReferensi: "Prosedur Evakuasi Medis Cepat Sekolah",
    permasalahan: "Di pertengahan amanat upacara Senin, seorang siswa tampak pucat limbung dan hampir terjatuh di barisan.",
    solusi: "Menangkap tubuh siswa agar tidak membentur aspal, mengevakuasi ke ruang UKS teduh, melonggarkan ikat pinggang/kerah, dan memberi minum manis hangat."
  },
  {
    kode: "rhk5_35",
    judulKasus: "Pelanggaran Jam Kunjungan Orang Tua Di Luar Hari Resmi",
    sumberReferensi: "Ketertiban Layanan Kunjungan Keluarga",
    permasalahan: "Anggota keluarga datang mendadak pada malam hari jam belajar dan meminta siswa keluar menemui di luar gerbang tanpa konfirmasi.",
    solusi: "Menyambut keluarga dengan ramah di pos layanan tamu, memfasilitasi pertemuan singkat maksimal 15 menit di ruang tamu resmi tanpa mengganggu jam malam asrama lain."
  },
  {
    kode: "rhk5_36",
    judulKasus: "Menyembunyikan Peralatan Praktik Bengkel atau Dapur di Kamar",
    sumberReferensi: "Kontrol Inventaris Barang Berisiko Asrama",
    permasalahan: "Obeng dan tang milik petugas pemeliharaan terbawa ke kamar tidur siswa dan dipakai membongkar mainan atau gembok.",
    solusi: "Mengumpulkan alat kerja kembali ke kotak perkakas bengkel dan melakukan pencatatan peminjaman ketat khusus untuk pekerjaan pemeliharaan."
  },
  {
    kode: "rhk5_37",
    judulKasus: "Ancaman Ular atau Binatang Berbisa Masuk Area Taman Asrama",
    sumberReferensi: "Kesiapsiagaan Lingkungan Alam Sekitar Asrama",
    permasalahan: "Saat musim penghujan, terlihat anak ular di semak dekat lapangan belakang yang memicu kehebohan siswa.",
    solusi: "Menjauhkan seluruh siswa masuk ke gedung aman, menghubungi petugas keamanan terlatih untuk evakuasi satwa, serta membersihkan semak belukar rutin."
  },
  {
    kode: "rhk5_38",
    judulKasus: "Kaca Jendela Kamar Retak Akibat Lemparan Bola Terlalu Keras",
    sumberReferensi: "Keamanan Permainan Dekat Bangunan Kaca",
    permasalahan: "Permainan sepak bola di selasar sempit menyebabkan kaca jendela kamar pecah berkeping-keping di dekat tempat tidur.",
    solusi: "Melarang anak mendekat, menyapu seluruh serpihan kaca dengan pengaman, memindahkan lokasi permainan bola ke lapangan rumput, dan mengganti kaca pecah segera."
  },
  {
    kode: "rhk5_39",
    judulKasus: "Penggunaan Air Panas Termos Tanpa Pengawasan Pada Siswa Kecil",
    sumberReferensi: "Pencegahan Luka Bakar di Lingkungan Asrama",
    permasalahan: "Siswa kelas awal mencoba menuang air mendidih dari dispenser panas sendiri untuk menyeduh mi sehingga hampir tersiram tangannya.",
    solusi: "Mengaktifkan pengunci pengaman keran air panas dan mewajibkan seluruh kebutuhan air panas dilayani oleh wali asuh jaga."
  },
  {
    kode: "rhk5_40",
    judulKasus: "Ketidakpatuhan Mengenakan Identitas Pengenal Saat Keluar Rombongan",
    sumberReferensi: "Protokol Pengamanan Kunjungan Luar Sekolah",
    permasalahan: "Saat hendak berangkat karyawisata edukasi, beberapa siswa melepas kartu tanda pengenal rombongan dan berpencar dari barisan.",
    solusi: "Melakukan penghitungan ulang jumlah peserta sebelum bus berangkat dan di setiap titik pemberhentian dengan pendamping kelompok kecil 10 anak per pengasuh."
  },
  {
    kode: "rhk5_41",
    judulKasus: "Laporan Kehilangan Barang Berulang Pada Salah Satu Blok Kamar",
    sumberReferensi: "Investigasi Persuasif Ketertiban Internal",
    permasalahan: "Dalam dua pekan terjadi tiga kali kehilangan uang saku dan jam tangan di satu blok kamar yang meresahkan penghuni.",
    solusi: "Mengaktifkan kembali penyimpanan barang berharga di loker pengasuhan, memperketat patroli jam kosong saat kelas berlangsung, dan melakukan pembinaan nilai amanah."
  },
  {
    kode: "rhk5_42",
    judulKasus: "Kebiasaan Memanjat Pohon Tinggi di Pekarangan Sekolah",
    sumberReferensi: "Keselamatan Bermain Anak di Luar Ruang",
    permasalahan: "Siswa berlomba memanjat dahan pohon mangga setinggi empat meter untuk memetik buah tanpa memperhatikan dahan rapuh.",
    solusi: "Menurunkan siswa dengan tenang, memangkas dahan rendah yang memicu pemanjatan berisiko, dan menyediakan galah pengait khusus di bawah pengawasan."
  },
  {
    kode: "rhk5_43",
    judulKasus: "Penolakan Pemeriksaan Tas Rutin Saat Pulang dari Libur Panjang",
    sumberReferensi: "Prosedur Screening Barang Bawaan Asrama",
    permasalahan: "Siswa enggan membuka tas ranselnya di meja pos kedatangan setelah liburan akhir semester karena mengaku membawa barang pribadi.",
    solusi: "Menjelaskan bahwa pemeriksaan terbuka didampingi wali asuh dilakukan serentak untuk seluruh siswa demi mencegah barang berbahaya dan rokok masuk asrama."
  },
  {
    kode: "rhk5_44",
    judulKasus: "Gangguan Penerangan Jalan Setapak Antara Sekolah dan Asrama",
    sumberReferensi: "Pengamanan Jalur Jalan Kaki Malam Hari",
    permasalahan: "Dua tiang lampu taman di jalur menuju ruang makan dan musala padam sehingga area tersebut gelap gulita selepas magrib.",
    solusi: "Memasang senter penjagaan sementara, mendampingi barisan berjalan kaki melintasi jalur tersebut, dan mengajukan penggantian bohlam segera ke bagian sarana."
  },
  {
    kode: "rhk5_45",
    judulKasus: "Terjebak di Kamar Mandi Karena Kunci Pintu Macet",
    sumberReferensi: "Respon Cepat Keselamatan Ruang Tertutup",
    permasalahan: "Gagang kunci kamar mandi patah di dalam sehingga seorang siswa panik berteriak tidak bisa keluar.",
    solusi: "Menenangkan siswa dari luar pintu sambil membuka engsel atau slot darurat bersama petugas pemeliharaan dalam waktu kurang dari lima menit."
  },
  {
    kode: "rhk5_46",
    judulKasus: "Menyebarkan Foto Teman Yang Sedang Sakit atau Kurang Pantas",
    sumberReferensi: "Perlindungan Jejak Digital dan Privasi Anak",
    permasalahan: "Saat jadwal pegang ponsel singkat di akhir pekan, siswa memotret temannya yang sedang tertidur menganga untuk dijadikan lelucon grup.",
    solusi: "Memastikan foto tersebut dihapus permanen di hadapan pemiliknya, menjelaskan aturan etika privasi foto, dan mencabut sementara hak akses gawai akhir pekan."
  },
  {
    kode: "rhk5_47",
    judulKasus: "Kebisingan Musik Keras Dari Kamar Saat Malam Hari",
    sumberReferensi: "Ketertiban Jam Tenang Malam Asrama",
    permasalahan: "Pemutar audio portabel disetel dengan volume maksimal oleh satu kamar pada pukul 21.45 WIB hingga mengganggu kamar tetangga.",
    solusi: "Mengamankan pemutar audio hingga esok sore dan menegaskan kesepakatan jam hening nasional asrama mulai pukul 21.30 WIB."
  },
  {
    kode: "rhk5_48",
    judulKasus: "Ketidaksesuaian Daftar Penghuni Menginap Saat Malam Hari",
    sumberReferensi: "Akurasi Pencatatan Kehadiran Malam",
    permasalahan: "Saat absen malam, seorang siswa bertukar tempat tidur ke kamar teman tanpa melapor sehingga wali asuh mengira anak tersebut hilang.",
    solusi: "Menegaskan kewajiban setiap siswa tidur di ranjang masing-masing dan melarang pindah kamar tanpa izin tertulis kepala asrama."
  },
  {
    kode: "rhk5_49",
    judulKasus: "Penumpukan Sampah Plastik di Saluran Hujan Asrama",
    sumberReferensi: "Pencegahan Genangan dan Keamanan Kesehatan Lingkungan",
    permasalahan: "Ketika hujan lebat turun, air selokan meluap ke teras kamar karena saringan pembuangan tersumbat bungkus plastik.",
    solusi: "Menggerakkan kerja bakti pembersihan selokan dan saringan bersama warga asrama setelah hujan reda serta menertibkan pembuangan sampah."
  },
  {
    kode: "rhk5_50",
    judulKasus: "Kesiapan Menghadapi Latihan Simulasi Gempa dan Kebakaran",
    sumberReferensi: "Manajemen Risiko Bencana Lingkungan Sekolah Rakyat",
    permasalahan: "Banyak siswa masih bercanda dan berlari saling mendahului saat sirene latihan simulasi evakuasi bencana dibunyikan.",
    solusi: "Melatih ulang langkah lindungi kepala, berjalan cepat tanpa berlari mendorong, dan berkumpul tertib di titik kumpul lapangan terbuka."
  }
];

const RHK6_KASUS: RawKasusHarian[] = [
  {
    kode: "rhk6_01",
    judulKasus: "Penyiapan Pre-Flight Drone Sebelum Pemetaan Udara Kawasan",
    sumberReferensi: "SOP Penugasan Kepala Sekolah & Dokumentasi Udara",
    permasalahan: "Dalam pelaksanaan tugas liputan udara lingkungan Sentra Budi Perkasa, operator perlu memastikan kondisi baterai, baling-baling, kompas, dan gimbal aman sebelum lepas landas.",
    solusi: "Menjalankan daftar periksa pra-terbang meliputi kalibrasi IMU/kompas di area datar bebas logam, pemeriksaan kuncian baling-baling, pemasangan ND filter sesuai cahaya, serta pengecekan surat tugas."
  },
  {
    kode: "rhk6_02",
    judulKasus: "Pelaksanaan Shoot Orbit 360 Derajat Gedung Utama Asrama",
    sumberReferensi: "Panduan Tahapan Sinematik Penerbangan Drone",
    permasalahan: "Rekaman pengenalan bangunan utama Sentra Budi Perkasa kerap tampak goyang atau kehilangan titik pusat ketika digerakkan secara manual tanpa pola terukur.",
    solusi: "Menerapkan teknik Shoot Orbit (POI 360°) pada mode terbang CineSmooth dengan mengunci titik fokus gedung utama, menjaga ketinggian konstan dan jarak aman bebas pohon/tiang."
  },
  {
    kode: "rhk6_03",
    judulKasus: "Penerapan Establishing Ascending Reveal dari Gerbang Kawasan",
    sumberReferensi: "Produksi Video Profil Sekolah Rakyat & Sentra",
    permasalahan: "Pembukaan video profil sering terasa datar jika langsung menyorot atap gedung tanpa membangun konteks pintu gerbang dan bentang lingkungan sekitar.",
    solusi: "Melakukan manuver vertikal naik perlahan disertai gerakan tilt-down halus dari papan nama gerbang menuju lanskap penuh lingkungan Sentra Budi Perkasa."
  },
  {
    kode: "rhk6_04",
    judulKasus: "Pengambilan Gambar Pull-Away (Dronie) Menunjukkan Luas Kompleks",
    sumberReferensi: "Teknik Sinematografi Udara Berbasis Penugasan",
    permasalahan: "Sulit menggambarkan hubungan letak antara gedung sekolah, asrama, masjid, dan lapangan olahraga hanya dari tangkapan kamera permukaan tanah.",
    solusi: "Menjalankan tahap Pull-Away diagonal mundur sekaligus menanjak dengan kecepatan stabil 24/30 fps guna membuka kesatuan tata letak kawasan dalam satu tarikan gambar."
  },
  {
    kode: "rhk6_05",
    judulKasus: "Tracking Rendah & Parallax Fly-By Sepanjang Koridor Taman",
    sumberReferensi: "Dokumentasi Estetika Lingkungan Berasrama",
    permasalahan: "Tangkapan udara dari ketinggian ekstrem sering membuat suasana taman dan interaksi bangunan kehilangan kesan kedalaman dimensi.",
    solusi: "Mengambil gambar menyamping sejajar pepohonan taman dan selasar gedung pada ketinggian menengah aman dengan pengamat lapangan mendampingi arah lintasan."
  },
  {
    kode: "rhk6_06",
    judulKasus: "Pengambilan Bird's-Eye Top-Down 90 Derajat dan Closing RTH",
    sumberReferensi: "Pelaporan Visual Pemetaan Kawasan Pendidikan",
    permasalahan: "Pimpinan memerlukan dokumentasi sudut tegak lurus dari atas untuk meninjau keteraturan jalur pejalan kaki, area parkir, dan kebun sekolah.",
    solusi: "Menurunkan sudut kamera tegak lurus 90° ke arah bawah pada ketinggian aman lalu menutup misi dengan prosedur pendaratan terarah serta pencadangan kartu memori."
  },
  {
    kode: "rhk6_07",
    judulKasus: "Pengawasan Keamanan Zona Terbang dari Aktivitas Siswa di Lapangan",
    sumberReferensi: "Keselamatan Operasi Drone Lingkungan Sekolah",
    permasalahan: "Saat drone bersiap lepas landas di lapangan utama, sejumlah siswa berlarian mendekat karena penasaran melihat pesawat kecil tersebut.",
    solusi: "Menetapkan radius steril 10 meter menggunakan kerucut pembatas, menugaskan pendamping pengawas kerumunan, dan memberikan edukasi singkat sebelum penerbangan."
  },
  {
    kode: "rhk6_08",
    judulKasus: "Penyesuaian Jadwal Terbang Menghindari Angin Kencang dan Mendung",
    sumberReferensi: "Manajemen Cuaca Dokumentasi Lapangan",
    permasalahan: "Hembusan angin siang di atas atap asrama melebihi ambang stabilitas aman dan pencahayaan matahari terlalu keras menyebabkan bayangan tajam.",
    solusi: "Menjadwalkan ulang misi penerbangan ke rentang waktu golden hour pagi pukul 06.30–08.00 WIB atau sore pukul 16.00–17.30 WIB saat angin tenang dan cahaya lembut."
  },
  {
    kode: "rhk6_09",
    judulKasus: "Pelaksanaan Laporan Harian Terintegrasi Tepat Waktu di Akhir Shift",
    sumberReferensi: "Tata Naskah Dinas Kementerian Sosial",
    permasalahan: "Wali asuh sering menunda pencatatan kejadian harian hingga akhir pekan sehingga detail jam, saksi, dan tindak lanjut mulai terlupakan.",
    solusi: "Membiasakan pengisian catatan poin kejadian segera pada jam hening malam dan merapikan laporan utuh sebelum serah terima pergantian tugas."
  },
  {
    kode: "rhk6_10",
    judulKasus: "Pengarsipan Foto Dokumentasi Kegiatan dengan Skala dan Keterangan Rapi",
    sumberReferensi: "Standar Bukti Fisik Kinerja ASN/Wali Asuh",
    permasalahan: "Foto kegiatan pembinaan banyak tersimpan di galeri tanpa catatan tanggal, nama kegiatan, dan penyesuaian skala ukuran saat disusun menjadi lampiran.",
    solusi: "Mengelompokkan foto harian ke dalam folder bertanggal, menyusun tabel laporan kegiatan bernomor lengkap dengan keterangan singkat, dan menyamakan skala tampilannya."
  },
  {
    kode: "rhk6_11",
    judulKasus: "Koordinasi Serah Terima Tugas Lintas Shift Antar Wali Asuh",
    sumberReferensi: "Operasional Asrama Berkesinambungan 24 Jam",
    permasalahan: "Informasi mengenai siswa yang baru mengalami demam sore atau izin pulang tertunda tidak tersampaikan ke petugas shift malam.",
    solusi: "Menyelenggarakan sesi timbang terima lisan dan tertulis selama 10 menit di buku kendali pos pengasuhan setiap pergantian jadwal dinas."
  },
  {
    kode: "rhk6_12",
    judulKasus: "Pengumpulan Bahan Laporan Rapat Evaluasi Mingguan Bersama Kepala Sekolah",
    sumberReferensi: "Akuntabilitas Kinerja Pengasuhan Sekolah Rakyat",
    permasalahan: "Menjelang rapat evaluasi Jumat siang, data rekapitulasi kehadiran apel, kasus menonjol, dan tindak lanjut masih terpencar di catatan pribadi.",
    solusi: "Menghimpun ringkasan mingguan per RHK setiap Kamis malam ke dalam satu berkas terstruktur beserta rekomendasi kebutuhan sarana atau konseling."
  },
  {
    kode: "rhk6_13",
    judulKasus: "Penerapan RPP Harian Pengasuhan dalam Pembinaan Karakter Kamar",
    sumberReferensi: "Panduan RPP Terarah Pengasuhan dan Pendidikan Anak",
    permasalahan: "Kegiatan pembinaan adab malam di asrama berjalan spontan tanpa rincian tujuan pengasuhan, langkah terukur, dan evaluasi hasil yang jelas.",
    solusi: "Menyusun RPP Harian terstruktur lengkap dengan brainstorming, permainan edukatif sopan santun, alur tahap kegiatan, serta persetujuan pengusul dan kepala sekolah."
  },
  {
    kode: "rhk6_14",
    judulKasus: "Penyiapan Bahan Presentasi Profil Pengasuhan Untuk Kunjungan Tamu",
    sumberReferensi: "Tugas Kedinasan Non-Rutin Pimpinan Sekolah",
    permasalahan: "Sekolah menerima jadwal kunjungan kerja mendadak yang membutuhkan paparan ringkas rutinitas pengasuhan dan foto capaian terbaru.",
    solusi: "Menyusun ringkasan visual capaian RHK 1 hingga 6 beserta galeri kegiatan terverifikasi dan mengonfirmasi alur paparan bersama pimpinan."
  },
  {
    kode: "rhk6_15",
    judulKasus: "Audit Kelengkapan Inventaris Perlengkapan Tidur dan Lemari Awal Bulan",
    sumberReferensi: "Manajemen Aset Sarana Prasarana Asrama",
    permasalahan: "Beberapa engsel pintu lemari longgar, lampu kamar berkedip, dan kunci ranjang rusak belum terdata serentak dalam laporan pemeliharaan.",
    solusi: "Melakukan penyisiran kamar per kamar pada minggu pertama setiap bulan menggunakan formulir cek sarana serta menyerahkan daftar perbaikan ke bagian umum."
  },
  {
    kode: "rhk6_16",
    judulKasus: "Pendampingan Kegiatan Pengabdian Masyarakat atau Bakti Sosial Siswa",
    sumberReferensi: "Surat Tugas Eksternal Lingkungan Sentra",
    permasalahan: "Selama kegiatan bakti sosial di lingkungan sekitar sentra, pembagian kelompok siswa dan dokumentasi kegiatan belum terkoordinasi rapi.",
    solusi: "Membagi kelompok pendamping kecil, memastikan keselamatan jalan anak, mendokumentasikan setiap tahap kegiatan, dan menyusun laporan pertanggungjawaban tugas."
  },
  {
    kode: "rhk6_17",
    judulKasus: "Peningkatan Kapasitas Wali Asuh Melalui Diklat dan Refleksi Sejawat",
    sumberReferensi: "Pengembangan Kompetensi Tenaga Kependidikan",
    permasalahan: "Penanganan beberapa kasus perilaku remaja asrama memerlukan pembaruan teknik komunikasi empatik agar lebih efektif di lapangan.",
    solusi: "Mengikuti pelatihan teknis pengasuhan, mencatat rangkuman materi pokok bahasan, dan mempraktikkan metode baru tersebut bersama tim wali asuh lainnya."
  },
  {
    kode: "rhk6_18",
    judulKasus: "Penyusunan Rekapitulasi Penilaian Sikap Siswa untuk Rapor Pengasuhan",
    sumberReferensi: "Kolaborasi Wali Asuh dan Wali Kelas",
    permasalahan: "Penilaian karakter asrama perlu diselaraskan dengan catatan akademik sekolah menjelang pembagian laporan hasil belajar semester.",
    solusi: "Mengolah catatan perkembangan harian tiap anak asuh dalam aspek kemandirian, ibadah, kebersihan, dan adab menjadi deskripsi naratif yang objektif."
  },
  {
    kode: "rhk6_19",
    judulKasus: "Dokumentasi Udara Pemantauan Kerapian Taman dan Area Terbuka Hijau",
    sumberReferensi: "Penugasan Pengawasan Lingkungan Sentra Budi Perkasa",
    permasalahan: "Pihak sekolah membutuhkan sudut pandang menyeluruh terhadap kondisi kebersihan atap, talang air, dan penataan taman sentra pasca penghijauan.",
    solusi: "Menerbangkan drone mengikuti lintasan pemetaan grid tinggi sedang dengan resolusi tajam dan menyerahkan berkas foto beserta catatan temuan area."
  },
  {
    kode: "rhk6_20",
    judulKasus: "Pelaksanaan Tugas Piket Penyambutan Kedatangan Rombongan Baru",
    sumberReferensi: "Panitia Penerimaan Peserta Didik Baru Asrama",
    permasalahan: "Pada hari kedatangan siswa baru bersama orang tuanya, area registrasi dan pengantaran ke kamar sering mengalami penumpukan antrean.",
    solusi: "Menyiapkan meja verifikasi berkas berurutan, label kamar jelas, dan tim pengantar ramah agar keluarga merasa disambut hangat dan tertib."
  },
  {
    kode: "rhk6_21",
    judulKasus: "Pengelolaan Data Kebutuhan Medis Khusus Penghuni Asrama",
    sumberReferensi: "Administrasi Kesehatan Terpadu Sekolah Rakyat",
    permasalahan: "Daftar riwayat alergi makanan, asma, dan penglihatan siswa belum terpasang pada papan kendali internal ruang pengasuh jaga.",
    solusi: "Menyusun daftar pantau kesehatan rahasia yang rapi di meja pos pengasuh serta memperbaruinya setiap ada pemeriksaan rutin baru."
  },
  {
    kode: "rhk6_22",
    judulKasus: "Pengaturan Jadwal Penggunaan Ruang Aula dan Lapangan Lintas Unit",
    sumberReferensi: "Koordinasi Operasional Sarana Sekolah",
    permasalahan: "Jadwal latihan pramuka, kegiatan literasi asrama, dan rapat sekolah kerap berbenturan pemakaian aula utama.",
    solusi: "Mengelola kalender peminjaman ruangan terpadu mingguan bersama tata usaha sekolah sehingga seluruh agenda berjalan lancar tanpa tumpang tindih."
  },
  {
    kode: "rhk6_23",
    judulKasus: "Pelaksanaan Brainstorming Adab dan Kehidupan Sehari-Hari di Kamar",
    sumberReferensi: "Metode Pengasuhan Partisipatif Berbasis Anak",
    permasalahan: "Penjelasan tata tertib satu arah sering cepat dilupakan siswa dibandingkan nilai-nilai yang mereka gali dan sepakati bersama.",
    solusi: "Memimpin sesi brainstorming 15 menit menggunakan pertanyaan pemantik masalah nyata asrama agar siswa merumuskan sendiri kesepakatan sopan santun."
  },
  {
    kode: "rhk6_24",
    judulKasus: "Pembuatan Media Permainan Edukatif Sopan Santun untuk Malam Akrab",
    sumberReferensi: "Kreativitas Pembinaan Karakter Asrama",
    permasalahan: "Anak usia sekolah cepat merasa bosan apabila malam pembinaan hanya diisi ceramah panjang tanpa aktivitas gerak dan permainan.",
    solusi: "Merancang permainan peran kartu situasi adab, tebak etika antre, dan estafet kalimat santun yang menghubungkan keseruan bermain dengan tujuan pengasuhan."
  },
  {
    kode: "rhk6_25",
    judulKasus: "Verifikasi Kelengkapan Laporan Kinerja Bulanan Tepat Sebelum Tenggat",
    sumberReferensi: "Tertib Administrasi SKP dan Laporan Kinerja",
    permasalahan: "Tanda tangan pejabat penilai, penomoran surat, dan kesesuaian tanggal antara dokumen utama dan lampiran kerap terlewat saat terburu-buru.",
    solusi: "Melakukan pemeriksaan silang halaman demi halaman meliputi judul RHK, narasi fakta lapangan, tabel dokumentasi, serta blok persetujuan pengusul dan kepala sekolah."
  },
  {
    kode: "rhk6_26",
    judulKasus: "Pengawasan Kalibrasi Warna dan Ketajaman Video Profil Drone Sentra",
    sumberReferensi: "Standar Pasca-Produksi Dokumentasi Pimpinan",
    permasalahan: "Rekaman udara antar penerbangan pagi dan sore memiliki warna langit dan eksposur yang kontras berbeda saat hendak digabungkan.",
    solusi: "Menjaga setelan manual shutter speed 2x frame rate dan profil warna netral konsisten selama perekaman agar hasil akhir menyatu halus."
  },
  {
    kode: "rhk6_27",
    judulKasus: "Pendampingan Kunjungan Edukatif Siswa ke Sentra Kerajinan Luar",
    sumberReferensi: "Surat Tugas Pendamping Lapangan Sekolah",
    permasalahan: "Di lokasi kunjungan luar, anak-anak sangat antusias dan berpotensi berpencar dari pemandu lapangan jika tidak diatur dalam kelompok kecil.",
    solusi: "Menetapkan pasangan teman sebaya saling menjaga, memantau absen di tiap perpindahan area, dan mendokumentasikan proses belajar anak secara runtut."
  },
  {
    kode: "rhk6_28",
    judulKasus: "Penyusunan Rencana Pembinaan Mingguan Menghadapi Bulan Puasa/Hari Besar",
    sumberReferensi: "Adaptasi Jadwal Operasional Khusus Asrama",
    permasalahan: "Perubahan jam makan sahur/pagi, jadwal sekolah, dan waktu istirahat pada momentum hari besar keagamaan membutuhkan penyesuaian pola asuh.",
    solusi: "Merancang jadwal harian adaptif bersama pimpinan asrama dan menyosialisasikannya jauh hari lewat papan pengumuman serta apel pembiasaan."
  },
  {
    kode: "rhk6_29",
    judulKasus: "Koordinasi Pengadaan Bahan Habis Pakai Kebersihan Kamar",
    sumberReferensi: "Pengelolaan Logistik Harian Asrama",
    permasalahan: "Stok sapu, pel, pewangi lantai, dan kantong sampah sering habis mendadak di tengah pekan karena belum dicatat ambang minimalnya.",
    solusi: "Menghitung kebutuhan pemakaian mingguan per gedung dan mengajukan pengadaan stok cadangan satu minggu sebelum habis."
  },
  {
    kode: "rhk6_30",
    judulKasus: "Dokumentasi Perkembangan Kebun Toga dan Hidroponik Bina Asuh",
    sumberReferensi: "Program Kemandirian Lingkungan Sentra Budi Perkasa",
    permasalahan: "Progres perawatan tanaman obat keluarga dan kebun sayur yang dirawat siswa bersama wali asuh belum tercatat periodik dalam laporan capaian.",
    solusi: "Mengambil foto kondisi tanaman dari sudut pembanding yang sama setiap pekan serta mencatat keterlibatan piket penyiraman siswa."
  },
  {
    kode: "rhk6_31",
    judulKasus: "Pengawasan Keselamatan Penyimpanan Baterai LiPo Drone Setelah Misi",
    sumberReferensi: "Keselamatan Peralatan Dokumentasi Udara",
    permasalahan: "Baterai drone yang masih panas seusai terbang langsung dimasukkan ke tas tertutup atau diisi daya berulang dalam kondisi penuh.",
    solusi: "Mendinginkan baterai di suhu ruang 20 menit, menggunakan tas tahan api penyimpanan, dan menjaga mode daya simpan bila tidak digunakan lebih dari 3 hari."
  },
  {
    kode: "rhk6_32",
    judulKasus: "Menjembatani Komunikasi Orang Tua dengan Guru Mata Pelajaran",
    sumberReferensi: "Sinergi Tri-Sentra Pendidikan Asrama",
    permasalahan: "Orang tua siswa dari daerah jauh bingung menanyakan perkembangan nilai anaknya karena perbedaan jadwal kerja guru.",
    solusi: "Menjadi penghubung santun yang menghimpun catatan kemajuan akademik dari wali kelas dan menyampaikannya secara utuh saat panggilan resmi orang tua."
  },
  {
    kode: "rhk6_33",
    judulKasus: "Penyiapan Ruang Tamu Asrama Untuk Asesmen Kesejahteraan Sosial",
    sumberReferensi: "Dukungan Tugas Pekerja Sosial dan Konselor",
    permasalahan: "Sesi konseling mendalam anak sempat terganggu lalu-lalang siswa lain di koridor karena ruang pertemuan belum tertata kondusif.",
    solusi: "Menyiapkan ruang diskusi tenang yang menjaga privasi suara, mengatur jadwal bebas gangguan, dan memastikan keamanan anak selama sesi berlangsung."
  },
  {
    kode: "rhk6_34",
    judulKasus: "Penataan Arsip Surat Tugas dan Disposisi Kepala Sekolah",
    sumberReferensi: "Tata Persuratan Kedinasan Sekolah Rakyat",
    permasalahan: "Lembar surat tugas kegiatan luar atau penerbangan drone kerap tercecer setelah kegiatan selesai tanpa bukti serah terima arsip.",
    solusi: "Mengarsipkan setiap salinan surat tugas bertanda tangan lengkap bersama bukti foto dan ringkasan hasil pelaksanaan di map ordner khusus."
  },
  {
    kode: "rhk6_35",
    judulKasus: "Pelaksanaan Survei Kepuasan Kenyamanan Kamar oleh Warga Asrama",
    sumberReferensi: "Pengasuhan Partisipatif dan Ramah Anak",
    permasalahan: "Beberapa keluhan kecil anak mengenai ventilasi, air kamar mandi, atau penerangan meja belajar baru terdengar setelah berlangsung lama.",
    solusi: "Membuka lembar umpan balik singkat bulanan di tiap kamar guna mendeteksi keluhan sarana dan kenyamanan sejak dini."
  },
  {
    kode: "rhk6_36",
    judulKasus: "Pengujian Penguasaan SOP Keadaan Darurat oleh Tim Jaga Baru",
    sumberReferensi: "Pembinaan Kesiapsiagaan Tenaga Pengasuh",
    permasalahan: "Wali asuh baru belum sepenuhnya hafal nomor darurat puskesmas terdekat, letak kotak P3K utama, dan panel sakelar listrik gedung.",
    solusi: "Melakukan orientasi keliling fasilitas keamanan gedung di minggu pertama tugas beserta kartu saku nomor kontak darurat terpadu."
  },
  {
    kode: "rhk6_37",
    judulKasus: "Pembuatan Materi Edukasi Visual Poster Adab di Koridor Asrama",
    sumberReferensi: "Lingkungan Kaya Pesan Karakter Sekolah Rakyat",
    permasalahan: "Pengingat tertulis yang ditempel sebelumnya terlalu panjang penuh teks sehingga kurang diperhatikan siswa saat melintas.",
    solusi: "Merancang poster ringkas bergambar dengan kalimat ajakan hangat seperti ketuk pintu, hemat air, dan senyum sapa untuk dipasang di titik strategis."
  },
  {
    kode: "rhk6_38",
    judulKasus: "Evaluasi Kesesuaian Menu Harian Dapur dengan Selera Gizi Anak",
    sumberReferensi: "Koordinasi Gizi dan Dapur Asrama",
    permasalahan: "Pada menu olahan tertentu hampir separuh piring meninggalkan sisa berlebih karena bumbu terlalu pedas atau tekstur terlalu keras bagi siswa kecil.",
    solusi: "Mencatat hasil pengamatan tingkat penerimaan menu di ruang makan selama sepekan dan menyampaikannya sebagai masukan konstruktif kepada petugas dapur."
  },
  {
    kode: "rhk6_39",
    judulKasus: "Penerapan Skema Bertahap RPP Harian untuk Anak Berkebutuhan Khusus Ringan",
    sumberReferensi: "Pendidikan Inklusif Berbasis Asrama",
    permasalahan: "Satu siswa memerlukan waktu dan langkah pemecahan instruksi lebih sederhana dibanding teman sebayanya saat sesi pembinaan kelompok.",
    solusi: "Menyesuaikan indikator terukur pada langkah kegiatan RPP harian dengan panduan gambar visual serta pendampingan berpasangan yang sabar."
  },
  {
    kode: "rhk6_40",
    judulKasus: "Pengamanan Jalur Penerbangan Drone dari Gangguan Kabel Udara Sentra",
    sumberReferensi: "Analisis Risiko Pra-Terbang Lingkungan Asrama",
    permasalahan: "Pada beberapa koridor samping gedung terdapat bentangan kabel jaringan internet dan listrik yang tipis dan sulit terlihat di layar remote.",
    solusi: "Melakukan survei jalan kaki memetakan posisi seluruh kabel udara sebelum terbang dan menetapkan ketinggian minimal terbang di atas puncak tiang tertinggi."
  },
  {
    kode: "rhk6_41",
    judulKasus: "Penyiapan Upacara Peringatan Hari Besar Nasional di Lingkungan Sekolah",
    sumberReferensi: "Surat Tugas Panitia Hari Besar Sekolah",
    permasalahan: "Petugas pengibar bendera, pembaca doa, dan perlengkapan tata suara membutuhkan latihan terpadu agar berjalan khidmat tanpa kendala.",
    solusi: "Mendampingi gladi bersih sore hari sebelumnya bersama pembina upacara dan memastikan kelengkapan seragam petugas sejak malam hari."
  },
  {
    kode: "rhk6_42",
    judulKasus: "Penghimpunan Testimoni Positif Perubahan Perilaku Siswa Setelah Pembinaan",
    sumberReferensi: "Evaluasi Dampak Program Pengasuhan",
    permasalahan: "Keberhasilan perubahan adab sopan santun anak belum terdokumentasi secara nyata sebagai bukti efektivitas program pengasuhan asrama.",
    solusi: "Mencatat perkembangan spesifik sebelum dan sesudah penerapan RPP Harian serta menghimpun masukan dari guru kelas dan wali kamar."
  },
  {
    kode: "rhk6_43",
    judulKasus: "Koordinasi Pengantaran Siswa Mengikuti Lomba Tingkat Kota/Kabupaten",
    sumberReferensi: "Tugas Pendampingan Kontingen Sekolah Rakyat",
    permasalahan: "Peserta lomba membutuhkan penyiapan perlengkapan khusus, sarapan pagi lebih awal, serta ketenangan mental sebelum tampil di lokasi.",
    solusi: "Berkoordinasi dengan bagian dapur untuk bekal pagi, memeriksa kesiapan berkas lomba malam sebelumnya, dan mendampingi penuh hingga kembali ke asrama."
  },
  {
    kode: "rhk6_44",
    judulKasus: "Pembersihan Berkala Lensa Kamera, Gimbal, dan Sensor Drone Sekolah",
    sumberReferensi: "Perawatan Perangkat Kerja Dokumentasi Visual",
    permasalahan: "Debu lapangan dan bercak jari di kaca lensa menyebabkan pantulan buram pada hasil video dan foto dokumentasi udara.",
    solusi: "Membersihkan permukaan lensa dan sensor penghindar rintangan menggunakan blower udara serta kain mikrofiber khusus setiap selesai penugasan."
  },
  {
    kode: "rhk6_45",
    judulKasus: "Penerapan Sistem Cadangan Data Dokumentasi Kegiatan Harian",
    sumberReferensi: "Keamanan Arsip Digital Laporan Sekolah",
    permasalahan: "Risiko kerusakan perangkat genggam atau kartu memori dapat menghilangkan bukti foto kegiatan pembinaan sepanjang satu bulan penuh.",
    solusi: "Memindahkan foto dokumentasi dan rekaman udara ke penyimpanan komputer arsip sekolah setiap akhir pekan dengan penamaan tanggal dan kode RHK."
  },
  {
    kode: "rhk6_46",
    judulKasus: "Pendampingan Pemeriksaan Kesehatan Berkala dari Puskesmas Mitra",
    sumberReferensi: "Koordinasi Lintas Sektor Layanan Kesehatan Anak",
    permasalahan: "Saat jadwal penjaringan kesehatan massal tiba, beberapa siswa takut jarum suntik atau pemeriksaan gigi sehingga memperlambat antrean.",
    solusi: "Menyiapkan alur antre yang tenang, memberi pemahaman ramah fungsi pemeriksaan kesehatan, dan menemani siswa saat giliran pemeriksaan berlangsung."
  },
  {
    kode: "rhk6_47",
    judulKasus: "Pengisian Buku Kendali Tamu dan Barang Titipan Keluarga",
    sumberReferensi: "Tertib Layanan Informasi Pos Pengasuhan",
    permasalahan: "Titipan perlengkapan sekolah atau makanan kering dari keluarga terkadang tidak terdata nama penerima dan tanggal titipnya.",
    solusi: "Mencatat setiap titipan dalam buku penerimaan lengkap dengan kondisi barang dan meminta tanda terima siswa saat diserahkan."
  },
  {
    kode: "rhk6_48",
    judulKasus: "Persiapan Laporan Akhir Semester Kinerja Wali Asuh Secara Menyeluruh",
    sumberReferensi: "Evaluasi Tahunan Pengelolaan Asrama Sekolah Rakyat",
    permasalahan: "Menyusun rangkuman enam bulan pembinaan terasa berat bila baru dirintis pada minggu terakhir semester.",
    solusi: "Menggabungkan arsip laporan bulanan yang sudah tersusun rapi berdasarkan enam RHK utama, melampirkan tabel rekap kegiatan, dan memfinalisasi bersama kepala sekolah."
  },
  {
    kode: "rhk6_49",
    judulKasus: "Penyerahan Hasil Rekaman Sinematik Udara & Evaluasi Bersama Kepala Sekolah",
    sumberReferensi: "Finalisasi Surat Tugas Penerbangan Drone Sentra",
    permasalahan: "Setelah misi terbang enam tahap sinematik selesai di Sentra Budi Perkasa, pimpinan perlu meninjau ketepatan sudut, keamanan rekaman, dan kelayakan publikasi.",
    solusi: "Menyajikan pratinjau hasil suntingan orbit, reveal, tracking, dan bird's-eye kepada Kepala Sekolah disertai catatan rute terbang aman serta pengesahan laporan tugas."
  },
  {
    kode: "rhk6_50",
    judulKasus: "Penyusunan Rekomendasi Rencana Tindak Lanjut Pengasuhan Bulan Berikutnya",
    sumberReferensi: "Siklus Perbaikan Berkelanjutan Program Asrama",
    permasalahan: "Laporan kegiatan kerap berhenti hanya pada uraian kejadian masa lalu tanpa memetakan fokus perbaikan pembinaan anak pada bulan mendatang.",
    solusi: "Merumuskan tiga prioritas penguatan adab, kedisiplinan, dan kemandirian anak berdasarkan pola kasus bulan berjalan untuk diajukan kepada kepala sekolah."
  }
];

function buildGroup(rhk: string, list: RawKasusHarian[]): Record<string, DailyPreset> {
  const result: Record<string, DailyPreset> = {};
  for (const item of list) {
    result[item.kode] = {
      targetRhk: rhk,
      judul: OFFICIAL_RHK_TITLES[rhk] || OFFICIAL_RHK_TITLES["1"],
      label: item.judulKasus,
      permasalahan: item.permasalahan,
      solusi: item.solusi,
      sumberReferensi: item.sumberReferensi,
      isKasusHarianAsrama: true
    };
  }
  return result;
}

export const KASUS_HARIAN_300: Record<string, DailyPreset> = {
  ...buildGroup("1", RHK1_KASUS),
  ...buildGroup("2", RHK2_KASUS),
  ...buildGroup("3", RHK3_KASUS),
  ...buildGroup("4", RHK4_KASUS),
  ...buildGroup("5", RHK5_KASUS),
  ...buildGroup("6", RHK6_KASUS)
};
