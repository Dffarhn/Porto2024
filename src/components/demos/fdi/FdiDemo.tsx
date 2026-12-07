import { Suspense, lazy, useEffect, useState } from "react";
import "../../../styles/fdi-demo.css";
import LiveClass from "./LiveClass";
import Tryout from "./Tryout";
import Flashcard from "./Flashcard";

const Anatomy = lazy(() => import("./Anatomy"));

type Tab = "live" | "tryout" | "anatomy" | "flashcard";
const TABS: { id: Tab; label: string; group: string; icon: string }[] = [
  { id: "live", label: "Kelas Live", group: "Belajar", icon: "📡" },
  { id: "tryout", label: "Try Out", group: "Belajar", icon: "📝" },
  { id: "anatomy", label: "Kuis Anatomi 3D", group: "Latihan", icon: "🦴" },
  { id: "flashcard", label: "Flashcard", group: "Latihan", icon: "🗂️" },
];

export default function FdiDemo() {
  const [tab, setTab] = useState<Tab>("live");

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as Tab;
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const go = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
  };

  return (
    <div className="fd-root" role="application" aria-label="Demo aplikasi Future Doctor Indonesia">
      <aside className="fd-side">
        <div className="fd-brand"><i aria-hidden="true">🩺</i><span><b>Platform Belajar</b><small>PPDS Preparation</small></span></div>
        <div className="fd-ctx"><small>Dashboard aktif</small><b>PPDS · Batch Demo</b></div>
        <nav>
          {["Belajar", "Latihan"].map((g) => (
            <div key={g} className="fd-navgroup">
              <div className="fd-navtitle">{g}</div>
              {TABS.filter((t) => t.group === g).map((t) => (
                <button key={t.id} type="button" className={`fd-navitem ${tab === t.id ? "on" : ""}`} onClick={() => go(t.id)}>
                  <span aria-hidden="true">{t.icon}</span>{t.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="fd-demo-note">Demo dengan data contoh. Tidak ada akun, backend, atau data peserta asli.</div>
      </aside>
      <main className="fd-main" key={tab}>
        {tab === "live" && <LiveClass />}
        {tab === "tryout" && <Tryout />}
        {tab === "anatomy" && (
          <Suspense fallback={<div className="fd-page"><p className="fd-sub">Memuat kuis anatomi…</p></div>}>
            <Anatomy />
          </Suspense>
        )}
        {tab === "flashcard" && <Flashcard />}
      </main>
    </div>
  );
}
