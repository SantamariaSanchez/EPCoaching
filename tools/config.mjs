// Réglages du site : une seule source pour les liens, le nom et les coordonnées.
// Changer de domaine un jour (CNAME) : modifier BASE, puis `node tools/build.mjs`.
export const BASE = "https://santamariasanchez.github.io/EPCoaching/";
export const APP = "https://ep-coaching.vercel.app";
export const BUILD_DATE = process.env.SITE_DATE || new Date().toISOString().slice(0, 10);

export const NAME = "Emmanuel Santamaria Sanchéz";
// Le nom de l'entreprise individuelle (« EI » est obligatoire à côté). Il est
// dans le pied de page et la fiche d'À propos, comme sur n'importe quel site
// d'indépendant : jamais de phrase qui explique qu'il a 2 noms.
export const LEGAL_NAME = "Emmanuel Peccoux";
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
export const LINKEDIN = "https://fr.linkedin.com/in/emmanuelsantamariasanch%C3%A9z";

// Les pages de l'entreprise (identifiants lus dans les comptes connectés le 25/12/2026).
export const BRAND_PAGES = ["https://www.linkedin.com/company/146645699/", "https://www.facebook.com/1300029156523458"];

// La même personne et la même entreprise sur le site et sur l'appli : les 2
// utilisent ces identifiants, pour que Google et les IA n'en voient qu'une.
export const PERSON_ID = `${APP}/a-propos#fondateur`;
export const ORG_ID = `${APP}/#entreprise`;

// Clé IndexNow (Bing, et les IA qui s'en servent) : publique par principe,
// c'est le fichier <clé>.txt à la racine du site qui prouve qu'il est à nous.
export const INDEXNOW_KEY = "3f9c1a7e5b2d4c86a0e1f7d95b3c2a48";

// Toutes les façons dont on le cherche.
export const ALIASES = ["Emmanuel Santamaria Sanchez", "Emmanuel Santamaria", "Santamaria Sanchez", "Santamaria Sanchéz", "Emmanuel Peccoux", "Peccoux Emmanuel", "Manu Peccoux"];
