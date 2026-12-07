import { useMemo, useRef, useState, type ReactNode } from "react";
import "@/styles/mibebi-demo.css";

/**
 * Playable replica of the Mibebi cashier app (Flutter). Layout, colours, copy and flows follow the real
 * screens: Dashboard -> Kasir (Produk / Keranjang / Antrian), Pesanan Online, Laporan Transaksi.
 * It is NOT the real app: no backend, no real data. Menu items and sales are illustrative.
 */

/* ---------- data ---------- */
interface Menu {
  id: string;
  nama: string;
  harga: number;
  kategori: string;
  emoji: string;
  /** Percentage discount (shows the green price box like the real app). */
  diskon?: number;
}
interface Line {
  id: string;
  qty: number;
}
type Metode = "tunai" | "qris";
interface Trx {
  id: string;
  nama: string;
  at: Date;
  metode: Metode;
  lines: Line[];
  voided: boolean;
}
type QStatus = "menunggu" | "siap" | "dipanggil" | "diserahkan";
interface QItem {
  id: string;
  number: string;
  nama: string;
  at: string;
  lines: Line[];
  status: QStatus;
}
type OStatus = "incoming" | "preparing" | "ready";
interface Online {
  id: string;
  table: string;
  nama: string;
  at: string;
  lines: Line[];
  status: OStatus;
}
type Screen = "dashboard" | "kasir" | "online" | "laporan";

const MENU0: Menu[] = [
  { id: "eks", nama: "Es Kopi Susu", harga: 18000, kategori: "Kopi", emoji: "🧋" },
  { id: "ame", nama: "Americano", harga: 15000, kategori: "Kopi", emoji: "☕" },
  { id: "lat", nama: "Latte", harga: 22000, kategori: "Kopi", emoji: "🥛" },
  { id: "cap", nama: "Cappuccino", harga: 22000, kategori: "Kopi", emoji: "☕" },
  { id: "mat", nama: "Matcha Latte", harga: 24000, kategori: "Non-Kopi", emoji: "🍵", diskon: 15 },
  { id: "teh", nama: "Teh Tarik", harga: 16000, kategori: "Non-Kopi", emoji: "🫖" },
  { id: "ngr", nama: "Nasi Goreng", harga: 28000, kategori: "Makanan", emoji: "🍛" },
  { id: "mgr", nama: "Mie Goreng", harga: 25000, kategori: "Makanan", emoji: "🍜" },
  { id: "rbk", nama: "Roti Bakar", harga: 18000, kategori: "Makanan", emoji: "🍞" },
  { id: "kfg", nama: "Kentang Goreng", harga: 17000, kategori: "Snack", emoji: "🍟" },
  { id: "pgg", nama: "Pisang Goreng", harga: 15000, kategori: "Snack", emoji: "🍌" },
  { id: "crs", nama: "Croissant", harga: 20000, kategori: "Snack", emoji: "🥐" },
];
const KATEGORI = ["Semua", "Kopi", "Non-Kopi", "Makanan", "Snack"];

const final = (m: Menu) => (m.diskon ? Math.round((m.harga * (100 - m.diskon)) / 100) : m.harga);
const rp = (n: number) => "Rp " + new Intl.NumberFormat("id-ID").format(n);
const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const two = (n: number) => String(n).padStart(2, "0");
const fmtDate = (d: Date) => `${two(d.getDate())} ${BULAN[d.getMonth()]} ${d.getFullYear()}, ${two(d.getHours())}:${two(d.getMinutes())}`;
const hhmm = (d: Date) => `${two(d.getHours())}:${two(d.getMinutes())}`;

const today = (h: number, m: number) => {
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
};
const seedTrx = (): Trx[] =>
  [
    ["Anonim", 8, 12, "tunai", [["ame", 2], ["crs", 1]]],
    ["Budi", 8, 47, "qris", [["eks", 3]]],
    ["Sari", 9, 20, "qris", [["lat", 1], ["rbk", 1]]],
    ["Anonim", 10, 5, "tunai", [["cap", 2], ["pgg", 1]]],
    ["Dewi", 11, 31, "qris", [["ngr", 2], ["teh", 2]]],
    ["Rizky", 12, 8, "qris", [["mgr", 2], ["eks", 2]]],
    ["Anonim", 12, 40, "tunai", [["ngr", 1], ["mat", 1]]],
    ["Agus", 13, 15, "qris", [["eks", 2], ["kfg", 1]]],
    ["Anonim", 14, 2, "tunai", [["lat", 2]]],
    ["Rina", 15, 26, "qris", [["mat", 2], ["crs", 2]]],
  ].map((r, i) => ({
    id: `T-${two(i + 1)}`,
    nama: r[0] as string,
    at: today(r[1] as number, r[2] as number),
    metode: r[3] as Metode,
    lines: (r[4] as [string, number][]).map(([id, qty]) => ({ id, qty })),
    voided: false,
  }));
const seedQueue = (): QItem[] => [
  { id: "q1", number: "A-01", nama: "Dewi", at: "11:35", lines: [{ id: "ngr", qty: 2 }, { id: "teh", qty: 2 }], status: "siap" },
  { id: "q2", number: "A-02", nama: "Rizky", at: "12:10", lines: [{ id: "mgr", qty: 2 }, { id: "eks", qty: 2 }], status: "menunggu" },
];
const seedOnline = (): Online[] => [
  { id: "o1", table: "4", nama: "Rina", at: "12:52", lines: [{ id: "lat", qty: 1 }, { id: "crs", qty: 1 }], status: "incoming" },
  { id: "o2", table: "2", nama: "Agus", at: "12:44", lines: [{ id: "eks", qty: 2 }, { id: "rbk", qty: 1 }], status: "preparing" },
  { id: "o3", table: "5", nama: "Dimas", at: "12:30", lines: [{ id: "ngr", qty: 2 }, { id: "teh", qty: 2 }], status: "ready" },
];

