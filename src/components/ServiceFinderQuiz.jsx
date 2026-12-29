import { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { QUIZ_RECOMMENDATIONS } from "../data/salonData";

const GOALS = [
  { id: "hair", label: "Hair Upgrade", sub: "Cut, Spa, Color or Keratin" },
  { id: "grooming", label: "Men's Grooming", sub: "Fade, Beard & De-Tan" },
  { id: "skin", label: "Skin & Glow", sub: "Hydra Facial & Relaxation" },
  { id: "bridal", label: "Wedding / Party", sub: "Bridal, Sangeet & Pre-Bridal" },
];

const VIBES = [
  { id: "quick", label: "Quick Refresh", sub: "Fast & pocket-friendly" },
  { id: "luxury", label: "Luxury Care", sub: "Signature studio ritual" },
  { id: "transform", label: "Full Transformation", sub: "Showstopper results" },
];

export default function ServiceFinderQuiz({ onApplyRecommendation }) {
  const [goal, setGoal] = useState(null);
  const [vibe, setVibe] = useState(null);

  const result = goal && vibe ? QUIZ_RECOMMENDATIONS[`${goal}-${vibe}`] : null;

  return (
    <section id="quiz" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] border border-[#12352B]/15 bg-[#12352B] p-6 text-[#FBF9F5] shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC097]">
                <Sparkles className="h-3.5 w-3.5" />
                10-Second Style Finder
              </span>
              <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Not Sure What to Book? Let Us Match You.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FBF9F5]/75">
                Just 2 quick taps — we&apos;ll recommend the ideal service or combo for your goal and auto-add it to your WhatsApp booking.
              </p>
            </div>

            <div className="rounded-3xl border border-white/12 bg-white/6 p-5 backdrop-blur-sm sm:p-6 lg:col-span-7">
              {!goal ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DFC097]">
                    Step 1 of 2 • What are you looking for today?
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {GOALS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setGoal(item.id)}
                        className="rounded-2xl border border-white/15 bg-white/5 p-4 text-left transition-all hover:border-[#DFC097] hover:bg-white/12"
                      >
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="mt-0.5 text-xs text-[#FBF9F5]/70">{item.sub}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : !vibe ? (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#DFC097]">
                      Step 2 of 2 • Pick your comfort &amp; budget vibe
                    </p>
                    <button
                      type="button"
                      onClick={() => setGoal(null)}
                      className="text-xs text-[#FBF9F5]/70 hover:text-white"
                    >
                      ← Back
                    </button>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {VIBES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVibe(item.id)}
                        className="rounded-2xl border border-white/15 bg-white/5 p-4 text-left transition-all hover:border-[#DFC097] hover:bg-white/12"
                      >
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="mt-1 text-xs text-[#FBF9F5]/70">{item.sub}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Your Perfect Match
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setGoal(null);
                        setVibe(null);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-[#FBF9F5]/75 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Try Again
                    </button>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#DFC097]/35 bg-[#0D271F] p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-2xl font-semibold text-white">
                        {result.title}
                      </h3>
                      <span className="text-xl font-bold text-[#DFC097]">
                        ₹{result.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#FBF9F5]/80">{result.reason}</p>
                    <p className="mt-1 text-xs text-[#DFC097]/80">
                      Duration: {result.duration}
                    </p>

                    <button
                      type="button"
                      onClick={() => onApplyRecommendation(result)}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#DFC097] px-5 py-2.5 text-xs font-bold text-[#12352B] transition-colors hover:bg-[#ebd4b3]"
                    >
                      <span>Select &amp; Book on WhatsApp</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
