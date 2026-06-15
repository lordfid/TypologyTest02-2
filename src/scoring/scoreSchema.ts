import { CognitiveFunction, StackRole, ScoreWeight } from "../types";

export const COGNITIVE_FUNCTIONS: CognitiveFunction[] = ["Ni", "Ne", "Si", "Se", "Fi", "Fe", "Ti", "Te"];

export const STACK_ROLES: StackRole[] = [
  "dominant",
  "auxiliary",
  "tertiary",
  "inferior",
  "opposing",
  "critical",
  "trickster",
  "transformative"
];

export const INITIAL_SCORE_WEIGHT: ScoreWeight = {
  cognitive: { Ni: 0, Ne: 0, Si: 0, Se: 0, Fi: 0, Fe: 0, Ti: 0, Te: 0 },
  stackRole: { dominant: 0, auxiliary: 0, tertiary: 0, inferior: 0, opposing: 0, critical: 0, trickster: 0, transformative: 0 },
  mbtiAxis: { I: 0, E: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 },
  enneagram: { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, "8": 0, "9": 0 },
  instinct: { sp: 0, sx: 0, so: 0 },
  bigFive: { O: 0, C: 0, E: 0, A: 0, N: 0 },
  hexaco: { honestyHumility: 0, emotionality: 0, extraversion: 0, agreeableness: 0, conscientiousness: 0, openness: 0 },
  attitudinalPsyche: { "1L": 0, "2L": 0, "3L": 0, "4L": 0, "1E": 0, "2E": 0, "3E": 0, "4E": 0, "1F": 0, "2F": 0, "3F": 0, "4F": 0, "1V": 0, "2V": 0, "3V": 0, "4V": 0 },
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
  coreDesire: { needIntegrity: 0, needNeeded: 0, needAchievement: 0, needIdentity: 0, needUnderstanding: 0, needCertainty: 0, needFreedom: 0, needStrength: 0, needPeace: 0 },
  evidence: {}
};
