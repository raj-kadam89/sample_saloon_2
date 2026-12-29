import { ArrowRight, MessageCircle, Scissors } from "lucide-react";
import { SALON_CONFIG, buildWhatsAppUrl } from "../data/salonData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ selectedCount, totalAmount }) {
  return (
    <>
      <footer className="border-t border-[#12352B]/15 bg-[#0D271F] text-[#FBF9F5]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC097]/40 bg-white/10 text-[#DFC097]">
              <Scissors className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold">
                {SALON_CONFIG.name}
              </p>
              <p className="text-xs text-white/65">
                {SALON_CONFIG.edition} • {SALON_CONFIG.displayPhone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-white/75">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#quiz" className="hover:text-white">
              Style Finder
            </a>
            <a href="#gifts" className="hover:text-white">
              Gift Cards
            </a>
            <a href="#booking" className="hover:text-white">
              Book Slot
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>

          <p className="text-xs text-white/50">
            © {CURRENT_YEAR} {SALON_CONFIG.name}. Flagship Demo.
          </p>
        </div>
      </footer>

      {selectedCount > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md sm:inset-x-auto sm:bottom-6 sm:left-6">
          <a
            href="#booking"
            className="flex items-center justify-between gap-4 rounded-full border border-[#DFC097]/35 bg-[#12352B]/95 px-5 py-3 text-sm text-[#FBF9F5] shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.02]"
          >
            <div>
              <span className="font-semibold text-[#DFC097]">
                {selectedCount} {selectedCount === 1 ? "item" : "items"}
              </span>
              <span className="mx-2 text-white/25">•</span>
              <span className="font-semibold">
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-semibold text-white">
              Book
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      )}

      <a
        href={buildWhatsAppUrl(
          `Hi ${SALON_CONFIG.name}, I would like to book an appointment or ask a query.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sample Saloon on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition-transform hover:scale-105 hover:bg-emerald-700"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
