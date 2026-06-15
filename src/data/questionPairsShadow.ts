import { QuestionPair } from "../types";

function createShadowPair(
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
    kind: "roleContrast",
    context: {
      theme,
      place: "Dynamic Context",
      relationship: "Interpersonal",
      pressureLevel: "medium",
      timeOrientation: "present",
      socialExposure: "semiPrivate",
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
    targetSignals: [axis, "role"],
    reliability: 0.95
  };
}

export const questionPairsShadow: QuestionPair[] = [
  // === Dominant vs Inferior (sh_1 to sh_6) ===
  createShadowPair(
    "sh_1",
    "Respons Pertama vs Tekanan Stres",
    "Ketika situasi berjalan sangat normal dan nyaman bagi dirimu, bagaimana keadaan pikiranmu secara spontan?",
    "Pikiranku selalu melompat jauh ke depan, membuat visi atau menganalisis pola tersembunyi yang membuatku tenang secara batin (Dominant Ni).",
    "Pikiranku tertuju sepenuhnya pada keadaan fisik rill: aku ingin bergerak lincah, melakukan eksplorasi indrawi secara instan, dan menikmati realitas apa adanya (Inferior Se).",
    { cognitive: { Ni: 2.5 }, stackRole: { dominant: 2.0 }, evidence: { patternReading: 2, futureProjection: 2, observeFirst: 1.5 } },
    { cognitive: { Se: 2.0 }, stackRole: { inferior: 2.0 }, evidence: { sensoryImmediacy: 2, bodyAwareness: 1.5, actionFirst: 1 } },
    "Ni Dominant - Visioner normal",
    "Se Inferior - Reaksi fisik darurat",
    "Ni-Se-Role",
    "Dominant Ni vs Inferior Se"
  ),
  createShadowPair(
    "sh_2",
    "Menghadapi Kritik Logika vs Perasaan",
    "Saat seseorang menuduh bahwa kerangka analisismu sangat keliru dan tidak masuk akal, apa ketakutan paling dalam yang timbul?",
    "Aku khawatir jika integritas nalar dan keaslian logika batiniahku terancam, lalu aku terjebak dalam putaran pikiran buntu yang melelahkan (Dominant Ti).",
    "Aku khawatir jika orang tersebut sebenarnya menolak diriku secara personal, membuat hubungan sosial kami hancur dan aku terasing dari kelompok (Inferior Fe).",
    { cognitive: { Ti: 2.5 }, stackRole: { dominant: 2.0 }, evidence: { internalLogicChecking: 2.5, analysisLoop: 2 } },
    { cognitive: { Fe: 2.0 }, stackRole: { inferior: 2.0 }, evidence: { socialHarmonyMonitoring: 2, rejectionSensitivity: 2.2 } },
    "Ti Dominant - Konsistensi analisis",
    "Fe Inferior - Ketakutan isolasi hubungan",
    "Ti-Fe-Role",
    "Dominant Ti vs Inferior Fe"
  ),
  createShadowPair(
    "sh_3",
    "Aksi Spontan vs Kehati-hatian Rutin",
    "Bagaimana caramu bertindak saat harus memulai langkah baru di situasi yang belum pernah kau lalui?",
    "Aku ingin segera melangkah, mengeksplorasi secara acak, dan menari di atas ketidakpastian tanpa rasa takut (Dominant Ne).",
    "Aku harus memantapkan dulu pemetaan kenangan lama, berkonsultasi dengan prosedur yang sudah terbukti aman selama ini agar tidak ada kecerobohan (Inferior Si).",
    { cognitive: { Ne: 2.5 }, stackRole: { dominant: 2.0 }, evidence: { possibilitySeeking: 2.2, noveltySeeking: 2 } },
    { cognitive: { Si: 2.0 }, stackRole: { inferior: 2.0 }, evidence: { memoryReferencing: 2.2, riskAvoidance: 2 } },
    "Ne Dominant - Inovasi eksploratif",
    "Si Inferior - Keamanan konservasi",
    "Ne-Si-Role",
    "Dominant Ne vs Inferior Si"
  ),
  createShadowPair(
    "sh_4",
    "Empati Murni vs Solusi Praktis Darurat",
    "Saat mendengar ada jeritan penderitaan emosional dari sahabat terdekatmu, apa reaksi otomatis pertama yang meluap dari jiwamu?",
    "Aku diam berselimut empati, melindungi kesucian rasanya, dan mengorbankan segalanya demi menemani tangisannya secara autentik (Dominant Fi).",
    "Aku ingin segera mencarikan solusi taktis, memecahkan masalah penyebab tangisnya, membuat langkah kerja nyata untuk membereskan situasi kacau itu (Inferior Te).",
    { cognitive: { Fi: 2.5 }, stackRole: { dominant: 2.0 }, evidence: { personalValueFiltering: 2.5, meaningSeeking: 1.5 } },
    { cognitive: { Te: 2.0 }, stackRole: { inferior: 2.0 }, evidence: { externalEfficiencySeeking: 2.2, practicalRepair: 2 } },
    "Fi Dominant - Aliansi emosional tulus",
    "Te Inferior - Tuntutan aksi pragmatis",
    "Fi-Te-Role",
    "Dominant Fi vs Inferior Te"
  ),
  createShadowPair(
    "sh_5",
    "Aturan Sosial vs Analisis Pemikiran Buntu",
    "Ketika suasana kelompok terasa sangat dingin dan mulai terjadi faksi-faksi permusuhan, apa peran yang paling alami ingin kau ambil?",
    "Aku maju menengahi, mencairkan emosi beku dengan candaan atau sapaan hangat, merangkul semua orang agar suasana kembali harmonis (Dominant Fe).",
    "Aku mengurung diri untuk menganalisis secara dingin dan mencari tahu letak kesalahan konseptual atau cacat logika dari pertikaian bodoh mereka itu (Inferior Ti).",
    { cognitive: { Fe: 2.5 }, stackRole: { dominant: 2.0 }, evidence: { socialHarmonyMonitoring: 2.5, appeasement: 1.5 } },
    { cognitive: { Ti: 2.0 }, stackRole: { inferior: 2.0 }, evidence: { internalLogicChecking: 2, analysisLoop: 2, withdrawal: 1.5 } },
    "Fe Dominant - Rekonsiliasi sosial",
    "Ti Inferior - Isolasi dekonstruktif",
    "Fe-Ti-Role",
    "Dominant Fe vs Inferior Ti"
  ),
  createShadowPair(
    "sh_6",
    "Pemimpin Operasional vs Kerentanan Emosional",
    "Saat memegang kendali atas hasil besar sebuah tim, bagaimana caramu bertindak menghadapi kegagalan kerja?",
    "Aku segera melabrak rintangan, menata ulang matriks tugas, menuntut akuntabilitas tegas, dan mendikte langkah kemenangan taktis (Dominant Te).",
    "Aku bisa tiba-tiba menjadi sangat sensitif secara emosional, merasa sedih secara batiniah, meragukan integritas jiwaku sendiri, dan merasa asing (Inferior Fi).",
    { cognitive: { Te: 2.5 }, stackRole: { dominant: 2.0 }, evidence: { externalEfficiencySeeking: 2.5, autonomyProtection: 1 } },
    { cognitive: { Fi: 2.0 }, stackRole: { inferior: 2.0 }, evidence: { personalValueFiltering: 2, withdrawal: 1.5, selfBlame: 1.5 } },
    "Te Dominant - Otoritas taktis prima",
    "Fi Inferior - Sentimentalitas batin Sunyi",
    "Te-Fi-Role",
    "Dominant Te vs Inferior Fi"
  ),

  // === Auxiliary vs Tertiary (sh_7 to sh_12) ===
  createShadowPair(
    "sh_7",
    "Mengasuh Orang lain vs Ruang Hobi/Bermain",
    "Dalam situasi santai, peran mana yang paling membuatmu merasa nyaman untuk mengekspresikan diri?",
    "Membimbing, menjelaskan konsep pelan-pelan kepada orang lain, atau memediasi perbedaan agar orang-orang di sekitarku berkembang (Auxiliary Fe/Te).",
    "Menyendiri bermain hobi favoritku, mengutak-atik sistem mainan, memotret detail estetik, atau berfantasi tanpa harus memikirkan tanggung jawab mengasuh orang lain (Tertiary Ti/Fi/Se/Ne).",
    { stackRole: { auxiliary: 2.0 }, evidence: { socialHarmonyMonitoring: 1.5, overExplaining: 1.5 } },
    { stackRole: { tertiary: 2.0 }, evidence: { noveltySeeking: 2, comfortSeeking: 1.5 } },
    "Auxiliary - Pengasuh bertanggung jawab",
    "Tertiary - Anak kecil yang playful",
    "Aux-Tert-Role",
    "Auxiliary vs Tertiary"
  ),
  createShadowPair(
    "sh_8",
    "Logika Pendamping vs Seni Menikmati Hidup",
    "Saat dirimu dimintai bantuan oleh seseorang yang merasa tersesat dalam hidup, apa modal bantuan utama yang kau siapkan?",
    "Analisis logis yang teratur, meluruskan kekeliruan berpikir mereka, membongkar argumen yang mandek denga penalaran objektif (Auxiliary Ti).",
    "Mengajaknya jalan-jalan, menikmati keindahan alam rill, mencicipi es krim enak, tertawa lepas menikmati kehangatan fisik duniawi saat ini (Tertiary Se).",
    { cognitive: { Ti: 2.0 }, stackRole: { auxiliary: 2.0 }, evidence: { internalLogicChecking: 2, overExplaining: 1 } },
    { cognitive: { Se: 2.0 }, stackRole: { tertiary: 2.0 }, evidence: { sensoryImmediacy: 2, reliefSeeking: 1.5 } },
    "Ti Auxiliary - Pembimbing rasional teratur",
    "Se Tertiary - Rekreasi sensoris santai",
    "Ti-Se-Role",
    "Auxiliary Ti vs Tertiary Se"
  ),
  createShadowPair(
    "sh_9",
    "Merangkul Rasa Damai vs Mengejar Inovasi Nyentrik",
    "Bantuan seperti apa yang paling nyaman kau tawarkan sebagai seorang sahabat dekat?",
    "Sentuhan kasih sayang yang lembut, merapikan lingkungannya agar aman nyaman, mengingat kebiasaan kecil kesukaannya dengan presisi (Auxiliary Si/Fe).",
    "Sumbangsih ide nakal yang gila-gilaan, menyarankan hobi nyentrik, menjahili pelan dengan analogi aneh untuk memancing senyumnya (Tertiary Ne).",
    { cognitive: { Si: 1.8, Fe: 1.0 }, stackRole: { auxiliary: 2.0 }, evidence: { memoryReferencing: 1.5, comfortSeeking: 1.5 } },
    { cognitive: { Ne: 2.0 }, stackRole: { tertiary: 2.0 }, evidence: { possibilitySeeking: 1.8, noveltySeeking: 2 } },
    "Si/Fe Auxiliary - Pendamping protektif",
    "Ne Tertiary - Penghibur kreatif jahil",
    "Si-Ne-Role",
    "Auxiliary Si vs Tertiary Ne"
  ),
  createShadowPair(
    "sh_10",
    "Arah Visi Jangka Panjang vs Detail Klasik Memori",
    "mana yang lebih sering mewarnai caramu bertukar pikiran dengan kawan sejawatmu?",
    "Membimbing mereka menangkap visi abstrak ke mana arah program pembangunan ini akan bermuara 5 tahun lagi (Auxiliary Ni).",
    "Bernostalgia membicarakan buku harian masa kecil kami, memutar musik klasik yang sama berulang-ulang, dan merawat koleksi jadul (Tertiary Si).",
    { cognitive: { Ni: 2.0 }, stackRole: { auxiliary: 2.0 }, evidence: { futureProjection: 2, patternReading: 1.5 } },
    { cognitive: { Si: 2.0 }, stackRole: { tertiary: 2.0 }, evidence: { memoryReferencing: 2, pastComparison: 1.5 } },
    "Ni Auxiliary - Navigator masa depan",
    "Si Tertiary - Kolektor kenangan estetis",
    "Ni-Si-Role",
    "Auxiliary Ni vs Tertiary Si"
  ),
  createShadowPair(
    "sh_11",
    "Kebijakan Sosial vs Rasa Keindahan Sunyi",
    "Di dalam relasi asmara atau persahabatan intim, apa kontribusi terkuat yang kau berikan?",
    "Mengomunikasikan kejelasan peran, menjaga agar tata tertib komunikasi berjalan tertib demi kelangsungan komitmen jangka panjang (Auxiliary Te/Fe).",
    "Menyimpan puisi-puisi sunyi rahasia tentang dirinya, bernyanyi dengan penghayatan emosi murni berdua, dan menghargai orisinalitas perasaannya (Tertiary Fi).",
    { stackRole: { auxiliary: 1.5 }, evidence: { orderSeeking: 1.5 } },
    { cognitive: { Fi: 2.0 }, stackRole: { tertiary: 2.0 }, evidence: { personalValueFiltering: 1.8, emotionalExpression: 1.5 } },
    "Te/Fe Auxiliary - Arsitek komitmen struktur",
    "Fi Tertiary - Penjaga keindahan rasa rahasia",
    "Fi-Tert-Role",
    "Auxiliary vs Tertiary Fi"
  ),
  createShadowPair(
    "sh_12",
    "Sistem Kerja Taktis vs Kepolosan Bermain Kreatif",
    "Saat baru memenangkan tugas pencapaian besar dalam hidup, bagaimana caramu merayakannya?",
    "Mengevaluasi efisiensi langkah kerja kemarin, menyusun indeks perbaikan operasional, dan merencanakan target esok dengan lebih garang (Auxiliary Te).",
    "Menggambar santai secara bebas, merakit robot mainan Lego, memainkan instrumen musik dengan gaya aneh tanpa ada target kompetisi (Tertiary Ne/Ti).",
    { cognitive: { Te: 2.0 }, stackRole: { auxiliary: 2.0 }, evidence: { externalEfficiencySeeking: 2, actionFirst: 1 } },
    { stackRole: { tertiary: 2.0 }, evidence: { noveltySeeking: 1.5, possibilitySeeking: 1.5 } },
    "Te Auxiliary - Perencana ekspansi taktis",
    "Tertiary - Jiwa polos bermain bebas",
    "Te-Role-Tert",
    "Auxiliary Te vs Tertiary"
  ),

  // === Conscious vs Unconscious Shadow (sh_13 to sh_24: Opposing, Critical, Trickster, Demon) ===
  createShadowPair(
    "sh_13",
    "Sikap saat Ditantang (Opposing Role)",
    "Saat seseorang dengan kekuasaan besar sengaja menghadang jalanmu atau meragukan kredibilitas visi utamamu, apa respons barumu?",
    "Aku tetap menjelaskan pemikiran dan argumenku secara dewasa, mencoba mencari titik kesepahaman yang logis (Normal/Conscious).",
    "Aku langsung memasang perisai batiniah yang tebal, membantah keras tanpa kompromi, menjadi sangat keras kepala, dan menganggap mereka sebagai ancaman bodoh (Opposing Role).",
    { stackRole: { dominant: 1.5, auxiliary: 1.5 }, evidence: { overExplaining: 1.5 } },
    { stackRole: { opposing: 2.5 }, evidence: { boundarySetting: 2.5, autonomyProtection: 2, aggressionResponse: 1.5 } },
    "Conscious - Upaya dialogis rasional",
    "Opposing - Pertahanan keras kepala instingtif",
    "Opposing-Role",
    "Conscious vs Opposing Role"
  ),
  createShadowPair(
    "sh_14",
    "Suara Kritik Batin (Critical Parent Role)",
    "Saat kau melakukan kesalahan kecil di depan umum, bagaimana suara di dalam kepalamu menghakimimu?",
    "\"Tidak apa-apa, semua orang bisa salah, aku tinggal mengevaluasi letak kekurangannya dan belajar dari sana.\" (Sikap dewasa normal).",
    "\"Kau sangat konyol, munafik, dan teledor! Kenapa kau tidak bisa bertindak sempurna? Kau selalu mengecewakan ekspektasi luhur!\" (Critical Parent Role).",
    { stackRole: { dominant: 1.0, auxiliary: 1.0 }, evidence: { ambiguityTolerance: 1.5 } },
    { stackRole: { critical: 2.5 }, evidence: { selfBlame: 2.5, orderSeeking: 1.5 } },
    "Conscious - Penerimaan dewasa",
    "Critical Parent - Penghakiman batin yang kejam",
    "Critical-Parent-Role",
    "Conscious vs Critical Parent",
    "extreme"
  ),
  createShadowPair(
    "sh_15",
    "Sikap Menghakimi Orang Lain (Critical Parent)",
    "Dalam situasi apa kau biasanya paling sering meluapkan kemarahan kata-kata tajam kepada orang lain?",
    "Saat mereka melanggar janji operasional secara nyata, dan aku hanya menegur mereka demi efisiensi hasil kerja.",
    "Saat mereka bertindak ceroboh secara moral, di mana aku melempar kritik tajam menusuk untuk menunjukkan seberapa rendah standar etika hidup mereka (Critical Parent).",
    { cognitive: { Te: 1.5 }, evidence: { externalEfficiencySeeking: 1.5 } },
    { stackRole: { critical: 2.5 }, evidence: { boundarySetting: 2, aggressionResponse: 2 } },
    "Conscious - Koreksi teknis operasional",
    "Critical Parent - Penghakiman moral pedas destruktif",
    "Critical-Role-Opp",
    "Conscious Te vs Critical Parent"
  ),
  createShadowPair(
    "sh_16",
    "Kebutuhan Validasi versus Trickster (Blindspot)",
    "Ketika kau mencoba mengemudikan komunikasi sosial di kelompok pertemanan baru, apa yang sering kali luput dari kalkendasimu?",
    "Aku menyadari betul getaran emosi kelompok dan tahu persis kapan harus menyesuaikan ekspresiku agar semua orang merasa dihargai.",
    "Aku sering kali buta terhadap aturan sosial tidak tertulis, salah membaca ketulusan wajah orang, atau bingung menempatkan kadar keakraban (Trickster Role).",
    { cognitive: { Fe: 2.0 }, evidence: { socialHarmonyMonitoring: 2 } },
    { stackRole: { trickster: 2.5 }, evidence: { withdrawal: 1.5, rejectionSensitivity: 1.5 } },
    "Conscious Fe - Navigasi sosial fasih",
    "Trickster Fe - Kebingungan navigasi etika sosial",
    "Fe-Trickster-Role",
    "Conscious Fe vs Trickster Fe"
  ),
  createShadowPair(
    "sh_17",
    "Analisis Logika versus Trickster Pemikiran",
    "Saat harus merakit atau menganalisis kerangka logika teknis yang sangat presisi, apa hambatan batin terbesarmu?",
    "Aku merasa tertantang, kepalaku bekerja sangat nikmat mengurai keaslian arsitektur pemikiran di balik alat itu.",
    "Aku merasa sangat pusing dan enggan menguras energi batin; aku sering salah menyusun jalinan premis sebab-akibat yang akurat secara sistem (Trickster Ti).",
    { cognitive: { Ti: 2.2 }, evidence: { internalLogicChecking: 2 } },
    { stackRole: { trickster: 2.5 }, evidence: { withdrawal: 2 } },
    "Conscious Ti - Kemandirian berlogika",
    "Trickster Ti - Keengganan/Kebutaan struktur logika presisi",
    "Ti-Trickster-Role",
    "Conscious Ti vs Trickster Ti"
  ),
  createShadowPair(
    "sh_18",
    "Rencana Cadangan vs Trickster Spontanitas",
    "Saat segala alternatif ide kreatifmu yang luar biasa ternyata menemui jalan buntu total di realitas lapangan, bagaimanakah respons kognitifmu?",
    "Aku langsung melahirkan gagasan alternatif gila lainnya dari udara kosong demi melompati rintangan (Normal Ne).",
    "Aku menjadi sangat kebingungan, terjebak dalam delusi opsi semu, atau memikirkan ratusan risiko fiktif yang membuatku lumpuh bertindak (Trickster Ne).",
    { cognitive: { Ne: 2.0 }, evidence: { possibilitySeeking: 2 } },
    { stackRole: { trickster: 2.5 }, evidence: { analysisLoop: 2.5, withdrawal: 1.5 } },
    "Conscious Ne - Inovasi konstan",
    "Trickster Ne - Kelumpuhan opsi fiktif",
    "Ne-Trickster-Role",
    "Conscious Ne vs Trickster Ne"
  ),
  createShadowPair(
    "sh_19",
    "Demon Role (Transformative) saat Krisis Besar",
    "Di bawah tekanan badai krisis kehidupan yang sangat hebat (seperti pengkhianatan atau kehancuran finansial total), apa yang terjadi pada kepribadianmu?",
    "Aku tetap berpegang teguh pada cara pandangku, mencoba bertahan dengan menguatkan disiplin kerja normatitku (Resilensi sadar).",
    "Kepribadianku seolah terbalik total; aku menjadi sosok yang teramat dingin, kejam, atau melakukan ledakan emosional ekstrem yang ingin menghancurkan segalanya (Demon/Transformative).",
    { stackRole: { dominant: 1.0, auxiliary: 1.0 }, evidence: { certaintySeeking: 1.5 } },
    { stackRole: { transformative: 3.0 }, evidence: { aggressionResponse: 2.5, emotionalExpression: 2, withdrawal: 1.5 } },
    "Conscious - Kegigihan normal stabil",
    "Demon Role - Transformasi ekstrem merusak",
    "Demon-Role-Crisis",
    "Conscious vs Demon Role",
    "extreme"
  ),
  createShadowPair(
    "sh_20",
    "Demon Ni (Pikiran Gelap Bawah Sadar)",
    "Saat stres berat menguasai pikiranmu berhari-hari, visual seperti apa yang sering kali membayangi benakmu?",
    "Visual tentang data-data rill kesalahan yang kubuat di masa lalu, meratapi betapa buruknya performaku (Inferior Si/Se).",
    "Visual tentang kiamat hidup, firasat buruk yang teramat pekat seolah takdir masa depanku sudah tertutup rapat dan terkunci ke arah penderitaan (Demon Ni).",
    { cognitive: { Si: 1.5 }, evidence: { memoryReferencing: 1.5, pastComparison: 1.5 } },
    { cognitive: { Ni: 2.0 }, stackRole: { transformative: 2.5 }, evidence: { futureProjection: 2, patternReading: 1.5 } },
    "Conscious - Penyesalan empiris",
    "Demon Ni - Ramalan malapetaka takdir mutlak",
    "Ni-Demon-Role",
    "Conscious / Inferior vs Demon Ni"
  ),
  createShadowPair(
    "sh_21",
    "Demon Fe (Kehancuran Hubungan Publik)",
    "Saat kau merasa dirimu telah disakiti sedemikian rupa oleh lingkaran sosialmu, takti defensif apa yang paling ekstrem kau lancarkan?",
    "Aku diam bersabar, menarik diri pelan-pelan demi melindungi ketenangan batin jiwaku sendiri (Conscious Wiithdrawal).",
    "Aku berniat merusak reputasi mereka secara sistematis, mengungkap aib rahasia mereka di forum publik, dan membakar jembatan pertemanan agar hancur lebur (Demon Fe).",
    { evidence: { withdrawal: 2, silentMonitoring: 1.5 } },
    { cognitive: { Fe: 2.0 }, stackRole: { transformative: 2.5 }, evidence: { aggressionResponse: 2.5, imageManagement: -1 } },
    "Fi Conscious - Penarikan diri suci",
    "Demon Fe - Pembakaran martabat sosial kolektif",
    "Fe-Demon-Role",
    "Conscious Fi/Ti vs Demon Fe"
  ),
  createShadowPair(
    "sh_22",
    "Demon Te (Kediktatoran yang Kejam)",
    "Ketika kekacauan situasi melanda hidupmu secara absolut dan tak terelakkan, ledakan perilaku seperti apa yang akhirnya keluar?",
    "Aku menangis sejadi-jadinya, meratapi nasib buruk secara emosional di kamar terkunci (Conscious Fi).",
    "Aku tiba-tiba menjadi sersosok diktator dingin yang menggebrak meja, mengatur paksa setiap orang terdekatku, dan berteriak menghukum kelemahan mereka (Demon Te).",
    { cognitive: { Fi: 2.0 }, evidence: { emotionalExpression: 2, withdrawal: 1.5 } },
    { cognitive: { Te: 2.0 }, stackRole: { transformative: 2.5 }, evidence: { aggressionResponse: 2.5, controlSeeking: 2.5 } },
    "Fi Conscious - Luapan kepedihan rasa",
    "Demon Te - Tirani penertiban paksa",
    "Te-Demon-Role",
    "Conscious Fi vs Demon Te"
  ),
  createShadowPair(
    "sh_23",
    "Demon Si (Kerusakan Somatis Tubuh)",
    "Bagaimana bentuk degradasi fisik terberatmu saat kau mengalami patah hati atau depresi berat?",
    "Aku melarikan diri pada aktivitas melamun berhari-hari, memikirkan makna filsafat kehidupan yang tiada ujung (Conscious Ni/Fi).",
    "Aku mogok makan, mengabaikan higienitas tubuh total, menderita insomnia akut, atau mengalami sindrom nyeri somatis fisik yang parah (Demon Si).",
    { evidence: { withdrawal: 2, analysisLoop: 1.5 } },
    { cognitive: { Si: 2.0 }, stackRole: { transformative: 2.5 }, evidence: { bodyAwareness: -2, memoryReferencing: 1.5 } },
    "Ni/Fi Conscious - Eskapisme konseptual murni",
    "Demon Si - Penelantaran somatis fisik destruktif",
    "Si-Demon-Role",
    "Conscious vs Demon Si"
  ),
  createShadowPair(
    "sh_24",
    "Demon Se (Kebutuhan Melukai Diri Sensorik)",
    "Saat batinmu mengalami kehampaan spiritual yang teramat pekat, jalan pintas berbahaya apa yang terkadang membisikimu?",
    "Menyalahkan kelalaian moral diriku, mengulang-ulang memori penyesalan di kepala (Critical Parent / Stress).",
    "Melakukan tindakan nekat berisiko fisik ekstrem: mengebut di jalan raya, meminum alkohol dosis tinggi, atau melukai kulit fisik demi merasakan 'sensasi hidup' (Demon Se).",
    { evidence: { selfBlame: 2, memoryReferencing: 1.5 } },
    { cognitive: { Se: 2.0 }, stackRole: { transformative: 2.5 }, evidence: { sensoryImmediacy: 2.5, riskTaking: 3 } },
    "Si Conscious - Inkubasi penyesalan duka",
    "Demon Se - Agresi taktil fisik destruktif",
    "Se-Demon-Role",
    "Conscious vs Demon Se",
    "extreme"
  )
];
export default questionPairsShadow;
