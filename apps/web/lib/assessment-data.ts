export type ScoreOption = {
  value: number
  label: string
}

export type Parameter = {
  id: string
  label: string
  scoreLabels: [string, string, string, string, string] // index 0 = skor 1, dst
}

export type Category = {
  id: string
  label: string
  weight: number
  parameters: Parameter[]
}

export const SCORE_OPTIONS: ScoreOption[] = [
  { value: 1, label: "1 – Sangat Rendah" },
  { value: 2, label: "2 – Rendah" },
  { value: 3, label: "3 – Sedang" },
  { value: 4, label: "4 – Tinggi" },
  { value: 5, label: "5 – Sangat Tinggi" },
]

export const CATEGORIES: Category[] = [
  {
    id: "bia",
    label: "ISO 22301 – Business Impact Analysis (BIA)",
    weight: 0.25,
    parameters: [
      {
        id: "bia_1", label: "Dampak terhadap operasional bisnis",
        scoreLabels: ["Tidak ada gangguan operasional", "Gangguan minor, mudah diatasi", "Gangguan sedang, perlu eskalasi", "Operasional terhenti sebagian", "Operasional bisnis lumpuh total"],
      },
      {
        id: "bia_2", label: "Dampak terhadap keuangan organisasi",
        scoreLabels: ["Kerugian < Rp 10 Juta", "Kerugian Rp 10–100 Juta", "Kerugian Rp 100 Juta–1 Miliar", "Kerugian Rp 1–10 Miliar", "Kerugian > Rp 10 Miliar"],
      },
      {
        id: "bia_3", label: "Dampak terhadap reputasi organisasi",
        scoreLabels: ["Tidak ada dampak reputasi", "Keluhan internal minor", "Keluhan nasabah terbatas", "Pemberitaan negatif di media", "Krisis reputasi skala nasional"],
      },
      {
        id: "bia_4", label: "Dampak terhadap layanan kepada nasabah",
        scoreLabels: ["Nasabah tidak terpengaruh", "Gangguan < 10 nasabah", "Gangguan ratusan nasabah", "Gangguan ribuan nasabah", "Seluruh nasabah tidak terlayani"],
      },
      {
        id: "bia_5", label: "Dampak terhadap keberlangsungan proses inti",
        scoreLabels: ["Proses inti tidak terganggu", "Proses inti terganggu < 1 jam", "Proses inti terganggu 1–4 jam", "Proses inti terganggu 4–24 jam", "Proses inti terhenti > 24 jam"],
      },
    ],
  },
  {
    id: "dependency",
    label: "Business Dependency",
    weight: 0.15,
    parameters: [
      {
        id: "dep_1", label: "Jumlah proses bisnis yang bergantung pada aplikasi",
        scoreLabels: ["1 proses bisnis", "2–3 proses bisnis", "4–6 proses bisnis", "7–10 proses bisnis", "> 10 proses bisnis"],
      },
      {
        id: "dep_2", label: "Keterkaitan dengan sistem lain (integrasi)",
        scoreLabels: ["Tidak terintegrasi", "1–2 sistem terintegrasi", "3–5 sistem terintegrasi", "6–10 sistem terintegrasi", "> 10 sistem terintegrasi"],
      },
      {
        id: "dep_3", label: "Dampak operasional jika aplikasi berhenti",
        scoreLabels: ["Proses bisa manual sepenuhnya", "Sebagian besar bisa manual", "Sebagian kecil bisa manual", "Hampir tidak bisa manual", "Tidak ada alternatif manual"],
      },
      {
        id: "dep_4", label: "Ketergantungan pengguna internal terhadap aplikasi",
        scoreLabels: ["< 10 pengguna internal", "10–50 pengguna internal", "51–200 pengguna internal", "201–500 pengguna internal", "> 500 pengguna internal"],
      },
      {
        id: "dep_5", label: "Jumlah nasabah / pengguna eksternal yang terdampak",
        scoreLabels: ["Tidak ada pengguna eksternal", "< 1.000 nasabah", "1.000–10.000 nasabah", "10.000–100.000 nasabah", "> 100.000 nasabah"],
      },
    ],
  },
  {
    id: "cia",
    label: "ISO 27001 – CIA Triad",
    weight: 0.2,
    parameters: [
      {
        id: "cia_1", label: "Confidentiality – Sensitivitas data yang dikelola",
        scoreLabels: ["Data publik / tidak sensitif", "Data internal non-rahasia", "Data pribadi nasabah (PII)", "Data keuangan & transaksi", "Data rahasia negara / regulasi ketat"],
      },
      {
        id: "cia_2", label: "Integrity – Dampak jika data berubah atau rusak",
        scoreLabels: ["Tidak ada dampak signifikan", "Perlu koreksi manual minor", "Rekonsiliasi data diperlukan", "Kerugian finansial langsung", "Fraud / pelanggaran hukum"],
      },
      {
        id: "cia_3", label: "Availability – Dampak jika sistem tidak dapat diakses",
        scoreLabels: ["Downtime < 4 jam masih aman", "Downtime 4–8 jam masih aman", "Downtime 1–4 jam sudah berdampak", "Downtime < 1 jam sudah kritis", "Zero downtime diperlukan (24/7)"],
      },
    ],
  },
  {
    id: "recovery",
    label: "ISO 22301 – Recovery Requirement (BCP / DR)",
    weight: 0.15,
    parameters: [
      {
        id: "rec_1", label: "Kebutuhan Recovery Time Objective (RTO)",
        scoreLabels: ["RTO > 72 jam", "RTO 24–72 jam", "RTO 4–24 jam", "RTO 1–4 jam", "RTO < 1 jam"],
      },
      {
        id: "rec_2", label: "Kebutuhan Recovery Point Objective (RPO)",
        scoreLabels: ["RPO > 24 jam (data lama OK)", "RPO 8–24 jam", "RPO 1–8 jam", "RPO 15 menit–1 jam", "RPO < 15 menit (near real-time)"],
      },
      {
        id: "rec_3", label: "Urgensi pemulihan layanan bagi operasional bisnis",
        scoreLabels: ["Tidak urgent, bisa ditunda", "Perlu pulih dalam 3 hari", "Perlu pulih dalam 1 hari", "Perlu pulih dalam 4 jam", "Harus pulih dalam < 1 jam"],
      },
    ],
  },
  {
    id: "regulatory",
    label: "Regulasi / Kepatuhan",
    weight: 0.1,
    parameters: [
      {
        id: "reg_1", label: "Keterkaitan dengan persyaratan regulasi (OJK, BI, dll.)",
        scoreLabels: ["Tidak terkait regulasi apapun", "Terkait regulasi internal saja", "Terkait regulasi industri umum", "Diawasi langsung OJK / BI", "Wajib lapor real-time ke regulator"],
      },
      {
        id: "reg_2", label: "Kewajiban pelaporan kepada regulator",
        scoreLabels: ["Tidak ada kewajiban lapor", "Laporan tahunan saja", "Laporan bulanan / triwulan", "Laporan mingguan / harian", "Pelaporan real-time / otomatis"],
      },
      {
        id: "reg_3", label: "Risiko sanksi jika aplikasi tidak tersedia",
        scoreLabels: ["Tidak ada risiko sanksi", "Teguran administratif ringan", "Denda finansial sedang", "Denda besar & pencabutan izin", "Sanksi pidana / penutupan usaha"],
      },
      {
        id: "reg_4", label: "Cakupan audit dan kepatuhan terhadap standar industri",
        scoreLabels: ["Tidak pernah diaudit", "Audit internal saja", "Audit eksternal berkala", "Audit regulasi rutin (OJK/BI)", "Audit multi-regulator & internasional"],
      },
      {
        id: "reg_5", label: "Ketersediaan prosedur BCP / DR yang terdokumentasi",
        scoreLabels: ["BCP/DR lengkap & teruji rutin", "BCP/DR ada & pernah diuji", "BCP/DR ada tapi belum diuji", "BCP/DR sebagian terdokumentasi", "Tidak ada BCP/DR sama sekali"],
      },
      {
        id: "reg_6", label: "Kesesuaian dengan UU Perlindungan Data Pribadi (UU PDP)",
        scoreLabels: ["Tidak memproses data pribadi", "Data pribadi minimal, sudah patuh", "Data pribadi nasabah, sedang proses patuh", "Data sensitif, belum sepenuhnya patuh", "Data sensitif masif, belum ada langkah kepatuhan"],
      },
    ],
  },
  {
    id: "transaction",
    label: "Volume Transaksi",
    weight: 0.03,
    parameters: [
      {
        id: "trx_1", label: "Volume transaksi harian yang diproses",
        scoreLabels: ["< 100 transaksi/hari", "100–1.000 transaksi/hari", "1.000–10.000 transaksi/hari", "10.000–100.000 transaksi/hari", "> 100.000 transaksi/hari"],
      },
      {
        id: "trx_2", label: "Nilai finansial transaksi yang diproses",
        scoreLabels: ["< Rp 100 Juta/hari", "Rp 100 Juta–1 Miliar/hari", "Rp 1–10 Miliar/hari", "Rp 10–100 Miliar/hari", "> Rp 100 Miliar/hari"],
      },
      {
        id: "trx_3", label: "Frekuensi penggunaan aplikasi oleh pengguna",
        scoreLabels: ["Digunakan < 1x seminggu", "Digunakan beberapa kali seminggu", "Digunakan setiap hari kerja", "Digunakan sepanjang jam kerja", "Digunakan 24 jam / 7 hari"],
      },
    ],
  },
  {
    id: "technology",
    label: "Risiko Teknologi",
    weight: 0.02,
    parameters: [
      {
        id: "tec_1", label: "Kompleksitas teknologi yang digunakan",
        scoreLabels: ["Teknologi sederhana & standar", "Sedikit kustomisasi", "Kustomisasi moderat", "Arsitektur kompleks & custom", "Sangat kompleks, sulit dipahami"],
      },
      {
        id: "tec_2", label: "Ketergantungan terhadap vendor / pihak ketiga",
        scoreLabels: ["Tidak bergantung vendor", "1 vendor non-kritis", "1–2 vendor cukup kritis", "Vendor tunggal sangat kritis", "Vendor asing tanpa alternatif"],
      },
      {
        id: "tec_3", label: "Stabilitas dan keandalan infrastruktur",
        scoreLabels: ["Uptime > 99.9%, sangat stabil", "Uptime 99–99.9%", "Uptime 95–99%, kadang gangguan", "Uptime 90–95%, sering gangguan", "Uptime < 90%, tidak stabil"],
      },
      {
        id: "tec_4", label: "Potensi kegagalan sistem (single point of failure)",
        scoreLabels: ["Fully redundant, tidak ada SPOF", "Redundansi sebagian besar", "Beberapa komponen tanpa backup", "Banyak SPOF teridentifikasi", "Seluruh sistem adalah SPOF"],
      },
      {
        id: "tec_5", label: "Usia teknologi / risiko obsolescence",
        scoreLabels: ["Teknologi terkini (< 3 tahun)", "Teknologi 3–5 tahun, masih support", "Teknologi 5–10 tahun", "Teknologi > 10 tahun, end-of-life", "Legacy, tidak ada support vendor"],
      },
    ],
  },
  {
    id: "cybersecurity",
    label: "Risiko Keamanan Siber (Cybersecurity)",
    weight: 0.1,
    parameters: [
      {
        id: "sec_1", label: "Eksposur terhadap ancaman siber eksternal",
        scoreLabels: ["Tidak terekspos internet", "Akses terbatas via VPN/intranet", "Akses internet terbatas", "Akses internet publik sebagian", "Fully public-facing, akses internet penuh"],
      },
      {
        id: "sec_2", label: "Riwayat insiden keamanan siber",
        scoreLabels: ["Tidak pernah ada insiden", "Insiden minor, tidak berdampak", "Insiden sedang, tertangani", "Insiden besar, sempat berdampak", "Insiden kritis / breach data nasabah"],
      },
      {
        id: "sec_3", label: "Potensi dampak serangan siber (DDoS, fraud, ransomware)",
        scoreLabels: ["Dampak sangat minimal", "Gangguan layanan sementara", "Kerugian finansial sedang", "Kerugian besar & reputasi rusak", "Kerugian masif & pelanggaran regulasi"],
      },
      {
        id: "sec_4", label: "Tingkat implementasi kontrol keamanan (WAF, IDS/IPS, enkripsi)",
        scoreLabels: ["Semua kontrol lengkap & teruji", "Sebagian besar kontrol ada", "Kontrol dasar saja", "Kontrol minimal, banyak gap", "Tidak ada kontrol keamanan"],
      },
      {
        id: "sec_5", label: "Manajemen akses & autentikasi pengguna",
        scoreLabels: ["MFA + least privilege + review rutin", "MFA diterapkan sebagian besar", "Password policy saja", "Akses tidak terkontrol dengan baik", "Tidak ada manajemen akses formal"],
      },
    ],
  },
]

