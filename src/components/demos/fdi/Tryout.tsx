import { useEffect, useMemo, useState } from "react";
import { KKM, TRYOUT, TRYOUT_MINUTES, TRYOUT_TITLE } from "./data";

type Phase = "intro" | "run" | "result";
type Filter = "all" | "done" | "ragu" | "empty";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const LAB: [string, string][] = [
  ["Hemoglobin", "L 13–17 · P 12–15 g/dL"],
  ["Leukosit", "4.000–10.000 /µL"],
  ["Trombosit", "150.000–400.000 /µL"],
  ["Glukosa darah puasa", "70–99 mg/dL"],
  ["Ureum", "15–40 mg/dL"],
  ["Kreatinin", "0,6–1,2 mg/dL"],
  ["Natrium", "135–145 mmol/L"],
  ["Kalium", "3,5–5,0 mmol/L"],
];

export default function Tryout() {
  const total = TRYOUT.length;
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | undefined)[]>(Array(total).fill(undefined));
  const [flags, setFlags] = useState<boolean[]>(Array(total).fill(false));
  const [left, setLeft] = useState(TRYOUT_MINUTES * 60);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [hideTimer, setHideTimer] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [lab, setLab] = useState(false);
  const [order, setOrder] = useState<"desc" | "asc">("desc");

  useEffect(() => {
    if (phase !== "run" || paused) return;
    if (left <= 0) {
      setPhase("result");
      return;
    }
    const t = setTimeout(() => setLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, paused, left]);

  const answered = answers.filter((a) => a !== undefined).length;
  const q = TRYOUT[index];
  const kindOf = (i: number): "done" | "ragu" | "empty" => (flags[i] ? "ragu" : answers[i] !== undefined ? "done" : "empty");
  const nav = useMemo(
    () => TRYOUT.map((_, i) => ({ i, kind: kindOf(i) })).filter((n) => filter === "all" || n.kind === filter),
    [answers, flags, filter],
  );
  const count = (k: Filter) => (k === "all" ? total : TRYOUT.filter((_, i) => kindOf(i) === k).length);

  const pick = (o: number) => {
    const copy = [...answers];
    copy[index] = o;
    setAnswers(copy);
    if (auto && index < total - 1) setTimeout(() => setIndex((v) => Math.min(v + 1, total - 1)), 180);
  };
  const reset = () => {
    setPhase("intro");
    setIndex(0);
    setAnswers(Array(total).fill(undefined));
    setFlags(Array(total).fill(false));
    setLeft(TRYOUT_MINUTES * 60);
    setPaused(false);
    setConfirm(false);
  };

  if (phase === "intro") {
    return (
      <div className="fd-page">
        <div className="fd-kicker">Try Out</div>
        <h2 className="fd-h">{TRYOUT_TITLE}</h2>
        <p className="fd-sub">Simulasi ujian dengan timer, navigator soal, dan pembahasan setelah selesai.</p>
        <div className="fd-card fd-intro">
          <div className="fd-intro-stats">
            <div><b>{total}</b><span>Soal</span></div>
            <div><b>{TRYOUT_MINUTES}</b><span>Menit</span></div>
            <div><b>{KKM}</b><span>Batas lulus</span></div>
          </div>
          <ul>
            <li>Timer berjalan terus. Kamu bisa menjeda kapan saja.</li>
            <li>Tandai <b>ragu</b> pada soal yang ingin ditinjau ulang.</li>
            <li>Gunakan navigator di kanan untuk loncat ke nomor mana pun.</li>
          </ul>
          <button type="button" className="fd-btn fd-btn-red" onClick={() => setPhase("run")}>Mulai Try Out</button>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const correct = answers.filter((a, i) => a === TRYOUT[i].answer).length;
    const unanswered = total - answered;
    const wrong = total - correct - unanswered;
    const percent = Math.round((correct / total) * 100);
    const passed = percent >= KKM;
    const rank = Math.max(1, Math.round(((100 - percent) / 100) * 127) + 1);
    const cats = [...new Set(TRYOUT.map((t) => t.category))].map((name) => {
      const items = TRYOUT.map((t, i) => ({ t, i })).filter((x) => x.t.category === name);
      const c = items.filter((x) => answers[x.i] === x.t.answer).length;
      return { name, c, n: items.length, p: Math.round((c / items.length) * 100) };
    });
    const sorted = [...cats].sort((a, b) => (order === "desc" ? b.p - a.p : a.p - b.p));
    const R = 68;
    const C = 2 * Math.PI * R;
    return (
      <div className="fd-page">
        <div className="fd-actions">
          <button type="button" className="fd-btn fd-btn-ghost" onClick={reset}>Kerjakan lagi</button>
        </div>
        <section className="fd-hero">
          <div>
            <div className="fd-kicker fd-kicker-light">Hasil · {TRYOUT_TITLE}</div>
            <h2>{passed ? "Selamat, Anda lulus try out ini." : "Tetap semangat, evaluasi hasilmu."}</h2>
            <p>Nilai Anda {percent}%. {passed ? `Kamu telah melewati batas lulus ${KKM}.` : `Batas lulus adalah ${KKM}.`}</p>
          </div>
          <div className="fd-ring">
            <svg viewBox="0 0 160 160" aria-hidden="true">
              <circle cx="80" cy="80" r={R} fill="none" stroke="#352F2B" strokeWidth="12" />
              <circle cx="80" cy="80" r={R} fill="none" stroke={passed ? "#5CDBA5" : "#FF000E"} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(percent / 100) * C} ${C}`} transform="rotate(-90 80 80)" />
            </svg>
            <div className="fd-ring-in">
              <b>{percent}</b>
              <small>batas lulus {KKM}</small>
              <span className={passed ? "ok" : "bad"}>{passed ? "LULUS" : "BELUM LULUS"}</span>
            </div>
          </div>
        </section>
        <section className="fd-stats">
          <div className="fd-card"><small>Jawaban benar</small><b className="ok">{correct}</b><em>dari {total} soal</em></div>
          <div className="fd-card"><small>Salah</small><b className="bad">{wrong}</b><em>perlu dipelajari</em></div>
          <div className="fd-card"><small>Tidak dijawab</small><b>{unanswered}</b><em>kosong</em></div>
          <div className="fd-card"><small>Ranking</small><b>#{rank}</b><em>dari 128 peserta (demo)</em></div>
        </section>
        <section className="fd-card fd-cats">
          <div className="fd-cats-head">
            <div>
              <div className="fd-kicker">Tinjauan 1</div>
              <h3>Kategori</h3>
              <p className="fd-sub">Performa berdasarkan kategori soal.</p>
            </div>
            <div className="fd-seg">
              <button type="button" className={order === "desc" ? "on" : ""} onClick={() => setOrder("desc")}>Terkuat → terlemah</button>
              <button type="button" className={order === "asc" ? "on" : ""} onClick={() => setOrder("asc")}>Terlemah → terkuat</button>
            </div>
          </div>
          <div className="fd-table">
            <div className="fd-tr fd-th"><span>No</span><span>Kategori</span><span>Benar</span><span>Persentase benar</span></div>
            {sorted.map((c, k) => (
              <div className="fd-tr" key={c.name}>
                <span>{k + 1}</span>
                <b>{c.name}</b>
                <span>{c.c}/{c.n}</span>
                <span className="fd-bar"><i style={{ width: `${c.p}%` }} /><em>{c.p}%</em></span>
              </div>
            ))}
          </div>
        </section>
        <section className="fd-card">
          <div className="fd-kicker">Pembahasan</div>
          {TRYOUT.map((t, i) => {
            const ok = answers[i] === t.answer;
            return (
              <div className="fd-rev" key={i}>
                <div className="fd-rev-top">
                  <span>No. {i + 1} · {t.category}</span>
                  <em className={ok ? "ok" : "bad"}>{ok ? "Benar" : answers[i] === undefined ? "Tidak dijawab" : "Salah"}</em>
                </div>
                <p>{t.stem}</p>
                <small>
                  {answers[i] !== undefined && !ok && <>Jawabanmu: {String.fromCharCode(65 + answers[i]!)}. {t.options[answers[i]!]} · </>}
                  Kunci: <b>{String.fromCharCode(65 + t.answer)}. {t.options[t.answer]}</b>. {t.explanation}
                </small>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  return (
    <div className="fd-run">
      <section className="fd-run-main">
        <header className="fd-run-head">
          <b>{TRYOUT_TITLE}</b>
          <span className="fd-run-no">Soal {index + 1} / {total} · {answered} terjawab</span>
          <div className="fd-run-tools">
            <label className="fd-toggle">
              <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} />
              <i><s /></i>
              <span>Auto-next</span>
            </label>
            <button type="button" className="fd-ref" onClick={() => setLab(true)}>Nilai Rujukan Lab</button>
          </div>
        </header>

        {paused ? (
          <div className="fd-paused">
            <div className="fd-paused-icon">❚❚</div>
            <h3>Try Out dijeda</h3>
            <p>Waktu berhenti dan soal disembunyikan selama jeda. Lanjutkan kapan saja.</p>
            <button type="button" className="fd-btn fd-btn-red" onClick={() => setPaused(false)}>Lanjutkan</button>
          </div>
        ) : (
          <>
            <div className="fd-run-body">
              <div className="fd-run-cat">{q.category}</div>
              <p className="fd-run-stem">{q.stem}</p>
              <div className="fd-run-opts">
                {q.options.map((o, k) => (
                  <button key={k} type="button" className={`fd-opt ${answers[index] === k ? "on" : ""}`} onClick={() => pick(k)}>
                    <i>{String.fromCharCode(65 + k)}</i>
                    <span>{o}</span>
                  </button>
                ))}
              </div>
            </div>
            <footer className="fd-run-foot">
              <button type="button" className="fd-rbtn" disabled={index === 0} onClick={() => setIndex(index - 1)}>← Sebelumnya</button>
              <div>
                <button type="button" className={`fd-rbtn fd-rbtn-ragu ${flags[index] ? "on" : ""}`} onClick={() => setFlags(flags.map((f, i) => (i === index ? !f : f)))}>
                  ⚑ {flags[index] ? "Hapus ragu" : "Tandai ragu"}
                </button>
                <button type="button" className="fd-rbtn fd-rbtn-dark" disabled={index >= total - 1} onClick={() => setIndex(index + 1)}>Berikutnya →</button>
              </div>
            </footer>
          </>
        )}
      </section>

      <aside className="fd-run-side">
        <div className={`fd-timer ${left < 300 ? "urgent" : ""}`}>
          <div className="fd-timer-user"><i>DM</i><span>Demo Peserta</span>
            <button type="button" onClick={() => setHideTimer(!hideTimer)} aria-label="Sembunyikan timer">{hideTimer ? "Tampilkan" : "Sembunyikan"}</button>
          </div>
          {!hideTimer && <div className="fd-timer-clock">{fmt(left)}</div>}
          <button type="button" className="fd-pause" onClick={() => setPaused(!paused)}>{paused ? "Lanjutkan" : "Jeda"}</button>
        </div>
        <div className="fd-nav">
          <div className="fd-nav-title">Navigator soal</div>
          <div className="fd-nav-filters">
            {([["all", "Semua"], ["done", "Dijawab"], ["ragu", "Ragu"], ["empty", "Belum"]] as [Filter, string][]).map(([k, l]) => (
              <button key={k} type="button" className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l} ({count(k)})</button>
            ))}
          </div>
          <div className="fd-nav-grid">
            {nav.map((n) => (
              <button key={n.i} type="button" className={`fd-cell ${n.kind} ${n.i === index ? "cur" : ""}`} onClick={() => { setIndex(n.i); setPaused(false); }}>{n.i + 1}</button>
            ))}
          </div>
          <div className="fd-legend">
            <span><i className="done" />Dijawab</span><span><i className="ragu" />Ragu</span><span><i className="empty" />Belum</span>
          </div>
        </div>
        <button type="button" className="fd-finish" onClick={() => setConfirm(true)}>Selesai &amp; kumpulkan</button>
      </aside>

      {confirm && (
        <div className="fd-modal" onClick={() => setConfirm(false)}>
          <div className="fd-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Kumpulkan jawaban?</h3>
            <p>{answered} dari {total} soal terjawab{total - answered > 0 ? `, ${total - answered} masih kosong` : ""}. Setelah dikumpulkan, jawaban tidak bisa diubah.</p>
            <div className="fd-modal-actions">
              <button type="button" className="fd-btn fd-btn-ghost" onClick={() => setConfirm(false)}>Kembali</button>
              <button type="button" className="fd-btn fd-btn-red" onClick={() => { setConfirm(false); setPhase("result"); }}>Kumpulkan</button>
            </div>
          </div>
        </div>
      )}
      {lab && (
        <div className="fd-modal" onClick={() => setLab(false)}>
          <div className="fd-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Nilai Rujukan Lab</h3>
            <div className="fd-labtable">
              {LAB.map(([n, v]) => (<div key={n}><span>{n}</span><b>{v}</b></div>))}
            </div>
            <div className="fd-modal-actions"><button type="button" className="fd-btn fd-btn-ghost" onClick={() => setLab(false)}>Tutup</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
