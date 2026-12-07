// Sample data for the HalalMate demo. Products, restaurants and verdicts are fictional, written for this demo.

export type Verdict = "halal" | "haram" | "unknown";
export interface Ingredient { name: string; reason: string; source?: string }
export interface Opinion { status: "halal" | "haram" | "syubhat"; reason: string }
export interface SnackResult {
  key: string;
  words: string[];
  productName: string;
  status: Verdict;
  confidence: number;
  reason: string;
  dalil?: string;
  steps: string[];
  safe: Ingredient[];
  doubtful: Ingredient[];
  haram: Ingredient[];
  visual: { front: string; back: string; certs: string[] };
  madzhab?: { hanafi: Opinion; maliki: Opinion; syafii: Opinion; hanbali: Opinion };
  suggest: string[];
  emoji: string;
  tint: string;
}

export const SNACKS: SnackResult[] = [
  {
    key: "biskuit",
    words: ["biskuit", "gandum", "susu", "biscuit"],
    productName: "Biskuit Gandum Susu",
    status: "halal",
    confidence: 96,
    reason:
      "Seluruh bahan berasal dari tumbuhan, mineral, atau susu, tidak ada bahan turunan hewan yang meragukan, dan logo halal terbaca jelas pada kemasan.",
    dalil: "QS. Al-Baqarah: 168. “Wahai manusia, makanlah dari (makanan) yang halal dan baik yang terdapat di bumi.”",
    steps: [
      "OCR membaca daftar komposisi dari foto belakang: 9 bahan terdeteksi.",
      "Setiap bahan dicocokkan dengan basis data bahan dan sumbernya.",
      "Tidak ada bahan haram atau bahan yang sumbernya tidak jelas.",
      "Logo halal terdeteksi pada kemasan, memperkuat keputusan.",
    ],
    safe: [
      { name: "Tepung gandum", reason: "Bahan nabati.", source: "Basis data bahan" },
      { name: "Gula", reason: "Bahan nabati.", source: "Basis data bahan" },
      { name: "Minyak nabati (sawit)", reason: "Bahan nabati.", source: "Basis data bahan" },
      { name: "Susu bubuk", reason: "Berasal dari susu sapi, halal.", source: "Basis data bahan" },
      { name: "Pengembang (natrium bikarbonat)", reason: "Senyawa mineral.", source: "Basis data bahan" },
      { name: "Lesitin kedelai", reason: "Emulsifier nabati.", source: "Basis data bahan" },
      { name: "Garam", reason: "Mineral.", source: "Basis data bahan" },
      { name: "Perisa vanila", reason: "Perisa sintetik tanpa alkohol.", source: "Keterangan kemasan" },
    ],
    doubtful: [],
    haram: [],
    visual: {
      front: "Kemasan biru dengan gambar biskuit dan segelas susu.",
      back: "Tabel komposisi dan nilai gizi terbaca jelas.",
      certs: ["Logo halal terdeteksi"],
    },
    madzhab: {
      hanafi: { status: "halal", reason: "Semua bahan suci dan halal." },
      maliki: { status: "halal", reason: "Semua bahan suci dan halal." },
      syafii: { status: "halal", reason: "Semua bahan suci dan halal." },
      hanbali: { status: "halal", reason: "Semua bahan suci dan halal." },
    },
    suggest: [],
    emoji: "🍪",
    tint: "#38bdf8",
  },
  {
    key: "permen",
    words: ["permen", "jeli", "jelly", "gummy", "gelatin", "candy"],
    productName: "Permen Jeli Rasa Buah",
    status: "haram",
    confidence: 91,
    reason:
      "Kemasan menyebut gelatin yang bersumber dari babi. Daging babi dan turunannya diharamkan, dan tidak ada logo halal pada kemasan.",
    dalil: "QS. Al-Baqarah: 173. Allah mengharamkan bangkai, darah, daging babi, dan sembelihan yang disebut selain nama Allah.",
    steps: [
      "OCR membaca komposisi dan menemukan kata “gelatin (porcine)”.",
      "Basis data bahan menandai gelatin babi sebagai haram.",
      "Pewarna karmin (E120) ditandai perlu dicek karena asalnya dari serangga.",
      "Tidak ada logo halal pada foto depan maupun belakang, sehingga keputusan: haram.",
    ],
    safe: [
      { name: "Gula", reason: "Bahan nabati." },
      { name: "Sirup glukosa", reason: "Bahan nabati." },
      { name: "Asam sitrat", reason: "Asam organik hasil fermentasi." },
      { name: "Perisa buah", reason: "Perisa sintetik." },
    ],
    doubtful: [
      { name: "Pewarna karmin (E120)", reason: "Berasal dari serangga cochineal. Para ulama berbeda pendapat tentang hukumnya.", source: "Basis data bahan" },
    ],
    haram: [
      { name: "Gelatin (porcine)", reason: "Gelatin dari kulit atau tulang babi. Babi dan turunannya haram.", source: "Teks kemasan" },
    ],
    visual: {
      front: "Kemasan merah muda dengan gambar permen beruang.",
      back: "Terbaca “Contains porcine gelatin” pada daftar komposisi.",
      certs: ["Tidak ditemukan logo halal"],
    },
    madzhab: {
      hanafi: { status: "syubhat", reason: "Sebagian ulama Hanafi membolehkan jika bahan berubah total (istihalah), tetapi pendapat ini diperdebatkan." },
      maliki: { status: "haram", reason: "Turunan babi tetap haram meski telah diolah." },
      syafii: { status: "haram", reason: "Bahan najis tidak berubah menjadi suci hanya karena pengolahan." },
      hanbali: { status: "haram", reason: "Turunan babi haram dikonsumsi." },
    },
    suggest: ["Permen jeli berlogo halal (pektin)", "Permen buah tanpa gelatin"],
    emoji: "🍬",
    tint: "#f472b6",
  },
  {
    key: "wafer",
    words: ["wafer", "cokelat", "coklat", "chocolate", "krim"],
    productName: "Wafer Cokelat Krim",
    status: "unknown",
    confidence: 62,
    reason:
      "Ada bahan yang sumbernya tidak disebutkan (emulsifier E471 dan perisa) dan tidak ada logo halal. Status belum bisa dipastikan.",
    dalil: "HR. Bukhari dan Muslim. “Yang halal itu jelas dan yang haram itu jelas, di antara keduanya ada perkara syubhat.”",
    steps: [
      "OCR membaca 11 bahan dari foto belakang.",
      "Emulsifier E471 dapat berasal dari lemak nabati atau hewani; sumbernya tidak disebutkan.",
      "Perisa tidak merinci pelarut atau pembawanya.",
      "Tidak ada logo halal, sehingga status diberi label “perlu dicek” dengan keyakinan sedang.",
    ],
    safe: [
      { name: "Tepung terigu", reason: "Bahan nabati." },
      { name: "Gula", reason: "Bahan nabati." },
      { name: "Minyak nabati", reason: "Bahan nabati." },
      { name: "Kakao", reason: "Bahan nabati." },
      { name: "Garam", reason: "Mineral." },
    ],
    doubtful: [
      { name: "Emulsifier (E471)", reason: "Bisa berasal dari lemak hewani atau nabati. Sumbernya tidak disebutkan.", source: "Basis data bahan" },
      { name: "Perisa cokelat", reason: "Pelarut atau pembawa perisa tidak dinyatakan.", source: "Teks kemasan" },
      { name: "Whey bubuk", reason: "Asal enzim pembuatan keju (rennet) tidak diketahui.", source: "Basis data bahan" },
    ],
    haram: [],
    visual: {
      front: "Kemasan cokelat tua bergambar wafer berlapis krim.",
      back: "Komposisi terbaca, tidak ada keterangan sumber bahan.",
      certs: ["Tidak ditemukan logo halal"],
    },
    madzhab: {
      hanafi: { status: "syubhat", reason: "Halal jika sumber bahan halal. Karena belum jelas, dihindari." },
      maliki: { status: "syubhat", reason: "Hukum bergantung pada sumber emulsifier." },
      syafii: { status: "syubhat", reason: "Tinggalkan yang meragukan sampai ada kepastian sumber." },
      hanbali: { status: "syubhat", reason: "Sebaiknya memilih produk yang jelas kehalalannya." },
    },
    suggest: ["Wafer vanila berlogo halal", "Biskuit cokelat berlogo halal"],
    emoji: "🍫",
    tint: "#a16207",
  },
];

