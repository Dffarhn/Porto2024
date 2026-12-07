import { useMemo, useState } from "react";
import { ACCOUNTS, CLIENTS, LEVEL1, PROJECTS, TYPES, clientName, projectStats, rp, typeName, type Journal } from "./data";
import { Field } from "./ui";

export function ClientProjects({ js }: { js: Journal[] }) {
  const [client, setClient] = useState("");
  const [q, setQ] = useState("");
  const rows = useMemo(
    () => PROJECTS.filter((p) => (!client || p.clientId === client) && p.name.toLowerCase().includes(q.toLowerCase())).map((p) => ({ p, ...projectStats(js, p.id) })),
    [js, client, q],
  );
  const tot = rows.reduce((a, r) => ({ in: a.in + r.pemasukan, out: a.out + r.pengeluaran }), { in: 0, out: 0 });
  const saldo = tot.in - tot.out;
  return (
    <div className="itc-stack">
      <div className="itc-head"><h1>Client Projects</h1></div>
      <div className="itc-card itc-filters">
        <Field label="Client"><select value={client} onChange={(e) => setClient(e.target.value)}><option value="">Semua</option>{CLIENTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
        <Field label="Cari project"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nama project" /></Field>
      </div>
      <div className="itc-grid3">
        <div className="itc-card"><p className="sec">Total laba / rugi</p><p className={`big${saldo < 0 ? " neg" : " pos"}`}>{saldo < 0 ? "−" : ""} Rp {rp(Math.abs(saldo))}</p></div>
        <div className="itc-card in"><p className="sec">Pemasukan</p><p className="big">Rp {rp(tot.in)}</p></div>
        <div className="itc-card out"><p className="sec">Pengeluaran</p><p className="big">Rp {rp(tot.out)}</p></div>
      </div>
      <div className="itc-card flush">
        <div className="itc-tablebox bare">
          <table>
            <thead><tr><th>Project</th><th>Client</th><th className="r">Pemasukan</th><th className="r">Pengeluaran</th><th className="r">Laba / Rugi</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={5} className="empty">Belum ada project</td></tr>}
              {rows.map(({ p, pemasukan, pengeluaran, saldo: sd }) => (
                <tr key={p.id}>
                  <td className="strong">{p.name}</td><td className="mut">{clientName(p.clientId)}</td>
                  <td className="r">Rp {rp(pemasukan)}</td><td className="r">Rp {rp(pengeluaran)}</td>
                  <td className={`r strong${sd < 0 ? " neg" : " pos"}`}>{sd < 0 ? "−" : ""} Rp {rp(Math.abs(sd))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function Accounts() {
  const [tab, setTab] = useState<"types" | "level1" | "level2">("level2");
  return (
    <div className="itc-stack">
      <div className="itc-head"><h1>Akun Keuangan</h1></div>
      <div className="itc-tabs" role="tablist">
        {([["types", "Tipe Akun"], ["level1", "Akun Level 1"], ["level2", "Akun Level 2"]] as const).map(([id, l]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>
      <div className="itc-card flush">
        <div className="itc-tablebox bare">
          {tab === "types" && (
            <table>
              <thead><tr><th>Kode</th><th>Nama</th><th>Saldo Normal</th><th>Sistem</th></tr></thead>
              <tbody>{TYPES.map((t) => <tr key={t.code}><td>{t.no}</td><td className="strong">{t.name}</td><td>{t.normal}</td><td><span className="itc-badge gray">Sistem</span></td></tr>)}</tbody>
            </table>
          )}
          {tab === "level1" && (
            <table>
              <thead><tr><th>Kode</th><th>Nama</th><th>Tipe Akun</th><th>Status</th></tr></thead>
              <tbody>{LEVEL1.map((a) => <tr key={a.code}><td>{a.code}</td><td className="strong">{a.name}</td><td>{typeName(a.type)}</td><td><span className="itc-badge green">Aktif</span></td></tr>)}</tbody>
            </table>
          )}
          {tab === "level2" && (
            <table>
              <thead><tr><th>Kode</th><th>Nama</th><th>Parent</th><th>Tipe Akun</th><th>Status</th></tr></thead>
              <tbody>{ACCOUNTS.map((a) => <tr key={a.id}><td>{a.code}</td><td className="strong">{a.name}</td><td className="mut">{a.parent}</td><td>{typeName(a.type)}</td><td><span className="itc-badge green">Aktif</span></td></tr>)}</tbody>
            </table>
          )}
        </div>
      </div>
      <p className="mut">Hierarki akun: Tipe → Level 1 → Level 2 (akun posting). Jurnal hanya bisa memakai akun Level 2.</p>
    </div>
  );
}
