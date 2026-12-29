import { useMemo, useState } from "react";
import { Check, Clock, Plus, Search, X } from "lucide-react";
import { AUDIENCE_FILTERS, SERVICES } from "../data/salonData";

export default function ServicesSection({ selectedIds, onToggleService }) {
  const [audience, setAudience] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesAudience = audience === "all" || service.audience === audience;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q);
      return matchesAudience && matchesQuery;
    });
  }, [audience, searchQuery]);

  return (
    <section
      id="services"
      className="border-t border-[#12352B]/10 bg-white/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
              Atelier Menu
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
              Curated Services, Honest Pricing
            </h2>
          </div>

          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52615B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search haircut, facial, bridal..."
              aria-label="Search salon services"
              className="w-full rounded-full border border-[#12352B]/15 bg-[#FBF9F5] py-2.5 pl-10 pr-9 text-sm text-[#12352B] placeholder:text-[#52615B]/70 focus:border-[#12352B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52615B] hover:text-[#12352B]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter services by audience"
        >
          {AUDIENCE_FILTERS.map((filter) => {
            const active = audience === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAudience(filter.id)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#12352B] text-[#FBF9F5] shadow-sm"
                    : "border border-[#12352B]/15 bg-[#FBF9F5] text-[#52615B] hover:border-[#12352B]/40 hover:text-[#12352B]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const isSelected = selectedIds.includes(service.id);
            return (
              <div
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                  isSelected
                    ? "border-[#12352B] bg-[#F2ECE3]/80 ring-1 ring-[#12352B]/25"
                    : "border-[#12352B]/10 bg-white hover:border-[#C69C6D]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A47949]">
                      {service.category}
                    </span>
                    {service.popular && (
                      <span className="rounded-full bg-[#12352B]/8 px-2.5 py-0.5 text-[10px] font-semibold text-[#12352B]">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="font-sans text-base font-semibold text-[#12352B]">
                      {service.name}
                    </h3>
                    <span className="shrink-0 text-base font-bold text-[#12352B]">
                      ₹{service.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#52615B]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#12352B]/8 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#52615B]">
                    <Clock className="h-3.5 w-3.5 text-[#C69C6D]" />
                    {service.duration}
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "bg-[#F2ECE3] text-[#12352B] hover:bg-[#12352B] hover:text-[#FBF9F5]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Selected
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Select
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
