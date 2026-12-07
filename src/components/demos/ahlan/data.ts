// Fictional pesantren, documents and assistant logic for the AHLAN demo. Nothing here comes from a real pesantren.

export type DocState = "READY" | "READING";
export interface Doc { id: string; name: string; size: string; state: DocState; added: string }
export interface Chunk { doc: string; keys: string[]; text: string }
export type QStatus = "OPEN" | "ANSWERED" | "RESOLVED" | "IGNORED";
export interface Question { id: string; question: string; count: number; status: QStatus; faq: string; answer: string; last: string }
export type CStatus = "ACTIVE" | "HANDOFF" | "RESOLVED";
export interface Msg { who: "user" | "bot"; text: string; source?: string; at: string }
export interface Conv { id: string; name: string; channel: "WhatsApp" | "Telegram"; status: CStatus; last: string; msgs: Msg[] }

export const PESANTREN = "Pesantren Contoh Al-Hikmah";

export const LIBRARY: Omit<Doc, "state" | "added">[] = [
  { id: "brosur", name: "Brosur PSB 2027.pdf", size: "2,4 MB" },
  { id: "biaya", name: "Rincian Biaya.pdf", size: "310 KB" },
  { id: "jadwal", name: "Jadwal dan Syarat PSB.pdf", size: "540 KB" },
  { id: "tatib", name: "Tata Tertib Santri.pdf", size: "720 KB" },
];

export const KNOWLEDGE: Chunk[] = [
  { doc: "brosur", keys: ["program", "kurikulum", "tahfidz", "hafalan", "belajar", "pelajaran", "kitab"], text: "Pesantren menyelenggarakan program tahfidz Al-Qur'an, kajian kitab kuning, serta pelajaran umum sesuai kurikulum nasional. Bahasa Arab dan Inggris dipakai dalam kegiatan harian." },
  { doc: "brosur", keys: ["jenjang", "mts", "ma", "tingkat", "kelas", "sekolah", "usia", "umur"], text: "Pendaftaran dibuka untuk jenjang MTs (lulusan SD/MI) dan MA (lulusan SMP/MTs). Usia minimal calon santri MTs adalah 12 tahun." },
  { doc: "brosur", keys: ["kuota", "daya tampung", "jumlah", "santri baru", "berapa santri"], text: "Kuota santri baru tahun ajaran 2027/2028 adalah 120 santri, terdiri dari 60 putra dan 60 putri." },
  { doc: "biaya", keys: ["biaya", "uang pangkal", "pangkal", "masuk", "bayar", "harga"], text: "Uang pangkal sebesar Rp 6.500.000 dan biaya pendaftaran Rp 250.000. Uang pangkal dapat dicicil 3 kali." },
  { doc: "biaya", keys: ["spp", "bulanan", "per bulan", "iuran"], text: "SPP bulanan sebesar Rp 1.350.000 sudah termasuk makan tiga kali sehari dan asrama." },
  { doc: "biaya", keys: ["seragam", "perlengkapan", "kasur", "lemari", "alat"], text: "Biaya seragam dan perlengkapan sebesar Rp 1.800.000, dibayar sekali di awal." },
  { doc: "jadwal", keys: ["jadwal", "gelombang", "kapan", "pendaftaran", "daftar", "dibuka", "tanggal"], text: "Gelombang 1 dibuka 1 Januari sampai 28 Februari 2027, gelombang 2 dibuka 1 Maret sampai 30 April 2027." },
  { doc: "jadwal", keys: ["syarat", "berkas", "dokumen", "persyaratan", "lampiran"], text: "Berkas yang disiapkan: fotokopi akta kelahiran, kartu keluarga, ijazah atau SKL, pas foto 3x4 sebanyak 4 lembar, dan surat keterangan sehat." },
  { doc: "jadwal", keys: ["tes", "seleksi", "ujian", "wawancara", "masuk"], text: "Seleksi terdiri dari tes baca Al-Qur'an, tes tulis dasar, dan wawancara bersama wali santri." },
  { doc: "tatib", keys: ["kunjungan", "jenguk", "besuk", "bertemu", "jam kunjung"], text: "Kunjungan wali dibuka setiap hari Ahad pukul 08.00 sampai 15.00 di aula pesantren." },
  { doc: "tatib", keys: ["hp", "handphone", "ponsel", "gawai", "telepon"], text: "Santri tidak diperkenankan membawa ponsel. Komunikasi dengan keluarga dilakukan melalui telepon pesantren pada jam yang ditentukan." },
  { doc: "tatib", keys: ["pulang", "izin", "libur", "cuti"], text: "Izin pulang diajukan wali kepada ustadz pembimbing, dan santri baru dapat pulang setelah satu semester pertama kecuali ada keperluan mendesak." },
];

