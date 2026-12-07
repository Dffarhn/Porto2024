import { useEffect, useMemo, useRef, useState } from "react";
import "../../../styles/ahlan-demo.css";
import {
  LIBRARY, PESANTREN, SAMPLE_QUESTIONS, SEED_CONVS, SEED_DOCS, SEED_QUESTIONS, WEEK, reply,
  type Conv, type CStatus, type Doc, type QStatus, type Question,
} from "./data";

type Page = "dashboard" | "assistant" | "docs" | "convs" | "questions";
const NAV: { id: Page; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "assistant", label: "Asisten AI" },
  { id: "docs", label: "Dokumen" },
  { id: "convs", label: "Percakapan" },
  { id: "questions", label: "Pertanyaan" },
];
const CS: Record<CStatus, string> = { ACTIVE: "Aktif", HANDOFF: "Perlu bantuan", RESOLVED: "Selesai" };
const QT: { id: QStatus; label: string }[] = [
  { id: "OPEN", label: "Belum terjawab" }, { id: "ANSWERED", label: "Sudah dijawab" },
  { id: "RESOLVED", label: "Selesai" }, { id: "IGNORED", label: "Diabaikan" },
];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
const clock = () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }).replace(":", ".");

export default function AhlanDemo() {
  const [page, setPage] = useState<Page>("dashboard");
  const [docs, setDocs] = useState<Doc[]>(SEED_DOCS);
  const [qs, setQs] = useState<Question[]>(SEED_QUESTIONS);
  const [convs, setConvs] = useState<Conv[]>(SEED_CONVS);
  const [tab, setTab] = useState<QStatus>("OPEN");
  const [live, setLive] = useState(false); // assistant switched on
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const timer = useRef<number>();
  const toast = (t: string) => { setToastMsg(t); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToastMsg(null), 2600); };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (p: Page) => { setPage(p); setNavOpen(false); };
  const reset = () => { setDocs(SEED_DOCS); setQs(SEED_QUESTIONS); setConvs(SEED_CONVS); setLive(false); setTab("OPEN"); setPage("dashboard"); toast("Demo dikembalikan ke awal"); };

  const ready = useMemo(() => new Set(docs.filter((d) => d.state === "READY").map((d) => d.id)), [docs]);
  const docName = (id: string) => LIBRARY.find((l) => l.id === id)?.name ?? id;
  const open = qs.filter((q) => q.status === "OPEN").length;

  // ---- documents
  const upload = (id: string) => {
    const lib = LIBRARY.find((l) => l.id === id)!;
    setDocs((d) => [...d, { ...lib, state: "READING", added: "Hari ini" }]);
    toast(`${lib.name} diunggah, sedang dibaca…`);
    window.setTimeout(() => { setDocs((d) => d.map((x) => (x.id === id ? { ...x, state: "READY" } : x))); }, 2200);
  };
  const removeDoc = (id: string) => { setDocs((d) => d.filter((x) => x.id !== id)); toast("Dokumen dihapus dari basis pengetahuan"); };

  // ---- chat
  const ask = (text: string) => {
    const t = text.trim();
    if (!t) return null;
    const r = reply(t, ready, qs.filter((q) => q.status === "ANSWERED"), docName);
    const at = clock();
    setConvs((cs) => {
      const cur = cs.find((c) => c.id === "live");
      const msgs = [...(cur?.msgs ?? []), { who: "user" as const, text: t, at }, { who: "bot" as const, text: r.text, source: r.source, at }];
      const status: CStatus = r.matched ? (cur?.status === "HANDOFF" ? "HANDOFF" : "ACTIVE") : "HANDOFF";
      const next: Conv = { id: "live", name: "Anda (uji asisten)", channel: "Telegram", status, last: "Baru saja", msgs };
      return cur ? cs.map((c) => (c.id === "live" ? next : c)) : [next, ...cs];
    });
    if (!r.matched) {
      setQs((list) => {
        const hit = list.find((q) => norm(q.question) === norm(t) && q.status !== "ANSWERED");
        if (hit) return list.map((q) => (q === hit ? { ...q, count: q.count + 1, status: "OPEN", last: "Baru saja" } : q));
        return [{ id: `q${Date.now()}`, question: t, count: 1, status: "OPEN", faq: "", answer: "", last: "Baru saja" }, ...list];
      });
    }
    return r;
  };

  const answerQ = (id: string, faq: string, answer: string) => {
    const q = qs.find((x) => x.id === id)!;
    setQs((l) => l.map((x) => (x.id === id ? { ...x, status: "ANSWERED", faq, answer } : x)));
    setConvs((cs) => cs.map((c) => {
      const lastUser = [...c.msgs].reverse().find((m) => m.who === "user");
      if (c.status === "HANDOFF" && lastUser && norm(lastUser.text) === norm(q.question)) {
        return { ...c, status: "RESOLVED", msgs: [...c.msgs, { who: "bot", text: answer, source: "Jawaban pengurus", at: clock() }] };
      }
      return c;
    }));
    toast("Jawaban disimpan. Asisten kini bisa menjawab pertanyaan serupa");
  };
  const setQStatus = (id: string, s: QStatus) => { setQs((l) => l.map((x) => (x.id === id ? { ...x, status: s } : x))); toast(s === "IGNORED" ? "Pertanyaan diabaikan" : "Ditandai selesai"); };
  const resolveConv = (id: string) => { setConvs((cs) => cs.map((c) => (c.id === id ? { ...c, status: "RESOLVED" } : c))); toast("Percakapan ditandai selesai"); };

  return (
    <div className="ah-root">
      <aside className={`ah-side${navOpen ? " open" : ""}`}>
        <div className="ah-brand"><span className="ah-mark">A</span><div><b>AHLAN</b><small>Dashboard pesantren</small></div></div>
        <p className="ah-label">Workspace</p>
        <nav>
          {NAV.map((n) => (
            <button key={n.id} type="button" className={page === n.id ? "on" : ""} onClick={() => go(n.id)}>
              {n.label}{n.id === "questions" && open > 0 && <i>{open}</i>}
            </button>
          ))}
        </nav>
        <div className="ah-acct"><b>{PESANTREN}</b><small>Admin pesantren</small><button type="button" onClick={reset}>Atur ulang demo</button></div>
      </aside>

      <section className="ah-main">
        <header className="ah-bar">
          <button type="button" className="ah-burger" onClick={() => setNavOpen(!navOpen)} aria-label="Menu">☰</button>
          <span>{NAV.find((n) => n.id === page)?.label}</span>
          <em className={live ? "on" : ""}>{live ? "Asisten aktif" : "Asisten belum aktif"}</em>
        </header>
        <div className="ah-body">
          {page === "dashboard" && <Dashboard docs={docs} qs={qs} convs={convs} live={live} go={go} />}
          {page === "assistant" && <Assistant live={live} setLive={(v) => { setLive(v); toast(v ? "Asisten diaktifkan untuk calon wali santri" : "Asisten dinonaktifkan"); }} ask={ask} docsReady={ready.size} go={go} />}
          {page === "docs" && <Docs docs={docs} upload={upload} remove={removeDoc} />}
          {page === "convs" && <Convs convs={convs} resolve={resolveConv} go={go} />}
          {page === "questions" && <Questions qs={qs} tab={tab} setTab={setTab} answer={answerQ} setStatus={setQStatus} />}
        </div>
      </section>
      {toastMsg && <div className="ah-toast" role="status">{toastMsg}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ dashboard */
function Dashboard({ docs, qs, convs, live, go }: { docs: Doc[]; qs: Question[]; convs: Conv[]; live: boolean; go: (p: Page) => void }) {
  const readyN = docs.filter((d) => d.state === "READY").length;
  const steps = [
    { t: "Lengkapi informasi resmi pesantren", done: true, to: "docs" as Page },
    { t: "Unggah minimal satu dokumen", done: docs.length > 0, to: "docs" as Page },
    { t: "Siapkan asisten", done: readyN > 0, to: "assistant" as Page },
    { t: "Hubungkan bot Telegram", done: true, to: "assistant" as Page },
    { t: "Aktifkan asisten", done: live, to: "assistant" as Page },
  ];
  const doneN = steps.filter((s) => s.done).length;
  const openN = qs.filter((q) => q.status === "OPEN").length;
  const handoff = convs.filter((c) => c.status === "HANDOFF").length;
  const max = Math.max(...WEEK);
  return (
    <div className="ah-page">
      <h1>Dashboard</h1>
      <p className="ah-sub">Ringkasan layanan penerimaan santri untuk {PESANTREN}.</p>
      <div className="ah-stats">
        <div><small>Percakapan</small><b>{convs.length + 41}</b></div>
        <div><small>Dokumen siap</small><b>{readyN}</b></div>
        <div className={openN ? "warn" : ""}><small>Belum terjawab</small><b>{openN}</b></div>
        <div className={handoff ? "warn" : ""}><small>Perlu bantuan</small><b>{handoff}</b></div>
      </div>
      <div className="ah-grid">
        <div className="ah-card">
          <div className="ah-card-h"><h2>Persiapan asisten</h2><span>{doneN} dari {steps.length} selesai</span></div>
          <div className="ah-prog"><i style={{ width: `${(doneN / steps.length) * 100}%` }} /></div>
          <ul className="ah-steps">
            {steps.map((s) => (
              <li key={s.t} className={s.done ? "done" : ""}>
                <i>{s.done ? "✓" : ""}</i><span>{s.t}</span>
                {!s.done && <button type="button" onClick={() => go(s.to)}>Kerjakan</button>}
              </li>
            ))}
          </ul>
        </div>
        <div className="ah-card">
          <div className="ah-card-h"><h2>Pesan 14 hari terakhir</h2></div>
          <div className="ah-bars" aria-label="Grafik pesan harian">
            {WEEK.map((v, i) => <span key={i} style={{ height: `${(v / max) * 100}%` }} title={`${v} pesan`} />)}
          </div>
          <p className="ah-note">Data contoh. Pada sistem asli angka berasal dari percakapan WhatsApp dan Telegram.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ assistant + chat */
interface ChatMsg { who: "user" | "bot"; text: string; source?: string }
function Assistant({ live, setLive, ask, docsReady, go }: { live: boolean; setLive: (v: boolean) => void; ask: (t: string) => { text: string; source?: string; matched: boolean } | null; docsReady: number; go: (p: Page) => void }) {
  const [msgs, setMsgs] = useState<ChatMsg[]>([{ who: "bot", text: `Assalamualaikum! Saya asisten penerimaan santri ${PESANTREN}. Silakan tanya seputar biaya, jadwal, atau persyaratan.` }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const t = useRef<number>();
  useEffect(() => { end.current?.scrollTo({ top: end.current.scrollHeight }); }, [msgs, typing]);
  useEffect(() => () => window.clearTimeout(t.current), []);

  const send = (text: string) => {
    if (!text.trim() || typing) return;
    setMsgs((m) => [...m, { who: "user", text: text.trim() }]);
    setInput(""); setTyping(true);
    t.current = window.setTimeout(() => {
      const r = ask(text);
      if (r) setMsgs((m) => [...m, { who: "bot", text: r.text, source: r.source }]);
      setTyping(false);
    }, 800);
  };

  return (
    <div className="ah-page">
      <h1>Asisten AI</h1>
      <p className="ah-sub">Atur status asisten dan coba langsung seperti calon wali santri.</p>
      <div className="ah-grid wide">
        <div className="ah-card">
          <div className="ah-card-h"><h2>Status asisten</h2><span className={`ah-badge ${live ? "ok" : docsReady ? "mid" : ""}`}>{live ? "Aktif" : docsReady ? "Siap diaktifkan" : "Belum disiapkan"}</span></div>
          <dl className="ah-kv">
            <div><dt>Kanal Telegram</dt><dd>Terhubung, mode <b>TESTING</b></dd></div>
            <div><dt>Kanal WhatsApp</dt><dd>Menunggu pemindaian QR (mode PSB_ONLY)</dd></div>
            <div><dt>Sumber pengetahuan</dt><dd>{docsReady} dokumen siap dibaca</dd></div>
          </dl>
          {docsReady === 0 && <p className="ah-warn">Belum ada dokumen yang siap. Asisten tidak punya bahan untuk menjawab. <button type="button" className="ah-link" onClick={() => go("docs")}>Unggah dokumen</button></p>}
          <button type="button" className={`ah-btn${live ? " ghost" : ""}`} onClick={() => setLive(!live)} disabled={!live && docsReady === 0}>{live ? "Nonaktifkan asisten" : "Aktifkan asisten"}</button>
          <p className="ah-note">Asisten hanya menjawab dari dokumen yang sudah dibaca. Jika tidak ada jawabannya, pertanyaan dicatat untuk pengurus.</p>
        </div>

        <div className="ah-card ah-phone">
          <div className="ah-card-h"><h2>Uji asisten</h2><span>Telegram</span></div>
          <div className="ah-chat" ref={end}>
            {msgs.map((m, i) => (
              <div key={i} className={`ah-msg ${m.who}`}>
                <p>{m.text}</p>
                {m.source && <small>Sumber: {m.source}</small>}
              </div>
            ))}
            {typing && <div className="ah-msg bot"><p className="ah-dots"><i /><i /><i /></p></div>}
          </div>
          <div className="ah-chips">
            {SAMPLE_QUESTIONS.map((q) => <button key={q} type="button" onClick={() => send(q)} disabled={typing}>{q}</button>)}
          </div>
          <form className="ah-input" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Tulis pertanyaan calon wali…" aria-label="Pertanyaan" />
            <button type="submit" className="ah-btn" disabled={!input.trim() || typing}>Kirim</button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ documents */
function Docs({ docs, upload, remove }: { docs: Doc[]; upload: (id: string) => void; remove: (id: string) => void }) {
  const [pick, setPick] = useState(false);
  const left = LIBRARY.filter((l) => !docs.some((d) => d.id === l.id));
  return (
    <div className="ah-page">
      <div className="ah-row"><div><h1>Dokumen</h1><p className="ah-sub">Asisten belajar dari dokumen ini dan menyebut sumbernya saat menjawab.</p></div>
        <button type="button" className="ah-btn" onClick={() => setPick(!pick)} disabled={left.length === 0}>{left.length ? "Unggah dokumen" : "Semua contoh sudah diunggah"}</button></div>
      {pick && left.length > 0 && (
        <div className="ah-card ah-pick">
          <div className="ah-card-h"><h2>Pilih berkas contoh</h2><span>Demo memakai berkas fiktif</span></div>
          {left.map((l) => (
            <button key={l.id} type="button" onClick={() => { upload(l.id); setPick(false); }}><b>{l.name}</b><small>{l.size}</small></button>
          ))}
        </div>
      )}
      <div className="ah-card flush">
        <table className="ah-table">
          <thead><tr><th>Nama berkas</th><th>Ukuran</th><th>Status</th><th>Ditambahkan</th><th /></tr></thead>
          <tbody>
            {docs.length === 0 && <tr><td colSpan={5} className="ah-empty">Belum ada dokumen. Unggah brosur atau rincian biaya agar asisten bisa menjawab.</td></tr>}
            {docs.map((d) => (
              <tr key={d.id}>
                <td><b>{d.name}</b></td><td>{d.size}</td>
                <td><span className={`ah-badge ${d.state === "READY" ? "ok" : "mid"}`}>{d.state === "READY" ? "Siap" : "Sedang dibaca"}</span></td>
                <td>{d.added}</td>
                <td className="r"><button type="button" className="ah-link danger" onClick={() => remove(d.id)}>Hapus</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ conversations */
function Convs({ convs, resolve, go }: { convs: Conv[]; resolve: (id: string) => void; go: (p: Page) => void }) {
  const [sel, setSel] = useState(convs[0]?.id);
  const [f, setF] = useState<CStatus | "ALL">("ALL");
  const list = convs.filter((c) => f === "ALL" || c.status === f);
  const cur = convs.find((c) => c.id === sel) ?? list[0];
  return (
    <div className="ah-page">
      <h1>Percakapan</h1>
      <p className="ah-sub">Kotak masuk terpadu WhatsApp dan Telegram. Percakapan yang tidak bisa dijawab asisten ditandai.</p>
      <div className="ah-filter">
        {(["ALL", "ACTIVE", "HANDOFF", "RESOLVED"] as const).map((s) => <button key={s} type="button" className={f === s ? "on" : ""} onClick={() => setF(s)}>{s === "ALL" ? "Semua" : CS[s]}</button>)}
      </div>
      <div className="ah-inbox">
        <ul>
          {list.length === 0 && <li className="ah-empty">Tidak ada percakapan.</li>}
          {list.map((c) => (
            <li key={c.id}><button type="button" className={cur?.id === c.id ? "on" : ""} onClick={() => setSel(c.id)}>
              <b>{c.name}</b><small>{c.channel} · {c.last}</small><span className={`ah-badge s-${c.status}`}>{CS[c.status]}</span>
            </button></li>
          ))}
        </ul>
        <div className="ah-thread">
          {cur ? (
            <>
              <div className="ah-card-h"><h2>{cur.name}</h2><span className={`ah-badge s-${cur.status}`}>{CS[cur.status]}</span></div>
              <div className="ah-chat">
                {cur.msgs.map((m, i) => <div key={i} className={`ah-msg ${m.who}`}><p>{m.text}</p>{m.source && <small>Sumber: {m.source}</small>}<small className="t">{m.at}</small></div>)}
              </div>
              <div className="ah-actions">
                {cur.status === "HANDOFF" && <button type="button" className="ah-btn" onClick={() => go("questions")}>Jawab di Pertanyaan</button>}
                {cur.status !== "RESOLVED" && <button type="button" className="ah-btn ghost" onClick={() => resolve(cur.id)}>Tandai selesai</button>}
              </div>
            </>
          ) : <p className="ah-empty">Pilih percakapan.</p>}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ unanswered questions */
function Questions({ qs, tab, setTab, answer, setStatus }: { qs: Question[]; tab: QStatus; setTab: (t: QStatus) => void; answer: (id: string, faq: string, a: string) => void; setStatus: (id: string, s: QStatus) => void }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [faq, setFaq] = useState("");
  const [text, setText] = useState("");
  const list = qs.filter((q) => q.status === tab);
  const start = (q: Question) => { setEditing(q.id); setFaq(q.question); setText(q.answer); };
  return (
    <div className="ah-page">
      <h1>Pertanyaan</h1>
      <p className="ah-sub">Pertanyaan calon wali yang belum ada di dokumen. Jawaban Anda disimpan sehingga asisten bisa menjawabnya lain kali.</p>
      <div className="ah-filter">
        {QT.map((t) => <button key={t.id} type="button" className={tab === t.id ? "on" : ""} onClick={() => setTab(t.id)}>{t.label} <i>{qs.filter((q) => q.status === t.id).length}</i></button>)}
      </div>
      {list.length === 0 && <div className="ah-card"><p className="ah-empty">{tab === "OPEN" ? "Semua pertanyaan sudah ditangani. Coba ajukan pertanyaan yang tidak ada di dokumen lewat Asisten AI." : "Tidak ada pertanyaan di sini."}</p></div>}
      {list.map((q) => (
        <div className="ah-card ah-q" key={q.id}>
          <div className="ah-card-h"><h2>{q.question}</h2><span>Ditanyakan {q.count}× · {q.last}</span></div>
          {q.status === "ANSWERED" && editing !== q.id && <p className="ah-ans"><b>Jawaban:</b> {q.answer}</p>}
          {editing === q.id ? (
            <form onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; answer(q.id, faq.trim() || q.question, text.trim()); setEditing(null); setTab("ANSWERED"); }}>
              <label>Pertanyaan umum (FAQ)<input value={faq} onChange={(e) => setFaq(e.target.value)} /></label>
              <label>Jawaban resmi<textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Tulis jawaban untuk calon wali…" autoFocus /></label>
              <div className="ah-actions"><button type="submit" className="ah-btn" disabled={!text.trim()}>Simpan jawaban</button><button type="button" className="ah-btn ghost" onClick={() => setEditing(null)}>Batal</button></div>
            </form>
          ) : (
            <div className="ah-actions">
              {q.status === "OPEN" && <button type="button" className="ah-btn" onClick={() => start(q)}>Jawab</button>}
              {q.status === "ANSWERED" && <><button type="button" className="ah-btn ghost" onClick={() => start(q)}>Ubah jawaban</button><button type="button" className="ah-btn ghost" onClick={() => setStatus(q.id, "RESOLVED")}>Tandai selesai</button></>}
              {q.status === "OPEN" && <button type="button" className="ah-btn ghost" onClick={() => setStatus(q.id, "IGNORED")}>Abaikan</button>}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
