// Sample data and double-entry helpers for the accounting demo. All names and amounts are fictional.

export type AccType = "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
export type JType = "INCOME" | "EXPENSE" | null;
export type InvStatus = "DRAFT" | "SENT" | "PAID" | "CANCELLED";

export interface Account { id: string; code: string; name: string; type: AccType; parent: string }
export interface Line { acc: string; debit: number; credit: number }
export interface Journal {
  id: number; date: string; created: string; ref: string; desc: string;
  type: JType; projectId?: string; lines: Line[];
}
export interface Client { id: string; name: string }
export interface Project { id: string; name: string; clientId: string }
export interface InvItem { desc: string; qty: number; price: number }
export interface Invoice {
  id: number; number: string; clientId: string; projectId: string; issue: string; due: string;
  items: InvItem[]; taxRate?: number; status: InvStatus; paidJournal?: number; cancelJournal?: number;
}

export const TYPES: { code: AccType; no: string; name: string; normal: "Debit" | "Credit" }[] = [
  { code: "ASSET", no: "1", name: "Aset", normal: "Debit" },
  { code: "LIABILITY", no: "2", name: "Kewajiban", normal: "Credit" },
  { code: "EQUITY", no: "3", name: "Ekuitas", normal: "Credit" },
  { code: "REVENUE", no: "4", name: "Pendapatan", normal: "Credit" },
  { code: "EXPENSE", no: "5", name: "Beban", normal: "Debit" },
];

export const LEVEL1: { code: string; name: string; type: AccType }[] = [
  { code: "1.1", name: "Aset Lancar", type: "ASSET" },
  { code: "2.1", name: "Kewajiban Lancar", type: "LIABILITY" },
  { code: "3.1", name: "Modal", type: "EQUITY" },
  { code: "4.1", name: "Pendapatan Usaha", type: "REVENUE" },
  { code: "5.1", name: "Beban Usaha", type: "EXPENSE" },
];

export const ACCOUNTS: Account[] = [
  { id: "1.1.1", code: "1.1.1", name: "Kas dan Bank", type: "ASSET", parent: "Aset Lancar" },
  { id: "1.1.2", code: "1.1.2", name: "Piutang Usaha", type: "ASSET", parent: "Aset Lancar" },
  { id: "2.1.1", code: "2.1.1", name: "Utang Pajak", type: "LIABILITY", parent: "Kewajiban Lancar" },
  { id: "3.1.1", code: "3.1.1", name: "Modal Awal", type: "EQUITY", parent: "Modal" },
  { id: "4.1.1", code: "4.1.1", name: "Pendapatan Pengembangan Sistem", type: "REVENUE", parent: "Pendapatan Usaha" },
  { id: "4.1.2", code: "4.1.2", name: "Pendapatan Pemeliharaan", type: "REVENUE", parent: "Pendapatan Usaha" },
  { id: "5.1.1", code: "5.1.1", name: "Beban Gaji", type: "EXPENSE", parent: "Beban Usaha" },
  { id: "5.1.2", code: "5.1.2", name: "Beban Server dan Hosting", type: "EXPENSE", parent: "Beban Usaha" },
  { id: "5.1.3", code: "5.1.3", name: "Beban Operasional", type: "EXPENSE", parent: "Beban Usaha" },
  { id: "5.1.4", code: "5.1.4", name: "Beban Pemasaran", type: "EXPENSE", parent: "Beban Usaha" },
];

export const CLIENTS: Client[] = [
  { id: "c1", name: "Universitas Contoh" },
  { id: "c2", name: "PT Nusantara Digital" },
  { id: "c3", name: "Klinik Sehat Bersama" },
];

export const PROJECTS: Project[] = [
  { id: "p1", name: "Portal Akademik", clientId: "c1" },
  { id: "p2", name: "Sistem Absensi Pegawai", clientId: "c1" },
  { id: "p3", name: "Aplikasi Klinik", clientId: "c3" },
  { id: "p4", name: "Dashboard Analitik", clientId: "c2" },
];

const byId = (id: string) => ACCOUNTS.find((a) => a.id === id);
export const acc = (id: string) => byId(id);
export const clientName = (id?: string) => CLIENTS.find((c) => c.id === id)?.name ?? "—";
export const project = (id?: string) => PROJECTS.find((p) => p.id === id);
export const typeNo = (t: AccType) => TYPES.find((x) => x.code === t)!.no;
export const typeName = (t: AccType) => TYPES.find((x) => x.code === t)!.name;
export const accLabel = (a: Account) => `${typeNo(a.type)}-${typeName(a.type)} / ${a.parent} / ${a.code}-${a.name}`;

export const rp = (n: number) => {
  const s = Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (n < 0 ? "−" : "") + s;
};
const MON = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
export const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
export const monShort = (i: number) => MON[i];
export const fmtDate = (d: string) => `${d.slice(8, 10)} ${MON[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`;
export const TODAY = "2026-12-08";

