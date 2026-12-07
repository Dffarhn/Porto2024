import type { ReactNode } from "react";
import { dshort, rupiah, MONTHS } from "./data";
import type { Totals } from "./stats";

export function Badge({ tone, children }: { tone: string; children?: ReactNode }) {
  return <span className={`sh-badge t-${tone}`}>{children ?? tone}</span>;
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div className="sh-card sh-stat">
      <small>{label}</small>
      <b>{value}</b>
      {hint && <em>{hint}</em>}
    </div>
  );
}

export const Empty = ({ children }: { children: ReactNode }) => <p className="sh-empty">{children}</p>;

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

export function Mix({ t }: { t: Pick<Totals, "hadir" | "izin" | "alpha"> }) {
  const total = t.hadir + t.izin + t.alpha;
  const parts: [string, number, string][] = [["Hadir", t.hadir, "g"], ["Izin", t.izin, "y"], ["Alpha", t.alpha, "r"]];
  return (
    <section className="sh-card">
      <h2>Komposisi kehadiran</h2>
      <p className="sh-muted">{total} catatan dalam 30 hari</p>
      {total ? (
        <>
          <div className="sh-mix" aria-hidden="true">{parts.map(([l, v, c]) => v > 0 && <span key={l} className={`c-${c}`} style={{ flexGrow: v }} />)}</div>
          <dl className="sh-mixl">
            {parts.map(([l, v, c]) => <div key={l}><dt><i className={`c-${c}`} />{l}</dt><dd>{pct(v, total)}%</dd><small>{v} catatan</small></div>)}
          </dl>
        </>
      ) : <Empty>Belum ada presensi.</Empty>}
    </section>
  );
}

export function WeeklyChart({ weekly }: { weekly: { start: string; percent: number | null; total: number }[] }) {
  const W = 620, H = 200, L = 38, B = 26, T = 20;
  const slot = (W - L - 8) / weekly.length;
  const y = (p: number) => H - B - (p / 100) * (H - T - B);
  return (
    <svg className="sh-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Grafik kehadiran mingguan">
      {[0, 25, 50, 75, 100].map((t) => <g key={t}><line x1={L} x2={W - 8} y1={y(t)} y2={y(t)} className="grid" /><text x={L - 6} y={y(t) + 4} textAnchor="end">{t}%</text></g>)}
      {weekly.map((w, i) => {
        const cx = L + slot * i + slot / 2;
        const h = w.percent === null ? 0 : H - B - y(w.percent);
        return (
          <g key={w.start}>
            {h > 0 && <rect x={cx - 22} y={y(w.percent!)} width={44} height={h} rx={4} className="bar" />}
            <text x={cx} y={(w.percent === null ? H - B : y(w.percent)) - 6} textAnchor="middle" className="val">{w.percent === null ? "—" : w.percent}</text>
            <text x={cx} y={H - 8} textAnchor="middle">{`${Number(w.start.slice(8))} ${MONTHS[Number(w.start.slice(5, 7)) - 1]}`}</text>
            <title>{`Minggu mulai ${dshort(w.start)}: ${w.percent === null ? "tidak ada presensi" : `${w.percent}% hadir dari ${w.total} catatan`}`}</title>
          </g>
        );
      })}
    </svg>
  );
}

export function BillingChart({ months }: { months: { period: string; paid: number; unpaid: number }[] }) {
  const W = 620, H = 210, L = 56, B = 26, T = 12;
  const peak = Math.max(...months.map((m) => m.paid + m.unpaid), 1);
  const step = [1e6, 2e6, 5e6, 10e6].find((s) => peak / s <= 5) ?? 10e6;
  const max = Math.ceil(peak / step) * step;
  const hh = (v: number) => (v / max) * (H - T - B);
  const slot = (W - L - 8) / months.length;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) ticks.push(v);
  return (
    <>
      <div className="sh-legend"><span><i className="c-g" />Lunas</span><span><i className="c-gold" />Belum dibayar</span></div>
      <svg className="sh-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Grafik tagihan per bulan">
        {ticks.map((t) => <g key={t}><line x1={L} x2={W - 8} y1={H - B - hh(t)} y2={H - B - hh(t)} className="grid" /><text x={L - 6} y={H - B - hh(t) + 4} textAnchor="end">{t ? `${t / 1e6} jt` : "0"}</text></g>)}
        {months.map((m, i) => {
          const cx = L + slot * i + slot / 2;
          const p = hh(m.paid), u = hh(m.unpaid);
          return (
            <g key={m.period}>
              <rect x={cx - 24} y={H - B - p} width={48} height={p} className="bar" />
              <rect x={cx - 24} y={H - B - p - u - (p && u ? 2 : 0)} width={48} height={u} className="gold" />
              <text x={cx} y={H - 8} textAnchor="middle">{MONTHS[Number(m.period.slice(5)) - 1]}</text>
              <title>{`${m.period}: lunas ${rupiah(m.paid)}, belum dibayar ${rupiah(m.unpaid)}`}</title>
            </g>
          );
        })}
      </svg>
    </>
  );
}
