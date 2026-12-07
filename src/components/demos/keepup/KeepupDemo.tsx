import { useCallback, useRef, useState } from "react";
import "../../../styles/keepup-demo.css";
import { SEED_RESULTS, TODAY, type Result, type Scores } from "./data";
import Admin from "./Admin";
import Student from "./Student";

type Role = "student" | "admin" | null;

export default function KeepupDemo() {
  const [role, setRole] = useState<Role>(null);
  const [results, setResults] = useState<Result[]>(SEED_RESULTS);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const say = useCallback((t: string) => {
    setToast(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  const addResult = (scores: Scores) => {
    const id = `r${Date.now()}`;
    setResults((p) => [...p, { id, date: TODAY, scores }]);
    return id;
  };
  const latestNew = results.length > SEED_RESULTS.length ? results[results.length - 1] : null;
  const reset = () => { setResults(SEED_RESULTS); setRole(null); };

  if (!role) {
    return (
      <div className="ku-root ku-login">
        <div className="ku-login-card">
          <span className="ku-mark">K</span>
          <h1>KeepUp</h1>
          <p>Sistem penelitian kesehatan mental mahasiswa. Pilih peran untuk mencoba demo.</p>
          <button type="button" className="ku-btn big" onClick={() => setRole("student")}>Masuk sebagai Mahasiswa</button>
          <button type="button" className="ku-btn ghost big" onClick={() => setRole("admin")}>Masuk sebagai Peneliti (Admin)</button>
          <small>Setiap peran memakai akses berbeda (RBAC), sama seperti di sistem asli. Tanpa akun, data fiktif.</small>
        </div>
      </div>
    );
  }

  return (
    <div className="ku-root">
      <header className="ku-nav">
        <div className="brand"><span className="ku-mark sm">K</span><b>KeepUp</b><em>{role === "student" ? "Mahasiswa" : "Peneliti"}</em></div>
        <div className="right">
          <button type="button" className="ku-link" onClick={() => setRole(role === "student" ? "admin" : "student")}>
            Beralih ke {role === "student" ? "Peneliti" : "Mahasiswa"}
          </button>
          <button type="button" className="ku-btn ghost sm" onClick={reset}>Keluar</button>
        </div>
      </header>
      <main className="ku-main">
        {role === "student" ? <Student results={results} addResult={addResult} toast={say} /> : <Admin latest={latestNew} toast={say} />}
      </main>
      {toast && <div className="ku-toast" role="status">{toast}</div>}
    </div>
  );
}
