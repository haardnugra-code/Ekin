import express, { Request } from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.set("trust proxy", true);

function getCliArg(flag: string): string | null {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 && process.argv[idx + 1] ? process.argv[idx + 1] : null;
}

const PORT = parseInt(getCliArg("--port") || process.env.PORT || "3000", 10);
const HOST = getCliArg("--host") || process.env.HOST || "0.0.0.0";

app.use(express.json({ limit: "50mb" }));

// ============================================================================
// SERVER-SIDE IP DEMO QUOTA & HMAC BEARER SESSION (1 Laporan / IP Address)
// ============================================================================
const DEMO_REPORT_LIMIT = 1;
const DEMO_TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 jam
const DEMO_SESSION_SECRET =
  process.env.DEMO_SESSION_SECRET || crypto.randomBytes(32).toString("hex");

const DATA_DIR = path.resolve(process.cwd(), ".data");
const DEMO_QUOTA_FILE = path.resolve(DATA_DIR, "demo-ip-quota.json");

interface DemoIpRecord {
  ip: string;
  usedCount: number;
  limit: number;
  firstLoginAt: string;
  lastLoginAt: string;
  lastGeneratedAt?: string;
}

const demoIpMap = new Map<string, DemoIpRecord>();
let demoPersistChain: Promise<void> = Promise.resolve();

function ensureSafeDataPath(targetPath: string): string {
  const resolved = path.resolve(targetPath);
  if (resolved !== DATA_DIR && !resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error("Invalid storage path");
  }
  return resolved;
}

function hydrateDemoQuotaStore(): void {
  try {
    ensureSafeDataPath(DEMO_QUOTA_FILE);
    if (!fs.existsSync(DEMO_QUOTA_FILE)) {
      return;
    }
    const raw = fs.readFileSync(DEMO_QUOTA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      for (const [ip, rec] of Object.entries(parsed)) {
        if (rec && typeof rec === "object") {
          const r = rec as Partial<DemoIpRecord>;
          demoIpMap.set(ip, {
            ip,
            usedCount: typeof r.usedCount === "number" && r.usedCount >= 0 ? r.usedCount : 0,
            limit: DEMO_REPORT_LIMIT,
            firstLoginAt: typeof r.firstLoginAt === "string" ? r.firstLoginAt : new Date().toISOString(),
            lastLoginAt: typeof r.lastLoginAt === "string" ? r.lastLoginAt : new Date().toISOString(),
            lastGeneratedAt: typeof r.lastGeneratedAt === "string" ? r.lastGeneratedAt : undefined,
          });
        }
      }
    }
  } catch (err) {
    console.warn("Gagal membaca data kuota demo IP, memulai store baru:", err);
  }
}

function persistDemoQuotaStore(): Promise<void> {
  demoPersistChain = demoPersistChain
    .then(() => {
      ensureSafeDataPath(DEMO_QUOTA_FILE);
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const obj: Record<string, DemoIpRecord> = {};
      for (const [k, v] of demoIpMap.entries()) {
        obj[k] = v;
      }
      const tempFile = ensureSafeDataPath(
        path.join(DATA_DIR, `demo-ip-quota.${process.pid}.${Date.now()}.tmp`)
      );
      fs.writeFileSync(tempFile, JSON.stringify(obj, null, 2), "utf8");
      fs.renameSync(tempFile, DEMO_QUOTA_FILE);
    })
    .catch((err) => {
      console.error("Gagal menyimpan kuota demo IP:", err);
    });
  return demoPersistChain;
}

hydrateDemoQuotaStore();

function normalizeIpString(raw: string): string {
  let clean = raw.trim();
  if (!clean) return "127.0.0.1";
  // Strip IPv6 brackets and port if present
  if (clean.startsWith("[") && clean.includes("]")) {
    clean = clean.slice(1, clean.indexOf("]"));
  } else if (clean.includes(".") && clean.includes(":")) {
    // Strip IPv4:port unless it's ::ffff:1.2.3.4
    if (!clean.toLowerCase().startsWith("::ffff:")) {
      clean = clean.split(":")[0];
    }
  }
  if (clean.toLowerCase().startsWith("::ffff:")) {
    clean = clean.slice(7);
  }
  if (clean === "::1") {
    clean = "127.0.0.1";
  }
  const safe = clean.replace(/[^a-fA-F0-9.:]/g, "").slice(0, 64);
  return safe || "127.0.0.1";
}

function getNormalizedClientIp(req: Request): string {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    const first = xff.split(",")[0];
    if (first && first.trim()) {
      return normalizeIpString(first);
    }
  } else if (Array.isArray(xff) && xff.length > 0 && xff[0]) {
    const first = String(xff[0]).split(",")[0];
    if (first && first.trim()) {
      return normalizeIpString(first);
    }
  }
  const fallback = req.ip || req.socket?.remoteAddress || "127.0.0.1";
  return normalizeIpString(fallback);
}

