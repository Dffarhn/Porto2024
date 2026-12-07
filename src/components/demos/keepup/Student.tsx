import { useEffect, useState } from "react";
import { LEVEL_COLOR, LEVEL_ID, OPTIONS, SECTIONS, TODAY, analysis, dateId, levelOf, type Result, type Scores } from "./data";

const STAGES = ["Menyimpan jawaban", "Menghitung skor tiap bagian", "Menentukan tingkat kondisi", "Menyusun analisis dengan AI"];

function Report({ results, selected, onSelect, toast, onStart }: { results: Result[]; selected: string; onSelect: (id: string) => void; toast: (t: string) => void; onStart: () => void }) {
  const [tip, setTip] = useState<string | null>(null);
  const cur = results.find((r) => r.id === selected) ?? results[0];
  if (!cur) {
    return (
      <div className="ku-card ku-empty">
        <div className="ku-empty-art" aria-hidden="true">🧠</div>
        <h3>Belum Ada Hasil Kuisioner</h3>
        <p>Anda belum mengisi kuisioner. Silakan isi kuisioner untuk melihat hasil analisis kondisi mental Anda.</p>
        <button type="button" className="ku-btn" onClick={onStart}>Isi Kuisioner Sekarang</button>
      </div>
    );
  }
  const conds = SECTIONS.map((s) => ({ s, lv: levelOf(cur.scores[s.key]) })).filter((c) => LEVEL_COLOR[c.lv]);
  return (
    <div className="ku-report">
      <div className="ku-rhead">
        <div><h2>Hasil Kuisioner</h2><p>Lihat hasil dan analisis dari kuisioner yang telah Anda isi</p></div>
        <select value={cur.id} onChange={(e) => onSelect(e.target.value)} aria-label="Pilih tanggal">
          {results.map((r) => <option key={r.id} value={r.id}>{dateId(r.date)}</option>)}
        </select>
      </div>

      <div className="ku-summary">
        <h3>Ringkasan Kondisi pada <b>{dateId(cur.date)}</b></h3>
        <div className="ku-chips">
          {conds.length > 0 ? conds.map(({ s, lv }) => (
            <button key={s.key} type="button" className="ku-chip" style={{ background: LEVEL_COLOR[lv]! }} onClick={() => setTip(tip === s.key ? null : s.key)} aria-expanded={tip === s.key}>
              {s.label}
            </button>
          )) : <span className="ku-ok">Tidak ada kondisi yang perlu diperhatikan</span>}
        </div>
        {tip && (
          <div className="ku-tip" role="note"><b>{SECTIONS.find((s) => s.key === tip)?.label}</b><span>{SECTIONS.find((s) => s.key === tip)?.tip}</span></div>
        )}
        <h4>Hasil Analisis:</h4>
        <p className="ku-analysis">{analysis(cur.scores)}</p>
      </div>

      <div className="ku-card flush">
        <div className="ku-card-h"><h3>Skor per Bagian</h3><p>Setiap bagian terdiri dari 5 pertanyaan (skor 0 sampai 15)</p></div>
        <table className="ku-table">
          <thead><tr><th>Bagian</th><th>Skor</th><th>Tingkat</th></tr></thead>
          <tbody>
            {SECTIONS.map((s) => {
              const lv = levelOf(cur.scores[s.key]);
              return (
                <tr key={s.key}>
                  <td>{s.title}</td>
                  <td>{cur.scores[s.key]} Poin</td>
                  <td><span className="ku-lv" style={{ background: LEVEL_COLOR[lv] ?? "#16a34a" }}>{LEVEL_ID[lv]}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="ku-note">Skor dan tingkat dihitung otomatis oleh backend. Batas tingkat pada demo ini adalah nilai contoh.</div>
      </div>
      <div className="ku-end"><button type="button" className="ku-btn" onClick={() => toast("Demo: laporan PDF dibuat oleh backend pada sistem asli")}>Unduh Laporan PDF</button></div>
    </div>
  );
}

function Processing({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= STAGES.length) { const t = setTimeout(onDone, 350); return () => clearTimeout(t); }
    const t = setTimeout(() => setI(i + 1), 700);
    return () => clearTimeout(t);
  }, [i, onDone]);
  return (
    <div className="ku-modal">
      <div className="ku-dialog center">
        <div className="ku-spin" />
        <h3>Memproses jawaban…</h3>
        <ul className="ku-stages">
          {STAGES.map((s, k) => <li key={s} className={k < i ? "done" : k === i ? "on" : ""}><i>{k < i ? "✓" : "•"}</i>{s}</li>)}
        </ul>
      </div>
    </div>
  );
}

function Quiz({ onExit, onFinish, toast }: { onExit: () => void; onFinish: (s: Scores) => void; toast: (t: string) => void }) {
  const [sec, setSec] = useState(0);
  const [q, setQ] = useState(0);
  const [ans, setAns] = useState<Record<string, number>>({});
  const [missing, setMissing] = useState<number[] | null>(null);
  const [busy, setBusy] = useState(false);
  const section = SECTIONS[sec];
  const key = (si: number, qi: number) => `${SECTIONS[si].key}-${qi}`;
  const answered = Object.keys(ans).length;
  const total = SECTIONS.reduce((n, s) => n + s.questions.length, 0);
  const lastQ = q === section.questions.length - 1;
  const lastSec = sec === SECTIONS.length - 1;

  const finishSection = () => {
    const miss = section.questions.map((_, i) => i).filter((i) => ans[key(sec, i)] === undefined);
    if (miss.length) { setMissing(miss); return; }
    if (lastSec) { setBusy(true); return; }
    toast(`${section.title} selesai, progres tersimpan`);
    setSec(sec + 1); setQ(0);
  };
  const autofill = () => {
    const next = { ...ans };
    const sample = [[2, 2, 1, 2, 1], [1, 0, 1, 1, 0], [0, 0, 1, 0, 1], [3, 3, 2, 3, 3], [2, 3, 2, 1, 3]];
    SECTIONS.forEach((s, si) => s.questions.forEach((_, qi) => { if (next[key(si, qi)] === undefined) next[key(si, qi)] = sample[si][qi]; }));
    setAns(next);
    toast("Semua jawaban diisi otomatis untuk demo");
  };
  const scores = (): Scores => {
    const r = {} as Scores;
    SECTIONS.forEach((s, si) => { r[s.key] = s.questions.reduce((n, _, qi) => n + (ans[key(si, qi)] ?? 0), 0); });
    return r;
  };

  return (
    <div className="ku-quiz">
      <div className="ku-qtop">
        <div><h1>{section.title}</h1><p>Pilih jawaban yang paling sesuai dengan kondisimu dua minggu terakhir.</p></div>
        <button type="button" className="ku-btn ghost sm" onClick={onExit}>Keluar</button>
      </div>
      <div className="ku-qbar">
        <div className="ku-progress" role="progressbar" aria-valuenow={answered} aria-valuemax={total}><i style={{ width: `${(answered / total) * 100}%` }} /></div>
        <span>{answered} / {total} terjawab</span>
      </div>
      <div className="ku-pills" aria-label="Nomor soal">
        {section.questions.map((_, i) => (
          <button key={i} type="button" className={`${i === q ? "cur" : ""}${ans[key(sec, i)] !== undefined ? " done" : ""}`} onClick={() => setQ(i)}>{i + 1}</button>
        ))}
      </div>
      <div className="ku-qcard">
        <h2>{q + 1}. {section.questions[q]}</h2>
        <div className="ku-opts" role="radiogroup" aria-label="Pilihan jawaban">
          {OPTIONS.map((o) => (
            <button key={o.v} type="button" role="radio" aria-checked={ans[key(sec, q)] === o.v} className={ans[key(sec, q)] === o.v ? "on" : ""} onClick={() => setAns({ ...ans, [key(sec, q)]: o.v })}>
              <i />{o.t}
            </button>
          ))}
        </div>
      </div>
      <div className="ku-qnav">
        <button type="button" className="ku-btn ghost" disabled={q === 0} onClick={() => setQ(q - 1)}>Sebelumnya</button>
        <button type="button" className="ku-link" onClick={autofill}>Isi otomatis (demo)</button>
        {lastQ
          ? <button type="button" className="ku-btn" onClick={finishSection}>{lastSec ? "Kirim Jawaban" : "Selesai Bagian"}</button>
          : <button type="button" className="ku-btn" onClick={() => setQ(q + 1)}>Selanjutnya</button>}
      </div>

      {missing && (
        <div className="ku-modal" onClick={() => setMissing(null)}>
          <div className="ku-dialog" onClick={(e) => e.stopPropagation()}>
            <h3>Masih ada soal yang belum dijawab</h3>
            <p>Soal nomor {missing.map((m) => m + 1).join(", ")} pada {section.title} belum dijawab.</p>
            <div className="ku-actions"><button type="button" className="ku-btn" onClick={() => { setQ(missing[0]); setMissing(null); }}>Lengkapi sekarang</button></div>
          </div>
        </div>
      )}
      {busy && <Processing onDone={() => onFinish(scores())} />}
    </div>
  );
}

export default function Student({ results, addResult, toast }: { results: Result[]; addResult: (s: Scores) => string; toast: (t: string) => void }) {
  const [page, setPage] = useState<"home" | "intro" | "quiz">("home");
  const [selected, setSelected] = useState(results[0]?.id ?? "");
  const sorted = [...results].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

  if (page === "quiz") {
    return <Quiz toast={toast} onExit={() => setPage("home")} onFinish={(s) => { const id = addResult(s); setSelected(id); setPage("home"); toast("Hasil kuisioner siap dan sudah tercatat untuk peneliti"); }} />;
  }
  if (page === "intro") {
    return (
      <div className="ku-intro">
        <h1>Sudah siap mengisi formulir?</h1>
        <p>Formulir ini akan membantu kami memahami kebutuhan Anda dengan lebih baik. Terdiri dari 5 bagian dengan 25 pertanyaan. Jawabanmu dirahasiakan.</p>
        <button type="button" className="ku-btn big" onClick={() => setPage("quiz")}>Mulai Kuisioner</button>
        <button type="button" className="ku-btn ghost big" onClick={() => setPage("home")}>Kembali ke Dashboard</button>
      </div>
    );
  }
  return (
    <div className="ku-home">
      <div className="ku-banner">
        <div><p className="kk">Selamat datang</p><h1>Halo, Mahasiswa Demo</h1><p>Pantau kondisi mentalmu lewat kuisioner singkat dan dapatkan analisis otomatis.</p></div>
        <button type="button" className="ku-btn light" onClick={() => setPage("intro")}>Mulai Kuisioner</button>
      </div>
      <Report results={sorted} selected={selected} onSelect={setSelected} toast={toast} onStart={() => setPage("intro")} />
      <p className="ku-fine">Tanggal demo: {dateId(TODAY)}</p>
    </div>
  );
}
