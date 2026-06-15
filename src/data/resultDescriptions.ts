export interface MBTIPicture {
  title: string;
  tagline: string;
  focus: string;
  lightDescription: string;
  shadowDescription: string;
  developmentSaran: string;
}

export const mbtiDescriptions: Record<string, MBTIPicture> = {
  INTJ: {
    title: "Sang Navigator Visi Sunyi",
    tagline: "Merakit rute takdir abstrak dengan ketajaman arsitektur nalar.",
    focus: "Visi Esensial + Strategi Efisiensi + Penjagaan Nilai personal + Realisme Taktil",
    lightDescription: "Dirimu adalah navigator ulung yang sanggup berdiri di ketinggian sunyi mengamati pola arah peradaban masa depan. Kombinasi imajinasi subyektif yang konvergen dan ketajaman nalar praktis membuatmu sanggup merakit rute eksekusi yang elegan nan efisien.",
    shadowDescription: "Ketika stres melanda, ketakutan bawah sadarmu (Se Inferior) memaksamu menjadi kaku pada detail rill seketika, terobsesi dengan fakta lingkungan sekitar, atau melakukan eskapisme somatis yang melelahkan fisik.",
    developmentSaran: "Belajarlah berbagi kelonggaran waktu terhadap ketidaksempurnaan realitas; integrasikan keanggunan seni menikmati detik ini tanpa melulu mencemaskan muara takdir esok hari."
  },
  INFJ: {
    title: "Sang Penjaga Lentera Batin",
    tagline: "Membaca getaran sanubari insani demi keselarasan transenden.",
    focus: "Introspeksi Esensi + Penyelarasan Rasa + Kejernihan Nalar + Imersi Sensorik",
    lightDescription: "Jiwa luhur yang dianugerahi radar batiniah yang tajam meramalkan potensi takdir sesama manusia. Dirimu mengawinkan visi batin yang sunyi dengan diplomasi kehangatan sosial yang santun, menjadikanmu mercusuar keadilan empati.",
    shadowDescription: "Di bawah tekanan berat, dirimu bisa tiba-tiba terjebak dalam desakan refleks fisik yang impulsif, menimbun konsumsi makanan manis, memanjakan mata, atau mengabaikan duka spiritual kognitif.",
    developmentSaran: "Suarakan batasan otonomi pribadimu dengan tegas; kau tidak wajib membakar dirimu menjadi lilin penenang suasana jika hal itu membunuh kesucian jiwamu sendiri."
  },
  ENTJ: {
    title: "Sang Panglima Takdir Sistemik",
    tagline: "Menata struktur imperium prestasi lewat efisiensi komparatif.",
    focus: "Efisiensi Praktis + Visi Strategis + Imersi Refleks + Perlindungan Nilai",
    lightDescription: "Pemimpin visioner yang mahir mengeksekusi visi konseptual menjadi struktur kinerja yang beroperasi taktis. Ketegasan nalar eksternalmu sanggup merapikan kekacauan birokrasi, menggalang akuntabilitas kerja, dan membawa kelompok meraih kejayaan.",
    shadowDescription: "Saat pertahanan egomu retak didera kegagalan bertubi, dirimu bisa runtuh menjadi rapuh melankolis, mengurung diri meratapi luka nurani yang sunyi, dan merasa tak berguna.",
    developmentSaran: "Sediakan ruang jeda bagi detak jantung sesamamu; tidak semua pencapaian diukur dari angka statistik produktivitas materi."
  },
  ENFJ: {
    title: "Sang Harpa Jiwa Komunitas",
    tagline: "Mengorkestrasi getaran nurani kelompok demi kebersamaan luhur.",
    focus: "Diplomasi Sosial + Visi Esensial + Refleks Kinetik + Akurasi Nalar",
    lightDescription: "Orkestrator cinta kemanusiaan yang fasih memikat semangat massa dan menyatukan perpecahan faksi. Dirimu memimpin kelompok dengan ketulusan asuhan, menjadikan batin sesama rukun, dan merancang kurikulum kemakmuran bersama.",
    shadowDescription: "Dalam kepungan stres ekstrem, dirimu bisa berbalik menjadi sangat dingin, kritis, mendebat logika bahasa secara kaku menusuk, dan dikuasai paranoia argumen.",
    developmentSaran: "Terimalah kenyataan bahwa ada orang yang memang lebih suka merayakan kesepian berkarat; jangan paksa semua orang melebur dalam riuh senyum komunalmu."
  },
  INTP: {
    title: "Sang Arsitek Paradoks Logika",
    tagline: "Mengurai kebuntuan pemikiran dengan presisi dekonstruktif.",
    focus: "Presisi Logika + Eksplorasi Ide + Deteksi Riwayat + Penyelarasan Rasa",
    lightDescription: "Ilmuwan sunyi yang asyik merakit model matematika kognitif di kepalanya sendiri. Ketajaman dekonstruksi penalaranmu sanggup melacak lubang bias dogma ilmiah, menyusun definisi kata dengan absolut, dan membebaskan nalar dari kebodohan.",
    shadowDescription: "Saat tenagamu tersedot habis oleh kebisingan emosional kelompok, dirimu bisa jatuh dalam kecemasan histeris (Fe Inferior), menebar tuduhan bahwa dirimu ditolak secara personal.",
    developmentSaran: "Luangkan waktu untuk melatih kesantunan interaksi sosial kecil; kejernihan logikamu akan lebih indah jika dibungkus bahasa yang membumi dan merangkul rasa."
  },
  INFP: {
    title: "Sang Penyair Lembah Autentik",
    tagline: "Merawat kesucian integritas rasa di tengah belantara kepalsuan.",
    focus: "Integritas Rasa + Eksplorasi Alternatif + Preservasi Riwayat + Regulasi Praktis",
    lightDescription: "Penjaga kesucian nurani pribadi yang orisinal nan puitis. Dirimu berdiri tegak menolak kemunafikan sosial, menyenandungkan kidung duka kesunyian, dan merawat hak emosi setiap pribadi untuk tampil autentik apa adanya.",
    shadowDescription: "Di bawah himpitan krisis eksternal yang kacau, dirimu bisa menjelma menjadi sosok tirani operasional yang ketakutan, membanting pintu, mendikte jadwal bertugas, dan mengamuk kaku.",
    developmentSaran: "Saling-silanglah idealismemu dengan langkah aksi praktis yang konkrit; mimpi indahmu tidak akan mendarat jika kau menolak memoles kaki-kaki jembatan realitas."
  },
  ENTP: {
    title: "Sang Pembongkar Kotak Kemungkinan",
    tagline: "Menghubungkan asosiasi konsep acak demi inovasi revolusioner.",
    focus: "Variasi Ide + Akurasi Analisis + Integrasi Rasa + Pemeliharaan Riwayat",
    lightDescription: "Inovator lateral yang kepalanya tak pernah berhenti melahirkan percabangan ide kreatif yang nyentrik. Dirimu mahir menghubungkan konsep transdisipliner acak, merajut humor cerdas, dan membongkar kebekuan pemikiran dogmatis.",
    shadowDescription: "Saat didera kelelahan mental, dirimu bisa limbung terjerembab pada hipokondria cemas (Si Inferior), terobsesi pada gejala somatik tubuh, dan meratapi kenangan penyesalan kelam.",
    developmentSaran: "Belajarlah setia merawat satu bibit gagasan hingga berbuah kenyataan rill; melompat terlalu cepat hanya menyisakan tumpukan prototipe yang terbengkalai karatan."
  },
  ENFP: {
    title: "Sang Kompas Harapan Merdeka",
    tagline: "Menyalakan antusiasme eksistensi murni melalui petualangan rasa.",
    focus: "Kemungkinan Ide + Integritas Rasa + Solusi Praktis + Kepatuhan Riwayat",
    lightDescription: "Jiwa merdeka yang meluncur ke segala arah kemungkinan hidup dengan kelenturan imajinasi dan ketulusan kompas rasa. Dirimu adalah magnet pemantik antusiasme sesama, menginsiprasi orisinalitas jati diri, dan menari di atas ketidakpastian.",
    shadowDescription: "Ketika stres berat mencengkeram kepalamu, dirimu runtuh dalam kepanikan administrasi rill, terjebak cemas memverifikasi catatan arsip usang, dan menuduh tubuhmu sakit parah.",
    developmentSaran: "Kembangkan keteraturan logistik harian secara perlahan; struktur administrasi bukanlah penjara tetapi jaring pengaman agar penerbangan jiwamu tidak jatuh terbentur bumi."
  },
  ISTJ: {
    title: "Sang Pilar Kestabilan Abadi",
    tagline: "Merawat kesinambungan sejarah dengan ketertiban tanggung jawab.",
    focus: "Penyimpanan Riwayat + Efisiensi Praktis + Penjagakan Nilai + Eksplorasi Alternatif",
    lightDescription: "Penjaga keteraturan yang berdedikasi tinggi merawat tatanan administrasi agar berjalan tertib, aman, dan seimbang secara kronologis. Loyalitas setiamu terhadap protokol membuat tatanan institusi sosial tetap kokoh berdiri.",
    shadowDescription: "Saat tatanan amannmu dilanda kekacauan tak terkendali, dirimu didera kepanikan takdir (Ne Inferior), membayangkan ratusan malapetaka fiktif yang melumpuhkan ketenangan batinmu.",
    developmentSaran: "Beranilah membuka pintu jendela bagi hembusan angin inovasi asing; dunia tidak lantas runtuh hanya karena ada prosedur kerja baru yang melangkahi sejarah."
  },
  ISFJ: {
    title: "Sang Pelindung Kehangatan Sunyi",
    tagline: "Menjaga kenangan cinta dalam detail pengabdian yang setia.",
    focus: "Penyimpanan Riwayat + Penyelarasan Rasa + Kejernihan Nalar + Eksplorasi Ide",
    lightDescription: "Pelindung andal yang diam-diam menyelimuti dunia dengan asuhan detail yang sarat cinta. Dirimu mengingat setiap hari lahir kawan, merawat kenyamanan fisik ruangan, dan mengabdi setia demi keselamatan komunitas terdekat.",
    shadowDescription: "Di bawah ancaman krisis masif, dirimu limbung didera paranoia bayang-bayang masa depan gelisah, mencurigai motif rahasia setiap orang asing yang tersenyum padamu.",
    developmentSaran: "Hargai juga tuntutan fisik dirimu sendiri; kau tidak bisa terus menyuapi pelukan asuhan jika tulang belikatmu sendiri keropos karena kelelahan rohani."
  },
  ESTJ: {
    title: "Sang Arsitek Ketertiban Sipil",
    tagline: "Menegakkan disiplin aturan demi kelancaran operasional massa.",
    focus: "Efisiensi Praktis + Penyimpanan Riwayat + Eksplorasi Ide + Penjagaan Nilai",
    lightDescription: "Administrator tangguh yang mendedikasikan energinya menyusun tatanan kerja tim yang berstandar tinggi, taktis, dan terprediksi secara akuntabel. Dirimu mahir merapikan kemandulan produktivitas lewat ketegasan sanksi.",
    shadowDescription: "Dalam kejatuhan ego stres ekstrem, dirimu bisa mendadak menjadi sangat tidak stabil emosinya, merasa sendirian menangis meragukan makna integritas moral batiniahmu.",
    developmentSaran: "Latihlah kelembutan vokal ucapanmu; orang lain sering kali bertindak lambat bukan karena mereka malas, melainkan karena mereka butuh waktu mengendapkan bising."
  },
  ESTP: {
    title: "Sang Penakluk Tantangan Instan",
    tagline: "Beradaptasi refleks kinetik menggilas rintangan di depan mata.",
    focus: "Realitas Kinetik + Presisi Logika + Penyelarasan Rasa + Visi Esensial",
    lightDescription: "Pragmatikus tangkas yang menari lihai merespons getaran bahaya realitas saat ini secara instan. Refleks fisikmu sangat prima, pandai melihat celah peluang taktis, dan memimpin tim keluar dari kegagalan operasional darurat.",
    shadowDescription: "Di bawah tekanan stres kronis, pikiran bawah sadarmu menjelma menjadi paranoia filosofis (Ni Inferior), meramalkan takdir buruk terperangkap duka batiniah pekat.",
    developmentSaran: "Tanamlah benih visi jangka panjang yang kokoh; navigasi reflex yang hebat akan sia-sia jika kapal hidupmu hanya berputar-putar tanpa pelabuhan akhir."
  },
  ESFP: {
    title: "Sang Penghibur Panggung Bumi",
    tagline: "Merayakan keindahan getaran duniawi dengan kejujuran ekspresi.",
    focus: "Imersi Sensorik + Integritas Rasa + Efisiensi Strategis + Visi Esensial",
    lightDescription: "Jiwa ekspresif yang pandai menyalurkan pesona orisinalitas rasa lewat estetika kinetik indrawi yang hidup. Dirimu menebar tawa tulus, menikmati keindahan rill busana dan hidangan, serta merangkul penderitaan sesama dengan pelukan hangat.",
    shadowDescription: "Saat stres berat menindih dadamu, dirimu didera kecemasan firasat, melamunkan akhir kiamat karir, dan curiga bahwa segalanya telah diatur konspirasi jahat.",
    developmentSaran: "Sisihkan energi kegembiraan harianmu untuk mengasah penalaran logis yang berjarak kritis; tidak semua pertikaian bisa diredakan dengan rekreasi visual."
  },
  ISTP: {
    title: "Sang Mekanik Logika Dingin",
    tagline: "Membongkar sistem teknis secara soliter demi kelancaran kerja fisik.",
    focus: "Presisi Logika + Realitas Kinetik + Visi Esensial + Penyelarasan Rasa",
    lightDescription: "Analitis soliter yang mahir membongkar mesin fisik atau algoritma data demi memahami inti mekanismenya secara mandiri. Kecepatan adaptasi reflekmu dipadu kejernihan penalaran dingin menjadikannya pemecah masalah darurat.",
    shadowDescription: "Ketika dipaksa menghadapi luapan amarah emosional pasangannya secara konstan, dirimu panik ketakutan (Fe Inferior), meledak histeris menuding etika moral pasangan.",
    developmentSaran: "Belajarlah mengomunikasikan perasaan hangatmu sebelum ketegangan batin memaksamu berlari melarikan diri mengunci pintu kamar kemudi."
  },
  ISFP: {
    title: "Sang Maestro Keindahan Sunyi",
    tagline: "Mengekspresikan gema rasa mendalam lewat karya taktil artistik.",
    focus: "Integritas Rasa + Realitas Kinetik + Visi Esensial + Efisiensi Praktis",
    lightDescription: "Seniman sunyi yang menyimpan duka rasa bergetar autentik tinggi di dinding jiwanya. Dirimu menyalurkan melankolia jati diri lewat lukisan tangan, keahlian taktil kinetik, atau pengabdian asuhan tanpa kata-kata retorika manis.",
    shadowDescription: "Ketika stres tak terkendali mengurungmu, dirimu menjelma menjadi diktator administrasi (Te Inferior) yang menyebalkan, melabrak semua orang dengan argumentasi angka performa kritis.",
    developmentSaran: "Latihlah ketabahan analisismu menyiasati sanksi administrasi; jangan terburu-buru menganggap setiap prosedur baku tertulis sebagai maklumat permusuhan batin."
  }
};

