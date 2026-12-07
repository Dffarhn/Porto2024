import type { CSSProperties, ReactNode } from "react";

export const I = ({ n, s, c }: { n: string; s?: number; c?: string }) => (
  <span className={`material-icons hm-i ${c ?? ""}`} style={s ? ({ fontSize: s } as CSSProperties) : undefined} aria-hidden="true">{n}</span>
);

export const verdictMeta = {
  halal: { label: "HALAL", color: "#10b981", bg: "#ecfdf5", icon: "check_circle" },
  haram: { label: "HARAM", color: "#ef4444", bg: "#fef2f2", icon: "cancel" },
  unknown: { label: "PERLU DICEK", color: "#f97316", bg: "#fff7ed", icon: "help" },
} as const;

export const Card = ({ title, icon, children }: { title?: string; icon?: string; children: ReactNode }) => (
  <section className="hm-card">
    {title && <h3 className="hm-card-t">{icon && <I n={icon} s={18} />}{title}</h3>}
    {children}
  </section>
);

export const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;
