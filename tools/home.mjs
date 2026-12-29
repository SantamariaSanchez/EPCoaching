// La page de vente. But : créer un compte dans l'appli. 2e choix : l'audit.
// Un écran = une idée. Le même bouton revient après chaque grand bloc, avec ce
// qu'il donne écrit dessous. Jamais de faux avis, de faux chiffre ni d'urgence.
import { LINKS } from "./config.mjs";
import { icon, NOTE } from "./kit.mjs";

const img = (n) => `assets/img/${n}.webp`;
const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const go = (txt = "Créer mon programme", cls = "") => `<a class="btn btn-l${cls}" href="${LINKS.app}">${txt}</a>`;
const phone = (n, alt, h, lazy = true) => `<div class="tel"><img src="${img(n)}" alt="${alt}" width="620" height="${h}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} /></div>`;

const hero = `
    <section class="hero">
      <canvas class="satin" data-satin="jour" aria-hidden="true"></canvas>
      <div class="hero-in">
        <div class="hero-txt">
          <h1><span>Tu vas à la salle,</span> <span>et t'arrives pas</span> <span>à ton objectif&nbsp;?</span></h1>
          <p class="lead">Tu réponds à quelques questions, l'appli te fait ton programme et tes repas, pour ce que tu veux et le temps que t'as. Quand t'arrives à la salle, tu sais quoi faire.</p>
          <div class="acts">
            ${go()}
            <span class="acts-note">${NOTE.replace(", ", ", <br />")}</span>
          </div>
          <p class="acts-2">Tu préfères en parler d'abord&nbsp;? <a href="${LINKS.audit}">Réserve 30&nbsp;min avec moi</a>, c'est sans frais.</p>
        </div>
        <div class="hero-pic">
          <div class="ombre"><img src="${img("emmanuel")}" alt="Emmanuel en débardeur rose, devant un miroir" width="446" height="789" fetchpriority="high" /></div>
          ${phone("app-pret", "Écran de l'appli : Ton appli est prête, 3 séances par semaine, fessiers et dos", 763, false)}
        </div>
      </div>
    </section>`;

// La vidéo dit ce qu'elle vit puis montre l'appli : le texte qui s'allumait ici répétait les mêmes phrases.
const film = `
    <section class="film" id="video">
      <h2>T'es à la salle, et tu sais pas par quelle machine commencer&nbsp;?</h2>
      <p class="lead">Regarde comment ça se passe avec l'appli.</p>
      <div class="film-c" data-film>
        <video controls playsinline preload="none" aria-label="Vidéo de présentation de l'appli EP Coaching, avec tout le texte à l'écran">
          <source src="assets/video/ep-coaching-v6-haut.mp4" type="video/mp4" media="(max-width: 720px)" />
          <source src="assets/video/ep-coaching-v6.mp4" type="video/mp4" />
        </video>
        <button type="button" data-film-go><picture><source srcset="assets/video/ep-coaching-v5-haut.webp" media="(max-width: 720px)" width="720" height="1280" /><img src="assets/video/ep-coaching-v5.webp" alt="" width="1280" height="720" loading="lazy" /></picture><span>${icon("play")}Voir la vidéo, 1 min 20</span></button>
      </div>
      <div class="suite">${go()}<p>${NOTE}</p></div>
    </section>`;

const faits = (l) => `<ul class="faits">${l.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>`;
const bloc = (cls, t, d, l, pic, alt, h) => `
      <article class="recu ${cls}">
        <div><h3>${t}</h3><p>${d}</p>${faits(l)}</div>
        ${phone(pic, alt, h)}
      </article>`;
const appli = `
    <section class="appli" id="appli">
      <h2>Ce que t'as dès l'inscription</h2>
${bloc("r-salle", "Ton programme", "Des machines simples, dans l'ordre, avec le nombre de séries. Tu valides, et la fois d'après tes charges sont déjà notées.", ["2 à 6 séances par semaine, c'est toi qui choisis", "En salle ou chez toi", "Les muscles que tu veux en premier"], "app-seance", "Écran d'une séance : presse à cuisses, 3 séries", 1033)}
${bloc("r-table", "Tes repas", "T'écris « une pizza et un tiramisu » et l'appli compte. Si t'as pas envie de compter, tu coches ce qui était prévu et tu passes à autre chose.", ["Un plan, tes calories, ou juste noter", "Ta liste de courses se fait avec", "Végé, sans gluten, sans lactose"], "app-repas", "Écran des repas : ce qu'il reste à manger et le dîner prévu", 1129)}
${bloc("r-nuit", "Tes progrès", "Y'a des semaines où ton poids bouge pas. Là, tu vois le reste : tes charges qui montent, tes séances tenues, tes photos côte à côte.", ["Tes records, exercice par exercice", "Tes photos restent privées", "Une flamme qui compte tes jours"], "app-progres", "Écran de la semaine : habitudes tenues et records battus", 1176)}
    </section>`;