export const enneagramDescriptions: Record<string, string> = {
  "1": "Tipe 1: Sang Reformus Idealismis. Jiwa mulia yang senantiasa menuntut kesucian nurani pribadi, kedisiplinan etis, dan keteraturan moral kehidupan objektif. Dorongan dasarnya adalah berintegritas dan murni, dengan amarah batin (anger) yang ditekan ketat membentuk mekanisme pertahanan diri perfeksionisme.",
  "2": "Tipe 2: Sang Penolong Hangat. Sahabat penyayang yang mendambakan adanya ikatan afeksi manis dua arah. Dirinya selalu sigap memberikan asuhan cinta demi mendapatkan pengakuan bahwa eksistensinya dibutuhkan dunia, kerap diserang rasa kecewa dongkol (resentment).",
  "3": "Tipe 3: Sang Pengejar Kejayaan. Petarung tangguh berenergi tinggi yang memegang akuntabilitas prestasi kerja luar biasa. Dirinya mahir mengemas citra diri agar tampak kompeten, sukses, dan menawan di panggung publik, cemas didera rasa malu (shame) atas kegagalan performa.",
  "4": "Tipe 4: Sang Maestro Autentisitas. Jiwa romantis artistik melankolis yang melindungi kejujuran warna emosi pribadinya dari pendangkalan massa. Dirinya menyimpan rindu jati diri yang sunyi, mendamba makna puitis kehidupan, dan sensitif didera rasa iri (envy) selera.",
  "5": "Tipe 5: Sang Penyelidik Soliter. Analitis soliter yang asyik mempelajari mekanisme konseptual semesta secara teoritis rahasia di kamarnya. Dirinya berhemat energi batiniah, membenci kebisingan emosional kelompok, bersikap dingin, mandiri kognitif.",
  "6": "Tipe 6: Sang Penjaga Gerbang Kewaspadaan. Jiwa setia penganalisis ancaman yang senantiasa siaga terhadap potensi bahaya di sekitarnya. Dirinya menguji loyalitas aliansi secara teliti, berada dalam lingkar keraguan, dan mendamba kejelasan asuransi keselamatan.",
  "7": "Tipe 7: Sang Petualang Gairah. Optimis sejati pencari kesenangan eksistensial yang lincah menolak duka lara dengan membingkai seluruh kenyataan suram menjadi skenario positif imajinatif. Dirinya menghindari keterjebakan jenuh, mencintai keanekaragaman gairah rasa.",
  "8": "Tipe 8: Sang Penantang Berdaulat. Penguasa kedaulatan takdir yang perkasa melindungi sisi rapuhnya dengan pengerasan benteng penolakan kerentanan emosi. Dirinya lugas vokal berkonfrontasi, menuntut ketegasan batas otonom, menaklukkan rintangan dengan agresi.",
  "9": "Tipe 9: Sang Pembawa Damai Rukun. Jiwa tenang penenteram bising yang merelakan keinginan selera pribadinya menguap melebur demi memelihara kerukunan atmosfer sosial. Dirinya menumpulkan gejolak rasa (numbing), pasif-agresif defensif, mendambakan keselarasan sejati."
};

export default mbtiDescriptions;
