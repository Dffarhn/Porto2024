import { useEffect, useRef, useState } from "react";
import { FRAMEWORKS, type Project } from "./data";

export interface CliOps {
  init: (name: string, framework: string) => string;
  deploy: (id: string) => void;
}
type Line = { k: "cmd" | "out" | "ok" | "err" | "dim"; s: string };
type Mode = { t: "idle" } | { t: "name" } | { t: "fw"; name: string };

const HELP: Line[] = [
  { k: "out", s: "Perintah yang tersedia:" },
  { k: "dim", s: "  imuii init          buat project baru dari template" },
  { k: "dim", s: "  imuii status        status project di folder ini" },
  { k: "dim", s: "  imuii deploy        jalankan deployment" },
  { k: "dim", s: "  imuii config view   tampilkan imuii.json" },
  { k: "dim", s: "  clear               bersihkan layar" },
];
const START: Line[] = [{ k: "dim", s: "IMUII CLI v0.4.0 (demo). Ketik help, atau pilih perintah di bawah." }];
const CHIPS = ["imuii init", "imuii status", "imuii deploy", "imuii config view", "help"];

export default function Terminal({ projects, ops, onOpen }: { projects: Project[]; ops: CliOps; onOpen: (id: string) => void }) {
  const [lines, setLines] = useState<Line[]>(START);
  const [mode, setMode] = useState<Mode>({ t: "idle" });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [cwd, setCwd] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [lines, mode]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const push = (...l: Line[]) => setLines((x) => [...x, ...l]);
  const cur = projects.find((p) => p.id === cwd);

  const stream = (steps: Line[], done: () => void) => {
    setBusy(true);
    steps.forEach((s, i) => timers.current.push(window.setTimeout(() => push(s), 420 * (i + 1))));
    timers.current.push(window.setTimeout(() => { done(); setBusy(false); }, 420 * (steps.length + 1)));
  };

  const finishInit = (name: string, fw: string) => {
    stream([
      { k: "ok", s: `✓ Template ${fw} disalin ke ./${name}` },
      { k: "ok", s: "✓ imuii.json dibuat" },
      { k: "ok", s: "✓ Repository GitHub dibuat dan secret dikonfigurasi" },
      { k: "ok", s: "✓ Project terdaftar di IMUII" },
      { k: "ok", s: "✓ Pipeline pertama dijalankan" },
    ], () => {
      const id = ops.init(name, fw);
      setCwd(id);
      push({ k: "out", s: `Selesai. https://${name}.imuii.id sedang dibangun.` });
    });
  };

  const run = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setInput("");
    push({ k: "cmd", s: `${mode.t === "idle" ? "$" : ">"} ${text}` });
    if (mode.t === "name") {
      if (!/^[a-z0-9][a-z0-9-]{1,38}$/.test(text)) { push({ k: "err", s: "Nama harus huruf kecil, angka, atau tanda hubung (2-39 karakter)." }); return; }
      if (projects.some((p) => p.name === text)) { push({ k: "err", s: `Nama ${text} sudah dipakai.` }); return; }
      setMode({ t: "fw", name: text });
      push({ k: "out", s: "? Pilih framework:" }, ...FRAMEWORKS.map((f, i) => ({ k: "dim" as const, s: `  ${i + 1}) ${f}` })));
      return;
    }
    if (mode.t === "fw") {
      const fw = FRAMEWORKS[Number(text) - 1] ?? FRAMEWORKS.find((f) => f.toLowerCase() === text.toLowerCase());
      if (!fw) { push({ k: "err", s: `Pilih angka 1-${FRAMEWORKS.length}.` }); return; }
      const name = mode.name;
      setMode({ t: "idle" });
      finishInit(name, fw);
      return;
    }
    const c = text.replace(/\s+/g, " ");
    if (c === "clear") { setLines([]); return; }
    if (c === "help") { push(...HELP); return; }
    if (c === "imuii init") { setMode({ t: "name" }); push({ k: "out", s: "? Nama project (huruf kecil, tanda hubung):" }); return; }
    if (c.startsWith("imuii ")) {
      if (!cur) { push({ k: "err", s: "Tidak ada imuii.json di folder ini. Jalankan imuii init dulu." }); return; }
      if (c === "imuii status") {
        const d = cur.deploys[0];
        push({ k: "out", s: `Project   ${cur.name}` }, { k: "out", s: `Framework ${cur.framework}` }, { k: "out", s: `Domain    ${cur.domain}` }, { k: "out", s: `Status    ${cur.status}` }, { k: "out", s: `Deploy    ${d ? `${d.branch}@${d.commit} (${d.status})` : "belum ada"}` }, { k: "ok", s: "✓ Terhubung ke server IMUII" });
        return;
      }
      if (c === "imuii deploy") {
        if (cur.status === "building") { push({ k: "err", s: "Deployment sedang berjalan." }); return; }
        ops.deploy(cur.id);
        push({ k: "ok", s: "✓ Deployment dipicu. Lihat log langsung di My Work." });
        return;
      }
      if (c === "imuii config view") {
        push({ k: "out", s: "{" }, { k: "dim", s: `  "name": "${cur.name}",` }, { k: "dim", s: `  "framework": "${cur.framework}",` }, { k: "dim", s: `  "domain": "${cur.domain}"` }, { k: "out", s: "}" });
        return;
      }
    }
    push({ k: "err", s: `Perintah tidak dikenal: ${c}. Ketik help.` });
  };

  return (
    <div className="im-page">
      <h1>IMUII CLI</h1><p className="im-muted">Buat dan deploy dari terminal. Project yang dibuat di sini muncul di My Work.</p>
      <div className="im-chips">{CHIPS.map((c) => <button key={c} type="button" disabled={busy || mode.t !== "idle"} onClick={() => run(c)}>{c}</button>)}</div>
      <div className="im-term big" ref={box} aria-label="Terminal">
        {lines.map((l, i) => <p key={i} className={l.k}>{l.s}</p>)}
        <form onSubmit={(e) => { e.preventDefault(); run(input); }} className="im-prompt">
          <span>{mode.t === "idle" ? "$" : ">"}</span>
          <input value={input} onChange={(e) => setInput(e.target.value)} disabled={busy} autoComplete="off" spellCheck={false} aria-label="Perintah" placeholder={busy ? "menjalankan…" : mode.t === "idle" ? "ketik perintah" : ""} />
        </form>
      </div>
      {cur && <p className="im-note">Project aktif di folder ini: <b>{cur.name}</b>. <button type="button" className="im-link" onClick={() => onOpen(cur.id)}>Buka di My Work →</button></p>}
    </div>
  );
}
