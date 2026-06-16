import { QuestionPair, CognitiveFunction, StackRole, FullTestResults, AnswerKind } from "../types";
import { questionPairs } from "../data/questionPairs";
import { mbtiDescriptions, enneagramDescriptions } from "../data/resultDescriptions";

// Helper type for mutable accumulation
type Accumulator = {
  cognitive: Record<CognitiveFunction, number>;
  mbtiAxis: Record<string, number>;
  enneagram: Record<string, number>;
  instinct: Record<string, number>;
  bigFive: Record<string, number>;
  hexaco: Record<string, number>;
  attitudinalPsyche: Record<string, number>;
  disc: Record<string, number>;
  riasec: Record<string, number>;
  moral: Record<string, number>;
  decision: Record<string, number>;
  conflict: Record<string, number>;
  communication: Record<string, number>;
  relationship: Record<string, number>;
  stress: Record<string, number>;
  defense: Record<string, number>;
  values: Record<string, number>;
  work: Record<string, number>;
  learning: Record<string, number>;
  coreFear: Record<string, number>;
  coreDesire: Record<string, number>;
};

const INITIAL_ACCUMULATOR = (): Accumulator => ({
  cognitive: { Ni: 0, Ne: 0, Si: 0, Se: 0, Fi: 0, Fe: 0, Ti: 0, Te: 0 },
  mbtiAxis: { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 },
  enneagram: { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, "8": 0, "9": 0 },
  instinct: { sp: 0, sx: 0, so: 0 },
  bigFive: { O: 0, C: 0, E: 0, A: 0, N: 0 },
  hexaco: { honestyHumility: 0, emotionality: 0, extraversion: 0, agreeableness: 0, conscientiousness: 0, openness: 0 },
  attitudinalPsyche: {
    "1L": 0, "2L": 0, "3L": 0, "4L": 0,
    "1E": 0, "2E": 0, "3E": 0, "4E": 0,
    "1F": 0, "2F": 0, "3F": 0, "4F": 0,
    "1V": 0, "2V": 0, "3V": 0, "4V": 0
  },
  disc: { D: 0, I: 0, S: 0, C: 0 },
  riasec: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 },
  moral: { ruleBased: 0, careBased: 0, justiceBased: 0, loyaltyBased: 0, freedomBased: 0, outcomeBased: 0, truthBased: 0, purityIntegrityBased: 0 },
  decision: { intuitive: 0, analytical: 0, relational: 0, ruleBound: 0, riskAverse: 0, riskTaker: 0 },
  conflict: { avoidant: 0, collaborative: 0, competitive: 0, compromising: 0 },
  communication: { direct: 0, indirect: 0, expressive: 0, reserved: 0 },
  relationship: { secureLeaning: 0, anxiousLeaning: 0, avoidantLeaning: 0, fearfulAvoidantLeaning: 0 },
  stress: { fight: 0, flight: 0, freeze: 0, fawn: 0, intellectualize: 0, numb: 0, isolate: 0 },
  defense: { withdrawal: 0, peoplePleasing: 0, intellectualization: 0, perfectionism: 0, humorDeflection: 0, devaluation: 0, idealization: 0, emotionalSuppression: 0, emotionalTesting: 0, silentMonitoring: 0, overExplaining: 0, confrontation: 0 },
  values: { security: 0, innovation: 0, achievement: 0, relations: 0, justice: 0 },
  work: { dominant: 0, collaborative: 0, creative: 0, analytical: 0, practical: 0, communicative: 0 },
  learning: { conceptual: 0, structured: 0, experiential: 0 },
  coreFear: { fearWrong: 0, fearUnwanted: 0, fearFailure: 0, fearOrdinary: 0, fearIncompetent: 0, fearUnsafe: 0, fearTrapped: 0, fearControlled: 0, fearConflict: 0 },
  coreDesire: { needIntegrity: 0, needNeeded: 0, needAchievement: 0, needIdentity: 0, needUnderstanding: 0, needCertainty: 0, needFreedom: 0, needStrength: 0, needPeace: 0 }
});

