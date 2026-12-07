import { useEffect, useRef, useState } from "react";
import { CHAT_HISTORY_SEED, PLACES, POPULAR_FOOD, QUICK_QUESTIONS, type Place } from "./data";
import { I } from "./ui";

interface Msg { role: "user" | "ai"; text: string; places?: Place[] }

function reply(q: string): Msg {
  const s = q.toLowerCase();
  if (/(terdekat|near me|restoran|restaurant|jakarta)/.test(s))
    return { role: "ai", text: "Ini restoran halal terdekat dari lokasimu (data contoh). Ketuk kartu untuk melihat detail dan status halalnya.", places: [PLACES[3], PLACES[0], PLACES[4]] };
  if (/(bakso|berkuah|murah|geprek|ayam|pedas|makan)/.test(s)) {
    const list = /bakso|berkuah|murah/.test(s) ? [PLACES[3], PLACES[2]] : [PLACES[4], PLACES[0]];
    return { role: "ai", text: "Aku carikan pilihan yang sesuai seleramu dan sudah terverifikasi halal. Cek juga harga rata-ratanya di detail.", places: list };
  }
  if (/gelatin/.test(s))
    return { role: "ai", text: "Gelatin halal atau tidaknya bergantung sumbernya. Gelatin dari sapi atau ikan yang disembelih sesuai syariat umumnya halal, sedangkan gelatin dari babi haram. Kalau kemasan tidak menyebut sumbernya, cari logo halal atau scan produknya di tab Snack." };
  if (/(e471|emulsifier|pengemulsi)/.test(s))
    return { role: "ai", text: "E471 (mono dan digliserida) bisa dibuat dari lemak nabati atau hewani. Tanpa keterangan sumber atau logo halal, statusnya syubhat. Coba scan kemasannya di tab Snack untuk analisis lengkap." };
  if (/(sertifikasi|label halal|logo|certif)/.test(s))
    return { role: "ai", text: "Cari logo halal resmi pada kemasan, lalu cocokkan nomor sertifikatnya dengan pangkalan data lembaga sertifikasi halal. Di HalalMate, foto kemasan akan dibaca otomatis dan logo yang terdeteksi masuk ke analisis visual." };
  if (/(is this|halal\?|apakah|boleh)/.test(s))
    return { role: "ai", text: "Bisa! Sebutkan nama produknya atau scan fotonya di tab Snack. Aku akan cek bahan, sertifikasi, dan memberi alasan beserta dalilnya." };
  return { role: "ai", text: "Halo! Aku HocaAI. Tanyakan soal restoran halal terdekat, bahan makanan seperti gelatin atau E471, atau cara cek sertifikasi halal." };
}

export default function Chat({ seed, onOpenPlace }: { seed: { text: string; n: number } | null; onOpenPlace: (id: number) => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [hist, setHist] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const lastSeed = useRef(0);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { role: "user", text: t }]);
    setDraft("");
    setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, reply(t)]); setTyping(false); }, 900);
  };

  useEffect(() => {
    if (seed && seed.n !== lastSeed.current) { lastSeed.current = seed.n; send(seed.text); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, typing]);

  if (hist) {
    return (
      <div className="hm-page">
        <header className="hm-bar"><button type="button" onClick={() => setHist(false)} aria-label="Kembali"><I n="arrow_back" /></button><h2>Chat History</h2><i /></header>
        <div className="hm-scroll">
          {[...CHAT_HISTORY_SEED].map((h) => (
            <div className="hm-hist" key={h.title}><span style={{ background: "#eff6ff", color: "#2563eb" }}><I n="chat_bubble_outline" s={20} /></span><div><b>{h.title}</b><small>{h.when}</small></div></div>
          ))}
          {msgs.length > 0 && <div className="hm-hist"><span style={{ background: "#eff6ff", color: "#2563eb" }}><I n="chat_bubble_outline" s={20} /></span><div><b>{msgs[0].text.slice(0, 32)}</b><small>Today</small></div></div>}
        </div>
      </div>
    );
  }

  return (
    <div className="hm-chat">
      <header className="hm-chat-head">
        <span className="hm-hoca"><I n="psychology" s={24} /></span>
        <div><b>HocaAI Assistant</b><small>Your halal food expert</small></div>
        <button type="button" className="hm-glass" onClick={() => setHist(true)} aria-label="Riwayat chat"><I n="history" s={18} /></button>
      </header>
      <div className="hm-chat-body">
        {msgs.length === 0 && (
          <div className="hm-chat-empty">
            <span className="hm-hoca big"><I n="psychology" s={40} /></span>
            <h3>Hi! I'm HocaAI</h3>
            <p>Your personal halal food assistant</p>
            <div className="hm-qlabel">Quick Questions:</div>
            <div className="hm-qchips">{QUICK_QUESTIONS.map((q) => (<button key={q} type="button" onClick={() => send(q)}>{q}</button>))}</div>
            <div className="hm-qlabel">Popular Food:</div>
            <div className="hm-qchips">{POPULAR_FOOD.map((q) => (<button key={q} type="button" onClick={() => send(q)}>{q}</button>))}</div>
          </div>
        )}
        {msgs.map((m, k) => (
          <div key={k} className={`hm-msg ${m.role}`}>
            <div className="hm-bubble">{m.text}</div>
            {m.places?.map((p) => (
              <button key={p.id} type="button" className="hm-mini" onClick={() => onOpenPlace(p.id)}>
                <span style={{ background: p.tint }}>{p.emoji}</span>
                <div><b>{p.name}</b><small>★ {p.rating} · {p.distance} km</small></div>
                <em>HALAL</em>
              </button>
            ))}
          </div>
        ))}
        {typing && <div className="hm-msg ai"><div className="hm-bubble hm-typing"><i /><i /><i /></div></div>}
        <div ref={end} />
      </div>
      <form className="hm-chat-in" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Tanya HocaAI soal makanan halal…" />
        <button type="submit" aria-label="Kirim" disabled={!draft.trim() || typing}><I n="send" s={20} /></button>
      </form>
    </div>
  );
}
