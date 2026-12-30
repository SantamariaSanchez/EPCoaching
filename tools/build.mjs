// Générateur du site EP Coaching : `node tools/build.mjs`.
// Node seul, aucune dépendance. Écrit des fichiers HTML ordinaires, commités
// tels quels (GitHub Pages). Une page de vente, quelques pages utiles, et
// d'anciennes adresses qui renvoient vers la bonne page (tools/redirects.json).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BASE, APP, BUILD_DATE, NAME, LEGAL_NAME, LINKS, PHONE, MAIL, SOCIALS, ALIASES, BRAND_PAGES, LINKEDIN, PERSON_ID, ORG_ID, INDEXNOW_KEY } from "./config.mjs";
import { FAQ } from "./faq.mjs";
import { homeBody } from "./home.mjs";
import { esc, icon, social, resolve } from "./kit.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const V = BUILD_DATE.replace(/-/g, "");
const strip = (s) => String(s).replace(/<[^>]+>/g, "");

const ANNECY = { "@type": "PostalAddress", addressLocality: "Annecy", postalCode: "74600", addressRegion: "Haute-Savoie", addressCountry: "FR" };
const PERSON = {
  "@context": "https://schema.org", "@type": "Person", "@id": PERSON_ID,
  name: NAME, givenName: "Emmanuel", familyName: "Santamaria Sanchéz", alternateName: ALIASES,
  description: `${NAME}, coach en musculation et nutrition né à Girardota (Colombie) et installé à Annecy. Fondateur d'EP Coaching, il accompagne en ligne des femmes et des hommes de 18 ans et plus : perdre du gras, prendre du muscle ou reprendre la salle.`,
  jobTitle: "Coach en musculation et nutrition", url: BASE + "a-propos/", image: BASE + "assets/img/emmanuel-santamaria-sanchez.webp",
  birthPlace: { "@type": "Place", name: "Girardota, Antioquia, Colombie" },
  homeLocation: { "@type": "Place", name: "Annecy, Haute-Savoie, France", address: ANNECY },
  worksFor: { "@id": ORG_ID }, knowsLanguage: ["fr", "es"], sameAs: [...SOCIALS.map((s) => s[2]), LINKEDIN, `${APP}/a-propos`],
};
const ORG = {
  "@context": "https://schema.org", "@type": ["Organization", "ProfessionalService"], "@id": ORG_ID,
  name: "EP Coaching", legalName: LEGAL_NAME, alternateName: "EPCoaching", url: BASE,
  logo: BASE + "assets/img/logo.webp", image: BASE + "assets/img/og.jpg",
  slogan: "Construis un corps qui te ressemble.",
  description: `Appli et coaching en ligne en musculation et nutrition, faits pour chaque personne, avec ${NAME}.`,
  address: ANNECY, telephone: "+33672469085", email: MAIL, areaServed: { "@type": "Country", name: "France" },
  founder: { "@id": PERSON["@id"] }, sameAs: [...SOCIALS.map((s) => s[2]), ...BRAND_PAGES, APP],
};
const faqLd = (items) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })),
});

function header(path) {
  const r = (h) => resolve(h, path);
  const home = path === "/" ? "" : r("/");
  return `<header class="top" data-top>
    <a class="top-logo" href="${r("/")}" aria-label="EP Coaching, accueil"><img src="${r("/assets/img/logo.webp")}" alt="" width="58" height="32" /></a>
    <nav class="top-nav" id="menu" aria-label="Navigation">
      <a href="${home}#appli">L'appli</a><a href="${home}#coaching">Le coaching</a><a href="${home}#emmanuel">Emmanuel</a><a href="${home}#questions">Questions</a>
      <a class="top-login" href="${LINKS.login}">Se connecter</a>
    </nav>
    <a class="top-icon" href="${LINKS.whatsapp}" target="_blank" rel="noopener" aria-label="M'écrire sur WhatsApp">${icon("whatsapp")}</a>
    <a class="btn btn-s" href="${LINKS.app}">S'inscrire</a>
    <button class="top-menu" type="button" aria-controls="menu" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>
  </header>`;
}

