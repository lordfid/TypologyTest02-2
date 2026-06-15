import { QuestionPair } from "../types";

function createEnneagramPair(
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
  strength: "soft" | "medium" | "strong" | "extreme" = "strong"
): QuestionPair {
  return {
    id,
    kind: "sameMotiveDifferentBehavior",
    context: {
      theme,
      place: "Inner Mind",
      relationship: "Self-Reflection",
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
    targetSignals: [axis, "enneagram"],
    reliability: 0.95
  };
}

export const questionPairsEnneagram: QuestionPair[] = [
  // === Type 1 vs Type 2 (en_1 to en_3) ===
  createEnneagramPair(
    "en_1",
    "Motivasi Membantu Sesam",
    "Ketika kau tergerak keras meluangkan waktumu untuk membantu seseorang yang sedang kesusahan, getaran batin mana yang paling murni mewakili dirimu?",
    "Aku membantu karena itu adalah kewajiban usiaku, hal yang bernilai luhur secara moral, dan memang sudah sepantasnya dilakukan oleh orang yang berintegritas tinggi (Type 1).",
    "Aku membantu karena aku tulus menyayangi mereka, ingin mereka merasa ditemani, dan aku mendambakan adanya ikatan kasih sayang yang hangat di antara kami (Type 2).",
    { enneagram: { "1": 2.5 }, coreDesire: { needIntegrity: 2 }, evidence: { dutyFirst: 2, caringBased: 1 } },
    { enneagram: { "2": 2.5 }, coreDesire: { needNeeded: 2 }, evidence: { belongingSeeking: 2, caringBased: 2 } },
    "Type 1 - Kewajiban moral objektif",
    "Type 2 - Koneksi emosional subjektif",
    "E1-E2",
    "Integritas Kewajiban vs Kasih Sayang Relasi"
  ),
  createEnneagramPair(
    "en_2",
    "Ketakutan Terbesar dalam Berbuat",
    "Bencana batin mana yang paling mati-matian kau cegah terjadi dalam kehidupan pribadimu?",
    "Melakukan kesalahan moral yang fatal, menjadi cacat secara reputasi batiniah, atau dicap sebagai pribadi yang lalai dan korup secara nurani (Type 1).",
    "Menjadi sosok yang tidak dinginkan, dibuang oleh orang-orang terdekat, atau menyadari bahwa kehadiran pribadiku tidak lagi dibutuhkan oleh siapa pun (Type 2).",
    { enneagram: { "1": 2.5 }, coreFear: { fearWrong: 2.5 }, evidence: { riskAvoidance: 2, selfBlame: 1.5 } },
    { enneagram: { "2": 2.5 }, coreFear: { fearUnwanted: 2.5 }, evidence: { rejectionSensitivity: 2.5, belongingSeeking: 1.5 } },
    "Type 1 - Takut berbuat salah/cacat",
    "Type 2 - Takut tidak berguna/terbuang",
    "E1-E2-Fear",
    "Cacat Moral vs Penolakan Afeksi"
  ),
  createEnneagramPair(
    "en_3",
    "Respons Marah vs Kekecewaan",
    "Saat kebaikan hatimu dimanfaatkan oleh orang lain tanpa rasa tahu diri, reaksi emosional seperti apa yang paling mendidih di dalam dada?",
    "Aku merasakan amarah batiniah yang terkontrol keras; menyalahkan ketidaktertiban sistem etika mereka dan menuntut kepatuhan moral (Type 1).",
    "Aku merasakan kesedihan yang bercampur rasa dongkol terpendam (resentment); terluka karena batin hangatku telah dikoyak-koyak secara tidak tahu terima kasih (Type 2).",
    { enneagram: { "1": 2.2 }, evidence: { boundarySetting: 2, aggressionResponse: 1.5 } },
    { enneagram: { "2": 2.3 }, evidence: { withdrawal: 1.5, rejectionSensitivity: 2 } },
    "Type 1 - Amarah moral yang tertekan",
    "Type 2 - Rasa dongkol interpersonal",
    "E1-E2-Anger",
    "Kemurkaan Etis vs Kekecewaan Afektif"
  ),

  // === Type 3 vs Type 4 (en_4 to en_6) ===
  createEnneagramPair(
    "en_4",
    "Makna Identitas Diri",
    "Pencapaian eksistensi mana yang paling membuatmu merasa bahwa hidupmu telah berhasil sepenuhnya?",
    "Berhasil menaklukkan puncak profesi, memiliki rentetan prestasi riil yang diakui publik, mandiri secara finansial, dan dipandang kompeten oleh dunia (Type 3).",
    "Mampu mengekspresikan jati diriku yang paling melankolis dan orisinal, bebas dari kepura-puraan sosial, serta menemukan makna puitis dari keberadaanku (Type 4).",
    { enneagram: { "3": 2.5 }, coreDesire: { needAchievement: 2.5 }, evidence: { achievementSeeking: 2.5, competenceSeeking: 2, imageManagement: 2 } },
    { enneagram: { "4": 2.5 }, coreDesire: { needIdentity: 2.5 }, evidence: { meaningSeeking: 2.5, emotionalExpression: 2, personalValueFiltering: 1.5 } },
    "Type 3 - Keberhasilan kinerja dan pengakuan publik",
    "Type 4 - Kedalaman melankolia jati diri autentik",
    "E3-E4",
    "Prestasi Efisien vs Autentisitas Sunyi"
  ),
  createEnneagramPair(
    "en_5",
    "Ketakutan Kehilangan Marwah",
    "Dalam menghadapi sorotan publik atau kritikan tajam, bagian ego mana yang paling kau pertahankan?",
    "Reputasi kompetensiku; aku tidak boleh terlihat gagal, tidak produktif, atau tampak sebagai pecundang tak berguna di mata sesama (Type 3).",
    "Kesucian seleraku; aku menolak diseragamkan dengan selera pasar yang populis, dangkal, biasa saja, dan membosankan (Type 4).",
    { enneagram: { "3": 2.4 }, coreFear: { fearFailure: 2.5 }, evidence: { imageManagement: 2, competenceSeeking: 2 } },
    { enneagram: { "4": 2.4 }, coreFear: { fearOrdinary: 2.5 }, evidence: { autonomyProtection: 2, rejectionSensitivity: 1.5 } },
    "Type 3 - Ketakutan akan kegagalan performa",
    "Type 4 - Ketakutan akan kedangkalan massal",
    "E3-E4-Fear",
    "Kegagalan Performatif vs Penyeragaman Identitas"
  ),
  createEnneagramPair(
    "en_6",
    "Karya & Produktivitas",
    "Bagaimana caramu memperlakukan kesibukan harianmu?",
    "Aku menyusun daftar tugas yang padat, memprioritaskan efisiensi gerak, memotong waktu istirahat demi terus memproduksi karya terbaik bagi kesuksesanku (Type 3).",
    "Aku membiarkan produktivitas harian tunduk pada pasang surut emosiku; jika jiwaku sedang gundah gelisah, aku lebih suka merenung sunyi mencerna rasa (Type 4).",
    { enneagram: { "3": 2.2 }, evidence: { orderSeeking: 1.5, externalEfficiencySeeking: 2.3 } },
    { enneagram: { "4": 2.2 }, evidence: { withdrawal: 2, emotionalExpression: 2 } },
    "Type 3 - Fokus kerja melampaui suasana batin",
    "Type 4 - Alur kerja menyatu pasang emosi",
    "E3-E4-Value",
    "Kinerja Output vs Kepatuhan Suasana Rasa"
  ),

  // === Type 5 vs Type 6 (en_7 to en_9) ===
  createEnneagramPair(
    "en_7",
    "Pertahanan terhadap Dunia luar",
    "Ketika dunia luar terasa sangat bising, merusak ketenanganmu, dan dipenuhi tuntutan interpersonal, apa langkah pertamamu?",
    "Aku menarik diri secara total ke duni pikiran soliterku; menghemat cadangan energiku, mempelajari sistem keilmuan secara sunyi, dan bersikap dingin (Type 5).",
    "Aku mencari lingkaran aliansi atau otoritas yang tepercaya; memetakan potensi bahaya, menguji loyalitas orang di sekelilingku, dan mematangkan rencana pengamanan (Type 6).",
    { enneagram: { "5": 2.5 }, coreDesire: { needUnderstanding: 2.5 }, evidence: { withdrawal: 2.5, analysisLoop: 2, autonomyProtection: 2 } },
    { enneagram: { "6": 2.5 }, coreDesire: { needCertainty: 2.5 }, evidence: { certaintySeeking: 2.5, riskAvoidance: 2.2, loyaltyTesting: 2 } },
    "Type 5 - Penarikan diri intelektual (Kedaulatan pikiran)",
    "Type 6 - Kewaspadaan taktis interpersonal (Asuransi loyalitas)",
    "E5-E6",
    "Isolasi Intelektual vs Aliansi Kewaspadaan"
  ),
  createEnneagramPair(
    "en_8",
    "Ketakutan akan Ketergantungan",
    "Kondisi ketidakberdayaan seperti apa yang paling mengerikan untuk kau bayangkan terjadi pada dirimu?",
    "Menjadi bodoh, kehabisan energi spiritual kognitif, tidak memahami mekanisme cara kerja dunia, dan bergantung pada belas kasih orang lain (Type 5).",
    "Menjadi sendirian tanpa ada sistem keamanan atau komunitas yang bisa kupercaya, seolah badai bahaya bisa menghantamku kapan saja dari kegelapan (Type 6).",
    { enneagram: { "5": 2.5 }, coreFear: { fearIncompetent: 2.5 }, evidence: { withdrawal: 2.2, truthSeeking: 1.5 } },
    { enneagram: { "6": 2.5 }, coreFear: { fearUnsafe: 2.5 }, evidence: { riskAvoidance: 2.5, certaintySeeking: 2 } },
    "Type 5 - Ketakutan inkompetensi kognitif (Pikiran aus)",
    "Type 6 - Ketakutan kehancuran struktur perlindungan",
    "E5-E6-Fear",
    "Kekosongan Kapasitas Nalar vs Kerentanan Ancaman Sekitar"
  ),
  createEnneagramPair(
    "en_9",
    "Menghadapi Teori vs Fakta Ancaman",
    "Bagaimana caramu memproses sebuah ketidakpastian informasi di lingkungan barumu?",
    "Aku mengumpulkan buku-buku referensi mendalam, meneliti rumus teoretis di belakangnya secara rahasia tanpa ingin berinteraksi dengan siapa pun (Type 5).",
    "Aku sibuk mendeteksi getaran ketidakjujuran orang lain; mengajukan pertanyaan-pertanyaan pelacak, mencari tahu siapa kawan dan siapa lawan (Type 6).",
    { enneagram: { "5": 2.2 }, evidence: { analysisLoop: 2.2, silentMonitoring: 2 } },
    { enneagram: { "6": 2.3 }, evidence: { certaintySeeking: 2.2, loyaltyTesting: 2.3 } },
    "Type 5 - Penyelidikan obyektif berjarak",
    "Type 6 - Penyelidikan relasional penuh siaga",
    "E5-E6-Process",
    "Teorisasi Soliter vs Verifikasi Relasional"
  ),

  // === Type 7 vs Type 8 (en_10 to en_12) ===
  createEnneagramPair(
    "en_10",
    "Menghadapi Beban Kehidupan",
    "Ketika tugas harianmu menumpuk mengerikan dan tekanan mental berada di tingkat sangat menjenuhkan, apa pelarian psikologis otomatis yang kau pilih?",
    "Aku membingkai ulang situasinya secara positif (reframing); mencari kegembiraan baru, bersenang-senang mengkhayal liburan seru, meraba sensasi gairah (Type 7).",
    "Aku mengeraskan otot belikatku; langsung menantang sumber tekanan, mengontrol situasi secara agresif, dan menggilas rintangan tanpa perduli rasa lelah (Type 8).",
    { enneagram: { "7": 2.5 }, coreDesire: { needFreedom: 2.5 }, evidence: { noveltySeeking: 2.5, comfortSeeking: 2, withdrawal: 1 } },
    { enneagram: { "8": 2.5 }, coreDesire: { needStrength: 2.5 }, evidence: { boundarySetting: 2.5, actionFirst: 2, confrontation: 2 } },
    "Type 7 - Optimisme eskapis mencari pelangi rasa",
    "Type 8 - Penaklukan langsung tak kenal kompromi",
    "E7-E8",
    "Reframing Positif Eskapis vs Agresi Penaklukan Ego"
  ),
  createEnneagramPair(
    "en_11",
    "Ketakutan Kehilangan Otonomi",
    "Hal apa yang paling kau benci terjadi pada kemerdekaan pribadimu?",
    "Dibatasi atau dijebak dalam rutinitas monoton yang mematikan rasa antusias, seolah aku kehilangan pilihan petualangan menyenangkan di dunia (Type 7).",
    "Disetir, dikendalikan, atau diperalat oleh kehendak orang lain yang berkuasa, seolah aku adalah pion lemah yang tak berdaya melindungi diriku (Type 8).",
    { enneagram: { "7": 2.5 }, coreFear: { fearTrapped: 2.5 }, evidence: { noveltySeeking: 2.2, riskTaking: 1.5 } },
    { enneagram: { "8": 2.5 }, coreFear: { fearControlled: 2.5 }, evidence: { boundarySetting: 2.5, autonomyProtection: 2.5 } },
    "Type 7 - Ketakutan akan keterjebakkan jenuh",
    "Type 8 - Ketakutan akan dominasi kontrol pihak luar",
    "E7-E8-Fear",
    "Keterpenjaraan Eksplorasi vs Kehilangan Kedaulatan Kuasa"
  ),
  createEnneagramPair(
    "en_12",
    "Respons terhadap Kerentanan emosi",
    "Bagaimana sikapmu terhadap sisi rapuh, sedih, atau ketakutan terdalam yang ada di dalam hatimu?",
    "Aku segera menutupinya dengan candaan, mengalihkan fokus kepalaku ke rencana liburan seru berikutnya, dan menjaga energiku tetap tinggi (Type 7).",
    "Aku menolak keras memperlihatkannya pada siapa pun; bagiku menunjukkan air mata adalah tanda kelemahan berbahaya yang membuatku patut ditindas (Type 8).",
    { enneagram: { "7": 2.3 }, evidence: { noveltySeeking: 2, withdrawal: 1.5 } },
    { enneagram: { "8": 2.4 }, evidence: { boundarySetting: 2.2, autonomyProtection: 2.5 } },
    "Type 7 - Pembungkusan luka dengan kegembiraan",
    "Type 8 - Pengerasan benteng penolakan kerentanan",
    "E7-E8-Vulnerability",
    "Reframing Eskapis vs Imunitas Kedaulatan Ego"
  ),

  // === Type 9 vs Other Gut/Heart/Head Types (en_13 to en_24) ===
  createEnneagramPair(
    "en_13",
    "Menyelesaikan Konflik Sosial",
    "Skenario ideal apa yang paling kau dambakan tercipta saat terjadi perselisihan besar di lingkaran keluargamu?",
    "Semua argumen tajam diredam secepatnya; aku ingin batin kami melebur damai kembali, melupakan ketegangan, meskipun masalah intinya ditimbun (Type 9).",
    "Konflik ini harus dibongkar secara jujur, tegas mendudukkan duduk perkara logisnya langkah per langkah meskipun atmosfer terasa menyakitkan (Type 1 atau 8).",
    { enneagram: { "9": 2.5 }, coreDesire: { needPeace: 2.5 }, evidence: { appeasement: 2.5, withdrawal: 2, socialHarmonyMonitoring: 1.5 } },
    { enneagram: { "1": 1.5, "8": 1.5 }, coreFear: { fearWrong: 1, fearControlled: 1 }, evidence: { boundarySetting: 2, confrontation: 2 } },
    "Type 9 - Penyelarasan harmoni nir-konfrontasi",
    "Type 1 / 8 - Pemurnian keadilan konfrontatif",
    "E9-Gut",
    "Penimbunan Konflik demi Damai vs Konfrontasi Pemurnian Realitas"
  ),
  createEnneagramPair(
    "en_14",
    "Ketakutan Dasar Pemisahan",
    "Kengerian psikologis mana yang paling menusuk dinding kesadaranmu?",
    "Adanya perpecahan hubungan emosional yang membuatku terisolasi sendirian, kehilangan rasa aman melebur dengan orang-orang tercinta (Type 9).",
    "Menjadi pribadi yang tidak memiliki makna orisinalitas, dipandang dungu atau sepele oleh semesta (Type 4 atau 5).",
    { enneagram: { "9": 2.5 }, coreFear: { fearConflict: 2.5 }, evidence: { rejectionSensitivity: 2.2 } },
    { enneagram: { "4": 1.5, "5": 1.5 }, coreFear: { fearOrdinary: 1, fearIncompetent: 1 }, evidence: { withdrawal: 2 } },
    "Type 9 - Ketakutan perpecahan kedamaian hubungan",
    "Type 4 / 5 - Ketakutan degradasi identitas kognitif diri",
    "E9-Head-Heart",
    "Kehilangan Peleburan Relasi vs Kehilangan Kapasitas Jati Diri"
  ),
  createEnneagramPair(
    "en_15",
    "Sikap Marah Terpendam (Anger Style)",
    "Apabila ada seseorang yang secara konstan merecoki kenyamanan jadwal istirahat pribadimu, bagaimana getaran amarahmu beresonansi?",
    "Aku mengabaikannya secara pasif-agresif; pura-pura menyetujui permintaannya namun batiniahku diam-diam mogok bertindak (Type 9).",
    "Aku langsung menegurnya saat itu juga dengan suara tegas penuh wibawa agar dia tahu ada wilayah otonomku yang dilanggar (Type 8 atau 1).",
    { enneagram: { "9": 2.4 }, evidence: { withdrawal: 2.2, appeasement: 1.5 } },
    { enneagram: { "8": 1.5, "1": 1.5 }, evidence: { boundarySetting: 2, confrontation: 2 } },
    "Type 9 - Amarah pasif-agresif tersamar",
    "Type 8 / 1 - Pengekspresian batas ego vokal",
    "E9-Anger-Gut",
    "Pembangkangan Pasif-Agresif vs Ketegasan Batas Ego"
  ),
  createEnneagramPair(
    "en_16",
    "Mekanisme Pertahanan Diri Masalah",
    "Di kala badai tekanan hidup sedang tinggi-tingginya, bagaimanakah caramu memperlakukan kesadaran mentalmu?",
    "Aku menumpulkan kepekaan sensorisku (self-numbing); melakukan eskapisme instan menonton drakor, makan jajanan manis favorit, atau tidur seharian demi melupakan beban (Type 9).",
    "Aku merumuskan berbagai skema perencanaan aksi; mempelajari statistik risiko, meningkatkan kesiagaan batin terhadap segala ancaman bahaya (Type 6).",
    { enneagram: { "9": 2.4 }, evidence: { withdrawal: 2, comfortSeeking: 2.5 } },
    { enneagram: { "6": 2.0 }, evidence: { certaintySeeking: 2, riskAvoidance: 2.2 } },
    "Type 9 - Penumpulan emosi defensif (Numbing)",
    "Type 6 - Peningkatan kecemasan antisipatif",
    "E9-E6",
    "Anestesi Kesadaran vs Hiper-Kewaspadaan Mental"
  ),
  createEnneagramPair(
    "en_17",
    "Kebutuhan Validasi Cinta",
    "Bagaimanakah rasa dicintai itu hadir paling menenangkan di hatimu?",
    "Ketika pasanganku menerima seluruh kesederhanaanku tanpa banyak menuntut perubahan, dan kami menikmati keheningan sunyi yang bersatu (Type 9).",
    "Ketika orang lain secara aktif memuji prestasi kerjaku, menatapku kagum berkat hasil jerih payah kesuksesanku (Type 3).",
    { enneagram: { "9": 2.3 }, evidence: { peaceSeeking: 2, comfortSeeking: 2 } },
    { enneagram: { "3": 2.2 }, evidence: { validationSeeking: 2, achievementSeeking: 2 } },
    "Type 9 - Peleburan ketenteraman diam",
    "Type 3 - Penghormatan atas kemilau performa",
    "E9-E3",
    "Ketenteraman Sederhana vs Apresiasi Pencapaian Citra"
  ),
  createEnneagramPair(
    "en_18",
    "Menilai Keberadaan Konsep Konflik",
    "Bagaimana caramu memandang pertentangan di dunia pemikiran?",
    "Aku merasa pertentangan konseptual sering kali melelahkan dan tak perlu; jauh lebih mulia mencari jembatan persamaan universal yang merukunkan perbedaan (Type 9).",
    "Aku merasa pertentangan konseptual adalah mesin kejujuran nalar; dekonstruksi tajam dan benturan ide radikal diperlukan demi memurnikan kebenaran (Type 5 atau 4).",
    { enneagram: { "9": 2.3 }, evidence: { peaceSeeking: 2.2, appeasement: 1.5 } },
    { enneagram: { "5": 1.5, "4": 1.5 }, evidence: { truthSeeking: 2, meaningSeeking: 1.5 } },
    "Type 9 - Harmonisasi sintesis damai",
    "Type 5 / 4 - Pembongkaran dialektika kritis",
    "E9-Conflict",
    "Sintesis Damai vs Dialektika Kritis"
  ),
  createEnneagramPair(
    "en_19",
    "Gaya Berkomunikasi",
    "Saat baru masuk ke perdebatan seru tentang arah pembangunan, apa yang menjadi andalan bahasamu?",
    "Aku merangkum opini semua orang, menggunakan bahasa yang memediasi, melunakkan kalimat yang terlalu tajam agar tidak melukai relasi (Type 9).",
    "Aku menyodorkan fakta, data konkret sejarah, regulasi yang sah, atau langkah target efisien tanpa takut merusak pernak-pernik perasaan (Type 1 atau Te).",
    { enneagram: { "9": 2.2 }, evidence: { appeasement: 2, socialHarmonyMonitoring: 1.5 } },
    { enneagram: { "1": 1.5 }, evidence: { dutyFirst: 1.5, internalLogicChecking: 1 } },
    "Type 9 - Komparasi sintesis damai",
    "Type 1 - Penegakan standar absolut",
    "E9-E1-Comm",
    "Mediasi Pembawa Damai vs Penegakan Standar Baku"
  ),
  createEnneagramPair(
    "en_20",
    "Ketakutan Diabaikan",
    "Mana perilaku orang terdekat yang paling menyayat relung harga dirimu?",
    "Saat keberadaan dan kenyamanan pribadiku diabaikan, seolah suaraku sangat tidak penting dan aku hanyalah benda mati transparan di ruangan (Type 9).",
    "Saat diriku ditipu, dibohongi secara konspirasi rahasia, atau diperlakukan lemah oleh rencana busuk mereka di belakang layar (Type 8).",
    { enneagram: { "9": 2.4 }, evidence: { rejectionSensitivity: 2.2 } },
    { enneagram: { "8": 2.2 }, coreFear: { fearControlled: 2 }, evidence: { boundarySetting: 2, autonomyProtection: 2 } },
    "Type 9 - Pengabaian eksistensi pasif",
    "Type 8 - Penikaman kedaulatan taktis",
    "E9-E8-Fear",
    "Ketransparanan Sosial vs Pelanggaran Otonomi Kuasa",
    "medium"
  ),
  createEnneagramPair(
    "en_21",
    "Sikap terhadap Aturan Bersama",
    "Apakah kau rela tunduk pada ekspektasi sosial di lingkungan tempat tinggalmu?",
    "Aku cenderung menuruti aturan kebiasaan dari lingkungan sosialku demi kedamaian bersama dan menghindari friksi yang melelahkan (Type 9).",
    "Aku hanya tunduk jika aturan itu sejalan dengan nilai moral keunikan nuraniku; jika tidak, aku akan menjadi pembangkang rahasia (Type 4).",
    { enneagram: { "9": 2.3 }, evidence: { appeasement: 2 } },
    { enneagram: { "4": 2.2 }, evidence: { boundarySetting: 2, autonomyProtection: 2 } },
    "Type 9 - Akseptasi normatif pasif",
    "Type 4 - Pembangkangan moral individualistis",
    "E9-E4-Rule",
    "Akseptasi Normatif vs Pembangkangan Individualistis"
  ),
  createEnneagramPair(
    "en_22",
    "Respon duka / Penderitaan",
    "Ketika duka cita menyapa kehidupanmu secara beruntun, apa yang paling sering kau alami secara batin?",
    "Aku merasa batiniahku menjadi tumpul, kehilangan arah hidup, seolah jiwaku mengambang tanpa bobot hanya menjalani takdir pasrah (Type 9).",
    "Aku merasakan amarah yang berkobar di kepala; menuntut keadilan, mencari siapa yang bertanggung jawab atas luka tak adil ini (Type 8 atau 1).",
    { enneagram: { "9": 2.3 }, evidence: { withdrawal: 2, selfBlame: 1 } },
    { enneagram: { "8": 1.5, "1": 1.5 }, evidence: { confrontation: 1.8 } },
    "Type 9 - Pengambangan pasrah",
    "Type 8 / 1 - Kemurkaan tuntutan pemulihan",
    "E9-Duka",
    "Pengambangan Pasrah vs Kemurkaan Tuntutan",
    "medium"
  ),
  createEnneagramPair(
    "en_23",
    "Optimisme vs Keprihatinan",
    "Bagaimana caramu merawat semangat kerja harianmu?",
    "Aku menjaga kepalaku tetap jernih berfokus pada ketenangan spiritual duka rasa hari ini; hari esok akan merawat dirinya sendiri (Type 9).",
    "Aku memacu diriku dengan impian-impian besar; merencanakan ekspansi karir, memvisualisasikan pesta sukses, dan bersenang-senang (Type 7).",
    { enneagram: { "9": 2.2 }, evidence: { comfortSeeking: 2 } },
    { enneagram: { "7": 2.2 }, evidence: { noveltySeeking: 2.2, riskTaking: 1.5 } },
    "Type 9 - Ketenangan hidup melingkar",
    "Type 7 - Kecepatan akselerasi gairah",
    "E9-E7-Opt",
    "Ketenteraman Melingkar vs Akselerasi Gairah"
  ),
  createEnneagramPair(
    "en_24",
    "Integritas Diri versus Kedamaian Sosial",
    "Dalam situasi yang menuntutmu mengambil sumpah kesetiaan tim yang bertentangan dengan seleramu, apa yang kau korbankan?",
    "Aku rela mengalah mendiamkan ketidakcocokan nilai pribadiku demi memelihara kerukunan kerja organisasi yang harmonis (Type 9).",
    "Aku lebih memilih dipecat atau dimusuhi seluruh rekan kerja daripada harus berpura-pura menandatangani sumpah munafik itu (Type 4 atau 1).",
    { enneagram: { "9": 2.5 }, evidence: { appeasement: 2.5, socialHarmonyMonitoring: 2 } },
    { enneagram: { "4": 1.5, "1": 1.5 }, evidence: { boundarySetting: 2.5, autonomyProtection: 2.5 } },
    "Type 9 - Pengorbanan seleras demi konsensus",
    "Type 4 / 1 - Penolakan demi keaslian nurani",
    "E9-Conformity",
    "Peleburan Konsensus vs Kedaulatan Integritas Nurani",
    "extreme"
  )
];
export default questionPairsEnneagram;
