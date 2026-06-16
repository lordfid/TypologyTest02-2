import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { QuestionPair, AnswerKind } from "../types";
import { ChevronLeft, HelpCircle, ArrowRight, CornerDownRight, Landmark } from "lucide-react";

const sanitizeOptionText = (text: string): string => {
  if (!text) return "";
  // Gently strip typical trailing parentheticals, e.g., (Type 9), (3L), (O-), (Type 1 atau 8), (Te), (Fe)
  const cleaned = text.replace(/\s*\(\s*[A-Z0-9+\-\s\/|]+\s*\)\.?$/gi, "").trim();
  if (text.endsWith(".") && !cleaned.endsWith(".")) {
    return cleaned + ".";
  }
  return cleaned;
};

interface AssessmentScreenProps {
  question: QuestionPair;
  onAnswer: (ans: AnswerKind) => void;
  onBack: () => void;
  currentIndex: number;
  totalQuestions: number;
}

export const AssessmentScreen: React.FC<AssessmentScreenProps> = ({
  question,
  onAnswer,
  onBack,
  currentIndex,
  totalQuestions
}) => {
  // Simple state to support micro-interactions or selected state highlights of current turn
  const [hoveredCard, setHoveredCard] = useState<"left" | "right" | null>(null);

  // Keyboard controls for fast accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        onAnswer("left");
      } else if (e.key === "ArrowRight") {
        onAnswer("right");
      } else if (e.key === "ArrowUp") {
        onAnswer("both");
      } else if (e.key === "ArrowDown") {
        onAnswer("depends");
      } else if (e.key === "s" || e.key === "S") {
        onAnswer("skip");
      } else if (e.key === "Backspace" || e.key === "Escape") {
        if (currentIndex > 0) onBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onAnswer, onBack, currentIndex]);

  // Translate labels
  const getKindLabel = (kind: string) => {
    const maps: Record<string, string> = {
      cognitiveContrast: "Struktur Kognisi",
      roleContrast: "Kontras Peran Stack",
      shadowContrast: "Integrasi Energi Shadow",
      traitContrast: "Komparasi Sifat & Kepribadian",
      tieBreak: "Mediasi Titik Temu",
      sameBehaviorDifferentMotive: "Persilangan Motif Perilaku",
      sameMotiveDifferentBehavior: "Persilangan Perilaku Motif"
    };
    return maps[kind] || "Dimensi Karakter";
  };

  const getPressureLabel = (level: string) => {
    const maps: Record<string, string> = {
      low: "Rendah / Normal",
      medium: "Sedang",
      high: "Tinggi / Mendesak",
      crisis: "Mutlak / Krisis"
    };
    return maps[level] || level;
  };

  const getExposureLabel = (exp: string) => {
    const maps: Record<string, string> = {
      private: "Privat Mutlak",
      semiPrivate: "Semi-Privat (Keluarga/Teman)",
      public: "Terbuka / Publik"
    };
    return maps[exp] || exp;
  };

  const progressPercent = Math.round((currentIndex / totalQuestions) * 100);

  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100 flex flex-col justify-between font-sans relative select-none">
      {/* Decorative localized subtle backgrounds */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-amber-500/3 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-indigo-500/3 rounded-full blur-[110px] pointer-events-none" />

      {/* Top Header Navigation */}
      <header className="border-b border-slate-900 bg-[#090a0f]/80 backdrop-blur-md px-6 py-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-4">
          {currentIndex > 0 ? (
            <button
              onClick={onBack}
              className="p-2 -ml-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
            >
              <ChevronLeft className="w-4 h-4" />
              Kembali
            </button>
          ) : (
            <span className="text-slate-600 text-xs font-mono">Titik Awal</span>
          )}
        </div>

        {/* Category Label */}
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
          <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest">
            Dimensi Kontras Karakter
          </span>
        </div>

        {/* Counter */}
        <div className="text-right">
          <span className="text-xs font-mono text-slate-400">
            Butir <span className="text-white font-semibold font-sans">{currentIndex + 1}</span> dari {totalQuestions}
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6 py-8 flex flex-col justify-center items-center relative z-10 gap-6">
        {/* Progress Bar */}
        <div className="w-full max-w-3xl bg-slate-950/80 h-1.5 rounded-full overflow-hidden border border-slate-900">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 shadow-sm"
          />
        </div>

        {/* Card of Prompt */}
        <div className="w-full max-w-3xl bg-[#0b0c13] border border-slate-900 rounded-2xl p-6 md:p-8 text-center shadow-2xl relative overflow-hidden">
          <p className="text-slate-250 text-base md:text-xl font-light tracking-wide leading-relaxed font-sans max-w-2xl mx-auto">
            &ldquo;{question.prompt}&rdquo;
          </p>

          <span className="block mt-4 text-[10px] text-slate-550 font-mono italic">
            Tentukan nilai batiniah mana yang spontan lebih selaras dengan nurani dasar Anda dalam situasi ini.
          </span>
        </div>

        {/* Two Options - Side by Side Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-3xl">
          {/* LEFT OPTION CARD */}
          <motion.div
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.99 }}
            onMouseEnter={() => setHoveredCard("left")}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onAnswer("left")}
            className={`cursor-pointer rounded-2xl p-6 md:p-8 border transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-xl ${
              hoveredCard === "left"
                ? "bg-[#10121d] border-amber-500/40 shadow-amber-500/5 text-white"
                : "bg-[#0b0c13]/80 border-slate-900 text-slate-300 hover:border-slate-800"
            }`}
          >
            {/* Top Indicator */}
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                hoveredCard === "left" ? "bg-amber-500/10 text-amber-300" : "bg-slate-950 text-slate-500"
              }`}>
                Respons Kutub A
              </span>
              <CornerDownRight className={`w-4 h-4 transition-transform duration-300 ${
                hoveredCard === "left" ? "translate-x-1 text-amber-400" : "text-slate-600"
              }`} />
            </div>

            {/* Core Text */}
            <p className="text-sm md:text-base leading-relaxed tracking-wide font-normal">
              {sanitizeOptionText(question.left.text)}
            </p>
          </motion.div>

          {/* RIGHT OPTION CARD */}
          <motion.div
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.99 }}
            onMouseEnter={() => setHoveredCard("right")}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onAnswer("right")}
            className={`cursor-pointer rounded-2xl p-6 md:p-8 border transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-xl ${
              hoveredCard === "right"
                ? "bg-[#10121d] border-indigo-500/40 shadow-indigo-500/5 text-white"
                : "bg-[#0b0c13]/80 border-slate-900 text-slate-300 hover:border-slate-800"
            }`}
          >
            {/* Top Indicator */}
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                hoveredCard === "right" ? "bg-indigo-500/10 text-indigo-300" : "bg-slate-950 text-slate-500"
              }`}>
                Respons Kutub B
              </span>
              <CornerDownRight className={`w-4 h-4 transition-transform duration-300 ${
                hoveredCard === "right" ? "translate-x-1 text-indigo-400" : "text-slate-600"
              }`} />
            </div>

            {/* Core Text */}
            <p className="text-sm md:text-base leading-relaxed tracking-wide font-normal">
              {sanitizeOptionText(question.right.text)}
            </p>
          </motion.div>
        </div>

        {/* Auxiliary Choices row */}
        <div className="flex flex-wrap gap-2.5 justify-center items-center w-full max-w-3xl mt-4 border-t border-slate-950 pt-6">
          <button
            onClick={() => onAnswer("both")}
            className="px-4 py-2 bg-[#10111a]/80 hover:bg-[#151726] border border-slate-900 hover:border-slate-850 rounded-lg text-xs font-medium text-slate-300 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span className="text-amber-500 font-bold">&#8746;</span> Keduanya Mewakili
          </button>

          <button
            onClick={() => onAnswer("depends")}
            className="px-4 py-2 bg-[#10111a]/80 hover:bg-[#151726] border border-slate-900 hover:border-slate-850 rounded-lg text-xs font-medium text-slate-300 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-400" /> Tergantung Konteks rill
          </button>

          <button
            onClick={() => onAnswer("neither")}
            className="px-4 py-2 bg-[#10111a]/80 hover:bg-[#151726] border border-slate-900 hover:border-slate-850 rounded-lg text-xs font-medium text-slate-300 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <span className="text-rose-400 font-bold">&empty;</span> Keduanya Tidak Cocok
          </button>

          <button
            onClick={() => onAnswer("skip")}
            className="px-4 py-2 hover:bg-slate-950 rounded-lg text-xs font-mono text-slate-400 hover:text-white active:scale-95 transition-all cursor-pointer flex items-center gap-1"
          >
            Ambang / Lewati <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </main>

      {/* Simple literal keyboard guide in the footer */}
      <footer className="px-6 py-4 border-t border-slate-950/80 bg-[#040508]/85 text-center text-[10px] font-mono text-slate-600 flex flex-col md:flex-row justify-between items-center gap-2">
        <span>Arsitektur Batiniah v1.20 @ Google AI Studio Preview</span>
        <span className="hidden md:inline">
          Akselerasi navigasi: <kbd className="bg-slate-950 px-1 border border-slate-900 rounded">Kiri</kbd> / <kbd className="bg-slate-950 px-1 border border-slate-900 rounded">Kanan</kbd> (Kutub), <kbd className="bg-slate-950 px-1 border border-slate-900 rounded">Atas</kbd> (Keduanya), <kbd className="bg-slate-950 px-1 border border-slate-900 rounded">S</kbd> (Skip)
        </span>
      </footer>
    </div>
  );
};
