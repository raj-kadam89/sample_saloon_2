export const SALON_CONFIG = {
  name: "Sample Saloon",
  edition: "Royal Botanical Atelier",
  whatsappNumber: "919834009898",
  rawPhone: "9834009898",
  displayPhone: "+91 98340 09898",
  address: "Shop 12, Ground Floor, High Street Arcade, City Center",
  openHour: 10,
  closeHour: 21,
  timings: "Mon – Sun: 10:00 AM – 9:00 PM",
  rating: "4.9",
  reviewCount: "640+",
};

export const UI_COPY = {
  en: {
    tagline: "Royal Botanical Hair, Skin & Bridal Atelier",
    openNow: "Open Now • Till 9 PM",
    opensAt: "Opens 10 AM",
    navServices: "Services",
    navQuiz: "Style Finder",
    navStylists: "Stylists",
    navGifts: "Gift Cards",
    navBooking: "Book Slot",
    navContact: "Contact",
    bookNow: "Book Now",
    heroTitleStart: "Timeless Beauty,",
    heroTitleAccent: "Thoughtfully",
    heroTitleEnd: "Tailored to You.",
    heroDesc:
      "Experience calm luxury at Sample Saloon — bespoke haircuts, botanical skin rituals, precision grooming, and royal bridal artistry. Pick a service or take our 10-second style finder, apply offers, and book straight on WhatsApp.",
    heroPrimaryCta: "Book on WhatsApp",
    heroSecondaryCta: "Try 10-Sec Service Finder",
    bookingBadge: "Smart WhatsApp Booking",
    bookingHeading: "Tap, Apply Offer & Get Your Digital Pass",
    bookingSub:
      "Minimal typing — select services, apply a 1-tap coupon, and confirm on WhatsApp (9834009898) with an instant Google Calendar reminder.",
    confirmBtn: "Confirm on WhatsApp & Get Pass",
  },
  hi: {
    tagline: "रॉयल बॉटैनिकल हेयर, स्किन और ब्राइडल स्टूडियो",
    openNow: "अभी खुला है • रात 9 बजे तक",
    opensAt: "सुबह 10 बजे खुलेगा",
    navServices: "सेवाएँ",
    navQuiz: "स्टाइल फाइंडर",
    navStylists: "स्टाइलिस्ट",
    navGifts: "गिफ्ट कार्ड",
    navBooking: "बुक करें",
    navContact: "संपर्क",
    bookNow: "बुक करें",
    heroTitleStart: "खूबसूरती और स्टाइल,",
    heroTitleAccent: "खास आपके लिए",
    heroTitleEnd: "बनाया गया।",
    heroDesc:
      "Sample Saloon में पाएं लग्ज़री हेयरकट, बॉटैनिकल फेशियल, प्रीमियम मेन्स ग्रूमिंग और रॉयल ब्राइडल मेकअप। बस टैप करें, ऑफर लगाएं और 20 सेकंड में WhatsApp पर अपॉइंटमेंट बुक करें।",
    heroPrimaryCta: "WhatsApp पर बुक करें",
    heroSecondaryCta: "10-सेकंड स्टाइल फाइंडर",
    bookingBadge: "स्मार्ट WhatsApp बुकिंग",
    bookingHeading: "टैप करें, ऑफर लगाएं और डिजिटल पास पाएं",
    bookingSub:
      "कम से कम टाइपिंग — सर्विस चुनें, कूपन लगाएं और सीधे WhatsApp (9834009898) पर कन्फर्म करें।",
    confirmBtn: "WhatsApp पर कन्फर्म करें और पास पाएं",
  },
};

export const AUDIENCE_FILTERS = [
  { id: "all", label: "All" },
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "bridal", label: "Bridal & Event" },
];