export const UNKNOWN_PRODUCT = (name: string): SnackResult => ({
  key: "other",
  words: [],
  productName: name || "Produk tidak dikenal",
  status: "unknown",
  confidence: 35,
  reason: "Data komposisi untuk produk ini belum ditemukan. Coba scan foto belakang kemasan agar daftar bahan bisa dibaca.",
  steps: ["Nama produk dicari di basis data, tidak ditemukan.", "Belum ada komposisi yang bisa dianalisis."],
  safe: [],
  doubtful: [],
  haram: [],
  visual: { front: "", back: "", certs: [] },
  suggest: [],
  emoji: "❓",
  tint: "#94a3b8",
});

export const HISTORY_SEED = [
  { name: "Keripik Singkong Balado", status: "halal" as Verdict, when: "Kemarin, 14:20" },
  { name: "Mi Instan Kuah Soto", status: "halal" as Verdict, when: "3 hari lalu" },
  { name: "Gummy Vitamin C", status: "unknown" as Verdict, when: "Minggu lalu" },
];

export interface Place {
  id: number;
  name: string;
  address: string;
  distance: number;
  rating: number;
  reviews: number;
  price: number;
  emoji: string;
  tint: string;
  menu: { name: string; price: number }[];
  reviewTexts: string[];
}