export const SAMPLE_QUESTIONS = [
  "Berapa uang pangkal dan SPP bulanan?",
  "Kapan pendaftaran gelombang 1 dibuka?",
  "Apa saja berkas yang harus disiapkan?",
  "Jam berapa wali boleh menjenguk?",
  "Apakah ada beasiswa untuk santri yatim?",
];

export const NO_ANSWER = "Maaf, saya belum menemukan informasi itu di dokumen pesantren. Pertanyaan Anda sudah diteruskan ke pengurus, dan akan dijawab segera.";

const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s'-]/g, " ").split(/\s+/).filter((w) => w.length >= 4);

export interface Reply { text: string; source?: string; matched: boolean }

/** Picks the best chunk from documents that are ready, plus answers an admin wrote for earlier open questions. */
export function reply(question: string, readyDocs: Set<string>, answered: Question[], docName: (id: string) => string): Reply {
  const q = question.toLowerCase();
  const tokens = new Set(q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/));
  let best: { score: number; text: string; source: string } | null = null;
  for (const c of KNOWLEDGE) {
    if (!readyDocs.has(c.doc)) continue;
    const score = c.keys.reduce((n, k) => ((k.length <= 3 ? tokens.has(k) : q.includes(k)) ? n + (k.length > 4 ? 2 : 1) : n), 0);
    if (score > 0 && (!best || score > best.score)) best = { score, text: c.text, source: docName(c.doc) };
  }
  const qw = new Set(words(question));
  for (const a of answered) {
    const aw = words(a.faq || a.question);
    const hit = aw.filter((w) => qw.has(w)).length;
    const score = aw.length ? (hit / aw.length) * 6 : 0;
    if (hit >= Math.max(2, Math.ceil(aw.length * 0.6)) && score > (best?.score ?? 0)) best = { score, text: a.answer, source: "Jawaban pengurus" };
  }
  if (!best) return { text: NO_ANSWER, matched: false };
  return { text: best.text, source: best.source, matched: true };
}

export const nowLabel = () => "Baru saja";

export const SEED_DOCS: Doc[] = [
  { id: "brosur", name: "Brosur PSB 2027.pdf", size: "2,4 MB", state: "READY", added: "2 Des 2026" },
  { id: "biaya", name: "Rincian Biaya.pdf", size: "310 KB", state: "READY", added: "2 Des 2026" },
];

export const SEED_QUESTIONS: Question[] = [
  { id: "q1", question: "Apakah santri boleh membawa laptop?", count: 3, status: "OPEN", faq: "", answer: "", last: "7 Des, 20.14" },
  { id: "q2", question: "Bagaimana jika anak saya alergi makanan tertentu?", count: 1, status: "OPEN", faq: "", answer: "", last: "6 Des, 09.40" },
  { id: "q3", question: "Apakah pesantren menerima santri pindahan?", count: 2, status: "ANSWERED", faq: "Apakah pesantren menerima santri pindahan?", answer: "Santri pindahan diterima untuk kelas VIII dan X dengan tes penempatan, selama kuota masih tersedia.", last: "3 Des, 14.02" },
];

export const SEED_CONVS: Conv[] = [
  { id: "c1", name: "Calon wali 0812••••3401", channel: "WhatsApp", status: "RESOLVED", last: "7 Des, 19.22", msgs: [
    { who: "user", text: "Assalamualaikum, berapa SPP bulanan?", at: "19.20" },
    { who: "bot", text: "SPP bulanan sebesar Rp 1.350.000 sudah termasuk makan tiga kali sehari dan asrama.", source: "Rincian Biaya.pdf", at: "19.20" },
    { who: "user", text: "Terima kasih banyak", at: "19.22" },
  ] },
  { id: "c2", name: "Calon wali 0857••••9120", channel: "Telegram", status: "HANDOFF", last: "7 Des, 20.14", msgs: [
    { who: "user", text: "Apakah santri boleh membawa laptop?", at: "20.14" },
    { who: "bot", text: NO_ANSWER, at: "20.14" },
  ] },
  { id: "c3", name: "Calon wali 0821••••7788", channel: "WhatsApp", status: "ACTIVE", last: "6 Des, 10.05", msgs: [
    { who: "user", text: "Uang pangkal bisa dicicil?", at: "10.04" },
    { who: "bot", text: "Uang pangkal sebesar Rp 6.500.000 dan biaya pendaftaran Rp 250.000. Uang pangkal dapat dicicil 3 kali.", source: "Rincian Biaya.pdf", at: "10.05" },
  ] },
];

export const WEEK = [6, 9, 7, 12, 10, 4, 3, 8, 11, 9, 14, 13, 6, 5];