const semaine = `
    <section class="semaine">
      <div class="semaine-txt">
        <h2>Ta semaine déborde&nbsp;? On allège.</h2>
        <p class="lead">T'as un partiel, un anniv et 3 jours de boulot ? Touche « Chargée », et regarde ce que l'appli fait de tes séances.</p>
        <div class="choix" role="group" aria-label="Ta semaine" data-choix>
          <button type="button" aria-pressed="true" data-k="ok">Tranquille</button><button type="button" aria-pressed="false" data-k="dur">Chargée</button><button type="button" aria-pressed="false" data-k="zero">J'ai tout lâché</button>
          <span aria-hidden="true"></span>
        </div>
      </div>
      <div class="agenda" data-agenda="ok">
        <div class="agenda-j" aria-hidden="true">${DAYS.map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="agenda-g" aria-hidden="true">
          <b class="blk seance a">Jambes</b><b class="blk seance b">Dos, bras</b><b class="blk seance c">Fesses</b>
          <b class="blk vie d">Cours</b><b class="blk vie e">Boulot</b><b class="blk vie f">Anniv de Léa</b><b class="blk pas g">Marche</b>
        </div>
        <p class="agenda-m" aria-live="polite" data-agenda-m>3 séances de 45 minutes. On y va.</p>
      </div>
    </section>`;

const etape = (pic, t, d) => `<li><img src="${img(pic)}" alt="" width="112" height="112" loading="lazy" /><h3>${t}</h3><p>${d}</p></li>`;
const etapes = `
    <section class="etapes" id="etapes">
      <h2>Tu commences comme ça</h2>
      <ol data-trait>
        ${etape("compte", "Tu crées ton compte", "Ton prénom, ton email et un mot de passe. C'est tout ce que je te demande.")}
        ${etape("question", "Tu réponds à quelques questions", "Ce que tu veux, tes jours, où tu t'entraînes et ce que tu manges.")}
        ${etape("haltere", "Tu ouvres ta séance", "Elle est dans l'appli, avec l'échauffement. T'as plus qu'à y aller.")}
      </ol>
      <div class="suite">${go("Commencer")}<p>${NOTE}</p></div>
    </section>`;

const exo = (pic, name, kg, i) => `<li style="--i:${i}"><img src="${img(pic)}" alt="" width="52" height="52" loading="lazy" /><span>${name}<small>3 séries</small></span><b data-count="${kg}">${kg}<small>kg</small></b><i>${icon("check")}</i></li>`;
// Ce qui change au fil des 6 mois : mêmes repères que l'appli (COACHING_STAGES), aucune date promise.
const TEMPS = [
  ["Les 3 premières semaines", "On cale ton plan dans ta vraie semaine, et je corrige tes mouvements."],
  ["Ensuite", "Tu mets plus lourd, et on change ce qui coince au fur et à mesure."],
  ["Vers 3 à 4 mois", "En général, c'est là que ça commence à se voir. Ça dépend de toi et de ton point de départ."],
  ["Le dernier mois", "On fait le bilan, et tu sais continuer sans moi."],
];
const coaching = `
    <section class="methode" id="coaching">
      <h2>Et si tu veux quelqu'un avec toi</h2>
      <p class="lead">Je t'accompagne pendant 6 mois. Tu gardes la même appli, et dedans, y'a moi.</p>
      <div class="trio">
        <article class="scene salle" data-scene>
          <h3>À la salle</h3>
          <p>Je fais ton programme moi-même. Tu filmes une série, je te dis quoi corriger.</p>
          <ul class="exos" aria-hidden="true">${exo("cuisses", "Presse à cuisses", 45, 0)}${exo("dos", "Tirage vertical", 25, 1)}${exo("fessiers", "Hip thrust", 40, 2)}</ul>
        </article>
        <article class="scene table" data-scene>
          <h3>À table</h3>
          <p>Tu gardes ce que t'aimes. Le resto du samedi rentre dans le plan.</p>
          <div class="plat" aria-hidden="true">
            <div class="anneau"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="51" /><circle class="anneau-v" cx="60" cy="60" r="51" pathLength="100" /></svg><span>Samedi<b>C'est bon</b></span></div>
            <p class="saisie"><i>${icon("pen")}</i><span data-type="resto avec des potes">resto avec des potes</span></p>
          </div>
        </article>
        <article class="scene nuit" data-scene>
          <h3>Quand tu doutes</h3>
          <p>Tu m'écris dans l'appli. C'est moi qui te réponds.</p>
          <div class="chat" aria-hidden="true">
            <p class="elle">J'ai raté ma séance d'hier</p>
            <p class="lui"><img src="${img("visage")}" alt="" width="34" height="34" loading="lazy" /><span>C'est pas grave. On la met vendredi, et tu gardes le reste.</span></p>
            <p class="elle">ok ça me va 🤍</p>
          </div>
        </article>
      </div>
      <ol class="temps">${TEMPS.map(([quand, quoi]) => `<li><h3>${quand}</h3><p>${quoi}</p></li>`).join("")}</ol>
    </section>`;

