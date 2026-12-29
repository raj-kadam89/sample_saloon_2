import { useState } from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import {
  QUICK_QUERIES,
  SALON_CONFIG,
  buildWhatsAppUrl,
} from "../data/salonData";

export default function ContactSection() {
  const [customQuery, setCustomQuery] = useState("");

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SALON_CONFIG.address
  )}`;

  const handleCustomQuery = (e) => {
    e.preventDefault();
    const message = customQuery.trim()
      ? `Hi ${SALON_CONFIG.name}, I have a query:\n${customQuery.trim()}`
      : `Hi ${SALON_CONFIG.name}, I have a quick question about your services.`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="border-t border-[#12352B]/10 bg-white/85 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
                Visit Our Atelier
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
                Direct Desk &amp; Directions
              </h2>
            </div>

            <a
              href={`tel:+${SALON_CONFIG.whatsappNumber}`}
              className="flex items-center gap-3.5 rounded-2xl border border-[#12352B]/12 bg-[#FBF9F5] p-4 transition-colors hover:border-[#C69C6D]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12352B] text-[#DFC097]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#52615B]">Call / WhatsApp Concierge</p>
                <p className="text-sm font-semibold text-[#12352B]">
                  {SALON_CONFIG.displayPhone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-[#12352B]/12 bg-[#FBF9F5] p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2ECE3] text-[#12352B]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-[#52615B]">Opening Hours</p>
                <p className="text-sm font-semibold text-[#12352B]">
                  {SALON_CONFIG.timings}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#12352B]/12 bg-[#FBF9F5]">
              <iframe
                title="Sample Saloon Location Map"
                src="https://maps.google.com/maps?q=Pune%20High%20Street&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="h-44 w-full"
              />
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A47949]" />
                  <p className="text-xs leading-relaxed text-[#52615B]">
                    {SALON_CONFIG.address}
                  </p>
                </div>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#12352B] px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#1E4D3F]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#DFC097]" />
                  Directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#12352B]/12 bg-[#FBF9F5] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600/12 text-emerald-700">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-sans text-lg font-semibold text-[#12352B]">
                  1-Tap WhatsApp Concierge
                </h3>
                <p className="text-xs text-[#52615B]">
                  Tap any common question to chat directly on {SALON_CONFIG.rawPhone}.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {QUICK_QUERIES.map((query) => (
                <a
                  key={query}
                  href={buildWhatsAppUrl(query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-2xl border border-[#12352B]/10 bg-white px-4 py-3.5 text-left text-xs font-medium text-[#12352B] transition-all hover:border-emerald-600 hover:bg-emerald-50/50"
                >
                  <span>{query}</span>
                  <Send className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                </a>
              ))}
            </div>

            <form
              onSubmit={handleCustomQuery}
              className="mt-6 border-t border-[#12352B]/10 pt-5"
            >
              <label
                htmlFor="flagship-custom-query"
                className="block text-xs font-semibold uppercase tracking-wider text-[#52615B]"
              >
                Or send a quick custom question
              </label>
              <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="flagship-custom-query"
                  type="text"
                  placeholder="Type your question (optional)..."
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  className="flex-1 rounded-full border border-[#12352B]/15 bg-white px-4 py-3 text-sm text-[#12352B] placeholder:text-[#52615B]/60 focus:border-[#12352B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Ask on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
