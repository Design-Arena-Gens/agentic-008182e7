"use client";

import { useMemo, useState } from "react";

const colors = ["#22d3ee", "#a78bfa", "#f472b6", "#34d399", "#f59e0b"];
const emojis = ["??", "?", "??", "??", "??", "??", "??", "??"];

export default function HomePage() {
  const [count, setCount] = useState(0);
  const emoji = useMemo(
    () => emojis[count % emojis.length],
    [count]
  );
  const ringColor = colors[count % colors.length];

  return (
    <main className="page">
      <div className="hero">
        <div className="ring" style={{ borderColor: ringColor }} />
        <h1 className="title">
          Euuu <span className="emoji" aria-hidden>{emoji}</span>
        </h1>
        <p className="tagline">
          A tiny, joyful Next.js app.
        </p>
        <div className="actions">
          <button
            className="button"
            onClick={() => setCount((c) => c + 1)}
            aria-label="Make it shimmer"
          >
            Make it shimmer
          </button>
          <a
            className="secondary"
            href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
          >
            Learn Next.js
          </a>
        </div>
      </div>
      <footer className="footer">
        <span>Deployed to Vercel</span>
        <span>?</span>
        <a href="https://agentic-008182e7.vercel.app" className="link">
          agentic-008182e7.vercel.app
        </a>
      </footer>
    </main>
  );
}
