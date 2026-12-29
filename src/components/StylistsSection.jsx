import { Check, Star, UserCheck } from "lucide-react";
import { STYLISTS } from "../data/salonData";

export default function StylistsSection({ selectedStylist, onSelectStylist }) {
  return (
    <section
      id="stylists"
      className="border-t border-[#12352B]/10 bg-white/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
              Senior Artists
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
              Meet Our Master Stylists
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52615B]">
            Tap <strong className="text-[#12352B]">Book with Stylist</strong> to reserve your favorite expert directly in your WhatsApp booking.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {STYLISTS.map((stylist) => {
            const isSelected = selectedStylist === stylist.name;
            return (
              <div
                key={stylist.id}
                className={`group overflow-hidden rounded-3xl border transition-all ${
                  isSelected
                    ? "border-[#12352B] bg-[#F2ECE3] ring-1 ring-[#12352B]/30"
                    : "border-[#12352B]/10 bg-white hover:border-[#C69C6D]"
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={stylist.image}
                    alt={`${stylist.name} — ${stylist.role}`}
                    loading="lazy"
                    className="aspect-[4/4.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#12352B]/90 px-2.5 py-1 text-xs font-semibold text-[#DFC097] backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {stylist.rating}
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A47949]">
                    {stylist.role} • {stylist.experience}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-[#12352B]">
                    {stylist.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#52615B]">{stylist.specialty}</p>

                  <button
                    type="button"
                    onClick={() => onSelectStylist(stylist.name)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "bg-[#12352B] text-[#FBF9F5] hover:bg-[#1E4D3F]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" />
                        Selected for Booking
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-4 w-4 text-[#DFC097]" />
                        Book with {stylist.name.split(" ")[0]}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
