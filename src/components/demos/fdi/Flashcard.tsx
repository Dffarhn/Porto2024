import { useState } from "react";
import { FLASHCARDS, FLASH_CATEGORIES, type Card } from "./data";

type Count = "5" | "10" | "20" | "all";
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export default function Flashcard() {
  const [memo, setMemo] = useState<Set<number>>(new Set([1, 5]));
  const [mixAll, setMixAll] = useState(true);
  const [cats, setCats] = useState<string[]>([]);
  const [count, setCount] = useState<Count>("10");
  const [focus, setFocus] = useState<"unmemorized" | "mix">("unmemorized");
  const [session, setSession] = useState<Card[] | null>(null);
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState("");
  const [revealed, setRevealed] = useState(false);

  const total = FLASHCARDS.length;
  const percent = Math.round((memo.size / total) * 100);
  const catRows = FLASH_CATEGORIES.map((name) => {
    const all = FLASHCARDS.filter((c) => c.category === name);
    const m = all.filter((c) => memo.has(c.id)).length;
    return { name, total: all.length, m, p: Math.round((m / all.length) * 100), done: m === all.length };
  });

  const pool = () => {
    let p = FLASHCARDS;
    if (!mixAll && cats.length) p = p.filter((c) => cats.includes(c.category));
    if (focus === "unmemorized") {
      const un = p.filter((c) => !memo.has(c.id));
      if (un.length) p = un;
    }
    return p;
  };
  const selected = count === "all" ? pool().length : Math.min(Number(count), pool().length);
  const toggleCat = (n: string) => {
    setMixAll(false);
    const next = cats.includes(n) ? cats.filter((c) => c !== n) : [...cats, n];
    setCats(next);
    if (!next.length) setMixAll(true);
  };
  const start = () => {
    setSession(shuffle(pool()).slice(0, selected));
    setI(0); setAnswer(""); setRevealed(false);
  };
  const grade = (ok: boolean) => {
    if (!session) return;
    if (ok) setMemo((m) => new Set(m).add(session[i].id));
    setI(i + 1); setAnswer(""); setRevealed(false);
  };

  if (session) {
    const finished = i >= session.length;
    const card = session[i];
    return (
      <div className="fd-page fd-narrow">
        <div className="fd-fc-top">
          <button type="button" className="fd-back" onClick={() => setSession(null)}>← Koleksi kartu</button>
          {!finished && <span className="fd-fc-count">{i + 1} / {session.length}</span>}
        </div>
        {!finished ? (
          <div className="fd-fc">
            <div className="fd-track thick"><i style={{ width: `${(i / session.length) * 100}%` }} /></div>
            <div className="fd-scene">
              <div className={`fd-flip ${revealed ? "flipped" : ""}`}>
                <div className="fd-face">
                  <span className="fd-badge fd-badge-red">{card.category}</span>
                  <p className="fd-fc-label">Pertanyaan</p>
                  <h3>{card.front}</h3>
                </div>
                <div className="fd-face fd-face-back">
                  <span className="fd-badge fd-badge-red">{card.category}</span>
                  <p className="fd-fc-label light">Jawaban</p>
                  <h4>{card.back}</h4>
                </div>
              </div>
            </div>
            <div className="fd-card">
              <label className="fd-label" htmlFor="fd-fc-answer">Jawaban kamu</label>
              <textarea
                id="fd-fc-answer"
                className="fd-input"
                rows={3}
                value={answer}
                disabled={revealed}
                placeholder="Ketik jawaban dari ingatan..."
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (answer.trim()) setRevealed(true); } }}
              />
              {!revealed ? (
                <>
                  <p className="fd-note">Enter untuk lihat jawaban pembanding. Shift+Enter untuk baris baru.</p>
                  <button type="button" className="fd-btn fd-btn-red fd-wide" disabled={!answer.trim()} onClick={() => setRevealed(true)}>Lihat jawaban</button>
                </>
              ) : (
                <>
                  <p className="fd-grade-q">Bandingkan jawabanmu dengan jawaban di kartu, lalu nilai sendiri:</p>
                  <div className="fd-grade">
                    <button type="button" className="fd-btn fd-btn-ghost" onClick={() => grade(false)}>Jawaban saya belum tepat</button>
                    <button type="button" className="fd-btn fd-btn-red" onClick={() => grade(true)}>Jawaban saya benar</button>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="fd-card fd-center">
            <div className="fd-kicker">Sesi selesai</div>
            <h3 className="fd-h2">Hafalan sesi ini selesai.</h3>
            <p className="fd-sub">Kembali ke koleksi untuk lihat progres per kategori, atau mulai sesi baru.</p>
            <button type="button" className="fd-btn fd-btn-red" onClick={() => setSession(null)}>Kembali ke koleksi</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="fd-page">
      <div className="fd-kicker">Flashcard</div>
      <h2 className="fd-h">Flashcard Klinis</h2>
      <p className="fd-sub">Latihan hafalan aktif: ketik jawaban dari ingatan, bandingkan, lalu nilai sendiri.</p>
      <div className="fd-two">
        <div className="fd-card">
          <p className="fd-kicker">Progres hafalan</p>
          <div className="fd-bignum">{percent}%</div>
          <p className="fd-sub">{memo.size} sudah hafal · {total - memo.size} belum</p>
          <div className="fd-track thick"><i style={{ width: `${percent}%` }} /></div>
          <div className="fd-catlist">
            {catRows.map((c) => (
              <div key={c.name}>
                <div className="fd-catrow"><b>{c.name}</b>{c.done ? <span className="fd-badge fd-badge-green">Lunas hafal {c.m}/{c.total}</span> : <small>{c.m}/{c.total}</small>}</div>
                <div className="fd-track"><i className={c.done ? "ok" : ""} style={{ width: `${c.p}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="fd-card">
          <p className="fd-kicker">Atur sesi latihan</p>
          <div className="fd-setting">
            <div className="fd-label">Materi</div>
            <div className="fd-chips">
              <button type="button" className={`fd-chip red ${mixAll ? "on" : ""}`} onClick={() => { setMixAll(!mixAll); if (!mixAll) setCats([]); }}>Campur semua</button>
              {catRows.map((c) => (
                <button key={c.name} type="button" className={`fd-chip red ${!mixAll && cats.includes(c.name) ? "on" : ""}`} onClick={() => toggleCat(c.name)}>{c.name}<small> · {c.total}</small></button>
              ))}
            </div>
          </div>
          <div className="fd-setting">
            <div className="fd-label">Jumlah kartu</div>
            <div className="fd-chips">
              {(["5", "10", "20", "all"] as Count[]).map((o) => (
                <button key={o} type="button" className={`fd-chip red ${count === o ? "on" : ""}`} onClick={() => setCount(o)}>{o === "all" ? "Semua" : o}</button>
              ))}
            </div>
          </div>
          <div className="fd-setting">
            <div className="fd-label">Fokus kartu</div>
            <div className="fd-chips">
              <button type="button" className={`fd-chip red ${focus === "unmemorized" ? "on" : ""}`} onClick={() => setFocus("unmemorized")}>Belum hafal dulu</button>
              <button type="button" className={`fd-chip red ${focus === "mix" ? "on" : ""}`} onClick={() => setFocus("mix")}>Campur</button>
            </div>
          </div>
          <button type="button" className="fd-btn fd-btn-red fd-wide" disabled={selected < 1} onClick={start}>Mulai latihan · {selected} kartu</button>
        </div>
      </div>
    </div>
  );
}