function footer(path) {
  const r = (h) => resolve(h, path);
  return `<footer class="foot">
    <div class="foot-in">
      <a href="${r("/")}" aria-label="EP Coaching, accueil"><img src="${r("/assets/img/logo.webp")}" alt="" width="73" height="40" loading="lazy" /></a>
      <ul class="foot-social">${SOCIALS.map(([k, n, u]) => `<li><a href="${u}" target="_blank" rel="noopener me" aria-label="${n}">${social(k)}</a></li>`).join("")}</ul>
      <nav class="foot-links" aria-label="Pages">
        <a href="${r("/a-propos/")}">À propos</a><a href="${r("/faq/")}">Questions</a><a href="${APP}/reponses">Réponses musculation</a><a href="${r("/contact/")}">Contact</a><a href="${r("/securite/")}">Tes données</a><a href="${r("/legal/mentions-legales/")}">Mentions légales</a><a href="${LINKS.privacy}">Confidentialité</a><a href="${LINKS.cgv}">CGV</a><a href="${r("/legal/cookies/")}">Cookies</a>
      </nav>
      <p>© ${BUILD_DATE.slice(0, 4)} EP Coaching, ${LEGAL_NAME} EI, Annecy</p>
    </div>
  </footer>`;
}

const crumbs = (name, url) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: BASE }, { "@type": "ListItem", position: 2, name, item: url }],
});

