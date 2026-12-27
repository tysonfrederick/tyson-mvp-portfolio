"use client";

import { useRef, useState } from "react";

const PROMPT_SEEDS = [
  "⚡ FoodShare 4-Sided Flywheel",
  "🤖 Gametrigger Silicon Prototype",
  "🧬 Somatic UI Breathing State",
  "📜 MFA Algorithmic Computer Vision",
] as const;

type PromptSeed = (typeof PROMPT_SEEDS)[number];

type SimulatedTrace = {
  summary: string[];
  citations: [string, string];
};

const SEED_TRACES: Record<PromptSeed, SimulatedTrace> = {
  "⚡ FoodShare 4-Sided Flywheel": {
    summary: [
      "FoodShare is a 4-sided marketplace linking Donors (Fd), Patrons (Fi), Volunteers (Fv), and Recipients (Fr) so small surplus batches can move without a pallet-scale food bank.",
      "The 2016 4-Way Handshake was modernized with Redis NX PX 30000 geospatial locks, Haversine GPS checks at D ≤ 50m, and PATH Act tax math so each rescue stays glass-box and double-claim proof.",
      "This preview is a client-side simulation of that architecture trace. The Supabase/pgvector retrieval layer is queued.",
    ],
    citations: [
      "FoodShare 4-Way Handshake spec",
      "Redis geospatial lock notes",
    ],
  },
  "🤖 Gametrigger Silicon Prototype": {
    summary: [
      "GameTrigger / ErgoClick is somatic hardware R&D that shortens tendon travel for high-velocity input while keeping the hand in a lower-fatigue envelope.",
      "The silicon prototype treats the switch as a Fitts’s Law target: shorter throw, clearer actuation, and the same motor-optimization logic used in FoodShare’s thumb-bar UI.",
      "This preview is a client-side simulation. Live corpus retrieval from Supabase/pgvector is queued.",
    ],
    citations: [
      "GameTrigger hardware brief",
      "ErgoClick silicon prototype notes",
    ],
  },
  "🧬 Somatic UI Breathing State": {
    summary: [
      "The Breathing UI rests at a quiet Somatic Minimum and inhales only when live telemetry demands a decision, then exhales once the exception is cleared.",
      "FoodShare’s 6-step pipeline uses that state machine: ambient standby in transit, then a <3s triage expansion for the Loc, Bag, Gas check-in.",
      "This preview is a client-side simulation of the somatic trace. The Supabase/pgvector backend is queued.",
    ],
    citations: [
      "Somatic UI Spectrum notes",
      "FoodShare v0.2.3 flow map",
    ],
  },
  "📜 MFA Algorithmic Computer Vision": {
    summary: [
      "The 2014 SJSU MFA work used Kinect computer vision to hold gallery participants in a present-tense flow state, collapsing past regret and future anxiety.",
      "That embodied loop is the lineage for Flow Experience Design (FXD) and the Breathing UI now used across logistics, hardware, and this sandbox shell.",
      "This preview is a client-side simulation. Live multimodal retrieval from Supabase/pgvector is queued.",
    ],
    citations: [
      "A Creative Process MFA thesis",
      "SWITCH journal archive",
    ],
  },
};

const FALLBACK_TRACE: SimulatedTrace = {
  summary: [
    "This FXD Sandbox is an interactive Somatic UI shell for a multimodal RAG pipeline. Guided prompt seeds return a simulated trace.",
    "Custom typed queries cannot search the corpus yet: the Supabase/pgvector backend is currently queued, so no live vector retrieval is running.",
    "Tap one of the four prompt seeds to preview a tailored simulated trace with mock source citations.",
  ],
  citations: ["UI prototype shell", "Backend queued · no live DB"],
};

function resolveTrace(query: string): SimulatedTrace {
  const normalized = query.trim();
  const matchedSeed = PROMPT_SEEDS.find(
    (seed) =>
      seed === normalized ||
      seed.replace(/^[^\s]+\s/, "") === normalized ||
      normalized.includes(seed.replace(/^[^\s]+\s/, "")),
  );

  return matchedSeed ? SEED_TRACES[matchedSeed] : FALLBACK_TRACE;
}

