import { useState } from "react";
import { ACCOUNTS, MONTHS, PROJECTS, amountOf, balance, clientName, fmtDate, invTotal, monShort, projectStats, rp, totals, type Journal } from "./data";
import { JournalDetail } from "./Journals";
import type { Store } from "./ui";

function periodRange(year: number, month: number): [string, string] {
  if (!month) return [`${year}-01-01`, `${year}-12-31`];
  const m = String(month).padStart(2, "0");
  const last = new Date(year, month, 0).getDate();
  return [`${year}-${m}-01`, `${year}-${m}-${String(last).padStart(2, "0")}`];
}

export default function Dashboard({ s }: { s: Store }) {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(0);
  const [detail, setDetail] = useState<Journal | null>(null);
  const [from, to] = periodRange(year, month);
  const label = month ? `${monShort(month - 1)} ${year}` : `Tahun ${year}`;
  const t = totals(s.journals, from, to);
  const aset = ACCOUNTS.filter((a) => a.type === "ASSET").reduce((sum, a) => sum + balance(s.journals, a.id), 0);

  const trend = Array.from({ length: 12 }, (_, i) => {
    const [f, e] = periodRange(year, i + 1);
    const x = totals(s.journals, f, e);
    return { l: monShort(i), in: x.pemasukan, out: x.pengeluaran };
  });
  const max = Math.max(1, ...trend.flatMap((x) => [x.in, x.out]));
  const recent = [...s.journals].filter((j) => j.date >= from && j.date <= to).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 6);
  const open = s.invoices.filter((i) => i.status === "SENT" || i.status === "DRAFT");
  const outstanding = open.reduce((sum, i) => sum + invTotal(i), 0);

  return (
    <div className="itc-stack">
      <div className="itc-head">
        <h1>Overview</h1>
        <div className="itc-row">
          <label className="itc-inline"><span>Periode</span>
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
              <option value={0}>Semua (tahun)</option>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </label>
          <select value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label="Tahun">
            <option>2025</option><option>2026</option>
          </select>
        </div>
      </div>

      <div className="itc-grid4">
        <div className="itc-card"><p className="sec">Pendapatan</p><p className="big">Rp {rp(t.pemasukan)}</p><p className="mut">{label}</p></div>
        <div className="itc-card"><p className="sec">Pengeluaran</p><p className="big">Rp {rp(t.pengeluaran)}</p><p className="mut">{label}</p></div>
        <div className="itc-card"><p className="sec">Saldo</p><p className={`big${t.saldo < 0 ? " neg" : ""}`}>{t.saldo < 0 ? "−" : ""} Rp {rp(Math.abs(t.saldo))}</p><p className="mut">{label}</p></div>
        <div className="itc-card"><p className="sec">Total Aset</p><p className="big">Rp {rp(aset)}</p><p className="mut">Saldo akun aset</p></div>
      </div>

      <div className="itc-grid2">
        <div className="itc-card">
          <h2>Pendapatan vs Pengeluaran ({year})</h2>
          <div className="itc-chart" role="img" aria-label="Grafik pendapatan dan pengeluaran per bulan">
            {trend.map((x) => (
              <div className="col" key={x.l} title={`${x.l}: pendapatan Rp ${rp(x.in)}, pengeluaran Rp ${rp(x.out)}`}>
                <div className="bars"><i className="in" style={{ height: `${(x.in / max) * 100}%` }} /><i className="out" style={{ height: `${(x.out / max) * 100}%` }} /></div>
                <span>{x.l}</span>
              </div>
            ))}
          </div>
          <p className="itc-legend"><i className="in" />Pendapatan <i className="out" />Pengeluaran</p>
        </div>

        <div className="itc-card">
          <h2>Transaksi terbaru ({label})</h2>
          <div className="itc-tablebox">
            <table>
              <thead><tr><th>Tanggal</th><th>No. Ref</th><th>Deskripsi</th><th className="r">Nominal</th></tr></thead>
              <tbody>
                {recent.length === 0 && <tr><td colSpan={4} className="empty">Belum ada transaksi</td></tr>}
                {recent.map((j) => (
                  <tr key={j.id} className="click" onClick={() => setDetail(j)}>
                    <td>{fmtDate(j.date)}</td><td>{j.ref}</td><td className="trunc mut">{j.desc}</td><td className="r">Rp {rp(amountOf(j))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="itc-link" onClick={() => s.go({ name: "journals" })}>Lihat semua →</button>
        </div>
      </div>

      <div className="itc-grid2">
        <div className="itc-card">
          <h2>Invoice belum lunas</h2>
          <p className="big">Rp {rp(outstanding)}</p>
          <p className="mut">{open.length} invoice draft atau terkirim</p>
          <button type="button" className="itc-link" onClick={() => s.go({ name: "invoices" })}>Detail →</button>
        </div>
        <div className="itc-card">
          <h2>Ringkasan project</h2>
          <div className="itc-tablebox">
            <table>
              <thead><tr><th>Project</th><th>Client</th><th className="r">Saldo</th></tr></thead>
              <tbody>
                {PROJECTS.map((p) => {
                  const x = projectStats(s.journals, p.id);
                  return (
                    <tr key={p.id}>
                      <td>{p.name}</td><td className="mut">{clientName(p.clientId)}</td>
                      <td className={`r strong${x.saldo < 0 ? " neg" : ""}`}>{x.saldo < 0 ? "−" : ""} Rp {rp(Math.abs(x.saldo))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <button type="button" className="itc-link" onClick={() => s.go({ name: "projects" })}>Lihat semua →</button>
        </div>
      </div>

      {detail && <JournalDetail j={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}
