import { QuestionPair } from "../types";

function createTraitPair(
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
      place: "Anywhere",
      relationship: "Anonymous",
      pressureLevel: "low",
      timeOrientation: "present",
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
    targetSignals: [axis, "bigFive", "hexaco"],
    reliability: 0.95
  };
}

export const questionPairsTraits: QuestionPair[] = [
  // === Openness vs Realism/Practicality (tr_1 to tr_2) ===
  createTraitPair(
    "tr_1",
    "Menjelajahi Gagasan Filosofis",
    "Ketika seseorang melempar pertanyaan teoritis spekulatif tentang eksistensi dimensi kelima pasca kematian, bagaimana reaksimu?",
    "Mataku menyala; aku menikmati penjelajahan imajinasi metafisik ini, berteori tanpa perlu memediasi asas manfaat rill (O+).",
    "Aku lekas bosan; aku lebih suka mendiskusikan hal konkret yang membawa kemaslahatan nyata bagi tagihan bulanan kami (O-).",
    { bigFive: { O: 2.5 }, hexaco: { openness: 2.5 }, evidence: { noveltySeeking: 2, symbolicMeaning: 1.5 } },
    { bigFive: { O: -1.5 }, hexaco: { openness: -1.5 }, evidence: { riskAvoidance: 1, comfortSeeking: 1 } },
    "High Openness - Penjelajahan abstrak",
    "Low Openness - Prudence fungsional praktis",
    "Openness",
    "Spekulasi Abstrak vs Kebermanfaatan Praktis"
  ),
  createTraitPair(
    "tr_2",
    "Estetika Kamar Tidur",
    "Apa elemen paling utama yang harus dipenuhi oleh ruang tinggal pribadimu?",
    "Adanya nilai visual seni orisinal tinggi; dekorasi puitis, buku-buku sastra klasik, poster film indie pemenang Cannes (O+).",
    "Kerapian bersih tak bercela; tata letak furnitur yang ergonomis efisien, fungsionalitas barang murni, nir-dekorasi berlebih (O-).",
    { bigFive: { O: 2.2 }, hexaco: { openness: 2.2 }, evidence: { meaningSeeking: 2 } },
    { bigFive: { O: -1.0, C: 1.5 }, hexaco: { openness: -1.0, conscientiousness: 1.5 }, evidence: { orderSeeking: 2 } },
    "High Openness - Sensibilitas artistik",
    "Low Openness / High Conscientiousness - Ergonomi sanitaiser",
    "Openness-Estetika",
    "Sensibilitas Artistik vs Ergonomi Praktis"
  ),

  // === Conscientiousness vs Flexibility (tr_3 to tr_4) ===
  createTraitPair(
    "tr_3",
    "Gaya Mengatur Agenda Liburan",
    "Saat merencanakan perjalan luar kota berdurasi lima hari, bagaimana caramu mengemudikan waktu?",
    "Membuat bagan jadwal harian mendetail jam-demi-jam, lengkap dengan reservasi tempat kuliner dan estimasi durasi kemacetan (C+).",
    "Membeli tiket pesawat pulang-pergi, memesan hotel malam pertama, lalu membiarkan sisanya mengalir mengikuti insting di lokasi (C-).",
    { bigFive: { C: 2.5 }, hexaco: { conscientiousness: 2.5 }, evidence: { orderSeeking: 2.5, certaintySeeking: 2 } },
    { bigFive: { C: -1.5 }, hexaco: { conscientiousness: -1.5 }, evidence: { noveltySeeking: 2, ambiguityTolerance: 2.2 } },
    "High Conscientiousness - Regulasi waktu mikro",
    "Low Conscientiousness - Navigasi dinamis organik",
    "Conscientiousness",
    "Regulasi Mikro vs Navigasi Organik"
  ),
  createTraitPair(
    "tr_4",
    "Kepatuhan Aturan / Janji",
    "Apabila kau tidak sengaja datang terlambat 15 menit dari janji rapat kelompok koordinasi rutin, apa suasana batinmu?",
    "Aku sangat tersiksa didera rasa bersalah; menganggap diriku tidak profesional dan mencederai rasa hormat terhadap tim (C+).",
    "Aku merasa santai saja selama rapatnya belum berkeputusan penting; toh kemacetan kota berada di luar batas kendali manusiawi (C-).",
    { bigFive: { C: 2.3 }, hexaco: { conscientiousness: 2.3 }, evidence: { selfBlame: 1.5, dutyFirst: 2 } },
    { bigFive: { C: -1.0 }, hexaco: { conscientiousness: -1.0 }, evidence: { ambiguityTolerance: 1.8 } },
    "High Conscientiousness - Rasa bersalah atas penyimpangan janji",
    "Low Conscientiousness - Toleransi atas fleksibilitas hidup rill",
    "Conscientiousness-Janji",
    "Akuntabilitas Kewajiban vs Toleransi Kontekstual"
  ),

  // === Extraversion vs Introversion (tr_5 to tr_6) ===
  createTraitPair(
    "tr_5",
    "Baterai Energi Sosial",
    "Setelah menghabiskan 8 jam penuh memandu presentasi pemasaran inovatif di depan seluruh dewan komisaris industri, bagaimana caramu bernapas?",
    "Aku merasa bersemangat dan cerah; ingin mengajak rekan-rekan dekat merayakannya di kafe menikmati makanan beralkohol pemicu gairah (E+).",
    "Aku merasa dehidrasi spiritual; aku butuh segera diam di pojokan kamarku, menonaktifkan ponsel, melamun dalam keheningan absolut (E-).",
    { bigFive: { E: 2.5 }, hexaco: { extraversion: 2.5 }, evidence: { directEngagement: 2, noveltySeeking: 1.5 } },
    { bigFive: { E: -2.5 }, hexaco: { extraversion: -2.5 }, evidence: { withdrawal: 2.5, silentMonitoring: 2 } },
    "High Extraversion - Re-charging melalui stimulasi sosial",
    "Low Extraversion - Re-charging melalui insolasi internal",
    "Extraversion",
    "Stimulasi Sosial vs Soliter Keheningan"
  ),
  createTraitPair(
    "tr_6",
    "Inisiatif Obrolan",
    "Ketika duduk bersisian dengan orang asing di kereta komuter antarkota yang sepi selama 3 jam, apa yang kau pilih?",
    "Menyapa ramah dengan senyuman tulus, memulai topik kecil, menanyakan tujuan perjalanannya demi kenalan seru (E+).",
    "Memakai penutup mata earphone, menatap pemandangan duka sawah di balik kaca rill, memberi pesan bahasa tubuh tak ingin diganggu (E-).",
    { bigFive: { E: 2.2 }, hexaco: { extraversion: 2.2 }, evidence: { directEngagement: 2.2 } },
    { bigFive: { E: -1.8 }, hexaco: { extraversion: -1.8 }, evidence: { withdrawal: 2, silentMonitoring: 1.5 } },
    "High Extraversion - Proaktif membangun jembatan relasi",
    "Low Extraversion - Proteksi kedaulatan spasial soliter",
    "Extraversion-Inisiatif",
    "Proaktif Jembatan Relasi vs Proteksi Spasial Soliter"
  ),

  // === Agreeableness vs Firmness (tr_7 to tr_8) ===
  createTraitPair(
    "tr_7",
    "Sikap saat Tawar Menawar",
    "Saat mempekerjakan asisten rumah tangga harian yang meminta kenaikan bayaran tiba-tiba melebihi anggaran kerjamu karena bibinya sakit, apa keputusan batinmu?",
    "Aku langsung menyetujuinya karena merasa iba mendalam terhadap beban penderitaan hidupnya, rela memotong saku belanjaku (A+).",
    "Aku menolaknya dengan tegas merujuk kontrak perjanjian tertulis; aku tidak ingin urusan profesional tercampur aduk bias rasa kasihan (A-).",
    { bigFive: { A: 2.5 }, hexaco: { agreeableness: 2.0 }, evidence: { caringBased: 2.5, appeasement: 1.5 } },
    { bigFive: { A: -1.5 }, hexaco: { agreeableness: -2.0 }, evidence: { boundarySetting: 2.5, autonomyProtection: 2 } },
    "High Agreeableness - Empati empuk nir-batas",
    "Low Agreeableness - Penegakan tata kelola hak otonom",
    "Agreeableness",
    "Empati Lunak vs Keadilan Hukum Kontrak"
  ),
  createTraitPair(
    "tr_8",
    "Menerima Maaf / Dendam",
    "Ketika seorang kawan yang pernah menipumu 2 tahun lalu datang kembali menunduk menangis memohon maaf dan bantuan modal bisnis kecil, apa reaksimu?",
    "Aku memaafkannya seutuhnya secara tulus; bagiku memelihara pemaafan kemanusiaan jauh lebih mulia daripada mumi duka dendam (A+).",
    "Aku mendengarkannya dingin; mendoakannya baik namun menolak tegas memberikan sepeser pun bantuan materi demi keamanan asuransi rasionalitas pribadiku (A-).",
    { bigFive: { A: 2.3 }, hexaco: { agreeableness: 2.5 }, evidence: { appeasement: 2 } },
    { bigFive: { A: -1.0 }, hexaco: { agreeableness: -2.0 }, evidence: { riskAvoidance: 2.2, boundarySetting: 2 } },
    "High Agreeableness/HEXACO Agreeableness - Kemurahan maaf pembebas dendam",
    "Low Agreeableness/HEXACO Agreeableness - Perlindungan kedaulatan logistik",
    "Agreeableness-Maaf",
    "Kemurahan Maaf vs Perlindungan Kedaulatan"
  ),

  // === Neuroticism vs Emotional Stability (tr_9 to tr_10) ===
  createTraitPair(
    "tr_9",
    "Respons Kecemasan Kejadian",
    "Ketika terjadi simpang siur berita pemutusan hubungan kerja massal (PHK) di divisi kantormu namun belum ada surat resmi, bagaimana batinmu beresolusi?",
    "Aku tertekan luar biasa; menderita sakit lambung asam, tidak bisa tidur mengkhayal penderitaan kejatuhan finansial (N+).",
    "Aku tetap bersikap tenang tenang; menganalisis portofolio tabunganku, meyakini kedaulatan nalar bahwa panik tidak memperbaiki takdir (N-).",
    { bigFive: { N: 2.5 }, hexaco: { emotionality: 2.0 }, evidence: { selfBlame: 1.5, fearResponse: 2.5 } },
    { bigFive: { N: -2.5 }, hexaco: { emotionality: -2.0 }, evidence: { certaintySeeking: 1, ambiguityTolerance: 2.5 } },
    "High Neuroticism - Reaktivitas stress tinggi somatoform",
    "Low Neuroticism - Imunitas psikologis terkendali",
    "Neuroticism",
    "Reaktivitas Stres vs Imunitas Psikologis"
  ),
  createTraitPair(
    "tr_10",
    "Tanggapan atas Kritikan Tajam Publik",
    "Saat tulisan hasil upayamu diejek 'sampah kacau' oleh seserang kritikus tanpa nama di platform media sosial, bagaimana getaran batinmu?",
    "Dinding batiniahku runtuh duka duka; merasa sangat hina malu, berkali-kali memeriksa letak cacat tulisanku dengan cemas (N+).",
    "Aku tersenyum cuek; bagiku ejekan anonim itu hanyalah emisi sampah linguistik mentah pihak lain yang tidak bernilai murni mempengaruhiku (N-).",
    { bigFive: { N: 2.3 }, hexaco: { emotionality: 2.0 }, evidence: { rejectionSensitivity: 2.5, selfBlame: 2 } },
    { bigFive: { N: -2.0 }, hexaco: { emotionality: -2.0 }, evidence: { autonomyProtection: 2 } },
    "High Neuroticism - Kerentanan trauma evaluasi sosial",
    "Low Neuroticism - Kemandirian eksistensial mental",
    "Neuroticism-Ejekan",
    "Trauma Evaluasi vs Kemandirian Eksistensial",
    "medium"
  ),

  // === Honesty-Humility vs Status/Opportunism (tr_11 to tr_12) ===
  createTraitPair(
    "tr_11",
    "Peluang Keuntungan Rahasia",
    "Bila ada celah sistem yang memungkinkanmu mendapatkan dana gelap komisi proyek sebesar 50 juta rupiah tanpa ada satu manusia pun di dunia yang bisa mengetahuinya, apa yang kau putuskan?",
    "Aku menolak keras menyentuhnya; bagiku kesucian kejujuran pribadiku jauh lebih bernilai dari gunungan emas kotor (H+).",
    "Aku mengambilnya secara halus; di dunia nyata yang keras ini, orang yang terlalu suci moralis adalah mangsa empuk kemiskinan (H-).",
    { hexaco: { honestyHumility: 3.0 }, evidence: { dutyFirst: 2.5, purityIntegrityBased: 3 } },
    { hexaco: { honestyHumility: -3.0 }, evidence: { controlSeeking: 2, actionFirst: 1.5 } },
    "High Honesty-Humility - Integritas mutlak nir-pengamat",
    "Low Honesty-Humility - Pragmatisme survival oportunistik",
    "Honesty-Humility",
    "Kejujuran Mutlak vs Pragmatisme Oportunistik",
    "extreme"
  ),
  createTraitPair(
    "tr_12",
    "Mengejar Kedekatan Penguasa",
    "Saat berada di acara gala dinner megah, apa langkah strategismu berteman?",
    "Aku mengobrol santai dengan pelayan katering atau kawan lama sejawatku, makan hidangan lezat tanpa beban status (H+).",
    "Aku sengaja mendekati konglomerat penguasa industri atau kepala dewan penentu kebijakan; menyiap sapaan manis diplomatik demi kartu nama bisnis (H-).",
    { hexaco: { honestyHumility: 2.3 }, evidence: { comfortSeeking: 2 } },
    { hexaco: { honestyHumility: -2.5 }, evidence: { statusAwareness: 2.5, imageManagement: 2 } },
    "High Honesty-Humility - Pembawaan humble setara merata",
    "Low Honesty-Humility - Kalkulasi nilai kemanfaatan sosial penguasa",
    "Honesty-Humility-Network",
    "Keramahan Egaliter vs Diplomasi Oportunis",
    "medium"
  )
];
export default questionPairsTraits;
