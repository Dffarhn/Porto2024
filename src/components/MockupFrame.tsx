import { useEffect, useState } from "react";
import type { Block, Mockup } from "@/data/mockups";
import "@/styles/mockup.css";

interface Props {
  mockup: Mockup;
  /** "r, g, b" fallback when mockup.accent is not set. */
  accent: string;
}

/** Reveals `total` items one by one (instantly with reduced motion). `run` restarts it. */
function useReveal(total: number, run: number, delay = 650) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(total);
      return;
    }
    setShown(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= total) window.clearInterval(id);
    }, delay);
    return () => window.clearInterval(id);
  }, [total, run, delay]);
  return shown;
}

function BlockView({ block }: { block: Block }) {
  const [selected, setSelected] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [replay, setReplay] = useState(0);

  const total = block.type === "chat" ? block.messages.length : block.type === "terminal" ? block.lines.length : 0;
  // The screen container is re-keyed per screen, so blocks remount (and replay) when a screen opens.
  const shown = useReveal(total, replay, block.type === "terminal" ? 450 : 800);

  switch (block.type) {
    case "text":
      return (
        <section className="mk-block">
          {block.heading && <h4>{block.heading}</h4>}
          <p>{block.body}</p>
        </section>
      );

    case "stats":
      return (
        <section className="mk-stats">
          {block.items.map((s) => (
            <div key={s.label} className="mk-stat">
              <span>{s.label}</span>
              <strong>{s.value}</strong>
              {s.hint && <em>{s.hint}</em>}
            </div>
          ))}
        </section>
      );

    case "list":
      return (
        <section className="mk-block">
          {block.title && <h4>{block.title}</h4>}
          <ul className="mk-list">
            {block.items.map((it, i) => {
              const on = selected.includes(i);
              return (
                <li key={it.title}>
                  <button
                    type="button"
                    className={on ? "is-on" : ""}
                    aria-pressed={on}
                    onClick={() => setSelected((s) => (on ? s.filter((x) => x !== i) : [...s, i]))}
                  >
                    <span className="mk-row-main">
                      <b>{it.title}</b>
                      {it.meta && <small>{it.meta}</small>}
                    </span>
                    {it.badge && <span className={`mk-badge mk-badge--${it.badge}`}>{it.badge}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      );

    case "cards":
      return (
        <section className="mk-block">
          {block.title && <h4>{block.title}</h4>}
          <div className="mk-cards">
            {block.items.map((c) => (
              <article key={c.title} className="mk-card">
                <div>
                  <b>{c.title}</b>
                  {c.badge && <span className="mk-badge">{c.badge}</span>}
                </div>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </section>
      );

    case "table":
      return (
        <section className="mk-block">
          {block.title && <h4>{block.title}</h4>}
          <div className="mk-table-wrap">
            <table className="mk-table">
              <thead>
                <tr>
                  {block.columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr
                    key={i}
                    className={selected.includes(i) ? "is-on" : ""}
                    onClick={() => setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))}
                  >
                    {r.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );

    case "chat":
      return (
        <section className="mk-block">
          <div className="mk-chat" aria-live="polite">
            {block.messages.slice(0, shown).map((m, i) => (
              <p key={i} className={`mk-msg mk-msg--${m.from}`}>
                {m.text}
              </p>
            ))}
          </div>
          <button type="button" className="mk-btn mk-btn--ghost" onClick={() => setReplay((r) => r + 1)}>
            Replay
          </button>
        </section>
      );

    case "terminal":
      return (
        <section className="mk-block">
          <pre className="mk-term">
            {block.lines.slice(0, shown).map((l, i) => (
              <span key={i}>{l + "\n"}</span>
            ))}
          </pre>
          <button type="button" className="mk-btn mk-btn--ghost" onClick={() => setReplay((r) => r + 1)}>
            Replay
          </button>
        </section>
      );

    case "form":
      return (
        <form
          className="mk-block mk-form"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          {block.title && <h4>{block.title}</h4>}
          {block.fields.map((f) => (
            <label key={f.label}>
              <span>{f.label}</span>
              {f.options ? (
                <select onChange={() => setDone(false)}>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input placeholder={f.placeholder} onChange={() => setDone(false)} />
              )}
            </label>
          ))}
          <button type="submit" className="mk-btn">
            {block.submit}
          </button>
          {done && (
            <p className="mk-ok" role="status">
              {block.successMessage}
            </p>
          )}
        </form>
      );
  }
}

export default function MockupFrame({ mockup, accent }: Props) {
  const [screenId, setScreenId] = useState(mockup.screens[0]?.id);
  const screen = mockup.screens.find((s) => s.id === screenId) ?? mockup.screens[0];
  if (!screen) return null;

  return (
    <div className="mk" style={{ ["--mk-accent" as string]: mockup.accent ?? accent }}>
      <div className="mk-bar">
        <span className="mk-dots" aria-hidden="true" />
        <span className="mk-url">{mockup.url}</span>
      </div>
      <div className="mk-body">
        <nav className="mk-nav" aria-label={`${mockup.brand} demo navigation`}>
          <b className="mk-brand">{mockup.brand}</b>
          {mockup.screens.map((s) => (
            <button
              key={s.id}
              type="button"
              className={s.id === screen.id ? "is-active" : ""}
              aria-current={s.id === screen.id ? "page" : undefined}
              onClick={() => setScreenId(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="mk-screen" key={screen.id}>
          {screen.blocks.map((b, i) => (
            <BlockView key={`${screen.id}-${i}`} block={b} />
          ))}
        </div>
      </div>
      <p className="mk-note">Interactive demo with illustrative data. Nothing is sent anywhere.</p>
    </div>
  );
}