function maskIpAddress(ip: string): string {
  if (ip === "127.0.0.1" || ip === "::1") {
    return "127.0.0.*";
  }
  if (ip.includes(".")) {
    const parts = ip.split(".");
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.***.${parts[3]}`;
    }
  }
  if (ip.includes(":")) {
    const parts = ip.split(":").filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]}:${parts[1]}:***:${parts[parts.length - 1]}`;
    }
  }
  return `${ip.slice(0, 4)}***`;
}

function hashIpForToken(ip: string): string {
  return crypto
    .createHmac("sha256", DEMO_SESSION_SECRET)
    .update(`demo-ip:${ip}`)
    .digest("hex")
    .slice(0, 32);
}

interface DemoTokenPayload {
  mode: "DEMO";
  ipHash: string;
  iat: number;
  exp: number;
}

function signDemoBearerToken(ip: string): { token: string; expiresAt: string } {
  const now = Date.now();
  const exp = now + DEMO_TOKEN_TTL_MS;
  const payload: DemoTokenPayload = {
    mode: "DEMO",
    ipHash: hashIpForToken(ip),
    iat: now,
    exp,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto
    .createHmac("sha256", DEMO_SESSION_SECRET)
    .update(encodedPayload)
    .digest("base64url");
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

function verifyDemoBearerToken(
  authHeader: string | undefined,
  currentIp: string
): { valid: boolean; reason?: string } {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { valid: false, reason: "Token sesi demo tidak ditemukan." };
  }
  const rawToken = authHeader.slice(7).trim();
  const parts = rawToken.split(".");
  if (parts.length !== 2) {
    return { valid: false, reason: "Format token demo tidak valid." };
  }
  const [encodedPayload, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", DEMO_SESSION_SECRET)
    .update(encodedPayload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { valid: false, reason: "Tanda tangan sesi demo tidak sah." };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as DemoTokenPayload;
    if (parsed.mode !== "DEMO") {
      return { valid: false, reason: "Jenis sesi tidak sesuai." };
    }
    if (typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
      return { valid: false, reason: "Sesi demo sudah kedaluwarsa. Silakan masuk ulang." };
    }
    if (parsed.ipHash !== hashIpForToken(currentIp)) {
      return { valid: false, reason: "Alamat IP berubah. Silakan masuk demo ulang." };
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: "Payload sesi demo tidak valid." };
  }
}

function getDemoStatusForIp(ip: string) {
  const existing = demoIpMap.get(ip);
  const usedCount = existing ? existing.usedCount : 0;
  const remaining = Math.max(0, DEMO_REPORT_LIMIT - usedCount);
  return {
    limit: DEMO_REPORT_LIMIT,
    usedCount,
    remaining,
    exhausted: remaining <= 0,
    ipMasked: maskIpAddress(ip),
  };
}

// Lazy load heavy report utilities so cold startup of Express server on port 3000 is instantaneous
let reportUtilsPromise: Promise<{
  diagnoseSkpProblem: typeof import("./src/utils/skpProblemMatcher").diagnoseSkpProblem;
  buildSpecialReportFromProblem: typeof import("./src/utils/specialReportGenerator").buildSpecialReportFromProblem;
  generateContextualReferences: typeof import("./src/utils/specialReportGenerator").generateContextualReferences;
  getOfficialRhkTitle: typeof import("./src/data/thousandCasesMatrix").getOfficialRhkTitle;
}> | null = null;

function loadReportUtils() {
  if (!reportUtilsPromise) {
    reportUtilsPromise = Promise.all([
      import("./src/utils/skpProblemMatcher"),
      import("./src/utils/specialReportGenerator"),
      import("./src/data/thousandCasesMatrix"),
    ]).then(([matcher, special, matrix]) => ({
      diagnoseSkpProblem: matcher.diagnoseSkpProblem,
      buildSpecialReportFromProblem: special.buildSpecialReportFromProblem,
      generateContextualReferences: special.generateContextualReferences,
      getOfficialRhkTitle: matrix.getOfficialRhkTitle,
    }));
  }
  return reportUtilsPromise;
}

// Lazy load @google/genai so cold startup of Express server is instantaneous
let genaiModulePromise: Promise<typeof import("@google/genai")> | null = null;
function loadGenAI() {
  if (!genaiModulePromise) {
    genaiModulePromise = import("@google/genai");
  }
  return genaiModulePromise;
}

async function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  const { GoogleGenAI, Type } = await loadGenAI();
  return {
    ai: new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    }),
    Type,
  };
}

// Health check route
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Demo Quota Status by Client IP
app.get("/api/demo/status", (req, res) => {
  const ip = getNormalizedClientIp(req);
  return res.json(getDemoStatusForIp(ip));
});

