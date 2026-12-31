// La page de vente. But : créer un compte dans l'appli. 2e choix : l'audit.
// À qui : quelqu'un qui débute, qui doute de son corps et qui a envie de changer (bio d'Emmanuel).
// Une seule idée, que chaque bloc prouve : on te montre par où commencer.
// Français écrit (« tu n'as pas »), jamais la langue parlée des reels. On parle de la personne avant de parler de nous.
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
          <p class="hero-qui">Appli et coaching sportif en ligne</p>
          <h1><span>Tu veux changer.</span> <span>Voilà par où</span> <span>commencer.</span></h1>
          <p class="lead">Un programme et des repas faits pour toi, même si tu n'as jamais touché une machine. Pour construire un corps harmonieux, et reprendre confiance en toi.</p>
          <div class="acts">
            ${go()}
            <span class="acts-note">${NOTE.replace(", ", ", <br />")}</span>
          </div>
          <p class="acts-2">Tu préfères en parler&nbsp;? <a href="${LINKS.audit}">Réserve 30&nbsp;minutes avec Emmanuel</a>, sans frais.</p>
        </div>
        <div class="hero-pic">
          <div class="ombre"><img src="${img("emmanuel")}" alt="Emmanuel en débardeur rose, devant un miroir" width="446" height="789" fetchpriority="high" /></div>
          ${phone("app-jour", "Écran d'accueil de l'appli : la séance du jour et le bouton Démarrer", 763, false)}
        </div>
      </div>
    </section>`;

// Le problème, dit avec ce que la personne vit. C'est l'idée de toute la page.
const probleme = `
    <section class="manque">
      <h2>Personne ne t'a montré par où commencer</h2>
      <ul>
        <li><h3>À la salle</h3><p>Tu regardes les machines, et tu as l'impression que tout le monde sait s'en servir sauf toi.</p></li>
        <li><h3>À table</h3><p>Un conseil interdit le pain, le suivant dit l'inverse. Tu te prives quelques jours, puis tu lâches.</p></li>
        <li><h3>Devant le miroir</h3><p>Tu prends le haut le plus large et tu évites les photos. Tu aimerais juste te sentir bien.</p></li>
      </ul>
    </section>`;

const film = `
    <section class="film" id="video">
      <h2>Avec un plan, tu sais quoi faire</h2>
      <p class="lead">L'appli en 1 minute 20.</p>
      <div class="film-c" data-film>
        <video controls playsinline preload="none" aria-label="Vidéo de présentation de l'appli EP Coaching, avec tout le texte à l'écran">
          <source src="assets/video/ep-coaching-v6-haut.mp4" type="video/mp4" media="(max-width: 720px)" />
          <source src="assets/video/ep-coaching-v6.mp4" type="video/mp4" />
        </video>
        <button type="button" data-film-go><picture><source srcset="assets/video/ep-coaching-v5-haut.webp" media="(max-width: 720px)" width="720" height="1280" /><img src="assets/video/ep-coaching-v5.webp" alt="" width="1280" height="720" loading="lazy" /></picture><span>${icon("play")}Voir la vidéo</span></button>
      </div>
      <div class="suite">${go()}</div>
    </section>`;

const faits = (l) => `<ul class="faits">${l.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>`;
const bloc = (cls, nom, t, d, l, pic, alt, h) => `
      <article class="recu ${cls}">
        <div><p class="recu-nom">${nom}</p><h3>${t}</h3><p>${d}</p>${faits(l)}</div>
        ${phone(pic, alt, h)}
      </article>`;
const appli = `
    <section class="appli" id="appli">
      <h2>Ton plan, prêt dès l'inscription</h2>
${bloc("r-salle", "Ton programme", "Tu arrives, tu sais quoi faire", "Tes exercices sont dans l'ordre, avec les séries, les répétitions et le repos. À chaque séance, tu retrouves tes charges de la dernière fois.", ["2 à 6 séances par semaine, selon ton temps", "En salle ou à la maison", "Priorité aux muscles que tu choisis"], "app-seance", "Écran d'une séance : presse à cuisses, 3 séries", 1033)}
${bloc("r-table", "Tes repas", "Tes plats préférés rentrent dans le plan", "Écris « une pizza et un tiramisu », l'appli fait le calcul. Un écart se note comme le reste, et ta journée continue.", ["Un plan, tes calories, ou une simple note", "Ta liste de courses déjà faite", "Végétarien, sans gluten, sans lactose"], "app-repas", "Écran des repas : ce qu'il reste à manger et le dîner prévu", 1056)}
${bloc("r-nuit", "Tes progrès", "Tu vois ce que le miroir ne montre pas encore", "Certaines semaines, ton poids ne bouge pas. Tes charges, tes séances et tes photos côte à côte te disent si tu avances.", ["Tes records, exercice par exercice", "Tes photos restent privées", "Ta régularité, jour après jour"], "app-progres", "Écran de la semaine : séances faites, poids, pas et habitudes tenues", 935)}
    </section>`;

const semaine = `
    <section class="semaine">
      <div class="semaine-txt">
        <h2>Ta semaine change, ton plan suit</h2>
        <p class="lead">Un déménagement, un anniversaire, une grosse semaine de travail : touche « Chargée » et regarde ce que deviennent tes séances.</p>
        <div class="choix" role="group" aria-label="Ta semaine" data-choix>
          <button type="button" aria-pressed="true" data-k="ok">Tranquille</button><button type="button" aria-pressed="false" data-k="dur">Chargée</button><button type="button" aria-pressed="false" data-k="zero">À l'arrêt</button>
          <span aria-hidden="true"></span>
        </div>
      </div>
      <div class="agenda" data-agenda="ok">
        <div class="agenda-j" aria-hidden="true">${DAYS.map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="agenda-g" aria-hidden="true">
          <b class="blk seance a">Jambes</b><b class="blk seance b">Dos, bras</b><b class="blk seance c">Corps entier</b>
          <b class="blk vie d">Cartons</b><b class="blk vie e">Travail</b><b class="blk vie f">Fête</b><b class="blk pas g">Marche</b>
        </div>
        <p class="agenda-m" aria-live="polite" data-agenda-m>3 séances de 45 minutes, sur tes jours libres.</p>
      </div>
    </section>`;

const etape = (pic, t, d) => `<li><img src="${img(pic)}" alt="" width="112" height="112" loading="lazy" /><h3>${t}</h3><p>${d}</p></li>`;
const etapes = `
    <section class="etapes" id="etapes">
      <h2>Ton programme en 3 étapes</h2>
      <ol data-trait>
        ${etape("compte", "Crée ton compte", "Un prénom, un email, un mot de passe.")}
        ${etape("question", "Réponds aux questions", "Ton objectif, tes jours, ton matériel et ce que tu aimes manger.")}
        ${etape("haltere", "Ouvre ta première séance", "Elle t'attend dans l'appli, échauffement compris.")}
      </ol>
      <div class="suite">${go()}</div>
    </section>`;

const exo = (pic, name, kg, i) => `<li style="--i:${i}"><img src="${img(pic)}" alt="" width="52" height="52" loading="lazy" /><span>${name}<small>3 séries</small></span><b data-count="${kg}">${kg}<small>kg</small></b><i>${icon("check")}</i></li>`;
// Ce qui change au fil des 6 mois : mêmes repères que l'appli (COACHING_STAGES), aucune date promise.
const TEMPS = [
  ["Les 3 premières semaines", "Je cale ton plan sur ton emploi du temps et je corrige tes mouvements."],
  ["Ensuite", "Tes charges montent, et on change ce qui te bloque."],
  ["Vers 3 à 4 mois", "C'est souvent là que les changements commencent à se voir. Le rythme dépend de ton point de départ."],
  ["Le dernier mois", "On fait le bilan, et tu repars en sachant continuer sans moi."],
];
const coaching = `
    <section class="methode" id="coaching">
      <h2>Avance avec un coach pendant 6 mois</h2>
      <p class="lead">Tu gardes l'appli, et je prends ton plan en main : je le construis, je le suis chaque semaine et je l'ajuste avec toi.</p>
      <div class="trio">
        <article class="scene salle" data-scene>
          <h3>À la salle</h3>
          <p>Tu filmes une série, et je te dis quoi corriger.</p>
          <ul class="exos" aria-hidden="true">${exo("cuisses", "Presse à cuisses", 45, 0)}${exo("dos", "Tirage vertical", 25, 1)}${exo("fessiers", "Hip thrust", 40, 2)}</ul>
        </article>
        <article class="scene table" data-scene>
          <h3>À table</h3>
          <p>Tu gardes les plats que tu aimes, restaurant du samedi compris.</p>
          <div class="plat" aria-hidden="true">
            <div class="anneau"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="51" /><circle class="anneau-v" cx="60" cy="60" r="51" pathLength="100" /></svg><span>Samedi<b>C'est bon</b></span></div>
            <p class="saisie"><i>${icon("pen")}</i><span data-type="restaurant entre amis">restaurant entre amis</span></p>
          </div>
        </article>
        <article class="scene nuit" data-scene>
          <h3>Entre 2 séances</h3>
          <p>Tu m'écris dans l'appli, et c'est moi qui te réponds.</p>
          <div class="chat" aria-hidden="true">
            <p class="elle">J'ai raté ma séance d'hier</p>
            <p class="lui"><img src="${img("visage")}" alt="" width="34" height="34" loading="lazy" /><span>Pas grave. On la place vendredi et on garde le reste.</span></p>
            <p class="elle">Parfait, merci 🤍</p>
          </div>
        </article>
      </div>
      <ol class="temps">${TEMPS.map(([quand, quoi]) => `<li><h3>${quand}</h3><p>${quoi}</p></li>`).join("")}</ol>
    </section>`;

const carte = (cls, t, sous, l, bouton, note) => `<article class="offre ${cls}"><h3>${t}</h3><p class="offre-s">${sous}</p>${faits(l)}${bouton}<p class="offre-n">${note}</p></article>`;
const choisir = `
    <section class="offres" id="choisir">
      <h2>Choisis comment tu avances</h2>
      <div class="offres-2">
        ${carte("o-appli", "L'appli", "Ton plan, en autonomie", ["Ton programme, construit sur tes réponses", "Tes repas et ta liste de courses", "Ta semaine organisée dans l'agenda", "Tes charges, tes photos et tes progrès"], go(), NOTE)}
        ${carte("o-moi", "L'appli et le coaching", "6 mois avec Emmanuel", ["Toute l'appli", "Un plan construit par Emmanuel", "Tes mouvements corrigés en vidéo", "Un point chaque semaine", "Une vraie réponse à tes questions"], `<a class="btn btn-l btn-clair" href="${LINKS.audit}">Réserver mon audit</a>`, "30 minutes en visio, sans frais. Si je ne peux pas t'aider, je te le dis.")}
      </div>
    </section>`;

const emmanuel = `
    <section class="lac" id="emmanuel">
      <div class="lac-fond" aria-hidden="true"></div>
      <div class="lac-in">
        <img src="${img("emmanuel-santamaria-sanchez")}" alt="Emmanuel Santamaria Sanchéz au bord du lac d'Annecy" width="537" height="671" loading="lazy" />
        <div>
          <h2>Un corps harmonieux, et la confiance qui revient avec</h2>
          <p>C'est ce que je t'aide à construire. Je m'appelle Emmanuel Santamaria Sanchéz, je suis coach sportif en ligne et j'ai créé l'appli EP Coaching.</p>
          <p>On commence par ta vie : ton travail, ta famille, ce que tu as déjà essayé. Ensuite je construis un plan que tu peux vraiment suivre, sorties et imprévus compris.</p>
          <p>Je m'entraîne depuis mes 14 ans et je prépare la scène en Classic Physique, objectif 2028. Ce que je te demande, je le fais aussi.</p>
          <p class="mots"><span>Hypersensibilité</span><span>Empathie</span><span>Équilibre</span></p>
        </div>
      </div>
    </section>`;

export function homeBody({ faq, contact }) {
  return `${hero}${probleme}${film}${appli}${semaine}${etapes}${coaching}${choisir}${emmanuel}
    <section class="questions" id="questions">
      <h2>Tes questions</h2>
      ${faq}
    </section>
    <section class="fin">
      <canvas class="satin" data-satin="nuit" aria-hidden="true"></canvas>
      <div class="fin-in">
        <h2>Construis un corps qui te ressemble.</h2>
        <p class="lead">Ton programme peut être prêt aujourd'hui.</p>
        ${go("Créer mon programme", " btn-clair")}
        <p class="fin-n">${NOTE}</p>
        <a class="fin-2" href="${LINKS.audit}">Ou réserve 30 minutes avec Emmanuel</a>
        ${contact}
      </div>
    </section>
    <div class="colle" data-colle>${go()}<a class="colle-w" href="${LINKS.whatsapp}" target="_blank" rel="noopener" aria-label="M'écrire sur WhatsApp">${icon("whatsapp")}</a></div>`;
}
