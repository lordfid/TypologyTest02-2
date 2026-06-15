import { QuestionPair } from "../types";

function createWorkValPair(
  id: string,
  theme: string,
  prompt: string,
  leftText: string,
  rightText: string,
  leftWeights: any,
  rightWeights: any,
  subtleLeft: string,
  subtleRight: string,
  axis: string,
  note: string,
  strength: "soft" | "medium" | "strong" | "extreme" = "medium"
): QuestionPair {
  return {
    id,
    kind: "traitContrast",
    context: {
      theme,
      place: "Office Context",
      relationship: "Manager",
      pressureLevel: "medium",
      timeOrientation: "future",
      socialExposure: "semiPrivate",
      emotionalCharge: "medium"
    },
    prompt,
    left: {
      id: "left",
      text: leftText,
      subtleMeaning: subtleLeft,
      weights: leftWeights
    },
    right: {
      id: "right",
      text: rightText,
      subtleMeaning: subtleRight,
      weights: rightWeights
    },
    opposition: {
      strength,
      axis,
      note
    },
    targetSignals: [axis, "work", "values", "riasec", "disc", "moral", "decision"],
    reliability: 0.95
  };
}

export const questionPairsWorkValues: QuestionPair[] = [
  // === Moral & decision style (wk_1 to wk_4) ===
  createWorkValPair(
    "wk_1",
    "Prinsip Keputusan Etis (Justice vs Care)",
    "Saat harus memutuskan hukuman disiplin bagi seorang karyawan teladan yang terbukti memicu kebocoran data operasional karena meminjamkan kata sandinya kepada istrinya, apa jalan pikiranmu?",
    "Hukum harus ditegakkan adil tanpa perkecualian personal; ketegasan regulasi adalah tameng keselamatan utama organisasi kami (Justice Based).",
    "Hukum harus beraroma kasih kemanusiaan; kita wajib menimbang motif cintanya terhadap keluarga dan membina ketegarannya secara empati (Care Based).",
    { moral: { justiceBased: 2.5 }, decision: { ruleBound: 2 } },
    { moral: { careBased: 2.5 }, decision: { relational: 2 } },
    "Justice Based - Imparsialitas hukum",
    "Care Based - Fleksibilitas pemulihan spiritual",
    "Justice-Care",
    "Penegakan Hukum vs Pemulihan Empati",
    "strong"
  ),
  createWorkValPair(
    "wk_2",
    "Gaya Pengambilan Keputusan Akhir (Intuitive vs Analytical)",
    "Saat baru menunjuk investasi produk teknologi masa depan tim, apa mercusuar navigasi keputusanmu?",
    "Sebuah dorongan visi intuitif yang berkobar di dalam batin; firasat kreatif yang meyakinkanku akan jatuhnya takdir masa depan cerah (Intuitive).",
    "Sebuah komparasi statistik matriks risiko; analisis neraca keuangan dan dokumen uji tuntas kompetitor (Analytical).",
    { decision: { intuitive: 2.5 }, values: { innovation: 2 } },
    { decision: { analytical: 2.5 }, values: { security: 2 } },
    "Intuitive - Firasat penglihatan batin",
    "Analytical - Arsitektur kalkulasi numerik",
    "Intuitive-Analytical",
    "Firasat Visi vs Kalkulasi Numerik"
  ),
  createWorkValPair(
    "wk_3",
    "Dasar Moralitas Tindakan (Deontology vs Utilitarianism)",
    "Apa pegangan etika yang membuat pekerjaanmu dibilang 'suci'?",
    "Kepatuhan mutlak terhadap kebenaran cara; aku menolak menggunakan tipu daya licik meskipun hal itu menjanjikan keuntungan tim (Kewajiban/Deontology).",
    "Pencapaian kemaslahatan akhir yang maksimal; jika tujuan akhirnya memberi makan ribuan fakir miskin, kompromi taktis kecil adalah halal (Utilitarianism).",
    { moral: { ruleBased: 2.5, purityIntegrityBased: 2 } },
    { moral: { outcomeBased: 2.5 } },
    "Deontology - Janji kesucian proses",
    "Utilitarianism - Kedaulatan maslahat sasaran akhir",
    "Deontology-Utilitarianism",
    "Kesucian Proses vs Maslahat Sasaran",
    "strong"
  ),
  createWorkValPair(
    "wk_4",
    "Sikap saat Mengelola Risiko",
    "Dalam mengemudikan ekspansi investasi industri barumu, apa prinsip yang kau pegang erat?",
    "Menjamin asuransi kegagalan minimal; aku menyukai pertumbuhan stabil yang terprediksi aman, lambat asal lestari (Risk Avoidance).",
    "Menyerbu peluang berani; jika kita tidak menari di atas bibir tebing ketidakpastian, kita tidak akan pernah menguasai lautan pasar (Risk Taking).",
    { decision: { riskAverse: 2.5 }, values: { security: 2 } },
    { decision: { riskTaker: 2.5 }, values: { achievement: 2 }, riasec: { Enterprising: 1.5 } },
    "Risk Averse - Konservasi stabilitas lestari",
    "Risk Taker - Keberanian penaklukan ruang baru",
    "Risk-Management",
    "Konservasi Stabilitas vs Penaklukan Peluang"
  ),

  // === Work Style / RIASEC / DISC (wk_5 to wk_8) ===
  createWorkValPair(
    "wk_5",
    "Kepemimpinan & Otoritas (DISC: D vs S / RIASEC: E vs S)",
    "Bagaimana caramu menggerakkan dinamika rapat koordinasi divisi harian?",
    "Aku mendikte jalannya rapat secara dominan; menuntut kecepatan tanggapan, langsung menunjuk target aksi, fokus pada kuasa hasil (Dominance / Enterprising).",
    "Aku mendengarkan masukan semua staff secara sabar; merawat kehangatan suasana diskusi, memprioritaskan rasa didengar dan stabilitas emosi (Steadiness / Social).",
    { disc: { D: 2.5 }, riasec: { Enterprising: 2.0 }, work: { dominant: 2 } },
    { disc: { S: 2.5 }, riasec: { Social: 2.0 }, work: { collaborative: 2 } },
    "Dominance - Kendali vokal hasil cepat",
    "Steadiness - Keramahan fasilitasi inklusif",
    "DISC-D-S",
    "Dominasi Kuasa vs Fasilitasi Harmoni",
    "strong"
  ),
  createWorkValPair(
    "wk_6",
    "Orientasi Ketertarikan Karir (RIASEC: R vs A / DISC: C vs I)",
    "Jenis penugasan kreatif seperti apa yang membuat semangat kerjamu berkobar penuh gairah?",
    "Menganalisis skema cetak biru mesin fisik, menginstalasi jaringan kabel komputer, atau merakit struktur bangunan taktil empiris (Realistic / Conscientiousness DISC).",
    "Menulis skenario teater puitis, membuat inovasi desain promosi visual, menyusun komposisi nada aransemen musik orisinal (Artistic / Influence DISC).",
    { riasec: { Realistic: 2.5 }, disc: { C: 1.5 }, work: { practical: 2 } },
    { riasec: { Artistic: 2.5 }, disc: { I: 1.5 }, work: { creative: 2 } },
    "Realistic - Karya manipulasi material empiris",
    "Artistic - Karya orisinalitas imajinasi ekspresi",
    "RIASEC-R-A",
    "Manipulasi Material vs Imajinasi Ekspresi"
  ),
  createWorkValPair(
    "wk_7",
    "Orientasi Informasi (RIASEC: I vs C / DISC: C vs S)",
    "Aktivitas analisis data mana yang paling mewakili talenta alami kepalamu?",
    "Meneliti jalinan hipotesis ilmiah di balik sebuah fenomena molekuler secara soliter, berdiam diri mengurai paradoks di laboratorium (Investigative).",
    "Merapikan pengarsipan neraca keuangan, mencocokkan kode nota perpajakan, mengaudit ketertiban regulasi pelaporan administrasi (Conventional).",
    { riasec: { Investigative: 2.5 }, disc: { C: 2.0 }, learning: { conceptual: 1.5 } },
    { riasec: { Conventional: 2.5 }, disc: { C: 1.5 }, learning: { structured: 1.5 } },
    "Investigative - Penyelidikan keilmuan soliter",
    "Conventional - Pengarsipan ketertiban administrasi baku",
    "RIASEC-I-C",
    "Penyelidikan Keilmuan vs Pengarsipan Baku"
  ),
  createWorkValPair(
    "wk_8",
    "Interaksi Pengaruh (DISC: I vs C / RIASEC: S vs E)",
    "Setengah hari kerja pemasaran terbaikmu diwarnai oleh aktivitas apa?",
    "Mempromosikan visi produk di depan khalayak ramai, meluncurkan kelakar hangat diplomatis, membangun persuasi antusiasme massa (Influence / Social).",
    "Menyendiri menganalisis tabel data metrik periklanan di layar monitor komputer, meresolusi algoritma koding program agar presisi (Conscientiousness / Investigative).",
    { disc: { I: 2.5 }, riasec: { Social: 1.5 }, work: { communicative: 2 } },
    { disc: { C: 2.5 }, riasec: { Investigative: 1.5 }, work: { analytical: 2 } },
    "Influence - Persuasi retorika antusiasme",
    "Conscientiousness - Pengawasan akurasi data nir-bising",
    "DISC-I-C",
    "Persuasi Retorika vs Pengawasan Akurasi"
  )
];
export default questionPairsWorkValues;
