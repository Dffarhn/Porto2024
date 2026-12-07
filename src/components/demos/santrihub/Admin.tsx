import { useState } from "react";
import { HALAQAH, STUDENTS, TODAY, dshort, hName, recText, rupiah, stu, type Bill, type Leave, type Sess, type Status } from "./data";
import { Badge, BillingChart, Empty, Mix, Stat, WeeklyChart } from "./ui";
import { billing, perStudent, totals, weekly } from "./stats";

export interface AdminOps {
  decide: (id: string, status: "disetujui" | "ditolak") => void;
  markPaid: (billId: string) => void;
  correct: (sessId: string, sid: string, status: Status) => void;
  toast: (t: string) => void;
}

const THRESHOLD = 75;
const periodShort = (p: string) => `${["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"][Number(p.slice(5)) - 1]} ${p.slice(0, 4)}`;
const count = (s: Sess, st: Status) => s.recs.filter((r) => r.status === st).length;

function SessionTable({ list, onPick }: { list: Sess[]; onPick: (id: string) => void }) {
  return (
    <div className="sh-scroll">
      <table className="sh-table"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Halaqah</th><th>Hadir</th><th>Izin</th><th>Alpha</th><th>Status</th></tr></thead>
        <tbody>{list.map((s) => (
          <tr key={s.id} className="click" onClick={() => onPick(s.id)}><td>{dshort(s.date)}</td><td>{s.cat}</td><td>{hName(s.hid)}</td><td>{count(s, "hadir")}</td><td>{count(s, "izin")}</td><td>{count(s, "alpha")}</td><td><Badge tone={s.open ? "terbuka" : "hadir"}>{s.open ? "terbuka" : "ditutup"}</Badge></td></tr>
        ))}</tbody></table>
    </div>
  );
}