export const SERVICES = [
  {
    id: "haircut-women",
    audience: "women",
    category: "Hair Atelier",
    name: "Signature Haircut & Silk Blowdry",
    description: "Tailored face-framing cut, botanical cleanse & bouncy silk blowout.",
    price: 699,
    duration: "45 min",
    popular: true,
  },
  {
    id: "keratin-smooth",
    audience: "women",
    category: "Hair Atelier",
    name: "Keratin Mirror-Shine Therapy",
    description: "Formaldehyde-free frizz smoothing & silk shine lasting 4+ months.",
    price: 3999,
    duration: "120 min",
    popular: true,
  },
  {
    id: "balayage-color",
    audience: "women",
    category: "Hair Atelier",
    name: "Ammonia-Free Balayage / Global Color",
    description: "Rich dimensional color with Olaplex bond care & luminous gloss.",
    price: 2899,
    duration: "95 min",
    popular: false,
  },
  {
    id: "botanical-spa",
    audience: "women",
    category: "Hair Atelier",
    name: "Botanical Argan & Rosemary Hair Spa",
    description: "Deep scalp detox, warm steam masque & relaxing pressure-point massage.",
    price: 999,
    duration: "50 min",
    popular: true,
  },
  {
    id: "mens-fade",
    audience: "men",
    category: "Men's Lounge",
    name: "Bespoke Fade / Executive Cut",
    description: "Precision skin-fade or scissor cut, cooling wash & matte styling.",
    price: 349,
    duration: "35 min",
    popular: true,
  },
  {
    id: "beard-ritual",
    audience: "men",
    category: "Men's Lounge",
    name: "Hot-Towel Beard Architecture",
    description: "Crisp beard sculpting, eucalyptus steam towel & organic beard oil.",
    price: 249,
    duration: "25 min",
    popular: true,
  },
  {
    id: "mens-detan",
    audience: "men",
    category: "Men's Lounge",
    name: "Botanical Charcoal De-Tan Facial",
    description: "Deep pore cleanse, instant sun-tan removal & hydrating calming mask.",
    price: 599,
    duration: "40 min",
    popular: false,
  },
  {
    id: "hydra-facial",
    audience: "women",
    category: "Skin & Spa",
    name: "7-Step Hydra Botanical Glow Facial",
    description: "Aqua exfoliation, painless pore clarity, LED therapy & collagen serum.",
    price: 1699,
    duration: "60 min",
    popular: true,
  },
  {
    id: "mani-pedi",
    audience: "women",
    category: "Skin & Spa",
    name: "Aroma Candle Manicure & Pedicure",
    description: "Warm botanical wax soak, cuticle care, massage & long-wear polish.",
    price: 1099,
    duration: "60 min",
    popular: false,
  },
  {
    id: "party-glam",
    audience: "bridal",
    category: "Bridal Suite",
    name: "HD Cocktail & Sangeet Makeup",
    description: "Luminous sweat-proof soft glam, lashes & bespoke floral/wave hairdo.",
    price: 3499,
    duration: "75 min",
    popular: true,
  },
  {
    id: "signature-bridal",
    audience: "bridal",
    category: "Bridal Suite",
    name: "Royal Airbrush Bridal Experience",
    description: "Complete luxury airbrush bridal look, hairdo, draping & touch-up kit.",
    price: 14999,
    duration: "180 min",
    popular: true,
  },
  {
    id: "groom-studio",
    audience: "men",
    category: "Bridal Suite",
    name: "Royal Groom Prep Ritual",
    description: "Executive cut, beard sculpt, hydra glow facial & camera-ready finish.",
    price: 2499,
    duration: "110 min",
    popular: false,
  },
];

export const PACKAGES = [
  {
    id: "pkg-exec-men",
    name: "Executive Grooming Ritual",
    audience: "For Men",
    price: 899,
    originalPrice: 1197,
    duration: "80 min",
    items: [
      "Bespoke Fade / Executive Cut",
      "Hot-Towel Beard Architecture",
      "Botanical Charcoal De-Tan Facial",
    ],
    featured: false,
  },
  {
    id: "pkg-emerald-glow",
    name: "Emerald Hair & Glow Ritual",
    audience: "Most Loved",
    price: 2299,
    originalPrice: 2997,
    duration: "125 min",
    items: [
      "Signature Haircut & Silk Blowdry",
      "Botanical Argan & Rosemary Hair Spa",
      "7-Step Hydra Botanical Glow Facial",
    ],
    featured: true,
  },
  {
    id: "pkg-bridal-pre",
    name: "Pre-Bridal Radiance Suite",
    audience: "Bridal Special",
    price: 5999,
    originalPrice: 7499,
    duration: "3.5 hrs",
    items: [
      "7-Step Hydra Botanical Glow Facial",
      "Full Body Botanical Polish & De-Tan",
      "Aroma Candle Manicure & Pedicure",
      "Botanical Argan Hair Spa",
    ],
    featured: false,
  },
];

