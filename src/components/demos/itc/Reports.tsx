import { useState } from "react";
import { ACCOUNTS, TODAY, accLabel, acc, accTypeOf, balance, fmtDate, inRange, rp, type Journal } from "./data";
import { Field } from "./ui";

type Tab = "neraca" | "labaRugi" | "bukuBesar";
const TABS: { id: Tab; label: string }[] = [
  { id: "neraca", label: "Neraca" },
  { id: "labaRugi", label: "Laba rugi" },
  { id: "bukuBesar", label: "Buku besar" },
];

function Rows({ items }: { items: { code: string; name: string; amount: number }[] }) {
  return (
    <div className="itc-tablebox">
      <table>
        <thead><tr><th>Kode</th><th>Nama akun</th><th className="r">Jumlah</th></tr></thead>
        <tbody>
          {items.map((r) => <tr key={r.code}><td className="mut">{r.code}</td><td>{r.name}</td><td className="r">{rp(r.amount)}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

function Neraca({ js }: { js: Journal[] }) {
  const [asOf, setAsOf] = useState(TODAY);
  const list = (t: string) => ACCOUNTS.filter((a) => a.type === t).map((a) => ({ code: a.code, name: a.name, amount: balance(js, a.id, asOf) }));
  const aset = list("ASSET"), kew = list("LIABILITY"), eq = list("EQUITY");
  const rev = ACCOUNTS.filter((a) => a.type === "REVENUE").reduce((s, a) => s + balance(js, a.id, asOf), 0);
  const exp = ACCOUNTS.filter((a) => a.type === "EXPENSE").reduce((s, a) => s + balance(js, a.id, asOf), 0);
  const laba = rev - exp;
  const sum = (r: { amount: number }[]) => r.reduce((s, x) => s + x.amount, 0);
  const tAset = sum(aset), tKew = sum(kew), tEq = sum(eq) + laba;
  return (
    <>
      <div className="itc-card itc-filters"><Field label="Per tanggal"><input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} /></Field></div>
      <div className="itc-card">
        <p className="itc-kicker">Neraca keuangan</p>
        <p className="mut">Per {fmtDate(asOf)}</p>
        <div className="itc-grid2 top">
          <div>
            <h3 className="itc-cap">Aset</h3>
            <Rows items={aset} />
            <p className="itc-total"><span>Total aset</span><b>Rp {rp(tAset)}</b></p>
          </div>
          <div>
            <h3 className="itc-cap">Kewajiban dan ekuitas</h3>
            <p className="itc-mini">Kewajiban</p><Rows items={kew} />
            <p className="itc-total"><span>Total kewajiban</span><b>Rp {rp(tKew)}</b></p>
            <p className="itc-mini">Ekuitas</p>
            <Rows items={[...eq, { code: "—", name: "Laba berjalan", amount: laba }]} />
            <p className="itc-total"><span>Total ekuitas</span><b>Rp {rp(tEq)}</b></p>
            <p className="itc-total grand"><span>Total kewajiban dan ekuitas</span><b>Rp {rp(tKew + tEq)}</b></p>
          </div>
        </div>
        <p className={`itc-balance ${tAset === tKew + tEq ? "ok" : "bad"}`}>{tAset === tKew + tEq ? "Seimbang: aset = kewajiban + ekuitas" : "Tidak seimbang"}</p>
      </div>
    </>
  );
}

function LabaRugi({ js }: { js: Journal[] }) {
  const [from, setFrom] = useState("2026-01-01");
  const [to, setTo] = useState(TODAY);
  const rows = (t: string) => ACCOUNTS.filter((a) => a.type === t).map((a) => ({ code: a.code, name: a.name, amount: balance(js, a.id, to, from) })).filter((r) => r.amount !== 0);
  const rev = rows("REVENUE"), exp = rows("EXPENSE");
  const tr = rev.reduce((s, r) => s + r.amount, 0), te = exp.reduce((s, r) => s + r.amount, 0);
  return (
    <>
      <div className="itc-card itc-filters">
        <Field label="Dari tanggal"><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
        <Field label="Sampai tanggal"><input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
      </div>
      <div className="itc-card">
        <h2 className="itc-h2">Pendapatan</h2><Rows items={rev} />
        <p className="itc-sumline pos">Total pendapatan Rp {rp(tr)}</p>
        <h2 className="itc-h2">Beban</h2><Rows items={exp} />
        <p className="itc-sumline neg">Total beban Rp {rp(te)}</p>
        <p className="itc-net">{tr - te >= 0 ? "Laba bersih" : "Rugi bersih"}: <b className={tr - te >= 0 ? "pos" : "neg"}>Rp {rp(Math.abs(tr - te))}</b></p>
      </div>
    </>
  );
}

function BukuBesar({ js }: { js: Journal[] }) {
  const [id, setId] = useState("1.1.1");
  const [from, setFrom] = useState("2026-01-01");
  const [to, setTo] = useState(TODAY);
  const a = acc(id)!;
  const debitNormal = accTypeOf(id) === "ASSET" || accTypeOf(id) === "EXPENSE";
  const opening = from ? balance(js, id, prevDay(from)) : 0;
  let run = opening;
  const lines = [...js]
    .filter((j) => inRange(j.date, from, to))
    .sort((x, y) => x.date.localeCompare(y.date) || x.id - y.id)
    .flatMap((j) => j.lines.filter((l) => l.acc === id).map((l) => ({ j, l })));
  const rows = lines.map(({ j, l }) => { run += debitNormal ? l.debit - l.credit : l.credit - l.debit; return { j, l, run }; });
  return (
    <>
      <div className="itc-card itc-filters">
        <Field label="Akun">
          <select value={id} onChange={(e) => setId(e.target.value)}>{ACCOUNTS.map((x) => <option key={x.id} value={x.id}>{accLabel(x)}</option>)}</select>
        </Field>
        <Field label="Dari tanggal"><input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
        <Field label="Sampai tanggal"><input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
      </div>
      <div className="itc-card">
        <h2 className="itc-h2">{a.code} — {a.name}</h2>
        <p className="mut">Saldo awal Rp {rp(opening)}</p>
        <div className="itc-tablebox">
          <table>
            <thead><tr><th>Tanggal</th><th>Ref.</th><th>Keterangan</th><th className="r">Debit</th><th className="r">Kredit</th><th className="r">Saldo</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={6} className="empty">Tidak ada mutasi pada periode ini.</td></tr>}
              {rows.map(({ j, l, run: r }, i) => (
                <tr key={i}><td>{fmtDate(j.date)}</td><td className="mut">{j.ref}</td><td className="trunc mut">{j.desc}</td><td className="r">{l.debit ? rp(l.debit) : "—"}</td><td className="r">{l.credit ? rp(l.credit) : "—"}</td><td className="r strong">{rp(r)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="itc-sumline">Saldo akhir Rp {rp(run)}</p>
      </div>
    </>
  );
}

function prevDay(d: string) {
  const t = new Date(`${d}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() - 1);
  return t.toISOString().slice(0, 10);
}

export default function Reports({ js }: { js: Journal[] }) {
  const [tab, setTab] = useState<Tab>("neraca");
  return (
    <div className="itc-stack">
      <div className="itc-head"><h1>Laporan keuangan</h1></div>
      <div className="itc-tabs" role="tablist">
        {TABS.map((t) => <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={tab === t.id ? "on" : ""} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>
      {tab === "neraca" && <Neraca js={js} />}
      {tab === "labaRugi" && <LabaRugi js={js} />}
      {tab === "bukuBesar" && <BukuBesar js={js} />}
    </div>
  );
}