// ---- journal construction ----
const income = (assetId: string, revId: string, amount: number): Line[] => [
  { acc: assetId, debit: amount, credit: 0 }, { acc: revId, debit: 0, credit: amount },
];
const expense = (assetId: string, expId: string, amount: number): Line[] => [
  { acc: expId, debit: amount, credit: 0 }, { acc: assetId, debit: 0, credit: amount },
];

export function incomeLines(assetId: string, revId: string, amount: number) { return income(assetId, revId, amount); }
export function expenseLines(assetId: string, expId: string, amount: number, taxRate = 0, taxAcc = "2.1.1"): Line[] {
  if (!taxRate) return expense(assetId, expId, amount);
  const tax = Math.round((amount * taxRate) / 100);
  return [
    { acc: expId, debit: amount, credit: 0 },
    { acc: assetId, debit: 0, credit: amount - tax },
    { acc: taxAcc, debit: 0, credit: tax },
  ];
}
export function invoiceLines(assetId: string, revId: string, total: number, taxRate = 0, taxAcc = "2.1.1"): Line[] {
  if (!taxRate) return income(assetId, revId, total);
  const tax = Math.round((total * taxRate) / 100);
  return [
    { acc: assetId, debit: total, credit: 0 },
    { acc: revId, debit: 0, credit: total - tax },
    { acc: taxAcc, debit: 0, credit: tax },
  ];
}
export const reverse = (lines: Line[]): Line[] => lines.map((l) => ({ acc: l.acc, debit: l.credit, credit: l.debit }));

type Seed = [string, "I" | "E", string, number, string, string?];
const SEEDS: Seed[] = [
  ["2026-01-12", "I", "Pelunasan pengembangan Portal Akademik", 45000000, "4.1.1", "p1"],
  ["2026-01-30", "E", "Gaji tim Januari", 18000000, "5.1.1"],
  ["2026-02-05", "E", "Sewa server cloud triwulan I", 2400000, "5.1.2", "p2"],
  ["2026-02-18", "I", "Termin 1 Aplikasi Klinik", 30000000, "4.1.1", "p3"],
  ["2026-02-27", "E", "Gaji tim Februari", 18000000, "5.1.1"],
  ["2026-03-10", "I", "Pemeliharaan Portal Akademik Maret", 6500000, "4.1.2", "p1"],
  ["2026-03-30", "E", "Gaji tim Maret", 18000000, "5.1.1"],
  ["2026-04-08", "I", "Termin 2 Aplikasi Klinik", 30000000, "4.1.1", "p3"],
  ["2026-04-15", "E", "Domain dan sertifikat SSL", 1250000, "5.1.2"],
  ["2026-05-06", "I", "Uang muka Dashboard Analitik", 26000000, "4.1.1", "p4"],
  ["2026-05-29", "E", "Gaji tim Mei", 19500000, "5.1.1"],
  ["2026-06-14", "E", "Iklan media sosial", 3000000, "5.1.4"],
  ["2026-06-26", "I", "Pelunasan Dashboard Analitik", 26000000, "4.1.1", "p4"],
  ["2026-07-09", "I", "Pemeliharaan Portal Akademik Juli", 6500000, "4.1.2", "p1"],
  ["2026-07-30", "E", "Gaji tim Juli", 19500000, "5.1.1"],
  ["2026-08-11", "E", "Langganan alat kolaborasi", 1800000, "5.1.3"],
  ["2026-08-28", "I", "Pengembangan modul presensi", 22000000, "4.1.1", "p2"],
  ["2026-09-12", "E", "Sewa server cloud triwulan III", 2400000, "5.1.2", "p2"],
  ["2026-09-29", "E", "Gaji tim September", 19500000, "5.1.1"],
  ["2026-10-14", "I", "Pemeliharaan Aplikasi Klinik Oktober", 7500000, "4.1.2", "p3"],
  ["2026-10-30", "E", "Gaji tim Oktober", 19500000, "5.1.1"],
  ["2026-11-10", "I", "Termin 3 Aplikasi Klinik", 28000000, "4.1.1", "p3"],
  ["2026-11-27", "E", "Gaji tim November", 19500000, "5.1.1"],
  ["2026-12-03", "E", "Pelatihan tim dan sertifikasi", 4200000, "5.1.3"],
];

export const nextRef = (id: number) => `JRN-2026-${String(id).padStart(3, "0")}`;

export function seedJournals(): Journal[] {
  const out: Journal[] = [{
    id: 1, date: "2026-01-02", created: "2026-01-02", ref: nextRef(1), desc: "Setoran modal awal", type: null,
    lines: [{ acc: "1.1.1", debit: 250000000, credit: 0 }, { acc: "3.1.1", debit: 0, credit: 250000000 }],
  }];
  SEEDS.forEach(([date, k, desc, amt, a, p], i) => {
    const id = i + 2;
    out.push({
      id, date, created: date, ref: nextRef(id), desc, type: k === "I" ? "INCOME" : "EXPENSE", projectId: p,
      lines: k === "I" ? income("1.1.1", a, amt) : expense("1.1.1", a, amt),
    });
  });
  return out;
}

