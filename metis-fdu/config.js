/* ============================================================================
   Café Métis — configuration de la démo
   ----------------------------------------------------------------------------
   Source unique des données VÉRIFIÉES de l'établissement (Google Maps +
   menu public TheFork, vérifiées le 2026-10-13).
   Le HTML reste la source de vérité lisible sans JS ; ce fichier sert aux
   comportements JS (partages, ancres) et à la maintenance.
   phone: null et hours: null — NON VÉRIFIÉS, ne jamais afficher.
   ============================================================================ */
window.METIS_CONFIG = {
  business: {
    name: "Café Métis",
    address: "Boulevard Carl-Vogt 75, 1205 Genève, Suisse",
    mapsUrl: "https://www.google.com/maps/search/Café+Métis,+Boulevard+Carl-Vogt+75,+Geneva,+Switzerland",
    email: "metiscafe1205@gmail.com",
    facebook: "https://www.facebook.com/cafemetisgeneve/",
    phone: null,
    hours: null,
    rating: { value: "4,1", max: "5", count: 274, source: "Google", checked: "2026-10-13" }
  },
  menu: {
    priceRangeNote: "D'après le menu public TheFork — prix indicatifs, susceptibles d'avoir changé.",
    burgers: [
      { name: "Genferei", desc: "Steak, bacon fumé, cheddar." },
      { name: "Poulette", desc: "Poulet pané panko, cheddar." },
      { name: "Vaudois", desc: "Steak, tomme, bacon fumé." },
      { name: "Végé", desc: "Croquette de mozzarella." },
      { name: "Tessinois", desc: "Steak, parmesan, pesto." },
      { name: "Métis", desc: "Steak, cheddar — le burger signature." },
      { name: "Fribourgeois", desc: "Steak, vacherin, bacon fumé." }
    ],
    beers: ["Cardinal blonde", "Valaisanne", "Grimbergen blanche", "Schneider weisse", "Brooklyn lager"]
  },
  footerDisclaimer: "Aperçu conceptuel par Vince J.. Ceci n'est pas le site officiel du Café Métis."
};
