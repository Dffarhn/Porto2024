import { useEffect, useRef, useState } from "react";
import "../../../styles/imuii-demo.css";
import { newCommit, pipeline, seedProjects, type EnvVar, type Project } from "./data";
import Work, { type WorkOps } from "./Work";
import Create, { type CreateOps } from "./Create";
import Terminal, { type CliOps } from "./Terminal";

type Tab = "work" | "create" | "cli";
const NAV: [Tab, string][] = [["work", "My Work"], ["create", "Buat baru"], ["cli", "CLI"]];
const STEP_MS = 600;

export default function ImuiiDemo() {
  const [tab, setTab] = useState<Tab>("work");
  const [projects, setProjects] = useState<Project[]>(seedProjects);
  const [openId, setOpenId] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const ref = useRef(projects);
  ref.current = projects;
  const timers = useRef<number[]>([]);
  const toastTimer = useRef<number>();
  useEffect(() => () => { timers.current.forEach(clearTimeout); window.clearTimeout(toastTimer.current); }, []);

  const toast = (t: string) => { setMsg(t); window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setMsg(null), 2800); };
  const patch = (id: string, fn: (p: Project) => Project) => setProjects((l) => l.map((p) => (p.id === id ? fn(p) : p)));

  /** Streams the pipeline log line by line, then settles the project as deployed or failed. */
  const start = (p: Project, env: EnvVar[]) => {
    const missing = p.requires.filter((k) => !env.some((e) => e.key === k));
    const lines = pipeline(p, missing);
    const did = `d${Date.now()}`;
    const dep = { id: did, status: "building" as const, branch: "main", commit: newCommit(), at: "Baru saja", lines: [] as string[] };
    setProjects((l) => l.map((x) => (x.id === p.id ? { ...x, env, status: "building", deploys: [dep, ...x.deploys] } : x)));
    lines.forEach((_, i) => timers.current.push(window.setTimeout(() => patch(p.id, (x) => ({ ...x, deploys: x.deploys.map((d) => (d.id === did ? { ...d, lines: lines.slice(0, i + 1) } : d)) })), STEP_MS * (i + 1))));
    timers.current.push(window.setTimeout(() => {
      const failed = missing.length > 0;
      patch(p.id, (x) => ({ ...x, status: failed ? "failed" : "deployed", deploys: x.deploys.map((d) => (d.id === did ? { ...d, status: failed ? "failed" : "success" } : d)) }));
      toast(failed ? `${p.name}: deployment gagal, ${missing[0]} belum diatur` : `${p.name} berhasil di-deploy`);
    }, STEP_MS * (lines.length + 1)));
  };

  const make = (name: string, framework: string, source: Project["source"], repo?: string): Project => ({
    id: `p${Date.now()}`, name, kind: "project", source, status: "pending", framework, domain: `${name}.imuii.id`, repo,
    created: "8 Des 2026", env: [], requires: [], deploys: [],
  });

  const work: WorkOps = {
    toast,
    deploy: (id, env) => { const p = ref.current.find((x) => x.id === id); if (p && p.status !== "building") { start(p, env ?? p.env); toast(`Deployment ${p.name} dimulai`); } },
    remove: (id) => { setProjects((l) => l.filter((p) => p.id !== id)); toast("Project dihapus"); },
  };

  const create: CreateOps = {
    toast,
    addGithub: (name, url) => {
      const p = make(name, "Next.js", "github", url.replace(/^https:\/\//, ""));
      setProjects((l) => [...l, p]); start(p, p.env);
      setOpenId(p.id); setTab("work"); toast("Repository diimport. Pipeline pertama berjalan");
    },
    addPortfolio: (name, slug) => {
      const p: Project = { ...make(name, "HTML", "ai"), kind: "portfolio", status: "deployed", domain: `${slug}.imuii.id` };
      setProjects((l) => [...l, p]); setOpenId(p.id); setTab("work"); toast("Portfolio dipublikasikan");
    },
  };

  const cli: CliOps = {
    init: (name, fw) => { const p = make(name, fw, "cli"); setProjects((l) => [...l, p]); start(p, p.env); return p.id; },
    deploy: (id) => work.deploy(id),
  };

  const reset = () => { timers.current.forEach(clearTimeout); timers.current = []; setProjects(seedProjects()); setOpenId(null); setTab("work"); toast("Demo dikembalikan ke awal"); };
  const go = (t: Tab) => { setTab(t); if (t !== "work") setOpenId(null); };

  return (
    <div className="im-root">
      <header className="im-top">
        <div className="im-brand"><span>IM</span><b>IMUII</b></div>
        <nav aria-label="Menu">{NAV.map(([id, l]) => <button key={id} type="button" className={tab === id ? "on" : ""} onClick={() => go(id)}>{l}</button>)}</nav>
        <span className="im-user">dev@demo</span>
        <button type="button" className="im-reset" onClick={reset}>Atur ulang</button>
      </header>
      <main className="im-main">
        {tab === "work" && <Work projects={projects} openId={openId} setOpenId={setOpenId} ops={work} goCreate={() => go("create")} />}
        {tab === "create" && <Create ops={create} />}
        {tab === "cli" && <Terminal projects={projects} ops={cli} onOpen={(id) => { setOpenId(id); setTab("work"); }} />}
      </main>
      {msg && <div className="im-toast" role="status">{msg}</div>}
    </div>
  );
}