const carte = (cls, t, sous, l, bouton, note) => `<article class="offre ${cls}"><h3>${t}</h3><p class="offre-s">${sous}</p>${faits(l)}${bouton}<p class="offre-n">${note}</p></article>`;
const choisir = `
    <section class="offres" id="choisir">
      <h2>De ton côté, ou avec moi&nbsp;?</h2>
      <div class="offres-2">
        ${carte("o-appli", "Avec l'appli", "Tu commences aujourd'hui", ["Ton programme, fait à partir de tes réponses", "Tes repas et ta liste de courses", "Ta semaine rangée dans l'agenda", "Tes charges, tes photos, tes progrès"], go(), NOTE)}
        ${carte("o-moi", "Avec l'appli et moi", "6 mois, ensemble", ["Tout ce qu'il y a dans l'appli", "Un plan que je fais à partir de ta vraie semaine", "Tes mouvements corrigés en vidéo", "Un point chaque semaine", "Tes questions, et c'est moi qui réponds"], `<a class="btn btn-l btn-clair" href="${LINKS.audit}">Réserver mon audit</a>`, "30 min en visio, sans frais. Si je peux pas t'aider, je te le dis.")}
      </div>
    </section>`;

const emmanuel = `
    <section class="lac" id="emmanuel">
      <div class="lac-fond" aria-hidden="true"></div>
      <div class="lac-in">
        <img src="${img("emmanuel-santamaria-sanchez")}" alt="Emmanuel Santamaria Sanchéz au bord du lac d'Annecy" width="537" height="671" loading="lazy" />
        <div>
          <h2>Moi, c'est Emmanuel.</h2>
          <p>Je suis né en Colombie et j'habite à Annecy. J'ai commencé la salle à 14 ans, et je m'entraîne pour monter sur scène en 2028, en Classic Physique.</p>
          <p>J'aime écouter et aider, et c'est comme ça que je coache : je t'écoute d'abord, et je t'aide à arriver à ton objectif sans t'interdire de vivre.</p>
          <p class="mots"><span>Hypersensibilité</span><span>Harmonie</span><span>Empathie</span></p>
        </div>
      </div>
    </section>`;

export function homeBody({ faq, contact }) {
  return `${hero}${film}${appli}${semaine}${etapes}${coaching}${choisir}${emmanuel}
    <section class="questions" id="questions">
      <h2>Tes questions</h2>
      ${faq}
    </section>
    <section class="fin">
      <canvas class="satin" data-satin="nuit" aria-hidden="true"></canvas>
      <div class="fin-in">
        <h2>Construis un corps qui te ressemble.</h2>
        <p class="lead">Commence par ta première séance.</p>
        ${go("Créer mon programme", " btn-clair")}
        <p class="fin-n">${NOTE}</p>
        <a class="fin-2" href="${LINKS.audit}">Ou réserve 30 min avec moi</a>
        ${contact}
      </div>
    </section>
    <div class="colle" data-colle>${go()}<a class="colle-w" href="${LINKS.whatsapp}" target="_blank" rel="noopener" aria-label="M'écrire sur WhatsApp">${icon("whatsapp")}</a></div>`;
}