export type CriticalityLevel = {
  label: string
  color: string
  bg: string
  range: [number, number]
}

export const CRITICALITY_LEVELS: CriticalityLevel[] = [
  { label: "Low", color: "text-green-700", bg: "bg-green-100", range: [1.0, 1.5] },
  { label: "Low to Medium", color: "text-lime-700", bg: "bg-lime-100", range: [1.6, 2.0] },
  { label: "Medium", color: "text-yellow-700", bg: "bg-yellow-100", range: [2.1, 2.5] },
  { label: "Medium to High", color: "text-orange-600", bg: "bg-orange-100", range: [2.6, 3.0] },
  { label: "High", color: "text-orange-700", bg: "bg-orange-200", range: [3.1, 3.5] },
  { label: "High to Critical", color: "text-red-600", bg: "bg-red-100", range: [3.6, 4.0] },
  { label: "Critical", color: "text-red-700", bg: "bg-red-200", range: [4.1, 4.5] },
  { label: "Extremely Critical", color: "text-red-900", bg: "bg-red-300", range: [4.6, 5.0] },
]

export function getCriticalityLevel(score: number): CriticalityLevel {
  for (const level of CRITICALITY_LEVELS) {
    if (score >= level.range[0] && score <= level.range[1]) return level
  }
  return CRITICALITY_LEVELS[CRITICALITY_LEVELS.length - 1]!
}

export function calculateScore(scores: Record<string, number>): {
  categoryScores: Record<string, number>
  finalScore: number
  criticalityLevel: CriticalityLevel
} {
  const categoryScores: Record<string, number> = {}
  let finalScore = 0

  for (const cat of CATEGORIES) {
    const paramScores = cat.parameters.map((p) => scores[p.id] ?? 0)
    const avg = paramScores.reduce((a, b) => a + b, 0) / paramScores.length
    categoryScores[cat.id] = avg
    finalScore += avg * cat.weight
  }

  return {
    categoryScores,
    finalScore,
    criticalityLevel: getCriticalityLevel(finalScore),
  }
}