function page({ path, title, description, body, ld = [], noindex = false, cls = "", light = false }) {
  const r = (h) => resolve(h, path);
  const url = BASE + path.slice(1);
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />${noindex ? '\n  <meta name="robots" content="noindex" />' : ""}
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${BASE}assets/img/og.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="fr_FR" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#F9DDE3" />
  <link rel="icon" href="${r("/favicon.ico")}?v=3" sizes="any" />
  <link rel="apple-touch-icon" href="${r("/apple-touch-icon.png")}?v=3" />
  <link rel="preload" href="${r("/assets/fonts/inter.woff2")}" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${r("/assets/css/ep.css")}?v=${V}" />
  <script>document.documentElement.classList.add("js")</script>
  ${[...ld, ...(path === "/" ? [] : [crumbs(title, url)]), ORG, PERSON].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n  ")}
</head>
<body class="${cls}">
  <a class="skip" href="#contenu">Aller au contenu</a>
  ${header(path)}
  <main id="contenu">
${body}
  </main>
  ${footer(path)}
  <script src="${r("/assets/js/ep.js")}?v=${V}" defer></script>
</body>
</html>
`;
}

// Garde-fous : aucun tiret long, aucun prix, aucun nombre écrit en lettres.
function lint(path, html) {
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ");
  if (/[–—]/.test(text)) throw new Error(`Tiret long dans ${path}`);
  if (/\d\s?(€|euros?\b)/i.test(text)) throw new Error(`Prix affiché dans ${path}`);
  const mots = text.match(/(?<![\p{L}])(deux|trois|quatre|cinq|sept|huit|neuf|dix|douze|vingt|trente|cent)(?![\p{L}])/iu);
  if (mots) throw new Error(`Nombre en lettres (« ${mots[0]} ») dans ${path}`);
}

// « ? », « : » et « ! » ne passent jamais seuls à la ligne.
const insecables = (h) => h.replace(/>[^<]+</g, (t, i) => (/<script[^>]*$/.test(h.slice(Math.max(0, i - 40), i)) ? t : t.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0")));

const pages = [];
function emit(p) {
  const html = insecables(page(p));
  lint(p.path, html);
  write(p.path, html);
  if (!p.noindex) pages.push(p.path);
}
function write(path, html) {
  const file = join(ROOT, path.endsWith(".html") ? path.slice(1) : path.slice(1) + "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const doc = (title, lead, content) => `<article class="doc"><h1>${title}</h1>${lead ? `<p class="doc-lead">${lead}</p>` : ""}${content}</article>`;
const faqHtml = (items) => `<div class="faq">${items.map((f) => `<details><summary><span>${esc(f.q)}</span></summary><div class="faq-a"><p>${f.a}</p></div></details>`).join("")}</div>`;
const contactList = `<ul class="ways">
  <li><a href="${LINKS.whatsapp}" target="_blank" rel="noopener">${icon("whatsapp")}<span>WhatsApp</span></a></li>
  <li><a href="${LINKS.tel}">${icon("phone")}<span>${PHONE}</span></a></li>
  <li><a href="${LINKS.mail}">${icon("mail")}<span>${MAIL}</span></a></li>
</ul>`;

// ── Accueil ──────────────────────────────────────────────────────────────
const homeFaq = FAQ.filter((f) => f.home);
emit({
  path: "/", cls: "home",
  title: "Emmanuel Santamaria Sanchéz, coach sportif en ligne",
  description: "Tu t'entraînes et tu veux que ça se voie : ton programme, tes repas et tes progrès dans une seule appli, avec ou sans coach. 60 jours gratuits, sans carte bancaire.",
  body: homeBody({ faq: faqHtml(homeFaq), contact: contactList }),
  ld: [faqLd(homeFaq), { "@context": "https://schema.org", "@type": "WebSite", name: "EP Coaching", url: BASE, inLanguage: "fr-FR" }],
});

// ── Pages utiles ─────────────────────────────────────────────────────────
emit({
  path: "/a-propos/", title: `${NAME}, EP Coaching (${LEGAL_NAME} EI)`,
  description: `Coach en musculation et nutrition né en Colombie, installé à Annecy. Il accompagne en ligne les personnes qui s'entraînent et veulent enfin voir leurs résultats.`,
  body: `<article class="doc doc-photo"><img src="../assets/img/emmanuel-santamaria-sanchez.webp" alt="${NAME} au bord du lac d'Annecy" width="537" height="671" />
    <div><h1>${NAME}</h1>
    <p class="doc-lead">Coach en musculation et nutrition, fondateur d'EP Coaching.</p>
    <p>J'aide les personnes qui s'entraînent sans obtenir ce qu'elles veulent : perdre du gras, prendre du muscle, reprendre après un arrêt. L'objectif est un corps harmonieux, et la confiance qui revient avec.</p>
    <p>Un régime qui supprime tout ou un programme parfait tenu 3&nbsp;semaines ne changent pas grand-chose. Je préfère un plan plus simple, que tu suis vraiment, et que l'on adapte quand ta semaine change.</p>
    <p>Je suis né en Colombie, je vis à Annecy et je m'entraîne depuis mes 14 ans. Je prépare la scène en Classic Physique, objectif 2028. C'est long, et cela m'apprend chaque jour ce que je te demande&nbsp;: avancer sans te punir.</p>
    <p>Tu n'as pas besoin d'attendre que tout soit parfait pour commencer.</p>
    <dl class="faits"><div><dt>Né à</dt><dd>Girardota, Colombie</dd></div><div><dt>Vit à</dt><dd>Annecy, bientôt Paris</dd></div><div><dt>Parle</dt><dd>Français et espagnol</dd></div><div><dt>Entreprise</dt><dd>EP Coaching<br />${LEGAL_NAME}&nbsp;EI</dd></div></dl>
    <p><a class="btn" href="${LINKS.audit}">Réserver mon audit</a></p>${contactList}</div></article>`,
  ld: [{ "@context": "https://schema.org", "@type": "ProfilePage", url: BASE + "a-propos/", mainEntity: { "@id": PERSON["@id"] } }],
});
// Les réponses détaillées vivent sur l'appli : des liens directs, pour la personne et pour Google.
const ANSWERS = [
  ["musculation-2-fois-par-semaine", "La musculation 2 fois par semaine, ça suffit ?"],
  ["premiere-fois-a-la-salle-de-sport", "Ta première fois à la salle de sport"],
  ["musculation-combien-de-temps-resultats", "En combien de temps la musculation se voit ?"],
  ["perdre-du-gras-et-prendre-du-muscle", "Perdre du gras et prendre du muscle en même temps"],
  ["poids-qui-ne-bouge-pas", "Mon poids ne bouge pas : c'est du muscle ou du gras ?"],
  ["stagner-en-musculation", "Je stagne en musculation, je fais quoi ?"],
  ["seance-de-30-minutes", "Une séance de 30 minutes, ça vaut le coup ?"],
];
const answersHtml = `<h2>Les réponses en détail</h2><ul class="answers">${ANSWERS.map(([slug, q]) => `<li><a href="${APP}/reponses/${slug}">${esc(q)}</a></li>`).join("")}</ul>`;
emit({ path: "/faq/", title: "Questions fréquentes sur le coaching EP", description: "Débuter la musculation, manger sans tout peser, rater une semaine, le prix, l'audit : les réponses d'Emmanuel.", body: doc("Tes questions", "", faqHtml(FAQ) + answersHtml), ld: [faqLd(FAQ)] });
emit({ path: "/contact/", title: "Contacter Emmanuel, EP Coaching", description: "Écris à Emmanuel sur WhatsApp, par email ou par téléphone, ou réserve un audit de 30 minutes en visio, sans frais.", body: doc("Parlons de ton objectif", "Écris-moi où tu préfères. Pour un vrai point sur ta situation, réserve l'audit : 30 minutes en visio, sans frais.", `<p><a class="btn" href="${LINKS.audit}">Réserver mon audit</a></p>${contactList}<p class="doc-small">Un problème avec l'appli ? <a href="${LINKS.support}">Ouvre l'assistance</a>.</p>`), ld: [{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact EP Coaching", url: BASE + "contact/" }] });
emit({
  path: "/securite/", title: "Tes données dans l'appli EP Coaching", description: "Accès cloisonnés, photos privées, connexion chiffrée, données hébergées dans l'Union européenne.",
  body: doc("Tes données restent à toi", "", `<h2>Qui voit quoi</h2><p>Tu vois tes données, et ton coach voit celles de ses clients. Cette règle est appliquée directement dans la base de données.</p>
  <h2>Tes photos</h2><p>Elles sont rangées dans un espace privé, accessible par des liens qui expirent.</p>
  <h2>Où elles sont</h2><p>La base de données est hébergée en Allemagne, dans l'Union européenne. Les échanges avec l'appli sont chiffrés (HTTPS). Les paiements passent par Stripe : EP Coaching ne garde pas tes coordonnées bancaires.</p>
  <h2>Partir quand tu veux</h2><p>Dans l'appli, ouvre Plus puis Paramètres : tu peux exporter tes données ou supprimer ton compte toi-même.</p>
  <p class="doc-small">Tu as repéré une faille ? <a href="${LINKS.support}">Signale-la ici</a>, elle passe en priorité. Le détail est dans la <a href="${LINKS.privacy}">politique de confidentialité</a>.</p>`),
});
emit({
  path: "/legal/mentions-legales/", noindex: true, title: "Mentions légales, EP Coaching", description: "Éditeur, directeur de la publication, hébergeur et propriété intellectuelle.",
  body: doc("Mentions légales", "", `<h2>Éditeur du site</h2><p>EP Coaching, activité exercée par ${LEGAL_NAME}, entrepreneur individuel.<br />SIRET : 104 838 172 00013<br />Adresse : 8 Rue de la Jonchère, 74600 Annecy, France.<br />Téléphone : <a href="${LINKS.tel}">${PHONE}</a><br />Email : <a href="${LINKS.mail}">${MAIL}</a></p>
  <h2>Directeur de la publication</h2><p>${LEGAL_NAME}.</p>
  <h2>Hébergement du site</h2><p>GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
  <h2>Application EP Coaching</h2><p>L'application accessible à l'adresse ep-coaching.vercel.app est hébergée par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. Sa base de données est hébergée par Supabase, dans l'Union européenne. Son utilisation est régie par ses <a href="${LINKS.cgu}">conditions générales d'utilisation</a>, ses <a href="${LINKS.cgv}">conditions générales de vente</a> et sa <a href="${LINKS.privacy}">politique de confidentialité</a>.</p>
  <h2>Propriété intellectuelle</h2><p>L'ensemble des contenus de ce site (textes, photos, logo, éléments graphiques) est la propriété d'EP Coaching, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.</p>
  <h2>Crédits</h2><p>Photos : Santamaria Sanchéz. Polices : Inter et Playfair Display, sous licence SIL Open Font.</p>`),
});
emit({
  path: "/legal/cookies/", noindex: true, title: "Cookies, EP Coaching", description: "Ce site ne dépose aucun cookie et ne charge rien depuis un autre service.",
  body: doc("Cookies", "Ce site n'en dépose aucun.", `<p>Pas de statistiques, pas de publicité, pas de réseau social. Les polices et les images sont hébergées avec le site : rien n'est chargé depuis un autre service.</p>
  <h2>Quand tu cliques sur « Réserver »</h2><p>Tu arrives sur l'application EP Coaching, qui compte le clic puis t'ouvre l'agenda de réservation.</p>
  <h2>Dans l'application</h2><p>Elle utilise uniquement les cookies nécessaires à ta connexion et au fonctionnement de ton compte. Le détail est dans sa <a href="${LINKS.privacy}">politique de confidentialité</a>.</p>`),
});
writeFileSync(join(ROOT, "404.html"), page({ path: "/", noindex: true, title: "Page introuvable, EP Coaching", description: "Cette page n'existe plus.", body: doc("Cette page n'existe plus", "", `<p><a class="btn" href="${BASE}">Revenir à l'accueil</a></p>`) }).replace(/href="#(appli|coaching|emmanuel|questions)"/g, `href="${BASE}#$1"`).replace(/(href|src)="(\.\/|assets\/|a-propos\/|faq\/|contact\/|securite\/|legal\/|favicon|apple-)/g, (m, a, b) => `${a}="${new URL(BASE).pathname}${b === "./" ? "" : b}`));

// ── Anciennes adresses ───────────────────────────────────────────────────
const redirects = JSON.parse(readFileSync(join(ROOT, "tools/redirects.json"), "utf8"));
for (const [from, to] of Object.entries(redirects)) {
  const target = to.startsWith("http") ? to : BASE + to.slice(1);
  write(from, `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8" /><title>EP Coaching</title><meta name="robots" content="noindex" /><link rel="canonical" href="${target}" /><meta http-equiv="refresh" content="0; url=${target}" /></head><body><p><a href="${target}">Continuer vers EP Coaching</a></p></body></html>\n`);
}

// Le plan du site liste aussi les pages publiques de l'appli : les 2 adresses sont vérifiées
// dans Google Search Console, qui accepte alors un seul plan pour les 2. Le 30/12/2026, Google
// ne connaissait que 2 pages de l'appli sur 23. Une page ajoutée à l'appli : tools/app-pages.json.
const appPages = JSON.parse(readFileSync(join(ROOT, "tools/app-pages.json"), "utf8"));
const urls = [...pages.map((p) => `  <url><loc>${BASE}${p.slice(1)}</loc><lastmod>${BUILD_DATE}</lastmod></url>`), ...appPages.map((p) => `  <url><loc>${APP}${p}</loc></url>`)];
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
writeFileSync(join(ROOT, "llms.txt"), `# EP Coaching

> Coaching en ligne de 6 mois en musculation et nutrition avec ${NAME}, coach installé à Annecy. Pour les femmes et les hommes de 18 ans et plus qui vont à la salle et n'arrivent pas à leur objectif.

## Qui est ${NAME}
- Nom légal : ${LEGAL_NAME}. L'entreprise EP Coaching est à ce nom.
- Coach en musculation et nutrition, fondateur d'EP Coaching et de l'appli EP Coaching. 
- Né à Girardota (Antioquia, Colombie), installé à Annecy (Haute-Savoie, France). Parle français et espagnol.
- S'entraîne pour monter sur scène en 2028, en Classic Physique. C'est un objectif, pas un titre obtenu.
- Pages de référence : ${BASE}a-propos/ et ${APP}/a-propos

## L'appli
- Programme de musculation et repas faits à partir de quelques questions, agenda, liste de courses, suivi des charges et des photos.
- 60 jours gratuits, sans carte bancaire. Inscription : ${LINKS.app}

## Le coaching, 6 mois avec Emmanuel
- Programme, alimentation et étapes faits pour la personne, point chaque semaine, exercices corrigés en vidéo, questions au coach dans l'appli.
- Audit stratégique : 30 minutes en visio avec Emmanuel, sans frais : ${LINKS.audit}
- Le prix se donne pendant l'audit. Aucun résultat n'est garanti.
- Contact : WhatsApp ou téléphone +33 ${PHONE.slice(1)}, ${MAIL}

## Questions
${FAQ.map((f) => `- ${f.q} ${strip(f.a)}`).join("\n")}

## Réseaux
${SOCIALS.map(([, n, u]) => `- ${n} : ${u}`).join("\n")}
`);
writeFileSync(join(ROOT, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
console.log(`${pages.length} pages, ${Object.keys(redirects).length} redirections`);
