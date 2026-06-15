import { QuestionPair } from "../types";

function createTiePair(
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
  strength: "soft" | "medium" | "strong" | "extreme" = "extreme"
): QuestionPair {
  return {
    id,
    kind: "tieBreak",
    context: {
      theme,
      place: "Decision Crossroad",
      relationship: "Internal Conflict",
      pressureLevel: "high",
      timeOrientation: "future",
      socialExposure: "private",
      emotionalCharge: "high"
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
    targetSignals: [axis, "tieBreak"],
    reliability: 1.0
  };
}

export const questionPairsTieBreak: QuestionPair[] = [
  // === MBTI Tie-breaks (tb_1 to tb_8) ===
  createTiePair(
    "tb_1",
    "Ni vs Fi",
    "Saat merenungkan takdir hidupmu, apa jangkar penuntun utama yang tidak boleh luntur?",
    "Sebuah garis takdir makrokosmos yang harus kupecahkan; visi besar jangka panjang yang melampaui kerikil emosi keseharianku (Ni).",
    "Keadilan rasa nurani pribadiku; kesetiaan mutlak terhadap rasa sedih dan orisinalitas hatiku sendiri (Fi).",
    { cognitive: { Ni: 2.5 }, evidence: { patternReading: 2, futureProjection: 2 } },
    { cognitive: { Fi: 2.5 }, evidence: { personalValueFiltering: 2.5, meaningSeeking: 1.5 } },
    "Ni - Visi macro takdir",
    "Fi - Kebenaran absolut duka rasa",
    "Ni-Fi",
    "Visi Makro Takdir vs Kebenaran Duka Rasa"
  ),
  createTiePair(
    "tb_2",
    "Ni vs Ti",
    "Penderitaan pemikiran mana yang paling membuat kepalamu merasa terpenjara?",
    "Kehilangan arah visi masa depan; lumpuh tidak bisa melihat ke mana tren peradaban ini akan berlabuh (Ni).",
    "Terjebak dalam kesalahan kognitif logika yang kacau; meragukan validitas premis penalaran pribadiku (Ti).",
    { cognitive: { Ni: 2.5 }, evidence: { futureProjection: 2.5, patternReading: 1.8 } },
    { cognitive: { Ti: 2.5 }, evidence: { internalLogicChecking: 2.5, analysisLoop: 2 } },
    "Ni - Visi linear makro",
    "Ti - Keutuhan presisi kerangka kognitif",
    "Ni-Ti",
    "Visi Linear vs Presisi Kerangka"
  ),
  createTiePair(
    "tb_3",
    "Fe vs Fi",
    "Di tengah reuni akbar keluarga yang suasananya sedang tegang karena sengketa warisan, apa yang kau korbankan?",
    "Aku rela menelan kesedihan pribadiku demi memimpin diplomasi tawa manis yang mendamaikan suasana keluarga (Fe).",
    "Aku memilih hengkang memisahkan diri; aku mual melihat kepura-puraan manis mereka yang beraroma kemunafikan palsu (Fi).",
    { cognitive: { Fe: 2.5 }, evidence: { socialHarmonyMonitoring: 2.5, appeasement: 2 } },
    { cognitive: { Fi: 2.5 }, evidence: { personalValueFiltering: 2.5, boundarySetting: 2 } },
    "Fe - Mediasi diplomasi rukun",
    "Fi - Kemurnian otonom anti-kepalsuan",
    "Fe-Fi",
    "Mediasi Diplomasi vs Otonomi Kemurnian"
  ),
  createTiePair(
    "tb_4",
    "Te vs Ti",
    "Ketika ingin memperbaiki kerusakan sistem koding yang macet, mana pencapaian kejayaan yang kau dambakan?",
    "Sistem itu kembali bekerja produktif menghasilkan keuntungan rill; aku bangga pada kepraktisan taktisku (Te).",
    "Aku sanggup mengurai kodingan itu hingga baris terkecil, memahami logika dasarnya secara utuh nan elegan (Ti).",
    { cognitive: { Te: 2.5 }, evidence: { externalEfficiencySeeking: 2.5, practicalRepair: 2 } },
    { cognitive: { Ti: 2.5 }, evidence: { internalLogicChecking: 2.5, analysisLoop: 2.5 } },
    "Te - Sukses operasi hasil nyata",
    "Ti - Keindahan arsitektur pemikiran presisi",
    "Te-Ti",
    "Sukses Operasi vs Arsitektur Presisi"
  ),
  createTiePair(
    "tb_5",
    "Si vs Ni",
    "Bagaimana caramu memetakan validitas rencana pembangunan jembatan?",
    "Aku merujuk ke database cetak biru jembatan lama yang terbukti aman beroperasi 50 tahun tanpa retak rill (Si).",
    "Aku memvisualisasikan model matematika futuristik inovatif yang memotong bahan baku lewat struktur lengkung radikal (Ni).",
    { cognitive: { Si: 2.5 }, evidence: { memoryReferencing: 2.5, pastComparison: 2 } },
    { cognitive: { Ni: 2.5 }, evidence: { futureProjection: 2.5, patternReading: 2 } },
    "Si - Keamanan rekaman arsip empiris",
    "Ni - Masa depan simulasi visual esensial",
    "Si-Ni",
    "Keamanan Rekaman vs Masa Depan Simulasi"
  ),
  createTiePair(
    "tb_6",
    "Ne vs Se",
    "Saat berada di ruang festival budaya pariwisata luar negeri yang gemerlap, apa yang memacu detak jantungmu?",
    "Membayangkan puluhan potensi bisnis hibrida yang bisa dikembangkan dari perpaduan unsur seni aneh itu (Ne).",
    "Menari liar mengikuti gebukan drum bass, meneguk tuak khas lokal, tertawa riuh merasakan kegembiraan kinetik indrawi (Se).",
    { cognitive: { Ne: 2.5 }, evidence: { possibilitySeeking: 2.5, noveltySeeking: 2 } },
    { cognitive: { Se: 2.5 }, evidence: { sensoryImmediacy: 2.5, bodyAwareness: 2 } },
    "Ne - Hibridisasi asosiasi konseptual bercabang",
    "Se - Imersi kinetik getaran kenyataan rill",
    "Ne-Se",
    "Asosiasi Konseptual vs Imersi Kinetik"
  ),
  createTiePair(
    "tb_7",
    "Ti vs Fi",
    "Ketika menilai tindakan seserang di pengadilan masyarakat, apa kacamata utamamu?",
    "Analisis imparsial logika; apakah keputusannya runtut sebab-akibat konseptual tanpa dipengaruhi bias emosional duka (Ti).",
    "Resonansi keadilan rasa; kemurnian jiwanya, kesucian moralitas, penderitaan yang melahirkan tragedi kemanusiaan (Fi).",
    { cognitive: { Ti: 2.5 }, evidence: { internalLogicChecking: 2.5, truthSeeking: 2 } },
    { cognitive: { Fi: 2.5 }, evidence: { personalValueFiltering: 2.5, meaningSeeking: 2 } },
    "Ti - Imparsialitas nalar murni",
    "Fi - Resonansi empati kemanusiaan",
    "Ti-Fi",
    "Imparsialitas Nalar vs Resonansi Empati"
  ),
  createTiePair(
    "tb_8",
    "Te vs Fe",
    "Saat harus menegur bawahan di tim kerjamu yang kinerjanya merosot karena masalah perceraian rumah tangga, apa pilihan bahasamu?",
    "Aku menyampaikan langsung to-the-point; menjelaskan angka rapor performanya yang kurang dan menuntut akuntabilitas hasil kerja rill (Te).",
    "Aku mengajaknya makan siang bersama; mendengarkan tangisnya secara sabar, memeluknya, dan menyusun relaksasi keringanan tenggat waktu (Fe).",
    { cognitive: { Te: 2.5 }, evidence: { externalEfficiencySeeking: 2.5, boundarySetting: 1.5 } },
    { cognitive: { Fe: 2.5 }, evidence: { socialHarmonyMonitoring: 2.5, appeasement: 2 } },
    "Te - Akuntabilitas rapor kerja numerik",
    "Fe - Pemulihan empati emosional kolektif",
    "Te-Fe",
    "Akuntabilitas Rapor vs Pemulihan Empati"
  ),

  // === Enneagram Tie-breaks (tb_9 to tb_12) ===
  createTiePair(
    "tb_9",
    "Enneagram Type 4 vs Type 6",
    "Saat dihantui keraguan besar tentang nilai persahabatanmu, apa badai kecemasan utama yang mencabik dadamu?",
    "Aku cemas jika duni dalamku terlalu biasa saja bagi dia, dan dia akhirnya bosan terhadap jiwaku yang rindu keunikan (Type 4).",
    "Aku cemas jika di belakang layarku dia merencanakan pengkhianatan busuk, menertawakan kenaifanku, dan meninggalkanku tak siap (Type 6).",
    { enneagram: { "4": 2.5 }, coreFear: { fearOrdinary: 2.5 }, evidence: { meaningSeeking: 2 } },
    { enneagram: { "6": 2.5 }, coreFear: { fearUnsafe: 2.5 }, evidence: { certaintySeeking: 2.5, loyaltyTesting: 2.5 } },
    "E4 - Cemas akan kedangkalan apresiasi jiwa",
    "E6 - Cemas akan ancaman pengkhianatan aliansi",
    "E4-E6",
    "Apresiasi Jiwa vs Keberadaan Aliansi"
  ),
  createTiePair(
    "tb_10",
    "Enneagram Type 2 vs Type 9",
    "Apabila kawan terdekatmu jarang membalas pesan obrolan hangatmu, getaran duka mana yang paling tersulut?",
    "Rasa tersisih dongkol (resentment); terluka karena batin hangatku telah memberikan asuhan tulus namun dibalas ketidakpedulian dingin (Type 2).",
    "Rasa pasrah hampa; membatin bahwa keberandanku memang sepele, mengabaikan ketegangan rasa, dan mencari kenyamanan tidur (Type 9).",
    { enneagram: { "2": 2.5 }, coreFear: { fearUnwanted: 2.5 }, evidence: { rejectionSensitivity: 2.5 } },
    { enneagram: { "9": 2.5 }, coreFear: { fearConflict: 2.5 }, evidence: { withdrawal: 2.5, comfortSeeking: 2 } },
    "E2 - Resentment afektif mencederai cinta",
    "E9 - Pasrah asetik memaafkan ketegangan",
    "E2-E9",
    "Resentment Afektif vs Pasrah Asetik"
  ),
  createTiePair(
    "tb_11",
    "Enneagram Type 3 vs Type 8",
    "Bagaimana caramu bertarung menduduki puncak kepemimpinan organisasi?",
    "Aku menyusun citra kesuksesan yang berkilau diplomatik; memenangkan hati dewan lewat presentasi cerdas nan mempesona (Type 3).",
    "Aku mendominasi ruang rapat lewat kedaulatan kuasa vokalku; menggebrak meja menggilas faksi oposisi tak peduli citra manisku (Type 8).",
    { enneagram: { "3": 2.5 }, coreDesire: { needAchievement: 2.5 }, evidence: { imageManagement: 2.5, competenceSeeking: 2 } },
    { enneagram: { "8": 2.5 }, coreDesire: { needStrength: 2.5 }, evidence: { boundarySetting: 2.5, confrontation: 2.5 } },
    "E3 - Menang lewat pesona citra kompetensi",
    "E8 - Menang lewat dominasi kedaulatan kuasa",
    "E3-E8",
    "Pesona Citra vs Dominasi Kuasa"
  ),
  createTiePair(
    "tb_12",
    "Instinct sp vs so",
    "Bencana logistik mana yang paling membuat bulu kuduk batinmu meremang ketegangan?",
    "Sakit keras sendirian di ranjang sepi, kehabisan tabungan keuangan darurat, dan kulkas rumah kosong total (sp).",
    "Dituduh bersalah secara fitnah massal di media sosial, disingkirkan dari grup komunitas, dan kehilangan reputasi ketokohanku (so).",
    { instinct: { sp: 2.5 }, evidence: { bodyAwareness: 2, comfortSeeking: 2.5 } },
    { instinct: { so: 2.5 }, evidence: { statusAwareness: 2.5, belongingSeeking: 2.2 } },
    "sp - Degradasi pertahanan somatis biologis",
    "so - Ekskomunikasi reputasi sipil kolektif",
    "sp-so-Tie",
    "Pertahanan Somatis vs Ekskomunikasi Sipil"
  ),

  // === Attitudinal Psyche & Traits (tb_13 to tb_16) ===
  createTiePair(
    "tb_13",
    "1L vs 3L",
    "Sikap kognitif mana yang paling mewakili kedaulatan berpikirmu?",
    "Aku sudah yakin pada kesimpulan logikaku sejak awal jernih; perdebatan panjang dari orang bodoh tidak murni menggoyahkanku (1L).",
    "Aku sering didera keraguan batin berulang-ulang; terus menyusun argumen penjelas karena takut dinilai keliru nalar oleh pakar (3L).",
    { attitudinalPsyche: { "1L": 2.5 }, evidence: { internalLogicChecking: 2.5, truthSeeking: 2 } },
    { attitudinalPsyche: { "3L": 2.5 }, evidence: { selfBlame: 2, overExplaining: 2.2, rejectionSensitivity: 2 } },
    "1L - Kedaulatan nalar independen absolut",
    "3L - Kerentanan nalar mendamba proteksi",
    "ap-L-13",
    "Kedaulatan Nalar vs Kerentanan Nalar"
  ),
  createTiePair(
    "tb_14",
    "2E vs 3E",
    "Bagaimana caramu memperlakukan muatan kesedihan di hadapan publik?",
    "Aku sangat fasih berdialog mengomunikasikan rasa; memeluk tulus, meluncurkan lelucon penghibur menghangatkan suasana emosi (2E).",
    "Aku membekukan seluruh ekspresi wajahku; menyembunyikan getaran perasaanku karena malu dipandang rapuh cengeng (3E).",
    { attitudinalPsyche: { "2E": 2.5 }, evidence: { emotionalExpression: 2.5, socialHarmonyMonitoring: 2 } },
    { attitudinalPsyche: { "3E": 2.5 }, evidence: { emotionalSuppression: 2.5, withdrawal: 2 } },
    "2E - Aliran afeksi murni dinamis",
    "3E - Pembekuan pertahanan rasa kaku",
    "ap-E-23-tb",
    "Aliran Afeksi vs Pembekuan Rasa"
  ),
  createTiePair(
    "tb_15",
    "Enneagram Type 5w4 vs 5w6",
    "Ketika kau berdiam diri sendirian di kamar mempelajari arsitektur filsafat sunyi, getaran rasa mana yang mengiringi jiwamu?",
    "Gejolak estetika yang melankolis; ingin menemukan hakikat jati diri kreatifku lewat buku mistisisme kuno yang puitis (5w4).",
    "Pencarian kejelasan logistik perlindungan; mengumpulkan teori taktis untuk bersiap mengantisipasi bahaya hancurnya tatanan bumi (5w6).",
    { enneagram: { "5": 2.0, "4": 1.5 }, coreDesire: { needUnderstanding: 2 } },
    { enneagram: { "5": 2.0, "6": 1.5 }, coreFear: { fearUnsafe: 1.5 } },
    "5w4 - Eksplorasi filsafat estetika melankolis",
    "5w6 - Eksplorasi taktis mitigasi ancaman rill",
    "E5w4-E5w6",
    "Filsafat Estetika vs Mitigasi Ancaman",
    "medium"
  ),
  createTiePair(
    "tb_16",
    "HEXACO Honesty-Humility vs MBTI Te",
    "Saat harus memimpin dewan koordinasi memotong anggaran belanja obat panti asuhan demi menyelamatkan likuiditas krisis industri, bagaimana jalan nuranimu menderita?",
    "Aku lebih memilih mencopot jabatanku; aku menolak melukai hak kemanusiaan suci anak panti demi keuntungan kapitalis kotor (H+).",
    "Aku menandatanganinya dengan mata dingin tegas; di duni rill, kalkulasi kelangsungan hidup industri harus menang atas sentimen moral (Te).",
    { hexaco: { honestyHumility: 2.5 }, moral: { careBased: 2, purityIntegrityBased: 2 } },
    { cognitive: { Te: 2.5 }, moral: { outcomeBased: 2 }, decision: { ruleBound: 1.5 } },
    "H+ - Supremasi keadilan nurani suci",
    "Te/E - Realisme taktis keselamatan organisasi",
    "H-Te",
    "Supremasi Nurani vs Realisme Taktis",
    "extreme"
  )
];
export default questionPairsTieBreak;