// Full 8-function stack definitions for 16 types
export const MBTI_FUNCTION_STACKS: Record<string, CognitiveFunction[]> = {
  INTJ: ["Ni", "Te", "Fi", "Se", "Ne", "Ti", "Fe", "Si"],
  INFJ: ["Ni", "Fe", "Ti", "Se", "Ne", "Fi", "Te", "Si"],
  INTP: ["Ti", "Ne", "Si", "Fe", "Te", "Ni", "Se", "Fi"],
  INFP: ["Fi", "Ne", "Si", "Te", "Fe", "Ni", "Se", "Ti"],
  ENTJ: ["Te", "Ni", "Se", "Fi", "Ti", "Ne", "Si", "Fe"],
  ENFJ: ["Fe", "Ni", "Se", "Ti", "Fi", "Ne", "Si", "Te"],
  ENTP: ["Ne", "Ti", "Fe", "Si", "Ni", "Te", "Fi", "Se"],
  ENFP: ["Ne", "Fi", "Te", "Si", "Ni", "Fe", "Ti", "Se"],
  ISTJ: ["Si", "Te", "Fi", "Ne", "Se", "Ti", "Fe", "Ni"],
  ISFJ: ["Si", "Fe", "Ti", "Ne", "Se", "Fi", "Te", "Ni"],
  ISTP: ["Ti", "Se", "Ni", "Fe", "Te", "Si", "Ne", "Fi"],
  ISFP: ["Fi", "Se", "Ni", "Te", "Fe", "Si", "Ne", "Ti"],
  ESTJ: ["Te", "Si", "Ne", "Fi", "Ti", "Se", "Ni", "Fe"],
  ESFJ: ["Fe", "Si", "Ne", "Ti", "Fi", "Se", "Ni", "Te"],
  ESTP: ["Se", "Ti", "Fe", "Ni", "Si", "Te", "Fi", "Ne"],
  ESFP: ["Se", "Fi", "Te", "Ni", "Si", "Fe", "Ti", "Ne"]
};

// Socionics Equivalent mappings
const SOCIONICS_MAP: Record<string, { type: string; quadra: string; description: string }> = {
  INTJ: { type: "ILI (Intuitive Logical Introvert) - Sang Kritikus", quadra: "Gamma Quadra", description: "Menganalisis perkembangan tren sejarah dan kemurnian logistik rasi-rasi bisnis secara skeptis pragmatis." },
  INFJ: { type: "IEI (Intuitive Ethical Introvert) - Sang Lirik", quadra: "Beta Quadra", description: "Merangkai harmoni atmosfer emosi kelompok dan membaca getaran perasaan puitis pasang surut masa depan." },
  INTP: { type: "LII (Logical Intuitive Introvert) - Sang Analis", quadra: "Alpha Quadra", description: "Membangun klasifikasi skema nalar murni yang sangat simetris, presisi, dan konsisten secara teoritis." },
  INFP: { type: "EII (Ethical Intuitive Introvert) - Sang Humanis", quadra: "Delta Quadra", description: "Menjadi penjaga moral spiritual asuhan, mendeteksi keretakan relasi tulus, dan merawat orisinalitas jiwa." },
  ENTJ: { type: "LIE (Logical Intuitive Extravert) - Sang Wirausahawan", quadra: "Gamma Quadra", description: "Menggerakkan produktivitas modal taktis, menaklukkan rintangan operasional, merancang sistem ekspansi dinamis." },
  ENFJ: { type: "EIE (Ethical Intuitive Extravert) - Sang Mentor", quadra: "Beta Quadra", description: "Memandu antusiasme ideologi massa lewat pidato retorika dramatis, menyebarkan percikan visi revolusioner." },
  ENTP: { type: "ILE (Intuitive Logical Extravert) - Sang Pencari", quadra: "Alpha Quadra", description: "Menembus batas-batas kemapanan berpikir lewat eksplorasi hipotesis transdisipliner baru yang gila." },
  ENFP: { type: "IEE (Intuitive Ethical Extravert) - Sang Inisiator", quadra: "Delta Quadra", description: "Menyulut potensi terpendam individu, mendeteksi motivasi rahasia manusia, menyebarkan pesona kemerdekaan." },
  ISTJ: { type: "SLI (Sensing Logical Introvert) - Sang Pengrajin", quadra: "Delta Quadra", description: "Merawat kenyamanan taktil material rill, mengawasi detail kelancaran operasional perkakas secara pragmatis." },
  ISFJ: { type: "SEI (Sensing Ethical Introvert) - Sang Mediator", quadra: "Alpha Quadra", description: "Menciptakan oasis ketenteraman indrawi jasmani harian lewat masakan lezat dan sambutan asuhan tulus." },
  ISTP: { type: "LSI (Logical Sensing Introvert) - Sang Inspektur", quadra: "Beta Quadra", description: "Menegakkan kepatuhan hukum struktural tata tertib secara disiplin tinggi dan sistematis tak tergoyahkan." },
  ISFP: { type: "ESI (Ethical Sensing Introvert) - Sang Penjaga", quadra: "Gamma Quadra", description: "Secara tajam melacak ketulusan vs kekasaran perilaku orang, memasang benteng moral pertahanan diri yang solid." },
  ESTJ: { type: "LSE (Logical Sensing Extravert) - Sang Direktur", quadra: "Delta Quadra", description: "Mengatur kepemimpinan koordinasi logistik rill berstandar profesionalitas tinggi tanpa toleransi kelalaian." },
  ESFJ: { type: "ESE (Ethical Sensing Extravert) - Sang Provokator Kegembiraan", quadra: "Alpha Quadra", description: "Mengorkestrasi perayaan kemeriahan hubungan sosial, mengasuh pasokan kuliner berenergi ramah bising." },
  ESTP: { type: "SLE (Sensory Logical Extravert) - Sang Legonaris", quadra: "Beta Quadra", description: "Menguasai arena gesekan kompetisi fisik secara langsung, bertenaga, taktis, dan mendikte kehendak kuat." },
  ESFP: { type: "SEE (Sensory Ethical Extravert) - Sang Duta Besar", quadra: "Gamma Quadra", description: "Mendominasi panggung kesenangan sosial, memanipulasi pengaruh ketokohan, menikmati pesona rill kemewahan." }
};