export default function FxdSandbox() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [queryText, setQueryText] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [traceResult, setTraceResult] = useState<SimulatedTrace | null>(null);

  const isActive = isFocused || isSearching || Boolean(traceResult);
  const prototypeActive = isFocused || queryText.length > 0 || Boolean(traceResult);

  function handleSeedTap(seed: string) {
    setQueryText(seed);
    setIsFocused(true);
    setSelectedTag(seed);
    setTraceResult(null);
    inputRef.current?.focus();
  }

  function handleTrace() {
    const nextQuery = queryText.trim();
    if (!nextQuery || isSearching) return;

    setIsSearching(true);
    setTraceResult(null);

    window.setTimeout(() => {
      setTraceResult(resolveTrace(nextQuery));
      setIsSearching(false);
    }, 1200);
  }

  return (
    <div className="relative flex min-h-full flex-1 flex-col items-center justify-center overflow-y-auto bg-[#07090d] px-4 py-10 md:px-6 md:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(16,185,129,0.08),transparent_50%),radial-gradient(ellipse_at_20%_90%,rgba(148,163,184,0.06),transparent_45%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <main className="relative z-10 w-full max-w-xl">
        <div className="relative">
          <div
            aria-hidden
            className={`absolute -inset-px rounded-2xl bg-gradient-to-br blur-md transition-all duration-500 ease-out ${
              isActive
                ? "from-cyan-300/60 via-emerald-400/40 to-emerald-300/50 opacity-100 blur-lg"
                : "from-cyan-400/40 via-emerald-400/20 to-slate-500/30 opacity-60"
            }`}
          />
          <div
            aria-hidden
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/25 via-transparent to-emerald-400/20 transition-opacity duration-500 ${
              isActive ? "opacity-90" : "opacity-50"
            }`}
          />

          <div
            className={`relative rounded-2xl border bg-[#0c1017]/80 px-4 py-6 backdrop-blur-xl transition-all duration-500 ease-out md:px-8 md:py-10 ${
              isActive
                ? "border-emerald-400/40 shadow-[0_0_40px_rgba(16,185,129,0.35)]"
                : "border-white/10 shadow-[0_0_25px_rgba(6,182,212,0.15)]"
            }`}
          >
            <p
              className={`mb-3 font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                isActive ? "text-emerald-300" : "text-cyan-300/70"
              }`}
            >
              UI Prototype
            </p>

            <h1 className="font-sans text-3xl font-semibold tracking-tight text-zinc-50 md:text-5xl">
              FXD Sandbox{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                UI
              </span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 md:mt-4 md:text-base">
              Interactive Somatic UI shell for a multimodal RAG pipeline. Tap a
              prompt seed to preview a simulated trace.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2 md:mt-6 md:gap-2.5">
              <li className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 transition-all duration-200">
                <span aria-hidden className="relative flex h-1.5 w-1.5">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full opacity-60 ${
                      prototypeActive
                        ? "animate-ping bg-emerald-400"
                        : "animate-ping bg-cyan-400"
                    }`}
                  />
                  <span
                    className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                      prototypeActive ? "bg-emerald-400" : "bg-cyan-400"
                    }`}
                  />
                </span>
                <span className="text-zinc-500">Status:</span>
                <span className="font-medium tracking-wide">
                  UI Shell · Backend Queued
                </span>
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
                <span className="text-zinc-500">Stack:</span>
                <span className="font-medium tracking-wide">
                  Next.js / Tailwind / Vercel
                </span>
              </li>
            </ul>

            <div
              className={`mt-6 flex items-center gap-2 rounded-xl border px-3 py-2 transition-all duration-300 md:mt-8 md:gap-3 md:px-4 md:py-2.5 ${
                isFocused
                  ? "border-emerald-400/40 bg-white/[0.06] shadow-[0_0_20px_rgba(16,185,129,0.2)] ring-1 ring-emerald-400/30"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <span aria-hidden className="relative flex h-2 w-2 shrink-0">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full opacity-50 ${
                    isActive ? "animate-ping bg-emerald-400" : "bg-cyan-400/60"
                  }`}
                />
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    isActive ? "bg-emerald-400" : "bg-cyan-400"
                  }`}
                />
              </span>

              <input
                ref={inputRef}
                type="text"
                value={queryText}
                onChange={(e) => {
                  setQueryText(e.target.value);
                  if (selectedTag && e.target.value !== selectedTag) {
                    setSelectedTag(null);
                  }
                }}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isSearching) handleTrace();
                }}
                placeholder="Tap a prompt seed or type a query to preview a trace..."
                className="min-w-0 flex-1 bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-0 md:text-base"
                aria-label="Knowledge base query"
              />

              <button
                type="button"
                onClick={handleTrace}
                disabled={isSearching || !queryText.trim()}
                className="touch-manipulation shrink-0 cursor-pointer rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium tracking-wide text-cyan-200 transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 md:px-3.5 md:text-sm"
              >
                {isSearching ? "Tracing…" : "Trace ➔"}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 md:mt-5 md:gap-2.5">
              {PROMPT_SEEDS.map((seed) => {
                const isSelected = selectedTag === seed;
                return (
                  <button
                    key={seed}
                    type="button"
                    onClick={() => handleSeedTap(seed)}
                    className={`touch-manipulation cursor-pointer rounded-full border px-3 py-2 text-left text-xs leading-snug transition-all duration-200 active:scale-95 md:px-3.5 md:py-1.5 md:text-[13px] ${
                      isSelected
                        ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.25)]"
                        : "border-white/10 bg-white/[0.03] text-zinc-300"
                    }`}
                  >
                    {seed}
                  </button>
                );
              })}
            </div>

            {traceResult ? (
              <section
                aria-live="polite"
                className="mt-5 rounded-2xl border border-white/10 bg-zinc-950/80 p-4 md:mt-6 md:p-5"
              >
                <p className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-200">
                  SIMULATED TRACE · UI PROTOTYPE (NO LIVE DB)
                </p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                  {traceResult.summary.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {traceResult.citations.map((citation) => (
                    <li
                      key={citation}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs tracking-tight text-zinc-300"
                    >
                      {citation}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
