import type { ReactNode } from "react";
import type { Invoice, InvStatus, Journal } from "./data";

export type Route =
  | { name: "dashboard" | "journals" | "reports" | "invoices" | "projects" | "accounts" }
  | { name: "invoice"; id: number };

export interface Store {
  journals: Journal[];
  invoices: Invoice[];
  addJournal: (j: Omit<Journal, "id" | "ref" | "created">) => Journal;
  removeJournal: (id: number) => void;
  setInvoices: (fn: (prev: Invoice[]) => Invoice[]) => void;
  toast: (t: string) => void;
  go: (r: Route) => void;
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="itc-modal" onClick={onClose}>
      <div className={`itc-dialog${wide ? " wide" : ""}`} role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="itc-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

const STATUS: Record<InvStatus, { label: string; cls: string }> = {
  DRAFT: { label: "Draft", cls: "gray" },
  SENT: { label: "Terkirim", cls: "blue" },
  PAID: { label: "Lunas", cls: "green" },
  CANCELLED: { label: "Dibatalkan", cls: "red" },
};
export const statusLabel = (s: InvStatus) => STATUS[s].label;
export function Badge({ s }: { s: InvStatus }) {
  return <span className={`itc-badge ${STATUS[s].cls}`}>{STATUS[s].label}</span>;
}

export function Icon({ n }: { n: "grid" | "wallet" | "users" | "menu" | "bell" | "help" | "search" | "x" }) {
  const d: Record<string, string> = {
    grid: "M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z",
    wallet: "M3 7h18v12H3V7zm0 0l2-3h14l2 3M16 13h2",
    users: "M17 20h5v-2a3 3 0 00-5.4-1.8M17 20H7m10 0v-2c0-.7-.1-1.4-.4-1.8M7 20H2v-2a3 3 0 015.4-1.8M7 20v-2c0-.7.1-1.4.4-1.8m0 0a5 5 0 019.2 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
    menu: "M4 6h16M4 12h16M4 18h16",
    bell: "M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 00-4-5.7V5a2 2 0 10-4 0v.3C7.7 6.2 6 8.4 6 11v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
    help: "M8.2 9c.5-1.2 2-2 3.8-2 2.2 0 4 1.3 4 3 0 1.4-1.3 2.6-3 2.9-.5.1-1 .5-1 1.1m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    x: "M6 18L18 6M6 6l12 12",
  };
  return (
    <svg className="itc-ico" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d[n]} />
    </svg>
  );
}
