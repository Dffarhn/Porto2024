import { useEffect, useMemo, useRef, useState } from "react";
import { INSERT_Q, LEADERBOARD, POSTTEST, PRETEST, SLIDES, type Mcq } from "./data";

type Tone = "pre" | "quiz" | "post";
interface Outcome {
  tone: Tone;
  correct: number;
  total: number;
  points: number;
  rows: { q: Mcq; picked: number | null }[];
}

const STEP_NEXT = [
  "Mulai kelas & pre test",
  "Mulai materi",
  "Slide berikutnya →",
  "Slide berikutnya →",
  "Slide berikutnya →",
  "Kirim soal sisipan",
  "Tutup soal & lanjut",
  "Buka post test",
  "Tutup kelas & tampilkan hasil",
  "Ulangi demo",
];
// 0 wait, 1 pre, 2-5 slides 0-3, 6 insert, 7 slide 4, 8 post, 9 results
const SLIDE_AT: Record<number, number> = { 2: 0, 3: 1, 4: 2, 5: 3, 7: 4 };

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function Questions({
  tone,
  badge,
  title,
  list,
  limit,
  onDone,
}: {
  tone: Tone;
  badge: string;
  title: string;
  list: Mcq[];
  limit: number;
  onDone: (o: Outcome) => void;
}) {
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [left, setLeft] = useState(limit);
  const acc = useRef<{ q: Mcq; picked: number | null }[]>([]);
  const points = useRef(0);
  const locked = useRef(false);
  const q = list[i];
  const accent = tone === "quiz" ? "var(--red)" : "#6366f1";

  const lock = (picked: number | null, remaining: number) => {
    if (locked.current) return;
    locked.current = true;
    const ok = picked === q.answer;
    if (ok) points.current += 50 + Math.round((remaining / limit) * 50);
    acc.current.push({ q, picked });
    if (i + 1 < list.length) {
      setI(i + 1);
      setSel(null);
      setLeft(limit);
      locked.current = false;
    } else {
      onDone({
        tone,
        total: list.length,
        correct: acc.current.filter((r) => r.picked === r.q.answer).length,
        points: points.current,
        rows: acc.current,
      });
    }
  };

  useEffect(() => {
    if (left <= 0) {
      lock(sel, 0);
      return;
    }
    const t = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  });

  return (
    <div className="fd-q">
      <div className="fd-q-head">
        <span className="fd-q-badge" style={{ background: tone === "quiz" ? "#fef2f2" : "#eef2ff", color: accent }}>{badge}</span>
        <h3>{title}</h3>
        <span className="fd-q-count">{i + 1} / {list.length}</span>
        <span className="fd-q-clock" style={{ color: accent }}>{clock(left)}</span>
      </div>
      <div className="fd-q-bar"><i style={{ width: `${(left / limit) * 100}%`, background: accent }} /></div>
      <p className="fd-q-hint">Jawab sebelum waktu habis. Makin cepat dan benar, poin makin besar.</p>
      <p className="fd-q-stem">{q.stem}</p>
      <div className="fd-q-opts">
        {q.options.map((o, k) => (
          <button key={k} type="button" className={`fd-q-opt ${sel === k ? "is-on" : ""}`} onClick={() => setSel(k)}>
            <b>{String.fromCharCode(65 + k)}</b> {o}
          </button>
        ))}
      </div>
      <button type="button" className="fd-btn fd-btn-red fd-wide" disabled={sel === null} onClick={() => lock(sel, left)}>
        {sel === null ? "Pilih jawaban dulu" : "Kunci jawaban & lanjut"}
      </button>
    </div>
  );
}

function Podium({ rows, you }: { rows: { name: string; score: number; pre: number; quiz: number; post: number }[]; you: string }) {
  const [a, b, c] = rows;
  const col = (r: typeof a, pos: 1 | 2 | 3) => (
    <div className={`fd-pod fd-pod-${pos} ${r?.name === you ? "is-you" : ""}`}>
      {pos === 1 && <div className="fd-crown">👑</div>}
      <div className="fd-pod-n">{pos}</div>
      <div className="fd-pod-name">{r?.name}</div>
      <div className="fd-pod-score">{r?.score}</div>
      <div className="fd-pod-sub">Pre {r?.pre} · Quiz {r?.quiz} · Post {r?.post}</div>
      <div className="fd-pod-base" />
    </div>
  );
  return <div className="fd-podium">{col(b, 2)}{col(a, 1)}{col(c, 3)}</div>;
}

