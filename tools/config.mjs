// Réglages du site : une seule source pour les liens, le nom et les coordonnées.
// Changer de domaine un jour (CNAME) : modifier BASE, puis `node tools/build.mjs`.
export const BASE = "https://santamariasanchez.github.io/EPCoaching/";
export const APP = "https://ep-coaching.vercel.app";
export const BUILD_DATE = process.env.SITE_DATE || new Date().toISOString().slice(0, 10);

export const NAME = "Emmanuel Santamaria Sanchéz";
export const LINKS = {
  audit: `${APP}/s/site/audit`, // 30 min, sans frais, compté puis renvoyé vers la réservation
  app: `${APP}/s/site/auth/client`, // inscription, clic compté comme venu du site
  login: `${APP}/auth/client?mode=login`,
  support: `${APP}/support`,
  cgu: `${APP}/legal/cgu`,
  cgv: `${APP}/legal/cgv`,
  privacy: `${APP}/legal/confidentialite`,
  // Coordonnées publiées à la demande d'Emmanuel (24/12/2026).
  whatsapp: "https://wa.me/33672469085",
  tel: "tel:+33672469085",
  mail: "mailto:peccoux.manu@gmail.com",
};
export const PHONE = "06 72 46 90 85";
export const MAIL = "peccoux.manu@gmail.com";

export const SOCIALS = [
  ["instagram", "Instagram", "https://www.instagram.com/santamariasanchezep_/"],
  ["tiktok", "TikTok", "https://www.tiktok.com/@santamariasanchez_"],
  ["youtube", "YouTube", "https://www.youtube.com/@santamaria_sanchez"],
  ["threads", "Threads", "https://www.threads.com/@santamariasanchezep_"],
];

// Toutes les façons dont on le cherche.
export const ALIASES = ["Emmanuel Santamaria Sanchez", "Emmanuel Santamaria", "Santamaria Sanchez", "Santamaria Sanchéz", "Emmanuel Peccoux", "Peccoux Emmanuel", "Manu Peccoux"];
