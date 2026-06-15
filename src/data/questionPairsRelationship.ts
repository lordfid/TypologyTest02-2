import { QuestionPair } from "../types";

function createRelPair(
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
  strength: "soft" | "medium" | "strong" | "extreme" = "medium"
): QuestionPair {
  return {
    id,
    kind: "traitContrast",
    context: {
      theme,
      place: "Private Space",
      relationship: "Partner",
      pressureLevel: "high",
      timeOrientation: "present",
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
    targetSignals: [axis, "relationship", "stress", "defense"],
    reliability: 0.95
  };
}

export const questionPairsRelationship: QuestionPair[] = [
  // === Attachment Tendency (rel_1 to rel_4) ===
  createRelPair(
    "rel_1",
    "Menghadapi Keheningan Pasangan (Anxious vs Avoidant)",
    "Saat pasangan asmaramu tiba-tiba diam membisu dan membalas pesan obrolanmu dengan kalimat dingin singkat seharian, apa reaksi otomatis batinmu?",
    "Aku dilanda kecemasan hebat; mencemaskan kesalahan apa yang kuperbuat, terus mengirim pesan konfirmasi penenang rasa, dan butuh ditenangkan (Anxious Leaning).",
    "Aku mengabaikannya dan mundur perlahan; jika dia butuh jarak, aku pun akan menarik diri menjaga harga diriku tanpa memohon afeksinya (Avoidant Leaning).",
    { relationship: { anxiousLeaning: 2.5 }, stress: { reassuranceSeeking: 2.5, fearResponse: 1.5 }, defense: { overExplaining: 2 } },
    { relationship: { avoidantLeaning: 2.5 }, stress: { isolate: 2.5, freeze: 1.5 }, defense: { withdrawal: 2 } },
    "Anxious - Reassurance Seeking konstan",
    "Avoidant - Detasemen defensif otonom",
    "Anxious-Avoidant",
    "Reassurance Seeking vs Detasemen Defensif",
    "strong"
  ),
  createRelPair(
    "rel_2",
    "Komitmen Intimasi (Secure vs Fearful-Avoidant)",
    "Bagaimana pandangan jujurmu tentang penyerahan seluruh rahasia batinmu ke hadapan pasangan dalam komitmen pernikahan jangka panjang?",
    "Aku meyakini komitmen itu indah; aku merasa nyaman berbagi kerapuhan batin, meyakini cinta sejati terpelihara lewat keterbukaan tulus (Secure Leaning).",
    "Aku merasa ketakutan; aku mendamba keintiman tapi di saat yang sama aku menderita cemas jika sewaktu-waktu dia mengkhianatiku dan meninggalkanku hancur (Fearful-Avoidant).",
    { relationship: { secureLeaning: 2.5 }, stress: { fawn: 1 } },
    { relationship: { fearfulAvoidantLeaning: 2.5 }, stress: { fight: 1, flight: 1 }, defense: { emotionalSuppression: 2 } },
    "Secure - Integrasi keintiman natural",
    "Fearful-Avoidant - Konflik batin mendamba-takut kemesraan",
    "Secure-Fearful-Avoidant",
    "Integrasi Kemesraan vs Luka Kepercayaan",
    "strong"
  ),
  createRelPair(
    "rel_3",
    "Ketika Terjadi Pertikaian Hangat",
    "Saat baru bertengkar hebat dengan kekasihmu di kamar tertutup, apa yang kau lakukan?",
    "Aku ingin segera berbicara menjelaskan maksudku di menit itu juga; menulis pesan panjang lebar agar kesalahpahaman kognitif kami lunas (Anxious/Over-explaining).",
    "Aku segera menyambar kunci mobil, pergi berkendara sendirian, atau mengunci diri di ruang kerja yang sunyi demi merapikan moodku yang bising (Avoidant/Withdrawal).",
    { relationship: { anxiousLeaning: 2.2 }, stress: { fight: 1 }, defense: { overExplaining: 2.5 } },
    { relationship: { avoidantLeaning: 2.2 }, stress: { flight: 2 }, defense: { withdrawal: 2.5 } },
    "Anxious - Over-explaining mengejar dialog",
    "Avoidant - Isolasi pemulihan bising",
    "Anxious-Avoidant-Fight",
    "Resolusi Instan vs Jeda Isolasi"
  ),
  createRelPair(
    "rel_4",
    "Mengevaluasi Kesetiaan",
    "Bagaimana caramu membuktikan kesetiaan emosi pasangamu?",
    "Aku mempercayainya secara penuh dari awal; aku memberi otonomi kemerdekaan ruang baginya tanpa perlu sibuk melayangkan intelijen pengawasan (Secure).",
    "Aku diam-diam mengamati gestur batinnya; menguji reaksi cemburunya, memperhatikan senyumnya pada orang asing, dan menunggu bukti afeksinya secara berkala (Anxious/Testing).",
    { relationship: { secureLeaning: 2.3 } },
    { relationship: { anxiousLeaning: 2.3, fearfulAvoidantLeaning: 1.5 }, defense: { emotionalTesting: 2.5, silentMonitoring: 2 } },
    "Secure - Kepercayaan fundamental",
    "Anxious/Fearful - Eksperimen pengujian emosional",
    "Secure-Testing",
    "Kepercayaan Fundamental vs Pengujian Emosional"
  ),

  // === Stress Response & Defense Mechanisms (rel_5 to rel_8) ===
  createRelPair(
    "rel_5",
    "Sikap Saat Dikritik Keras di Forum Kerja",
    "Ketika kinerjamu dinyatakan mengecewakan oleh direktur utama di depan rapat divisi akbar, bagaimana perisaimu memasang dindng pertahanan?",
    "Aku langsung melayangkan argumen rasional teoritis yang panjang; berjarak dingin melucuti muatan emosional kritik itu dengan kosa kata intelektual (Intellectualize).",
    "Aku memasang senyum manis, mengangguk menyetujui, dan meminta maaf lembut demi melunakkan amarah sang direktur agar situasi lekas tenang (Fawn/People-pleasing).",
    { stress: { intellectualize: 2.5 }, defense: { intellectualization: 2.5 } },
    { stress: { fawn: 2.5 }, defense: { peoplePleasing: 2.5 } },
    "Intellectualize - Detasemen rasional dingin",
    "Fawn - Penjinakan amarah melalui kepatuhan submisif",
    "Intellectualize-Fawn",
    "Rasionalisasi Kerangka vs Penjinakan Amarah",
    "medium"
  ),
  createRelPair(
    "rel_6",
    "Menanggapi Kegagalan Fatal Pribadi",
    "Di saat menyadari keputusan strategismu menuai kegagalan total yang merugikan keuangan keluargamu, apa yang dicengkeram kesadaranmu?",
    "Aku menyusun jadwal pembenahan yang ketat, mengurung diri melatih disiplin, dan menghukum diriku dalam kesunyian perfeksionisme tanpa ampun (Perfectionism).",
    "Aku menertawakan kecerobohan takdir tersebut; melemparkan humor sindiran jenaka mandiri untuk meredakan bobot penderitaan batiniah kami (Humor Deflection).",
    { stress: { control: 2.0 }, defense: { perfectionism: 2.5 } },
    { stress: { numb: 1.5 }, defense: { humorDeflection: 2.5 } },
    "Perfectionism - Pengokohan kendali batin ketat",
    "Humor Deflection - Relaksasi tekanan dengan kelakar",
    "Perfection-Humor",
    "Hukuman Disiplin vs Relaksasi Kelakar"
  ),
  createRelPair(
    "rel_7",
    "Menghadapi Kekecewaan atas Teman dekat",
    "Saat sahabat kawan karibmu tidak menghadiri pesta perayaan wisuda kelulusanmu karena ketiduran, apa getaran batinmu?",
    "Aku sangat marah duka mendalam; mengganggapnya sebagai pengkhianat tak berjiwa, segera mendevaluasi seluruh kepantasan pertemanannya (Devaluation).",
    "Aku segera mencari-cari rasionalisasi pembelaan baginya; membayangkan betapa payahnya jam tidurnya karena lelah membantu pamannya sakit (Idealization).",
    { defense: { devaluation: 2.5 }, stress: { fight: 1 } },
    { defense: { idealization: 2.5 }, stress: { fawn: 1 } },
    "Devaluation - Penurunan drastis nilai subyek",
    "Idealization - Pembungkusan noda dengan kesucian moral fiktif",
    "Devalue-Idealize",
    "Devaluasi Hubungan vs Rasionalisasi Pembelaan"
  ),
  createRelPair(
    "rel_8",
    "Resolusi Marah Publik",
    "Ketika dituduh mencuri ide program kerja milik divisi sebelah secara dusta, apa yang meletup otomatis dari tubuhmu?",
    "Aku menggebrak meja, menatap mata sang penuduh tajam, melakukan tuntutan konfrontasi langsung membongkar fakta saat itu juga (Fight).",
    "Aku menahan luapan emosiku demi kesantunan forum, menatap dingin tanpa ekspresi, lalu merencanakan penjelasan tertulis yang formal (Suppress/Freeze).",
    { stress: { fight: 2.5 }, defense: { confrontation: 2.5 } },
    { stress: { freeze: 2.0 }, defense: { emotionalSuppression: 2.5 } },
    "Fight - Agresi pembuktian hak berdaulat",
    "Suppress - Pembekuan emosional demi protokol etika",
    "Fight-Suppress",
    "Konfrontasi Agresif vs Pembekuan Emosional",
    "medium"
  )
];
export default questionPairsRelationship;
