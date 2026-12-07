import { useState } from "react";
import {
  ACCOUNTS, CLIENTS, PROJECTS, TODAY, acc, accLabel, clientName, fmtDate, invTotal, invoiceLines, project, projectStats, reverse, rp,
  type Invoice,
} from "./data";
import { Badge, Field, Modal, type Store } from "./ui";

export function InvoiceList({ s }: { s: Store }) {
  const [client, setClient] = useState("");
  const [status, setStatus] = useState("");
  const [creating, setCreating] = useState(false);
  const rows = s.invoices.filter((i) => (!client || i.clientId === client) && (!status || i.status === status));
  return (
    <div className="itc-stack">
      <div className="itc-head">
        <h1>Client Invoice</h1>
        <button type="button" className="itc-btn" onClick={() => setCreating(true)}>Buat Invoice</button>
      </div>
      <div className="itc-card itc-filters">
        <Field label="Client"><select value={client} onChange={(e) => setClient(e.target.value)}><option value="">Semua</option>{CLIENTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
        <Field label="Status">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Semua</option><option value="DRAFT">Draft</option><option value="SENT">Terkirim</option><option value="PAID">Lunas</option><option value="CANCELLED">Dibatalkan</option>
          </select>
        </Field>
      </div>
      <div className="itc-card flush">
        <div className="itc-tablebox bare">
          <table>
            <thead><tr><th>No. Invoice</th><th>Client</th><th>Tanggal</th><th>Jatuh Tempo</th><th className="r">Total</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={7} className="empty">Belum ada invoice</td></tr>}
              {rows.map((i) => (
                <tr key={i.id}>
                  <td className="strong">{i.number}</td><td>{clientName(i.clientId)}</td><td className="mut">{fmtDate(i.issue)}</td><td className="mut">{fmtDate(i.due)}</td>
                  <td className="r">Rp {rp(invTotal(i))}</td><td><Badge s={i.status} /></td>
                  <td><button type="button" className="itc-link inline" onClick={() => s.go({ name: "invoice", id: i.id })}>Lihat</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {creating && <InvoiceForm s={s} onClose={() => setCreating(false)} />}
    </div>
  );
}

function InvoiceForm({ s, onClose }: { s: Store; onClose: () => void }) {
  const [clientId, setClientId] = useState("c1");
  const [projectId, setProjectId] = useState("p1");
  const [desc, setDesc] = useState("");
  const [qty, setQty] = useState("1");
  const [price, setPrice] = useState("");
  const [tax, setTax] = useState("");
  const projects = PROJECTS.filter((p) => p.clientId === clientId);
  const submit = () => {
    const q = Number(qty) || 0, pr = Number(price) || 0;
    if (!desc.trim() || q <= 0 || pr <= 0) { s.toast("Isi deskripsi, jumlah, dan harga"); return; }
    const id = Math.max(0, ...s.invoices.map((i) => i.id)) + 1;
    const inv: Invoice = {
      id, number: `INV/2026/${String(id).padStart(3, "0")}`, clientId, projectId: projects.find((p) => p.id === projectId)?.id ?? projects[0]?.id ?? "",
      issue: TODAY, due: "2026-12-22", status: "DRAFT", taxRate: Number(tax) || undefined, items: [{ desc: desc.trim(), qty: q, price: pr }],
    };
    s.setInvoices((p) => [inv, ...p]);
    s.toast(`${inv.number} dibuat sebagai draft`);
    onClose();
    s.go({ name: "invoice", id });
  };
  return (
    <Modal title="Buat Invoice" onClose={onClose} wide>
      <div className="itc-form">
        <Field label="Client"><select value={clientId} onChange={(e) => { setClientId(e.target.value); setProjectId(PROJECTS.find((p) => p.clientId === e.target.value)?.id ?? ""); }}>{CLIENTS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
        <Field label="Project"><select value={projectId} onChange={(e) => setProjectId(e.target.value)}>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <div className="itc-wide"><Field label="Deskripsi item"><input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Contoh: Termin 1 pengembangan modul" /></Field></div>
        <Field label="Jumlah"><input type="number" min={1} value={qty} onChange={(e) => setQty(e.target.value)} /></Field>
        <Field label="Harga satuan"><input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" /></Field>
        <Field label="Tarif pajak % (opsional)"><input type="number" min={0} max={100} value={tax} onChange={(e) => setTax(e.target.value)} placeholder="Mis. 2" /></Field>
      </div>
      <div className="itc-actions">
        <button type="button" className="itc-btn ghost" onClick={onClose}>Batal</button>
        <button type="button" className="itc-btn" onClick={submit}>Simpan draft</button>
      </div>
    </Modal>
  );
}

export function InvoiceDetail({ s, id }: { s: Store; id: number }) {
  const inv = s.invoices.find((i) => i.id === id);
  const [paying, setPaying] = useState(false);
  const [cancel, setCancel] = useState(false);
  const [paidDate, setPaidDate] = useState(TODAY);
  const [asset, setAsset] = useState("1.1.1");
  const [revenue, setRevenue] = useState("4.1.1");
  if (!inv) {
    return <div className="itc-stack"><p className="itc-p">Invoice tidak ditemukan.</p><button type="button" className="itc-link" onClick={() => s.go({ name: "invoices" })}>Kembali ke daftar</button></div>;
  }
  const total = invTotal(inv);
  const rate = inv.taxRate ?? 0;
  const tax = rate ? Math.round((total * rate) / 100) : 0;
  const p = project(inv.projectId);
  const paid = inv.status === "PAID", cancelled = inv.status === "CANCELLED";
  const update = (patch: Partial<Invoice>) => s.setInvoices((prev) => prev.map((i) => (i.id === inv.id ? { ...i, ...patch } : i)));

  const markPaid = () => {
    const j = s.addJournal({ date: paidDate, desc: `Pembayaran ${inv.number}`, type: "INCOME", projectId: inv.projectId, lines: invoiceLines(asset, revenue, total, rate) });
    update({ status: "PAID", paidJournal: j.id });
    s.toast(`${inv.number} lunas, jurnal ${j.ref} dibuat`);
    setPaying(false);
  };
  const doCancel = () => {
    if (paid && inv.paidJournal) {
      const orig = s.journals.find((j) => j.id === inv.paidJournal);
      if (orig) {
        const j = s.addJournal({ date: TODAY, desc: `Pembalik (storno) ${inv.number}`, type: "INCOME", projectId: inv.projectId, lines: reverse(orig.lines) });
        update({ status: "CANCELLED", cancelJournal: j.id });
        s.toast(`Invoice dibatalkan, jurnal pembalik ${j.ref} dibuat`);
        setCancel(false);
        return;
      }
    }
    update({ status: "CANCELLED" });
    s.toast("Invoice dibatalkan");
    setCancel(false);
  };

  return (
    <div className="itc-stack">
      <div className="itc-crumb"><button type="button" className="itc-link inline" onClick={() => s.go({ name: "invoices" })}>Client Invoice</button><span>/</span><span>{inv.number}</span></div>
      <div className="itc-head">
        <h1>{inv.number}</h1>
        <div className="itc-row">
          {!cancelled && !paid && <button type="button" className="itc-btn green" onClick={() => setPaying(true)}>Tandai Lunas</button>}
          {!cancelled && <button type="button" className="itc-btn dangerline" onClick={() => setCancel(true)}>Batalkan invoice</button>}
          <button type="button" className="itc-btn" onClick={() => s.toast("Demo: unduh PDF tidak aktif")}>Download PDF</button>
        </div>
      </div>

      <div className="itc-card">
        <div className="itc-grid2 plain">
          <div><p className="lab">Client</p><p>{clientName(inv.clientId)}</p></div>
          <div><p className="lab">Status</p><Badge s={inv.status} /></div>
          <div><p className="lab">Project</p><p>{p?.name ?? "—"}</p></div>
          <div><p className="lab">Tanggal / Jatuh tempo</p><p>{fmtDate(inv.issue)} / {fmtDate(inv.due)}</p></div>
        </div>
      </div>

      <div className="itc-card">
        <h2>Item invoice</h2>
        <div className="itc-tablebox">
          <table>
            <thead><tr><th>Deskripsi</th><th className="r">Jml</th><th className="r">Harga</th><th className="r">Subtotal</th></tr></thead>
            <tbody>{inv.items.map((x, i) => <tr key={i}><td>{x.desc}</td><td className="r">{x.qty}</td><td className="r">Rp {rp(x.price)}</td><td className="r">Rp {rp(x.qty * x.price)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="itc-sum">
          <p><span>Total dibayar klien</span><b>Rp {rp(total)}</b></p>
          {rate > 0 && <p><span>Pajak ({rate}%)</span><b>− Rp {rp(tax)}</b></p>}
          {rate > 0 && <p><span>Pemasukan neto</span><b>Rp {rp(total - tax)}</b></p>}
        </div>
        {paid && inv.paidJournal && <p className="itc-note ok">Lunas. Jurnal pemasukan sudah tercatat otomatis (lihat menu Jurnal).</p>}
        {cancelled && inv.cancelJournal && <p className="itc-note bad">Dibatalkan. Jurnal pembalik (storno) dibuat agar pembukuan tetap seimbang.</p>}
        {p && <p className="mut">Saldo project {p.name} saat ini: Rp {rp(projectStats(s.journals, p.id).saldo)}</p>}
      </div>

      {paying && (
        <Modal title="Tandai Lunas" onClose={() => setPaying(false)}>
          <div className="itc-form one">
            <Field label="Tanggal bayar"><input type="date" value={paidDate} onChange={(e) => setPaidDate(e.target.value)} /></Field>
            <Field label="Masuk ke akun"><select value={asset} onChange={(e) => setAsset(e.target.value)}>{ACCOUNTS.filter((a) => a.type === "ASSET").map((a) => <option key={a.id} value={a.id}>{accLabel(a)}</option>)}</select></Field>
            <Field label="Jenis pendapatan"><select value={revenue} onChange={(e) => setRevenue(e.target.value)}>{ACCOUNTS.filter((a) => a.type === "REVENUE").map((a) => <option key={a.id} value={a.id}>{accLabel(a)}</option>)}</select></Field>
          </div>
          <div className="itc-preview">
            <b>Pratinjau jurnal</b>
            <p>Menambah {acc(asset)?.name} Rp {rp(total)}</p>
            <p>Menambah {acc(revenue)?.name} Rp {rp(total - tax)}</p>
            {tax > 0 && <p>Utang pajak Rp {rp(tax)}</p>}
          </div>
          <div className="itc-actions">
            <button type="button" className="itc-btn ghost" onClick={() => setPaying(false)}>Batal</button>
            <button type="button" className="itc-btn green" onClick={markPaid}>Tandai Lunas</button>
          </div>
        </Modal>
      )}
      {cancel && (
        <Modal title="Batalkan invoice" onClose={() => setCancel(false)}>
          <p className="itc-p">{paid ? "Batalkan invoice yang sudah lunas? Sistem akan membuat jurnal pembalik (storno) agar pembukuan tetap balance, lalu invoice ditandai dibatalkan." : "Batalkan invoice ini? Invoice belum lunas sehingga tidak ada jurnal yang perlu dibalik."}</p>
          <div className="itc-actions">
            <button type="button" className="itc-btn ghost" onClick={() => setCancel(false)}>Kembali</button>
            <button type="button" className="itc-btn danger" onClick={doCancel}>Batalkan invoice</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
