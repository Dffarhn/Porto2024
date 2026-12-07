import { useState } from "react";
import type { EnvVar, PStatus, Project } from "./data";

export interface WorkOps {
  deploy: (id: string, env?: EnvVar[]) => void;
  remove: (id: string) => void;
  toast: (t: string) => void;
}

export const STATUS: Record<PStatus, string> = { deployed: "Deployed", building: "Building", failed: "Failed", pending: "Pending" };
const SRC = { cli: "CLI", github: "GitHub", ai: "AI" };

export function Badge({ s }: { s: PStatus | "success" }) {
  const k = s === "success" ? "deployed" : s;
  return <span className={`im-badge s-${k}`}>{k === "building" && <i className="im-spin" />}{s === "success" ? "Success" : STATUS[s]}</span>;
}

function Confirm({ title, text, ok, danger, onOk, onClose }: { title: string; text: string; ok: string; danger?: boolean; onOk: () => void; onClose: () => void }) {
  return (
    <div className="im-modal" onClick={onClose}>
      <div className="im-dialog" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3><p>{text}</p>
        <div className="im-actions"><button type="button" className="im-btn ghost" onClick={onClose}>Batal</button><button type="button" className={`im-btn${danger ? " danger" : ""}`} onClick={() => { onOk(); onClose(); }}>{ok}</button></div>
      </div>
    </div>
  );
}

function EnvManager({ p, ops }: { p: Project; ops: WorkOps }) {
  const [rows, setRows] = useState<EnvVar[]>(p.env);
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const dirty = JSON.stringify(rows) !== JSON.stringify(p.env);
  const missing = p.requires.filter((k) => !rows.some((r) => r.key === k));
  const add = () => {
    const k = key.trim().toUpperCase().replace(/\s+/g, "_");
    if (!/^[A-Z_][A-Z0-9_]*$/.test(k)) { ops.toast("Nama variabel harus huruf besar, angka, atau garis bawah"); return; }
    if (rows.some((r) => r.key === k)) { ops.toast(`${k} sudah ada`); return; }
    setRows([...rows, { key: k, value: value.trim() || "••••••••" }]); setKey(""); setValue("");
  };
  return (
    <section className="im-card">
      <div className="im-card-h"><h2>Environment variables</h2><span className="im-muted">{rows.length} variabel</span></div>
      {missing.length > 0 && <p className="im-alert">Proyek ini membutuhkan <b>{missing.join(", ")}</b>. Tanpa itu deployment gagal.</p>}
      <ul className="im-env">
        {rows.map((r) => <li key={r.key}><code>{r.key}</code><span>{r.value}</span><button type="button" className="im-link danger" onClick={() => setRows(rows.filter((x) => x.key !== r.key))}>Hapus</button></li>)}
        {rows.length === 0 && <li className="im-muted">Belum ada variabel.</li>}
      </ul>
      <form className="im-envform" onSubmit={(e) => { e.preventDefault(); add(); }}>
        <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="NAMA_VARIABEL" aria-label="Nama variabel" />
        <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="nilai" aria-label="Nilai variabel" />
        <button type="submit" className="im-btn ghost" disabled={!key.trim()}>Tambah</button>
      </form>
      {dirty && (
        <div className="im-actions">
          <button type="button" className="im-btn" disabled={p.status === "building"} onClick={() => ops.deploy(p.id, rows)}>Simpan dan deploy</button>
          <button type="button" className="im-btn ghost" onClick={() => setRows(p.env)}>Batalkan</button>
        </div>
      )}
    </section>
  );
}

