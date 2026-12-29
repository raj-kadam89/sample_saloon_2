import { useState } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";

export default function BeforeAfterSection({ onBookKeratin }) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section id="transformations" className="border-t border-[#12352B]/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
              Visible Results
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
              Drag to Preview the Keratin Mirror-Shine Finish
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52615B]">
              Gentle, formaldehyde-free keratin smoothing infused with botanical argan oil — eliminates frizz while keeping natural volume and bounce.
            </p>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-[#12352B]/10 bg-white p-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#52615B]">Treatment</span>
                <span className="font-semibold text-[#12352B]">Keratin Mirror-Shine</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#52615B]">Session Duration</span>
                <span className="font-semibold text-[#12352B]">120 mins</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#52615B]">Starting Price</span>
                <span className="font-semibold text-[#A47949]">₹3,999</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookKeratin}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#12352B] px-6 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#1E4D3F]"
            >
              <Sparkles className="h-4 w-4 text-[#DFC097]" />
              <span>Book This Transformation</span>
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="relative select-none overflow-hidden rounded-3xl border border-[#12352B]/15 bg-[#12352B] shadow-xl">
              <img
                src="/images/transform-after.jpg"
                alt="After keratin hair smoothing — glossy smooth waves"
                className="aspect-[4/3] w-full object-cover"
                draggable={false}
              />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/transform-before.jpg"
                  alt="Before keratin hair smoothing — dry frizzy hair"
                  className="aspect-[4/3] h-full w-full object-cover"
                  draggable={false}
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#12352B]/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#DFC097] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#12352B]">
                After
              </span>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#DFC097] shadow-[0_0_12px_rgba(223,192,151,0.9)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#12352B] bg-[#DFC097] text-[#12352B] shadow-lg">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Drag to compare before and after hair transformation"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#52615B]">
              Slide left or right to compare Before &amp; After
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
