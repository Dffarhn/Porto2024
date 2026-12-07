// Sample content for the Future Doctor Indonesia demo. Questions are original, written for this demo.

export interface Slide {
  title: string;
  kicker: string;
  bullets: string[];
}

export interface Mcq {
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const SLIDES: Slide[] = [
  {
    kicker: "Pulmonologi · Sesi 4",
    title: "Asma Bronkial: Gambaran Umum",
    bullets: [
      "Penyakit inflamasi kronik saluran napas dengan hiperreaktivitas",
      "Obstruksi aliran udara yang bervariasi dan reversibel",
      "Gejala: mengi, sesak, batuk (terutama malam/dini hari), dada terasa berat",
      "Pencetus: alergen, infeksi virus, asap rokok, olahraga, udara dingin",
    ],
  },
  {
    kicker: "Diagnosis",
    title: "Anamnesis, Fisik, dan Spirometri",
    bullets: [
      "Anamnesis: pola gejala, pencetus, riwayat atopi dan keluarga",
      "Pemeriksaan fisik: mengi ekspirasi (wheezing)",
      "Spirometri: FEV1/FVC menurun dan reversibel",
      "Reversibilitas: FEV1 naik ≥12% dan ≥200 mL setelah bronkodilator",
      "Peak flow meter: memantau variabilitas harian",
    ],
  },
  {
    kicker: "Tatalaksana",
    title: "Terapi Jangka Panjang",
    bullets: [
      "Tujuan: kontrol gejala dan cegah eksaserbasi",
      "Kortikosteroid inhalasi (ICS) sebagai dasar terapi pengontrol",
      "ICS-formoterol dosis rendah dipakai bila perlu pada asma ringan",
      "Hindari terapi SABA tunggal tanpa ICS",
      "Naikkan atau turunkan langkah terapi sesuai kontrol",
    ],
  },
  {
    kicker: "Kegawatdaruratan",
    title: "Serangan Asma Akut",
    bullets: [
      "SABA inhalasi (salbutamol) berulang pada jam pertama",
      "Oksigen untuk target SpO₂ 93–95%",
      "Kortikosteroid sistemik lebih awal",
      "Tambah ipratropium bromida pada serangan sedang–berat",
      "Magnesium sulfat IV bila berat dan tidak responsif",
    ],
  },
  {
    kicker: "Penutup",
    title: "Rencana Pulang dan Edukasi",
    bullets: [
      "Ajarkan teknik inhaler dan nilai ulang tiap kontrol",
      "Buat asthma action plan tertulis",
      "Kenali dan hindari pencetus",
      "Jangan hentikan ICS sendiri saat gejala hilang",
      "Kontrol berkala dalam 1–2 minggu setelah serangan",
    ],
  },
];

export const PRETEST: Mcq[] = [
  {
    stem: "Temuan spirometri yang paling mendukung diagnosis asma adalah …",
    options: [
      "FEV1/FVC normal tanpa perubahan setelah bronkodilator",
      "Kenaikan FEV1 ≥12% dan ≥200 mL setelah bronkodilator",
      "FVC menurun dengan FEV1/FVC meningkat (pola restriksi)",
      "Penurunan DLCO tanpa obstruksi",
    ],
    answer: 1,
    explanation: "Reversibilitas obstruksi (FEV1 naik ≥12% dan ≥200 mL) adalah ciri khas asma.",
  },
  {
    stem: "Bunyi napas yang khas pada serangan asma akut adalah …",
    options: ["Ronki basah kasar saat inspirasi", "Stridor inspirasi", "Mengi pada ekspirasi", "Friction rub pleura"],
    answer: 2,
    explanation: "Penyempitan saluran napas bawah menimbulkan mengi (wheezing), paling jelas saat ekspirasi.",
  },
  {
    stem: "Alat sederhana untuk memantau variabilitas obstruksi saluran napas di rumah adalah …",
    options: ["Oksimetri nadi semalaman", "Peak flow meter (arus puncak ekspirasi)", "Elektrokardiografi", "Foto toraks berkala"],
    answer: 1,
    explanation: "Arus puncak ekspirasi (APE) diukur dengan peak flow meter untuk melihat variasi harian.",
  },
];

export const INSERT_Q: Mcq = {
  stem: "Target saturasi oksigen pada tatalaksana serangan asma akut dewasa adalah …",
  options: ["≥ 99%", "93–95%", "88–90%", "80–85%"],
  answer: 1,
  explanation: "Oksigen dititrasi ke SpO₂ 93–95%. Oksigen berlebih tidak memberi manfaat tambahan.",
};

export const POSTTEST: Mcq[] = [
  {
    stem: "Terapi awal serangan asma akut ringan–sedang adalah …",
    options: ["Antibiotik intravena", "SABA inhalasi berulang", "Antihistamin oral", "Teofilin bolus saja"],
    answer: 1,
    explanation: "SABA inhalasi berulang adalah terapi lini awal untuk meredakan bronkokonstriksi akut.",
  },
  {
    stem: "Obat yang ditambahkan pada serangan sedang–berat selain SABA adalah …",
    options: ["Amoksisilin", "Parasetamol", "Ipratropium bromida inhalasi", "Furosemid"],
    answer: 2,
    explanation: "Antikolinergik (ipratropium) bersama SABA mengurangi risiko rawat inap pada serangan sedang–berat.",
  },
  {
    stem: "Manakah yang BUKAN bagian edukasi pulang pasien asma?",
    options: [
      "Teknik penggunaan inhaler",
      "Menghindari pencetus",
      "Menghentikan ICS sendiri begitu gejala hilang",
      "Mengenali tanda perburukan",
    ],
    answer: 2,
    explanation: "ICS adalah terapi pengontrol; menghentikannya sendiri meningkatkan risiko kekambuhan.",
  },
];

export const LEADERBOARD = [
  { name: "Anisa Putri", pre: 180, quiz: 95, post: 270 },
  { name: "Raka Pratama", pre: 170, quiz: 90, post: 250 },
  { name: "Dewi Lestari", pre: 150, quiz: 0, post: 255 },
  { name: "Bagas Saputra", pre: 140, quiz: 85, post: 210 },
  { name: "Nadia Fauzi", pre: 120, quiz: 80, post: 200 },
  { name: "Fikri Ananda", pre: 110, quiz: 0, post: 180 },
  { name: "Salsa Maharani", pre: 90, quiz: 70, post: 130 },
];

export interface TryoutQ extends Mcq {
  category: string;
}

export const TRYOUT_TITLE = "Try Out PPDS · Paket 1";
export const TRYOUT_MINUTES = 30;
export const KKM = 60;

export const TRYOUT: TryoutQ[] = [
  {
    category: "Kardiologi",
    stem: "Pria 58 tahun datang dengan nyeri dada seperti ditekan lebih dari 30 menit yang menjalar ke lengan kiri. EKG menunjukkan elevasi segmen ST di V1–V4. Arteri koroner yang paling mungkin tersumbat adalah …",
    options: ["Left anterior descending (LAD)", "Right coronary artery (RCA)", "Left circumflex (LCx)", "Arteri marginalis kanan"],
    answer: 0,
    explanation: "Elevasi ST di V1–V4 menunjukkan infark dinding anterior, wilayah perdarahan LAD.",
  },
  {
    category: "Kardiologi",
    stem: "Obat yang diberikan segera pada sindrom koroner akut bila tidak ada kontraindikasi adalah …",
    options: ["Aspirin dosis muatan dikunyah", "Furosemid intravena", "Amlodipin oral", "Warfarin"],
    answer: 0,
    explanation: "Aspirin 160–320 mg dikunyah segera menghambat agregasi trombosit dan menurunkan mortalitas.",
  },
  {
    category: "Pulmonologi",
    stem: "Pria 62 tahun, perokok 40 bungkus-tahun, sesak kronik progresif. Spirometri pasca-bronkodilator menunjukkan FEV1/FVC 0,58 yang tidak reversibel penuh. Diagnosis yang paling mungkin adalah …",
    options: ["Asma bronkial", "Penyakit paru obstruktif kronik (PPOK)", "Fibrosis paru idiopatik", "Efusi pleura"],
    answer: 1,
    explanation: "FEV1/FVC pasca-bronkodilator <0,70 dengan faktor risiko merokok menegakkan PPOK.",
  },
  {
    category: "Pulmonologi",
    stem: "Pasien trauma toraks dengan sesak berat, hipotensi, distensi vena leher, dan suara napas hilang di satu sisi. Tindakan yang tepat segera adalah …",
    options: ["Menunggu foto toraks", "Pemasangan WSD setelah rontgen", "Dekompresi jarum segera", "Intubasi tanpa tindakan lain"],
    answer: 2,
    explanation: "Tension pneumothorax adalah diagnosis klinis; dekompresi jarum dilakukan segera tanpa menunggu pencitraan.",
  },
  {
    category: "Neurologi",
    stem: "Wanita 65 tahun mengalami kelemahan lengan dan tungkai kanan serta bicara pelo sejak 2 jam lalu. CT kepala tanpa perdarahan dan tidak ada kontraindikasi. Terapi yang diberikan adalah …",
    options: ["Aspirin saja lalu observasi", "Heparin bolus intravena", "Trombolisis intravena (alteplase)", "Manitol intravena"],
    answer: 2,
    explanation: "Stroke iskemik akut dalam jendela 4,5 jam tanpa kontraindikasi adalah indikasi trombolisis IV.",
  },
  {
    category: "Neurologi",
    stem: "Pemeriksaan penunjang yang menegakkan diagnosis meningitis bakterial adalah …",
    options: ["EEG", "CT scan kepala tanpa kontras saja", "Pungsi lumbal dan analisis cairan serebrospinal", "Elektromiografi"],
    answer: 2,
    explanation: "Analisis LCS (sel, protein, glukosa, kultur) adalah baku emas; CT dilakukan lebih dulu bila ada tanda peningkatan TIK.",
  },
  {
    category: "Penyakit Dalam",
    stem: "Pasien diabetes melitus tipe 2 baru terdiagnosis, obesitas, fungsi ginjal normal. Obat lini pertama yang dipilih adalah …",
    options: ["Glibenklamid", "Metformin", "Insulin basal saja", "Akarbose"],
    answer: 1,
    explanation: "Metformin adalah terapi lini pertama DM tipe 2 bila tidak ada kontraindikasi.",
  },
  {
    category: "Penyakit Dalam",
    stem: "Kadar glukosa darah puasa yang memenuhi kriteria diagnosis diabetes melitus adalah …",
    options: ["≥ 100 mg/dL", "≥ 110 mg/dL", "≥ 126 mg/dL", "≥ 140 mg/dL"],
    answer: 2,
    explanation: "GDP ≥126 mg/dL (puasa minimal 8 jam) memenuhi kriteria diagnosis DM.",
  },
  {
    category: "Penyakit Dalam",
    stem: "Demam, ikterus, dan nyeri kuadran kanan atas (trias Charcot) menunjukkan …",
    options: ["Hepatitis A akut", "Kolangitis akut", "Apendisitis akut", "Pankreatitis kronik"],
    answer: 1,
    explanation: "Trias Charcot khas untuk kolangitis akut akibat obstruksi dan infeksi saluran empedu.",
  },
  {
    category: "Farmakologi",
    stem: "Antidotum untuk keracunan parasetamol adalah …",
    options: ["Nalokson", "Flumazenil", "N-asetilsistein", "Atropin"],
    answer: 2,
    explanation: "N-asetilsistein mengisi kembali glutation dan mencegah kerusakan hati akibat metabolit toksik.",
  },
];

export interface Card {
  id: number;
  category: string;
  front: string;
  back: string;
}

export const FLASH_CATEGORIES = ["Farmakologi", "Kardiologi", "Anatomi", "Penyakit Dalam"];

export const FLASHCARDS: Card[] = [
  { id: 1, category: "Farmakologi", front: "Antidotum keracunan parasetamol?", back: "N-asetilsistein (NAC)." },
  { id: 2, category: "Farmakologi", front: "Antidotum overdosis opioid?", back: "Nalokson." },
  { id: 3, category: "Farmakologi", front: "Efek samping khas ACE inhibitor?", back: "Batuk kering (penumpukan bradikinin) dan angioedema." },
  { id: 4, category: "Farmakologi", front: "Mekanisme kerja metformin?", back: "Menurunkan produksi glukosa hati dan meningkatkan sensitivitas insulin; monoterapi jarang menyebabkan hipoglikemia." },
  { id: 5, category: "Kardiologi", front: "Trias Beck pada tamponade jantung?", back: "Hipotensi, distensi vena jugularis, dan suara jantung menjauh." },
  { id: 6, category: "Kardiologi", front: "Gambaran EKG hiperkalemia?", back: "Gelombang T tinggi runcing, PR memanjang, QRS melebar." },
  { id: 7, category: "Kardiologi", front: "Bunyi jantung khas stenosis mitral?", back: "Opening snap diikuti murmur diastolik rumbling, paling jelas di apeks." },
  { id: 8, category: "Anatomi", front: "Saraf yang tertekan pada sindrom terowongan karpal?", back: "N. medianus." },
  { id: 9, category: "Anatomi", front: "Otot-otot rotator cuff (SITS)?", back: "Supraspinatus, infraspinatus, teres minor, subskapularis." },
  { id: 10, category: "Anatomi", front: "Arteri yang memperdarahi nodus SA pada sebagian besar orang?", back: "Arteri koroner kanan (RCA)." },
  { id: 11, category: "Penyakit Dalam", front: "Kriteria diagnosis DM berdasarkan glukosa puasa?", back: "GDP ≥126 mg/dL (puasa ≥8 jam); alternatif HbA1c ≥6,5% atau GDS ≥200 mg/dL dengan gejala." },
  { id: 12, category: "Penyakit Dalam", front: "Trias Charcot?", back: "Demam, ikterus, nyeri kuadran kanan atas, khas untuk kolangitis akut." },
];