// Demo Login by Client IP (1 laporan gratis per IP Address)
app.post("/api/demo/login", async (req, res) => {
  const ip = getNormalizedClientIp(req);
  const status = getDemoStatusForIp(ip);

  if (status.exhausted) {
    return res.status(403).json({
      success: false,
      ...status,
      message: `Kuota demo gratis (1x laporan per IP) untuk alamat IP ${status.ipMasked} sudah terpakai. Silakan pesan & aktivasi token akses (Rp 25.000 / 25 Laporan) untuk melanjutkan.`,
    });
  }

  const nowIso = new Date().toISOString();
  const prev = demoIpMap.get(ip);
  demoIpMap.set(ip, {
    ip,
    usedCount: prev ? prev.usedCount : 0,
    limit: DEMO_REPORT_LIMIT,
    firstLoginAt: prev?.firstLoginAt || nowIso,
    lastLoginAt: nowIso,
    lastGeneratedAt: prev?.lastGeneratedAt,
  });
  await persistDemoQuotaStore();

  const { token, expiresAt } = signDemoBearerToken(ip);
  return res.json({
    success: true,
    token,
    expiresAt,
    ...getDemoStatusForIp(ip),
    message: `Berhasil masuk Mode Demo (${status.ipMasked})! Anda memiliki 1 kuota gratis buat laporan.`,
  });
});

// Demo Quota Consumption (Atomic 1x per IP Address)
app.post("/api/demo/consume", async (req, res) => {
  const ip = getNormalizedClientIp(req);
  const verified = verifyDemoBearerToken(req.headers.authorization, ip);
  if (!verified.valid) {
    return res.status(401).json({
      allowed: false,
      ...getDemoStatusForIp(ip),
      message: verified.reason || "Sesi demo tidak valid.",
    });
  }

  const current = demoIpMap.get(ip);
  const usedCount = current ? current.usedCount : 0;

  if (usedCount >= DEMO_REPORT_LIMIT) {
    const status = getDemoStatusForIp(ip);
    return res.status(429).json({
      allowed: false,
      ...status,
      message: `Kuota demo 1 laporan untuk IP ${status.ipMasked} sudah habis! Anda dapat meninjau/mengunduh laporan demo yang baru dibuat, atau aktivasi token Rp 25.000 (25 Laporan) untuk membuat laporan baru.`,
    });
  }

  const nowIso = new Date().toISOString();
  demoIpMap.set(ip, {
    ip,
    usedCount: DEMO_REPORT_LIMIT,
    limit: DEMO_REPORT_LIMIT,
    firstLoginAt: current?.firstLoginAt || nowIso,
    lastLoginAt: current?.lastLoginAt || nowIso,
    lastGeneratedAt: nowIso,
  });
  await persistDemoQuotaStore();

  const nextStatus = getDemoStatusForIp(ip);
  return res.json({
    allowed: true,
    ...nextStatus,
    message: "Kuota demo 1/1 berhasil digunakan untuk menyusun laporan ini.",
  });
});

