/* ============================================================
   Café Restaurant de la Radio — Configuration du site
   ------------------------------------------------------------
   Métadonnées partagées par script.js (améliorations JS
   uniquement). Le contenu essentiel est écrit en dur dans
   index.html : la page reste lisible avec JavaScript désactivé.

   Règle de données : SEULES les informations vérifiées
   ci-dessous peuvent apparaître sur le site. Le téléphone et
   les horaires ne sont PAS vérifiés — ils restent absents.
   ============================================================ */
"use strict";

/* Global volontaire : script.js lit window.SITE_CONFIG. */
window.SITE_CONFIG = {
  /* Identité — vérifiée */
  businessName: "Café Restaurant de la Radio",
  tagline: "Café-restaurant suisse et français au cœur de Genève",

  /* Lieu — adresse VÉRIFIÉE via Google Maps */
  address: "Boulevard Carl-Vogt 73, 1205 Genève, Suisse",
  mapsLink:
    "https://www.google.com/maps/place/Caf%C3%A9+Restaurant+de+la+Radio/@46.197007,6.137938,17z",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Caf%C3%A9+Restaurant+de+la+Radio,+Boulevard+Carl-Vogt+73,+1205+Gen%C3%A8ve,+Suisse",

  /* Réputation — note Google VÉRIFIÉE le 2026-10-13 */
  rating: 4.2,
  reviewCount: 310,
  ratingSource: "Google",
  ratingVerifiedDate: "13 octobre 2026",

  /* Contact — e-mail + Facebook VÉRIFIÉS.
     Téléphone et horaires NON vérifiés : null, jamais affichés. */
  email: "restaurantdelaradio@gmail.com",
  facebook: "https://www.facebook.com/100063825651984",
  phone: null,
  hours: null,

  /* Mention légale — formulation exigée, en français */
  disclaimer:
    "Aperçu conceptuel par Vince J.. Ceci n'est pas le site officiel du Café Restaurant de la Radio."
};
