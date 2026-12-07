import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ANATOMY, type AnatomyItem } from "./anatomy-data";

type Kind = "bone" | "muscle";
const MODEL_URL = "/demo/fdi/anatomy-quiz.glb";
const MAX_HINTS = 3;
const MAX_MISS = 3;
const KEYS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const THEMES: Record<Kind, Record<string, string>> = {
  bone: { "--aq-main": "#c8102e", "--aq-edge": "#5a0a16", "--aq-dark": "#3d0610", "--aq-key": "#5e0d1a", "--aq-key2": "#8f1426", "--aq-accent": "#ffd54a" },
  muscle: { "--aq-main": "#7a1426", "--aq-edge": "#1a050a", "--aq-dark": "#12040a", "--aq-key": "#3a0c16", "--aq-key2": "#5c1424", "--aq-accent": "#ff9e80" },
};
const PALETTE: Record<string, number> = {
  deltoideus: 0xb5382c, trapezius: 0x9c2a2a, pektoralis: 0xc0453a, biseps: 0xb83a32, triseps: 0xa32e2c, brakialis: 0xb04030,
  brakioradialis: 0xa8352e, latissimus: 0x8f2226, serratus: 0xc24f42, rhomboid: 0x8a2024, supraspinatus: 0xa02a2a,
  infraspinatus: 0x982828, subskapularis: 0xa63030, rektus: 0xd08a6a, gluteus: 0xa8302c, kuadriseps: 0xbf4034,
  hamstring: 0x9a2628, sartorius: 0xc85a48, gracilis: 0xb34a3c, gastroknemius: 0xa82f2c, soleus: 0x8c2024, tibialis: 0xb53a30,
  masseter: 0xb8483c, temporalis: 0xa63a34, sternokleidomastoid: 0xc0503f, frontalis: 0xd49a7c, orbikularis: 0xc86a58,
  diafragma: 0xe0b890, iliopsoas: 0x9a2a2a, piriformis: 0x922428, interkostal: 0xc86050, bukinator: 0xc05a4a, platisma: 0xdcb08c,
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");
const accepted = (it: AnatomyItem) => [norm(it.name), ...it.aliases.map(norm)];
const load = (k: string): number[] => { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

interface SceneApi { apply: (kind: Kind, mesh: string | null) => void; dispose: () => void }

async function createScene(host: HTMLElement, onReady: () => void): Promise<SceneApi> {
  const THREE = await import("three");
  const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
  const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 50);
  camera.position.set(0, 0, 2.6);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.appendChild(renderer.domElement);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 0.3;
  controls.maxDistance = 4;
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 0.9);
  key.position.set(1, 2, 3);
  scene.add(key);

  const xray = (r: number, g: number, b: number, base: number, gain: number, pw: number) =>
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
      fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = ${base.toFixed(3)} + ${gain.toFixed(3)} * pow(f, ${pw.toFixed(3)}); gl_FragColor = vec4(${r.toFixed(3)}, ${g.toFixed(3)}, ${b.toFixed(3)}, a); }`,
    });
  const phong = (c: number) => new THREE.MeshPhongMaterial({ color: c, emissive: new THREE.Color(c).multiplyScalar(0.15), specular: 0x443333, shininess: 28, side: THREE.DoubleSide });
  const ghostBone = xray(1.0, 0.86, 0.86, 0.08, 0.6, 2.0);
  const boneCream = phong(0xeadfc4);
  const muscleDefault = phong(0xa82c2c);
  const hiBone = new THREE.MeshPhongMaterial({ color: 0xf2c200, emissive: 0x2e2200, shininess: 60 });
  const hiMuscle = new THREE.MeshPhongMaterial({ color: 0xffd54a, emissive: 0x7a5a00, shininess: 40, side: THREE.DoubleSide, depthTest: false, transparent: true });
  const muscleMats: Record<string, THREE.Material> = {};
  ANATOMY.filter((a) => a.kind === "muscle").forEach((a) => { muscleMats[a.mesh] = phong(PALETTE[norm(a.name)] ?? 0xa82c2c); });

  const meshes: THREE.Mesh[] = [];
  const byKey: Record<string, THREE.Mesh[]> = {};
  const boxes: Record<string, THREE.Box3> = {};
  const focus = new THREE.Vector3();
  let zoomFrames = 0;
  let zoomDist = 2.6;
  let ready = false;
  let lit: THREE.Mesh[] = [];
  let want: { kind: Kind; mesh: string | null } = { kind: "bone", mesh: null };
  let raf = 0;

  const base = (m: THREE.Mesh, kind: Kind) => (m.userData.kind === "muscle" ? muscleMats[m.userData.key] || muscleDefault : kind === "bone" ? ghostBone : boneCream);
  const apply = (kind: Kind, mesh: string | null) => {
    want = { kind, mesh };
    if (!ready) return;
    meshes.forEach((m) => { if (m.userData.kind === "muscle") m.visible = kind === "muscle"; m.material = base(m, kind); m.renderOrder = 0; });
    lit = [];
    if (!mesh || !byKey[mesh]) return;
    lit = byKey[mesh];
    lit.forEach((m) => { m.material = m.userData.kind === "muscle" ? hiMuscle : hiBone; m.visible = true; m.renderOrder = 10; });
    const b = boxes[mesh];
    focus.copy(b.getCenter(new THREE.Vector3()));
    zoomDist = Math.min(3.0, Math.max(0.45, b.getSize(new THREE.Vector3()).length() * 2.6));
    zoomFrames = 90;
  };

  const resize = () => {
    const w = host.clientWidth || 300;
    const h = host.clientHeight || 300;
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const tick = () => {
    raf = requestAnimationFrame(tick);
    controls.target.lerp(focus, 0.08);
    if (zoomFrames > 0) {
      zoomFrames -= 1;
      const dir = camera.position.clone().sub(controls.target).normalize();
      const d = camera.position.distanceTo(controls.target);
      camera.position.copy(controls.target).addScaledVector(dir, d + (zoomDist - d) * 0.08);
    }
    controls.update();
    renderer.render(scene, camera);
  };
  tick();

  new GLTFLoader().load(MODEL_URL, (gltf) => {
    const model = gltf.scene;
    scene.add(model);
    let box = new THREE.Box3().setFromObject(model);
    model.scale.setScalar(1.8 / (box.max.y - box.min.y));
    model.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(model);
    model.position.sub(box.getCenter(new THREE.Vector3()));
    model.updateMatrixWorld(true);
    model.traverse((o) => {
      if (typeof o.userData?.group !== "string") return;
      const k = o.userData.group as string;
      o.traverse((m) => {
        if (!(m as THREE.Mesh).isMesh) return;
        m.userData.key = k;
        m.userData.kind = o.userData.kind;
        meshes.push(m as THREE.Mesh);
        (byKey[k] ||= []).push(m as THREE.Mesh);
      });
    });
    Object.entries(byKey).forEach(([k, list]) => { const b = new THREE.Box3(); list.forEach((m) => b.expandByObject(m)); boxes[k] = b; });
    ready = true;
    apply(want.kind, want.mesh);
    onReady();
  });

  return {
    apply,
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

function Menu({ onStart }: { onStart: (kind: Kind, count: number) => void }) {
  const [kind, setKind] = useState<Kind>("bone");
  const [count, setCount] = useState(5);
  const [, bump] = useState(0);
  const total = (k: Kind) => ANATOMY.filter((a) => a.kind === k).length;
  const mastered = (k: Kind) => load(`fd-aq-mastered-${k}`).length;
  const left = total(kind) - mastered(kind);
  const opts = [5, 10, 15, 20].filter((n) => n <= left);
  if (left > 0 && !opts.includes(left)) opts.push(left);
  const c = Math.min(count, left);
  const mat: Record<Kind, { t: string; d: string }> = {
    bone: { t: "Tulang", d: "Rangka aksial dan apendikular: tengkorak, kolumna vertebralis, hingga tulang ekstremitas." },
    muscle: { t: "Otot", d: "Otot-otot besar tubuh dengan rangka sebagai konteks. Tiap soal menyorot satu otot." },
  };
  return (
    <div className="fd-page fd-narrow">
      <div className="fd-kicker">Fitur lanjutan</div>
      <h2 className="fd-h">Kuis Anatomi 3D</h2>
      <p className="fd-sub">Tebak nama tulang dan otot pada model 3D. Pilih materi dan jumlah soal, lalu mulai.</p>
      <div className="fd-mats">
        {(["bone", "muscle"] as Kind[]).map((k) => {
          const p = Math.round((mastered(k) / total(k)) * 100);
          return (
            <button key={k} type="button" className={`fd-mat ${kind === k ? "on" : ""}`} onClick={() => setKind(k)}>
              <span className="fd-mat-top"><i>{k === "bone" ? "🦴" : "💪"}</i><b>{mat[k].t}</b>{kind === k && <em>Dipilih</em>}</span>
              <span className="fd-mat-d">{mat[k].d}</span>
              <span className="fd-mat-p"><span>{mastered(k)} dari {total(k)} dikuasai</span><span>{p}%</span></span>
              <span className="fd-track"><i style={{ width: `${p}%` }} /></span>
            </button>
          );
        })}
      </div>
      <div className="fd-card">
        <div className="fd-label">Jumlah soal</div>
        <div className="fd-chips">
          {opts.map((n) => (
            <button key={n} type="button" className={`fd-chip ${c === n ? "on" : ""}`} onClick={() => setCount(n)}>{n === left && ![5, 10, 15, 20].includes(n) ? `${n} (semua sisa)` : n}</button>
          ))}
        </div>
        {left === 0 ? (
          <p className="fd-note">Semua soal materi ini sudah dikuasai. Ulangi dari awal untuk berlatih lagi.</p>
        ) : (
          <p className="fd-note">Jawab benar untuk menandai soal sebagai dikuasai; soal itu tidak muncul lagi di ronde berikutnya. Salah 3 kali, soal diulang di ronde lain.</p>
        )}
        <div className="fd-menu-actions">
          <button type="button" className="fd-btn fd-btn-dark" disabled={left === 0} onClick={() => onStart(kind, c)}>Mulai kuis →</button>
          <button type="button" className="fd-link" onClick={() => { save(`fd-aq-mastered-${kind}`, []); save(`fd-aq-failed-${kind}`, []); bump((v) => v + 1); }}>Ulangi dari awal</button>
        </div>
      </div>
      <p className="fd-attr">Model 3D: hpfrei/body-anatomy-3d-viewer (turunan Z-Anatomy / BodyParts3D), lisensi CC BY-SA.</p>
    </div>
  );
}

function Quiz({ kind, count, onExit }: { kind: Kind; count: number; onExit: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const api = useRef<SceneApi | null>(null);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [round, setRound] = useState(0);
  const deck = useMemo(() => {
    const mastered = new Set(load(`fd-aq-mastered-${kind}`));
    const failed = new Set(load(`fd-aq-failed-${kind}`));
    const pool = ANATOMY.filter((a, i) => a.kind === kind && !mastered.has(i));
    const pri = shuffle(pool.filter((a) => failed.has(ANATOMY.indexOf(a))));
    const rest = shuffle(pool.filter((a) => !failed.has(ANATOMY.indexOf(a))));
    return [...pri, ...rest].slice(0, count);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, count, round]);

  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [locked, setLocked] = useState(0);
  const [hints, setHints] = useState(0);
  const [miss, setMiss] = useState(0);
  const [shake, setShake] = useState(false);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<null | { type: "ok" | "fail" | "loading"; title: string; name?: string; sub?: string }>(null);
  const [stats, setStats] = useState({ ok: 0, fail: 0 });
  const [done, setDone] = useState(false);
  const cur = deck[idx];
  const name = cur ? norm(cur.name) : "";

  useEffect(() => {
    let dead = false;
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl") || probe.getContext("experimental-webgl"))) { setWebgl(false); return; }
    if (host.current) {
      createScene(host.current, () => !dead && setReady(true)).then((a) => { if (dead) a.dispose(); else api.current = a; });
    }
    return () => { dead = true; api.current?.dispose(); api.current = null; };
  }, []);

  useEffect(() => { api.current?.apply(kind, done ? null : cur?.mesh ?? null); }, [kind, cur, ready, done]);
  useEffect(() => { root.current?.focus(); }, []);

  const next = useCallback(() => {
    setToast(null);
    setTyped(""); setLocked(0); setHints(0); setMiss(0); setBusy(false);
    setIdx((v) => { if (v + 1 >= deck.length) { setDone(true); return v; } return v + 1; });
  }, [deck.length]);

  const finish = (ok: boolean) => {
    if (!cur) return;
    const id = ANATOMY.indexOf(cur);
    if (ok) {
      save(`fd-aq-mastered-${kind}`, [...new Set([...load(`fd-aq-mastered-${kind}`), id])]);
      save(`fd-aq-failed-${kind}`, load(`fd-aq-failed-${kind}`).filter((x) => x !== id));
    } else {
      save(`fd-aq-failed-${kind}`, [...new Set([...load(`fd-aq-failed-${kind}`), id])]);
    }
    setStats((s) => ({ ok: s.ok + (ok ? 1 : 0), fail: s.fail + (ok ? 0 : 1) }));
    setBusy(true);
    setToast(ok ? { type: "ok", title: "Benar!", name: cur.label, sub: hints ? `Pakai ${hints} hint` : "Tanpa hint" } : { type: "fail", title: "Jawabannya", name: cur.label, sub: "Soal ini akan diulang di ronde lain." });
    setTimeout(next, ok ? 1100 : 1900);
  };

  const submit = () => {
    if (busy || !cur || typed.length === 0) return;
    if (accepted(cur).includes(typed)) { finish(true); return; }
    const m = miss + 1;
    setMiss(m);
    setShake(true);
    setTimeout(() => setShake(false), 450);
    if (m >= MAX_MISS) { finish(false); return; }
    setTimeout(() => setTyped(name.slice(0, locked)), 420);
  };
  const letter = (c: string) => { if (!busy && cur && typed.length < name.length) setTyped((t) => t + c); };
  const back = () => { if (!busy && typed.length > locked) setTyped((t) => t.slice(0, -1)); };
  const hint = () => {
    if (busy || !cur || hints >= MAX_HINTS) return;
    let i = 0;
    while (i < typed.length && typed[i] === name[i]) i++;
    if (i >= name.length - 1) return;
    setHints(hints + 1);
    setLocked(i + 1);
    setTyped(name.slice(0, i + 1));
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") { e.preventDefault(); submit(); }
    else if (e.key === "Backspace") { e.preventDefault(); back(); }
    else if (/^[a-zA-Z]$/.test(e.key) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); letter(e.key.toLowerCase()); }
  };

  const remaining = ANATOMY.filter((a, i) => a.kind === kind && !load(`fd-aq-mastered-${kind}`).includes(i)).length;
  const restart = () => {
    setRound((v) => v + 1);
    setIdx(0); setTyped(""); setLocked(0); setHints(0); setMiss(0); setBusy(false); setStats({ ok: 0, fail: 0 }); setDone(false); setToast(null);
  };

  return (
    <div className="fd-aq" ref={root} tabIndex={0} onKeyDown={onKey} style={THEMES[kind] as React.CSSProperties}>
      <header className="fd-aq-head">
        <i className="fd-aq-logo" aria-hidden="true">🩺</i>
        <div className="fd-aq-title"><small>Fitur lanjutan</small><b>Kuis Anatomi 3D</b></div>
        {!done && <span className="fd-aq-chip">{kind === "bone" ? "Tulang" : "Otot"} <b>{Math.min(idx + 1, deck.length)}/{deck.length}</b></span>}
        {!done && <button type="button" className="fd-aq-btn" disabled={busy} onClick={() => finish(false)}>Lewati</button>}
        <button type="button" className="fd-aq-btn fd-aq-btn-ink" onClick={onExit}>Menu</button>
      </header>
      <div className="fd-aq-stage" onPointerDown={() => root.current?.focus()}>
        <div className="fd-aq-canvas" ref={host} />
        {!webgl && <div className="fd-aq-fallback"><div><b>WebGL tidak tersedia</b><p>Buka halaman ini di browser terbaru yang mendukung WebGL.</p></div></div>}
        {webgl && !ready && <div className="fd-aq-toast"><div className="fd-aq-toast-card loading"><div className="fd-aq-toast-icon" /><div className="fd-aq-toast-title">Memuat model 3D…</div><div className="fd-aq-toast-sub">Sebentar ya, model (±2 MB) hanya dimuat sekali.</div></div></div>}
        {toast && <div className="fd-aq-toast"><div className={`fd-aq-toast-card ${toast.type}`}><div className="fd-aq-toast-icon">{toast.type === "ok" ? "✓" : "✕"}</div><div className="fd-aq-toast-title">{toast.title}</div>{toast.name && <div className="fd-aq-toast-name">{toast.name}</div>}{toast.sub && <div className="fd-aq-toast-sub">{toast.sub}</div>}</div></div>}
        {done && (
          <div className="fd-aq-overlay">
            <div className="fd-aq-sum">
              <div className="fd-aq-sum-icon">🏁</div>
              <h3>{remaining === 0 ? "Semua soal dikuasai!" : "Ronde selesai"}</h3>
              <p>{remaining === 0 ? "Kamu sudah menguasai semua soal materi ini." : "Soal yang sudah benar tidak muncul lagi. Lanjut ke ronde berikutnya."}</p>
              <div className="fd-aq-sum-stats">
                <div><b>{stats.ok}/{deck.length}</b><span>Benar</span></div>
                <div><b>{stats.fail}</b><span>Gagal 3×</span></div>
                <div><b>{remaining}</b><span>Belum dikuasai</span></div>
              </div>
              {remaining > 0 && <button type="button" className="fd-aq-sum-primary" onClick={restart}>Lanjut ronde berikutnya →</button>}
              <button type="button" className="fd-aq-sum-secondary" onClick={onExit}>Ubah materi / jumlah soal</button>
              <p className="fd-aq-sum-attr">Model 3D: hpfrei/body-anatomy-3d-viewer (turunan Z-Anatomy / BodyParts3D), CC BY-SA.</p>
            </div>
          </div>
        )}
      </div>
      <div className="fd-aq-panel">
        <div className="fd-aq-status">{cur ? "Ketik nama struktur yang ditandai warna kuning. Putar dan zoom model dengan mouse." : ""}</div>
        <div className="fd-aq-miss">{Array.from({ length: MAX_MISS }).map((_, k) => <i key={k} className={k < miss ? "on" : ""} />)}</div>
        <div className={`fd-aq-slots ${shake ? "shake" : ""}`}>
          {name.split("").map((c, k) => (
            <span key={k} className={`fd-aq-slot ${k < locked ? "hint" : ""} ${shake && typed[k] ? "wrong" : ""}`}>{typed[k] ?? ""}</span>
          ))}
        </div>
        <div className="fd-aq-kb">
          {KEYS.map((row) => (
            <div key={row} className="fd-aq-row">{row.split("").map((c) => <button key={c} type="button" className="fd-aq-key" onClick={() => letter(c.toLowerCase())}>{c}</button>)}</div>
          ))}
        </div>
        <div className="fd-aq-actions">
          <button type="button" className="fd-aq-action" onClick={back}>⌫</button>
          <button type="button" className="fd-aq-action fd-aq-enter" onClick={submit}>Enter</button>
          <button type="button" className="fd-aq-action fd-aq-hint" onClick={hint} disabled={hints >= MAX_HINTS}>Hint ({MAX_HINTS - hints})</button>
        </div>
      </div>
    </div>
  );
}

export default function Anatomy() {
  const [play, setPlay] = useState<null | { kind: Kind; count: number }>(null);
  return play ? <Quiz kind={play.kind} count={play.count} onExit={() => setPlay(null)} /> : <Menu onStart={(kind, count) => setPlay({ kind, count })} />;
}