// Recursive adder
function addWeights(target: any, source: any, multiplier: number = 1) {
  if (!source) return;
  for (const category in source) {
    if (typeof source[category] === "object" && source[category] !== null) {
      if (!target[category]) target[category] = {};
      for (const key in source[category]) {
        const val = source[category][key];
        if (typeof val === "number") {
          target[category][key] = (target[category][key] ?? 0) + val * multiplier;
        }
      }
    } else if (typeof source[category] === "number") {
      target[category] = (target[category] ?? 0) + source[category] * multiplier;
    }
  }
}

// Map a raw accumulated object with generic numerical keys to highly normalized scales (0-100)
function normalizeMap(map: Record<string, number>, baseline = 50): Record<string, number> {
  const keys = Object.keys(map);
  if (keys.length === 0) return {};

  const values = Object.values(map);
  const max = Math.max(...values);
  const min = Math.min(...values);

  const normalized: Record<string, number> = {};

  if (max === min) {
    keys.forEach(k => {
      normalized[k] = max > 0 ? 70 : baseline;
    });
    return normalized;
  }

  keys.forEach(k => {
    // S-curve or min-max normalization mapping to 15-95 range to feel organic
    const val = map[k];
    const percentage = ((val - min) / (max - min)) * 80 + 15;
    normalized[k] = Math.round(percentage);
  });

  return normalized;
}

