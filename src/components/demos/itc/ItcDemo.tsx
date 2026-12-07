import { useCallback, useRef, useState } from "react";
import "../../../styles/itc-demo.css";
import { nextRef, seedInvoices, seedJournals, TODAY, type Invoice, type Journal } from "./data";
import Dashboard from "./Dashboard";
import Journals from "./Journals";
import Reports from "./Reports";
import { InvoiceDetail, InvoiceList } from "./Invoices";
import { Accounts, ClientProjects } from "./Master";
import { Icon, type Route, type Store } from "./ui";

const FINANCE: { name: Exclude<Route["name"], "dashboard" | "invoice">; label: string }[] = [
  { name: "accounts", label: "Akun Keuangan" },
  { name: "journals", label: "Jurnal / Transaksi" },
  { name: "reports", label: "Laporan" },
  { name: "invoices", label: "Client Invoice" },
  { name: "projects", label: "Client Projects" },
];

export default function ItcDemo() {
  const [route, setRoute] = useState<Route>({ name: "dashboard" });
  const [journals, setJournals] = useState<Journal[]>(seedJournals);
  const [invoices, setInvoices] = useState<Invoice[]>(seedInvoices);
  const [open, setOpen] = useState(false);
  const [fin, setFin] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const nextId = useRef(Math.max(...seedJournals().map((j) => j.id)) + 1);
  const mainRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const say = useCallback((t: string) => {
    setToast(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  const go = useCallback((r: Route) => { setRoute(r); setOpen(false); mainRef.current?.scrollTo({ top: 0 }); }, []);

  const store: Store = {
    journals,
    invoices,
    setInvoices,
    toast: say,
    go,
    addJournal: (j) => {
      const id = nextId.current++;
      const full: Journal = { ...j, id, ref: nextRef(id), created: TODAY };
      setJournals((p) => [...p, full]);
      return full;
    },
    removeJournal: (id) => setJournals((p) => p.filter((j) => j.id !== id)),
  };
  const reset = () => { setJournals(seedJournals()); setInvoices(seedInvoices()); nextId.current = Math.max(...seedJournals().map((j) => j.id)) + 1; go({ name: "dashboard" }); say("Demo di-reset ke data awal"); };
  const active = route.name === "invoice" ? "invoices" : route.name;

  let body;
  switch (route.name) {
    case "dashboard": body = <Dashboard s={store} />; break;
    case "journals": body = <Journals s={store} />; break;
    case "reports": body = <Reports js={journals} />; break;
    case "invoices": body = <InvoiceList s={store} />; break;
    case "invoice": body = <InvoiceDetail s={store} id={route.id} />; break;
    case "projects": body = <ClientProjects js={journals} />; break;
    default: body = <Accounts />;
  }

  return (
    <div className="itc-root">
      {open && <div className="itc-scrim" onClick={() => setOpen(false)} />}
      <aside className={`itc-side${open ? " open" : ""}`}>
        <div className="itc-brand">
          <span className="mark">F</span>
          <span className="txt">Finance<small>Akuntansi · Demo</small></span>
        </div>
        <nav>
          <button type="button" className={`itc-nav${active === "dashboard" ? " on" : ""}`} onClick={() => go({ name: "dashboard" })}>Dashboard</button>
          <button type="button" className={`itc-nav group${FINANCE.some((f) => f.name === active) ? " act" : ""}`} onClick={() => setFin(!fin)} aria-expanded={fin}>
            <span>Finance</span><i className={fin ? "up" : ""}>⌄</i>
          </button>
          {fin && (
            <ul className="itc-sub-nav">
              {FINANCE.map((f) => (
                <li key={f.name}><button type="button" className={`itc-nav${active === f.name ? " on" : ""}`} onClick={() => go({ name: f.name })}>{f.label}</button></li>
              ))}
            </ul>
          )}
        </nav>
        <div className="itc-user">
          <div className="who"><span className="av">A</span><div><b>Admin Demo</b><small>admin@demo.example</small></div></div>
          <button type="button" className="itc-btn block" onClick={reset}>Reset demo</button>
        </div>
      </aside>

      <div className="itc-col">
        <header className="itc-top">
          <button type="button" className="itc-burger" onClick={() => setOpen(true)} aria-label="Buka menu"><Icon n="menu" /></button>
          <div className="itc-search"><Icon n="search" /><input type="search" placeholder="Cari..." aria-label="Cari" /></div>
          <div className="itc-row tight">
            <button type="button" className="itc-iconbtn" aria-label="Notifikasi" onClick={() => say("Demo: tidak ada notifikasi")}><Icon n="bell" /></button>
            <button type="button" className="itc-iconbtn" aria-label="Bantuan" onClick={() => say("Data pada demo ini fiktif dan tersimpan hanya di browser")}><Icon n="help" /></button>
          </div>
        </header>
        <main className="itc-main" ref={mainRef}>{body}</main>
      </div>
      {toast && <div className="itc-toast" role="status">{toast}</div>}
    </div>
  );
}
