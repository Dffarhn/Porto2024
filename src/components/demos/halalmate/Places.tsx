import { useEffect, useState } from "react";
import { PLACES, SAMPLE_LINKS, type Place } from "./data";
import { I, rupiah } from "./ui";

type Filter = "near" | "best" | "cheap";

function FoodCard({ p, saved, onToggle, onOpen }: { p: Place; saved: boolean; onToggle: () => void; onOpen: () => void }) {
  return (
    <div className="hm-food" role="button" tabIndex={0} onClick={onOpen} onKeyDown={(e) => e.key === "Enter" && onOpen()}>
      <div className="hm-food-img" style={{ background: `linear-gradient(135deg, ${p.tint}, ${p.tint}aa)` }}>{p.emoji}</div>
      <div className="hm-food-b">
        <b>{p.name}</b>
        <div className="hm-food-m"><span><I n="star" s={16} c="g" />{p.rating}</span><span><I n="near_me" s={15} />{p.distance} km</span></div>
      </div>
      <button type="button" className="hm-bm" aria-label="Bookmark" onClick={(e) => { e.stopPropagation(); onToggle(); }}><I n={saved ? "bookmark" : "bookmark_border"} s={24} /></button>
    </div>
  );
}

function CheckDialog({ link, onClose, onOpen }: { link: (typeof SAMPLE_LINKS)[number] | null; onClose: () => void; onOpen: (id: number) => void }) {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1800); return () => clearTimeout(t); }, []);
  const place = link && link.placeId ? PLACES.find((p) => p.id === link.placeId) : null;
  return (
    <div className="hm-modal" onClick={done ? onClose : undefined}>
      <div className="hm-check" onClick={(e) => e.stopPropagation()}>
        {!done ? (
          <>
            <div className="hm-spin" /><h3>Checking Halal Status</h3><p>Analyzing restaurant data…</p>
            <ul className="hm-pipe"><li className="done">Scraping halaman Google Maps</li><li className="on">Analyzing menu dan ulasan</li></ul>
          </>
        ) : link?.halal ? (
          <>
            <I n="check_circle" s={56} c="ok" /><h3>Restaurant Found!</h3><b className="hm-ok-t">HALAL</b>
            <p>{place?.name ?? "Restoran"} telah diverifikasi sesuai standar halal.</p>
            <div className="hm-check-a">
              {place && <button type="button" className="hm-primary" onClick={() => { onClose(); onOpen(place.id); }}>View Details</button>}
              <button type="button" className="hm-outline" onClick={onClose}>Done</button>
            </div>
          </>
        ) : (
          <>
            <I n="cancel" s={56} c="bad" /><h3>Restaurant Found!</h3><b className="hm-bad-t">NOT HALAL</b>
            <p>Resto Babi Guling Demo menyajikan menu berbahan babi, sehingga tidak memenuhi syarat halal.</p>
            <div className="hm-check-a"><button type="button" className="hm-outline" onClick={onClose}>Close</button></div>
          </>
        )}
      </div>
    </div>
  );
}

export function Search({ saved, toggle, onOpen, onBack }: { saved: number[]; toggle: (id: number) => void; onOpen: (id: number) => void; onBack: () => void }) {
  const [tab, setTab] = useState<"near" | "saved">("near");
  const [filter, setFilter] = useState<Filter>("near");
  const [link, setLink] = useState("");
  const [check, setCheck] = useState<(typeof SAMPLE_LINKS)[number] | null | undefined>(undefined);
  const sorted = [...PLACES].sort((a, b) => (filter === "near" ? a.distance - b.distance : filter === "best" ? b.rating - a.rating : a.price - b.price));
  const list = tab === "saved" ? sorted.filter((p) => saved.includes(p.id)) : sorted;
  const submit = () => {
    if (!link.trim()) return;
    setCheck(SAMPLE_LINKS.find((s) => s.url === link.trim()) ?? SAMPLE_LINKS[0]);
  };
  return (
    <div className="hm-page">
      <header className="hm-bar"><button type="button" onClick={onBack} aria-label="Kembali"><I n="arrow_back" /></button><h2>Search Halal Food</h2><i><I n="location_on" /></i></header>
      <div className="hm-scroll">
        <div className="hm-loc"><I n="location_on" s={18} c="b" />Yogyakarta · Pilih Lokasi</div>
        <form className="hm-link" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <I n="link" s={20} />
          <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Paste Google Maps link to check halal status..." />
          <button type="submit" disabled={!link.trim()} aria-label="Cek"><I n="search" s={20} /></button>
        </form>
        <div className="hm-try dark">{SAMPLE_LINKS.map((s) => (<button key={s.url} type="button" onClick={() => setLink(s.url)}>{s.label}</button>))}</div>
        <div className="hm-seg">
          <button type="button" className={tab === "near" ? "on" : ""} onClick={() => setTab("near")}>Nearby</button>
          <button type="button" className={tab === "saved" ? "on" : ""} onClick={() => setTab("saved")}>Bookmarks</button>
        </div>
        {tab === "near" && (
          <div className="hm-filters">
            {([["near", "Terdekat"], ["best", "Terbaik"], ["cheap", "Termurah"]] as const).map(([k, l]) => (<button key={k} type="button" className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>))}
          </div>
        )}
        {list.map((p) => (<FoodCard key={p.id} p={p} saved={saved.includes(p.id)} onToggle={() => toggle(p.id)} onOpen={() => onOpen(p.id)} />))}
        {list.length === 0 && <p className="hm-empty">No bookmarks found.</p>}
      </div>
      {check !== undefined && <CheckDialog link={check} onClose={() => setCheck(undefined)} onOpen={onOpen} />}
    </div>
  );
}

export function Detail({ id, saved, toggle, onBack, toast }: { id: number; saved: boolean; toggle: () => void; onBack: () => void; toast: (t: string) => void }) {
  const p = PLACES.find((x) => x.id === id) ?? PLACES[0];
  return (
    <div className="hm-page">
      <header className="hm-bar"><button type="button" onClick={onBack} aria-label="Kembali"><I n="arrow_back" /></button><div className="hm-bar-t"><h2>Restaurant Details</h2><small>Halal food information</small></div><i /></header>
      <div className="hm-scroll">
        <div className="hm-hero-img" style={{ background: `linear-gradient(135deg, ${p.tint}, ${p.tint}99)` }}>{p.emoji}</div>
        <div className="hm-det-h"><div><h3>{p.name}</h3><p><I n="location_on" s={15} />{p.address}</p></div></div>
        <div className="hm-halal-row"><span className="hm-halal"><I n="verified" s={18} />Halal Status · HALAL</span><span><I n="star" s={16} c="g" />{p.rating} ({p.reviews})</span></div>
        <div className="hm-det-a">
          <button type="button" className="hm-primary" onClick={() => toast("Demo: navigasi Google Maps tidak aktif")}><I n="directions" s={18} />Arahkan ke sini</button>
          <button type="button" className="hm-outline" onClick={toggle}><I n={saved ? "bookmark" : "bookmark_border"} s={18} />{saved ? "Bookmarked" : "Bookmark"}</button>
        </div>
        <h4 className="hm-sec">Menu</h4>
        {p.menu.map((m) => (<div className="hm-menu" key={m.name}><span>{m.name}</span><b>{rupiah(m.price)}</b></div>))}
        <h4 className="hm-sec">Reviews</h4>
        {p.reviewTexts.map((r) => (<div className="hm-rev" key={r}><I n="account_circle" s={28} /><p>{r}</p></div>))}
      </div>
    </div>
  );
}
