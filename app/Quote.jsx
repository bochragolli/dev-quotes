"use client";

import { useEffect, useState } from "react";
import { Shuffle } from "lucide-react";

// Previously returned dev jokes keep the button useful during an outage.
const samples = [
  "Chuck Norris doesn't need a debugger, he just stares down the bug until the code confesses.",
  "Don't worry about tests, Chuck Norris's test cases cover your code too.",
  "A diff between your code and Chuck Norris's is infinite.",
];

export default function Quote() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  async function refresh(previous) {
    setLoading(true);
    try {
      const response = await fetch("/api/quote", {
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) throw new Error("Quote unavailable");
      const { value } = await response.json();
      if (typeof value !== "string" || !value.trim() || value === previous) {
        throw new Error("No new quote");
      }
      setQuote(value);
      setSaved(false);
    } catch {
      const choices = samples.filter((item) => item !== previous);
      setQuote(choices[Math.floor(Math.random() * choices.length)]);
      setSaved(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    // Skip the first effect when React immediately unmounts in Strict Mode.
    queueMicrotask(() => {
      if (active) refresh("");
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-widest uppercase">
        <span className="rounded-md bg-ink px-2.5 py-1.5 text-white">
          &lt;/&gt; Dev
        </span>
        Chuck Norris
      </div>
      <blockquote
        aria-live="polite"
        className="my-8 text-[clamp(1.75rem,3.1vw,2.9rem)] leading-[1.14] font-bold tracking-[-.045em] wrap-anywhere"
      >
        {quote ? "“" + quote + "”" : "Loading quote…"}
      </blockquote>
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="button"
          disabled={loading}
          onClick={() => refresh(quote)}
          className="flex cursor-pointer items-center gap-3 rounded-xl border-2 bg-tangerine px-6 py-4 text-lg font-bold shadow-[4px_4px_0] transition hover:bg-[#ff865c] active:translate-1 active:shadow-none disabled:cursor-wait"
        >
          <Shuffle size={21} aria-hidden /> {loading ? "Loading…" : "New quote"}
        </button>
        {saved && <small>Showing a saved quote</small>}
      </div>
    </div>
  );
}
