import { ArrowRight, Award, ShieldCheck, Sparkles, Star, Tag } from "lucide-react";
import { SALON_CONFIG, UI_COPY } from "../data/salonData";

const PILLARS = [
  { title: "Botanical Luxury", sub: "Olaplex, L'Oréal & Organic Care" },
  { title: "1-Tap Offers", sub: "Use FIRST15 for 15% Off" },
  { title: "Master Artists", sub: "7–9+ Years Senior Specialists" },
  { title: "Digital Pass", sub: "WhatsApp + Calendar Reminder" },
];

export default function Hero({ lang }) {
  const t = UI_COPY[lang];

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#C69C6D]/12 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#12352B]/15 bg-[#F2ECE3] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#12352B]">
              <Sparkles className="h-3.5 w-3.5 text-[#C69C6D]" />
              <span>{t.tagline}</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tight text-[#12352B] sm:text-5xl lg:text-[3.55rem]">
              {t.heroTitleStart}{" "}
              <span className="italic font-medium text-[#A47949]">
                {t.heroTitleAccent}
              </span>{" "}
              {t.heroTitleEnd}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52615B] sm:text-lg">
              {t.heroDesc}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#12352B] px-6 py-3.5 text-sm font-semibold text-[#FBF9F5] shadow-md shadow-[#12352B]/15 transition-all hover:bg-[#1E4D3F]"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 text-[#DFC097]" />
              </a>
              <a
                href="#quiz"
                className="inline-flex items-center gap-2 rounded-full border border-[#12352B]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#12352B] transition-colors hover:border-[#C69C6D] hover:bg-[#F2ECE3]"
              >
                <Sparkles className="h-4 w-4 text-[#C69C6D]" />
                <span>{t.heroSecondaryCta}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#12352B]/10 pt-6 text-xs text-[#52615B]">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#C69C6D] text-[#C69C6D]" />
                <strong className="font-semibold text-[#12352B]">
                  {SALON_CONFIG.rating} Rated
                </strong>{" "}
                ({SALON_CONFIG.reviewCount} happy clients)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Tag className="h-4 w-4 text-[#12352B]" />
                First Visit: <strong className="text-[#12352B]">15% OFF (FIRST15)</strong>
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#12352B]/12 bg-[#F2ECE3] shadow-xl shadow-[#12352B]/10">
              <img
                src="/images/noir-hero.jpg"
                alt="Sample Saloon Royal Botanical luxury studio interior"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-[#FBF9F5]/94 px-4 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12352B] text-[#DFC097]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#12352B]">
                      Instant Digital Pass
                    </p>
                    <p className="text-sm font-medium text-[#52615B]">
                      WhatsApp Booking • Zero Advance
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  className="shrink-0 rounded-full bg-[#12352B] px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#1E4D3F]"
                >
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 lg:grid-cols-4 lg:gap-4">
          {PILLARS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#12352B]/10 bg-white px-4 py-4 shadow-2xs"
            >
              <div className="flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[#C69C6D]" />
                <p className="text-sm font-semibold text-[#12352B]">{item.title}</p>
              </div>
              <p className="mt-1 text-xs text-[#52615B]">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
