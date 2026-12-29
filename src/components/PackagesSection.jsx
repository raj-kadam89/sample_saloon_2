import { Check, Sparkles } from "lucide-react";
import { PACKAGES } from "../data/salonData";

export default function PackagesSection({ selectedPackageId, onSelectPackage }) {
  return (
    <section id="packages" className="border-t border-[#12352B]/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
            Signature Combos
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
            Botanical Rituals with Extra Savings
          </h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            const savings = pkg.originalPrice - pkg.price;

            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                  pkg.featured
                    ? "border-[#12352B] bg-[#12352B] text-[#FBF9F5] shadow-xl shadow-[#12352B]/15"
                    : "border-[#12352B]/12 bg-white text-[#12352B]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                        pkg.featured
                          ? "bg-[#DFC097] text-[#12352B]"
                          : "bg-[#F2ECE3] text-[#12352B]"
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {pkg.audience}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        pkg.featured ? "text-[#DFC097]" : "text-emerald-700"
                      }`}
                    >
                      Save ₹{savings}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold">{pkg.name}</h3>

                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="text-3xl font-bold">
                      ₹{pkg.price.toLocaleString("en-IN")}
                    </span>
                    <span
                      className={`text-sm line-through ${
                        pkg.featured ? "text-white/45" : "text-[#52615B]/60"
                      }`}
                    >
                      ₹{pkg.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span
                      className={`text-xs ${
                        pkg.featured ? "text-white/70" : "text-[#52615B]"
                      }`}
                    >
                      • {pkg.duration}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? "text-[#DFC097]" : "text-[#C69C6D]"
                          }`}
                        />
                        <span className={pkg.featured ? "text-white/90" : "text-[#52615B]"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className={`mt-7 w-full rounded-full py-3 text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-emerald-600 text-white"
                      : pkg.featured
                      ? "bg-[#DFC097] text-[#12352B] hover:bg-[#ebd4b3]"
                      : "bg-[#12352B] text-[#FBF9F5] hover:bg-[#1E4D3F]"
                  }`}
                >
                  {isSelected ? "Ritual Selected ✓" : "Book This Ritual"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
