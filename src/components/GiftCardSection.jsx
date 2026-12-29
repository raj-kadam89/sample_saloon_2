import { useState } from "react";
import { Gift, MessageCircle, Scissors, Sparkles } from "lucide-react";
import { GIFT_CARDS, SALON_CONFIG, buildWhatsAppUrl } from "../data/salonData";

const OCCASIONS = ["Birthday", "Anniversary", "Wedding Gift", "Self-Care VIP"];

export default function GiftCardSection() {
  const [selectedCardId, setSelectedCardId] = useState(GIFT_CARDS[1].id);
  const [occasion, setOccasion] = useState("Birthday");
  const [recipientName, setRecipientName] = useState("");

  const activeCard =
    GIFT_CARDS.find((c) => c.id === selectedCardId) || GIFT_CARDS[0];

  const handleOrderGiftCard = () => {
    const lines = [
      `Hello *${SALON_CONFIG.name}*! I would like to order a Digital Gift Card / VIP Pass.`,
      "",
      `*Card:* ${activeCard.title} (₹${activeCard.price.toLocaleString("en-IN")})`,
      `*Occasion:* ${occasion}`,
      recipientName.trim() ? `*Recipient Name:* ${recipientName.trim()}` : null,
      `*Validity:* ${activeCard.validity}`,
      "",
      `Please share payment link & digital card delivery details. Thank you!`,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="gifts"
      className="border-t border-[#12352B]/10 bg-[#F2ECE3]/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Builder Controls */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
              <Gift className="h-3.5 w-3.5" />
              Gift Cards &amp; VIP Passes
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
              Gift a Luxury Salon Day in 10 Seconds
            </h2>
            <p className="mt-2 text-sm text-[#52615B]">
              Choose an E-Voucher or Monthly VIP Pass, preview the metallic digital card, and order instantly on WhatsApp.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {GIFT_CARDS.map((card) => {
                const active = card.id === selectedCardId;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#12352B] bg-[#12352B] text-[#FBF9F5] shadow-md"
                        : "border-[#12352B]/12 bg-white text-[#12352B] hover:border-[#C69C6D]"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        active ? "text-[#DFC097]" : "text-[#A47949]"
                      }`}
                    >
                      {card.badge}
                    </span>
                    <p className="mt-0.5 text-sm font-semibold">{card.title}</p>
                    <p className="mt-1 text-base font-bold">
                      ₹{card.price.toLocaleString("en-IN")}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#52615B]">
                Occasion (1-Tap)
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {OCCASIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOccasion(item)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      occasion === item
                        ? "border-[#12352B] bg-[#12352B] text-[#FBF9F5]"
                        : "border-[#12352B]/15 bg-white text-[#52615B] hover:border-[#12352B]/40"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="gift-recipient"
                className="block text-xs font-semibold uppercase tracking-wider text-[#52615B]"
              >
                Recipient Name (Optional)
              </label>
              <input
                id="gift-recipient"
                type="text"
                placeholder="e.g. Priya / For Mom"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#12352B]/15 bg-white px-4 py-2.5 text-sm text-[#12352B] placeholder:text-[#52615B]/60 focus:border-[#12352B] focus:outline-none"
              />
            </div>
          </div>

          {/* Right: Live Metallic Digital Card Preview */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#DFC097]/40 bg-gradient-to-br from-[#12352B] via-[#184437] to-[#0B221B] p-7 text-[#FBF9F5] shadow-2xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#DFC097]/15 blur-2xl"
              />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC097]/40 bg-white/10 text-[#DFC097]">
                    <Scissors className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold tracking-wide">
                      {SALON_CONFIG.name}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC097]">
                      {occasion} Edition
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#DFC097]/40 bg-[#DFC097]/15 px-3 py-1 text-[11px] font-semibold text-[#DFC097]">
                  <Sparkles className="h-3 w-3" />
                  {activeCard.badge}
                </span>
              </div>

              <div className="relative mt-9">
                <p className="text-xs uppercase tracking-[0.18em] text-white/60">
                  {activeCard.title}
                </p>
                <p className="mt-1 font-display text-5xl font-semibold text-[#DFC097]">
                  ₹{activeCard.price.toLocaleString("en-IN")}
                </p>
                <p className="mt-2 text-xs text-white/80">{activeCard.perks}</p>
              </div>

              <div className="relative mt-8 flex items-end justify-between border-t border-white/15 pt-4 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/55">
                    Prepared For
                  </p>
                  <p className="mt-0.5 font-semibold text-white">
                    {recipientName.trim() || "Valued Guest"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-white/55">
                    Validity
                  </p>
                  <p className="mt-0.5 font-semibold text-[#DFC097]">
                    {activeCard.validity}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOrderGiftCard}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order This Digital Card on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
