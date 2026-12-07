import { Fragment, useMemo, useState, type ReactNode } from "react";
import {
  FACULTIES, LEVEL_COLOR, LEVEL_ID, SECTIONS, TOTAL_REGISTERED, cohort, dateId, flagged, levelOf, stats, summarize,
  type Result, type Student,
} from "./data";

type Tab = "dashboard" | "mahasiswa" | "laporan";

function bold(text: string): ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>));
}

function download(students: Student[]) {
  const head = ["Kode", "Gender", "Fakultas", "Tanggal", ...SECTIONS.flatMap((s) => [`${s.label} (skor)`, `${s.label} (tingkat)`])];
  const rows = students.map((s) => [s.code, s.gender, s.faculty, s.date, ...SECTIONS.flatMap((x) => [String(s.scores[x.key]), LEVEL_ID[levelOf(s.scores[x.key])]])]);
  const csv = "﻿" + [head, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "keepup-laporan-demo.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function Dashboard({ students, mine }: { students: Student[]; mine: boolean }) {
  const c = stats(students);
  const entries = [["Normal", c.Normal], ["Depresi", c.Depresi], ["Stress", c.Stress], ["Kecemasan", c.Kecemasan], ["Prokrastinasi", c.Prokrastinasi], ["Kecanduan Ponsel", c["Kecanduan Ponsel"]]] as const;
  const max = Math.max(1, ...entries.map((e) => e[1]));
  const female = students.filter((s) => s.gender === "Perempuan").length;
  const fPct = Math.round((female / students.length) * 100);
  const cards: [string, number, string][] = [
    ["Mahasiswa Mengalami Stress", c.Stress, "#2563eb"], ["Mahasiswa Prokrastinasi", c.Prokrastinasi, "#d97706"],
    ["Kecanduan Ponsel", c["Kecanduan Ponsel"], "#dc2626"], ["Kondisi Normal", c.Normal, "#16a34a"],
  ];
  return (
    <div className="ku-stack">
      <section>
        <h2 className="ku-h">Total Pengisi Kuisioner</h2>
        <div className="ku-card ku-total">
          <span className="ico" aria-hidden="true">👥</span>
          <div><p><b>{students.length}</b> dari {TOTAL_REGISTERED} mahasiswa</p><small>telah menyelesaikan kuisioner{mine ? " (termasuk hasil yang baru kamu kirim)" : ""}</small></div>
        </div>
      </section>
      <section>
        <h2 className="ku-h">Ringkasan Kondisi</h2>
        <div className="ku-grid4">
          {cards.map(([l, n, col]) => <div key={l} className="ku-stat" style={{ background: col }}><b>{n}</b><span>{l}</span></div>)}
        </div>
      </section>
      <div className="ku-grid-chart">
        <div className="ku-card">
          <h3 className="ku-ch">Grafik Hasil Kuisioner</h3>
          <div className="ku-bars" role="img" aria-label="Jumlah mahasiswa per kondisi">
            {entries.map(([l, n]) => (
              <div key={l} className="b"><span className="v">{n}</span><i style={{ height: `${(n / max) * 100}%` }} /><span className="l">{l}</span></div>
            ))}
          </div>
        </div>
        <div className="ku-card">
          <h3 className="ku-ch">Jenis Kelamin</h3>
          <div className="ku-pie" style={{ background: `conic-gradient(#2563eb 0 ${fPct}%, #93c5fd ${fPct}% 100%)` }} role="img" aria-label={`${fPct}% perempuan`} />
          <p className="ku-legend"><i style={{ background: "#2563eb" }} />Perempuan {female} <i style={{ background: "#93c5fd" }} />Laki-laki {students.length - female}</p>
        </div>
      </div>
    </div>
  );
}

function Mahasiswa({ students, toast }: { students: Student[]; toast: (t: string) => void }) {
  const [q, setQ] = useState("");
  const [fac, setFac] = useState("");
  const [cond, setCond] = useState("");
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<Student | null>(null);
  const rows = useMemo(
    () => students.filter((s) => (!q || s.code.toLowerCase().includes(q.toLowerCase())) && (!fac || s.faculty === fac) && (!cond || flagged(s.scores, cond as never))),
    [students, q, fac, cond],
  );
  const per = 10;
  const pages = Math.max(1, Math.ceil(rows.length / per));
  const cur = Math.min(page, pages);
  const shown = rows.slice((cur - 1) * per, cur * per);
  return (
    <div className="ku-stack">
      <h2 className="ku-h">Data Mahasiswa</h2>
      <div className="ku-card ku-filters">
        <label><span>Cari kode</span><input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Mis. M-012" /></label>
        <label><span>Fakultas</span><select value={fac} onChange={(e) => { setFac(e.target.value); setPage(1); }}><option value="">Semua</option>{FACULTIES.map((f) => <option key={f}>{f}</option>)}</select></label>
        <label><span>Kondisi (sedang atau lebih)</span><select value={cond} onChange={(e) => { setCond(e.target.value); setPage(1); }}><option value="">Semua</option>{SECTIONS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select></label>
      </div>
      <div className="ku-card flush">
        <div className="ku-scroll">
          <table className="ku-table">
            <thead><tr><th>Kode</th><th>Kontak</th>{SECTIONS.map((s) => <th key={s.key}>{s.label}</th>)}<th>Download</th></tr></thead>
            <tbody>
              {shown.length === 0 && <tr><td colSpan={8} className="ku-none">Tidak ada data yang cocok.</td></tr>}
              {shown.map((s) => (
                <tr key={s.code}>
                  <td><button type="button" className="ku-link" onClick={() => setDetail(s)}>{s.code}</button></td>
                  <td className="mut">{s.contact}</td>
                  {SECTIONS.map((x) => { const lv = levelOf(s.scores[x.key]); return <td key={x.key}><span className="ku-lv" style={{ background: LEVEL_COLOR[lv] ?? "#16a34a" }}>{LEVEL_ID[lv]}</span></td>; })}
                  <td><button type="button" className="ku-link" onClick={() => toast("Demo: PDF per mahasiswa dibuat oleh backend pada sistem asli")}>Download</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="ku-pager">
        <span className="mut">{rows.length} mahasiswa (hal. {cur} / {pages})</span>
        <div><button type="button" className="ku-btn ghost sm" disabled={cur <= 1} onClick={() => setPage(cur - 1)}>Prev</button> <button type="button" className="ku-btn ghost sm" disabled={cur >= pages} onClick={() => setPage(cur + 1)}>Next</button></div>
      </div>
      {detail && (
        <div className="ku-modal" onClick={() => setDetail(null)}>
          <div className="ku-dialog" onClick={(e) => e.stopPropagation()}>
            <h3>{detail.code}</h3>
            <p className="mut">{detail.gender} · {detail.faculty} · mengisi {dateId(detail.date)}</p>
            <table className="ku-table">
              <thead><tr><th>Bagian</th><th>Skor</th><th>Tingkat</th></tr></thead>
              <tbody>{SECTIONS.map((x) => { const lv = levelOf(detail.scores[x.key]); return <tr key={x.key}><td>{x.label}</td><td>{detail.scores[x.key]}</td><td><span className="ku-lv" style={{ background: LEVEL_COLOR[lv] ?? "#16a34a" }}>{LEVEL_ID[lv]}</span></td></tr>; })}</tbody>
            </table>
            <div className="ku-actions"><button type="button" className="ku-btn ghost" onClick={() => setDetail(null)}>Tutup</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

function Laporan({ students, toast }: { students: Student[]; toast: (t: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState<string | null>(null);
  const run = () => { setBusy(true); setText(null); setTimeout(() => { setText(summarize(students)); setBusy(false); }, 1300); };
  return (
    <div className="ku-stack">
      <h2 className="ku-h">Ringkasan Hasil Laporan</h2>
      <div className="ku-card">
        <p className="ku-lead">Ringkasan disusun otomatis dari statistik seluruh pengisi. Pada sistem asli, statistik dikirim ke model AI lalu hasilnya disimpan untuk peneliti.</p>
        <button type="button" className="ku-btn" onClick={run} disabled={busy}>{busy ? "Menyusun ringkasan…" : text ? "Susun ulang ringkasan" : "Buat ringkasan AI"}</button>
        {busy && <div className="ku-spin sm" />}
        {text && <div className="ku-summary-box"><h4>Ringkasan:</h4>{text.split("\n\n").map((p, i) => <p key={i}>{bold(p)}</p>)}</div>}
      </div>
      <div className="ku-card">
        <h3 className="ku-ch">Ekspor data</h3>
        <p className="ku-lead">Unduh data anonim seluruh pengisi untuk analisis lanjutan (format CSV yang bisa dibuka di Excel).</p>
        <button type="button" className="ku-btn ghost" onClick={() => { download(students); toast("Berkas keepup-laporan-demo.csv diunduh"); }}>Lihat Detail Laporan (unduh CSV)</button>
      </div>
    </div>
  );
}

export default function Admin({ latest, toast }: { latest: Result | null; toast: (t: string) => void }) {
  const [tab, setTab] = useState<Tab>("dashboard");
  const base = useMemo(cohort, []);
  const students = useMemo<Student[]>(
    () => (latest ? [...base, { code: "M-049", gender: "Perempuan", faculty: "Psikologi", contact: "m049••••@mail.example", scores: latest.scores, date: latest.date }] : base),
    [base, latest],
  );
  return (
    <div className="ku-admin">
      <div className="ku-tabs" role="tablist">
        {([["dashboard", "Dashboard"], ["mahasiswa", "Mahasiswa"], ["laporan", "Laporan"]] as const).map(([id, l]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>
      {tab === "dashboard" && <Dashboard students={students} mine={!!latest} />}
      {tab === "mahasiswa" && <Mahasiswa students={students} toast={toast} />}
      {tab === "laporan" && <Laporan students={students} toast={toast} />}
    </div>
  );
}
