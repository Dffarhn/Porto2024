// Fictional pesantren, santri, sessions and bills for the SantriHub demo. Nothing here is real data.

export type Status = "hadir" | "izin" | "alpha";
export interface Rng { juz: number; from: number; to: number }
export interface Rec { sid: string; status: Status | null; set?: Rng; mur?: Rng; note?: string; corrected?: boolean }
export interface Sess { id: string; hid: string; date: string; cat: string; open: boolean; recs: Rec[] }
export interface Leave { id: string; sid: string; date: string; cat: string | null; reason: string; status: "menunggu" | "disetujui" | "ditolak"; note?: string }
export interface Bill { id: string; sid: string; period: string; amount: number; due: string; paidAt?: string; via?: string }
export interface Student { id: string; name: string; nis: string; hid: string; room: string; juz: number; p: number }

export const TODAY = "2026-12-08";
export const PAGES_PER_JUZ = 20;
export const CATEGORIES = ["Subuh", "Murajaah", "Maghrib"];
export const PESANTREN = "Pesantren Contoh Darul Ilmi";
export const CHILD = "s1";
export const HALAQAH = [
  { id: "h1", name: "Halaqah Ali" },
  { id: "h2", name: "Halaqah Umar" },
];
export const hName = (id: string) => HALAQAH.find((h) => h.id === id)?.name ?? id;

const NAMES: [string, string, number, number][] = [
  ["Ahmad Fauzi", "h1", 29, 0.9], ["Muhammad Rizki", "h1", 28, 0.94], ["Abdullah Hakim", "h1", 30, 0.88], ["Yusuf Ramadhan", "h1", 29, 0.92],
  ["Ibrahim Naufal", "h1", 27, 0.9], ["Umar Faruq", "h1", 30, 0.86], ["Zaid Alfarisi", "h1", 28, 0.6], ["Hamzah Maulana", "h1", 29, 0.68],
  ["Salman Alfatih", "h1", 30, 0.95], ["Bilal Ardiansyah", "h1", 28, 0.9], ["Khalid Wicaksono", "h1", 27, 0.84], ["Idris Maulidi", "h1", 29, 0.91],
  ["Hasan Basri", "h2", 26, 0.93], ["Husain Anwar", "h2", 26, 0.89], ["Anas Kurniawan", "h2", 25, 0.9], ["Ayyub Pratama", "h2", 27, 0.72],
  ["Dawud Hidayat", "h2", 26, 0.95], ["Ismail Syafii", "h2", 25, 0.87], ["Luqman Hakim", "h2", 27, 0.92], ["Harun Rasyid", "h2", 26, 0.85],
];
export const STUDENTS: Student[] = NAMES.map(([name, hid, juz, p], i) => ({
  id: `s${i + 1}`, name, hid, juz, p, nis: String(24001 + i), room: `${hid === "h1" ? "A" : "B"}-${String((i % 6) + 1).padStart(2, "0")}`,
}));
export const stu = (id: string) => STUDENTS.find((s) => s.id === id)!;
export const codeOf = (s: Student) => `SH${s.nis}`;

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
export const dshort = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
export const addDays = (iso: string, n: number) => { const d = new Date(`${iso}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const rupiah = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const pages = (r?: Rng) => (r ? r.to - r.from + 1 : 0);
export const rangeText = (kind: "Setoran" | "Murajaah", r: Rng) => `${kind} · Juz ${r.juz} · hal. ${r.from === r.to ? r.from : `${r.from}–${r.to}`}`;
export const recText = (r: Rec) => [r.set && rangeText("Setoran", r.set), r.mur && rangeText("Murajaah", r.mur)].filter(Boolean).join(" | ");

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

export function seedSessions(): Sess[] {
  const r = rng(77);
  const out: Sess[] = [];
  for (let d = 28; d >= 1; d--) {
    const date = addDays(TODAY, -d);
    for (const h of HALAQAH) {
      const recs: Rec[] = STUDENTS.filter((s) => s.hid === h.id).map((s) => {
        const x = r();
        if (x > s.p) return { sid: s.id, status: r() < 0.55 ? "izin" : "alpha", note: undefined } as Rec;
        const rec: Rec = { sid: s.id, status: "hadir" };
        if (r() < 0.62) { const from = 1 + Math.floor(r() * 14); rec.set = { juz: s.juz, from, to: from + Math.floor(r() * 4) }; }
        if (r() < 0.7) { const from = 1 + Math.floor(r() * 12); rec.mur = { juz: s.juz + 1 > 30 ? 30 : s.juz + 1, from, to: from + 1 + Math.floor(r() * 5) }; }
        return rec;
      });
      out.push({ id: `p-${date}-${h.id}`, hid: h.id, date, cat: d % 2 ? "Subuh" : "Murajaah", open: false, recs });
    }
  }
  return out;
}

export function seedBills(): Bill[] {
  const r = rng(913);
  const out: Bill[] = [];
  const periods = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
  for (const s of STUDENTS) {
    periods.forEach((p, i) => {
      const due = `${p}-10`;
      const paidChance = [0.97, 0.95, 0.9, 0.82, 0.62, 0.3][i];
      const mine = s.id === CHILD;
      const paid = mine ? i <= 3 : r() < paidChance;
      out.push({ id: `b-${s.id}-${p}`, sid: s.id, period: p, amount: 450000, due, paidAt: paid ? `${p}-0${1 + Math.floor(r() * 8)}` : undefined, via: paid ? "Transfer" : undefined });
    });
  }
  return out;
}

export const seedLeaves = (): Leave[] => [
  { id: "l1", sid: CHILD, date: "2026-11-24", cat: "Subuh", reason: "Demam, istirahat di rumah sakit", status: "disetujui" },
  { id: "l2", sid: "s7", date: TODAY, cat: null, reason: "Pulang, acara keluarga", status: "menunggu" },
];

export const SCAN_NOTE = "Demo ini memakai pemindai simulasi. Aplikasi asli membaca barcode kartu lewat kamera atau alat scan.";
