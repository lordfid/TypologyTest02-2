export type CognitiveFunction = "Ni" | "Ne" | "Si" | "Se" | "Fi" | "Fe" | "Ti" | "Te";

export type StackRole =
  | "dominant"
  | "auxiliary"
  | "tertiary"
  | "inferior"
  | "opposing"
  | "critical"
  | "trickster"
  | "transformative";

export type AnswerKind =
  | "left"
  | "right"
  | "both"
  | "neither"
  | "depends"
  | "skip";

export type PairKind =
  | "cognitiveContrast"
  | "roleContrast"
  | "sameBehaviorDifferentMotive"
  | "sameMotiveDifferentBehavior"
  | "shadowContrast"
  | "traitContrast"
  | "tieBreak";

export type OppositionStrength =
  | "soft"
  | "medium"
  | "strong"
  | "extreme";

export type ScoreWeight = {
  cognitive?: Partial<Record<CognitiveFunction, number>>;
  stackRole?: Partial<Record<StackRole, number>>;
  mbtiAxis?: Partial<Record<string, number>>; // e.g. "I" vs "E", "S" vs "N"
  enneagram?: Partial<Record<string, number>>; // e.g. "1" to "9"
  instinct?: Partial<Record<string, number>>; // sp, sx, so
  bigFive?: Partial<Record<string, number>>; // O, C, E, A, N
  hexaco?: Partial<Record<string, number>>; // H, E, X, A, C, O (or honestyHumility, emotionality, etc.)
  attitudinalPsyche?: Partial<Record<string, number>>; // 1L, 2L, 3L, 4L, 1E, etc.
  disc?: Partial<Record<string, number>>; // D, I, S, C
  riasec?: Partial<Record<string, number>>; // R, I, A, S, E, C
  moral?: Partial<Record<string, number>>; // ruleBased, careBased, etc.
  decision?: Partial<Record<string, number>>;
  conflict?: Partial<Record<string, number>>;
  communication?: Partial<Record<string, number>>;
  relationship?: Partial<Record<string, number>>;
  stress?: Partial<Record<string, number>>;
  defense?: Partial<Record<string, number>>;
  values?: Partial<Record<string, number>>;
  work?: Partial<Record<string, number>>;
  learning?: Partial<Record<string, number>>;
  coreFear?: Partial<Record<string, number>>;
  coreDesire?: Partial<Record<string, number>>;
  evidence?: Partial<Record<string, number>>; // patternReading, socialHarmonyMonitoring, etc.
  reliability?: number;
  ambiguity?: number;
  contradiction?: number;
};

export type PairSide = {
  id: "left" | "right";
  text: string;
  subtleMeaning: string;
  weights: ScoreWeight;
};

export type QuestionPair = {
  id: string;
  kind: PairKind;
  context: {
    theme: string;
    place: string;
    relationship: string;
    pressureLevel: "low" | "medium" | "high" | "crisis";
    timeOrientation: "past" | "present" | "future" | "mixed";
    socialExposure: "private" | "semiPrivate" | "public";
    emotionalCharge: "low" | "medium" | "high";
  };
  prompt: string;
  left: PairSide;
  right: PairSide;
  opposition: {
    strength: OppositionStrength;
    axis?: string;
    note: string;
  };
  targetSignals: string[];
  reliability: number;
};

// Result Interface containing all 32 aspects evaluated
export interface FullTestResults {
  mainSummary: string;
  topMBTI: Array<{ type: string; score: number; confidence: number; explanation: string }>;
  cognitiveFunctions: Record<CognitiveFunction, number>;
  mbtiStack: {
    dominant: { fn: CognitiveFunction; score: number; description: string };
    auxiliary: { fn: CognitiveFunction; score: number; description: string };
    tertiary: { fn: CognitiveFunction; score: number; description: string };
    inferior: { fn: CognitiveFunction; score: number; description: string };
    opposing: { fn: CognitiveFunction; score: number; description: string };
    critical: { fn: CognitiveFunction; score: number; description: string };
    trickster: { fn: CognitiveFunction; score: number; description: string };
    transformative: { fn: CognitiveFunction; score: number; description: string };
  };
  mbtiDichotomy: {
    E_I: number; // Positive means Extraversion, Negative means Introversion
    S_N: number; // Positive means Sensing, Negative means Intuition
    T_F: number; // Positive means Thinking, Negative means Feeling
    J_P: number; // Positive means Judging, Negative means Perceiving
  };
  enneagram: {
    primaryType: string;
    scores: Record<number, number>;
    explanation: string;
    wing: string;
    wingScore: number;
    instinctStack: string; // e.g. "sp/sx"
    tritype: string; // e.g. "459"
    coreFear: string;
    coreDesire: string;
  };
  bigFive: Record<string, number>;
  hexaco: Record<string, number>;
  socionicsEstimate: {
    type: string;
    quadra: string;
    description: string;
  };
  temperament: {
    keirsey: string; // NT, NF, SJ, SP
    classical: string; // melancholic, phlegmatic, choleric, sanguine
    description: string;
  };
  attitudinalPsyche: {
    type: string; // e.g. "LEFV"
    positions: Record<string, string>; // L: "1st", E: "2nd", etc.
    description: string;
  };
  disc: Record<string, number>; // D, I, S, C
  riasec: Record<string, number>; // R, I, A, S, E, C
  moralStyle: Record<string, number>;
  decisionMakingStyle: Record<string, number>;
  conflictStyle: Record<string, number>;
  communicationStyle: Record<string, number>;
  relationshipAttachment: Record<string, number>;
  stressResponse: Record<string, number>;
  defensePattern: Record<string, number>;
  valuesRanking: string[];
  workStyle: Record<string, number>;
  learningStyle: Record<string, number>;
  confidence: {
    score: number;
    level: "Lemah" | "Sedang" | "Cukup Kuat" | "Kuat" | "Sangat Kuat";
    remarks: string;
  };
  skippedCount: number;
  bothCount: number;
  neitherCount: number;
  dependsCount: number;
}