export const PLACES: Place[] = [
  {
    id: 1, name: "Warung Sate Barokah", address: "Jl. Kaliurang Km 5, Yogyakarta", distance: 1.2, rating: 4.6, reviews: 328, price: 28, emoji: "🍢", tint: "#f59e0b",
    menu: [{ name: "Sate ayam 10 tusuk", price: 25000 }, { name: "Sate kambing 10 tusuk", price: 38000 }, { name: "Gulai kambing", price: 32000 }],
    reviewTexts: ["Bumbu kacangnya mantap, porsinya pas.", "Tempat bersih, ada musala di belakang."],
  },
  {
    id: 2, name: "Hana Burger House", address: "Jl. Gejayan No. 21, Yogyakarta", distance: 2.5, rating: 4.4, reviews: 156, price: 35, emoji: "🍔", tint: "#ef4444",
    menu: [{ name: "Beef burger", price: 32000 }, { name: "Chicken burger", price: 28000 }, { name: "Kentang goreng", price: 15000 }],
    reviewTexts: ["Daging juicy, saus enak.", "Antrean cukup panjang saat makan siang."],
  },
  {
    id: 3, name: "Nasi Kandar Pak Salim", address: "Jl. Magelang Km 4, Yogyakarta", distance: 3.1, rating: 4.7, reviews: 412, price: 40, emoji: "🍛", tint: "#10b981",
    menu: [{ name: "Nasi kandar ayam", price: 38000 }, { name: "Nasi kandar daging", price: 45000 }, { name: "Teh tarik", price: 12000 }],
    reviewTexts: ["Kuah kari kental dan harum.", "Pelayanan ramah, sertifikat halal dipajang di kasir."],
  },
  {
    id: 4, name: "Bakso Mas Rudi", address: "Jl. Kusumanegara No. 8, Yogyakarta", distance: 0.8, rating: 4.5, reviews: 521, price: 18, emoji: "🍜", tint: "#0ea5e9",
    menu: [{ name: "Bakso urat", price: 17000 }, { name: "Bakso telur", price: 19000 }, { name: "Es teh manis", price: 5000 }],
    reviewTexts: ["Murah dan kuahnya gurih.", "Bakso uratnya besar-besar."],
  },
  {
    id: 5, name: "Ayam Geprek Bu Tini", address: "Jl. Affandi, Yogyakarta", distance: 1.9, rating: 4.3, reviews: 207, price: 22, emoji: "🍗", tint: "#f97316",
    menu: [{ name: "Ayam geprek level 3", price: 20000 }, { name: "Ayam geprek keju", price: 26000 }, { name: "Es jeruk", price: 6000 }],
    reviewTexts: ["Pedasnya nampol, nasi banyak.", "Cepat disajikan."],
  },
];

export const SAMPLE_LINKS = [
  { label: "Contoh: warung sate", url: "https://maps.app.goo.gl/sate-barokah-demo", placeId: 1, halal: true },
  { label: "Contoh: resto babi guling", url: "https://maps.app.goo.gl/babi-guling-demo", placeId: 0, halal: false },
];

export const QUICK_QUESTIONS = ["Halal restaurants near me", "Is this food halal?", "Best halal food in Jakarta", "Halal certification check"];
export const POPULAR_FOOD = ["Ayam Goreng Pedas", "Bakso Murah", "Makanan Berkuah", "Makan Murah Tapi Enak"];

export const CHAT_HISTORY_SEED = [
  { title: "Rekomendasi bakso murah", when: "Today" },
  { title: "Apakah gelatin halal?", when: "Yesterday" },
];
