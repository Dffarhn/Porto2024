import { useState } from "react";
import { CATEGORIES, HALAQAH, PAGES_PER_JUZ, TODAY, codeOf, dshort, hName, pages, recText, stu, STUDENTS, type Leave, type Rec, type Rng, type Sess, type Status } from "./data";
import { Badge, Empty, Mix, Stat } from "./ui";
import { totals } from "./stats";

export interface Ops {
  open: (hid: string, cat: string) => void;
  patch: (sessId: string, sid: string, fn: (r: Rec) => Rec) => void;
  close: (sessId: string) => void;
  toast: (t: string) => void;
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

/** Juz/halaman awal dan akhir. Akhir kosong berarti satu halaman. */
function RangeForm({ juz0, label, onSave, autoFocus }: { juz0: number; label: string; onSave: (kind: "set" | "mur", r: Rng | null) => void; autoFocus?: boolean }) {
  const [kind, setKind] = useState<"set" | "mur">("set");
  const [juz, setJuz] = useState(juz0);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    if (!from) { if (!to) { onSave("set", null); return; } setErr("Lengkapi halaman awal."); return; }
    const f = Number(from), t = to ? Number(to) : f;
    if (t < f) { setErr("Akhir tidak boleh sebelum awal."); return; }
    onSave(kind, { juz, from: f, to: t });
    setFrom(""); setTo(""); setErr("");
  };
  return (
    <form className="sh-range" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <div className="sh-seg">
        {([["set", "Setoran"], ["mur", "Murajaah"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={kind === k} className={kind === k ? "on" : ""} onClick={() => setKind(k)}>{l}</button>)}
      </div>
      <div className="sh-row3">
        <label>Juz<select value={juz} onChange={(e) => setJuz(Number(e.target.value))}>{range(30).map((n) => <option key={n} value={n}>Juz {n}</option>)}</select></label>
        <label>Hal. awal<select value={from} onChange={(e) => { setFrom(e.target.value); setErr(""); }} autoFocus={autoFocus}><option value="">—</option>{range(PAGES_PER_JUZ).map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        <label>Hal. akhir<select value={to} onChange={(e) => { setTo(e.target.value); setErr(""); }}><option value="">—</option>{range(PAGES_PER_JUZ).map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
      </div>
      <p className="sh-muted sm">{from ? `${(to ? Number(to) : Number(from)) - Number(from) + 1 > 0 ? (to ? Number(to) : Number(from)) - Number(from) + 1 : 0} halaman akan dicatat.` : "Tidak mengaji? Langsung simpan. Satu halaman saja cukup isi awal."}</p>
      {err && <p className="sh-err" role="alert">{err}</p>}
      <button type="submit" className="sh-btn big">{label}</button>
    </form>
  );
}

function StudentCard({ rec, sess, ops, open, onToggle, editable }: { rec: Rec; sess: Sess; ops: Ops; open: boolean; onToggle: () => void; editable: boolean }) {
  const s = stu(rec.sid);
  const [note, setNote] = useState(rec.note ?? "");
  const mark = (status: Status) => ops.patch(sess.id, rec.sid, (r) => (status === "hadir" ? { ...r, status } : { ...r, status, set: undefined, mur: undefined }));
  return (
    <li className={`sh-card sh-sc${editable && !open ? " link" : ""}`}>
      <button type="button" className="sh-sc-h" aria-expanded={open} onClick={onToggle} disabled={!editable}>
        <span>
          <b>{s.name}</b>
          <small>{recText(rec) || `NIS ${s.nis}`}</small>
          {rec.note && <small>{rec.note}</small>}
          {rec.corrected && <small className="amber">Dikoreksi Ustadz Contoh · hari ini</small>}
        </span>
        <Badge tone={rec.status ?? "belum"}>{rec.status ?? "belum dicatat"}</Badge>
      </button>
      {open && editable && (
        <div className="sh-sc-b">
          <div className="sh-seg three">
            {(["hadir", "izin", "alpha"] as const).map((st) => <button key={st} type="button" className={rec.status === st ? "on" : ""} onClick={() => mark(st)}>{st}</button>)}
          </div>
          {rec.status === "hadir" && <RangeForm juz0={s.juz} label="Tambah catatan" onSave={(k, r) => { if (!r) return; ops.patch(sess.id, rec.sid, (x) => ({ ...x, [k]: r } as Rec)); ops.toast("Catatan hafalan disimpan"); }} />}
          <input aria-label="Catatan" placeholder={rec.status === "izin" ? "Alasan izin" : "Catatan (opsional)"} value={note} maxLength={255} onChange={(e) => setNote(e.target.value)} onBlur={() => ops.patch(sess.id, rec.sid, (x) => ({ ...x, note }))} />
        </div>
      )}
    </li>
  );
}

function Session({ sess, ops, onBack }: { sess: Sess; ops: Ops; onBack: () => void }) {
  const [code, setCode] = useState("");
  const [scanned, setScanned] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [f, setF] = useState<Status | "belum" | "">("");
  const [confirm, setConfirm] = useState(false);
  const pending = sess.recs.filter((r) => !r.status).length;
  const count = (s: Status) => sess.recs.filter((r) => r.status === s).length;
  const shown = sess.recs.filter((r) => (!q || stu(r.sid).name.toLowerCase().includes(q.toLowerCase())) && (!f || (f === "belum" ? !r.status : r.status === f)));
  const scanRec = scanned ? sess.recs.find((r) => r.sid === scanned) : null;

  const scan = (value: string) => {
    const v = value.trim().toUpperCase();
    const s = STUDENTS.find((x) => (codeOf(x) === v || x.nis === v) && sess.recs.some((r) => r.sid === x.id));
    if (!s) { ops.toast("Kartu tidak dikenali di halaqah ini"); return; }
    ops.patch(sess.id, s.id, (r) => (r.status ? r : { ...r, status: "hadir" }));
    setScanned(s.id); setCode("");
    ops.toast(`${s.name} tercatat hadir`);
  };
  const next = () => { const r = sess.recs.find((x) => !x.status); if (!r) { ops.toast("Semua santri sudah tercatat"); return; } scan(codeOf(stu(r.sid))); };

  return (
    <div className="sh-page">
      <div className="sh-head"><button type="button" className="sh-back" onClick={onBack} aria-label="Kembali">←</button>
        <div><h1>Presensi {sess.cat}</h1><p className="sh-muted">{dshort(sess.date)} · {hName(sess.hid)}</p></div></div>
      <p className="sh-muted">{count("hadir")} hadir · {count("izin")} izin · {count("alpha")} alpha · {pending} belum dicatat</p>
      {!sess.open && <p className="sh-note amber">Presensi sudah ditutup. Pilih santri untuk mengoreksi status; koreksi dicatat atas nama Anda.</p>}

      {sess.open && (
        <section className="sh-card sh-scan">
          <div className="sh-card-h"><h2>Pemindai kartu</h2><span className="sh-pill">Scanner external</span></div>
          <form className="sh-codeform" onSubmit={(e) => { e.preventDefault(); scan(code); }}>
            <input id="sh-kode" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Arahkan scanner atau ketik kode, mis. SH24001" aria-label="Kode kartu" autoComplete="off" />
            <button type="submit" className="sh-btn" disabled={!code.trim()}>Catat</button>
          </form>
          <button type="button" className="sh-btn ghost" onClick={next}>Pindai kartu berikutnya (simulasi)</button>
          {scanRec && (
            <div className="sh-quick" key={scanRec.sid + (scanRec.set?.to ?? "") + (scanRec.mur?.to ?? "")}>
              <div className="sh-quick-h"><span><b>{stu(scanRec.sid).name}</b><small>NIS {stu(scanRec.sid).nis}</small></span><Badge tone={scanRec.status ?? "belum"} /></div>
              {recText(scanRec) && <p className="sh-muted sm">Sudah tersimpan: {recText(scanRec)}</p>}
              <RangeForm juz0={stu(scanRec.sid).juz} autoFocus label="Simpan (Enter)" onSave={(k, r) => { if (r) { ops.patch(sess.id, scanRec.sid, (x) => ({ ...x, [k]: r } as Rec)); ops.toast(`${pages(r)} halaman dicatat`); } setScanned(null); }} />
            </div>
          )}
        </section>
      )}

      <div className="sh-filters">
        <input placeholder="Cari santri…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari santri" />
        <div className="sh-seg">
          {([["", "Semua"], ["belum", "Belum"], ["hadir", "Hadir"], ["izin", "Izin"], ["alpha", "Alpha"]] as const).map(([k, l]) => <button key={k} type="button" className={f === k ? "on" : ""} onClick={() => setF(k)}>{l}</button>)}
        </div>
      </div>
      <ul className="sh-list">
        {shown.map((r) => <StudentCard key={r.sid + r.status} rec={r} sess={sess} ops={ops} open={expanded === r.sid} onToggle={() => setExpanded(expanded === r.sid ? null : r.sid)} editable />)}
        {shown.length === 0 && <Empty>Tidak ada santri yang cocok.</Empty>}
      </ul>
      {sess.open && <button type="button" className="sh-btn big wide" onClick={() => setConfirm(true)}>Tutup presensi</button>}
      {confirm && (
        <div className="sh-modal" onClick={() => setConfirm(false)}>
          <div className="sh-dialog" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Tutup presensi">
            <h3>Tutup presensi?</h3>
            <p>{pending ? `${pending} santri belum dicatat dan akan menjadi alpha. ` : ""}Setelah ditutup, perubahan dicatat sebagai koreksi.</p>
            <div className="sh-actions"><button type="button" className="sh-btn ghost" onClick={() => setConfirm(false)}>Batal</button><button type="button" className="sh-btn" onClick={() => { ops.close(sess.id); setConfirm(false); onBack(); }}>Tutup presensi</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Ustadz({ page, setPage, sessions, leaves, ops, goAdmin }: { page: string; setPage: (p: string) => void; sessions: Sess[]; leaves: Leave[]; ops: Ops; goAdmin: () => void }) {
  const [hid, setHid] = useState("h1");
  const [cat, setCat] = useState("");
  const [viewId, setViewId] = useState<string | null>(null);
  const openSess = sessions.find((s) => s.open);
  const mine = sessions.filter((s) => s.hid === "h1");
  const history = [...sessions].filter((s) => !s.open).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const today = sessions.filter((s) => !s.open && s.date === TODAY);
  const t30 = totals(sessions);
  const pendingLeaves = leaves.filter((l) => l.status === "menunggu").length;

  const view = viewId ? sessions.find((s) => s.id === viewId) : null;
  if (view) return <Session sess={view} ops={ops} onBack={() => setViewId(null)} />;

  if (page === "presensi") {
    return (
      <div className="sh-page">
        <h1>Presensi</h1><p className="sh-muted">Pilih halaqah dan kategori untuk memulai.</p>
        {openSess && (
          <section className="sh-card sh-open">
            <div><b>Presensi terbuka</b><small>{openSess.cat} · {hName(openSess.hid)} · {dshort(openSess.date)}</small></div>
            <button type="button" className="sh-btn" onClick={() => setViewId(openSess.id)}>Lanjutkan</button>
          </section>
        )}
        {!openSess && (
          <form className="sh-card" onSubmit={(e) => { e.preventDefault(); ops.open(hid, cat); }}>
            <h2>Buka presensi</h2>
            <label className="sh-field">Halaqah<select value={hid} onChange={(e) => setHid(e.target.value)}>{HALAQAH.map((h) => <option key={h.id} value={h.id}>{h.name} ({STUDENTS.filter((s) => s.hid === h.id).length} santri)</option>)}</select></label>
            <label className="sh-field">Tanggal<input value={dshort(TODAY)} readOnly /></label>
            <fieldset className="sh-field"><legend>Kategori</legend>
              <div className="sh-seg wrap">{CATEGORIES.map((c) => <button key={c} type="button" aria-pressed={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}</div>
            </fieldset>
            <button type="submit" className="sh-btn big" disabled={!cat}>Buka presensi</button>
            {leaves.some((l) => l.status === "disetujui" && l.date === TODAY) && <p className="sh-note">Santri dengan izin yang sudah disetujui hari ini akan otomatis tercatat izin.</p>}
          </form>
        )}
        <section className="sh-card">
          <h2>Riwayat</h2>
          <div className="sh-scroll">
            <table className="sh-table"><thead><tr><th>Tanggal</th><th>Kategori</th><th>Halaqah</th><th>Hadir</th><th>Izin</th><th>Alpha</th></tr></thead>
              <tbody>{history.slice(0, 8).map((s) => (
                <tr key={s.id} className="click" onClick={() => setViewId(s.id)}><td>{dshort(s.date)}</td><td>{s.cat}</td><td>{hName(s.hid)}</td><td>{s.recs.filter((r) => r.status === "hadir").length}</td><td>{s.recs.filter((r) => r.status === "izin").length}</td><td>{s.recs.filter((r) => r.status === "alpha").length}</td></tr>
              ))}</tbody></table>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="sh-page">
      <h1>Assalamu'alaikum, Ustadz Contoh</h1><p className="sh-muted green">Semoga hari Anda penuh berkah.</p>
      <button type="button" className={`sh-hero${openSess ? " busy" : ""}`} onClick={() => setPage("presensi")}>
        <span className="sh-hero-i">✓</span>
        <span><b>{openSess ? "Lanjutkan presensi" : "Buka presensi"}</b><small>{openSess ? `${openSess.cat} · ${hName(openSess.hid)} sedang berjalan` : "Pilih halaqah dan kategori"}</small></span>
      </button>
      {pendingLeaves > 0 && <div className="sh-card sh-notice"><p><b>{pendingLeaves} pengajuan izin</b> menunggu persetujuan.</p><button type="button" className="sh-btn sm" onClick={goAdmin}>Periksa (admin)</button></div>}
      <h2 className="sh-sec">Hari ini</h2>
      <div className="sh-stats">
        <Stat label="Presensi" value={today.length} />
        <Stat label="Hadir" value={today.reduce((n, s) => n + s.recs.filter((r) => r.status === "hadir").length, 0)} />
        <Stat label="Izin" value={today.reduce((n, s) => n + s.recs.filter((r) => r.status === "izin").length, 0)} />
        <Stat label="Alpha" value={today.reduce((n, s) => n + s.recs.filter((r) => r.status === "alpha").length, 0)} />
      </div>
      <div className="sh-grid2">
        <Mix t={t30} />
        <section className="sh-card"><h2>Presensi terakhir</h2>
          <ul className="sh-lines">{mine.filter((s) => !s.open).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4).map((s) => (
            <li key={s.id}><button type="button" onClick={() => { setPage("presensi"); setViewId(s.id); }}><b>{s.cat} · {dshort(s.date)}</b><small>{s.recs.filter((r) => r.status === "hadir").length} hadir · {s.recs.filter((r) => r.status === "izin").length} izin · {s.recs.filter((r) => r.status === "alpha").length} alpha</small></button></li>
          ))}</ul>
        </section>
      </div>
    </div>
  );
}