// API endpoint: Perbaiki & Perkaya Referensi Ilmiah + Kajian Teori + Abstrak dengan AI
app.post("/api/refine-references", async (req, res) => {
  const { generateContextualReferences } = await loadReportUtils();
  try {
    const { rhk, judul, permasalahan, solusi, unitKerja } = req.body;
    const rawProblem = (permasalahan || "").trim() || "Pendampingan dan pembinaan karakter peserta didik di asrama";
    const rawSolution = (solusi || "").trim() || "Intervensi pekerjaan sosial terarah dan modifikasi perilaku";
    const targetRhk = String(rhk || "1");

    const localContext = generateContextualReferences(
      targetRhk,
      rawProblem,
      rawSolution,
      unitKerja || "Sekolah Rakyat Terintegrasi 31 Palembang"
    );

    const gemini = await getGeminiClient();
    if (!gemini) {
      return res.json({
        khususAbstrak: localContext.abstrak,
        khususKataKunci: localContext.kataKunci,
        khususKajianTeori: localContext.kajianTeori,
        khususReferensi: localContext.referensi,
      });
    }

    const { ai, Type } = gemini;

    const prompt = `Anda adalah Profesor dan Peneliti Utama Pekerjaan Sosial (Social Work) serta Konsultan Akademik Kementerian Sosial Republik Indonesia.
Berdasarkan data laporan praktik pekerjaan sosial berikut:
- Kategori RHK: RHK ${targetRhk}
- Judul Laporan: "${judul || "Laporan Intervensi Pekerjaan Sosial"}"
- Permasalahan Lapangan: "${rawProblem}"
- Solusi / Intervensi Peksos: "${rawSolution}"
- Unit Kerja: "${unitKerja || "Sekolah Rakyat Terintegrasi 31 Palembang"}"

Tugas Anda adalah menyempurnakan kualitas ilmiah laporan ini setara Jurnal Ilmiah Terakreditasi (SINTA / Scopus) di bidang Pekerjaan Sosial (Social Work), Psikologi Pendidikan, dan Kesejahteraan Sosial:
1. khususAbstrak: Susun Abstrak Ilmiah (140-180 kata) yang memuat latar belakang masalah, tujuan kajian/intervensi, metodologi praktik pekerjaan sosial yang digunakan, serta temuan hasil keberfungsian sosial peserta didik.
2. khususKataKunci: 5 sampai 6 kata kunci ilmiah yang dipisahkan koma.
3. khususKajianTeori: Kajian literatur & kerangka teori pekerjaan sosial (1-2 paragraf padat) dilengkapi sitasi in-text gaya APA 7th Edition (misal: Bronfenbrenner, 1979; Kazdin, 2012; Hepworth et al., 2017; Zastrow & Kirst-Ashman, 2019; Suharto, 2014; Pusdiklatbangprof Kemensos RI, 2026) yang relevan langsung dengan masalah dan solusi di atas.
4. khususLatarBelakang: Perbaiki narasi Bab A. Latar Belakang (2 paragraf ilmiah) agar memuat sitasi akademik in-text APA 7th Edition dan argumen urgensi intervensi yang tajam.
5. khususReferensi: Susun 7 hingga 8 Daftar Pustaka / Referensi Ilmiah nyata dan kredibel dalam format baku APA 7th Edition (urut alfabetis A-Z), memadukan buku teks utama Social Work internasional, jurnal ilmiah terkait masalah anak/asrama, literatur pekerjaan sosial Indonesia, serta regulasi/modul resmi Kementerian Sosial RI.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            khususAbstrak: { type: Type.STRING },
            khususKataKunci: { type: Type.STRING },
            khususKajianTeori: { type: Type.STRING },
            khususLatarBelakang: { type: Type.STRING },
            khususReferensi: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: [
            "khususAbstrak",
            "khususKataKunci",
            "khususKajianTeori",
            "khususLatarBelakang",
            "khususReferensi",
          ],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      return res.json({
        khususAbstrak: localContext.abstrak,
        khususKataKunci: localContext.kataKunci,
        khususKajianTeori: localContext.kajianTeori,
        khususReferensi: localContext.referensi,
      });
    }

    const aiData = JSON.parse(resultText);
    return res.json({
      khususAbstrak: aiData.khususAbstrak || localContext.abstrak,
      khususKataKunci: aiData.khususKataKunci || localContext.kataKunci,
      khususKajianTeori: aiData.khususKajianTeori || localContext.kajianTeori,
      khususLatarBelakang: aiData.khususLatarBelakang || undefined,
      khususReferensi:
        Array.isArray(aiData.khususReferensi) && aiData.khususReferensi.length > 0
          ? aiData.khususReferensi
          : localContext.referensi,
    });
  } catch (err) {
    console.error("Refine references error:", err);
    const fallback = generateContextualReferences(
      String(req.body?.rhk || "1"),
      req.body?.permasalahan || "",
      req.body?.solusi || ""
    );
    return res.json({
      khususAbstrak: fallback.abstrak,
      khususKataKunci: fallback.kataKunci,
      khususKajianTeori: fallback.kajianTeori,
      khususReferensi: fallback.referensi,
    });
  }
});

// API endpoint: Tulis Masalah -> AI Buat Laporan Lengkap (Standar & Laporan Khusus Jurnal Ilmiah A-H + Tabel + Referensi APA) untuk seluruh RHK
app.post("/api/generate-from-problem", async (req, res) => {
  const { diagnoseSkpProblem, buildSpecialReportFromProblem, getOfficialRhkTitle } = await loadReportUtils();
  try {
    const { masalah, solusi, rhk, tanggal, unitKerja, autoDetectRhk } = req.body;

    if (!masalah || typeof masalah !== "string" || !masalah.trim()) {
      return res.status(400).json({ error: "Tuliskan permasalahan terlebih dahulu." });
    }

    const diagnosis = diagnoseSkpProblem(masalah);
    const targetRhk = autoDetectRhk !== false ? diagnosis.recommendedRhk : (rhk || diagnosis.recommendedRhk || "1");
    const lockedOfficialTitle = getOfficialRhkTitle(targetRhk);

    const localReport = buildSpecialReportFromProblem(
      {
        rhk: targetRhk,
        customTitle: "",
        dailyPreset: "",
        skenario: "",
        judul: lockedOfficialTitle,
        permasalahan: masalah,
        solusi: solusi || diagnosis.solusiLaporan,
        fontJudul: "'Times New Roman', Times, serif",
        sizeJudul: "18pt",
        fontIsi: "'Times New Roman', Times, serif",
        sizeIsi: "12pt",
        lineHeight: "1.5",
        paragraphSpacing: "0.5rem",
        tempat: "Palembang",
        tanggal: tanggal || "30 Juli 2026",
        tanggalPicker: "2026-07-30",
        nama: "M Ardian Nugraha",
        nip: "199202042026221001",
        logoSrc: "",
        ttdSrc: "",
        qrCodeSrc: "",
        foto1Src: "",
        foto2Src: "",
        foto1Caption: "",
        foto2Caption: "",
        tampilkanNomorHalaman: true,
        formatNomorHalaman: "- {n} -",
        kopUnitKerja: unitKerja || "Sekolah Rakyat Terintegrasi 31 Palembang",
      },
      masalah,
      solusi || diagnosis.solusiLaporan
    );

    const gemini = await getGeminiClient();
    if (!gemini) {
      return res.json(localReport);
    }

    const { ai, Type } = gemini;

    const prompt = `Anda adalah seorang Pekerja Sosial (Peksos) Ahli, Akademisi Kesejahteraan Sosial, dan Wali Asuh di ${unitKerja || "Sekolah Rakyat Terintegrasi 31 Palembang"} Kementerian Sosial Republik Indonesia.
Berdasarkan deskripsi permasalahan peserta didik berikut:
- Permasalahan: "${masalah}"
- Solusi / Penyelesaian Awal (jika ada): "${solusi || diagnosis.solusiLaporan}"
- Tanggal Kegiatan: "${tanggal || "30 Juli 2026"}"
- Kategori RHK Sasaran: RHK ${targetRhk} (Judul Resmi RHK: "${lockedOfficialTitle}").

Tugas Anda adalah menyusun Laporan Lengkap & Profesional bergaya Jurnal Ilmiah Praktik Pekerjaan Sosial Terapan (mencakup Format Standar maupun Format Laporan Khusus Bab A s.d. H beserta Abstrak, Sitasi In-Text APA 7th, Tabel Pelaksanaan Kegiatan, dan Daftar Pustaka Ilmiah):
1. recommendedRhk: Pilih angka "1", "2", "3", "4", "5", atau "6" yang paling tepat.
2. judul: WAJIB gunakan judul resmi RHK berikut tanpa diubah: "${lockedOfficialTitle}".
3. permasalahan: Rumusan masalah profesional dan jelas.
4. solusi: Rumusan intervensi dan penyelesaian Pekerjaan Sosial berbasis bukti (evidence-based practice), kinerja Peksos, serta lintas keilmuan (Pekerjaan Sosial, Psikologi, Pedagogi, Kesehatan Masyarakat, Sosiologi Keluarga, Neurosains Perilaku).
5. umum, maksud, tujuan, ruang, kegiatan, hasil, simpulan, saran, rekomendasi, penutup: Narasi laporan standar.
6. khususAbstrak: Abstrak Ilmiah (130-170 kata) merangkum latar belakang kasus, metode intervensi Peksos, dan hasil perubahan perilaku.
7. khususKataKunci: 5 kata kunci ilmiah relevan dipisahkan koma.
8. khususKajianTeori: Kajian literatur & kerangka teori Pekerjaan Sosial dan lintas keilmuan lengkap dengan sitasi in-text APA 7th Edition.
9. khususLatarBelakang: Narasi Bab A. Latar Belakang (2 paragraf mendalam dengan sitasi ilmiah APA menghubungkan tupoksi RHK, fenomena masalah anak di asrama, dan urgensi intervensi Peksos).
10. khususDasarPelaksanaan: Narasi pengantar Bab B. Dasar Pelaksanaan Kegiatan.
11. khususTujuan: Narasi Bab C. Tujuan Kegiatan (Tujuan Umum & Tujuan Khusus terperinci).
12. khususPelaksanaan: Narasi Bab D. Pelaksanaan Kegiatan (tahapan ilmiah Engagement & Assessment, Planning, Intervention, Evaluation Peksos).
13. khususHasil: Narasi Bab E. Hasil Kegiatan (analisis perubahan perilaku/keberfungsian sosial anak secara terukur beserta rujukan teori).
14. khususKendala: Narasi Bab F poin 1 (Kendala yang dihadapi di lapangan).
15. khususTindakLanjut: Narasi Bab F poin 2 (Rencana Tindak Lanjut / RTL).
16. khususSimpulan: Narasi Bab G poin 1 (Simpulan).
17. khususSaran: Narasi Bab G poin 2 (Saran).
18. khususReferensi: Array berisi 7 referensi ilmiah nyata dan kredibel dalam format APA 7th Edition (buku teks Social Work, jurnal ilmiah, dan regulasi/modul Kemensos RI).
19. tabelKegiatan: Array berisi 3 baris tahapan kegiatan nyata (Asesmen Awal, Implementasi Intervensi Peksos, Evaluasi & Tindak Lanjut), masing-masing memiliki: tanggal, namaKegiatan, hasilKegiatan, kendala, saran.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedRhk: { type: Type.STRING, enum: ["1", "2", "3", "4", "5", "6"] },
            judul: { type: Type.STRING },
            permasalahan: { type: Type.STRING },
            solusi: { type: Type.STRING },
            umum: { type: Type.STRING },
            maksud: { type: Type.STRING },
            tujuan: { type: Type.STRING },
            ruang: { type: Type.STRING },
            kegiatan: { type: Type.STRING },
            hasil: { type: Type.STRING },
            simpulan: { type: Type.STRING },
            saran: { type: Type.STRING },
            rekomendasi: { type: Type.STRING },
            penutup: { type: Type.STRING },
            khususAbstrak: { type: Type.STRING },
            khususKataKunci: { type: Type.STRING },
            khususKajianTeori: { type: Type.STRING },
            khususLatarBelakang: { type: Type.STRING },
            khususDasarPelaksanaan: { type: Type.STRING },
            khususTujuan: { type: Type.STRING },
            khususPelaksanaan: { type: Type.STRING },
            khususHasil: { type: Type.STRING },
            khususKendala: { type: Type.STRING },
            khususTindakLanjut: { type: Type.STRING },
            khususSimpulan: { type: Type.STRING },
            khususSaran: { type: Type.STRING },
            khususReferensi: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            tabelKegiatan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  tanggal: { type: Type.STRING },
                  namaKegiatan: { type: Type.STRING },
                  hasilKegiatan: { type: Type.STRING },
                  kendala: { type: Type.STRING },
                  saran: { type: Type.STRING },
                },
                required: ["tanggal", "namaKegiatan", "hasilKegiatan", "kendala", "saran"],
              },
            },
          },
          required: [
            "recommendedRhk",
            "judul",
            "permasalahan",
            "solusi",
            "umum",
            "maksud",
            "tujuan",
            "ruang",
            "kegiatan",
            "hasil",
            "simpulan",
            "saran",
            "rekomendasi",
            "penutup",
            "khususAbstrak",
            "khususKataKunci",
            "khususKajianTeori",
            "khususLatarBelakang",
            "khususDasarPelaksanaan",
            "khususTujuan",
            "khususPelaksanaan",
            "khususHasil",
            "khususKendala",
            "khususTindakLanjut",
            "khususSimpulan",
            "khususSaran",
            "khususReferensi",
            "tabelKegiatan",
          ],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      return res.json(localReport);
    }

    const aiData = JSON.parse(resultText);
    const finalRhk = String(aiData.recommendedRhk || targetRhk);
    const finalOfficialTitle = getOfficialRhkTitle(finalRhk);
    const formattedRows = Array.isArray(aiData.tabelKegiatan)
      ? aiData.tabelKegiatan.map((r: any, idx: number) => ({
          id: `row-${Date.now()}-${idx}`,
          tanggal: r.tanggal || tanggal || "30 Juli 2026",
          namaKegiatan: r.namaKegiatan || "",
          hasilKegiatan: r.hasilKegiatan || "",
          kendala: r.kendala || "",
          saran: r.saran || "",
        }))
      : localReport.tabelKegiatan;

    return res.json({
      ...localReport,
      ...aiData,
      recommendedRhk: finalRhk,
      judul: finalOfficialTitle,
      khususReferensi:
        Array.isArray(aiData.khususReferensi) && aiData.khususReferensi.length > 0
          ? aiData.khususReferensi
          : localReport.khususReferensi,
      tabelKegiatan: formattedRows,
    });
  } catch (err: any) {
    console.error("Generate from problem error:", err);
    try {
      const fallback = buildSpecialReportFromProblem(
        {
          rhk: req.body?.rhk || "1",
          customTitle: "",
          dailyPreset: "",
          skenario: "",
          judul: "",
          permasalahan: req.body?.masalah || "",
          solusi: req.body?.solusi || "",
          fontJudul: "'Times New Roman', Times, serif",
          sizeJudul: "18pt",
          fontIsi: "'Times New Roman', Times, serif",
          sizeIsi: "12pt",
          lineHeight: "1.5",
          paragraphSpacing: "0.5rem",
          tempat: "Palembang",
          tanggal: req.body?.tanggal || "30 Juli 2026",
          tanggalPicker: "2026-07-30",
          nama: "M Ardian Nugraha",
          nip: "199202042026221001",
          logoSrc: "",
          ttdSrc: "",
          qrCodeSrc: "",
          foto1Src: "",
          foto2Src: "",
          foto1Caption: "",
          foto2Caption: "",
          tampilkanNomorHalaman: true,
          formatNomorHalaman: "- {n} -",
        },
        req.body?.masalah,
        req.body?.solusi
      );
      return res.json(fallback);
    } catch {
      return res.status(500).json({ error: "Gagal menyusun laporan dari masalah." });
    }
  }
});

