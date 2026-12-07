import { useEffect, useState } from "react";
import { CV_MESSAGES, SAMPLE_CV, SAMPLE_REPO, TEMPLATES, repoName, validRepo } from "./data";

export interface CreateOps {
  addGithub: (name: string, url: string) => void;
  addPortfolio: (name: string, slug: string) => void;
  toast: (t: string) => void;
}

function Ai({ ops }: { ops: CreateOps }) {
  const [step, setStep] = useState<"upload" | "parsing" | "preview">("upload");
  const [file, setFile] = useState<string | null>(null);
  const [msg, setMsg] = useState(0);
  const [tpl, setTpl] = useState("aurora");

  useEffect(() => {
    if (step !== "parsing") return;
    const m = setInterval(() => setMsg((x) => Math.min(x + 1, CV_MESSAGES.length - 1)), 520);
    const done = setTimeout(() => setStep("preview"), 3300);
    return () => { clearInterval(m); clearTimeout(done); };
  }, [step]);

  if (step === "parsing") {
    return (
      <div className="im-card im-center"><div className="im-ring" /><h2>Membuat portfolio</h2><p className="im-muted" aria-live="polite">{CV_MESSAGES[msg]}</p></div>
    );
  }
  if (step === "preview") {
    return (
      <div className="im-card">
        <div className="im-card-h"><h2>Pratinjau portfolio</h2><span className="im-muted">Dihasilkan dari {file}</span></div>
        <div className="im-tabs">{TEMPLATES.map(([k, l]) => <button key={k} type="button" className={tpl === k ? "on" : ""} onClick={() => setTpl(k)}>{l}</button>)}</div>
        <div className={`im-site t-${tpl}`}>
          <h3>{SAMPLE_CV.name}</h3><p className="role">{SAMPLE_CV.role}</p><p>{SAMPLE_CV.about}</p>
          <div className="chips">{SAMPLE_CV.skills.map((s) => <span key={s}>{s}</span>)}</div>
          <div className="projs">{SAMPLE_CV.projects.map((p) => <div key={p.t}><b>{p.t}</b><small>{p.d}</small></div>)}</div>
        </div>
        <div className="im-actions">
          <button type="button" className="im-btn" onClick={() => ops.addPortfolio("portfolio-rina-2", "rina-2")}>Simpan dan publikasikan</button>
          <button type="button" className="im-btn ghost" onClick={() => { setStep("upload"); setFile(null); setMsg(0); }}>Ulangi</button>
        </div>
      </div>
    );
  }
  return (
    <div className="im-card">
      <h2>Buat portfolio dari CV</h2>
      <p className="im-muted">Unggah CV dan AI menyusunnya menjadi website portfolio siap pakai.</p>
      <button type="button" className={`im-drop${file ? " has" : ""}`} onClick={() => setFile("CV-Rina-Pratama.pdf")}>
        {file ? <><b>{file}</b><small>CV contoh dipilih</small></> : <><b>Pilih berkas CV</b><small>Demo memakai CV fiktif, tidak ada berkas yang diunggah</small></>}
      </button>
      <button type="button" className="im-btn" disabled={!file} onClick={() => { setMsg(0); setStep("parsing"); }}>Buat dengan AI</button>
    </div>
  );
}

function Github({ ops }: { ops: CreateOps }) {
  const [url, setUrl] = useState("");
  const [touched, setTouched] = useState(false);
  const ok = validRepo(url);
  return (
    <form className="im-card" onSubmit={(e) => { e.preventDefault(); setTouched(true); if (ok) ops.addGithub(repoName(url), url.trim()); }}>
      <h2>Import dari GitHub</h2>
      <p className="im-muted">Tempel URL repository. IMUII menyiapkan environment, domain dan pipeline deployment.</p>
      <label className="im-field">URL repository
        <input value={url} onChange={(e) => setUrl(e.target.value)} onBlur={() => setTouched(true)} placeholder="https://github.com/pengguna/nama-repo" aria-invalid={touched && !ok} />
      </label>
      {touched && url && !ok && <p className="im-err" role="alert">URL harus berbentuk https://github.com/pemilik/repository</p>}
      <div className="im-actions">
        <button type="submit" className="im-btn" disabled={!url.trim()}>Import project</button>
        <button type="button" className="im-btn ghost" onClick={() => { setUrl(SAMPLE_REPO); setTouched(true); }}>Pakai repo contoh</button>
      </div>
    </form>
  );
}

export default function Create({ ops }: { ops: CreateOps }) {
  const [tab, setTab] = useState<"ai" | "github">("ai");
  return (
    <div className="im-page">
      <h1>Buat baru</h1><p className="im-muted">Pilih cara memulai: generate dengan AI atau import dari GitHub.</p>
      <div className="im-tabs">{([["ai", "Generate dengan AI"], ["github", "Import GitHub"]] as const).map(([k, l]) => <button key={k} type="button" className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === "ai" ? <Ai ops={ops} /> : <Github ops={ops} />}
    </div>
  );
}
