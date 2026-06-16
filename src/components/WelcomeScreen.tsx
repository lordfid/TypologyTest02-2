import React from "react";
import { motion } from "motion/react";
import { Compass, BookOpen, Layers, Flame, Clock } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
  savedProgress: number;
  onResume: () => void;
  totalQuestions: number;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStart,
  savedProgress,
  onResume,
  totalQuestions
}) => {
  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-100 flex flex-col justify-center items-center px-4 py-16 font-sans relative overflow-hidden selection:bg-amber-500/20 selection:text-amber-200">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl w-full text-center relative z-10 flex flex-col items-center">
        {/* Aesthetic header icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 p-4 bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/20 rounded-full w-16 h-16 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/5"
        >
          <Compass className="w-8 h-8 animate-pulse" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4 leading-tight font-sans"
        >
          Tes Arsitektur Batiniah Mendalam
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-amber-400/90 font-mono text-sm tracking-widest uppercase mb-6"
        >
          Multi-Layer Psychometric Diagnostic
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mb-12 font-light"
        >
          Sebuah penjelajahan mendalam ke struktur jiwa Anda. Menyelidiki{" "}
          <span className="text-slate-200 font-medium">Fungsi Kognitif (MBTI)</span>,{" "}
          <span className="text-slate-200 font-medium">Motivasi Bawah Sadar (Enneagram)</span>,{" "}
          <span className="text-slate-200 font-medium">Temperamen</span>,{" "}
          <span className="text-slate-200 font-medium">HEXACO</span>,{" "}
          <span className="text-slate-200 font-medium">Attitudinal Psyche</span>,{" "}
          dan <span className="text-slate-200 font-medium">20+ dimensi psikologis</span> lainnya secara simultan lewat akumulasi sinyal perilaku tak terlihat.
        </motion.p>

        {/* Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl text-left mb-12 font-sans"
        >
          <div className="bg-[#12131a] border border-slate-800/60 rounded-xl p-4 flex flex-col">
            <Layers className="w-5 h-5 text-amber-400 mb-2" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Metrik</span>
            <span className="text-sm font-semibold text-slate-200">32 Dimensi</span>
          </div>

          <div className="bg-[#12131a] border border-slate-800/60 rounded-xl p-4 flex flex-col">
            <BookOpen className="w-5 h-5 text-amber-400 mb-2" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Kuesioner</span>
            <span className="text-sm font-semibold text-slate-200">{totalQuestions} Butir</span>
          </div>

          <div className="bg-[#12131a] border border-slate-800/60 rounded-xl p-4 flex flex-col">
            <Clock className="w-5 h-5 text-amber-400 mb-2" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Durasi</span>
            <span className="text-sm font-semibold text-slate-200">15-25 Menit</span>
          </div>

          <div className="bg-[#12131a] border border-slate-800/60 rounded-xl p-4 flex flex-col">
            <Flame className="w-5 h-5 text-amber-400 mb-2" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Sensasi</span>
            <span className="text-sm font-semibold text-slate-200">Swipe & Slide</span>
          </div>
        </motion.div>

        {/* Actions Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
        >
          {savedProgress > 0 && (
            <button
              onClick={onResume}
              className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-medium text-sm rounded-lg transition-all duration-300 transform active:scale-95 shadow-lg shadow-amber-500/15 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
            >
              Lanjutkan Tes ({Math.round((savedProgress / totalQuestions) * 100)}%)
            </button>
          )}

          <button
            onClick={onStart}
            className={`px-8 py-3.5 text-sm font-medium rounded-lg transition-all duration-300 border border-slate-700/80 hover:border-amber-400/40 transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto ${
              savedProgress > 0
                ? "bg-transparent text-slate-300 hover:text-white"
                : "bg-[#161722] hover:bg-[#1a1c2a] text-amber-300 border border-amber-500/25 shadow-md shadow-amber-500/5 hover:text-amber-200"
            }`}
          >
            {savedProgress > 0 ? "Mulai Ulang Tes Baru" : "Masuki Ruang Pemeriksaan"}
          </button>
        </motion.div>

        {/* Footer Warning */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 text-xs text-slate-500 font-mono leading-relaxed"
        >
          Analisis didasarkan pada kejujuran ekstrim Anda dalam situasi krisis hipotesis.
        </motion.p>
      </div>
    </div>
  );
};