// API endpoint for AI report generation/refinement
app.post("/api/generate-ai", async (req, res) => {
  const { buildSpecialReportFromProblem } = await loadReportUtils();
  try {
    const { rhk, judul, permasalahan, solusi, tanggal } = req.body;

    if (!permasalahan || !solusi) {
      return res.status(400).json({ error: "Permasalahan dan Solusi wajib diisi." });
    }

    const localReport = buildSpecialReportFromProblem(
      {
        rhk: rhk || "1",
        customTitle: "",
        dailyPreset: "",
        skenario: "",
        judul: judul || "",
        permasalahan,
        solusi,
        fontJudul: "'Times New Roman', Times, serif",
        sizeJudul: "18pt",
        fontIsi: "'Times New Roman', Times, serif",
        sizeIsi: "12pt",
        lineHeight: "1.5",
        paragraphSpacing: "0.5rem",
        tempat: "Palembang",
        tanggal: tanggal || "30 Juli 2026",
        tanggalPicker: "2026-07-30",
        nama: "M Ardian Nugraha",
        nip: "199202042026221001",
        logoSrc: "",
        ttdSrc: "",
        qrCodeSrc: "",
        foto1Src: "",
        foto2Src: "",
        foto1Caption: "",
        foto2Caption: "",
        tampilkanNomorHalaman: true,
        formatNomorHalaman: "- {n} -",
      },
      permasalahan,
      solusi
    );

    const gemini = await getGeminiClient();

    if (!gemini) {
      return res.json(localReport);
    }

    const { ai, Type } = gemini;

    const prompt = `Anda adalah seorang Pekerja Sosial (Peksos) Profesional, Akademisi Kesejahteraan Sosial, dan Wali Asuh di Sekolah Rakyat Terintegrasi 31 Palembang (di bawah Kementerian Sosial RI).
Susunlah narasi laporan e-Kinerja resmi bergaya Jurnal Ilmiah Praktik Pekerjaan Sosial (baik format standar maupun format Laporan Khusus Bab A s.d. H beserta Abstrak, Kajian Teori dengan sitasi in-text APA 7th Edition, dan Daftar Pustaka Ilmiah) dengan Bahasa Indonesia baku, formal, dan akademis berdasarkan data berikut:

- Judul Kegiatan: ${judul}
- RHK/Kategori: RHK ${rhk}
- Permasalahan Peserta Didik: ${permasalahan}
- Solusi / Intervensi Pekerjaan Sosial: ${solusi}
- Tanggal: ${tanggal || "30 Juli 2026"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            umum: { type: Type.STRING },
            maksud: { type: Type.STRING },
            tujuan: { type: Type.STRING },
            ruang: { type: Type.STRING },
            kegiatan: { type: Type.STRING },
            hasil: { type: Type.STRING },
            simpulan: { type: Type.STRING },
            saran: { type: Type.STRING },
            rekomendasi: { type: Type.STRING },
            penutup: { type: Type.STRING },
            khususAbstrak: { type: Type.STRING },
            khususKataKunci: { type: Type.STRING },
            khususKajianTeori: { type: Type.STRING },
            khususLatarBelakang: { type: Type.STRING },
            khususDasarPelaksanaan: { type: Type.STRING },
            khususTujuan: { type: Type.STRING },
            khususPelaksanaan: { type: Type.STRING },
            khususHasil: { type: Type.STRING },
            khususKendala: { type: Type.STRING },
            khususTindakLanjut: { type: Type.STRING },
            khususSimpulan: { type: Type.STRING },
            khususSaran: { type: Type.STRING },
            khususReferensi: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: [
            "umum",
            "maksud",
            "tujuan",
            "ruang",
            "kegiatan",
            "hasil",
            "simpulan",
            "saran",
            "rekomendasi",
            "penutup",
            "khususAbstrak",
            "khususKataKunci",
            "khususKajianTeori",
            "khususLatarBelakang",
            "khususDasarPelaksanaan",
            "khususTujuan",
            "khususPelaksanaan",
            "khususHasil",
            "khususKendala",
            "khususTindakLanjut",
            "khususSimpulan",
            "khususSaran",
            "khususReferensi",
          ],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      return res.json(localReport);
    }

    const parsedData = JSON.parse(resultText);
    return res.json({
      ...localReport,
      ...parsedData,
      khususReferensi:
        Array.isArray(parsedData.khususReferensi) && parsedData.khususReferensi.length > 0
          ? parsedData.khususReferensi
          : localReport.khususReferensi,
    });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: "Gagal menyusun narasi AI. Menggunakan format standar.", details: error.message });
  }
});

// API endpoint for SKP problem matcher, case diagnosis, and intervention planning
app.post("/api/diagnose-skp", async (req, res) => {
  const { diagnoseSkpProblem } = await loadReportUtils();
  try {
    const { masalah } = req.body;
    if (!masalah || typeof masalah !== "string" || !masalah.trim()) {
      return res.status(400).json({ error: "Deskripsi permasalahan siswa wajib diisi." });
    }

    const localDiagnosis = diagnoseSkpProblem(masalah);
    const gemini = await getGeminiClient();

    if (!gemini) {
      return res.json(localDiagnosis);
    }

    const { ai, Type } = gemini;

    const prompt = `Anda adalah seorang Pekerja Sosial (Peksos) Ahli dan Asesor e-Kinerja di Sekolah Rakyat Terintegrasi Kementerian Sosial Republik Indonesia.
Diberikan deskripsi permasalahan atau dinamika kasus anak asrama Sekolah Rakyat:
"${masalah}"

Tugas Anda:
1. Analisis masalah ini secara mendalam dan tentukan diletakkan di SKP / RHK mana yang paling tepat ("1" s.d. "6").
2. Berikan skor kecocokan (confidenceScore 75 - 99), alasan kesesuaian tupoksi, judul rekomendasi (HURUF KAPITAL), gambaran kasus menyeluruh, metode & teori intervensi Peksos, 4 tahapan intervensi praktis, penyelesaian konkret, dan 2 rekomendasi tindak lanjut.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedRhk: { type: Type.STRING, enum: ["1", "2", "3", "4", "5", "6"] },
            rhkBadge: { type: Type.STRING },
            rhkTitle: { type: Type.STRING },
            kategoriTupoksi: { type: Type.STRING },
            confidenceScore: { type: Type.INTEGER },
            alasanKesesuaian: { type: Type.STRING },
            judulRekomendasi: { type: Type.STRING },
            gambaranKasus: { type: Type.STRING },
            metodeIntervensiPeksos: { type: Type.STRING },
            landasanTeori: { type: Type.STRING },
            tahapanIntervensi: { type: Type.ARRAY, items: { type: Type.STRING } },
            penyelesaianKonkret: { type: Type.STRING },
            solusiLaporan: { type: Type.STRING },
            rekomendasiTindakLanjut: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: [
            "recommendedRhk",
            "rhkBadge",
            "rhkTitle",
            "kategoriTupoksi",
            "confidenceScore",
            "alasanKesesuaian",
            "judulRekomendasi",
            "gambaranKasus",
            "metodeIntervensiPeksos",
            "landasanTeori",
            "tahapanIntervensi",
            "penyelesaianKonkret",
            "solusiLaporan",
            "rekomendasiTindakLanjut"
          ]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      return res.json(localDiagnosis);
    }

    const aiDiagnosis = JSON.parse(resultText);
    return res.json({
      ...localDiagnosis,
      ...aiDiagnosis
    });
  } catch (err: any) {
    console.error("Diagnosis SKP Error:", err);
    try {
      const localResult = diagnoseSkpProblem(req.body.masalah || "");
      return res.json(localResult);
    } catch {
      return res.status(500).json({ error: "Gagal menganalisis masalah SKP." });
    }
  }
});

