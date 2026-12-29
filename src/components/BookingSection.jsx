import { useMemo, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  Tag,
  Ticket,
  User,
  UserCheck,
  X,
} from "lucide-react";
import {
  COUPONS,
  PACKAGES,
  QUICK_NOTE_CHIPS,
  SALON_CONFIG,
  SERVICES,
  STYLISTS,
  TIME_SLOTS,
  UI_COPY,
  buildWhatsAppUrl,
} from "../data/salonData";

function getUpcomingDates(count = 6) {
  const days = [];
  const now = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const shortLabel =
      i === 0
        ? "Today"
        : i === 1
        ? "Tomorrow"
        : d.toLocaleDateString("en-IN", { weekday: "short" });
    const dateLabel = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
    const fullLabel = d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    days.push({ iso, shortLabel, dateLabel, fullLabel });
  }
  return days;
}

function buildGoogleCalendarUrl({ dateIso, slot, title, details }) {
  const [timePart, meridiem] = slot.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  const pad = (n) => String(n).padStart(2, "0");
  const dateCompact = dateIso.replace(/-/g, "");
  const start = `${dateCompact}T${pad(hours)}${pad(minutes)}00`;
  const endHour = Math.min(hours + 1, 22);
  const end = `${dateCompact}T${pad(endHour)}${pad(minutes)}00`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details,
    location: SALON_CONFIG.address,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const STYLIST_CHOICES = ["Any Available Expert", ...STYLISTS.map((s) => s.name)];

export default function BookingSection({
  lang,
  selectedServiceIds,
  onToggleService,
  selectedPackageId,
  onClearPackage,
  onSelectPackageOnly,
  selectedStylist,
  onChangeStylist,
}) {
  const t = UI_COPY[lang];
  const upcomingDates = useMemo(() => getUpcomingDates(6), []);

  const [selectedDate, setSelectedDate] = useState(upcomingDates[0].iso);
  const [selectedSlot, setSelectedSlot] = useState("11:00 AM");
  const [selectedNotes, setSelectedNotes] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [appliedCouponCode, setAppliedCouponCode] = useState("FIRST15");
  const [errorMsg, setErrorMsg] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);
  const [bookingPass, setBookingPass] = useState(null);

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const selectedPackage = useMemo(
    () => PACKAGES.find((p) => p.id === selectedPackageId) || null,
    [selectedPackageId]
  );

  const subtotal = useMemo(() => {
    const servicesSum = selectedServices.reduce((sum, s) => sum + s.price, 0);
    return servicesSum + (selectedPackage ? selectedPackage.price : 0);
  }, [selectedServices, selectedPackage]);

  const activeCoupon = useMemo(
    () => COUPONS.find((c) => c.code === appliedCouponCode) || null,
    [appliedCouponCode]
  );

  const discountAmount = useMemo(() => {
    if (!activeCoupon || subtotal < activeCoupon.minAmount) return 0;
    if (activeCoupon.type === "percent") {
      return Math.min(
        Math.round((subtotal * activeCoupon.value) / 100),
        activeCoupon.maxDiscount
      );
    }
    return Math.min(activeCoupon.value, subtotal);
  }, [activeCoupon, subtotal]);

  const finalTotal = Math.max(subtotal - discountAmount, 0);

  const formattedDate = useMemo(() => {
    const preset = upcomingDates.find((d) => d.iso === selectedDate);
    if (preset) return `${preset.shortLabel} (${preset.fullLabel})`;
    if (!selectedDate) return "Not selected";
    const parsed = new Date(`${selectedDate}T00:00:00`);
    return parsed.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }, [selectedDate, upcomingDates]);

  const toggleNote = (note) => {
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((item) => item !== note) : [...prev, note]
    );
  };

  const visibleServices = showAllServices ? SERVICES : SERVICES.slice(0, 8);

  const handleConfirmWhatsApp = (e) => {
    e.preventDefault();
    if (selectedServices.length === 0 && !selectedPackage) {
      setErrorMsg("Please tap at least 1 service or package above.");
      return;
    }
    if (!customerName.trim()) {
      setErrorMsg("Please enter your name so we can create your Digital Pass.");
      return;
    }
    const cleanPhone = customerPhone.replace(/\D/g, "");
    if (cleanPhone.length > 0 && cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number (or leave blank).");
      return;
    }

    setErrorMsg("");

    const passId = `SS-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemNames = [];
    const itemLines = [];

    if (selectedPackage) {
      itemNames.push(selectedPackage.name);
      itemLines.push(`• Ritual: ${selectedPackage.name} (₹${selectedPackage.price})`);
    }
    selectedServices.forEach((service) => {
      itemNames.push(service.name);
      itemLines.push(`• ${service.name} (₹${service.price})`);
    });

    const messageLines = [
      `Hello *${SALON_CONFIG.name}*! I would like to confirm my appointment.`,
      `*Booking Pass ID:* #${passId}`,
      "",
      `*Client:* ${customerName.trim()}`,
      cleanPhone ? `*Mobile:* ${cleanPhone}` : null,
      `*Stylist:* ${selectedStylist}`,
      `*Date:* ${formattedDate}`,
      `*Time Slot:* ${selectedSlot}`,
      "",
      `*Selected Services:*`,
      ...itemLines,
      "",
      discountAmount > 0
        ? `*Coupon Applied:* ${activeCoupon.code} (-₹${discountAmount})`
        : null,
      `*Estimated Payable:* ₹${finalTotal.toLocaleString("en-IN")}`,
      selectedNotes.length > 0 ? `*Notes:* ${selectedNotes.join(", ")}` : null,
      "",
      `Please confirm my slot. Thank you!`,
    ].filter((line) => line !== null);

    const whatsappUrl = buildWhatsAppUrl(messageLines.join("\n"));
    const calendarUrl = buildGoogleCalendarUrl({
      dateIso: selectedDate,
      slot: selectedSlot,
      title: `${SALON_CONFIG.name} Appointment (#${passId})`,
      details: `Services: ${itemNames.join(", ")} | Stylist: ${selectedStylist} | Est. Total: ₹${finalTotal} | Desk: ${SALON_CONFIG.displayPhone}`,
    });

    setBookingPass({
      passId,
      name: customerName.trim(),
      stylist: selectedStylist,
      date: formattedDate,
      slot: selectedSlot,
      items: itemNames,
      total: finalTotal,
      coupon: discountAmount > 0 ? activeCoupon.code : null,
      whatsappUrl,
      calendarUrl,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="booking"
      className="border-t border-[#12352B]/10 bg-white/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A47949]">
            {t.bookingBadge}
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#12352B] sm:text-4xl">
            {t.bookingHeading}
          </h2>
          <p className="mt-2 text-sm text-[#52615B]">{t.bookingSub}</p>
        </div>

        {/* Digital Booking Pass Banner when confirmed */}
        {bookingPass && (
          <div className="mt-7 rounded-3xl border border-emerald-600/30 bg-emerald-50/90 p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#12352B] text-[#DFC097]">
                  <Ticket className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Digital Pass Ready
                    </span>
                    <span className="rounded-full bg-[#12352B] px-2.5 py-0.5 text-xs font-bold text-[#DFC097]">
                      #{bookingPass.passId}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#12352B]">
                    {bookingPass.name} • {bookingPass.date} at {bookingPass.slot}
                  </p>
                  <p className="mt-0.5 text-xs text-[#52615B]">
                    {bookingPass.items.join(", ")} • Est. ₹
                    {bookingPass.total.toLocaleString("en-IN")}
                    {bookingPass.coupon ? ` (${bookingPass.coupon} applied)` : ""}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={bookingPass.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#12352B]/20 bg-white px-4 py-2 text-xs font-semibold text-[#12352B] hover:border-[#12352B]"
                >
                  <CalendarPlus className="h-4 w-4 text-[#A47949]" />
                  Add to Google Calendar
                </a>
                <a
                  href={bookingPass.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Re-open WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        <form
          onSubmit={handleConfirmWhatsApp}
          className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start"
          noValidate
        >
          {/* Left column: Tap-first booking steps */}
          <div className="space-y-6 rounded-3xl border border-[#12352B]/12 bg-[#FBF9F5] p-5 sm:p-7 lg:col-span-7">
            {/* Step 1: Services & Packages */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <label className="text-sm font-semibold text-[#12352B]">
                  1. Tap Services or Ritual Package
                </label>
                <span className="text-xs text-[#52615B]">Multi-select</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PACKAGES.map((pkg) => {
                  const active = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() =>
                        active ? onClearPackage() : onSelectPackageOnly(pkg.id)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#12352B] bg-[#12352B] text-[#DFC097]"
                          : "border-[#C69C6D]/50 bg-white text-[#12352B] hover:border-[#12352B]"
                      }`}
                    >
                      <Sparkles className="h-3 w-3 text-[#C69C6D]" />
                      {pkg.name} • ₹{pkg.price}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {visibleServices.map((service) => {
                  const active = selectedServiceIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-[#12352B] bg-[#12352B] text-white"
                          : "border-[#12352B]/12 bg-white text-[#12352B] hover:border-[#12352B]/40"
                      }`}
                    >
                      {active && <Check className="h-3 w-3 text-[#DFC097]" />}
                      <span>{service.name}</span>
                      <span className={active ? "text-white/75" : "text-[#52615B]"}>
                        ₹{service.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              {SERVICES.length > 8 && (
                <button
                  type="button"
                  onClick={() => setShowAllServices((prev) => !prev)}
                  className="mt-2.5 text-xs font-semibold text-[#A47949] hover:underline"
                >
                  {showAllServices
                    ? "Show fewer services"
                    : `+ Show all ${SERVICES.length} services`}
                </button>
              )}
            </div>

            {/* Step 2: Stylist */}
            <div className="border-t border-[#12352B]/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12352B]">
                <UserCheck className="h-4 w-4 text-[#C69C6D]" />
                2. Preferred Stylist
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {STYLIST_CHOICES.map((name) => {
                  const active = selectedStylist === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => onChangeStylist(name)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#12352B] bg-[#12352B] text-[#DFC097]"
                          : "border-[#12352B]/12 bg-white text-[#12352B] hover:border-[#12352B]/40"
                      }`}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Date */}
            <div className="border-t border-[#12352B]/10 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="flagship-date"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12352B]"
                >
                  <Calendar className="h-4 w-4 text-[#C69C6D]" />
                  3. Pick Date
                </label>
                <input
                  id="flagship-date"
                  type="date"
                  min={upcomingDates[0].iso}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="rounded-lg border border-[#12352B]/15 bg-white px-2.5 py-1 text-xs font-medium text-[#12352B] focus:border-[#12352B] focus:outline-none"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {upcomingDates.map((day) => {
                  const active = selectedDate === day.iso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDate(day.iso)}
                      className={`rounded-xl border px-2 py-2.5 text-center transition-all ${
                        active
                          ? "border-[#12352B] bg-[#12352B] text-white"
                          : "border-[#12352B]/12 bg-white text-[#12352B] hover:border-[#12352B]/40"
                      }`}
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-wide opacity-80">
                        {day.shortLabel}
                      </span>
                      <span className="mt-0.5 block text-xs font-bold">
                        {day.dateLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Time Slot */}
            <div className="border-t border-[#12352B]/10 pt-5">
              <label className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12352B]">
                <Clock className="h-4 w-4 text-[#C69C6D]" />
                4. Pick Time Slot
              </label>

              <div className="mt-3 space-y-3">
                {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                  <div key={period} className="flex flex-wrap items-center gap-2">
                    <span className="w-20 text-xs font-semibold text-[#52615B]">
                      {period}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {slots.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#12352B] bg-[#12352B] text-white"
                                : "border-[#12352B]/12 bg-white text-[#12352B] hover:border-[#12352B]/40"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 5: Minimal Details */}
            <div className="border-t border-[#12352B]/10 pt-5">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12352B]">
                <User className="h-4 w-4 text-[#C69C6D]" />
                5. Your Name &amp; Optional Mobile
              </span>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="flagship-name"
                    className="mb-1 block text-xs font-medium text-[#52615B]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="flagship-name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="e.g. Sneha / Aditya"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="w-full rounded-xl border border-[#12352B]/15 bg-white px-3.5 py-2.5 text-sm text-[#12352B] placeholder:text-[#52615B]/60 focus:border-[#12352B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="flagship-phone"
                    className="mb-1 block text-xs font-medium text-[#52615B]"
                  >
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="flagship-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value.replace(/[^\d]/g, ""));
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="w-full rounded-xl border border-[#12352B]/15 bg-white px-3.5 py-2.5 text-sm text-[#12352B] placeholder:text-[#52615B]/60 focus:border-[#12352B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <span className="block text-xs font-medium text-[#52615B]">
                  Optional Quick Notes (Tap to add):
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_NOTE_CHIPS.map((chip) => {
                    const active = selectedNotes.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleNote(chip)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                          active
                            ? "border-[#12352B] bg-[#12352B] text-white"
                            : "border-[#12352B]/12 bg-white text-[#52615B] hover:border-[#12352B]/35"
                        }`}
                      >
                        {active ? `✓ ${chip}` : `+ ${chip}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Royal Emerald Summary + 1-Tap Coupons */}
          <div className="rounded-3xl border border-[#12352B]/20 bg-[#12352B] p-6 text-[#FBF9F5] shadow-xl lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/12 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC097]">
                  Digital Pass Summary
                </p>
                <h3 className="mt-1 text-2xl font-semibold">{SALON_CONFIG.name}</h3>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#DFC097]">
                Pay at Salon
              </span>
            </div>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-white/75">
                <span>Stylist</span>
                <span className="font-semibold text-white">{selectedStylist}</span>
              </div>
              <div className="flex items-center justify-between text-white/75">
                <span>Date</span>
                <span className="font-semibold text-white">{formattedDate}</span>
              </div>
              <div className="flex items-center justify-between text-white/75">
                <span>Time Slot</span>
                <span className="font-semibold text-white">{selectedSlot}</span>
              </div>
            </div>

            {/* Selected items */}
            <div className="mt-4 border-t border-white/12 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Selected Services
              </p>

              {selectedServices.length === 0 && !selectedPackage ? (
                <p className="mt-2 rounded-xl border border-dashed border-white/20 p-3 text-xs text-white/70">
                  Tap any service or package to add it here.
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {selectedPackage && (
                    <li className="flex items-center justify-between gap-2 rounded-xl bg-white/8 px-3 py-2 text-xs">
                      <span>
                        <strong className="text-[#DFC097]">Ritual:</strong>{" "}
                        {selectedPackage.name}
                      </span>
                      <span className="flex shrink-0 items-center gap-2 font-semibold">
                        ₹{selectedPackage.price}
                        <button
                          type="button"
                          onClick={onClearPackage}
                          aria-label={`Remove ${selectedPackage.name}`}
                          className="text-white/60 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    </li>
                  )}
                  {selectedServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white/8 px-3 py-2 text-xs"
                    >
                      <span>{service.name}</span>
                      <span className="flex shrink-0 items-center gap-2 font-semibold">
                        ₹{service.price}
                        <button
                          type="button"
                          onClick={() => onToggleService(service.id)}
                          aria-label={`Remove ${service.name}`}
                          className="text-white/60 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 1-Tap Coupon Selector */}
            <div className="mt-4 border-t border-white/12 pt-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#DFC097]">
                <Tag className="h-3.5 w-3.5" />
                1-Tap Offer Coupons
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {COUPONS.map((coupon) => {
                  const eligible = subtotal >= coupon.minAmount;
                  const active = appliedCouponCode === coupon.code && eligible;
                  return (
                    <button
                      key={coupon.code}
                      type="button"
                      disabled={!eligible}
                      onClick={() =>
                        setAppliedCouponCode(active ? null : coupon.code)
                      }
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                        active
                          ? "border-[#DFC097] bg-[#DFC097] text-[#12352B]"
                          : eligible
                          ? "border-white/20 bg-white/5 text-white hover:border-[#DFC097]"
                          : "cursor-not-allowed border-white/10 bg-white/5 text-white/35"
                      }`}
                    >
                      {coupon.code} • {coupon.label.split("•")[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price breakdown */}
            <div className="mt-4 space-y-1.5 border-t border-white/12 pt-4 text-sm">
              <div className="flex justify-between text-white/75">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-300">
                  <span>Coupon ({activeCoupon.code})</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-1">
                <span className="font-medium text-white">Estimated Payable</span>
                <span className="text-2xl font-bold text-[#DFC097]">
                  ₹{finalTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-400/40 bg-red-500/15 px-3.5 py-2.5 text-xs font-medium text-red-200"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.confirmBtn}</span>
            </button>

            <p className="mt-3 text-center text-[11px] text-white/60">
              Sends directly to {SALON_CONFIG.displayPhone} • Instant Pass + Calendar link
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
