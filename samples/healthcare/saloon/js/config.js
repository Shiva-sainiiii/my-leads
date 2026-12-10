/* =====================================================
   EDIT YOUR SALON DETAILS IN THIS FILE ONLY.
   Replace demo contact details, address, photos and prices before publishing.
   ===================================================== */
const PHOTO = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

const CFG = {
  name: "Your Salon Name",
  tagline: "Unisex salon & makeup studio",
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
    { t: "Haircut & Styling", d: "Cuts, blow-dries and styling that suit your face and your routine.", img: PHOTO("photo-1562322140-8baeececf3df", 900) },
    { t: "Men’s Grooming", d: "Sharp cuts, beard shaping and clean shaves, done right.", img: PHOTO("photo-1503951914875-452162b0f3f1", 900) },
    { t: "Bridal Makeup", d: "Makeup that lasts through the pheras, the photos and the party.", img: PHOTO("photo-1487412947147-5cebf100ffc2", 900) },
    { t: "Party Makeup", d: "Shaadi, sangeet, farewell or just a night out. We've got you.", img: PHOTO("photo-1522337360788-8b13dee7a37e", 900) },
    { t: "Skin & Facial Care", d: "Facials and clean-ups for tired, tanned or dull skin.", img: PHOTO("photo-1570172619644-dfd03ed5d881", 900) },
    { t: "Hair Colour & Spa", d: "Global colour, highlights and spa to bring dry hair back to life.", img: PHOTO("photo-1519699047748-de8e457a634e", 900) }
  ],
  marquee: ["Haircut", "Colour", "Facial", "Bridal", "Beard", "Keratin", "Hair Spa", "Mehndi"],
  alsoOffer: ["Waxing", "Threading", "Manicure", "Pedicure", "Keratin", "Mehndi", "Clean-up", "De-tan", "Head massage"],
  prices: {
    "Women": [["Haircut", "₹299"], ["Hair Spa", "₹799"], ["Hair Colour (global)", "₹1,499"], ["Facial (Glow)", "₹699"], ["Clean-up", "₹399"], ["Threading (eyebrow)", "₹30"], ["Manicure", "₹399"], ["Pedicure", "₹499"]],
    "Men": [["Haircut", "₹149"], ["Beard Trim", "₹79"], ["Shave", "₹69"], ["Hair Colour", "₹499"], ["Head Massage", "₹149"], ["Facial", "₹499"], ["De-tan", "₹399"], ["Haircut + Beard", "₹199"]],
    "Bridal": [["Bridal Makeup", "₹7,999 onwards"], ["Engagement Makeup", "₹3,999 onwards"], ["Party Makeup", "₹1,999 onwards"], ["Hair Styling", "₹799 onwards"], ["Saree Draping", "₹399"], ["Pre-bridal Package", "Enquire"]]
  },
  why: [
    ["Honest advice", "We'll tell you what suits you, even if it means a smaller bill."],
    ["Men and women", "One roof, one team, whatever you came in for."],
    ["Prices upfront", "You'll know the cost before we pick up the scissors."],
    ["Book in a minute", "Send your slot on WhatsApp, we'll confirm it."]
  ]
};