export default function Admin({ page, setPage, sessions, leaves, bills, ops }: { page: string; setPage: (p: string) => void; sessions: Sess[]; leaves: Leave[]; bills: Bill[]; ops: AdminOps }) {
  const [detail, setDetail] = useState<string | null>(null);
  const t = totals(sessions);
  const wk = weekly(sessions);
  const bl = billing(bills);
  const per = perStudent(sessions);
  const low = per.filter((x) => x.t.percent !== null && x.t.percent < THRESHOLD).sort((a, b) => a.t.percent! - b.t.percent!).slice(0, 5);
  const top = [...per].sort((a, b) => b.t.setoran - a.t.setoran).slice(0, 5);
  const todaySess = sessions.filter((s) => !s.open && s.date === TODAY);
  const todayN = (st: Status) => todaySess.reduce((n, s) => n + count(s, st), 0);
  const pending = leaves.filter((l) => l.status === "menunggu").length;
  const recent = [...sessions].sort((a, b) => Number(b.open) - Number(a.open) || b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

  if (detail) {
    const s = sessions.find((x) => x.id === detail);
    if (s) {
      return (
        <div className="sh-page">
          <div className="sh-head"><button type="button" className="sh-back" onClick={() => setDetail(null)} aria-label="Kembali">←</button><div><h1>Presensi {s.cat}</h1><p className="sh-muted">{dshort(s.date)} · {hName(s.hid)} · {count(s, "hadir")} hadir · {count(s, "izin")} izin · {count(s, "alpha")} alpha</p></div></div>
          <section className="sh-card flush"><div className="sh-scroll"><table className="sh-table"><thead><tr><th>Santri</th><th>Catatan hafalan</th><th>Status</th><th>Koreksi</th></tr></thead>
            <tbody>{s.recs.map((r) => (
              <tr key={r.sid}><td><b>{stu(r.sid).name}</b><small className="blk">NIS {stu(r.sid).nis}</small></td><td className="wrap">{recText(r) || "—"}{r.corrected && <small className="blk amber">Dikoreksi admin</small>}</td><td><Badge tone={r.status ?? "belum"}>{r.status ?? "belum"}</Badge></td>
                <td><div className="sh-seg sm">{(["hadir", "izin", "alpha"] as const).map((st) => <button key={st} type="button" className={r.status === st ? "on" : ""} onClick={() => ops.correct(s.id, r.sid, st)}>{st}</button>)}</div></td></tr>
            ))}</tbody></table></div></section>
        </div>
      );
    }
  }

  if (page === "presensi") {
    return <div className="sh-page"><h1>Presensi</h1><p className="sh-muted">Semua sesi presensi. Pilih satu untuk melihat dan mengoreksi.</p><section className="sh-card flush"><SessionTable list={recent.slice(0, 24)} onPick={setDetail} /></section></div>;
  }

  if (page === "izin") {
    return (
      <div className="sh-page"><h1>Pengajuan izin</h1><p className="sh-muted">Izin yang disetujui otomatis menandai santri izin saat presensi hari itu dibuka.</p>
        <section className="sh-card">{leaves.length === 0 ? <Empty>Belum ada pengajuan.</Empty> : <ul className="sh-lines">{[...leaves].sort((a, b) => b.date.localeCompare(a.date)).map((l) => (
          <li key={l.id}><div><b>{stu(l.sid).name} · {dshort(l.date)}</b><small>{l.cat ?? "Semua kegiatan"} · {l.reason}</small><small>{hName(stu(l.sid).hid)}</small></div>
            <span className="sh-end">{l.status === "menunggu" ? <><button type="button" className="sh-btn sm" onClick={() => ops.decide(l.id, "disetujui")}>Setujui</button><button type="button" className="sh-btn sm ghost danger" onClick={() => ops.decide(l.id, "ditolak")}>Tolak</button></> : <Badge tone={l.status === "disetujui" ? "hadir" : "alpha"}>{l.status}</Badge>}</span></li>
        ))}</ul>}</section></div>
    );
  }

  if (page === "tagihan") {
    const list = bills.filter((b) => !b.paidAt).sort((a, b) => a.due.localeCompare(b.due) || a.sid.localeCompare(b.sid)).slice(0, 14);
    return (
      <div className="sh-page"><h1>Tagihan</h1>
        <div className="sh-stats three"><Stat label="Belum dibayar" value={rupiah(bl.unpaid)} hint={`${bl.unpaidCount} tagihan, ${bl.unpaidStudents} santri`} /><Stat label="Lewat jatuh tempo" value={rupiah(bl.overdue)} hint={`${bl.overdueCount} tagihan`} /><Stat label="Total periode" value={rupiah(bl.months.reduce((n, m) => n + m.paid + m.unpaid, 0))} hint="6 bulan terakhir" /></div>
        <section className="sh-card"><h2>Tagihan 6 bulan terakhir</h2><BillingChart months={bl.months} /></section>
        <section className="sh-card flush"><div className="sh-scroll"><table className="sh-table"><thead><tr><th>Santri</th><th>Periode</th><th>Jumlah</th><th>Jatuh tempo</th><th /></tr></thead>
          <tbody>{list.map((b) => <tr key={b.id}><td><b>{stu(b.sid).name}</b></td><td>{periodShort(b.period)}</td><td>{rupiah(b.amount)}</td><td>{dshort(b.due)} {b.due < TODAY && <Badge tone="terlambat">menunggak</Badge>}</td><td className="r"><button type="button" className="sh-btn sm ghost" onClick={() => ops.markPaid(b.id)}>Catat lunas</button></td></tr>)}</tbody></table></div></section>
        <p className="sh-note">Pembayaran online dari wali (QRIS atau virtual account) masuk ke daftar ini secara otomatis. Coba bayar tagihan dari sisi Wali.</p>
      </div>
    );
  }

  const halaqahRows = HALAQAH.map((h) => ({ h, t: totals(sessions, undefined, h.id), n: STUDENTS.filter((s) => s.hid === h.id).length }));
  return (
    <div className="sh-page">
      <h1>Ringkasan</h1><p className="sh-muted">Kondisi pesantren hari ini dan 30 hari terakhir.</p>
      <div className="sh-stats">
        <Stat label="Santri aktif" value={STUDENTS.length} hint="0 tanpa kamar · 0 tanpa wali" />
        <Stat label="Ustadz aktif" value={3} hint="1 akun wali demo" />
        <Stat label="Halaqah" value={HALAQAH.length} hint="2 tempat kosong" />
        <Stat label="Hadir hari ini" value={todayN("hadir")} hint={`${todayN("izin")} izin · ${todayN("alpha")} alpha`} />
      </div>
      {pending > 0 && <div className="sh-card sh-notice"><p><b>{pending} pengajuan izin</b> menunggu persetujuan.</p><button type="button" className="sh-btn sm" onClick={() => setPage("izin")}>Periksa</button></div>}
      <div className="sh-stats">
        <Stat label="Kehadiran 30 hari" value={t.percent === null ? "—" : `${t.percent}%`} hint={`${t.hadir} hadir · ${t.izin} izin · ${t.alpha} alpha`} />
        <Stat label="Presensi" value={t.sessions} hint="dibuka dalam 30 hari" />
        <Stat label="Setoran" value={t.setoran} hint="halaman baru, 30 hari" />
        <Stat label="Murajaah" value={t.murajaah} hint="halaman diulang, 30 hari" />
      </div>
      <section className="sh-card"><h2>Kehadiran mingguan</h2><p className="sh-muted">Persentase hadir, {wk.length} minggu terakhir.</p><WeeklyChart weekly={wk} /></section>
      <div className="sh-grid2">
        <Mix t={t} />
        <section className="sh-card"><div className="sh-card-h"><h2>Tagihan 6 bulan terakhir</h2><button type="button" className="sh-btn sm" onClick={() => setPage("tagihan")}>Lihat tagihan</button></div>
          <p className="sh-muted">Belum dibayar <b>{rupiah(bl.unpaid)}</b> ({bl.unpaidCount} tagihan). Lewat jatuh tempo <b className="red">{rupiah(bl.overdue)}</b></p><BillingChart months={bl.months} /></section>
      </div>
      <div className="sh-grid2">
        <section className="sh-card"><h2>Perlu perhatian</h2><p className="sh-muted">Kehadiran di bawah {THRESHOLD}% dalam 30 hari</p>
          {low.length ? <ol className="sh-lines">{low.map((x) => <li key={x.s.id}><div><b>{x.s.name}</b><small>NIS {x.s.nis} · {hName(x.s.hid)}</small></div><b className="red">{x.t.percent}%</b></li>)}</ol> : <Empty>Tidak ada. Semua santri di atas ambang.</Empty>}</section>
        <section className="sh-card"><h2>Setoran terbanyak</h2><p className="sh-muted">Halaman setoran terbanyak dalam 30 hari</p>
          <ol className="sh-lines">{top.map((x) => <li key={x.s.id}><div><b>{x.s.name}</b><small>NIS {x.s.nis} · {hName(x.s.hid)}</small></div><b>{x.t.setoran} hal</b></li>)}</ol></section>
      </div>
      <section className="sh-card"><h2>Perbandingan halaqah (30 hari)</h2><div className="sh-scroll"><table className="sh-table"><thead><tr><th>Halaqah</th><th>Santri</th><th>Kehadiran</th><th>Setoran</th><th>Murajaah</th></tr></thead>
        <tbody>{halaqahRows.map(({ h, t: x, n }) => <tr key={h.id}><td><b>{h.name}</b></td><td>{n}</td><td>{x.percent ?? "—"}%</td><td>{x.setoran} hal</td><td>{x.murajaah} hal</td></tr>)}</tbody></table></div></section>
      <section className="sh-card"><h2>Presensi terbaru</h2><SessionTable list={recent.slice(0, 6)} onPick={(id) => { setPage("presensi"); setDetail(id); }} /></section>
    </div>
  );
}