const GRID_CARDS: { icon: string; outlined?: boolean; title: string; sub: string; a: string; l: string; target?: Screen }[] = [
  { icon: "school", outlined: true, title: "Tutorial", sub: "Panduan fitur dan mulai cepat", a: "#0F766E", l: "#CCFBF1" },
  { icon: "restaurant_menu", title: "Menu", sub: "Kelola menu dan kategori", a: "#EA580C", l: "#FFE0CC" },
  { icon: "chat", title: "Pesan Hati", sub: "Pengaturan Pesan Penyemangat", a: "#6D28D9", l: "#EAD5FF" },
  { icon: "people_outline", title: "Reminder", sub: "Kirim reminder ke pelanggan", a: "#D97706", l: "#FFE8B3" },
  { icon: "web", title: "Website", sub: "Atur website toko", a: "#0EA5E9", l: "#D7F3FF" },
  { icon: "qr_code_2", title: "QR Meja", sub: "Generate & export QR tiap meja", a: "#0E7490", l: "#CCF4FF" },
  { icon: "local_offer", title: "Promo", sub: "Kelola diskon global", a: "#E11D48", l: "#FFD9E6" },
  { icon: "flash_on", title: "Last Bite", sub: "Kelola campaign dan stok cepat", a: "#DC2626", l: "#FFD3D8" },
  { icon: "people", title: "Pelanggan", sub: "Kelola data pelanggan", a: "#DB2777", l: "#FFD9EC" },
  { icon: "settings", title: "Toko", sub: "Ubah setting toko", a: "#7C3AED", l: "#E9D5FF" },
  { icon: "receipt", title: "Printer", sub: "Konfigurasi printer dan struk", a: "#475569", l: "#E2E8F0" },
  { icon: "badge", title: "Karyawan", sub: "Kelola data karyawan", a: "#0284C7", l: "#CFF2FF" },
  { icon: "analytics", title: "Laporan", sub: "Lihat laporan penjualan", a: "#2563EB", l: "#DCE8FF", target: "laporan" },
  { icon: "account_balance_wallet", title: "Bagi Hasil", sub: "Riwayat pembayaran admin", a: "#B45309", l: "#FFE7CC" },
  { icon: "share", title: "Referral", sub: "Kode referral dan statistik", a: "#4F46E5", l: "#DEE3FF" },
];

/* ---------- small pieces ---------- */
function I({ n, outlined, round, size }: { n: string; outlined?: boolean; round?: boolean; size?: number }) {
  const cls = outlined ? "material-icons-outlined" : round ? "material-icons-round" : "material-icons";
  return (
    <span className={`mi ${cls}`} aria-hidden="true" style={size ? { fontSize: size } : undefined}>
      {n}
    </span>
  );
}

