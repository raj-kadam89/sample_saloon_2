import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import { FAQS, GALLERY_ITEMS, REVIEWS } from "../data/salonData";

export default function FaqAndReviews() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section id="gallery" className="border-t border-[#12352B]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
                Studio Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
                Inside Sample Saloon
              </h2>
            </div>
            <p className="text-sm text-[#52615B]">
              Calm botanical rituals, precision cuts, and radiant bridal transformations.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-[#12352B]/10 bg-white"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A47949]">
                    {item.tag}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#12352B]">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="reviews"
        className="border-t border-[#12352B]/10 bg-[#F2ECE3]/65 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Reviews */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
                Client Love
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
                Trusted by 640+ Regulars
              </h2>

              <div className="mt-6 space-y-4">
                {REVIEWS.map((review) => (
                  <div
                    key={review.name}
                    className="rounded-2xl border border-[#12352B]/10 bg-white p-5"
                  >
                    <div
                      className="flex items-center gap-0.5 text-[#C69C6D]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#52615B]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-[#12352B]/8 pt-3 text-xs">
                      <span className="font-semibold text-[#12352B]">
                        {review.name}
                      </span>
                      <span className="font-medium text-[#A47949]">
                        {review.service}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Smart FAQ Accordion */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
                Quick Answers
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
                Frequently Asked Questions
              </h2>

              <div className="mt-6 space-y-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-2xl border border-[#12352B]/10 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[#12352B] hover:bg-[#FBF9F5]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#A47949] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#12352B]/8 px-5 py-3.5 text-sm leading-relaxed text-[#52615B]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
