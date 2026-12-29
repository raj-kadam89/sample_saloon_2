import { useEffect, useState } from "react";
import { CalendarCheck, Globe, Menu, Phone, Scissors, X } from "lucide-react";
import { SALON_CONFIG, UI_COPY } from "../data/salonData";

export default function Navbar({ selectedCount, lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);
  const t = UI_COPY[lang];

  const navLinks = [
    { href: "#services", label: t.navServices },
    { href: "#quiz", label: t.navQuiz },
    { href: "#stylists", label: t.navStylists },
    { href: "#gifts", label: t.navGifts },
    { href: "#booking", label: t.navBooking },
    { href: "#contact", label: t.navContact },
  ];

  useEffect(() => {
    const checkStatus = () => {
      const hour = new Date().getHours();
      setIsOpenNow(hour >= SALON_CONFIG.openHour && hour < SALON_CONFIG.closeHour);
    };
    checkStatus();
    const timer = setInterval(checkStatus, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#12352B]/10 bg-[#FBF9F5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#12352B] text-[#DFC097] transition-transform group-hover:scale-105">
            <Scissors className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-xl font-semibold tracking-tight text-[#12352B]">
              {SALON_CONFIG.name}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#52615B]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isOpenNow ? "bg-emerald-600" : "bg-amber-600"
                }`}
              />
              {isOpenNow ? t.openNow : t.opensAt}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#52615B] transition-colors hover:text-[#12352B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#12352B]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#12352B] transition-colors hover:border-[#C69C6D] hover:bg-[#F2ECE3]"
            aria-label="Switch language between English and Hindi"
          >
            <Globe className="h-3.5 w-3.5 text-[#C69C6D]" />
            <span>{lang === "en" ? "हिंदी" : "EN"}</span>
          </button>

          <a
            href={`tel:+${SALON_CONFIG.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-[#12352B] transition-colors hover:bg-[#F2ECE3]"
          >
            <Phone className="h-4 w-4 text-[#C69C6D]" />
            <span>{SALON_CONFIG.rawPhone}</span>
          </a>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#12352B] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] shadow-sm transition-all hover:bg-[#1E4D3F]"
          >
            <CalendarCheck className="h-4 w-4 text-[#DFC097]" />
            <span>{t.bookNow}</span>
            {selectedCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C69C6D] px-1.5 text-xs font-bold text-[#12352B]">
                {selectedCount}
              </span>
            )}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-[#12352B]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#12352B]"
          >
            <Globe className="h-3.5 w-3.5 text-[#C69C6D]" />
            {lang === "en" ? "हिंदी" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#12352B]/15 text-[#12352B]"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#12352B]/10 bg-[#FBF9F5] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#12352B] hover:bg-[#F2ECE3]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#12352B]/10 pt-3">
              <a
                href={`tel:+${SALON_CONFIG.whatsappNumber}`}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[#12352B]/20 py-2.5 text-sm font-medium text-[#12352B]"
              >
                <Phone className="h-4 w-4 text-[#C69C6D]" />
                Call
              </a>
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#12352B] py-2.5 text-sm font-semibold text-[#FBF9F5]"
              >
                {t.bookNow} {selectedCount > 0 ? `(${selectedCount})` : ""}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
