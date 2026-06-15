export const scoringGuide = {
  title: "Panduan Penilaian Multi-Layer Deep Psychology",
  philosophy: "Penilaian didasarkan pada akumulasi sinyal mikro dari berbagai konteks perilaku, bukan pilihan label diri dangkal.",
  mbtiRoleWeights: {
    dominant: 4.0,
    auxiliary: 3.0,
    tertiary: 2.0,
    inferior: 1.5,
    opposing: 2.0,
    critical: 2.0,
    trickster: 1.2,
    transformative: 1.2
  },
  mbtiStackFitExplanation: "Kesesuaian dihitung berdasarkan kontribusi fungsi dominan, pembantu (aux), tersier, dan inferior dikali bobot peran masing-masing, dikombinasikan dengan kecenderungan dikotomi dan dikurangi penalti inkonsistensi (misal: inferior terlalu mendominasi di wilayah normal).",
  enneagramMapping: {
    shameTriad: ["2", "3", "4"],
    fearAnxietyTriad: ["5", "6", "7"],
    angerGutTriad: ["8", "9", "1"]
  },
  instinctualStackingDetails: "Menguji tarik-ulur preservation (sp), sexual/intensity (sx), dan social (so) di situasi netral maupun tertekan.",
  attitudinalPsycheMapping: {
    "1st": "Percaya diri, absolut, otonom, tidak butuh validasi luar.",
    "2nd": "Fleksibel, senang berdialog, suportif mengasuh orang lain.",
    "3rd": "Sensitif, insecure, mendamba validasi namun defensif takut dikritik.",
    "4th": "Apatis, low priority, pasif mengikuti kesepakatan kelompok."
  }
};
