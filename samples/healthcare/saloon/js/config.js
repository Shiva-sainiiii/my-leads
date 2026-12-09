/* =====================================================
   EDIT YOUR SALON DETAILS IN THIS FILE ONLY.
   Replace demo contact details, address, photos and prices before publishing.
   ===================================================== */
const PHOTO = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

const CFG = {
  name: "Your Salon Name",
  tagline: "UNISEX SALON & MAKEUP STUDIO",
  city: "Rohtak, Haryana",
  phone: "+91 98XXX XXXXX",
  phoneLink: "+9198XXXXXXXX",
  whatsapp: "9198XXXXXXXX",
  address: "Shop No. __, Main Market, Rohtak, Haryana",
  mapQuery: "Rohtak, Haryana",
  instagram: "https://instagram.com/yoursalon",
  hours: [
    ["Monday – Saturday", "10:00 AM – 8:00 PM"],
    ["Sunday", "11:00 AM – 6:00 PM"]
  ],
  img: {
    hero: PHOTO("photo-1560066984-138dadb4c035", 1500),
    heroSmall: PHOTO("photo-1522337360788-8b13dee7a37e", 900),
    about: PHOTO("photo-1521590832167-7bcbfaa6381f", 1200),
    gallery: [
      PHOTO("photo-1560066984-138dadb4c035", 1000),
      PHOTO("photo-1562322140-8baeececf3df", 1000),
      PHOTO("photo-1522337360788-8b13dee7a37e", 1000),
      PHOTO("photo-1487412947147-5cebf100ffc2", 1000),
      PHOTO("photo-1519699047748-de8e457a634e", 1000),
      PHOTO("photo-1521590832167-7bcbfaa6381f", 1000)
    ]
  },
  services: [
    { t: "Haircut & Styling", d: "Fresh cuts, blow-dries and styling shaped around you.", img: PHOTO("photo-1562322140-8baeececf3df", 900) },
    { t: "Men’s Grooming", d: "Clean cuts, beard detailing and everyday grooming.", img: PHOTO("photo-1503951914875-452162b0f3f1", 900) },
    { t: "Bridal Makeup", d: "A considered, camera-ready look for your special day.", img: PHOTO("photo-1487412947147-5cebf100ffc2", 900) },
    { t: "Party Makeup", d: "Polished looks for celebrations and special evenings.", img: PHOTO("photo-1522337360788-8b13dee7a37e", 900) },
    { t: "Skin & Facial Care", d: "A little reset with skin-focused care and attention.", img: PHOTO("photo-1570172619644-dfd03ed5d881", 900) },
    { t: "Hair Colour & Spa", d: "Rich colour, nourishing care and a fresh finish.", img: PHOTO("photo-1519699047748-de8e457a634e", 900) }
  ],
  alsoOffer: "Also available: Hair Colour • Keratin • Hair Spa • Waxing • Threading • Manicure • Pedicure • Mehndi",
  prices: {
    "Women": [["Haircut", "₹299"], ["Hair Spa", "₹799"], ["Hair Colour (global)", "₹1,499"], ["Facial (Glow)", "₹699"], ["Clean-up", "₹399"], ["Threading (eyebrow)", "₹30"], ["Manicure", "₹399"], ["Pedicure", "₹499"]],
    "Men": [["Haircut", "₹149"], ["Beard Trim", "₹79"], ["Shave", "₹69"], ["Hair Colour", "₹499"], ["Head Massage", "₹149"], ["Facial", "₹499"], ["De-tan", "₹399"], ["Haircut + Beard", "₹199"]],
    "Bridal": [["Bridal Makeup", "₹7,999 onwards"], ["Engagement Makeup", "₹3,999 onwards"], ["Party Makeup", "₹1,999 onwards"], ["Hair Styling", "₹799 onwards"], ["Saree Draping", "₹399"], ["Pre-bridal Package", "Enquire"]]
  },
  why: [
    ["Thoughtful service", "A welcoming experience from the moment you arrive."],
    ["Skilled hands", "Careful attention to detail for every style and service."],
    ["Easy booking", "Request your preferred slot directly on WhatsApp."],
    ["Clear pricing", "A sample menu to help you plan your visit."]
  ]
};
