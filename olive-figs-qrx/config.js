/* ============================================================
   Olive & Figs — demo restaurant site (config.js)
   Business data lives here; script.js uses it for enhancement.
   Verified facts only (checked 2026-10-13). Nothing invented.
   Hours: not verified — not shown anywhere.
   ============================================================ */
window.OliveAndFigsConfig = {
  business: {
    name: "Olive & Figs",
    tagline: "Steak · Filipino fusion · near IT Park, Cebu City",
    description:
      "Tucked at Unit A5, The Esplanade on Salinas Drive in Lahug, Olive & Figs " +
      "plates up hearty steak dishes alongside Filipino fusion comfort food — " +
      "the kind of place couples and barkadas land after a long day near IT Park. " +
      "This restaurant has no website of its own: it lives on its Facebook page " +
      "and word of mouth.",
    address: {
      street: "Unit A5, The Esplanade, Salinas Drive, Lahug",
      city: "Cebu City, Philippines",
      landmark: "Near IT Park"
    },
    phone: {
      display: "+63 32 401 4629",
      tel: "+63324014629"
    },
    email: "olive.and.figs.restaurant@gmail.com",
    facebook: "https://www.facebook.com/profile.php?id=61560228458535",
    mapsUrl: "https://www.google.com/maps/search/Olive+%26+Figs,+Salinas+Drive,+Cebu+City,+Philippines",
    website: null, // none — Facebook-only presence
    hours: null    // not verified — never shown
  },

  rating: {
    source: "Google",
    value: 4.1,
    count: 68,
    verifiedDate: "2026-10-13"
  },

  /* Dishes mentioned by guests in public reviews. NOT a menu —
     no prices, no claim these are on the current menu. */
  guestFavorites: [
    { name: "Steak Bites", note: "Mentioned by guests in public reviews" },
    { name: "Tomahawk Pork Chop", note: "Mentioned by guests in public reviews" },
    { name: "Truffle Fries", note: "Mentioned by guests in public reviews" },
    { name: "Salads", note: "Mentioned by guests in public reviews" },
    { name: "Boneless Fried Chicken", note: "Mentioned by guests in public reviews" },
    { name: "Gourmet Pizzas", note: "Mentioned by guests in public reviews" },
    { name: "Pastas", note: "Mentioned by guests in public reviews" },
    { name: "Fresh Seafood", note: "Mentioned by guests in public reviews" }
  ],

  hero: {
    eyebrow: "Steak · Filipino Fusion · Near IT Park",
    headline: "Olive & Figs",
    subheadline:
      "A cozy date-night steak spot on Salinas Drive, Lahug — steak plates, " +
      "Filipino fusion, and shareable comfort food, just minutes from IT Park, Cebu City.",
    ctaPrimary: { label: "Call us", href: "tel:+63324014629" },
    ctaSecondary: { label: "Get directions", href: "https://www.google.com/maps/search/Olive+%26+Figs,+Salinas+Drive,+Cebu+City,+Philippines" }
  },

  footer: {
    credit: "Concept preview by Vince J.. Not the official site of Olive & Figs.",
    built: "Custom-coded demo — no booking or ordering here, just a hello."
  }
};
