import { QuestionPair } from "../types";
import { questionPairsCognitive } from "./questionPairsCognitive";
import { questionPairsShadow } from "./questionPairsShadow";
import { questionPairsEnneagram } from "./questionPairsEnneagram";
import { questionPairsInstinct } from "./questionPairsInstinct";
import { questionPairsTraits } from "./questionPairsTraits";
import { questionPairsAttitudinal } from "./questionPairsAttitudinal";
import { questionPairsRelationship } from "./questionPairsRelationship";
import { questionPairsWorkValues } from "./questionPairsWorkValues";
import { questionPairsTieBreak } from "./questionPairsTieBreak";

// Combine everything to form the required 180 questions exactly!
export const questionPairs: QuestionPair[] = [
  ...questionPairsCognitive,      // 64 questions
  ...questionPairsShadow,         // 24 questions
  ...questionPairsEnneagram,      // 24 questions
  ...questionPairsInstinct,       // 12 questions
  ...questionPairsTraits,         // 12 questions
  ...questionPairsAttitudinal,    // 12 questions
  ...questionPairsRelationship,   // 8 questions
  ...questionPairsWorkValues,     // 8 questions
  ...questionPairsTieBreak        // 16 questions
];

// Group by category helper for audit and filtering
export const questionCategories = {
  cognitive: questionPairsCognitive,
  shadow: questionPairsShadow,
  enneagram: questionPairsEnneagram,
  instinct: questionPairsInstinct,
  traits: questionPairsTraits,
  attitudinal: questionPairsAttitudinal,
  relationship: questionPairsRelationship,
  workValues: questionPairsWorkValues,
  tieBreak: questionPairsTieBreak
};

export default questionPairs;
