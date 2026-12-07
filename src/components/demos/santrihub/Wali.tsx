import { useEffect, useState } from "react";
import { CATEGORIES, CHILD, TODAY, addDays, dshort, hName, recText, rupiah, stu, type Bill, type Leave, type Sess } from "./data";
import { Badge, Empty, Mix, Stat } from "./ui";
import { totals } from "./stats";

export interface WaliOps {
  addLeave: (date: string, cat: string | null, reason: string) => void;
  cancelLeave: (id: string) => void;
  pay: (billId: string, via: string) => void;
  toast: (t: string) => void;
}

const periodName = (p: string) => `${["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"][Number(p.slice(5)) - 1]} ${p.slice(0, 4)}`;
const status = (b: Bill): [string, string] => (b.paidAt ? ["hadir", "Lunas"] : b.due < TODAY ? ["alpha", "Menunggak"] : ["belum", "Belum dibayar"]);

function Qr() {
  let s = 4242;
  const cells: boolean[] = Array.from({ length: 441 }, () => { s = (s * 1103515245 + 12345) % 2147483648; return s % 3 === 0; });
  const finder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7);
  return (
    <svg viewBox="0 0 21 21" className="sh-qr" aria-label="Kode QRIS contoh" role="img">
      <rect width="21" height="21" fill="#fff" />
      {cells.map((on, i) => { const r = Math.floor(i / 21), c = i % 21; return on && !finder(r, c) ? <rect key={i} x={c} y={r} width="1" height="1" fill="#111" /> : null; })}
      {[[0, 0], [0, 14], [14, 0]].map(([r, c]) => <g key={`${r}${c}`}><rect x={c} y={r} width="7" height="7" fill="#111" /><rect x={c + 1} y={r + 1} width="5" height="5" fill="#fff" /><rect x={c + 2} y={r + 2} width="3" height="3" fill="#111" /></g>)}
    </svg>
  );
}

function PayDialog({ bill, onClose, ops }: { bill: Bill; onClose: () => void; ops: WaliOps }) {
  const [method, setMethod] = useState("qris");
  const [created, setCreated] = useState(false);
  const [left, setLeft] = useState(15 * 60);
  useEffect(() => { if (!created) return; const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000); return () => clearInterval(t); }, [created]);
  const fee = method === "qris" ? Math.round(bill.amount * 0.007) : 4000;
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="sh-modal" onClick={onClose}>
      <div className="sh-dialog" role="dialog" aria-label="Bayar online" onClick={(e) => e.stopPropagation()}>
        <h3>Bayar online</h3>
        <p className="sh-muted">{periodName(bill.period)} · {rupiah(bill.amount)}</p>
        {!created ? (
          <>
            <div className="sh-methods">
              {[["qris", "QRIS"], ["va-bca", "VA BCA"], ["va-bni", "VA BNI"]].map(([k, l]) => <button key={k} type="button" className={method === k ? "on" : ""} onClick={() => setMethod(k)}>{l}</button>)}
            </div>
            <dl className="sh-sum"><div><dt>Tagihan</dt><dd>{rupiah(bill.amount)}</dd></div><div><dt>Biaya layanan</dt><dd>{rupiah(fee)}</dd></div><div className="tot"><dt>Total</dt><dd>{rupiah(bill.amount + fee)}</dd></div></dl>
            <div className="sh-actions"><button type="button" className="sh-btn ghost" onClick={onClose}>Batal</button><button type="button" className="sh-btn" onClick={() => setCreated(true)}>Buat pembayaran</button></div>
          </>
        ) : (
          <>
            {method === "qris" ? <Qr /> : <p className="sh-va">8077 0{bill.id.length}24 0017 {bill.period.replace("-", "")}</p>}
            <p className="sh-muted">{method === "qris" ? "Pindai dengan aplikasi bank atau dompet digital." : "Transfer ke nomor virtual account di atas."} Bayar dalam <b className="tab">{mm}:{ss}</b></p>
            <div className="sh-actions"><button type="button" className="sh-btn ghost" onClick={onClose}>Tutup</button><button type="button" className="sh-btn" onClick={() => { ops.pay(bill.id, method === "qris" ? "QRIS" : "Virtual account"); onClose(); }}>Simulasikan pembayaran berhasil</button></div>
            <p className="sh-note">Pada sistem asli, status berubah otomatis lewat notifikasi dari penyedia pembayaran.</p>
          </>
        )}
      </div>
    </div>
  );
}

