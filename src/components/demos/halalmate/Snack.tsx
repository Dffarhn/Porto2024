import { useEffect, useState } from "react";
import { SNACKS, UNKNOWN_PRODUCT, type Ingredient, type SnackResult, type Verdict } from "./data";
import { Card, I, verdictMeta } from "./ui";

const STAGES = ["Membaca kemasan (OCR)…", "Mengekstrak daftar komposisi…", "Menganalisis bahan dengan AI…", "Memeriksa dalil dan pendapat madzhab…"];

export function findSnack(query: string): SnackResult {
  const q = query.toLowerCase();
  return SNACKS.find((s) => s.words.some((w) => q.includes(w))) ?? UNKNOWN_PRODUCT(query.trim());
}

function Analyzing({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= STAGES.length) { const t = setTimeout(onDone, 350); return () => clearTimeout(t); }
    const t = setTimeout(() => setI(i + 1), 650);
    return () => clearTimeout(t);
  }, [i, onDone]);
  return (
    <div className="hm-modal">
      <div className="hm-analyze">
        <div className="hm-spin" />
        <h3>Memproses scan…</h3>
        <ul>
          {STAGES.map((s, k) => (
            <li key={s} className={k < i ? "done" : k === i ? "on" : ""}><I n={k < i ? "check_circle" : "radio_button_unchecked"} s={16} />{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Camera({ onClose, onShot }: { onClose: () => void; onShot: (s: SnackResult) => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [pick, setPick] = useState(0);
  const p = SNACKS[pick];
  return (
    <div className="hm-cam">
      <div className="hm-cam-top">
        <button type="button" onClick={onClose} aria-label="Tutup"><I n="close" /></button>
        <span>{step === 1 ? "Foto depan kemasan" : "Foto belakang (komposisi)"}</span>
        <i />
      </div>
      <div className="hm-cam-view">
        <div className="hm-pack" style={{ background: p.tint }}>
          {step === 1 ? (
            <><span className="hm-pack-e">{p.emoji}</span><b>{p.productName}</b></>
          ) : (
            <div className="hm-pack-back"><b>Komposisi</b><small>{[...p.safe, ...p.doubtful, ...p.haram].map((x) => x.name).join(", ")}</small></div>
          )}
        </div>
        <div className="hm-frame-c" />
      </div>
      <p className="hm-cam-hint">{step === 1 ? "Pilih produk contoh lalu tekan tombol rana." : "Arahkan ke daftar bahan, lalu tekan tombol rana."}</p>
      {step === 1 && (
        <div className="hm-cam-picks">
          {SNACKS.map((s, k) => (<button key={s.key} type="button" className={k === pick ? "on" : ""} onClick={() => setPick(k)}>{s.emoji} {s.productName}</button>))}
        </div>
      )}
      <button type="button" className="hm-shutter" aria-label="Ambil foto" onClick={() => (step === 1 ? setStep(2) : onShot(p))}><i /></button>
    </div>
  );
}

export function Scanner({ onResult, onHistory, onBack }: { onResult: (s: SnackResult) => void; onHistory: () => void; onBack: () => void }) {
  const [name, setName] = useState("");
  const [cam, setCam] = useState(false);
  const [busy, setBusy] = useState<SnackResult | null>(null);
  const run = (s: SnackResult) => { setCam(false); setBusy(s); };
  return (
    <div className="hm-scan">
      <div className="hm-scan-top">
        <button type="button" className="hm-glass" onClick={onBack} aria-label="Kembali"><I n="arrow_back_ios_new" s={16} /></button>
        <div className="hm-scan-title"><I n="qr_code_scanner" s={22} /><b>Snack Scanner</b></div>
        <button type="button" className="hm-glass" onClick={onHistory} aria-label="Riwayat"><I n="history" s={18} /></button>
      </div>
      <div className="hm-scan-body">
        <div className="hm-scan-ring"><I n="qr_code_scanner" s={60} /></div>
        <p className="hm-scan-lead">Cek kehalalan camilan lewat nama produk atau foto kemasannya.</p>
        <form className="hm-scan-form" onSubmit={(e) => { e.preventDefault(); if (name.trim()) run(findSnack(name)); }}>
          <label className="hm-glass-input"><I n="search" /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter product name..." /></label>
          <button type="submit" className="hm-white-btn" disabled={!name.trim()}>Search by Name</button>
        </form>
        <div className="hm-or"><span />OR<span /></div>
        <button type="button" className="hm-glass-btn" onClick={() => setCam(true)}><I n="camera_alt" />Take a Picture</button>
        <div className="hm-try">Coba: {SNACKS.map((s) => (<button key={s.key} type="button" onClick={() => setName(s.words[0])}>{s.words[0]}</button>))}</div>
      </div>
      {cam && <Camera onClose={() => setCam(false)} onShot={run} />}
      {busy && <Analyzing onDone={() => { const r = busy; setBusy(null); onResult(r); }} />}
    </div>
  );
}

const OPINION_COLOR: Record<string, string> = { halal: "#10b981", haram: "#ef4444", syubhat: "#f97316" };

export function Result({ data, onBack, onDetail, onRescan }: { data: SnackResult; onBack: () => void; onDetail: () => void; onRescan: () => void }) {
  const m = verdictMeta[data.status];
  const total = data.safe.length + data.doubtful.length + data.haram.length;
  return (
    <div className="hm-page">
      <header className="hm-bar"><button type="button" onClick={onBack} aria-label="Kembali"><I n="arrow_back" /></button><h2>Hasil Analisis Snack</h2><i /></header>
      <div className="hm-scroll">
        <div className="hm-verdict" style={{ background: `linear-gradient(180deg, ${m.bg}, #fff)`, borderColor: `${m.color}55` }}>
          <I n={m.icon} s={64} c="hm-vi" /><b style={{ color: m.color }}>{m.label}</b>
          <span className="hm-pname">{data.productName}</span>
          <div className="hm-conf">
            <div><span>Tingkat keyakinan</span><b>{data.confidence}%</b></div>
            <div className="hm-conf-bar"><i style={{ width: `${data.confidence}%`, background: m.color }} /></div>
          </div>
        </div>
        <Card title="Alasan Keputusan" icon="gavel"><p className="hm-p">{data.reason}</p></Card>
        {total > 0 && (
          <Card title="Analisis Ingredients" icon="restaurant_menu">
            <div className="hm-counts">
              <div style={{ color: "#10b981" }}><b>{data.safe.length}</b><span>Halal</span></div>
              <div style={{ color: "#f97316" }}><b>{data.doubtful.length}</b><span>Perlu dicek</span></div>
              <div style={{ color: "#ef4444" }}><b>{data.haram.length}</b><span>Haram</span></div>
            </div>
            <button type="button" className="hm-outline" onClick={onDetail}><I n="restaurant_menu" s={18} />Buka Detail Ingredients</button>
          </Card>
        )}
        <Card title="Langkah-langkah Penalaran" icon="psychology">
          <ol className="hm-steps">{data.steps.map((s, k) => (<li key={k}><i>{k + 1}</i><span>{s}</span></li>))}</ol>
        </Card>
        {data.dalil && <Card title="Dalil" icon="menu_book"><p className="hm-p hm-dalil">{data.dalil}</p></Card>}
        {data.madzhab && (
          <Card title="Perbandingan Pendapat Madzhab" icon="balance">
            <p className="hm-small">Pendapat ringkas dari 4 madzhab utama. Ini contoh demo, bukan fatwa.</p>
            {([["Hanafi", data.madzhab.hanafi], ["Maliki", data.madzhab.maliki], ["Syafi'i", data.madzhab.syafii], ["Hanbali", data.madzhab.hanbali]] as const).map(([n, o]) => (
              <div className="hm-mz" key={n}>
                <div><b>{n}</b><em style={{ background: `${OPINION_COLOR[o.status]}22`, color: OPINION_COLOR[o.status] }}>{o.status.toUpperCase()}</em></div>
                <p>{o.reason}</p>
              </div>
            ))}
          </Card>
        )}
        {(data.visual.front || data.visual.certs.length > 0) && (
          <Card title="Analisis Visual Kemasan" icon="photo_camera">
            {data.visual.front && <p className="hm-kv"><b>Depan</b>{data.visual.front}</p>}
            {data.visual.back && <p className="hm-kv"><b>Belakang</b>{data.visual.back}</p>}
            {data.visual.certs.length > 0 && (<><b className="hm-small-b">Sertifikasi:</b><div className="hm-chips">{data.visual.certs.map((c) => (<span key={c} className="hm-chip">{c}</span>))}</div></>)}
          </Card>
        )}
        {data.suggest.length > 0 && (
          <Card title="Alternatif Produk" icon="recommend">
            {data.suggest.map((s) => (<div className="hm-sug" key={s}><I n="recommend" s={20} c="g" /><span>{s}</span></div>))}
          </Card>
        )}
        {data.status === "unknown" && (
          <div className="hm-warn"><I n="info_outline" s={20} /><span>Hasil ini belum pasti. Sebaiknya tanyakan ke produsen atau pilih produk yang berlogo halal.</span></div>
        )}
        <button type="button" className="hm-primary" onClick={onRescan}>Scan Ulang</button>
      </div>
    </div>
  );
}

export function IngredientDetail({ data, onBack }: { data: SnackResult; onBack: () => void }) {
  const [tab, setTab] = useState<"all" | "safe" | "doubtful" | "haram">("all");
  const rows: { i: Ingredient; k: "safe" | "doubtful" | "haram" }[] = [
    ...data.haram.map((i) => ({ i, k: "haram" as const })),
    ...data.doubtful.map((i) => ({ i, k: "doubtful" as const })),
    ...data.safe.map((i) => ({ i, k: "safe" as const })),
  ];
  const shown = rows.filter((r) => tab === "all" || r.k === tab);
  const col = { safe: "#10b981", doubtful: "#f97316", haram: "#ef4444" };
  const lab = { safe: "Halal", doubtful: "Perlu dicek", haram: "Haram" };
  return (
    <div className="hm-page">
      <header className="hm-bar"><button type="button" onClick={onBack} aria-label="Kembali"><I n="arrow_back" /></button><h2>Detail Ingredients</h2><i /></header>
      <div className="hm-tabs">
        {([["all", "Semua"], ["safe", `Halal (${data.safe.length})`], ["doubtful", `Perlu Dicek (${data.doubtful.length})`], ["haram", `Haram (${data.haram.length})`]] as const).map(([k, l]) => (
          <button key={k} type="button" className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      <div className="hm-scroll">
        {shown.map(({ i, k }) => (
          <div className="hm-ing" key={i.name} style={{ borderLeftColor: col[k] }}>
            <div><b>{i.name}</b><em style={{ background: `${col[k]}1f`, color: col[k] }}>{lab[k]}</em></div>
            <p>{i.reason}</p>
            {i.source && <small><I n="link" s={13} />{i.source}</small>}
          </div>
        ))}
        {shown.length === 0 && <p className="hm-empty">Tidak ada bahan pada kategori ini.</p>}
      </div>
    </div>
  );
}

export interface HistoryItem { name: string; status: Verdict; when: string }
export function History({ items, onBack }: { items: HistoryItem[]; onBack: () => void }) {
  return (
    <div className="hm-page">
      <header className="hm-bar"><button type="button" onClick={onBack} aria-label="Kembali"><I n="arrow_back" /></button><h2>Riwayat Scan Snack</h2><i /></header>
      <div className="hm-scroll">
        {items.map((h, k) => {
          const m = verdictMeta[h.status];
          return (
            <div className="hm-hist" key={k}>
              <span style={{ background: m.bg, color: m.color }}><I n={m.icon} s={22} /></span>
              <div><b>{h.name}</b><small>{h.when}</small></div>
              <em style={{ color: m.color }}>{m.label}</em>
            </div>
          );
        })}
      </div>
    </div>
  );
}