function Dialog({ children, wide, onClose }: { children: ReactNode; wide?: boolean; onClose?: () => void }) {
  return (
    <div className="mb-scrim" onClick={onClose}>
      <div className={`mb-dialog ${wide ? "wide" : ""}`} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

/* ---------- app ---------- */
export default function MibebiDemo() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [tab, setTab] = useState(0);
  const [menu, setMenu] = useState<Menu[]>(MENU0);
  const [kategori, setKategori] = useState("Semua");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Line[]>([]);
  const [custType, setCustType] = useState<"registered" | "anonymous">("registered");
  const [buyer, setBuyer] = useState("Budi");
  const [phone, setPhone] = useState("81234567890");
  const [table, setTable] = useState("");
  const [trxs, setTrxs] = useState<Trx[]>(seedTrx);
  const [queue, setQueue] = useState<QItem[]>(seedQueue);
  const [online, setOnline] = useState<Online[]>(seedOnline);
  const [onlineTab, setOnlineTab] = useState(0);
  const [onlineQuery, setOnlineQuery] = useState("");
  const [gridQuery, setGridQuery] = useState("");
  const [seq, setSeq] = useState(3);

  const [dlg, setDlg] = useState<
    | null
    | { k: "pay" }
    | { k: "success"; trx: Trx; paid: number }
    | { k: "delete"; menu: Menu }
    | { k: "cancel" }
    | { k: "online"; order: Online }
    | { k: "load"; order: Online }
    | { k: "trx"; id: string }
    | { k: "void"; id: string }
  >(null);
  const [cash, setCash] = useState(0);
  const [snackMsg, setSnackMsg] = useState<{ text: string; color?: string } | null>(null);
  const snackTimer = useRef<number | undefined>(undefined);

  const [sortBy, setSortBy] = useState("Tanggal");
  const [desc, setDesc] = useState(true);
  const [metodeFilter, setMetodeFilter] = useState("Semua");
  const [page, setPage] = useState(0);

  const byId = useMemo(() => new Map(menu.map((m) => [m.id, m])), [menu]);
  const byId0 = useMemo(() => new Map(MENU0.map((m) => [m.id, m])), []);
  const info = (id: string) => byId.get(id) ?? byId0.get(id);
  const price = (id: string) => {
    const m = info(id);
    return m ? final(m) : 0;
  };
  const sum = (lines: Line[]) => lines.reduce((s, l) => s + price(l.id) * l.qty, 0);
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = sum(cart);

  const snack = (text: string, color?: string) => {
    setSnackMsg({ text, color });
    window.clearTimeout(snackTimer.current);
    snackTimer.current = window.setTimeout(() => setSnackMsg(null), 2400);
  };
  const demoOnly = (what: string) => snack(`${what} tidak tersedia di demo.`);

  const addToCart = (id: string, d = 1) =>
    setCart((c) => {
      const has = c.find((l) => l.id === id);
      if (!has) return d > 0 ? [...c, { id, qty: d }] : c;
      return c.map((l) => (l.id === id ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0);
    });
  const setQty = (id: string, n: number) =>
    setCart((c) => (n <= 0 ? c.filter((l) => l.id !== id) : c.map((l) => (l.id === id ? { ...l, qty: n } : l))));

  const reportTrx = trxs.filter((t) => !t.voided);
  const revenue = reportTrx.reduce((s, t) => s + sum(t.lines), 0);
  const topMenus = useMemo(() => {
    const q = new Map<string, number>();
    reportTrx.forEach((t) => t.lines.forEach((l) => q.set(l.id, (q.get(l.id) ?? 0) + l.qty)));
    return [...q.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trxs]);
  const pendingOnline = online.filter((o) => o.status === "incoming").length;
  const activeQueue = queue.filter((q) => q.status !== "diserahkan");

  const canProceed = cartCount > 0 && (custType === "anonymous" || buyer.trim().length > 0);
  const quick = (() => {
    const t = subtotal;
    const set = [t, Math.ceil(t / 10000) * 10000, Math.ceil(t / 50000) * 50000, Math.ceil(t / 100000) * 100000];
    return set.filter((v, i, a) => v > 0 && a.indexOf(v) === i).slice(0, 4);
  })();

  const pay = (metode: Metode) => {
    const id = `T-${two(trxs.length + 1)}`;
    const trx: Trx = {
      id,
      nama: custType === "anonymous" ? "Anonim" : buyer.trim() || "Anonim",
      at: new Date(),
      metode,
      lines: cart,
      voided: false,
    };
    const paid = metode === "tunai" ? cash : subtotal;
    setTrxs((t) => [trx, ...t]);
    setQueue((q) => [
      ...q,
      { id: `q${seq}`, number: `A-${two(seq)}`, nama: trx.nama, at: hhmm(trx.at), lines: cart, status: "menunggu" },
    ]);
    setSeq((s) => s + 1);
    setDlg({ k: "success", trx, paid });
  };
  const finishSuccess = () => {
    setCart([]);
    setTable("");
    setCash(0);
    setDlg(null);
    setTab(2);
  };

  const reset = () => {
    setScreen("dashboard");
    setTab(0);
    setMenu(MENU0);
    setCart([]);
    setTrxs(seedTrx());
    setQueue(seedQueue());
    setOnline(seedOnline());
    setSeq(3);
    setDlg(null);
    setKategori("Semua");
    setQuery("");
    snack("Demo di-reset");
  };

  /* ----- screens ----- */
  const appBar = (title: string, actions?: ReactNode, bottom?: ReactNode) => (
    <header className="mb-appbar">
      <div className="mb-appbar-row">
        <button type="button" className="mb-iconbtn" aria-label="Kembali" onClick={() => setScreen("dashboard")}>
          <I n="arrow_back" />
        </button>
        <h1>{title}</h1>
        <div className="mb-actions">{actions}</div>
      </div>
      {bottom}
    </header>
  );

  const dashboard = (
    <div className="mb-scr">
      <header className="mb-appbar grad">
        <div className="mb-appbar-row home">
          <div className="mb-logobox"><img src="/demo/mibebi/logo.webp" alt="" width={28} height={28} /></div>
          <div className="mb-who">
            <small>Selamat datang, Pengguna Demo!</small>
            <b><I n="store" size={14} /> Mibebi Demo Cafe</b>
          </div>
          <button type="button" className="mb-tint" aria-label="Customer Support" onClick={() => demoOnly("Customer Support")}>
            <I n="support_agent" round size={20} />
          </button>
          <button type="button" className="mb-tint err" aria-label="Keluar" onClick={reset}>
            <I n="logout" size={20} />
          </button>
        </div>
      </header>
      <div className="mb-body pad">
        <button type="button" className="mb-hero kasir" onClick={() => { setScreen("kasir"); setTab(0); }}>
          <span className="mb-hero-ico"><I n="point_of_sale" size={32} /></span>
          <strong>Kasir</strong>
          <span className="mb-hero-sub">Kelola transaksi dan kasir</span>
          <span className="mb-pill">MULAI TRANSAKSI <I n="arrow_forward" size={16} /></span>
        </button>
        <button type="button" className="mb-hero pesanan" onClick={() => setScreen("online")}>
          <span className="mb-hero-ico">
            <I n="shopping_cart" size={32} />
            {pendingOnline > 0 && <em className="mb-count">{pendingOnline}</em>}
          </span>
          <strong>PESANAN</strong>
          <span className="mb-hero-sub">Kelola pesanan dari web</span>
          <span className="mb-pill">KELOLA PESANAN <I n="arrow_forward" size={16} /></span>
        </button>

        <button type="button" className="mb-today" onClick={() => setScreen("laporan")}>
          <span className="mb-today-in">
            <I n="trending_up" size={24} />
            <span className="mb-today-txt">
              <small>Hari Ini</small>
              <b>{reportTrx.length} transaksi • {rp(revenue)}</b>
            </span>
            <span className="mb-datebadge">{new Date().getDate()}/{new Date().getMonth() + 1}</span>
          </span>
        </button>

        <h2 className="mb-h3">Menu Terlaris</h2>
        <div className="mb-toplist">
          {topMenus.map(([id, q], i) => (
            <div key={id}>
              <div className="mb-toprow">
                <span className="mb-rank">{i + 1}</span>
                <span className="mb-topname"><b>{info(id)?.nama}</b><small>{q} terjual</small></span>
                <span className="mb-toptag">{rp(price(id) * q)}</span>
              </div>
              {i < topMenus.length - 1 && <hr />}
            </div>
          ))}
        </div>

        <h2 className="mb-h3 menu-lain">Menu Lainnya</h2>
        <label className="mb-search12">
          <I n="search" />
          <input value={gridQuery} onChange={(e) => setGridQuery(e.target.value)} placeholder="Cari menu kartu..." />
          {gridQuery && <button type="button" aria-label="Hapus pencarian" onClick={() => setGridQuery("")}><I n="clear" /></button>}
        </label>
        {(() => {
          const q = gridQuery.trim().toLowerCase();
          const items = GRID_CARDS.filter((c) => !q || c.title.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q));
          if (items.length === 0)
            return (
              <div className="mb-emptybox">
                <I n="search_off" size={40} />
                <b>Tidak ada menu yang cocok</b>
                <small>Coba kata kunci lain untuk "{gridQuery}"</small>
              </div>
            );
          return (
            <div className="mb-cards">
              {items.map((c) => (
                <button
                  key={c.title}
                  type="button"
                  className="mb-mcard"
                  style={{ ["--a" as string]: c.a, ["--l" as string]: c.l }}
                  onClick={() => (c.target ? setScreen(c.target) : demoOnly(`Menu ${c.title}`))}
                >
                  <span className="mb-mcard-ico"><I n={c.icon} outlined={c.outlined} size={28} /></span>
                  <b>{c.title}</b>
                  <small>{c.sub}</small>
                </button>
              ))}
            </div>
          );
        })()}
      </div>
    </div>
  );

  const filteredMenu = menu.filter(
    (m) => (kategori === "Semua" || m.kategori === kategori) && m.nama.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const produkTab = (
    <div className="mb-tabbody produk">
      <div className="mb-pad16 first">
        <div className="mb-outlined">
          <label htmlFor="mb-kat">Filter Kategori</label>
          <select id="mb-kat" value={kategori} onChange={(e) => setKategori(e.target.value)}>
            {KATEGORI.map((k) => <option key={k}>{k}</option>)}
          </select>
          <I n="arrow_drop_down" />
        </div>
      </div>
      <div className="mb-pad16">
        <label className="mb-search8">
          <I n="search" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari produk..." />
          {query && <button type="button" aria-label="Hapus" onClick={() => setQuery("")}><I n="clear" /></button>}
        </label>
      </div>
      <div className="mb-pgrid">
        {filteredMenu.length === 0 && <p className="mb-nodata">Tidak ada produk</p>}
        {filteredMenu.map((m) => {
          const q = cart.find((l) => l.id === m.id)?.qty ?? 0;
          return (
            <div key={m.id} className="mb-pcard">
              <div className="mb-thumbwrap"><div className="mb-thumb"><span aria-hidden="true">{m.emoji}</span></div></div>
              <div className="mb-pmeta">
                <div className="mb-ptitle">{m.nama}</div>
                {m.diskon ? (
                  <div className="mb-price disc">
                    <div><b>{rp(final(m))}</b><i>-{m.diskon}%</i></div>
                    <s>{rp(m.harga)}</s>
                  </div>
                ) : (
                  <div className="mb-price"><b>{rp(m.harga)}</b></div>
                )}
              </div>
              <button type="button" className="mb-pilih" onClick={() => addToCart(m.id)}>Pilih</button>
              <button type="button" className="mb-del" aria-label={`Hapus ${m.nama}`} onClick={() => setDlg({ k: "delete", menu: m })}>
                <I n="close" size={14} />
              </button>
              {q > 0 && <span className="mb-qbadge">{q}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );

  const keranjangTab = (
    <div className="mb-tabbody keranjang">
      {cart.length === 0 ? (
        <div className="mb-emptycart">
          <I n="shopping_cart_outlined" size={64} />
          <span>Keranjang kosong</span>
        </div>
      ) : (
        <div className="mb-cartscroll">
          {cart.map((l) => {
            const m = info(l.id);
            if (!m) return null;
            return (
              <div key={l.id} className="mb-citem">
                <div className="mb-citem-top">
                  <div className="mb-citem-name">
                    <b>{m.nama}</b>
                    <span>
                      {m.diskon ? <><em className="g">{rp(final(m))}</em><i className="pct">-{m.diskon}%</i></> : rp(m.harga)}
                    </span>
                  </div>
                  <b className="mb-citem-total">{rp(final(m) * l.qty)}</b>
                </div>
                <div className="mb-citem-ctl">
                  <button type="button" className="mb-rnd red" aria-label={`Kurangi ${m.nama}`} onClick={() => addToCart(l.id, -1)}>
                    <I n="remove_circle_outline" />
                  </button>
                  <input
                    className="mb-qtyin"
                    inputMode="numeric"
                    aria-label={`Jumlah ${m.nama}`}
                    value={l.qty}
                    onChange={(e) => setQty(l.id, Number(e.target.value.replace(/\D/g, "")) || 0)}
                  />
                  <button type="button" className="mb-rnd green" aria-label={`Tambah ${m.nama}`} onClick={() => addToCart(l.id, 1)}>
                    <I n="add_circle_outline" />
                  </button>
                  <button type="button" className="mb-rnd red del" aria-label={`Hapus ${m.nama}`} onClick={() => setQty(l.id, 0)}>
                    <I n="delete_outline" />
                  </button>
                </div>
              </div>
            );
          })}

          <div className="mb-custbox">
            <b>Tipe Pelanggan</b>
            <small>Pilih jenis pelanggan untuk transaksi ini</small>
            <div className="mb-custopts">
              <button type="button" className={custType === "registered" ? "on blue" : ""} onClick={() => setCustType("registered")}>
                <I n="person" size={20} /><span>Terdaftar</span><small>Pelanggan dengan data lengkap</small>
              </button>
              <button type="button" className={custType === "anonymous" ? "on grey" : ""} onClick={() => setCustType("anonymous")}>
                <I n="visibility_off" size={20} /><span>Anonim</span><small>Pelanggan tanpa data</small>
              </button>
            </div>
          </div>

          {custType === "registered" && (
            <>
              <label className="mb-tf"><span>Nama Pembeli</span><input value={buyer} onChange={(e) => setBuyer(e.target.value)} /></label>
              <label className="mb-tf">
                <span>No. HP Pembeli</span>
                <div className="mb-prefix"><i>+62</i><input inputMode="numeric" value={phone} placeholder="82253503356" onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} /></div>
                <small>Prefix +62 otomatis. Contoh: 82253503356</small>
              </label>
            </>
          )}
          <label className="mb-tf">
            <span>Nomor Meja</span>
            <div className="mb-prefix icon"><I n="table_restaurant" /><input value={table} placeholder="Contoh: A1, B2, Meja 5" onChange={(e) => setTable(e.target.value)} /></div>
          </label>

          <div className="mb-sumbox"><div><span>Subtotal:</span><b>{rp(subtotal)}</b></div></div>
          <div className="mb-totalbox"><span>Total:</span><b>{rp(subtotal)}</b></div>

          <div className="mb-btnrow">
            <button type="button" className="mb-btn orange" disabled={!canProceed} onClick={() => demoOnly("Open Bill")}>
              <I n="receipt_long" /> Pesan
            </button>
            <button type="button" className="mb-btn green" disabled={!canProceed} onClick={() => { setCash(0); setDlg({ k: "pay" }); }}>
              <I n="payment" /> {custType === "anonymous" ? "Bayar (Anonim)" : "Bayar"}
            </button>
          </div>
          {custType === "anonymous" && (
            <div className="mb-info orange"><I n="info_outline" size={16} /> Transaksi akan disimpan sebagai pelanggan anonim</div>
          )}
        </div>
      )}
    </div>
  );

  const statusColor = (s: QStatus) => (s === "siap" ? "#4CAF50" : s === "dipanggil" ? "#2196F3" : s === "diserahkan" ? "#9E9E9E" : "#FF9800");
  const statusLabel = (s: QStatus) => ({ menunggu: "Menunggu", siap: "Siap", dipanggil: "Dipanggil", diserahkan: "Diserahkan" })[s];
  const setQ = (id: string, status: QStatus) => setQueue((q) => q.map((x) => (x.id === id ? { ...x, status } : x)));

  const antrianTab = (
    <div className="mb-tabbody antrian">
      <div className="mb-antrian-head">
        <b>Antrian serah-terima ({activeQueue.length})</b>
        <button type="button" className="mb-iconbtn dark" aria-label="Muat ulang" onClick={() => snack("Antrian dimuat ulang")}><I n="refresh" /></button>
      </div>
      {activeQueue.length === 0 ? (
        <div className="mb-emptycart">
          <I n="check_circle_outline" size={48} />
          <span>Belum ada antrian aktif</span>
          <small>Pesanan baru masuk di sini setelah dibayar</small>
        </div>
      ) : (
        <div className="mb-qlist">
          {activeQueue.map((it) => (
            <article key={it.id} className="mb-qcard" style={{ borderColor: statusColor(it.status) + "59" }}>
              <div className="mb-qtop">
                <span className="mb-qnum" style={{ background: statusColor(it.status) }}>{it.number}</span>
                <span className="mb-qwho"><b>{it.nama}</b><small>{it.at}</small></span>
                <span className="mb-qstat" style={{ background: statusColor(it.status) + "26", color: statusColor(it.status) }}>{statusLabel(it.status)}</span>
              </div>
              <p>{it.lines.map((l) => `${l.qty}× ${info(l.id)?.nama}`).join(", ")}</p>
              <div className="mb-qact">
                {it.status === "menunggu" && (
                  <button type="button" className="mb-btn sm primary" onClick={() => setQ(it.id, "siap")}>Tandai Siap</button>
                )}
                {(it.status === "siap" || it.status === "dipanggil") && (
                  <>
                    <button type="button" className="mb-btn sm outline" onClick={() => { setQ(it.id, "dipanggil"); snack("Membuka WhatsApp (simulasi)", "#F59E0B"); }}>
                      <I n="chat" size={18} /> Call WA
                    </button>
                    <button type="button" className="mb-btn sm primary" onClick={() => setQ(it.id, "diserahkan")}>Diserahkan</button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );

  const kasir = (
    <div className="mb-scr kasirscr">
      <header className="mb-appbar flat">
        <div className="mb-appbar-row">
          <button type="button" className="mb-iconbtn" aria-label="Kembali" onClick={() => setScreen("dashboard")}><I n="arrow_back" /></button>
          <h1>Kasir</h1>
          <div className="mb-actions">
            <button type="button" className="mb-iconbtn" aria-label="Upload Menu" onClick={() => demoOnly("Upload Menu")}><I n="photo_camera" outlined /></button>
            <button type="button" className="mb-iconbtn" aria-label="Tambah Produk" onClick={() => demoOnly("Tambah Produk")}><I n="add_box" outlined /></button>
            {cartCount > 0 && (
              <button type="button" className="mb-iconbtn" aria-label="Batal Transaksi" title="Batal Transaksi" onClick={() => setDlg({ k: "cancel" })}><I n="cancel" /></button>
            )}
          </div>
        </div>
      </header>
      <div className="mb-body grey">{tab === 0 ? produkTab : tab === 1 ? keranjangTab : antrianTab}</div>
      <nav className="mb-bnav" aria-label="Navigasi kasir">
        <button type="button" className={tab === 0 ? "on" : ""} onClick={() => setTab(0)}><I n="storefront" /><span>Produk</span></button>
        <button type="button" className={tab === 1 ? "on" : ""} onClick={() => setTab(1)}>
          <span className="mb-bico"><I n="shopping_cart" />{cartCount > 0 && <em>{cartCount}</em>}</span><span>Keranjang</span>
        </button>
        <button type="button" className={tab === 2 ? "on" : ""} onClick={() => setTab(2)}>
          <span className="mb-bico"><I n="queue" />{activeQueue.length > 0 && <em>{activeQueue.length}</em>}</span><span>Antrian</span>
        </button>
      </nav>
    </div>
  );

  const oq = onlineQuery.trim().toLowerCase();
  const onlineVisible = online.filter((o) => !oq || o.nama.toLowerCase().includes(oq) || `meja ${o.table}`.includes(oq));
  const setO = (id: string, status: OStatus) => setOnline((os) => os.map((o) => (o.id === id ? { ...o, status } : o)));

  const onlineScreen = (
    <div className="mb-scr">
      <header className="mb-appbar flat">
        <div className="mb-appbar-row">
          <button type="button" className="mb-iconbtn" aria-label="Kembali" onClick={() => setScreen("dashboard")}><I n="arrow_back" /></button>
          <h1>Pesanan Online</h1>
          <div className="mb-actions" />
        </div>
        <div className="mb-tabbar" role="tablist">
          {["Pesanan", "Pickup Code"].map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={onlineTab === i} className={onlineTab === i ? "on" : ""} onClick={() => setOnlineTab(i)}>
              <I n={i === 0 ? "receipt_long" : "qr_code"} size={14} /> {t}
            </button>
          ))}
        </div>
      </header>
      <div className="mb-body">
        {onlineTab === 0 ? (
          <div className="mb-pad16 olist">
            <label className="mb-search12 solid">
              <I n="search" />
              <input value={onlineQuery} onChange={(e) => setOnlineQuery(e.target.value)} placeholder="Cari pesanan..." />
              {onlineQuery && <button type="button" aria-label="Hapus" onClick={() => setOnlineQuery("")}><I n="clear" /></button>}
            </label>
            {onlineVisible.length === 0 ? (
              <div className="mb-emptycart">
                <I n="inbox" size={64} />
                <b>Tidak Ada Pesanan</b>
                <small>Pesanan QR Meja akan tampil di sini</small>
                <button type="button" className="mb-btn sm primary" onClick={() => { setOnline(seedOnline()); snack("Data telah diperbarui!", "#10B981"); }}>Refresh</button>
              </div>
            ) : (
              onlineVisible.map((o) =>
                o.status === "ready" ? (
                  <button key={o.id} type="button" className="mb-ocard ready" onClick={() => { snack(`Proses pembayaran untuk Meja ${o.table}`, "#10B981"); setDlg({ k: "load", order: o }); }}>
                    <span className="mb-oico"><I n="payments" /></span>
                    <span className="mb-otxt"><b>Meja {o.table}</b><small>{o.nama}</small><small><I n="access_time" size={12} /> {o.at}</small></span>
                    <span className="mb-ochip" style={{ background: "#10B981" }}>Siap Bayar</span>
                    <b className="mb-oprice">{rp(sum(o.lines))}</b>
                  </button>
                ) : (
                  <button key={o.id} type="button" className="mb-ocard" style={{ ["--c" as string]: o.status === "incoming" ? "#F59E0B" : "#10B981" }} onClick={() => setDlg({ k: "online", order: o })}>
                    <span className="mb-oico solid"><I n={o.status === "incoming" ? "inbox" : "local_dining"} /></span>
                    <span className="mb-otxt"><b>Meja {o.table}</b><small>{o.nama}</small><small><I n="access_time" size={12} /> {o.at}</small></span>
                    <span className="mb-ochip" style={{ background: o.status === "incoming" ? "#F59E0B" : "#10B981" }}>{o.status === "incoming" ? "Masuk" : "Disiapkan"}</span>
                    <b className="mb-oprice">{rp(sum(o.lines))}</b>
                    <span className="mb-otap"><I n="touch_app" size={14} /> Tap untuk melihat detail</span>
                  </button>
                ),
              )
            )}
          </div>
        ) : (
          <div className="mb-emptycart pad">
            <I n="qr_code_2" size={64} />
            <b>Tidak Ada Pickup Code</b>
            <small>Tidak ada order pickup yang aktif</small>
            <button type="button" className="mb-btn sm primary" onClick={() => snack("Data telah diperbarui!", "#10B981")}>Refresh</button>
          </div>
        )}
      </div>
      <button type="button" className="mb-fab" aria-label="Muat ulang" onClick={() => { setOnline(seedOnline()); snack("Data telah diperbarui!", "#10B981"); }}>
        <I n="refresh" />
      </button>
    </div>
  );

  const PAGE = 6;
  const listed = (() => {
    let l = trxs.filter((t) => metodeFilter === "Semua" || t.metode === metodeFilter.toLowerCase());
    l = [...l].sort((a, b) => {
      const v =
        sortBy === "Tanggal" ? a.at.getTime() - b.at.getTime()
        : sortBy === "Pembelian Terbanyak" ? sum(a.lines) - sum(b.lines)
        : a.metode.localeCompare(b.metode);
      return desc ? -v : v;
    });
    return l;
  })();
  const pages = Math.max(1, Math.ceil(listed.length / PAGE));
  const curPage = Math.min(page, pages - 1);

  const laporan = (
    <div className="mb-scr">
      {appBar(
        "Laporan Transaksi",
        <>
          <button type="button" className="mb-iconbtn" aria-label="Galeri Bukti QRIS" onClick={() => demoOnly("Galeri Bukti QRIS")}><I n="photo_library" /></button>
          <button type="button" className="mb-textbtn" onClick={() => demoOnly("Filter tanggal")}><I n="date_range" /> Filter</button>
        </>,
      )}
      <div className="mb-body">
        <div className="mb-rep">
          <div className="mb-sumcards">
            <div className="mb-scard blue">
              <I n="receipt_long" size={22} /><small>Total Transaksi</small><b>{reportTrx.length}</b><span>Jumlah transaksi pada periode</span>
            </div>
            <div className="mb-scard green">
              <I n="attach_money" size={22} /><small>Pendapatan</small><b>{rp(revenue)}</b><span>Total pendapatan periode</span>
            </div>
          </div>
          <div className="mb-filterbox">
            <div className="mb-daterow"><I n="calendar_today" size={18} /><span>Semua Periode</span></div>
            <div className="mb-frow">
              <div className="mb-outlined sm">
                <label htmlFor="mb-sort">Urutkan</label>
                <select id="mb-sort" value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(0); }}>
                  <option>Tanggal</option><option>Pembelian Terbanyak</option><option>Metode Pembayaran</option>
                </select>
              </div>
              <button type="button" className="mb-textbtn dark" onClick={() => setDesc((d) => !d)}>
                <I n={desc ? "arrow_downward" : "arrow_upward"} size={18} /> {desc ? "Menurun" : "Menaik"}
              </button>
            </div>
            <div className="mb-outlined sm">
              <label htmlFor="mb-met">Metode</label>
              <select id="mb-met" value={metodeFilter} onChange={(e) => { setMetodeFilter(e.target.value); setPage(0); }}>
                <option>Semua</option><option>Tunai</option><option>QRIS</option>
              </select>
            </div>
          </div>
          {listed.slice(curPage * PAGE, curPage * PAGE + PAGE).map((t) => (
            <button key={t.id} type="button" className="mb-tcard" onClick={() => setDlg({ k: "trx", id: t.id })}>
              <span className="mb-avatar"><I n="receipt" /></span>
              <span className="mb-tbody">
                <span className="mb-trow"><b>{t.nama}</b><i className={t.voided ? "void" : t.metode}>{t.voided ? "VOID" : t.metode === "qris" ? "QRIS" : "Tunai"}</i></span>
                <span className="mb-tline">Total: {rp(sum(t.lines))}</span>
                <small>Metode: {t.metode === "qris" ? "QRIS" : "Tunai"}</small>
                <small>{fmtDate(t.at)}</small>
              </span>
            </button>
          ))}
          <div className="mb-pager">
            <button type="button" className="mb-textbtn dark" disabled={curPage === 0} onClick={() => setPage(curPage - 1)}><I n="chevron_left" /> Sebelumnya</button>
            <button type="button" className="mb-textbtn dark" disabled={curPage >= pages - 1} onClick={() => setPage(curPage + 1)}>Berikutnya <I n="chevron_right" /></button>
          </div>
        </div>
      </div>
    </div>
  );

  /* ----- dialogs ----- */
  const renderDialog = () => {
    if (!dlg) return null;
    if (dlg.k === "pay") {
      const short = cash < subtotal;
      return (
        <Dialog wide onClose={() => setDlg(null)}>
          <div className="mb-dtitle">
            <span className="mb-dtico"><I n="payments" outlined size={22} /></span>
            <b>Pembayaran</b>
          </div>
          <div className="mb-paysum">
            <div className="mb-sumrow"><span>Subtotal</span><b>{rp(subtotal)}</b></div>
            <hr />
            <div className="mb-sumtotal"><b>TOTAL</b><strong>{rp(subtotal)}</strong></div>
          </div>
          <label className="mb-amount">
            <span>Uang diterima</span>
            <div><i>Rp </i><input inputMode="numeric" autoFocus value={cash ? String(cash) : ""} placeholder="0" onChange={(e) => setCash(Number(e.target.value.replace(/\D/g, "")) || 0)} /></div>
          </label>
          <div className="mb-qa">
            {quick.map((v, i) => (
              <button key={v} type="button" onClick={() => setCash(v)}>{i === 0 ? "Uang pas" : rp(v)}</button>
            ))}
          </div>
          {cash > 0 && (
            <div className={`mb-change ${short ? "short" : "ok"}`}>
              <I n={short ? "error_outline" : "check_circle_outline"} size={20} />
              <span>{short ? "Kurang" : "Kembalian"}</span>
              <b>{rp(Math.abs(cash - subtotal))}</b>
            </div>
          )}
          <button type="button" className="mb-btn primary block" disabled={short} onClick={() => pay("tunai")}>
            {short ? "Masukkan uang diterima" : "Bayar Tunai"}
          </button>
          <button type="button" className="mb-btn outline block" onClick={() => pay("qris")}>
            <I n="qr_code_2" size={20} /> Dibayar QRIS
          </button>
          <button type="button" className="mb-textlink" onClick={() => setDlg(null)}>Batal</button>
        </Dialog>
      );
    }
    if (dlg.k === "success") {
      const { trx, paid } = dlg;
      const total = sum(trx.lines);
      return (
        <Dialog wide>
          <div className="mb-sbox">
            <b className="blue"><I n="receipt_long" size={18} /> Ringkasan Pesanan</b>
            {trx.nama === "Anonim" ? (
              <span className="mb-grey"><I n="visibility_off" size={16} /> Pelanggan Anonim</span>
            ) : (
              <span>Pelanggan: {trx.nama}</span>
            )}
          </div>
          <b className="mb-dl">Daftar Belanja:</b>
          <div className="mb-shop">
            {trx.lines.map((l) => (
              <div key={l.id}><b>{info(l.id)?.nama}</b><span>{l.qty} x {rp(price(l.id) * l.qty)}</span></div>
            ))}
          </div>
          <div className="mb-ssum">
            <div className="tot"><b>TOTAL:</b><strong>{rp(total)}</strong></div>
            {trx.metode === "tunai" ? (
              <>
                <div><span>Dibayar:</span><b className="blue">{rp(paid)}</b></div>
                <div><span>Kembalian:</span><b className="green">{rp(paid - total)}</b></div>
              </>
            ) : (
              <div><span>Metode:</span><b className="blue">QRIS</b></div>
            )}
          </div>
          <button type="button" className="mb-btn orange700 block" onClick={() => snack("Printer Bluetooth tidak tersedia di demo")}><I n="print" /> Cetak Struk</button>
          <button type="button" className="mb-btn green700 block" onClick={() => demoOnly("Kirim ke WhatsApp")}><I n="chat_bubble" /> Kirim ke WhatsApp</button>
          <button type="button" className="mb-btn primary block" onClick={finishSuccess}><I n="check_circle" /> Selesai</button>
        </Dialog>
      );
    }
    if (dlg.k === "delete") {
      const m = dlg.menu;
      return (
        <Dialog onClose={() => setDlg(null)}>
          <h3 className="mb-dh">Konfirmasi Hapus</h3>
          <p>Apakah Anda yakin ingin menghapus produk "{m.nama}"?</p>
          <div className="mb-dact">
            <button type="button" className="mb-textlink inline" onClick={() => setDlg(null)}>Batal</button>
            <button type="button" className="mb-btn red sm" onClick={() => { setMenu((x) => x.filter((i) => i.id !== m.id)); setCart((c) => c.filter((l) => l.id !== m.id)); setDlg(null); }}>Ya, Hapus</button>
          </div>
        </Dialog>
      );
    }
    if (dlg.k === "cancel") {
      return (
        <Dialog onClose={() => setDlg(null)}>
          <h3 className="mb-dh">Batal Transaksi</h3>
          <p>Semua item di keranjang akan dihapus. Lanjutkan?</p>
          <div className="mb-dact">
            <button type="button" className="mb-textlink inline" onClick={() => setDlg(null)}>Tidak</button>
            <button type="button" className="mb-btn red sm" onClick={() => { setCart([]); setDlg(null); setTab(0); }}>Ya, Batal Transaksi</button>
          </div>
        </Dialog>
      );
    }
    if (dlg.k === "online") {
      const o = dlg.order;
      return (
        <Dialog onClose={() => setDlg(null)}>
          <h3 className="mb-dh">Meja {o.table} · {o.nama}</h3>
          <ul className="mb-dlist">
            {o.lines.map((l) => <li key={l.id}><span>{l.qty}× {info(l.id)?.nama}</span><b>{rp(price(l.id) * l.qty)}</b></li>)}
          </ul>
          <div className="mb-sumtotal pad"><b>Total</b><strong>{rp(sum(o.lines))}</strong></div>
          <div className="mb-dact">
            <button type="button" className="mb-textlink inline" onClick={() => setDlg(null)}>Tutup</button>
            <button
              type="button"
              className="mb-btn primary sm"
              onClick={() => {
                setO(o.id, o.status === "incoming" ? "preparing" : "ready");
                snack(o.status === "incoming" ? "Pesanan telah diperbarui!" : "Pesanan siap dibayar", "#10B981");
                setDlg(null);
              }}
            >
              {o.status === "incoming" ? "Siapkan Pesanan" : "Tandai Siap Bayar"}
            </button>
          </div>
        </Dialog>
      );
    }
    if (dlg.k === "load") {
      const o = dlg.order;
      return (
        <Dialog onClose={() => setDlg(null)}>
          <h3 className="mb-dh">Proses Pembayaran</h3>
          <p>Pesanan Meja {o.table} ({o.nama}) akan dimuat ke keranjang untuk dibayar.</p>
          <ul className="mb-dlist">
            {o.lines.map((l) => <li key={l.id}><span>{l.qty}× {info(l.id)?.nama}</span><b>{rp(price(l.id) * l.qty)}</b></li>)}
          </ul>
          <div className="mb-dact">
            <button type="button" className="mb-textlink inline" onClick={() => setDlg(null)}>Batal</button>
            <button
              type="button"
              className="mb-btn primary sm"
              onClick={() => {
                setCart(o.lines);
                setBuyer(o.nama);
                setCustType("registered");
                setTable(`Meja ${o.table}`);
                setOnline((os) => os.filter((x) => x.id !== o.id));
                setDlg(null);
                setScreen("kasir");
                setTab(1);
              }}
            >
              Muat ke Keranjang
            </button>
          </div>
        </Dialog>
      );
    }
    if (dlg.k === "trx" || dlg.k === "void") {
      const t = trxs.find((x) => x.id === dlg.id);
      if (!t) return null;
      if (dlg.k === "void")
        return (
          <Dialog onClose={() => setDlg(null)}>
            <h3 className="mb-dh">Batalkan Transaksi?</h3>
            <p>Transaksi {t.id} atas nama {t.nama} akan ditandai VOID dan tidak dihitung di laporan.</p>
            <div className="mb-dact">
              <button type="button" className="mb-textlink inline" onClick={() => setDlg({ k: "trx", id: t.id })}>Batal</button>
              <button type="button" className="mb-btn red sm" onClick={() => { setTrxs((x) => x.map((i) => (i.id === t.id ? { ...i, voided: true } : i))); setDlg(null); snack("Transaksi dibatalkan", "#10B981"); }}>Ya, Batalkan</button>
            </div>
          </Dialog>
        );
      return (
        <Dialog wide onClose={() => setDlg(null)}>
          <h3 className="mb-dh">Detail Transaksi</h3>
          {t.voided && <b className="mb-voidtag">DIBATALKAN</b>}
          <div className="mb-meta">
            <div><span>Pembeli</span><b>{t.nama}</b></div>
            <div><span>Tanggal</span><b>{fmtDate(t.at)}</b></div>
            <div><span>Metode</span><b>{t.metode === "qris" ? "QRIS" : "Tunai"}</b></div>
          </div>
          <ul className="mb-dlist">
            {t.lines.map((l) => <li key={l.id}><span>{l.qty}× {info(l.id)?.nama}</span><b>{rp(price(l.id) * l.qty)}</b></li>)}
          </ul>
          <div className="mb-sumrow"><span>Subtotal:</span><b>{rp(sum(t.lines))}</b></div>
          <div className="mb-sumtotal pad"><b>Total</b><strong>{rp(sum(t.lines))}</strong></div>
          <div className="mb-dact">
            {!t.voided && (
              <button type="button" className="mb-textlink inline red" onClick={() => setDlg({ k: "void", id: t.id })}><I n="cancel" size={18} /> Batalkan Transaksi</button>
            )}
            <button type="button" className="mb-textlink inline" onClick={() => setDlg(null)}>Tutup</button>
          </div>
        </Dialog>
      );
    }
    return null;
  };

  return (
    <div className="mb-root">
      <div className="mb-app" role="application" aria-label="Demo aplikasi kasir Mibebi">
        {screen === "dashboard" && dashboard}
        {screen === "kasir" && kasir}
        {screen === "online" && onlineScreen}
        {screen === "laporan" && laporan}
        {renderDialog()}
        {snackMsg && (
          <div className={`mb-snack ${screen === "kasir" && !dlg ? "above" : ""}`} role="status" style={snackMsg.color ? { background: snackMsg.color } : undefined}>
            {snackMsg.text}
          </div>
        )}
      </div>
    </div>
  );
}
