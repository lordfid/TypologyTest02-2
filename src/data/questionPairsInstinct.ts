import { QuestionPair } from "../types";

function createInstinctPair(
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
    kind: "traitContrast",
    context: {
      theme,
      place: "Social Arena",
      relationship: "Group",
      pressureLevel: "medium",
      timeOrientation: "present",
      socialExposure: "public",
      emotionalCharge: "medium"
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
    targetSignals: [axis, "instinct"],
    reliability: 0.95
  };
}

export const questionPairsInstinct: QuestionPair[] = [
  // === sp vs sx (ins_1 to ins_4) ===
  createInstinctPair(
    "ins_1",
    "Fokus Ruang Pesta / Pertemuan",
    "Saat hadir ke pesta pernikahan mewah kawan kerjamu, ke mana perhatian tak sadarmu pertama kali menuntun langkahmu?",
    "Ke bar makanan lezat, mencari posisi kursi yang nyaman, meraba suhu ruangan AC agar pas, dan menjamin rute pulang aman (sp).",
    "Ke sosok menawan yang getaran energinya paling memikat, ingin memulai kontak mata intens, mengobrol intim mendalam satu-lawan-satu (sx).",
    { instinct: { sp: 2.5 }, evidence: { bodyAwareness: 2, comfortSeeking: 2.5 } },
    { instinct: { sx: 2.5 }, evidence: { intensitySeeking: 2.5, intimacySeeking: 2 } },
    "sp - Mencari kenyamanan fisik dan kesiapan logistik",
    "sx - Mencari magnetisme instan dan kedalaman afeksi",
    "sp-sx",
    "Kenyamanan Fisikal vs Magnetisme Kedalaman"
  ),
  createInstinctPair(
    "ins_2",
    "Menakar Penggunaan Anggaran Keuangan",
    "Ketika menerima dana bonus tahunan dalam jumlah lumayan besar, apa impian penggunaan dana itu?",
    "Mempertebal tabungan darurat, membayar premi asuransi kesehatan, merenovasi kenyamanan kamar tidur rumahku (sp).",
    "Membeli perjalanan liburan ekstrem penuh petualangan mendebarkan bersama sosok pilihan, atau menghadiri konser musik artistik intim (sx).",
    { instinct: { sp: 2.5 }, evidence: { riskAvoidance: 2, comfortSeeking: 2 } },
    { instinct: { sx: 2.5 }, evidence: { intensitySeeking: 2.2, riskTaking: 2 } },
    "sp - Pengokohan benteng stabilitas materi",
    "sx - Pembelian pengalaman intensitas regeneratif",
    "sp-sx-Budget",
    "Benteng Stabilitas vs Pengalaman Regeneratif"
  ),
  createInstinctPair(
    "ins_3",
    "Gaya Menjaga Kebugaran Tubuh",
    "Apa arti kesehatan badan bagi dirimu?",
    "Perisai survival utama; aku berolahraga makan bernutrisi agar terhindar dari penyakit berbahaya dan menjamin umur panjang (sp).",
    "Sumber daya gairah; aku berolahraga agar badanku terasa kencang, indah secara seksual, memilik daya tarik magnetis yang dinamis (sx).",
    { instinct: { sp: 2.3 }, evidence: { bodyAwareness: 2.5, riskAvoidance: 2 } },
    { instinct: { sx: 2.3 }, evidence: { bodyAwareness: 1.5, imageManagement: 2 } },
    "sp - Perlindungan kelangsungan hidup",
    "sx - Peningkatan magnetisme fisik",
    "sp-sx-Health",
    "Proteksi Umur Panjang vs Daya Tarik Magnetik"
  ),
  createInstinctPair(
    "ins_4",
    "Gaya Menghias Ruang Pribadi",
    "Konsep interior rumah seperti apa yang paling menenangkan jiwamu?",
    "Rumah yang hangat, kasurnya tebal nyaman, dapur lengkap penuh bahan makanan berkualitas, dan aman terkunci dari dunia luar (sp).",
    "Rumah yang memiliki tata gaya puitis, pencahayaan temaram romantis yang merangsang mood, seni dekorasi yang menceritakan chemistry jiwa kami (sx).",
    { instinct: { sp: 2.2 }, evidence: { comfortSeeking: 2.5 } },
    { instinct: { sx: 2.2 }, evidence: { intimacySeeking: 2, symbolicMeaning: 1.5 } },
    "sp - Kenyamanan fisik lengkap",
    "sx - Alkimia energi romantis",
    "sp-sx-Home",
    "Fungsionalitas Fisik vs Alkimia Energi Romantis",
    "medium"
  ),

  // === sx vs so (ins_5 to ins_8) ===
  createInstinctPair(
    "ins_5",
    "Hubungan Relasional Ideal",
    "jenis ikatan interpersonal seperti apa yang paling membuat jiwamu merasa tercukupi?",
    "Sebuah belahan jiwa tunggal di mana dinding ego kami runtuh sepenuhnya, menghasilkan chemistry obsesif yang terus meledak transformatif (sx).",
    "Sebuah komunitas hangat di mana aku dihargai, memiliki peran sosial yang diakui, berkontribusi demi kemakmuran kelompok kami (so).",
    { instinct: { sx: 2.5 }, evidence: { intimacySeeking: 2.5, intensitySeeking: 2 } },
    { instinct: { so: 2.5 }, evidence: { belongingSeeking: 2.5, statusAwareness: 2 } },
    "sx - Aliansi dua jiwa obsesif transenden",
    "so - Integrasi peran komunitas kolektif",
    "sx-so",
    "Peleburan Dua Jiwa vs Integrasi Peran Komunitas"
  ),
  createInstinctPair(
    "ins_6",
    "Mendengar Kabar Teman / Gosip",
    "Saat mengobrol santai bersama kawan karib mengenai perkembangan pergaulan, apa yang menarik minat perhatianmu?",
    "Siapa jatuh cinta pada siapa, gejolak chemistry rahasia mereka, ketegangan perselingkuhan, atau patah hati yang emosional (sx).",
    "Alur kekuasaan kelompok; siapa memegang kepemimpinan karir sekarang, dinamika pengaruh sosial, gengsi, dan restu komunitas (so).",
    { instinct: { sx: 2.3 }, evidence: { intensitySeeking: 2, intimacySeeking: 1.5 } },
    { instinct: { so: 2.3 }, evidence: { statusAwareness: 2, socialHarmonyMonitoring: 2 } },
    "sx - Dramaturgi cinta batiniah intim",
    "so - Pemetaan geopolitik reputasi kelompok",
    "sx-so-Chat",
    "Dramaturgi Intim vs Geopolitik Reputasi"
  ),
  createInstinctPair(
    "ins_7",
    "Sikap saat Mengikuti Forum Baru",
    "Ketika duduk bersama di ruang bundar pelatihan keprofesian yang ramai, apa yang kau analisis di kepalamu?",
    "Aku memperhatikan seserang yang pembawaannya paling menarik magnetis, ingin menduduki kursi dekatnya demi obrolan intim saat rehat (sx).",
    "Aku mengindeks seluruh struktur hierarki ruangan; siapa narasumber utamanya, siapa tokoh populer, posisi mana yang memberiku visibilitas jaringan (so).",
    { instinct: { sx: 2.2 }, evidence: { intimacySeeking: 2 } },
    { instinct: { so: 2.3 }, evidence: { statusAwareness: 2.5, socialHarmonyMonitoring: 1.5 } },
    "sx - Deteksi kecocokan kimiawi personal",
    "so - Penaksiran posisi jaringan fungsional",
    "sx-so-Forum",
    "Kecocokan Kimiawi vs Posisi Jaringan"
  ),
  createInstinctPair(
    "ins_8",
    "Dilema Penggunaan Waktu Luang",
    "Di hari libur akhir pekan pasca minggu kerja yang berat, ke mana energimu menuntun tubuhmu?",
    "Mendatangi makam sunyi pemakaman kuno bercerita mistis, atau melukis dengan goresan warna emosi intens bersama selingkuhanku (sx).",
    "Mengatur pertemuan reuni angkatan sekolah, menghadiri aksi solidaritas sosial, atau mengemudikan kerja bakti komunitas RT tempatku bergaul (so).",
    { instinct: { sx: 2.2 }, evidence: { intensitySeeking: 2.2 } },
    { instinct: { so: 2.4 }, evidence: { belongingSeeking: 2.5, dutyFirst: 1.5 } },
    "sx - Eksplorasi intensitas marginal soliter/duet",
    "so - Pelapisan kekuatan jaringan afiliasi sipil",
    "sx-so-Weekend",
    "Duet Intensitas vs Afiliasi Sipil",
    "medium"
  ),

  // === so vs sp (ins_9 to ins_12) ===
  createInstinctPair(
    "ins_9",
    "Fokus Rasa Aman Keseharian",
    "Di dalam mengarungi ombak kehidupan masyarakat urban yang keras saat ini, penopang kesejahteraan mana yang paling kau utamakan?",
    "Status kedudukan sosialku; keanggotaan klub bergengsi, jejaring koneksi relasi menteri, dan dihormati reputasi ketokohanku (so).",
    "Status tabungan daruratku; kepemilikan aset rill bersertifikat tanah rumah, jaminan asuransi, kulkas penuh bahan sayur mayur (sp).",
    { instinct: { so: 2.5 }, evidence: { statusAwareness: 2.5, belongingSeeking: 2 } },
    { instinct: { sp: 2.5 }, evidence: { comfortSeeking: 2.5, riskAvoidance: 2 } },
    "so - Asuransi relasional ketokohan",
    "sp - Asuransi logistik material rill",
    "so-sp",
    "Perlindungan Jejaring vs Perlindungan Material"
  ),
  createInstinctPair(
    "ins_10",
    "Memilih Menu Acara Bersama",
    "Saat didaulat memilih katering konsumsi untuk rapat akbar perkumpulan RT tempatmu bermukim, apa prioritas keputusanmu?",
    "Aku memesan hidangan yang representatif secara tata krama sosial, disukai standar mayoritas, bermerek terhormat demi prestise rapat RT (so).",
    "Aku memesan makanan organik yang terjamin higienitasnya bebas zat kimia, lezat mengenyangkan perut secara nutrisi demi kesehatan batin kami (sp).",
    { instinct: { so: 2.3 }, evidence: { statusAwareness: 2, socialHarmonyMonitoring: 2 } },
    { instinct: { sp: 2.3 }, evidence: { bodyAwareness: 2.2, comfortSeeking: 2 } },
    "so - Etiket kelayakan nama rupa",
    "sp - Kualitas asupan somatik instingtif",
    "so-sp-Food",
    "Kelayakan Gengsi vs Kualitas Asupan Somatis"
  ),
  createInstinctPair(
    "ins_11",
    "Membakar Energi Kebisingan",
    "Bagaimana caramu melepaskan kepenatan sehabis menderita stres kerja bertubi-tubi?",
    "Menghubungi banyak kawan lama, mengorganisir forum curhat massal sambil karaoke bernyanyi lepas di lingkar pertemanan (so).",
    "Mandi air hangat berendam garam esensial di kamar mandi terkunci, meminum teh herbal penenang otot, lalu tidur nyenyak 10 jam penuh (sp).",
    { instinct: { so: 2.3 }, evidence: { belongingSeeking: 2.2 } },
    { instinct: { sp: 2.4 }, evidence: { comfortSeeking: 2.5, bodyAwareness: 2 } },
    "so - Eksorsisme kelelahan lewat katarsis afinitas sipil",
    "sp - Pemulihan sel tubuh lewat isolasi somatis",
    "so-sp-Stress",
    "Koneksi Sosial Rekreatif vs Pemulihan Somatis"
  ),
  createInstinctPair(
    "ins_12",
    "Memilih Pekerjaan / Karir Baru",
    "Saat menimbang dua tawaran kontrak kerja baru dengan nominal upah yang persis seimbang, kriteria penentu mana yang kau pilih?",
    "Aku memilih perusahaan dengan nama besar yang memberiku jabatan prestisius berpotensi membangun jejaring pengaruh sosial luas (so).",
    "Aku memilih perusahaan yang jam kerjanya santai fleksibel, jatah asuransi kesehatan lengkap, beban kerjanya tidak merusak fungsi metabolism tubuhku (sp).",
    { instinct: { so: 2.4 }, evidence: { statusAwareness: 2.5, belongingSeeking: 1.5 } },
    { instinct: { sp: 2.4 }, evidence: { comfortSeeking: 2.5, bodyAwareness: 2 } },
    "so - Gawai gengsi ekspansi kehormatan publik",
    "sp - Kontrak asuransi keselamatan biologis",
    "so-sp-Work",
    "Gengsi Kehormatan Publik vs Keselamatan Biologis",
    "medium"
  )
];
export default questionPairsInstinct;