export const STYLISTS = [
  {
    id: "stylist-meera",
    name: "Meera Nair",
    role: "Creative Hair Director",
    experience: "9+ Years",
    specialty: "Keratin, Balayage & Precision Cuts",
    rating: "4.9",
    image: "/images/stylist-1.jpg",
  },
  {
    id: "stylist-arjun",
    name: "Arjun Malhotra",
    role: "Master Barber & Grooming Lead",
    experience: "8+ Years",
    specialty: "Skin Fades, Beard Architecture & Groom Prep",
    rating: "5.0",
    image: "/images/stylist-2.jpg",
  },
  {
    id: "stylist-kavya",
    name: "Kavya Joshi",
    role: "Bridal & Skin Specialist",
    experience: "7+ Years",
    specialty: "Airbrush Bridal, Soft Glam & Hydra Facials",
    rating: "4.9",
    image: "/images/stylist-3.jpg",
  },
];

export const COUPONS = [
  {
    code: "FIRST15",
    label: "15% OFF • First Visit",
    type: "percent",
    value: 15,
    minAmount: 0,
    maxDiscount: 600,
  },
  {
    code: "GLOW200",
    label: "₹200 OFF • Orders ₹1,000+",
    type: "flat",
    value: 200,
    minAmount: 1000,
    maxDiscount: 200,
  },
  {
    code: "BRIDAL500",
    label: "₹500 OFF • Orders ₹3,000+",
    type: "flat",
    value: 500,
    minAmount: 3000,
    maxDiscount: 500,
  },
];

export const GIFT_CARDS = [
  {
    id: "gift-1000",
    title: "Pearl Glow E-Voucher",
    price: 1000,
    validity: "Valid 6 Months",
    badge: "Popular Gift",
    perks: "Redeemable on any haircut, spa or facial",
  },
  {
    id: "gift-2500",
    title: "Emerald Luxury Voucher",
    price: 2500,
    validity: "Valid 12 Months",
    badge: "Best Value",
    perks: "Includes complimentary hair wash & blowdry",
  },
  {
    id: "gift-5000",
    title: "Royal Bridal & Spa Card",
    price: 5000,
    validity: "Valid 12 Months",
    badge: "Signature",
    perks: "Priority VIP slot + complimentary manicure",
  },
  {
    id: "vip-pass",
    title: "Monthly VIP Grooming Pass",
    price: 1999,
    validity: "30 Days Unlimited",
    badge: "VIP Pass",
    perks: "2 Haircuts + 2 Beard/Blowdry + 1 De-Tan every month",
  },
];

export const QUIZ_RECOMMENDATIONS = {
  "hair-quick": {
    serviceId: "haircut-women",
    title: "Signature Haircut & Silk Blowdry",
    reason: "A crisp 45-minute refresh that instantly lifts volume and frame.",
    price: 699,
    duration: "45 min",
  },
  "hair-luxury": {
    serviceId: "botanical-spa",
    title: "Botanical Argan & Rosemary Hair Spa",
    reason: "Deeply nourishes dry strands with warm steam & scalp therapy.",
    price: 999,
    duration: "50 min",
  },
  "hair-transform": {
    serviceId: "keratin-smooth",
    title: "Keratin Mirror-Shine Therapy",
    reason: "Our #1 transformation for 4+ months of frizz-free mirror shine.",
    price: 3999,
    duration: "120 min",
  },
  "grooming-quick": {
    serviceId: "mens-fade",
    title: "Bespoke Fade / Executive Cut",
    reason: "Sharp, tailored fade finished with an invigorating wash.",
    price: 349,
    duration: "35 min",
  },
  "grooming-luxury": {
    packageId: "pkg-exec-men",
    title: "Executive Grooming Ritual (Combo)",
    reason: "Cut + Hot-Towel Beard + Charcoal De-Tan — saves ₹298!",
    price: 899,
    duration: "80 min",
  },
  "grooming-transform": {
    serviceId: "groom-studio",
    title: "Royal Groom Prep Ritual",
    reason: "Complete event-ready hair, beard & hydra glow overhaul.",
    price: 2499,
    duration: "110 min",
  },
  "skin-quick": {
    serviceId: "mens-detan",
    title: "Botanical Charcoal De-Tan Facial",
    reason: "Instant 40-minute brightness boost that clears dullness & tan.",
    price: 599,
    duration: "40 min",
  },
  "skin-luxury": {
    serviceId: "hydra-facial",
    title: "7-Step Hydra Botanical Glow Facial",
    reason: "Deep hydration, pore clarity & glass-skin radiance with zero downtime.",
    price: 1699,
    duration: "60 min",
  },
  "skin-transform": {
    packageId: "pkg-emerald-glow",
    title: "Emerald Hair & Glow Ritual (Combo)",
    reason: "Full head-to-toe refresh: Haircut + Hair Spa + 7-Step Hydra Facial.",
    price: 2299,
    duration: "125 min",
  },
  "bridal-quick": {
    serviceId: "party-glam",
    title: "HD Cocktail & Sangeet Makeup",
    reason: "Long-wear soft glam makeup & custom hair styling for any celebration.",
    price: 3499,
    duration: "75 min",
  },
  "bridal-luxury": {
    packageId: "pkg-bridal-pre",
    title: "Pre-Bridal Radiance Suite",
    reason: "Complete 4-ritual pre-wedding glow package with ₹1,500 savings.",
    price: 5999,
    duration: "3.5 hrs",
  },
  "bridal-transform": {
    serviceId: "signature-bridal",
    title: "Royal Airbrush Bridal Experience",
    reason: "Our flagship airbrush bridal artistry with draping & touch-up kit.",
    price: 14999,
    duration: "180 min",
  },
};

