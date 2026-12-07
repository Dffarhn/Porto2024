import { useMemo, useState } from "react";
import {
  ACCOUNTS, PROJECTS, TODAY, accLabel, acc, amountOf, clientName, expenseLines, fmtDate, incomeLines, project, rp, totals,
  type Journal,
} from "./data";
import { Field, Modal, type Store } from "./ui";

const TYPE_LABEL = { INCOME: "Pemasukan", EXPENSE: "Pengeluaran" } as const;

export function JournalDetail({ j, onClose }: { j: Journal; onClose: () => void }) {
  const p = project(j.projectId);
  return (
    <Modal title="Detail Jurnal" onClose={onClose}>
      <dl className="itc-dl">
        <div><dt>No. Referensi</dt><dd className="strong">{j.ref}</dd></div>
        <div><dt>Tanggal</dt><dd>{fmtDate(j.date)}</dd></div>
        <div><dt>Type</dt><dd>{j.type ? TYPE_LABEL[j.type] : "Umum"}</dd></div>
        <div><dt>Nominal</dt><dd>Rp {rp(amountOf(j))}</dd></div>
        <div><dt>Deskripsi</dt><dd>{j.desc || "—"}</dd></div>
        <div><dt>Project</dt><dd>{p ? `${p.name} (${clientName(p.clientId)})` : "—"}</dd></div>
      </dl>
      <p className="itc-sub">Detail Akun</p>
      <div className="itc-tablebox">
        <table>
          <thead><tr><th>Akun</th><th className="r">Debit</th><th className="r">Credit</th></tr></thead>
          <tbody>
            {j.lines.map((l, i) => (
              <tr key={i}><td>{l.acc} — {acc(l.acc)?.name}</td><td className="r">{l.debit > 0 ? rp(l.debit) : "—"}</td><td className="r">{l.credit > 0 ? rp(l.credit) : "—"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="itc-actions"><button type="button" className="itc-btn ghost" onClick={onClose}>Tutup</button></div>
    </Modal>
  );
}

function JournalForm({ kind, s, onClose }: { kind: "income" | "expense"; s: Store; onClose: () => void }) {
  const isIn = kind === "income";
  const assets = ACCOUNTS.filter((a) => a.type === "ASSET");
  const seconds = ACCOUNTS.filter((a) => a.type === (isIn ? "REVENUE" : "EXPENSE"));
  const [date, setDate] = useState(TODAY);
  const [desc, setDesc] = useState("");
  const [asset, setAsset] = useState(assets[0].id);
  const [second, setSecond] = useState(seconds[0].id);
  const [amount, setAmount] = useState("");
  const [pid, setPid] = useState("");
  const [tax, setTax] = useState(false);
  const [rate, setRate] = useState("2");
  const n = Number(amount) || 0;
  const r = tax ? Number(rate) || 0 : 0;
  const taxAmt = Math.round((n * r) / 100);
  const a1 = acc(asset)?.name ?? "";
  const a2 = acc(second)?.name ?? "";

  const submit = () => {
    if (n <= 0) { s.toast("Nominal harus lebih dari 0"); return; }
    const lines = isIn ? incomeLines(asset, second, n) : expenseLines(asset, second, n, r);
    const j = s.addJournal({ date, desc: desc.trim() || (isIn ? "Pemasukan" : "Pengeluaran"), type: isIn ? "INCOME" : "EXPENSE", projectId: pid || undefined, lines });
    s.toast(`Jurnal ${j.ref} tersimpan`);
    onClose();
  };

  return (
    <Modal title={isIn ? "Pemasukan" : "Pengeluaran"} onClose={onClose} wide>
      <div className="itc-form">
        <Field label="Tanggal"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        <Field label="Deskripsi"><input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Opsional" /></Field>
        <Field label={isIn ? "Masuk ke" : "Dibayar dari"}>
          <select value={asset} onChange={(e) => setAsset(e.target.value)}>{assets.map((a) => <option key={a.id} value={a.id}>{accLabel(a)}</option>)}</select>
        </Field>
        <Field label={isIn ? "Jenis Pendapatan" : "Jenis Biaya"}>
          <select value={second} onChange={(e) => setSecond(e.target.value)}>{seconds.map((a) => <option key={a.id} value={a.id}>{accLabel(a)}</option>)}</select>
        </Field>
        <Field label="Nominal"><input type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" /></Field>
        <Field label="Project (opsional)">
          <select value={pid} onChange={(e) => setPid(e.target.value)}>
            <option value="">— Tidak ada / Umum</option>
            {PROJECTS.map((p) => <option key={p.id} value={p.id}>{p.name} ({clientName(p.clientId)})</option>)}
          </select>
        </Field>
        {!isIn && (
          <div className="itc-wide">
            <label className="itc-check"><input type="checkbox" checked={tax} onChange={(e) => setTax(e.target.checked)} /><span>Ada potongan pajak (PPh) atas pembayaran ini</span></label>
            {tax && <Field label="Tarif pajak (%)"><input type="number" min={0} max={100} value={rate} onChange={(e) => setRate(e.target.value)} /></Field>}
          </div>
        )}
      </div>
      <div className="itc-preview">
        <b>Pratinjau jurnal</b>
        {isIn ? (
          <><p>Menambah {a1} Rp {rp(n)}</p><p>Menambah {a2} Rp {rp(n)}</p></>
        ) : (
          <><p>Menambah {a2} Rp {rp(n)}</p><p>Mengurangi {a1} Rp {rp(n - taxAmt)}</p>{tax && <p>Utang pajak Rp {rp(taxAmt)}</p>}</>
        )}
      </div>
      <div className="itc-actions">
        <button type="button" className="itc-btn ghost" onClick={onClose}>Batal</button>
        <button type="button" className="itc-btn" onClick={submit}>Simpan</button>
      </div>
    </Modal>
  );
}

export default function Journals({ s }: { s: Store }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [accId, setAccId] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "created">("created");
  const [asc, setAsc] = useState(false);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [picker, setPicker] = useState(false);
  const [form, setForm] = useState<"income" | "expense" | null>(null);
  const [detail, setDetail] = useState<Journal | null>(null);
  const [del, setDel] = useState<Journal | null>(null);

  const rows = useMemo(() => {
    const f = s.journals.filter((j) => (!from || j.date >= from) && (!to || j.date <= to) && (!accId || j.lines.some((l) => l.acc === accId)));
    const dir = asc ? 1 : -1;
    return f.sort((a, b) => dir * ((sortBy === "date" ? a.date.localeCompare(b.date) : a.created.localeCompare(b.created)) || a.id - b.id));
  }, [s.journals, from, to, accId, sortBy, asc]);
  const pages = Math.max(1, Math.ceil(rows.length / limit));
  const cur = Math.min(page, pages);
  const shown = rows.slice((cur - 1) * limit, cur * limit);
  const t = totals(rows.filter((j) => j.type), "", "");
  const sort = (k: "date" | "created") => { if (sortBy === k) setAsc(!asc); else { setSortBy(k); setAsc(false); } setPage(1); };
  const arrow = (k: string) => (sortBy === k ? (asc ? "↑" : "↓") : "");

  return (
    <div className="itc-stack">
      <div className="itc-head">
        <h1>Jurnal / Transaksi Keuangan</h1>
        <button type="button" className="itc-btn" onClick={() => setPicker(true)}>Tambah Jurnal</button>
      </div>

      <div className="itc-card itc-filters">
        <Field label="Dari tanggal"><input type="date" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} /></Field>
        <Field label="Sampai tanggal"><input type="date" value={to} onChange={(e) => { setTo(e.target.value); setPage(1); }} /></Field>
        <Field label="Akun">
          <select value={accId} onChange={(e) => { setAccId(e.target.value); setPage(1); }}>
            <option value="">Semua akun</option>
            {ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{accLabel(a)}</option>)}
          </select>
        </Field>
      </div>

      <div className="itc-grid3">
        <div className="itc-card"><p className="sec">Saldo</p><p className={`big${t.saldo < 0 ? " neg" : " pos"}`}>{t.saldo < 0 ? "−" : ""} Rp {rp(Math.abs(t.saldo))}</p><p className="mut">Pemasukan − Pengeluaran</p></div>
        <div className="itc-card in"><p className="sec">Pemasukan</p><p className="big">Rp {rp(t.pemasukan)}</p><p className="mut">Neto pendapatan (kredit − debit akun pendapatan)</p></div>
        <div className="itc-card out"><p className="sec">Pengeluaran</p><p className="big">Rp {rp(t.pengeluaran)}</p><p className="mut">Neto beban (debit − kredit akun beban)</p></div>
      </div>

      <div className="itc-card flush">
        <div className="itc-tablebox bare">
          <table>
            <thead>
              <tr>
                <th><button type="button" onClick={() => sort("date")}>Tanggal {arrow("date")}</button></th>
                <th><button type="button" onClick={() => sort("created")}>Dibuat {arrow("created")}</button></th>
                <th>No. Referensi</th><th>Deskripsi</th><th className="r">Nominal</th><th>Type</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {shown.length === 0 && <tr><td colSpan={7} className="empty">Belum ada transaksi.</td></tr>}
              {shown.map((j) => (
                <tr key={j.id}>
                  <td>{fmtDate(j.date)}</td><td className="mut">{fmtDate(j.created)}</td>
                  <td><button type="button" className="itc-link inline" onClick={() => setDetail(j)}>{j.ref}</button></td>
                  <td className="trunc mut">{j.desc}</td>
                  <td className="r">Rp {rp(amountOf(j))}</td>
                  <td className="mut">{j.type ? TYPE_LABEL[j.type] : "Umum"}</td>
                  <td><button type="button" className="itc-link inline danger" onClick={() => setDel(j)}>Hapus</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="itc-pager">
        <div className="itc-row">
          <span className="mut">Tampilkan</span>
          <select value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }} aria-label="Jumlah per halaman">
            <option>10</option><option>25</option><option>50</option>
          </select>
          <span className="mut">dari {rows.length} transaksi (hal. {cur} / {pages})</span>
        </div>
        <div className="itc-row tight">
          <button type="button" className="itc-btn sm ghost" disabled={cur <= 1} onClick={() => setPage(1)}>Pertama</button>
          <button type="button" className="itc-btn sm ghost" disabled={cur <= 1} onClick={() => setPage(cur - 1)}>Prev</button>
          <button type="button" className="itc-btn sm ghost" disabled={cur >= pages} onClick={() => setPage(cur + 1)}>Next</button>
          <button type="button" className="itc-btn sm ghost" disabled={cur >= pages} onClick={() => setPage(pages)}>Terakhir</button>
        </div>
      </div>

      {picker && (
        <Modal title="Tambah Jurnal — Pilih jenis transaksi" onClose={() => setPicker(false)}>
          <div className="itc-picks">
            {([["income", "Pemasukan", "Pendapatan masuk ke kas/bank"], ["expense", "Pengeluaran", "Biaya dibayar dari kas/bank"]] as const).map(([id, l, d]) => (
              <button key={id} type="button" onClick={() => { setPicker(false); setForm(id); }}><b>{l}</b><span>{d}</span></button>
            ))}
          </div>
          <div className="itc-actions"><button type="button" className="itc-btn ghost" onClick={() => setPicker(false)}>Batal</button></div>
        </Modal>
      )}
      {form && <JournalForm kind={form} s={s} onClose={() => setForm(null)} />}
      {detail && <JournalDetail j={detail} onClose={() => setDetail(null)} />}
      {del && (
        <Modal title="Hapus transaksi ini?" onClose={() => setDel(null)}>
          <p className="itc-p">{del.ref} · {del.desc}. Laporan keuangan akan ikut berubah.</p>
          <div className="itc-actions">
            <button type="button" className="itc-btn ghost" onClick={() => setDel(null)}>Batal</button>
            <button type="button" className="itc-btn danger" onClick={() => { s.removeJournal(del.id); s.toast("Transaksi dihapus"); setDel(null); }}>Hapus</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