export default function LiveClass() {
  const [step, setStep] = useState(0);
  const [outcomes, setOutcomes] = useState<Partial<Record<Tone, Outcome>>>({});
  const [asked, setAsked] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [pen, setPen] = useState(false);

  const slideIdx = SLIDE_AT[step];
  const isQuestions = step === 1 || step === 6 || step === 8;
  const tone: Tone | null = step === 1 ? "pre" : step === 6 ? "quiz" : step === 8 ? "post" : null;
  const questionsDone = tone ? !!outcomes[tone] : true;
  const points = (outcomes.pre?.points ?? 0) + (outcomes.quiz?.points ?? 0) + (outcomes.post?.points ?? 0);
  const live = step > 0 && step < 9;

  useEffect(() => {
    setPen(false);
    if (slideIdx === 1 || slideIdx === 3) {
      const t = setTimeout(() => setPen(true), 900);
      return () => clearTimeout(t);
    }
  }, [slideIdx]);

  const board = useMemo(() => {
    const rows = LEADERBOARD.map((r) => ({ ...r, score: r.pre + r.quiz + r.post }));
    rows.push({ name: "Kamu (Demo)", pre: outcomes.pre?.points ?? 0, quiz: outcomes.quiz?.points ?? 0, post: outcomes.post?.points ?? 0, score: points });
    return rows.sort((x, y) => y.score - x.score);
  }, [outcomes, points]);
  const rank = board.findIndex((r) => r.name === "Kamu (Demo)") + 1;

  const next = () => {
    if (step === 9) {
      setStep(0);
      setOutcomes({});
      setAsked([]);
      return;
    }
    setStep(step + 1);
  };

  const flow = [
    { title: "Pre test", hint: "3 soal pilihan ganda", from: 1, until: 2 },
    { title: "Soal sisipan", hint: "1 soal di tengah materi", from: 6, until: 7 },
    { title: "Post test", hint: "3 soal pilihan ganda", from: 8, until: 9 },
  ].map((f) => ({ ...f, status: step >= f.until ? "done" : step >= f.from ? "active" : "idle" }));

  const send = () => {
    if (!draft.trim()) return;
    setAsked([draft.trim(), ...asked]);
    setDraft("");
  };

  const slide = slideIdx !== undefined ? SLIDES[slideIdx] : null;

  return (
    <div className="fd-live">
      <div className="fd-live-bar">
        <button type="button" className="fd-back" onClick={() => { setStep(0); setOutcomes({}); setAsked([]); }}>← Keluar kelas</button>
        <div className="fd-live-title">
          {live ? <span className="fd-badge fd-badge-red">● LIVE</span> : <span className="fd-badge">{step === 9 ? "Selesai" : "Menunggu"}</span>}
          <b>Asma Bronkial: Diagnosis &amp; Tatalaksana</b>
        </div>
        <div className="fd-pill-dark">Poinmu {points}</div>
      </div>

      <div className="fd-live-grid">
        <div className="fd-live-main">
          <div className="fd-stage">
            <div className={`fd-stage-view ${isQuestions ? "is-q" : ""}`}>
              {step === 0 && <div className="fd-stage-wait">Menunggu tutor memulai kelas live.</div>}
              {slide && (
                <div className="fd-slide" key={slideIdx}>
                  <div className="fd-slide-kicker">{slide.kicker}</div>
                  <h2>{slide.title}</h2>
                  {(slideIdx === 1 || slideIdx === 3) && (
                    <svg className={`fd-pen ${pen ? "is-on" : ""}`} viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 8 C 60 2, 120 11, 180 5 S 270 6, 298 4" />
                    </svg>
                  )}
                  <ul>{slide.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <div className="fd-slide-foot">Future Doctor Indonesia · PPDS Preparation</div>
                </div>
              )}
              {step === 9 && (
                <div className="fd-stage-wait">Kelas selesai. Hasil dan peringkat ditampilkan di bawah.</div>
              )}
              {isQuestions && tone && (
                <div className="fd-overlay">
                  {!outcomes[tone] ? (
                    tone === "pre" ? (
                      <Questions tone="pre" badge="PRE TEST" title="Pre test" list={PRETEST} limit={40} onDone={(o) => setOutcomes((s) => ({ ...s, pre: o }))} />
                    ) : tone === "quiz" ? (
                      <Questions tone="quiz" badge="SOAL SISIPAN" title="Soal sisipan" list={[INSERT_Q]} limit={30} onDone={(o) => setOutcomes((s) => ({ ...s, quiz: o }))} />
                    ) : (
                      <Questions tone="post" badge="POST TEST" title="Post test" list={POSTTEST} limit={40} onDone={(o) => setOutcomes((s) => ({ ...s, post: o }))} />
                    )
                  ) : (
                    <div className="fd-q-done">
                      <div className="fd-q-done-icon">✓</div>
                      <h3>Jawabanmu terkunci</h3>
                      <p>{outcomes[tone]!.correct} dari {outcomes[tone]!.total} benar · +{outcomes[tone]!.points} poin</p>
                      <small>Menunggu tutor melanjutkan sesi. Kunci jawaban tampil di akhir kelas.</small>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="fd-stage-ctl">
              <span>Slide {slideIdx !== undefined ? slideIdx + 1 : "–"} / {SLIDES.length} <em>· mengikuti tutor</em></span>
              <u>Layar penuh</u>
              <span className="fd-stage-hint">{live && !isQuestions ? "Tutor sedang presentasi" : ""}</span>
            </div>
          </div>

          <div className="fd-tip">
            Ikuti kelas di Zoom, biarkan tab ini tetap terbuka. Tab akan bunyi dan berkedip saat tutor membuka pre-test, soal sisipan, atau post-test.
          </div>

          <div className="fd-tutor">
            <div>
              <b>Simulasi tutor</b>
              <span>Di aplikasi asli tutor yang mengatur alur. Tekan tombol ini untuk memajukan kelas.</span>
            </div>
            <button type="button" className="fd-btn fd-btn-dark" onClick={next} disabled={isQuestions && !questionsDone}>
              {isQuestions && !questionsDone ? "Menunggu jawabanmu…" : STEP_NEXT[step]}
            </button>
          </div>

          {step === 9 && (
            <div className="fd-results">
              <div className="fd-kicker">Hasil kelas</div>
              <h3>Peringkat sesi ini</h3>
              <Podium rows={board} you="Kamu (Demo)" />
              <div className={`fd-you ${rank <= 3 ? "is-top" : ""}`}>
                Kamu peringkat <b>#{rank}</b> dari {board.length} peserta · {points} poin
              </div>
              <div className="fd-board">
                {board.map((r, k) => (
                  <div key={r.name} className={`fd-board-row ${r.name === "Kamu (Demo)" ? "is-you" : ""}`}>
                    <span>{k + 1}</span>
                    <b>{r.name}{r.name === "Kamu (Demo)" && <em>Kamu</em>}</b>
                    <small>Pre {r.pre} · Quiz {r.quiz} · Post {r.post}</small>
                    <strong>{r.score}</strong>
                  </div>
                ))}
              </div>
              <h4>Pembahasan</h4>
              {([["pre", "Pre test"], ["quiz", "Soal sisipan"], ["post", "Post test"]] as const).map(([k, label]) =>
                outcomes[k]?.rows.map((r, n) => (
                  <div className="fd-rev" key={k + n}>
                    <div className="fd-rev-top">
                      <span>{label} · {n + 1}</span>
                      <em className={r.picked === r.q.answer ? "ok" : "bad"}>{r.picked === r.q.answer ? "Benar" : r.picked === null ? "Tidak dijawab" : "Salah"}</em>
                    </div>
                    <p>{r.q.stem}</p>
                    <small>Kunci: <b>{String.fromCharCode(65 + r.q.answer)}. {r.q.options[r.q.answer]}</b>. {r.q.explanation}</small>
                  </div>
                )),
              )}
            </div>
          )}
        </div>

        <aside className="fd-live-aside">
          {step < 9 && (
            <div className="fd-card">
              <div className="fd-label">Tanya tutor</div>
              <p className="fd-note">Kirim pertanyaan. Tutor melihatnya di panel chat, lengkap dengan jumlah yang belum dibaca.</p>
              <textarea rows={3} maxLength={500} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Tulis pertanyaan singkat..." disabled={!live} />
              <div className="fd-ask-foot">
                <small>{draft.length}/500</small>
                <button type="button" className="fd-btn fd-btn-red fd-sm" disabled={!live || !draft.trim()} onClick={send}>Kirim</button>
              </div>
              {!live && <small className="fd-warn">Bisa dikirim setelah kelas dimulai.</small>}
              {asked.map((a, k) => (
                <div className="fd-sent" key={k}><small>Terkirim</small><span>{a}</span></div>
              ))}
            </div>
          )}
          <div className="fd-card">
            <div className="fd-label">Alur sesi ini</div>
            <div className="fd-flow">
              {flow.map((f) => (
                <div key={f.title} className="fd-flow-row">
                  <i className={`fd-dot ${f.status}`} />
                  <div>
                    <b>{f.title}</b>
                    <small>{f.hint} — {f.status === "done" ? "Selesai" : f.status === "active" ? "Berlangsung" : "Menunggu"}</small>
                  </div>
                </div>
              ))}
            </div>
            <p className="fd-note">Poin dari pre test, soal sisipan di slide, dan post test. Semakin cepat dan benar, poinnya makin besar. Tiga besar diumumkan di akhir sesi.</p>
            <div className="fd-ok-note">Pengingat aktif: tab ini bunyi dan berkedip untuk aktivitas baru, meski kamu sedang di Zoom.</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
