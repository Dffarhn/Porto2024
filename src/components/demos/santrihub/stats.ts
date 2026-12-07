import { STUDENTS, TODAY, addDays, pages, type Bill, type Sess } from "./data";

export const inWindow = (s: Sess, days = 30) => !s.open && s.date > addDays(TODAY, -days - 1) && s.date <= TODAY;

export interface Totals { hadir: number; izin: number; alpha: number; percent: number | null; sessions: number; setoran: number; murajaah: number }

export function totals(sessions: Sess[], sid?: string, hid?: string): Totals {
  const t: Totals = { hadir: 0, izin: 0, alpha: 0, percent: null, sessions: 0, setoran: 0, murajaah: 0 };
  for (const s of sessions) {
    if (!inWindow(s) || (hid && s.hid !== hid)) continue;
    let any = false;
    for (const r of s.recs) {
      if (sid && r.sid !== sid) continue;
      if (!r.status) continue;
      any = true;
      t[r.status]++;
      t.setoran += pages(r.set);
      t.murajaah += pages(r.mur);
    }
    if (any) t.sessions++;
  }
  const n = t.hadir + t.izin + t.alpha;
  t.percent = n ? Math.round((t.hadir / n) * 100) : null;
  return t;
}

export function weekly(sessions: Sess[], n = 5) {
  const out: { start: string; percent: number | null; total: number }[] = [];
  for (let k = n - 1; k >= 0; k--) {
    const end = addDays(TODAY, -7 * k);
    const start = addDays(end, -6);
    let h = 0, tot = 0;
    for (const s of sessions) {
      if (s.open || s.date < start || s.date > end) continue;
      for (const r of s.recs) if (r.status) { tot++; if (r.status === "hadir") h++; }
    }
    out.push({ start, total: tot, percent: tot ? Math.round((h / tot) * 100) : null });
  }
  return out;
}

export function perStudent(sessions: Sess[]) {
  return STUDENTS.map((s) => ({ s, t: totals(sessions, s.id) }));
}

export function billing(bills: Bill[]) {
  const periods = [...new Set(bills.map((b) => b.period))].sort();
  const months = periods.map((p) => {
    const list = bills.filter((b) => b.period === p);
    return { period: p, paid: list.filter((b) => b.paidAt).reduce((n, b) => n + b.amount, 0), unpaid: list.filter((b) => !b.paidAt).reduce((n, b) => n + b.amount, 0) };
  });
  const unpaid = bills.filter((b) => !b.paidAt);
  const overdue = unpaid.filter((b) => b.due < TODAY);
  return {
    months,
    unpaid: unpaid.reduce((n, b) => n + b.amount, 0), unpaidCount: unpaid.length, unpaidStudents: new Set(unpaid.map((b) => b.sid)).size,
    overdue: overdue.reduce((n, b) => n + b.amount, 0), overdueCount: overdue.length,
  };
}