function Detail({ p, ops, back }: { p: Project; ops: WorkOps; back: () => void }) {
  const [sel, setSel] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<"deploy" | "delete" | null>(null);
  const cur = p.deploys.find((d) => d.id === sel) ?? p.deploys[0];
  const portfolio = p.kind === "portfolio";
  return (
    <div className="im-page">
      <button type="button" className="im-btn ghost sm" onClick={back}>← Kembali</button>
      <div className="im-dhead">
        <div><h1>{p.name}</h1><p className="im-muted">{p.framework} · dibuat {p.created} · via {SRC[p.source]}</p></div>
        <Badge s={p.status} />
      </div>
      <div className="im-info">
        <div><small>Domain</small><b>{p.domain}</b></div>
        <div><small>Repository</small><b>{p.repo ?? (portfolio ? "Dibuat oleh AI" : "Lokal (CLI)")}</b></div>
        <div><small>Sumber</small><b>{SRC[p.source]}</b></div>
      </div>
      <div className="im-actions">
        {!portfolio && <button type="button" className="im-btn" disabled={p.status === "building"} onClick={() => setConfirm("deploy")}>{p.status === "building" ? "Sedang deploy…" : "Re-deploy"}</button>}
        <button type="button" className="im-btn ghost danger" onClick={() => setConfirm("delete")}>Hapus</button>
      </div>
      {portfolio ? <p className="im-note">Portfolio statis tidak memakai pipeline deployment. Perubahan dilakukan lewat editor.</p> : (
        <>
          <EnvManager key={p.id + p.env.map((e) => e.key).join()} p={p} ops={ops} />
          <section className="im-card">
            <div className="im-card-h"><h2>Riwayat deployment</h2><span className="im-muted">{p.deploys.length} deployment</span></div>
            {p.deploys.length === 0 ? <p className="im-muted">Belum ada deployment.</p> : (
              <div className="im-deps">
                <ul>{p.deploys.map((d) => (
                  <li key={d.id}><button type="button" className={cur?.id === d.id ? "on" : ""} onClick={() => setSel(d.id)}><Badge s={d.status === "building" ? "building" : d.status} /><span><b>{d.branch}@{d.commit}</b><small>{d.at}</small></span></button></li>
                ))}</ul>
                <div className="im-term" aria-label="Log deployment">
                  {cur?.lines.map((l, i) => <p key={i} className={l.startsWith("✓") ? "ok" : l.startsWith("✗") || l.startsWith("Error") ? "bad" : ""}>{l}</p>)}
                  {cur?.status === "building" && <p className="dim">▌</p>}
                </div>
              </div>
            )}
          </section>
        </>
      )}
      {confirm === "deploy" && <Confirm title="Re-deploy project?" text={`Pipeline akan dijalankan ulang untuk ${p.name} dari branch main.`} ok="Re-deploy" onOk={() => ops.deploy(p.id)} onClose={() => setConfirm(null)} />}
      {confirm === "delete" && <Confirm title="Hapus project?" text={`${p.name} akan dihapus dari IMUII beserta riwayat deployment-nya.`} ok="Hapus" danger onOk={() => { ops.remove(p.id); back(); }} onClose={() => setConfirm(null)} />}
    </div>
  );
}

export default function Work({ projects, openId, setOpenId, ops, goCreate }: { projects: Project[]; openId: string | null; setOpenId: (id: string | null) => void; ops: WorkOps; goCreate: () => void }) {
  const [filter, setFilter] = useState<"all" | "project" | "portfolio">("all");
  const cur = projects.find((p) => p.id === openId);
  if (cur) return <Detail p={cur} ops={ops} back={() => setOpenId(null)} />;

  const all = projects.flatMap((p) => p.deploys);
  const done = all.filter((d) => d.status !== "building");
  const ok = done.filter((d) => d.status === "success").length;
  const list = projects.filter((p) => filter === "all" || p.kind === filter);
  return (
    <div className="im-page">
      <div className="im-row"><div><h1>My Work</h1><p className="im-muted">Semua project dan portfolio Anda dalam satu tempat.</p></div><button type="button" className="im-btn" onClick={goCreate}>+ Buat baru</button></div>
      <div className="im-stats">
        <div className="im-card"><small>Project aktif</small><b>{projects.filter((p) => p.kind === "project").length}</b></div>
        <div className="im-card"><small>Deployment</small><b>{all.length}</b></div>
        <div className="im-card"><small>Berhasil</small><b>{done.length ? Math.round((ok / done.length) * 100) : 0}%</b><em>{ok} dari {done.length} selesai</em></div>
        <div className="im-card"><small>Perlu perhatian</small><b className={projects.some((p) => p.status === "failed") ? "red" : ""}>{projects.filter((p) => p.status === "failed").length}</b></div>
      </div>
      <div className="im-tabs">{([["all", "Semua"], ["project", "Projects"], ["portfolio", "Portfolios"]] as const).map(([k, l]) => <button key={k} type="button" className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>)}</div>
      <div className="im-grid">
        {list.map((p) => (
          <button key={p.id} type="button" className="im-card im-proj" onClick={() => setOpenId(p.id)}>
            <div className="im-card-h"><h3>{p.name}</h3><Badge s={p.status} /></div>
            <p className="im-muted">{p.domain}</p>
            <p className="im-meta"><span>{p.framework}</span><span>{SRC[p.source]}</span><span>{p.kind === "portfolio" ? "Portfolio" : `${p.deploys.length} deploy`}</span></p>
          </button>
        ))}
        {list.length === 0 && <p className="im-empty">Belum ada item.</p>}
      </div>
    </div>
  );
}