// Journal ids in the seed that invoices 1-3 were paid with.
const jid = (desc: string) => seedJournals().find((j) => j.desc === desc)!.id;
export function seedInvoices(): Invoice[] {
  return [
    { id: 1, number: "INV/2026/001", clientId: "c3", projectId: "p3", issue: "2026-02-10", due: "2026-02-24", status: "PAID", paidJournal: jid("Termin 1 Aplikasi Klinik"), items: [{ desc: "Termin 1 pengembangan Aplikasi Klinik", qty: 1, price: 30000000 }] },
    { id: 2, number: "INV/2026/002", clientId: "c3", projectId: "p3", issue: "2026-04-01", due: "2026-04-15", status: "PAID", paidJournal: jid("Termin 2 Aplikasi Klinik"), items: [{ desc: "Termin 2 pengembangan Aplikasi Klinik", qty: 1, price: 30000000 }] },
    { id: 3, number: "INV/2026/003", clientId: "c3", projectId: "p3", issue: "2026-11-01", due: "2026-11-15", status: "PAID", paidJournal: jid("Termin 3 Aplikasi Klinik"), items: [{ desc: "Termin 3 pengembangan Aplikasi Klinik", qty: 1, price: 28000000 }] },
    { id: 4, number: "INV/2026/004", clientId: "c2", projectId: "p4", issue: "2026-11-28", due: "2026-12-12", status: "SENT", taxRate: 2, items: [{ desc: "Modul laporan tambahan Dashboard Analitik", qty: 1, price: 18000000 }, { desc: "Pelatihan pengguna", qty: 2, price: 1500000 }] },
    { id: 5, number: "INV/2026/005", clientId: "c1", projectId: "p1", issue: "2026-12-05", due: "2026-12-19", status: "DRAFT", items: [{ desc: "Pemeliharaan Portal Akademik Desember", qty: 1, price: 6500000 }] },
    { id: 6, number: "INV/2026/006", clientId: "c1", projectId: "p2", issue: "2026-09-01", due: "2026-09-15", status: "CANCELLED", items: [{ desc: "Lisensi aplikasi (dibatalkan klien)", qty: 1, price: 12000000 }] },
  ];
}

export const invTotal = (i: Invoice) => i.items.reduce((s, x) => s + x.qty * x.price, 0);

// ---- derived numbers ----
export const accTypeOf = (id: string): AccType => byId(id)!.type;

/** Nominal shown for a journal: revenue net for income, expense for expense, total debit otherwise. */
export function amountOf(j: Journal): number {
  if (j.type === "INCOME") return j.lines.reduce((s, l) => (accTypeOf(l.acc) === "REVENUE" ? s + l.credit - l.debit : s), 0);
  if (j.type === "EXPENSE") return j.lines.reduce((s, l) => (accTypeOf(l.acc) === "EXPENSE" ? s + l.debit - l.credit : s), 0);
  return j.lines.reduce((s, l) => s + l.debit, 0);
}

export const inRange = (d: string, from: string, to: string) => (!from || d >= from) && (!to || d <= to);

export function totals(js: Journal[], from = "", to = "") {
  let pemasukan = 0, pengeluaran = 0;
  for (const j of js) {
    if (!inRange(j.date, from, to)) continue;
    for (const l of j.lines) {
      const t = accTypeOf(l.acc);
      if (t === "REVENUE") pemasukan += l.credit - l.debit;
      if (t === "EXPENSE") pengeluaran += l.debit - l.credit;
    }
  }
  return { pemasukan, pengeluaran, saldo: pemasukan - pengeluaran };
}

/** Signed balance of one account (in its normal direction) up to and including a date. */
export function balance(js: Journal[], id: string, to = "", from = ""): number {
  const t = accTypeOf(id);
  const debitNormal = t === "ASSET" || t === "EXPENSE";
  let b = 0;
  for (const j of js) {
    if (!inRange(j.date, from, to)) continue;
    for (const l of j.lines) if (l.acc === id) b += debitNormal ? l.debit - l.credit : l.credit - l.debit;
  }
  return b;
}

export function projectStats(js: Journal[], pid: string) {
  let pemasukan = 0, pengeluaran = 0;
  for (const j of js) {
    if (j.projectId !== pid) continue;
    for (const l of j.lines) {
      const t = accTypeOf(l.acc);
      if (t === "REVENUE") pemasukan += l.credit - l.debit;
      if (t === "EXPENSE") pengeluaran += l.debit - l.credit;
    }
  }
  return { pemasukan, pengeluaran, saldo: pemasukan - pengeluaran };
}
