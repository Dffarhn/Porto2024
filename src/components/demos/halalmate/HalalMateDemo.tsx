import { useCallback, useState } from "react";
import "../../../styles/halalmate-demo.css";
import { HISTORY_SEED, type SnackResult } from "./data";
import { I } from "./ui";
import Chat from "./Chat";
import { Detail, Search } from "./Places";
import { History, IngredientDetail, Result, Scanner, type HistoryItem } from "./Snack";

type Tab = "home" | "chat" | "snack" | "profile";
type Page =
  | { t: "search" }
  | { t: "detail"; id: number }
  | { t: "result"; data: SnackResult }
  | { t: "ingr"; data: SnackResult }
  | { t: "history" };

const NAV: { id: Tab; icon: string; label: string }[] = [
  { id: "home", icon: "home", label: "Home" },
  { id: "chat", icon: "chat_bubble_outline", label: "Chat" },
  { id: "snack", icon: "document_scanner", label: "Snack" },
  { id: "profile", icon: "person_outline", label: "Profile" },
];

export default function HalalMateDemo() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState<Tab>("home");
  const [stack, setStack] = useState<Page[]>([]);
  const [saved, setSaved] = useState<number[]>([1]);
  const [history, setHistory] = useState<HistoryItem[]>(HISTORY_SEED);
  const [seed, setSeed] = useState<{ text: string; n: number } | null>(null);
  const [ask, setAsk] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const say = useCallback((t: string) => { setToast(t); setTimeout(() => setToast(null), 2200); }, []);
  const push = (p: Page) => setStack((s) => [...s, p]);
  const pop = () => setStack((s) => s.slice(0, -1));
  const toggle = (id: number) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const reset = () => { setStarted(false); setTab("home"); setStack([]); setSaved([1]); setHistory(HISTORY_SEED); setSeed(null); setAsk(""); };
  const sendAsk = () => { if (!ask.trim()) return; setSeed({ text: ask.trim(), n: Date.now() }); setAsk(""); setTab("chat"); };
  const gotResult = (data: SnackResult) => {
    setHistory((h) => [{ name: data.productName, status: data.status, when: "Baru saja" }, ...h]);
    push({ t: "result", data });
  };

  if (!started) {
    return (
      <div className="hm-root hm-welcome">
        <div className="hm-w-top"><span className="hm-w-mark"><I n="restaurant" s={40} /></span></div>
        <p className="hm-w-s">Selamat Datang di</p>
        <h1>HalalMate</h1>
        <p className="hm-w-d">Temukan makanan halal dengan mudah<br />menggunakan teknologi AI terdepan</p>
        <div className="hm-w-card">
          <b>Fitur Unggulan</b>
          <div>
            {[["qr_code_scanner", "Scanner"], ["psychology", "HocaAI"], ["restaurant", "Restoran"]].map(([i, l]) => (
              <span key={l}><i><I n={i} s={26} /></i>{l}</span>
            ))}
          </div>
        </div>
        <button type="button" className="hm-w-btn" onClick={() => setStarted(true)}>Mari Mulai</button>
        <small>Demo dengan data contoh. Bukan aplikasi asli.</small>
      </div>
    );
  }

  const top = stack[stack.length - 1];
  let body;
  if (top) {
    body =
      top.t === "search" ? <Search saved={saved} toggle={toggle} onOpen={(id) => push({ t: "detail", id })} onBack={pop} />
      : top.t === "detail" ? <Detail id={top.id} saved={saved.includes(top.id)} toggle={() => toggle(top.id)} onBack={pop} toast={say} />
      : top.t === "result" ? <Result data={top.data} onBack={pop} onDetail={() => push({ t: "ingr", data: top.data })} onRescan={() => setStack([])} />
      : top.t === "ingr" ? <IngredientDetail data={top.data} onBack={pop} />
      : <History items={history} onBack={pop} />;
  } else if (tab === "home") {
    body = (
      <div className="hm-home">
        <div className="hm-home-top"><button type="button" className="hm-glass" onClick={() => setTab("profile")} aria-label="Profil"><I n="person" s={20} /></button></div>
        <div className="hm-home-mid">
          <button type="button" className="hm-scan-btn" onClick={() => setTab("snack")}>
            <I n="qr_code_scanner" s={60} c="b" /><b>SCAN</b><span>Makanan Halal</span>
          </button>
          <button type="button" className="hm-glass-btn" onClick={() => push({ t: "search" })}><I n="search" s={18} />Search</button>
          <form className="hm-ai" onSubmit={(e) => { e.preventDefault(); sendAsk(); }}>
            <I n="psychology" s={24} c="b" />
            <input value={ask} onChange={(e) => setAsk(e.target.value)} placeholder="💬 Ask HocaAI anything about halal food, restaurants, or ingredients..." />
            <button type="submit" aria-label="Kirim"><I n="send" s={20} /></button>
          </form>
        </div>
        <div className="hm-hint"><I n="swipe_up" s={16} />Geser untuk melihat lebih banyak</div>
      </div>
    );
  } else if (tab === "chat") {
    body = <Chat seed={seed} onOpenPlace={(id) => push({ t: "detail", id })} />;
  } else if (tab === "snack") {
    body = <Scanner onResult={gotResult} onHistory={() => push({ t: "history" })} onBack={() => setTab("home")} />;
  } else {
    body = (
      <div className="hm-prof">
        <div className="hm-prof-top"><button type="button" className="hm-glass" onClick={() => setTab("home")} aria-label="Kembali"><I n="arrow_back" s={20} /></button><h2>Profile</h2><button type="button" className="hm-glass" onClick={() => say("Demo: pengaturan tidak aktif")} aria-label="Pengaturan"><I n="settings" s={20} /></button></div>
        <div className="hm-prof-card">
          <span className="hm-avatar"><I n="person" s={44} /></span>
          <b>Pengguna Demo</b>
          <small><I n="email" s={15} />demo@example.com</small>
          <small><I n="phone" s={15} />0812-3456-7890</small>
          <button type="button" className="hm-edit" onClick={() => say("Demo: edit profil tidak aktif")} aria-label="Edit profil"><I n="edit" s={18} /></button>
        </div>
        <div className="hm-opts">
          {[["person_outline", "Edit Profile", "Update your profile information"], ["lock", "Change Password", "Update your password"], ["headset_mic", "Call Center", "Get help and support"]].map(([i, t, d]) => (
            <button key={t} type="button" onClick={() => say("Demo: fitur ini tidak aktif")}><span><I n={i} s={22} /></span><div><b>{t}</b><small>{d}</small></div><I n="arrow_forward_ios" s={14} /></button>
          ))}
          <button type="button" className="out" onClick={reset}><span><I n="logout" s={22} /></span><div><b>Logout</b><small>Sign out of your account</small></div><I n="arrow_forward_ios" s={14} /></button>
        </div>
      </div>
    );
  }

  return (
    <div className="hm-root">
      <div className="hm-view">{body}</div>
      {!top && (
        <nav className="hm-nav">
          {NAV.map((n) => (
            <button key={n.id} type="button" className={tab === n.id ? "on" : ""} onClick={() => setTab(n.id)}><I n={n.icon} s={24} /><span>{n.label}</span></button>
          ))}
        </nav>
      )}
      {toast && <div className="hm-toast">{toast}</div>}
    </div>
  );
}
