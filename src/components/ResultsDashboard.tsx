import React, { useState } from "react";
import { motion } from "motion/react";
import { FullTestResults, CognitiveFunction } from "../types";
import {
  Compass,
  Briefcase,
  Layers,
  Heart,
  FileText,
  RefreshCw,
  Award,
  Zap,
  Shield,
  HelpCircle,
  MessageSquare,
  Activity,
  UserCheck,
  Flame,
  Search,
  Scale
} from "lucide-react";

interface ResultsDashboardProps {
  results: FullTestResults;
  onRestart: () => void;
}

type TabType = "summary" | "cognition" | "enneagram" | "traits" | "dynamics" | "resilience";

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ results, onRestart }) => {
  const [activeTab, setActiveTab] = useState<TabType>("summary");

  // Helper to render a beautiful horizontal progress indicator card
  const renderHorizontalGauge = (
    label: string,
    value: number,
    colorClass: string,
    subLabel?: string,
    maxValue = 100
  ) => {
    const clampedVal = Math.max(0, Math.min(maxValue, value));
    const percent = Math.round((clampedVal / maxValue) * 100);

    return (
      <div className="bg-[#12131b]/90 border border-slate-900 rounded-xl p-4 flex flex-col justify-between font-sans ">
        <div className="flex justify-between items-start mb-2">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-100">{label}</span>
            {subLabel && <span className="text-[11px] font-mono text-slate-500">{subLabel}</span>}
          </div>
          <span className="text-sm font-mono font-medium text-amber-400">{percent}%</span>
        </div>
        <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900 relative">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${colorClass}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  };

  // Helper to render dual kutub/dichotomy ranges (e.g. E vs I, S vs N)
  const renderDualPolarSlider = (
    leftLabel: string,
    rightLabel: string,
    percentage: number, // positive leans to left, negative leans to right, or vice versa
    leftSubtitle: string,
    rightSubtitle: string
  ) => {
    // Convert -100 to +100 scale into a 0 to 100 percentage
    // Let's assume percentage is -100 to +100, where negative values represent left kutub (Introversion) and positive represents right (Extraversion)
    // Or vice versa. Let's make it intuitive:
    // If percentage is negative, it leans Left. If positive, it leans Right.
    // e.g. E_I percentage. Let's map -100 to +100 to a slider from 0 to 100 where 50 is center.
    const sliderPos = Math.round(((percentage + 100) / 200) * 100);

    return (
      <div className="bg-[#11121a] border border-slate-900 rounded-xl p-5 flex flex-col gap-3 font-sans">
        <div className="flex justify-between items-center text-xs font-mono">
          <div className="text-left">
            <span className="text-sm font-semibold text-slate-100 block">{leftLabel}</span>
            <span className="text-slate-500 text-[10px]">{leftSubtitle}</span>
          </div>
          <div className="text-right">
            <span className="text-sm font-semibold text-slate-100 block">{rightLabel}</span>
            <span className="text-slate-500 text-[10px]">{rightSubtitle}</span>
          </div>
        </div>

        {/* Polarity Slider Track */}
        <div className="h-6 w-full bg-slate-950 rounded-lg relative overflow-hidden border border-slate-900 flex justify-center items-center">
          {/* Subtle center line */}
          <div className="absolute w-[1.5px] h-full bg-slate-900 left-1/2 -translate-x-1/2" />

          {/* Glowing Indicator bar */}
          <div
            className={`absolute top-0 bottom-0 min-w-[6px] rounded bg-gradient-to-r ${
              sliderPos < 50
                ? "from-amber-500 to-amber-400 border-r border-amber-300 shadow-lg shadow-amber-500/20"
                : "from-indigo-500 to-indigo-600 border-l border-indigo-400 shadow-lg shadow-indigo-500/20"
            }`}
            style={{
              left: sliderPos < 50 ? `${sliderPos}%` : "50%",
              right: sliderPos < 50 ? "50%" : `${100 - sliderPos}%`
            }}
          />

          {/* Center text indicating the delta */}
          <span className="absolute z-15 text-[10px] font-mono text-slate-400 tracking-wider">
            {sliderPos === 50 ? "Seimbang 50/50" : `${Math.abs(percentage)}% ${sliderPos < 50 ? "Kiri" : "Kanan"}`}
          </span>
        </div>
      </div>
    );
  };

  const getRoleTitle = (role: string) => {
    const mapText: Record<string, string> = {
      dominant: "Dominan (Kritis Alami)",
      auxiliary: "Penopang (Katalis Strategis)",
      tertiary: "Relaksasi (Katup Penenang)",
      inferior: "Aspirasi (Sisi Rentan)",
      opposing: "Oposisi (Protektor Kritis)",
      critical: "Kritikus (Analisis Keras)",
      trickster: "Manipulatif (Buta Kompas)",
      transformative: "Demonik (Transformasi Ekstrim)"
    };
    return mapText[role] || role;
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100 font-sans flex flex-col justify-between selection:bg-amber-500/20 selection:text-amber-200">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-amber-500/2 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/2 rounded-full blur-[130px] pointer-events-none" />

      {/* Top Banner Header */}
      <header className="border-b border-slate-900 bg-[#090a0f]/95 backdrop-blur-md px-6 py-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 z-10 sticky top-0 shadow-lg shadow-slate-950/20">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-mono text-amber-400 tracking-widest uppercase font-semibold">
              Kanal Pemeriksaan Selesai
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
            Cetak Biru Arsitektur Batiniah Anda
          </h1>
        </div>

        {/* Global Action Header Items */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={onRestart}
            className="px-4 py-2.5 bg-[#12131a] hover:bg-[#1a1b26] border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium rounded-lg cursor-pointer flex items-center gap-2 transition-all duration-300 w-full justify-center md:w-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Start Fresh
          </button>
        </div>
      </header>

      {/* Responsive Workspace Grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 relative z-10">
        {/* SIDE BAR BUTTONS - Desktop (Left Rail) */}
        <nav className="w-full lg:w-64 flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 scrollbar-none shrink-0 border-b lg:border-b-0 lg:border-r border-slate-900/60 lg:pr-4">
          <button
            onClick={() => setActiveTab("summary")}
            className={`px-4 py-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap lg:w-full grow lg:grow-0 justify-center lg:justify-start ${
              activeTab === "summary"
                ? "bg-[#111320] border border-amber-500/35 text-amber-300 shadow-md shadow-amber-500/5 font-semibold"
                : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-[#0b0c13]"
            }`}
          >
            <Compass className="w-4 h-4" /> Batin Utama
          </button>

          <button
            onClick={() => setActiveTab("cognition")}
            className={`px-4 py-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap lg:w-full grow lg:grow-0 justify-center lg:justify-start ${
              activeTab === "cognition"
                ? "bg-[#111320] border border-amber-500/35 text-amber-300 shadow-md shadow-amber-500/5 font-semibold"
                : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-[#0b0c13]"
            }`}
          >
            <Layers className="w-4 h-4" /> Kognisi (MBTI)
          </button>

          <button
            onClick={() => setActiveTab("enneagram")}
            className={`px-4 py-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap lg:w-full grow lg:grow-0 justify-center lg:justify-start ${
              activeTab === "enneagram"
                ? "bg-[#111320] border border-amber-500/35 text-amber-300 shadow-md shadow-amber-500/5 font-semibold"
                : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-[#0b0c13]"
            }`}
          >
            <Zap className="w-4 h-4" /> Enneagram
          </button>

          <button
            onClick={() => setActiveTab("traits")}
            className={`px-4 py-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap lg:w-full grow lg:grow-0 justify-center lg:justify-start ${
              activeTab === "traits"
                ? "bg-[#111320] border border-amber-500/35 text-amber-300 shadow-md shadow-amber-500/5 font-semibold"
                : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-[#0b0c13]"
            }`}
          >
            <FileText className="w-4 h-4" /> Sifat & Karakter
          </button>

          <button
            onClick={() => setActiveTab("dynamics")}
            className={`px-4 py-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap lg:w-full grow lg:grow-0 justify-center lg:justify-start ${
              activeTab === "dynamics"
                ? "bg-[#111320] border border-amber-500/35 text-amber-300 shadow-md shadow-amber-500/5 font-semibold"
                : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-[#0b0c13]"
            }`}
          >
            <Heart className="w-4 h-4" /> Sosial & Kerja
          </button>

          <button
            onClick={() => setActiveTab("resilience")}
            className={`px-4 py-3 rounded-xl text-left text-xs font-mono uppercase tracking-wider flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap lg:w-full grow lg:grow-0 justify-center lg:justify-start ${
              activeTab === "resilience"
                ? "bg-[#111320] border border-amber-500/35 text-amber-300 shadow-md shadow-amber-500/5 font-semibold"
                : "bg-transparent text-slate-400 hover:text-slate-200 hover:bg-[#0b0c13]"
            }`}
          >
            <Shield className="w-4 h-4" /> Resiliensi
          </button>
        </nav>

        {/* DETAILS ACTIVE SCREEN */}
        <div className="flex-1 min-w-0">
          {/* TAB 1: SUMMARY BLUEPRINT */}
          {activeTab === "summary" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Primary Profile Headline Card */}
              <div className="bg-gradient-to-br from-[#0c0d16] via-[#0d0f19] to-[#121425] border border-amber-500/20 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="flex flex-wrap gap-2.5 items-center mb-4">
                  <span className="text-[10px] font-mono tracking-widest uppercase bg-amber-500/10 text-amber-400 px-3 py-1 rounded border border-amber-500/20 font-semibold">
                    Profil Utama Terkuat
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Confidence: <span className="font-sans text-white font-semibold">{results.confidence.score}%</span>
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2 leading-tight">
                  {results.topMBTI[0].explanation.split(" - ")[0]} ({results.topMBTI[0].type})
                </h2>

                <p className="text-amber-450 font-mono text-xs tracking-wider uppercase mb-6 italic">
                  {results.topMBTI[0].explanation.split(" - ")[1]}
                </p>

                <p className="text-slate-350 text-sm md:text-base leading-relaxed tracking-wide font-light max-w-4xl border-t border-slate-900/60 pt-6">
                  {results.mainSummary.replace(/\*\*/g, "")}
                </p>
              </div>

              {/* Confidence Appraisal Score */}
              <div className="bg-[#0b0c12] border border-slate-900 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-xl">
                {/* Dial Indicator */}
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#12131c" strokeWidth="8" fill="transparent" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#f59e0b"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={251.2}
                      strokeDashoffset={251.2 - (251.2 * results.confidence.score) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-lg font-bold font-mono text-white">{results.confidence.score}%</span>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-1">
                    Indeks Akurasi & Konsistensi: <span className="text-amber-400">{results.confidence.level}</span>
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light mb-2">
                    {results.confidence.remarks}
                  </p>
                  <div className="flex flex-wrap gap-4 text-[10px] font-mono text-slate-500">
                    <span>Terjawab: {180 - results.skippedCount}/180</span>
                    <span>Amivalen: {results.bothCount}</span>
                    <span>Bergantung Konteks: {results.dependsCount}</span>
                    <span>Sama-Sama Tidak: {results.neitherCount}</span>
                  </div>
                </div>
              </div>

              {/* Top 3 MBTI Matches Grid */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-mono font-bold tracking-widest text-slate-405 uppercase">
                  Spektrum Kecocokan Alternatif (Top 3):
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {results.topMBTI.map((m, idx) => (
                    <div
                      key={m.type}
                      className={`rounded-2xl p-5 border flex flex-col gap-2.5 transition-all shadow-md ${
                        idx === 0
                          ? "bg-[#0f111e]/80 border-amber-500/20 shadow-amber-500/1"
                          : "bg-[#0b0c13]/50 border-slate-900"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-white font-sans">{m.type}</span>
                        <span className="text-xs font-mono font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                          Fit: {m.confidence}%
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-amber-500/90 leading-tight">
                        {m.explanation.split(" - ")[0]}
                      </span>
                      <p className="text-xs text-slate-450 font-light mt-1.5 leading-snug">
                        {m.explanation.split(" - ")[1]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: COGNITION & MBTI FUNCTIONAL STACKS */}
          {activeTab === "cognition" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Polar Dichotomies Block */}
              <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold mb-2">
                  Dinamika Pola Dikotomi Dasar:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderDualPolarSlider("INTROVERT (I)", "EXTRAVERT (E)", results.mbtiDichotomy.E_I, "Daya batin internal", "Stimulasi sosial eksternal")}
                  {renderDualPolarSlider("INTUITION (N)", "SENSING (S)", results.mbtiDichotomy.S_N, "Abstraksi, pola & masa depan", "Pengalaman taktil empiris rill")}
                  {renderDualPolarSlider("FEELING (F)", "THINKING (T)", results.mbtiDichotomy.T_F, "Harmoni nilai & nurani rasional", "Kalkulasi nalar & dekonstruksi")}
                  {renderDualPolarSlider("PERCEIVING (P)", "JUDGING (J)", results.mbtiDichotomy.J_P, "Kelenturan dinamis organik", "Keteraturan, jadwal & struktur")}
                </div>
              </div>

              {/* 8-Function Strengths Grid */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
                  Tingkat Kekuatan 8 Fungsi Kognitif:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderHorizontalGauge("Ni (Introverted Intuition)", results.cognitiveFunctions.Ni, "bg-amber-450", "Membaca Sintesis Visi & Koneksi Esensial")}
                  {renderHorizontalGauge("Ne (Extraverted Intuition)", results.cognitiveFunctions.Ne, "bg-amber-500", "Eksplorasi Hipotesis, Inovasi & Ide Sampingan")}
                  {renderHorizontalGauge("Ti (Introverted Thinking)", results.cognitiveFunctions.Ti, "bg-indigo-500", "Presisi Kognisi, Konsistensi Nalar & Teori")}
                  {renderHorizontalGauge("Te (Extraverted Thinking)", results.cognitiveFunctions.Te, "bg-indigo-605", "Dominasi Efisiensi, Logistik & Produktivitas")}
                  {renderHorizontalGauge("Fi (Introverted Feeling)", results.cognitiveFunctions.Fi, "bg-teal-500", "Kesucian Nilai Batin, Nurani & Autentisitas rasa")}
                  {renderHorizontalGauge("Fe (Extraverted Feeling)", results.cognitiveFunctions.Fe, "bg-teal-600", "Diplomasi Rukun, Penyelarasan Rasa Sosial")}
                  {renderHorizontalGauge("Si (Introverted Sensing)", results.cognitiveFunctions.Si, "bg-slate-500", "Pengarsipan Memori, Preservasi Kronologis & Riwayat")}
                  {renderHorizontalGauge("Se (Extraverted Sensing)", results.cognitiveFunctions.Se, "bg-slate-600", "Merespons Cepat Kinetik Realitas, Imersi Indrawi")}
                </div>
              </div>

              {/* Functional Stack Roles in Primary Type */}
              <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Tata Struktur Fungsi Stack (MBTI {results.topMBTI[0].type}):
                  </h3>
                  <span className="text-[10px] font-mono text-amber-450">Teori 8-Fungsi John Beebe</span>
                </div>

                <div className="space-y-4">
                  {Object.entries(results.mbtiStack).map(([role, item]: [string, any]) => (
                    <div
                      key={role}
                      className="border-b border-slate-900/50 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-sm leading-relaxed"
                    >
                      <div className="sm:w-56 shrink-0 flex flex-col">
                        <span className="text-xs font-mono font-semibold text-amber-455">
                          {getRoleTitle(role)}
                        </span>
                        <span className="text-[10px] text-slate-550 italic capitalize">{role} Function</span>
                      </div>

                      <div className="flex-1 w-full flex items-center justify-between gap-4">
                        <span className="font-semibold text-slate-100 text-sm">
                          {item.fn} <span className="font-light text-xs text-slate-450">({item.description})</span>
                        </span>
                        <span className="text-xs font-mono text-amber-500 font-medium">{item.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: ENNEAGRAM MOTIVATIONS, WING & TRITYPE */}
          {activeTab === "enneagram" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Enneagram Core Headline Card */}
              <div className="bg-gradient-to-br from-[#0a0715] via-[#0d0a1b] to-[#14122d] border border-indigo-500/15 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                <div className="flex flex-wrap gap-2 items-center mb-3">
                  <span className="text-[10px] font-mono tracking-widest uppercase bg-indigo-550/10 text-indigo-400 px-3 py-1 rounded border border-indigo-500/20 font-semibold">
                    Tipe Karakter Enneagram
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    Instinct: <span className="text-slate-300 font-semibold font-sans">{results.enneagram.instinctStack}</span>
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
                  Tipe {results.enneagram.wing} - {results.enneagram.explanation.split(": ")[0]}
                </h2>

                <p className="text-indigo-405 font-mono text-xs tracking-wider uppercase mb-6 italic">
                  Tritype: {results.enneagram.tritype} | Instinctual Alignment
                </p>

                <p className="text-slate-350 text-sm md:text-base leading-relaxed tracking-wide font-light border-t border-slate-900/60 pt-6">
                  {results.enneagram.explanation.split(": ")[1]}
                </p>
              </div>

              {/* Core Fears vs Core Desires side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#120d1c]/80 border border-indigo-500/10 rounded-2xl p-5 flex flex-col gap-2 shadow-xl relative">
                  <span className="text-[10px] font-mono uppercase bg-indigo-500/15 text-indigo-300 px-2.5 py-1 rounded w-max border border-indigo-500/15">
                    Ketakutan Batin (Core Fear)
                  </span>
                  <p className="text-sm font-light leading-relaxed text-slate-300 pt-2">
                    {results.enneagram.coreFear}
                  </p>
                </div>

                <div className="bg-[#120d1c]/80 border border-indigo-500/10 rounded-2xl p-5 flex flex-col gap-2 shadow-xl relative">
                  <span className="text-[10px] font-mono uppercase bg-indigo-500/15 text-indigo-300 px-2.5 py-1 rounded w-max border border-indigo-500/15">
                    Hasrat Utama (Core Desire)
                  </span>
                  <p className="text-sm font-light leading-relaxed text-slate-300 pt-2">
                    {results.enneagram.coreDesire}
                  </p>
                </div>
              </div>

              {/* Enneagram 9-Type ratings list */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
                  Tingkat Resonansi 9 Tipe Enneagram:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(results.enneagram.scores).map(([type, val]) => (
                    <div
                      key={type}
                      className={`bg-[#0b0c13] border p-4 rounded-xl flex flex-col justify-between ${
                        type === results.enneagram.primaryType
                          ? "border-indigo-550/30 bg-[#0c0a18]/40"
                          : "border-slate-900"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-bold text-slate-200">Tipe {type}</span>
                        <span className="text-xs font-mono text-indigo-400 font-semibold">{val}%</span>
                      </div>
                      <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden border border-slate-900">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: PERSONALITY TRAITS & TEMPERAMENTS (BIG FIVE, HEXACO, SOCIONICS) */}
          {activeTab === "traits" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Socionics Estimate Headline Card */}
              <div className="bg-gradient-to-br from-[#0c0d16] via-[#0d0f19] to-[#121425] border border-slate-900 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
                <span className="text-[10px] font-mono tracking-widest uppercase bg-slate-950 text-slate-400 px-3 py-1 rounded border border-slate-900 font-semibold mb-3.5 inline-block">
                  Estimasi Tipe Socionics & Quadra
                </span>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
                  {results.socionicsEstimate.type}
                </h2>
                <p className="text-amber-450 font-mono text-xs tracking-wider uppercase mb-5">
                  {results.socionicsEstimate.quadra}
                </p>
                <p className="text-slate-350 text-sm font-light leading-relaxed border-t border-slate-900/60 pt-5">
                  {results.socionicsEstimate.description}
                </p>
              </div>

              {/* HEXACO Appraisal Grid */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold">
                  Sistem Kerangka Dimensi HEXACO:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderHorizontalGauge("Kejujuran-Kerendahan Hati (Honesty-Humility)", results.hexaco.honestyHumility ?? 50, "bg-slate-400", "Integritas moral, anti-ketamakan hiasan status")}
                  {renderHorizontalGauge("Emosionalitas (Emotionality)", results.hexaco.emotionality ?? 50, "bg-slate-500", "Kadar kecemasan, reaktivitas stres & kelekatan rasa")}
                  {renderHorizontalGauge("Ekstroversi Sosial (Extraversion)", results.hexaco.extraversion ?? 50, "bg-slate-600", "Detak gairah membangun jembatan relasi luar")}
                  {renderHorizontalGauge("Kesantunan / Penyelarasan (Agreeableness)", results.hexaco.agreeableness ?? 50, "bg-amber-500", "Toleransi kedaulatan orang lain, kemudahan maaf")}
                  {renderHorizontalGauge("Kesadaran Teratur (Conscientiousness)", results.hexaco.conscientiousness ?? 50, "bg-indigo-500", "Metode pengorganisasian, kedisplinan detail harian")}
                  {renderHorizontalGauge("Keterbukaan Ide (Openness to Experience)", results.hexaco.openness ?? 50, "bg-emerald-500", "Kecenderungan artistik puitis, abstrak teoritis")}
                </div>
              </div>

              {/* Big Five Profile Grid */}
              <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold mb-2">
                  Komparator Kerangka Big Five (Global):
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="bg-[#12131d] p-4 rounded-xl flex flex-col justify-between items-center text-center font-sans">
                    <span className="text-xs font-semibold text-slate-200">Openness</span>
                    <span className="text-lg font-bold text-amber-400 font-mono mt-2 mb-1">{(results.bigFive.O ?? 50)}%</span>
                    <span className="text-[10px] text-slate-500 font-mono text-center">Kreatif / Elastik</span>
                  </div>
                  <div className="bg-[#12131d] p-4 rounded-xl flex flex-col justify-between items-center text-center font-sans">
                    <span className="text-xs font-semibold text-slate-200">Conscientiousness</span>
                    <span className="text-lg font-bold text-amber-400 font-mono mt-2 mb-1">{(results.bigFive.C ?? 50)}%</span>
                    <span className="text-[10px] text-slate-500 font-mono text-center">Tanggung Jawab</span>
                  </div>
                  <div className="bg-[#12131d] p-4 rounded-xl flex flex-col justify-between items-center text-center font-sans">
                    <span className="text-xs font-semibold text-slate-200">Extraversion</span>
                    <span className="text-lg font-bold text-amber-400 font-mono mt-2 mb-1">{(results.bigFive.E ?? 50)}%</span>
                    <span className="text-[10px] text-slate-500 font-mono text-center">Energi Sosial Vokal</span>
                  </div>
                  <div className="bg-[#12131d] p-4 rounded-xl flex flex-col justify-between items-center text-center font-sans">
                    <span className="text-xs font-semibold text-slate-200">Agreeableness</span>
                    <span className="text-lg font-bold text-amber-400 font-mono mt-2 mb-1">{(results.bigFive.A ?? 50)}%</span>
                    <span className="text-[10px] text-slate-500 font-mono text-center">Empati Penyelaras</span>
                  </div>
                  <div className="bg-[#12131d] p-4 rounded-xl flex flex-col justify-between items-center text-center font-sans">
                    <span className="text-xs font-semibold text-slate-200">Neuroticism</span>
                    <span className="text-lg font-bold text-amber-400 font-mono mt-2 mb-1">{(results.bigFive.N ?? 50)}%</span>
                    <span className="text-[10px] text-slate-500 font-mono text-center">Reaktivitas Stres</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 5: DYNAMICS SOCIAL & WORK (RIASEC, DISC, AP POSITIONS, STYLES, ATTACHMENT) */}
          {activeTab === "dynamics" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Temperaments Classifications */}
              <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                  Klasifikasi Temperamen Karakter
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#11121a] p-4 rounded-xl border border-slate-900">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Gaya Keirsey</span>
                    <h4 className="text-sm font-bold text-amber-400 mt-1 mb-2">{results.temperament.keirsey}</h4>
                    <p className="text-xs font-light text-slate-300 leading-relaxed">{results.temperament.description}</p>
                  </div>
                  <div className="bg-[#11121a] p-4 rounded-xl border border-slate-900">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Klasikal Temperamen</span>
                    <h4 className="text-sm font-bold text-amber-400 mt-1 mb-2">{results.temperament.classical}</h4>
                    <p className="text-xs font-light text-slate-300 leading-relaxed">
                      Sinergi perpaduan reaktivitas batiniah somatik yang secara otomatis mewarnai gaya keseharian batin.
                    </p>
                  </div>
                </div>
              </div>

              {/* Attitudinal Psyche Permutation solver details */}
              <div className="bg-[#0a0715]/40 border border-indigo-500/10 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
                <h3 className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold mb-1">
                  Arsitektur Otonom Kehendak (Attitudinal Psyche):
                </h3>
                <p className="text-xs font-light leading-relaxed text-slate-300 mb-2">
                  {results.attitudinalPsyche.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-1">
                  {Object.entries(results.attitudinalPsyche.positions).map(([aspect, pos]: [string, any]) => {
                    const aspectNames: Record<string, string> = {
                      L: "Logic (Logika Teoritis)",
                      E: "Emotion (Aspek Rasa)",
                      F: "Physics (Aspek Somatis)",
                      V: "Volition (Kuasa Kehendak)"
                    };
                    const isVulnerable = pos.includes("3rd");
                    return (
                      <div
                        key={aspect}
                        className={`bg-[#120d20] border p-4 rounded-xl text-center flex flex-col justify-between ${
                          isVulnerable ? "border-rose-500/15" : "border-slate-900"
                        }`}
                      >
                        <span className="text-xs font-mono text-indigo-405 uppercase tracking-wide">{pos.split(" (")[0]} position</span>
                        <h4 className={`text-xl font-bold font-sans my-2 ${isVulnerable ? "text-rose-450" : "text-white"}`}>
                          {aspectNames[aspect]}
                        </h4>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {pos.includes("1st") ? "Dominan Mandiri" : pos.includes("2nd") ? "Demokratis Luwes" : pos.includes("3rd") ? "Sensitif Kuatir" : "Pasif Delegatif"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DISC and RIASEC side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* DISC */}
                <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 flex flex-col gap-3 shadow-xl">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Profil Perilaku DISC Quadrants:
                  </h3>
                  <div className="space-y-3 pt-2">
                    {renderHorizontalGauge("Dominance (D) - Kekuatan Arahan Hasil", results.disc.D ?? 25, "bg-rose-500", "Dominasi, motivasi pendorong aksi langsung")}
                    {renderHorizontalGauge("Influence (I) - Pengaruh Persuasi Sosial", results.disc.I ?? 25, "bg-amber-500", "Pesona relasi sosial vokal, diplomasi verbal")}
                    {renderHorizontalGauge("Steadiness (S) - Kestabilan Harmonis", results.disc.S ?? 25, "bg-teal-500", "Fasilitasi rukun kelompok, kesabaran asuhan")}
                    {renderHorizontalGauge("Conscientiousness (C) - Ketertiban Akurasi", results.disc.C ?? 25, "bg-indigo-500", "Pengawasan kualitas data presisi harian")}
                  </div>
                </div>

                {/* RIASEC */}
                <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 flex flex-col gap-3 shadow-xl">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Ketertarikan Minat Karir RIASEC:
                  </h3>
                  <div className="space-y-3 pt-2">
                    {renderHorizontalGauge("R (Realistic) - Manipulatif Alasan Empiris", results.riasec.R ?? 16, "bg-slate-500", "Bekerja memoles material fisik atau kelistrikan")}
                    {renderHorizontalGauge("I (Investigative) - Penyelidikan Hipotesis", results.riasec.I ?? 16, "bg-emerald-500", "Filsafat, laboratorium riset formula konseptual")}
                    {renderHorizontalGauge("A (Artistic) - Rekonstruksi Ekspresi Orisinal", results.riasec.A ?? 16, "bg-purple-500", "Musik, teater, poster visual puitis")}
                    {renderHorizontalGauge("S (Social) - Pendampingan Asuhan Kelompok", results.riasec.S ?? 16, "bg-teal-500", "Penyembuhan batiniah, edukasi kurikulum sesama")}
                    {renderHorizontalGauge("E (Enterprising) - Ekspansi Negosiasi Kuasa", results.riasec.E ?? 16, "bg-rose-500", "Menggerakkan wirausaha target taktis bisnis")}
                    {renderHorizontalGauge("C (Conventional) - Kepatuhan Administrasi", results.riasec.C ?? 16, "bg-indigo-500", "Akurasi audit perpajakan, keteraturan berkas")}
                  </div>
                </div>
              </div>

              {/* Moral Styles and Decision making Styles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 flex flex-col gap-3 shadow-xl">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Gaya Landasan Moralitas (Moral Style):
                  </h3>
                  <div className="space-y-3 pt-2">
                    {renderHorizontalGauge("Justice Based (Keadilan Hukum)", results.moralStyle.justiceBased ?? 50, "bg-slate-505")}
                    {renderHorizontalGauge("Care Based (Asuhan Kemanusiaan)", results.moralStyle.careBased ?? 50, "bg-rose-450")}
                    {renderHorizontalGauge("Rule Based (Kewajiban Deontologis)", results.moralStyle.ruleBased ?? 50, "bg-indigo-405")}
                    {renderHorizontalGauge("Outcome Based (Maslahat Utilitarianis)", results.moralStyle.outcomeBased ?? 50, "bg-amber-450")}
                  </div>
                </div>

                <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 flex flex-col gap-3 shadow-xl">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Kebiasaan Memutuskan Masalah (Decision Style):
                  </h3>
                  <div className="space-y-3 pt-2">
                    {renderHorizontalGauge("Analytical (Kalkulasi Data Logis)", results.decisionMakingStyle.analytical ?? 50, "bg-indigo-305")}
                    {renderHorizontalGauge("Intuitive (Firasat Visi Menghentak)", results.decisionMakingStyle.intuitive ?? 50, "bg-amber-305")}
                    {renderHorizontalGauge("Relational (Rembuk Harmoni Keamanan)", results.decisionMakingStyle.relational ?? 50, "bg-emerald-305")}
                    {renderHorizontalGauge("Risk-Taker (Serbuan Peluang Berani)", results.decisionMakingStyle.riskTaker ?? 50, "bg-rose-305")}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: RESILIENCE & INTERACTIVE COGNITIVE DEFENSE MECH */}
          {activeTab === "resilience" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Attachment styles */}
              <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                  Sistem Pola Kelekatan Hubungan (Relationship Attachment):
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {renderHorizontalGauge("Secure Attachment (Kelekatan Aman Tulus)", results.relationshipAttachment.secureLeaning ?? 50, "bg-teal-500", "Nyaman bertahta dalam rahasia batin, percaya penuh")}
                  {renderHorizontalGauge("Anxious Attachment (Kelekatan Cemas Memohon)", results.relationshipAttachment.anxiousLeaning ?? 50, "bg-rose-500", "Mendamba konfirmasi kasih sayang sesegera mungkin di krisis")}
                  {renderHorizontalGauge("Avoidant Attachment (Kelekatan Menarik Diri)", results.relationshipAttachment.avoidantLeaning ?? 50, "bg-indigo-500", "Merawat harga diri otonom sepi, proteksi trauma")}
                  {renderHorizontalGauge("Fearful-Avoidant (Ambivalen Mendamba-Takut)", results.relationshipAttachment.fearfulAvoidantLeaning ?? 50, "bg-pink-500", "Tarik ulur ketakutan dikhianati saat mulai intim")}
                </div>
              </div>

              {/* Stress Response & Defense Mechanisms */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Stress Responses */}
                <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Reaksi Alami Refleks Tubuh atas Stres (Stress Response):
                  </h3>
                  <div className="space-y-3 pt-2">
                    {renderHorizontalGauge("Fight (Konfrontasi Agresi Tegak)", results.stressResponse.fight ?? 50, "bg-rose-500")}
                    {renderHorizontalGauge("Flight (Melarikan Diri, Menyepi Mobilisasi)", results.stressResponse.flight ?? 50, "bg-amber-500")}
                    {renderHorizontalGauge("Freeze (Pembekuan Emosi, Diam Mematung)", results.stressResponse.freeze ?? 50, "bg-slate-500")}
                    {renderHorizontalGauge("Fawn (Submisif Menjinakkan Amarah Atasan)", results.stressResponse.fawn ?? 50, "bg-indigo-500")}
                    {renderHorizontalGauge("Intellectualize (Detasemen Bahasa Teori Dingin)", results.stressResponse.intellectualize ?? 50, "bg-emerald-555")}
                  </div>
                </div>

                {/* Defense Patterns */}
                <div className="bg-[#0b0c13] border border-slate-900 rounded-3xl p-6 shadow-xl flex flex-col gap-3">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#93949f] font-semibold">
                    Sistem Perisai Psiko-Batiniah (Defense Pattern):
                  </h3>
                  <div className="space-y-3 pt-2">
                    {renderHorizontalGauge("Over-Explaining (Penjelasan Rinci Cemas)", results.defensePattern.overExplaining ?? 50, "bg-[#91929d]")}
                    {renderHorizontalGauge("Intellectualization (Rasionalisasi Dingin)", results.defensePattern.intellectualization ?? 50, "bg-[#91929d]")}
                    {renderHorizontalGauge("Perfectionism (Hukuman Disiplin Ekstrim)", results.defensePattern.perfectionism ?? 50, "bg-[#91929d]")}
                    {renderHorizontalGauge("Emotional Suppression (Pembekuan Rasa)", results.defensePattern.emotionalSuppression ?? 50, "bg-[#91929d]")}
                    {renderHorizontalGauge("Humor Deflection (Relaksasi Kelakar Sindiran)", results.defensePattern.humorDeflection ?? 50, "bg-[#91929d]")}
                  </div>
                </div>
              </div>

              {/* Work Styles, Learning Styles, Values Rankings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#0b0c13] border border-slate-900 rounded-2xl p-5 shadow-lg">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-450 font-bold mb-3">
                    Jenjang Nilai Kehidupan (Values):
                  </h3>
                  <ol className="space-y-3 pt-1">
                    {results.valuesRanking.map((val, idx) => (
                      <li key={val} className="text-xs text-slate-300 leading-tight flex items-start gap-2 h-7 font-sans">
                        <span className="font-mono font-bold text-amber-500 bg-amber-500/10 h-5 w-5 rounded flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span>{val}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-[#0b0c13] border border-slate-900 rounded-2xl p-5 shadow-lg">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-450 font-bold mb-3">
                    Gaya Pemecahan Kerja (Work Style):
                  </h3>
                  <div className="space-y-3.5 pt-1">
                    {renderHorizontalGauge("Creative (Inovasi Bebas)", results.workStyle.creative ?? 50, "bg-amber-500", undefined, 100)}
                    {renderHorizontalGauge("Collaborative (Koordinasi Terbuka)", results.workStyle.collaborative ?? 50, "bg-teal-500", undefined, 100)}
                    {renderHorizontalGauge("Analytical (Presisi Sinyal)", results.workStyle.analytical ?? 50, "bg-indigo-500", undefined, 100)}
                  </div>
                </div>

                <div className="bg-[#0b0c13] border border-slate-900 rounded-2xl p-5 shadow-lg">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-450 font-bold mb-3">
                    Metode Pemetaan Otak (Learning):
                  </h3>
                  <div className="space-y-3.5 pt-1">
                    {renderHorizontalGauge("Conceptual (Teori & Paradoks)", results.learningStyle.conceptual ?? 50, "bg-emerald-500", undefined, 100)}
                    {renderHorizontalGauge("Structured (Kronologi & Disiplin)", results.learningStyle.structured ?? 50, "bg-indigo-500", undefined, 100)}
                    {renderHorizontalGauge("Experiential (Taktil & Kinetik)", results.learningStyle.experiential ?? 50, "bg-slate-500", undefined, 100)}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Modern Silent Footer */}
      <footer className="mt-12 border-t border-slate-950/80 bg-[#06070a]/90 py-5 text-center text-[11px] font-mono text-slate-600 flex flex-col items-center gap-1.5 shrink-0 z-10 w-full">
        <span>Arsitektur Batiniah Multi-Layer Diagnostic Dashboard</span>
        <span className="text-slate-700">Dibuat menggunakan standard formulaJohn Beebe, John Holland & Myers Briggs.</span>
      </footer>
    </div>
  );
};
