/* =====================================================
   ✏️  SIRF YAHI FILE EDIT KARNI HAI
   Salon ka naam, number, address, prices, photos – sab yahin se change hota hai.
   ===================================================== */
const U = (id, w = 1400) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

const CFG = {
  name: "Your Salon Name",          // 👈 salon ka naam
  tagline: "Unisex Salon & Makeup Studio",
  city: "Rohtak, Haryana",         // 👈 city
  phone: "+91 98XXX XXXXX",         // 👈 call number (jaisa dikhana hai)
  phoneLink: "+9198XXXXXXXX",       // 👈 call link (bina space)
  whatsapp: "9198XXXXXXXX",         // 👈 WhatsApp number: 91 + 10 digit, bina + / space
  address: "Shop No. __, Main Market, Rohtak, Haryana",
  mapQuery: "Rohtak, Haryana",      // 👈 Google Maps par jo search karte ho (salon ka naam + area)
  instagram: "https://instagram.com/yoursalon",
  hours: [
    ["Monday – Saturday", "10:00 AM – 8:00 PM"],
    ["Sunday", "11:00 AM – 6:00 PM"]
  ],

  /* ---- Photos (Unsplash). Apni photo lagani ho to path likho: "img/my-photo.jpg" ---- */
  img: {
    hero:  U("ZY45fhFPYqM", 1800),
    about: U("_C-S7LqxHPw", 1200),
    gallery: [
      U("2DDqluGVwZA"), U("ydd_DCROCTA"), U("Czt4lRpb0wg"),
      U("cSb1Bm5ZAxk"), U("codY8UmLlu0"), U("Bv8pYo9RJno"),
      U("I2qtMgu8IJA"), U("yYSPFj5Gauo"), U("ZY45fhFPYqM")
    ]
  },

  /* ---- Services (cards) ---- */
  services: [
    { t: "Haircut & Styling",    d: "Trendy cuts, blow-dry aur styling – ladies & kids.", img: U("2DDqluGVwZA", 900) },
    { t: "Men's Grooming",       d: "Fade, classic cuts aur modern hairstyles.",           img: U("ydd_DCROCTA", 900) },
    { t: "Beard & Shave",        d: "Clean shave, beard shaping aur trimming.",             img: U("I2qtMgu8IJA", 900) },
    { t: "Bridal Makeup",        d: "Shaadi ke din ke liye long-lasting makeup.",           img: U("Czt4lRpb0wg", 900) },
    { t: "Party & Event Makeup", d: "Party, engagement aur functions ke liye glam look.",   img: U("Bv8pYo9RJno", 900) },
    { t: "Facial & Skin Care",   d: "Glow facial, clean-up aur skin treatments.",           img: U("yYSPFj5Gauo", 900) }
  ],
  alsoOffer: "Hair Colour • Keratin • Hair Spa • Waxing • Threading • Manicure • Pedicure • Mehndi",

  /* ---- Price list (SAMPLE prices hain – apne hisaab se badlo) ---- */
  prices: {
    "Women": [
      ["Haircut", "₹299"], ["Hair Spa", "₹799"], ["Hair Colour (global)", "₹1,499"],
      ["Facial (Glow)", "₹699"], ["Clean-up", "₹399"], ["Threading (eyebrow)", "₹30"],
      ["Manicure", "₹399"], ["Pedicure", "₹499"]
    ],
    "Men": [
      ["Haircut", "₹149"], ["Beard Trim", "₹79"], ["Shave", "₹69"],
      ["Hair Colour", "₹499"], ["Head Massage", "₹149"], ["Facial", "₹499"],
      ["De-tan", "₹399"], ["Haircut + Beard", "₹199"]
    ],
    "Bridal": [
      ["Bridal Makeup", "₹7,999 se"], ["Engagement Makeup", "₹3,999 se"],
      ["Party Makeup", "₹1,999 se"], ["Hair Styling", "₹799 se"],
      ["Saree Draping", "₹399"], ["Pre-bridal Package", "Call karein"]
    ]
  },

  why: [
    ["Hygienic Tools", "Har client ke baad tools sanitise kiye jaate hain."],
    ["Experienced Stylists", "Men & women dono ke liye trained team."],
    ["Easy Booking", "WhatsApp par 30 second mein appointment."],
    ["Fair Pricing", "Clear price list, koi hidden charge nahi."]
  ]
};