function startServer() {
  if (process.env.NODE_ENV !== "production") {
    let viteMiddleware: any = null;
    const viteReady = import("vite")
      .then(({ createServer }) =>
        createServer({
          server: {
            middlewareMode: true,
            hmr: false,
            allowedHosts: true,
          },
          appType: "spa",
        })
      )
      .then((vite) => {
        viteMiddleware = vite.middlewares;
        return vite;
      })
      .catch((err) => {
        console.error("Failed to initialize Vite server:", err);
        throw err;
      });

    app.use(async (req, res, next) => {
      try {
        if (!viteMiddleware) {
          await viteReady;
        }
        return viteMiddleware(req, res, next);
      } catch (err) {
        return next(err);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind port immediately so readiness checks never wait on Vite compilation
  const server = app.listen(PORT, HOST, () => {
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://${HOST}:${PORT}/`);
  });

  server.on("error", (err: any) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`Port ${PORT} is in use, retrying in 300ms...`);
      setTimeout(() => {
        try {
          server.close();
        } catch {}
        server.listen(PORT, HOST);
      }, 300);
    } else {
      console.error("Server listen error:", err);
    }
  });

  const cleanup = () => {
    try {
      server.close(() => process.exit(0));
    } catch {
      process.exit(0);
    }
  };

  process.on("SIGTERM", cleanup);
  process.on("SIGINT", cleanup);
}

startServer();
