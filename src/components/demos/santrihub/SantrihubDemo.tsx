import { useEffect, useMemo, useRef, useState } from "react";
import "../../../styles/santrihub-demo.css";
import { CHILD, PESANTREN, TODAY, seedBills, seedLeaves, seedSessions, stu, STUDENTS, type Bill, type Leave, type Rec, type Sess, type Status } from "./data";
import Ustadz, { type Ops } from "./Ustadz";
import Wali, { type WaliOps } from "./Wali";
import Admin, { type AdminOps } from "./Admin";

type Role = "ustadz" | "wali" | "admin";
const ROLES: { id: Role; label: string; hint: string }[] = [
  { id: "ustadz", label: "Ustadz", hint: "Presensi" },
  { id: "wali", label: "Wali santri", hint: "Pantau anak" },
  { id: "admin", label: "Admin", hint: "Dashboard" },
];
const NAV: Record<Role, [string, string][]> = {
  ustadz: [["home", "Beranda"], ["presensi", "Presensi"]],
  wali: [["home", "Beranda"], ["presensi", "Presensi"], ["tagihan", "Tagihan"], ["izin", "Izin"]],
  admin: [["dashboard", "Ringkasan"], ["presensi", "Presensi"], ["izin", "Izin"], ["tagihan", "Tagihan"]],
};
const START: Record<Role, string> = { ustadz: "home", wali: "home", admin: "dashboard" };

export default function SantrihubDemo() {
  const [role, setRole] = useState<Role>("ustadz");
  const [pages, setPages] = useState<Record<Role, string>>(START);
  const [sessions, setSessions] = useState<Sess[]>(() => seedSessions());
  const [leaves, setLeaves] = useState<Leave[]>(() => seedLeaves());
  const [bills, setBills] = useState<Bill[]>(() => seedBills());
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number>();
  const toast = (t: string) => { setMsg(t); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setMsg(null), 2600); };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const setPage = (p: string) => setPages((x) => ({ ...x, [role]: p }));
  const reset = () => { setSessions(seedSessions()); setLeaves(seedLeaves()); setBills(seedBills()); setPages(START); setRole("ustadz"); toast("Demo dikembalikan ke awal"); };

  const ustadzOps: Ops = useMemo(() => ({
    toast,
    open: (hid, cat) => {
      const approved = leaves.filter((l) => l.status === "disetujui" && l.date === TODAY && (!l.cat || l.cat === cat));
      const recs: Rec[] = STUDENTS.filter((s) => s.hid === hid).map((s) => {
        const lv = approved.find((l) => l.sid === s.id);
        return lv ? { sid: s.id, status: "izin" as Status, note: `Izin disetujui: ${lv.reason}` } : { sid: s.id, status: null };
      });
      setSessions((list) => [...list, { id: `open-${Date.now()}`, hid, date: TODAY, cat, open: true, recs }]);
      toast(approved.some((l) => stu(l.sid).hid === hid) ? "Presensi dibuka. Santri yang izin sudah ditandai otomatis" : "Presensi dibuka");
    },
    patch: (id, sid, fn) => setSessions((list) => list.map((s) => (s.id !== id ? s : { ...s, recs: s.recs.map((r) => (r.sid === sid ? { ...fn(r), corrected: s.open ? r.corrected : true } : r)) }))),
    close: (id) => { setSessions((list) => list.map((s) => (s.id !== id ? s : { ...s, open: false, recs: s.recs.map((r) => (r.status ? r : { ...r, status: "alpha" as Status })) }))); toast("Presensi ditutup dan masuk ke dashboard admin"); },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [leaves]);

  const waliOps: WaliOps = {
    toast,
    addLeave: (date, cat, reason) => { setLeaves((l) => [{ id: `l${Date.now()}`, sid: CHILD, date, cat, reason, status: "menunggu" }, ...l]); toast("Pengajuan izin terkirim, menunggu persetujuan admin"); },
    cancelLeave: (id) => { setLeaves((l) => l.filter((x) => x.id !== id)); toast("Pengajuan dibatalkan"); },
    pay: (id, via) => { setBills((b) => b.map((x) => (x.id === id ? { ...x, paidAt: TODAY, via } : x))); toast(`Pembayaran via ${via} diterima, tagihan lunas`); },
  };

  const adminOps: AdminOps = {
    toast,
    decide: (id, status) => {
      const lv = leaves.find((l) => l.id === id);
      setLeaves((l) => l.map((x) => (x.id === id ? { ...x, status, note: status === "ditolak" ? "Mohon hubungi pengurus" : undefined } : x)));
      if (status === "disetujui" && lv) {
        setSessions((list) => list.map((s) => (s.open && s.date === lv.date && (!lv.cat || lv.cat === s.cat) ? { ...s, recs: s.recs.map((r) => (r.sid === lv.sid && !r.status ? { ...r, status: "izin" as Status, note: `Izin disetujui: ${lv.reason}` } : r)) } : s)));
      }
      toast(status === "disetujui" ? "Izin disetujui. Presensi hari itu menandai santri izin" : "Izin ditolak");
    },
    markPaid: (id) => { setBills((b) => b.map((x) => (x.id === id ? { ...x, paidAt: TODAY, via: "Tunai" } : x))); toast("Pembayaran dicatat lunas"); },
    correct: (id, sid, status) => { setSessions((list) => list.map((s) => (s.id !== id ? s : { ...s, recs: s.recs.map((r) => (r.sid === sid ? { ...r, status, set: status === "hadir" ? r.set : undefined, mur: status === "hadir" ? r.mur : undefined, corrected: true } : r)) }))); toast("Koreksi disimpan"); },
  };

  const pendingLeaves = leaves.filter((l) => l.status === "menunggu").length;
  const page = pages[role];

  return (
    <div className={`sh-root r-${role}`}>
      <header className="sh-top">
        <div className="sh-brand"><span>S</span><b>SantriHub</b><small>{PESANTREN}</small></div>
        <div className="sh-roles" role="tablist" aria-label="Peran">
          {ROLES.map((r) => <button key={r.id} type="button" role="tab" aria-selected={role === r.id} className={role === r.id ? "on" : ""} onClick={() => setRole(r.id)}><b>{r.label}</b><small>{r.hint}</small></button>)}
        </div>
        <button type="button" className="sh-reset" onClick={reset}>Atur ulang</button>
      </header>
      <div className="sh-shell">
        <nav className="sh-nav" aria-label="Menu">
          {NAV[role].map(([id, label]) => (
            <button key={id} type="button" className={page === id ? "on" : ""} onClick={() => setPage(id)}>{label}{role === "admin" && id === "izin" && pendingLeaves > 0 && <i>{pendingLeaves}</i>}</button>
          ))}
        </nav>
        <main className="sh-main" key={role}>
          {role === "ustadz" && <Ustadz page={page} setPage={setPage} sessions={sessions} leaves={leaves} ops={ustadzOps} goAdmin={() => { setRole("admin"); setPages((x) => ({ ...x, admin: "izin" })); }} />}
          {role === "wali" && <Wali page={page} setPage={setPage} sessions={sessions} leaves={leaves} bills={bills} ops={waliOps} />}
          {role === "admin" && <Admin page={page} setPage={setPage} sessions={sessions} leaves={leaves} bills={bills} ops={adminOps} />}
        </main>
      </div>
      {msg && <div className="sh-toast" role="status">{msg}</div>}
    </div>
  );
}
