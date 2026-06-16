import { useState, useEffect } from "react";
import { QuestionPair, AnswerKind, FullTestResults } from "./types";
import { questionPairs } from "./data/questionPairs";
import { calculateResults } from "./scoring/scoringEngine";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { AssessmentScreen } from "./components/AssessmentScreen";
import { ResultsDashboard } from "./components/ResultsDashboard";

const STORAGE_ANSWERS_KEY = "deep_personality_test_answers_v1";
const STORAGE_CURRENT_INDEX_KEY = "deep_personality_test_index_v1";
const STORAGE_RESULTS_KEY = "deep_personality_test_results_v1";
const STORAGE_STEP_KEY = "deep_personality_test_step_v1";

type Step = "welcome" | "assessment" | "results";

export default function App() {
  const [step, setStep] = useState<Step>("welcome");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, AnswerKind>>({});
  const [results, setResults] = useState<FullTestResults | null>(null);

  // Load state from local storage on initial render
  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem(STORAGE_ANSWERS_KEY);
      const savedIndex = localStorage.getItem(STORAGE_CURRENT_INDEX_KEY);
      const savedResults = localStorage.getItem(STORAGE_RESULTS_KEY);
      const savedStep = localStorage.getItem(STORAGE_STEP_KEY);

      if (savedAnswers) {
        setAnswers(JSON.parse(savedAnswers));
      }
      if (savedIndex) {
        setCurrentIndex(parseInt(savedIndex, 10) || 0);
      }
      if (savedResults) {
        setResults(JSON.parse(savedResults));
      }
      if (savedStep) {
        setStep(savedStep as Step);
      }
    } catch (e) {
      console.error("Gagal mendeteksi arsip kemajuan lokal:", e);
    }
  }, []);

  // Save changes helper
  const updateProgress = (newStep: Step, newIndex: number, newAnswers: Record<string, AnswerKind>, newResults: FullTestResults | null) => {
    setStep(newStep);
    setCurrentIndex(newIndex);
    setAnswers(newAnswers);
    setResults(newResults);

    try {
      localStorage.setItem(STORAGE_STEP_KEY, newStep);
      localStorage.setItem(STORAGE_CURRENT_INDEX_KEY, newIndex.toString());
      localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(newAnswers));
      if (newResults) {
        localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(newResults));
      } else {
        localStorage.removeItem(STORAGE_RESULTS_KEY);
      }
    } catch (e) {
      console.error("Gagal mencatat kemajuan lokal:", e);
    }
  };

  const handleStartNew = () => {
    updateProgress("assessment", 0, {}, null);
  };

  const handleResume = () => {
    setStep("assessment");
  };

  const handleAnswer = (ans: AnswerKind) => {
    const qp = questionPairs[currentIndex];
    const updatedAnswers = { ...answers, [qp.id]: ans };

    if (currentIndex < questionPairs.length - 1) {
      const nextIndex = currentIndex + 1;
      updateProgress("assessment", nextIndex, updatedAnswers, null);
    } else {
      // Completed! Compute final values
      const computed = calculateResults(updatedAnswers);
      updateProgress("results", questionPairs.length, updatedAnswers, computed);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      updateProgress("assessment", prevIndex, answers, null);
    }
  };

  const handleRestart = () => {
    // Confirmation choice (or direct fresh reboot to ensure absolute smooth experience)
    const confirmReboot = window.confirm("Apakah Anda yakin ingin menghapus seluruh hasil analisis dan memulai tes baru?");
    if (confirmReboot) {
      updateProgress("welcome", 0, {}, null);
      try {
        localStorage.clear();
      } catch (e) {
        console.error("Failed clearing storage client", e);
      }
    }
  };

  const totalQuestionsAvailable = questionPairs.length;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="bg-[#050608] min-h-screen text-slate-150">
      {step === "welcome" && (
        <WelcomeScreen
          onStart={handleStartNew}
          savedProgress={answeredCount}
          onResume={handleResume}
          totalQuestions={totalQuestionsAvailable}
        />
      )}

      {step === "assessment" && (
        <AssessmentScreen
          question={questionPairs[currentIndex]}
          onAnswer={handleAnswer}
          onBack={handleBack}
          currentIndex={currentIndex}
          totalQuestions={totalQuestionsAvailable}
        />
      )}

      {step === "results" && results && (
        <ResultsDashboard
          results={results}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