export function calculateResults(answers: Record<string, AnswerKind>): FullTestResults {
  const acc = INITIAL_ACCUMULATOR();

  let skippedCount = 0;
  let bothCount = 0;
  let neitherCount = 0;
  let dependsCount = 0;

  // Process answers
  questionPairs.forEach(qp => {
    const ans = answers[qp.id] || "skip";
    if (ans === "skip") {
      skippedCount++;
      return;
    }

    if (ans === "left") {
      addWeights(acc, qp.left.weights, 1.0);
    } else if (ans === "right") {
      addWeights(acc, qp.right.weights, 1.0);
    } else if (ans === "both") {
      bothCount++;
      addWeights(acc, qp.left.weights, 0.5);
      addWeights(acc, qp.right.weights, 0.5);
    } else if (ans === "depends") {
      dependsCount++;
      addWeights(acc, qp.left.weights, 0.25);
      addWeights(acc, qp.right.weights, 0.25);
    } else if (ans === "neither") {
      neitherCount++;
      // No weight added
    }
  });

  // Calculate normalized Cognitive Functions (0-100)
  const cogNormalized = normalizeMap(acc.cognitive, 50) as Record<CognitiveFunction, number>;

  // Normalize other categories
  const bigFiveNormalized = normalizeMap(acc.bigFive, 50);
  const hexacoNormalized = normalizeMap(acc.hexaco, 50);
  const discNormalized = normalizeMap(acc.disc, 25);
  const riasecNormalized = normalizeMap(acc.riasec, 16);
  const moralNormalized = normalizeMap(acc.moral, 50);
  const decisionNormalized = normalizeMap(acc.decision, 50);
  const conflictNormalized = normalizeMap(acc.conflict, 50);
  const communicationNormalized = normalizeMap(acc.communication, 50);
  const relationshipNormalized = normalizeMap(acc.relationship, 50);
  const stressNormalized = normalizeMap(acc.stress, 50);
  const defenseNormalized = normalizeMap(acc.defense, 50);
  const workNormalized = normalizeMap(acc.work, 50);
  const learningNormalized = normalizeMap(acc.learning, 50);

  // Fallbacks: Ensure all expected keys are defined
  const cognitiveList: CognitiveFunction[] = ["Ni", "Ne", "Si", "Se", "Fi", "Fe", "Ti", "Te"];
  cognitiveList.forEach(cf => {
    if (cogNormalized[cf] === undefined) cogNormalized[cf] = 50;
  });

  // MBTI Dichotomies calculations combining direct mbtiAxis accumulation with Cognitive functions
  // E vs I
  const accE = acc.mbtiAxis.E ?? 0;
  const accI = acc.mbtiAxis.I ?? 0;
  const cogE = (cogNormalized.Se + cogNormalized.Ne + cogNormalized.Te + cogNormalized.Fe) / 4;
  const cogI = (cogNormalized.Si + cogNormalized.Ni + cogNormalized.Ti + cogNormalized.Fi) / 4;
  const finalE = accE + cogE * 0.3;
  const finalI = accI + cogI * 0.3;
  const E_I_percentage = finalE + finalI > 0 ? ((finalE - finalI) / (finalE + finalI)) * 100 : 0;

  // S vs N
  const accS = acc.mbtiAxis.S ?? 0;
  const accN = acc.mbtiAxis.N ?? 0;
  const cogS = (cogNormalized.Se + cogNormalized.Si) / 2;
  const cogN = (cogNormalized.Ne + cogNormalized.Ni) / 2;
  const finalS = accS + cogS * 0.4;
  const finalN = accN + cogN * 0.4;
  const S_N_percentage = finalS + finalN > 0 ? ((finalS - finalN) / (finalS + finalN)) * 100 : 0;

  // T vs F
  const accT = acc.mbtiAxis.T ?? 0;
  const accF = acc.mbtiAxis.F ?? 0;
  const cogT = (cogNormalized.Te + cogNormalized.Ti) / 2;
  const cogF = (cogNormalized.Fe + cogNormalized.Fi) / 2;
  const finalT = accT + cogT * 0.4;
  const finalF = accF + cogF * 0.4;
  const T_F_percentage = finalT + finalF > 0 ? ((finalT - finalF) / (finalT + finalF) * 100) : 0;

  // J vs P
  const accJ = acc.mbtiAxis.J ?? 0;
  const accP = acc.mbtiAxis.P ?? 0;
  // Judging (Te, Fe) vs Perceiving (Se, Ne)
  const J_cog_factor = (cogNormalized.Te + cogNormalized.Fe) / 2;
  const P_cog_factor = (cogNormalized.Se + cogNormalized.Ne) / 2;
  const finalJ = accJ + J_cog_factor * 0.3;
  const finalP = accP + P_cog_factor * 0.3;
  const J_P_percentage = finalJ + finalP > 0 ? ((finalJ - finalP) / (finalJ + finalP) * 100) : 0;

  // Compute fit scores for all 16 MBTI types
  // Formula: Sum over 8 functions of (cogFunction_value * roleWeight(type, function)) - inconsistencyPenalties
  const roleWeights: Record<StackRole, number> = {
    dominant: 4.0,
    auxiliary: 3.0,
    tertiary: 2.2,
    inferior: 1.5,
    opposing: 2.0,
    critical: 1.8,
    trickster: 1.2,
    transformative: 1.2
  };
  const roles: StackRole[] = ["dominant", "auxiliary", "tertiary", "inferior", "opposing", "critical", "trickster", "transformative"];

  const mbtiScoringList = Object.keys(MBTI_FUNCTION_STACKS).map(type => {
    const stack = MBTI_FUNCTION_STACKS[type];
    let score = 0;

    // 1. Role match
    for (let r = 0; r < 8; r++) {
      const fn = stack[r];
      const role = roles[r];
      const weight = roleWeights[role];
      const fnVal = cogNormalized[fn];
      score += fnVal * weight;
    }

    // 2. Add dichotomy alignment bonus
    const typeChars = type.split("");
    const matchesE = typeChars[0] === "E" && E_I_percentage > 5;
    const matchesI = typeChars[0] === "I" && E_I_percentage < -5;
    const matchesS = typeChars[1] === "S" && S_N_percentage > 5;
    const matchesN = typeChars[1] === "N" && S_N_percentage < -5;
    const matchesT = typeChars[2] === "T" && T_F_percentage > 5;
    const matchesF = typeChars[2] === "F" && T_F_percentage < -5;
    const matchesJ = typeChars[3] === "J" && J_P_percentage > 5;
    const matchesP = typeChars[3] === "P" && J_P_percentage < -5;

    let alignmentCount = 0;
    if (matchesE || matchesI) alignmentCount++;
    if (matchesS || matchesN) alignmentCount++;
    if (matchesT || matchesF) alignmentCount++;
    if (matchesJ || matchesP) alignmentCount++;

    score += alignmentCount * 15; // Dichotomy alignment bonus

    // 3. Apply penalties
    // Penalty if dominant function is much weaker than inferior or trickster
    const domVal = cogNormalized[stack[0]];
    const infVal = cogNormalized[stack[3]];
    const trickVal = cogNormalized[stack[6]];
    if (infVal > domVal + 15) {
      score -= (infVal - domVal) * 2;
    }
    if (trickVal > domVal + 15) {
      score -= (trickVal - domVal) * 1.5;
    }

    return { type, rawScore: score };
  });

  // Sort and pick top MBTI profiles
  mbtiScoringList.sort((a, b) => b.rawScore - a.rawScore);

  const highestScore = mbtiScoringList[0].rawScore;
  const topThreeMBTI = mbtiScoringList.slice(0, 3).map((item, index) => {
    const confidence = highestScore > 0 ? Math.min(99, Math.round((item.rawScore / highestScore) * 95 - index * 6)) : 50;
    const desc = mbtiDescriptions[item.type] || { title: "Spesialis Tanpa Nama", tagline: "", focus: "" };
    return {
      type: item.type,
      score: Math.round(item.rawScore),
      confidence,
      explanation: `${desc.title} (${desc.focus}) - ${desc.tagline}`
    };
  });

  const primaryMBTI = topThreeMBTI[0].type;
  const primaryStack = MBTI_FUNCTION_STACKS[primaryMBTI];

  const getFunctionText = (fn: CognitiveFunction) => {
    const mapText: Record<CognitiveFunction, string> = {
      Ni: "Intuisi Introvert (Sintesis Masa Depan & Pola Esensial)",
      Ne: "Intuisi Ekstrovert (Eksplorasi Ide, Koneksi Acak & Multiverse)",
      Si: "Penginderaan Introvert (Arsip Memori, Riwayat & Preservasi)",
      Se: "Penginderaan Ekstrovert (Respons Kinetik Realitas & Imersi Fisik)",
      Ti: "Berpikir Introvert (Presisi Logika Utama & Dekonstruksi)",
      Te: "Berpikir Ekstrovert (Efisiensi Praktis & Dominasi Operasional)",
      Fi: "Perasaan Introvert (Integritas Nilai Batin & Autentisitas Rasa)",
      Fe: "Perasaan Ekstrovert (Mediasi Diplomasi Rukun, Penyelarasan Sosial)"
    };
    return mapText[fn];
  };

  const mbtiStackResults = {
    dominant: { fn: primaryStack[0], score: cogNormalized[primaryStack[0]], description: getFunctionText(primaryStack[0]) },
    auxiliary: { fn: primaryStack[1], score: cogNormalized[primaryStack[1]], description: getFunctionText(primaryStack[1]) },
    tertiary: { fn: primaryStack[2], score: cogNormalized[primaryStack[2]], description: getFunctionText(primaryStack[2]) },
    inferior: { fn: primaryStack[3], score: cogNormalized[primaryStack[3]], description: getFunctionText(primaryStack[3]) },
    opposing: { fn: primaryStack[4], score: cogNormalized[primaryStack[4]], description: getFunctionText(primaryStack[4]) },
    critical: { fn: primaryStack[5], score: cogNormalized[primaryStack[5]], description: getFunctionText(primaryStack[5]) },
    trickster: { fn: primaryStack[6], score: cogNormalized[primaryStack[6]], description: getFunctionText(primaryStack[6]) },
    transformative: { fn: primaryStack[7], score: cogNormalized[primaryStack[7]], description: getFunctionText(primaryStack[7]) }
  };

  // Enneagram type
  const enneagramNormalized = normalizeMap(acc.enneagram, 50);
  const enneagramKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  enneagramKeys.forEach(k => {
    if (enneagramNormalized[k] === undefined) enneagramNormalized[k] = 50;
  });

  const enneagramScoresRecord: Record<number, number> = {};
  enneagramKeys.forEach(k => {
    enneagramScoresRecord[parseInt(k)] = enneagramNormalized[k];
  });

  let primaryEnneagram = "9";
  let maxEnneagramScore = -1;
  enneagramKeys.forEach(k => {
    if (enneagramNormalized[k] > maxEnneagramScore) {
      maxEnneagramScore = enneagramNormalized[k];
      primaryEnneagram = k;
    }
  });

  // Wings
  const coreNum = parseInt(primaryEnneagram);
  const leftWing = coreNum === 1 ? 9 : coreNum - 1;
  const rightWing = coreNum === 9 ? 1 : coreNum + 1;
  const leftWingScore = enneagramNormalized[leftWing.toString()] ?? 0;
  const rightWingScore = enneagramNormalized[rightWing.toString()] ?? 0;

  const wingNum = leftWingScore >= rightWingScore ? leftWing : rightWing;
  const wingScoreVal = Math.max(leftWingScore, rightWingScore);
  const enneagramWing = `${primaryEnneagram}w${wingNum}`;

  // Tritype
  const gutOptions = ["8", "9", "1"];
  const heartOptions = ["2", "3", "4"];
  const headOptions = ["5", "6", "7"];

  const gutBest = gutOptions.sort((a, b) => enneagramNormalized[b] - enneagramNormalized[a])[0];
  const heartBest = heartOptions.sort((a, b) => enneagramNormalized[b] - enneagramNormalized[a])[0];
  const headBest = headOptions.sort((a, b) => enneagramNormalized[b] - enneagramNormalized[a])[0];

  const tritypeList = [gutBest, heartBest, headBest];
  tritypeList.sort((a, b) => enneagramNormalized[b] - enneagramNormalized[a]);
  const enneagramTritype = tritypeList.join("");

  // Instinctual stacking
  const instinctNormalized = normalizeMap(acc.instinct, 50);
  const instincts = ["sp", "sx", "so"].sort((a, b) => (instinctNormalized[b] ?? 0) - (instinctNormalized[a] ?? 0));
  const instinctStackString = instincts.join("/");

  // Core Fear and Core Desire mapping based on highest enneagram
  const coreFearDesc: Record<string, string> = {
    "1": "Menjadi tidak bermoral, mencederai kesucian batin, atau cacat secara moral.",
    "2": "Ditolak, tersisih, dicap egois dingin, dan kehilangan tautan rasa duka.",
    "3": "Kegagalan total di panggung prestasi, dinilai tidak becus tak berguna.",
    "4": "Kehilangan orisinalitas jati diri, menjadi terlalu biasa, diratakan massa.",
    "5": "Lumpuh kognitif, kehabisan cadangan energi batin, tak memahami sekitar.",
    "6": "Disabotase dari belakang, ditiadakan pengaman aliansi, ditipu penguasa.",
    "7": "Terjebak penderitaan jenuh yang monoton, dipenjara oleh realitas kaku.",
    "8": "Dilemahkan secara emosional, dijajah otonominya, menderita di bawah kontrol.",
    "9": "Terputus ikatannya dari keharmonisan alamiah, dilingkari pertikaian bising."
  };

  const coreDesireDesc: Record<string, string> = {
    "1": "Kesucian nurani, akurasi kebaikan etis, dan reformasi tatanan diri.",
    "2": "Resonansi kasih sayang tulus, merasa dihargai dan melindungi kehangatan.",
    "3": "Kemenangan performa kerja rill, ketokohan prestisius dan kredibilitas.",
    "4": "Mengekspresikan gema duka batin secara megah artistik luar biasa.",
    "5": "Kemutlakan pemahaman teori rahasia semesta dari kedaulatan kamar sunyi.",
    "6": "Mendapat asuransi aliansi setia, kejelasan protokol yang teruji aman.",
    "7": "Menguji ratusan petualangan gairah rasa dengan kegembiraan lincah.",
    "8": "Mencengkeram kendali takdir sendiri secara perkasa merobek penindas.",
    "9": "Memelihara stabilitas damai rukun tanpa riak bising ketegangan ego."
  };

  // Attitudinal Psyche Permutation Maximization Solver
  // Permutations mapping 1L, etc.
  const aspects = ["L", "E", "F", "V"];
  let bestPerm = "";
  let maxPermScore = -1000000;

  // Generate all 24 permutations
  const getPermutations = (arr: string[]): string[][] => {
    if (arr.length === 0) return [[]];
    const result: string[][] = [];
    for (let i = 0; i < arr.length; i++) {
      const current = arr[i];
      const rest = arr.filter((_, idx) => idx !== i);
      const restPerms = getPermutations(rest);
      restPerms.forEach(perm => {
        result.push([current, ...perm]);
      });
    }
    return result;
  };

  const allPerms = getPermutations(aspects);
  allPerms.forEach(p => {
    // Score permutations: e.g. ["L", "V", "E", "F"]
    // Pos 1: p[0], Pos 2: p[1] etc.
    const score1 = acc.attitudinalPsyche[`1${p[0]}`] ?? 0;
    const score2 = acc.attitudinalPsyche[`2${p[1]}`] ?? 0;
    const score3 = acc.attitudinalPsyche[`3${p[2]}`] ?? 0;
    const score4 = acc.attitudinalPsyche[`4${p[3]}`] ?? 0;
    const total = score1 + score2 + score3 + score4;
    const pStr = p.join("");
    if (total > maxPermScore) {
      maxPermScore = total;
      bestPerm = pStr;
    }
  });

  if (!bestPerm) bestPerm = "LVEF";

  const apPositionKeys = bestPerm.split("");
  const apPositions: Record<string, string> = {
    [apPositionKeys[0]]: "1st (Yakin, Otonom & Teguh)",
    [apPositionKeys[1]]: "2nd (Fleksibel, Dialogis & Kooperatif)",
    [apPositionKeys[2]]: "3rd (Sensitif, Insecure & Butuh Validasi)",
    [apPositionKeys[3]]: "4th (Apatis, Pasif & Delegatif)"
  };

  const apDetailedDescriptions: Record<string, string> = {
    "1st": "Aspek dominan penuh percaya diri, digerakkan secara independen seketika tanpa mencemaskan konfirmasi luar.",
    "2nd": "Sisi demokratis dinamis yang sangat sehat untuk memproduksi diskusi, membantu penyembuhan batiniah sesama secara harmonis.",
    "3rd": "Wilayah kerentanan trauma batiniah; sangat mengutamakan keunggulan di sini namun didera kecemasan dikritik tajam.",
    "4th": "Wilayah penyerahan santai; minim ketertarikan meluapkan nalar atau tenaga di sini sehingga sangat pasif mengikuti."
  };

  const apTypeDescription = `Tipe Attitudinal Psyche dirimu adalah ${bestPerm}. Posisi kehendakmu: 1. ${apPositionKeys[0]} (${apPositions[apPositionKeys[0]]}), 2. ${apPositionKeys[1]} (${apPositions[apPositionKeys[1]]}), 3. ${apPositionKeys[2]} (${apPositions[apPositionKeys[2]]}), 4. ${apPositionKeys[3]} (${apPositions[apPositionKeys[3]]}).`;

  // Socionics Equivalent based on Top MBTI
  const socEstimate = SOCIONICS_MAP[primaryMBTI] || {
    type: "ILI", quadra: "Gamma Quadra", description: "Navigator logistik pragmatis sunyi."
  };

  // Temperaments Keirsey + Classical
  let keirseyValue = "NT Rational";
  let keirseyDesc = "Merakit nalar strategis konseptual.";
  if (primaryMBTI.startsWith("NF") || (primaryMBTI.includes("N") && primaryMBTI.includes("F"))) {
    keirseyValue = "NF Idealist";
    keirseyDesc = "Pencari kemurnian spiritual, asuhan rasa, dan optimisme merdeka kemanusiaan.";
  } else if (primaryMBTI.includes("S") && primaryMBTI.includes("J")) {
    keirseyValue = "SJ Guardian";
    keirseyDesc = "Pengawal tatanan kronologis sejarah, kestabilan aturan tertib nasional, pelindung institusi.";
  } else if (primaryMBTI.includes("S") && primaryMBTI.includes("P")) {
    keirseyValue = "SP Artisan";
    keirseyDesc = "Seniman kinetik andal, memoles material rill langsung secara tangkas, responsif memicu adaptasi spontan.";
  }

  // Get Classical based on Big Five Neuroticism, Extraversion and Agreeableness
  let classicalValue = "Melancholic-Phlegmatic";
  const extraversionPercent = bigFiveNormalized.E ?? 50;
  const neuroticismPercent = bigFiveNormalized.N ?? 50;
  const agreeablenessPercent = bigFiveNormalized.A ?? 50;
  const conscientiousnessPercent = bigFiveNormalized.C ?? 50;

  if (extraversionPercent >= 55) {
    if (agreeablenessPercent >= 50) {
      classicalValue = "Sanguine (Penuh Kehangatan, Gembira & Terbuka)";
    } else {
      classicalValue = "Choleric (Penuh Vokal Motivasi, Agresif & Kompetitif)";
    }
  } else {
    if (neuroticismPercent >= 52) {
      classicalValue = "Melancholic (Analitis, Perfeksionis, Sensitif & Cemas)";
    } else {
      classicalValue = "Phlegmatic (Damai Rukun, Tenang, Lambat & Pemaaf)";
    }
  }

  // Values Ranking
  const valuesKeys = ["security", "innovation", "achievement", "relations", "justice"];
  const finalValuesScores = valuesKeys.map(k => ({
    key: k,
    score: acc.values[k] ?? 0
  }));
  finalValuesScores.sort((a, b) => b.score - a.score);
  const valuesRanking = finalValuesScores.map(v => {
    const valueTranslations: Record<string, string> = {
      security: "Kestabilan & Keadilan Terprediksi (Security)",
      innovation: "Inovasi & Penjelajahan Alternatif Bebas (Innovation)",
      achievement: "Kejayaan Prestasi & Penaklukan Karir (Achievement)",
      relations: "Kehangatan Hubungan & Kesejahteraan Kolektif (Relations)",
      justice: "Imparsialitas Hukum & Kesucian Integritas (Justice)"
    };
    return valueTranslations[v.key] || v.key;
  });

  // Calculate overall test confidence based on non-skipped answers & consistency check
  const totalAnswered = 180 - skippedCount;
  const baselineConfidence = Math.min(100, Math.round((totalAnswered / 180) * 100));
  // Reduce slightly for extreme both and neither counts to measure focus
  const confusionPenalty = Math.round((bothCount + neitherCount + dependsCount) * 0.15);
  const finalConfidenceScore = Math.max(15, baselineConfidence - confusionPenalty);

  let confidenceLevel: "Lemah" | "Sedang" | "Cukup Kuat" | "Kuat" | "Sangat Kuat" = "Cukup Kuat";
  let confidenceRemarks = "Jawaban cukup konsisten untuk memetakan arsitektur batiniah awal.";

  if (finalConfidenceScore >= 85) {
    confidenceLevel = "Sangat Kuat";
    confidenceRemarks = "Sinyal batin terekam jernih sempurna! Konsistensi pola sangat tinggi tanpa kontradiksi bising.";
  } else if (finalConfidenceScore >= 70) {
    confidenceLevel = "Kuat";
    confidenceRemarks = "Sinyal pola sangat teguh, menggambarkan integrasi kepribadian Anda secara profesional.";
  } else if (finalConfidenceScore >= 50) {
    confidenceLevel = "Cukup Kuat";
    confidenceRemarks = "Profil Anda berhasil terpetakan, walau terdapat beberapa titik persimpangan dikotomi bimbang.";
  } else if (finalConfidenceScore >= 30) {
    confidenceLevel = "Sedang";
    confidenceRemarks = "Ditemukan banyak ambivalensi (memilih kedua kutub), menunjukkan Anda sedang dalam fase pencarian jati diri yang cair.";
  } else {
    confidenceLevel = "Lemah";
    confidenceRemarks = "Banyak pertanyaan dilewati atau diisolasikan. Diperlukan pengerjaan ulang yang lebih terfokus.";
  }

  // Build the ultimate Main Summary Text
  const mbtiDetail = mbtiDescriptions[primaryMBTI];
  const eDetailText = enneagramDescriptions[primaryEnneagram] || "";
  const mainSummary = `Dirimu diidentifikasikan sebagai **${mbtiDetail.title} (${primaryMBTI})** yang mengutamakan fokus pada *${mbtiDetail.focus}*. ${mbtiDetail.lightDescription} Secara emosional, batinmu beraliansi dengan **Enneagram ${eDetailText.substring(0, 45)}** yang melahirkan dorongan hasrat utama berupa *${coreDesireDesc[primaryEnneagram]}* dengan ketakutan batin terhadap *${coreFearDesc[primaryEnneagram]}*. Sebagai pribadi dengan temperamen **${keirseyValue} - ${classicalValue}**, Anda mendesain koordinasi takdir Anda menggunakan model **Attitudinal Psyche ${bestPerm}**, meletakkan otonomi terbesar pada aspek kekuatan **${apPositionKeys[0]}** sedangkan proteksi dan sensitivitas trauma Anda dipagari di wilayah **${apPositionKeys[2]}**. Jalinan kognisi dan emosi Anda menggambarkan dinamika pertahanan biologi tubuh dan mental yang beraliansi dengan gaya penyesuaian **${instinctStackString}**, memprioritaskan urutan energi hidup Anda pada pertahanan **${instincts[0] === 'sp' ? 'Biologis/Keuangan (sp)' : instincts[0] === 'sx' ? 'Intensitas Hubungan Pasangan (sx)' : 'Status Sosial/Komunitas (so)'}** dan menempatkan wilayah **${instincts[2] === 'sp' ? 'Spasial Biologis (sp)' : instincts[2] === 'sx' ? 'Keintiman Gairah (sx)' : 'Kelompok Komunitas (so)'}** di daerah buta (blindspot).`;

  return {
    mainSummary,
    topMBTI: topThreeMBTI,
    cognitiveFunctions: cogNormalized as Record<CognitiveFunction, number>,
    mbtiStack: mbtiStackResults,
    mbtiDichotomy: {
      E_I: Math.round(E_I_percentage),
      S_N: Math.round(S_N_percentage),
      T_F: Math.round(T_F_percentage),
      J_P: Math.round(J_P_percentage)
    },
    enneagram: {
      primaryType: primaryEnneagram,
      scores: enneagramScoresRecord,
      explanation: enneagramDescriptions[primaryEnneagram] || "Integrasi motif Enneagram.",
      wing: enneagramWing,
      wingScore: wingScoreVal,
      instinctStack: instinctStackString,
      tritype: enneagramTritype,
      coreFear: coreFearDesc[primaryEnneagram],
      coreDesire: coreDesireDesc[primaryEnneagram]
    },
    bigFive: bigFiveNormalized,
    hexaco: hexacoNormalized,
    socionicsEstimate: {
      type: socEstimate.type,
      quadra: socEstimate.quadra,
      description: socEstimate.description
    },
    temperament: {
      keirsey: keirseyValue,
      classical: classicalValue,
      description: keirseyDesc
    },
    attitudinalPsyche: {
      type: bestPerm,
      positions: apPositions,
      description: apTypeDescription
    },
    disc: discNormalized,
    riasec: riasecNormalized,
    moralStyle: moralNormalized,
    decisionMakingStyle: decisionNormalized,
    conflictStyle: conflictNormalized,
    communicationStyle: communicationNormalized,
    relationshipAttachment: relationshipNormalized,
    stressResponse: stressNormalized,
    defensePattern: defenseNormalized,
    valuesRanking,
    workStyle: workNormalized,
    learningStyle: learningNormalized,
    confidence: {
      score: finalConfidenceScore,
      level: confidenceLevel,
      remarks: confidenceRemarks
    },
    skippedCount,
    bothCount,
    neitherCount,
    dependsCount
  };
}