export const TIME_SLOTS = {
  Morning: ["10:00 AM", "11:00 AM", "12:00 PM"],
  Afternoon: ["01:30 PM", "03:00 PM", "04:30 PM"],
  Evening: ["06:00 PM", "07:00 PM", "08:00 PM"],
};

export const QUICK_NOTE_CHIPS = [
  "First time visit",
  "Need hair consultation",
  "Sensitive skin",
  "Wedding / Event",
  "Need parking info",
];

export const QUICK_QUERIES = [
  "Hi Sample Saloon, is a slot available today?",
  "Hi, please share Bridal / Groom package details.",
  "Hi, I want a consultation for Keratin / Hair Color.",
  "Hi, can you share details about Gift Cards & VIP Pass?",
];

export const FAQS = [
  {
    q: "Do I need to pay anything in advance to book?",
    a: "No advance payment is required for regular appointments. Simply reserve your slot via WhatsApp and pay comfortably at the salon via UPI, Card, or Cash.",
  },
  {
    q: "Are walk-ins welcome or is booking mandatory?",
    a: "Walk-ins are always welcome! However, booking a 20-second WhatsApp slot guarantees zero waiting time and your preferred senior stylist.",
  },
  {
    q: "Do you offer on-venue / home bridal makeup services?",
    a: "Yes! Our Bridal Suite team travels to wedding venues and homes for bridal and family makeup bookings. Tap the WhatsApp query button to check venue dates.",
  },
  {
    q: "Which hair and skincare brands do you use?",
    a: "We use 100% authentic salon-grade products including L'Oréal Professionnel, Olaplex, MoroccanOil, and dermatologist-tested botanical skincare.",
  },
  {
    q: "Can I reschedule my appointment if my plans change?",
    a: "Of course — just drop a quick message on our WhatsApp desk (9834009898) at least 2 hours before your slot and we'll happily move it.",
  },
];

export const GALLERY_ITEMS = [
  { src: "/images/service-hair.jpg", title: "Silk Blowout & Layers", tag: "Hair Atelier" },
  { src: "/images/service-grooming.jpg", title: "Precision Fade & Beard", tag: "Men's Lounge" },
  { src: "/images/service-facial.jpg", title: "Hydra Botanical Facial", tag: "Skin & Spa" },
  { src: "/images/service-bridal.jpg", title: "Royal Bridal Artistry", tag: "Bridal Suite" },
];

export const REVIEWS = [
  {
    name: "Ananya Deshmukh",
    service: "Emerald Hair & Glow Ritual",
    quote: "The emerald & cream interior feels so serene! Loved the 10-second style finder and instant coupon discount right on WhatsApp.",
  },
  {
    name: "Vikramaditya Rao",
    service: "Monthly VIP Grooming Pass",
    quote: "Best value salon pass in town. Arjun remembers my exact fade every time and booking takes literally two taps.",
  },
  {
    name: "Meghna Kulkarni",
    service: "Royal Airbrush Bridal",
    quote: "Kavya made me feel calm and radiant on my wedding day. Zero cakey feel, stayed fresh for 14 hours straight!",
  },
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