export default function Wali({ page, setPage, sessions, leaves, bills, ops }: { page: string; setPage: (p: string) => void; sessions: Sess[]; leaves: Leave[]; bills: Bill[]; ops: WaliOps }) {
  const child = stu(CHILD);
  const [paying, setPaying] = useState<Bill | null>(null);
  const [adding, setAdding] = useState(false);
  const [tab, setTab] = useState("");
  const [form, setForm] = useState({ date: TODAY, cat: "", reason: "" });

  const mineSess = sessions.filter((s) => !s.open && s.recs.some((r) => r.sid === CHILD)).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const att = mineSess.map((s) => ({ s, r: s.recs.find((x) => x.sid === CHILD)! })).filter((x) => x.r.status);
  const t = totals(sessions, CHILD);
  const myBills = bills.filter((b) => b.sid === CHILD).sort((a, b) => b.period.localeCompare(a.period));
  const unpaid = myBills.filter((b) => !b.paidAt);
  const overdue = unpaid.filter((b) => b.due < TODAY).length;
  const myLeaves = leaves.filter((l) => l.sid === CHILD).sort((a, b) => b.date.localeCompare(a.date));
  const pendingLeaves = myLeaves.filter((l) => l.status === "menunggu").length;
  const total = t.hadir + t.izin + t.alpha;

  return (
    <div className="sh-page">
      <div className="sh-child"><b>{child.name}</b><span>NIS {child.nis} · {hName(child.hid)} · Kamar {child.room}</span></div>

      {page === "home" && (
        <>
          <h1>Assalamu'alaikum, Bapak Wali</h1>
          {unpaid.length > 0 && <button type="button" className="sh-banner" onClick={() => setPage("tagihan")}><span>{unpaid.length} tagihan belum dibayar · <b>{rupiah(unpaid.reduce((n, b) => n + b.amount, 0))}</b>{overdue > 0 && ` · ${overdue} lewat jatuh tempo`}</span><b>Lihat tagihan →</b></button>}
          <div className="sh-short">
            {[["presensi", "Presensi", "Rekap per bulan", 0], ["tagihan", "Tagihan", unpaid.length ? "Ada yang belum dibayar" : "Semua sudah lunas", unpaid.length], ["izin", "Ajukan izin", pendingLeaves ? "Menunggu persetujuan" : "Tidak bisa ikut kegiatan?", pendingLeaves]].map(([id, l, h, badge]) => (
              <button key={id as string} type="button" className="sh-card link" onClick={() => setPage(id as string)}><b>{l}{Number(badge) > 0 && <i>{badge}</i>}</b><small>{h}</small></button>
            ))}
          </div>
          <h2 className="sh-sec">Ringkasan</h2>
          <div className="sh-stats">
            <Stat label="Posisi hafalan" value={`Juz ${child.juz}`} hint="juz yang sedang disetor" />
            <Stat label="Kehadiran 30 hari" value={t.percent === null ? "—" : `${t.percent}%`} hint={total ? `${t.hadir} dari ${total} pertemuan` : "belum ada presensi"} />
            <Stat label="Setoran" value={t.setoran} hint="halaman baru, 30 hari" />
            <Stat label="Murajaah" value={t.murajaah} hint="halaman diulang, 30 hari" />
          </div>
          <div className="sh-grid2">
            <Mix t={t} />
            <section className="sh-card"><div className="sh-card-h"><h2>Pertemuan terakhir</h2><button type="button" className="sh-btn sm ghost" onClick={() => setPage("presensi")}>Semua</button></div>
              <ul className="sh-lines">{att.slice(0, 5).map(({ s, r }) => (
                <li key={s.id}><div><b>{s.cat} · {dshort(s.date)}</b>{recText(r) && <small>{recText(r)}</small>}{r.note && <small>{r.note}</small>}</div><Badge tone={r.status!} /></li>
              ))}</ul>
            </section>
          </div>
        </>
      )}

      {page === "presensi" && (
        <>
          <h1>Presensi</h1><p className="sh-muted">Catatan kehadiran dan hafalan {child.name}.</p>
          <section className="sh-card"><ul className="sh-lines">{att.slice(0, 20).map(({ s, r }) => (
            <li key={s.id}><div><b>{s.cat} · {dshort(s.date)}</b>{recText(r) && <small>{recText(r)}</small>}{r.note && <small>{r.note}</small>}</div><Badge tone={r.status!} /></li>
          ))}</ul>{att.length === 0 && <Empty>Belum ada presensi.</Empty>}</section>
        </>
      )}

      {page === "tagihan" && (
        <>
          <h1>Tagihan</h1>
          <div className="sh-stats three">
            <Stat label="Belum dibayar" value={rupiah(unpaid.reduce((n, b) => n + b.amount, 0))} hint={`${unpaid.length} tagihan`} />
            <Stat label="Lewat jatuh tempo" value={overdue} hint="tagihan menunggak" />
            <Stat label="Sudah lunas" value={myBills.length - unpaid.length} hint="tagihan" />
          </div>
          <div className="sh-seg wrap">{[["", "Semua"], ["belum", "Belum bayar"], ["lunas", "Lunas"]].map(([k, l]) => <button key={k} type="button" className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
          <section className="sh-card"><ul className="sh-lines">{myBills.filter((b) => !tab || (tab === "lunas" ? b.paidAt : !b.paidAt)).map((b) => {
            const [tone, label] = status(b);
            return (
              <li key={b.id}><div><b>SPP {periodName(b.period)}</b><small>{rupiah(b.amount)} · jatuh tempo {dshort(b.due)}{b.paidAt && ` · dibayar ${dshort(b.paidAt)} (${b.via})`}</small></div>
                <span className="sh-end"><Badge tone={tone}>{label}</Badge>{!b.paidAt && <button type="button" className="sh-btn sm" onClick={() => setPaying(b)}>Bayar online</button>}</span></li>
            );
          })}</ul></section>
          {paying && <PayDialog bill={paying} ops={ops} onClose={() => setPaying(null)} />}
        </>
      )}

      {page === "izin" && (
        <>
          <h1>Izin</h1>
          <button type="button" className="sh-btn" onClick={() => setAdding(true)}>+ Ajukan izin</button>
          <section className="sh-card"><h2>Riwayat pengajuan</h2>
            {myLeaves.length === 0 ? <Empty>Belum ada pengajuan izin.</Empty> : <ul className="sh-lines">{myLeaves.map((l) => (
              <li key={l.id}><div><b>{dshort(l.date)} · {l.cat ?? "Semua kegiatan"}</b><small>{l.reason}</small><small>{l.status === "menunggu" ? "Menunggu persetujuan admin" : l.status === "disetujui" ? "Disetujui admin" : `Ditolak${l.note ? `: ${l.note}` : ""}`}</small></div>
                <span className="sh-end"><Badge tone={l.status === "menunggu" ? "terbuka" : l.status === "disetujui" ? "hadir" : "alpha"}>{l.status}</Badge>{l.status === "menunggu" && <button type="button" className="sh-btn sm ghost" onClick={() => ops.cancelLeave(l.id)}>Batalkan</button>}</span></li>
            ))}</ul>}
          </section>
          {adding && (
            <div className="sh-modal" onClick={() => setAdding(false)}>
              <form className="sh-dialog" role="dialog" aria-label="Ajukan izin" onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); ops.addLeave(form.date, form.cat || null, form.reason.trim()); setAdding(false); setForm({ date: TODAY, cat: "", reason: "" }); }}>
                <h3>Ajukan izin</h3><p className="sh-muted">{child.name}</p>
                <label className="sh-field">Tanggal tidak mengikuti presensi<input type="date" min={TODAY} max={addDays(TODAY, 30)} required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
                <label className="sh-field">Kegiatan<select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}><option value="">Semua kegiatan hari itu</option>{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
                <label className="sh-field">Alasan<textarea rows={3} required maxLength={200} placeholder="Contoh: sakit demam, ada acara keluarga" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} /></label>
                <div className="sh-actions"><button type="button" className="sh-btn ghost" onClick={() => setAdding(false)}>Batal</button><button type="submit" className="sh-btn" disabled={!form.reason.trim() || !form.date}>Kirim pengajuan</button></div>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  );
}
