import { QuestionPair } from "../types";

function createAPPair(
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
      place: "Mindset Room",
      relationship: "Discussion",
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
    targetSignals: [axis, "attitudinalPsyche"],
    reliability: 0.95
  };
}

export const questionPairsAttitudinal: QuestionPair[] = [
  // === Logic Aspect (ap_1 to ap_3) ===
  createAPPair(
    "ap_1",
    "Sikap Berargumen / Logika (Flexible vs Insecure)",
    "Saat pendapat analisis teorismu dibantah dan dikritik tajam oleh kawan diskusi, bagaimana reaksimu?",
    "Aku tenang membicarakannya kembali; senang menimbang argumen baru, berdialog leluasa mencari titik perpaduan penalaran rasional.",
    "Aku bisa terlihat tenang di luar; tapi di dalam aku merasa sangat tersinggung, takut dianggap bodoh atau tidak kompeten, dan defensif.",
    { attitudinalPsyche: { "2L": 2.5 }, evidence: { ambiguityTolerance: 2.2, truthSeeking: 1.5 } },
    { attitudinalPsyche: { "3L": 2.5 }, evidence: { withdrawal: 1.5, selfBlame: 1.5, rejectionSensitivity: 2 } },
    "2L - Logika fleksibel koaboratif",
    "3L - Logika sensitif butuh validasi",
    "ap-L-23",
    "Rasionalitas Kooperatif vs Kerentanan Nalar",
    "strong"
  ),
  createAPPair(
    "ap_2",
    "Keyakinan Pengetahuan (Confident vs Indifferent)",
    "Bagaimana caramu memperlakukan kebenaran dogma logika ilmiah?",
    "Aku sangat meyakini kedaulatan logikaku sendiri; aku merumuskan premisku secara mandiri tanpa peduli apakah disetujui para pakar rill.",
    "Aku tidak terlalu peduli pada teori-teori rumit; aku lebih suka mengikuti argumen logis siap saji yang sudah disepakati khalayak umum.",
    { attitudinalPsyche: { "1L": 2.5 }, evidence: { internalLogicChecking: 2.5, truthSeeking: 2 } },
    { attitudinalPsyche: { "4L": 2.5 }, evidence: { comfortSeeking: 1.5 } },
    "1L - Logika absolut percaya diri",
    "4L - Logika pasif mengikuti konsensus",
    "ap-L-14",
    "Kedaulatan Nalar Mandiri vs Apatisme Pemikiran teoritis"
  ),
  createAPPair(
    "ap_3",
    "Logika vs Penyelarasan (3L vs 1L)",
    "Dalam proses memahami informasi baru atau menyusun argumen konsep secara batiniah, hambatan kegelisahan apakah yang membayangi integritas pikiran Anda?",
    "Merasa tersesat dalam ketidaktahuan, cemas jika penjelasan teoritisku memiliki celah yang diejek orang.",
    "Dipaksa mendengarkan kuliah panjang membosankan dari guru otoriter yang argumennya sangat bodoh menurut nalarku.",
    { attitudinalPsyche: { "3L": 2.2 }, evidence: { selfBlame: 2, rejectionSensitivity: 2 } },
    { attitudinalPsyche: { "1L": 2.2 }, evidence: { autonomyProtection: 2, internalLogicChecking: 2 } },
    "3L - Keraguan nalar batin",
    "1L - Penolakan nalar atas dogma bodoh",
    "ap-L-31",
    "Keraguan Nalar Batin vs Otonomi Penataran Berdaulat"
  ),

  // === Emotion Aspect (ap_4 to ap_6) ===
  createAPPair(
    "ap_4",
    "Dialog Perasaan (Flexible vs Insecure)",
    "Ketika suasana hati pasangan asmaramu sedang dilanda tangis kepedihan cinta yang berat, bagaimana hatimu memancar?",
    "Aku mengomunikasikan rasa empati secara leluasa; pandai menghadirkan kelakar jenaka atau memediasi gejolak rasa hingga suasana tenang.",
    "Aku merasa canggung luar biasa; aku ingin menghibur tapi takut salah kata, merasa tertekan secara emosional, dan memilih diam kaku.",
    { attitudinalPsyche: { "2E": 2.5 }, evidence: { socialHarmonyMonitoring: 2.5, emotionalExpression: 2 } },
    { attitudinalPsyche: { "3E": 2.5 }, evidence: { withdrawal: 2, silentMonitoring: 2, rejectionSensitivity: 1.5 } },
    "2E - Emosi dinamis suportif",
    "3E - Emosi kaku tertekan canggung",
    "ap-E-23",
    "Komunikasi Afeksi Dinamis vs Kekakuan Rasa Canggung",
    "strong"
  ),
  createAPPair(
    "ap_5",
    "Kedaulatan Rasa (Confident vs Indifferent)",
    "Di saat Anda didorong untuk menghadapi gairah serta intensitas perasaan pribadi, bagaimanakah rincian ekspresi yang mencerminkan kejujuran diri Anda?",
    "Seluruh drama kesedihan dan kegembiraan batiniahku adalah milikku sepenuhnya secara intens; aku tidak butuh validasi siapa pun demi meratapi rasa.",
    "Aku tidak suka drama rasa berlebih; aku mengikuti ritme emosi kelompok sekitarku saja secara sopan tanpa luapan eksesif batin.",
    { attitudinalPsyche: { "1E": 2.5 }, evidence: { emotionalExpression: 2.5, personalValueFiltering: 2 } },
    { attitudinalPsyche: { "4E": 2.5 }, evidence: { appeasement: 2 } },
    "1E - Emosi monarki absolut",
    "4E - Emosi apatis sopan adaptif",
    "ap-E-14",
    "Kedaulatan Luapan Rasa vs Penyesuaian Santun Adaptif"
  ),
  createAPPair(
    "ap_6",
    "Dramaturgi Rasa (3E vs 1E)",
    "Bagaimana pandanganmu tentang keluhan emosi orang lain?",
    "Aku sangat sensitif jika ada orang kasar menggila melukai atmosfer perasaanku; kepalaku pusing didera polusi emosi toxic mereka.",
    "Aku hanya butuh meluapkan duka rasa pribadiku; jika orang lain tidak tahan mendengar jeritanku, itu adalah urusan ego mereka.",
    { attitudinalPsyche: { "3E": 2.2 }, evidence: { rejectionSensitivity: 2, silentMonitoring: 1.5 } },
    { attitudinalPsyche: { "1E": 2.1 }, evidence: { emotionalExpression: 2.2, selfFirst: 1.5 } },
    "3E - Alergi atas anarki rasa publik",
    "1E - Kekuasaan luapan rasa absolut",
    "ap-E-31",
    "Proteksi Atmosfer Rasa vs Kedaulatan Luapan Ego"
  ),

  // === Physics / Material Aspect (ap_7 to ap_9) ===
  createAPPair(
    "ap_7",
    "Manajemen Fisik / Tubuh (Flexible vs Insecure)",
    "Bagaimana caramu mengelola pola makan, kelembaban kulit, dan kebugaran olahraga harian?",
    "Aku sangat menikmati kolaborasi taktil; senang mencoba resep gizi baru bersama teman, memijat bahu letih rekan, berbagi rahasia bugar.",
    "Aku sangat cemas tertular penyakit, jijik terhadap sentuhan fisik asing, rishi pada keringat tubuh sendiri, and hipokondriak.",
    { attitudinalPsyche: { "2F": 2.5 }, evidence: { bodyAwareness: 2.3, comfortSeeking: 2 } },
    { attitudinalPsyche: { "3F": 2.5 }, evidence: { bodyAwareness: 2.5, riskAvoidance: 2.5 } },
    "2F - Fisik luwes berbagi kenyamanan",
    "3F - Fisik paranoid asuransi higienitas",
    "ap-F-23",
    "Keluasan Taktil Nyaman vs Paranoid Proteksi Somatis",
    "strong"
  ),
  createAPPair(
    "ap_8",
    "Kepekaan Material (Confident vs Indifferent)",
    "Bagaimana hubungan pribadimu dengan kemewahan aset harta dan makanan?",
    "Aku sangat meyakini seleraku; aku sanggup mendominasi aset material rill, membangun kenyamanan kerajaanku tanpa terganggu krisis bising.",
    "Aku sangat minim seleras fisik; aku sanggup makan mie instan 3 hari berturut-turut di ranjang lusuh asal jiwaku tidak digerogoti tugas rumit.",
    { attitudinalPsyche: { "1F": 2.5 }, evidence: { bodyAwareness: 2, comfortSeeking: 2.5 } },
    { attitudinalPsyche: { "4F": 2.5 }, evidence: { comfortSeeking: -1 } },
    "1F - Fisik penguasa istana kenyamanan",
    "4F - Fisik minimalis asetik nir-selera",
    "ap-F-14",
    "Monarki Istana Kenyamanan vs Kesederhanaan Asetik Minimalis"
  ),
  createAPPair(
    "ap_9",
    "Ancaman Somatis (3F vs 1F)",
    "Ketika mengamati tingkat kebugaran atau kenyamanan pragmatis dari lingkungan jasmani di sekitar Anda, kecemasan materiil apakah yang cenderung mendapat perhatian?",
    "Takut mendadak menderita kanker langka, menderita karena rasa rishi kotoran debu, atau terlihat buruk rupa secara penampilan badani.",
    "Ketika kenyamanan kasur favoritku atau porsi sate kambing pesananku diserobot secara serampangan oleh manusia lain.",
    { attitudinalPsyche: { "3F": 2.2 }, evidence: { bodyAwareness: 2.5, riskAvoidance: 2.2 } },
    { attitudinalPsyche: { "1F": 2.2 }, evidence: { comfortSeeking: 2.3, boundarySetting: 1.5 } },
    "3F - Ketakutan degradasi biologi seluler",
    "1F - Egoisme proteksi kesenangan indrawi",
    "ap-F-31",
    "Ketakutan Degradasi Biologis vs Proteksi Kesenangan Indrawi"
  ),

  // === Volition / Will Aspect (ap_10 to ap_12) ===
  createAPPair(
    "ap_10",
    "Kekuatan Tekat / Karisma (Flexible vs Insecure)",
    "Saat berkoordinasi menyusun cita-cita masa depan program kerja bersama, apa peran tekadmu?",
    "Membimbing semua orang merumuskan tekad mereka secara inklusif, memediasi visi tanpa ada satu orang pun merasa dipaksa tunduk.",
    "Aku memendam ambisi besar namun di dalam aku sangat takut ditolak kepemimpinanku, cemas diejek tidak becus mengemban visi.",
    { attitudinalPsyche: { "2V": 2.5 }, evidence: { integritySeeking: 2, socialHarmonyMonitoring: 2 } },
    { attitudinalPsyche: { "3V": 2.5 }, evidence: { selfBlame: 2, rejectionSensitivity: 2.2 } },
    "2V - Tekad demokratis inklusif",
    "3V - Tekad bimbang mendamba validasi",
    "ap-V-23",
    "Kepemimpinan Demokratis vs Kebimbangan Ambisi",
    "strong"
  ),
  createAPPair(
    "ap_11",
    "Otoritas Kehendak Kekuasaan (Confident vs Indifferent)",
    "Bagaimana caramu bertindak mengarahkan nasib hidup pribadimu?",
    "Aku adalah nakhoda mutlak takdirku sendiri; aku bertekad menguasai jalanku, mendaki puncak kemandirian mutlak tak tergoyahkan.",
    "Aku mengalir santai mengikuti ke mana arus nasib membawaku; aku tidak butuh ambisi kekuasaan besar meluncur menyiksa diri.",
    { attitudinalPsyche: { "1V": 2.5 }, coreDesire: { needStrength: 2.5 }, evidence: { autonomyProtection: 2.5, boundarySetting: 2 } },
    { attitudinalPsyche: { "4V": 2.5 }, evidence: { comfortSeeking: 2, withdrawal: 1.5 } },
    "1V - Nakhoda kedaulatan takdir perkasa",
    "4V - Pengembara nir-ambisi penurut takdir",
    "ap-V-14",
    "Monarki Nakhoda Takdir vs Ketenteraman Pengembara Nir-Ambisi"
  ),
  createAPPair(
    "ap_12",
    "Bencana Kehendak (3V vs 1V)",
    "Seandainya kompetensi atau arah masa depan kerja mandiri Anda disangsikan secara sepihak oleh lingkaran sosial batiniah, bagaimanakah respon perlawanan awal Anda?",
    "Batiniahku merasa kerdil didera rasa malu; cemas jika aku memang ditakdirkan menjadi budak yang selalu diremehkan dunia.",
    "Batiniahku tersulut api kemarahan; aku ingin segera merobek tuduhan bodoh mereka dengan membuktikan pencapaian kejayaanku.",
    { attitudinalPsyche: { "3V": 2.2 }, evidence: { selfBlame: 2.2, rejectionSensitivity: 2.2 } },
    { attitudinalPsyche: { "1V": 2.3 }, evidence: { boundarySetting: 2.2, confrontation: 2 } },
    "3V - Ketakutan eksistensial keperduan kelas",
    "1V - Agresi pembuktian penaklukan opini",
    "ap-V-31",
    "Trauma Keperduan Kelas vs Pembalasan Kejayaan Ego",
    "extreme"
  )
];
export default questionPairsAttitudinal;
