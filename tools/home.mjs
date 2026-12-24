// La page de vente. Un écran = une idée = une action.
// Chaque partie a sa lumière : satin, salle, table, nuit, agenda, lac.
import { LINKS } from "./config.mjs";
import { icon } from "./kit.mjs";

const img = (n) => `assets/img/${n}.webp`;
const DAYS = ["L", "M", "M", "J", "V", "S", "D"];

const hero = `
    <section class="hero">
      <canvas class="satin" data-satin="jour" aria-hidden="true"></canvas>
      <div class="hero-in">
        <div class="hero-txt">
          <h1><span>Construis un corps</span> <span>qui te ressemble.</span></h1>
          <p class="lead">Tu débutes la muscu et tu veux perdre du gras, prendre des formes, te sentir bien. Je fais ton plan et je t'accompagne pendant 6 mois.</p>
          <div class="acts">
            <a class="btn btn-l" href="${LINKS.audit}">Réserver mon audit</a>
            <span class="acts-note">30 min en visio,<br />sans frais</span>
          </div>
        </div>
        <div class="hero-pic">
          <div class="ombre"><img src="${img("emmanuel")}" alt="Emmanuel en débardeur rose, devant un miroir" width="446" height="789" fetchpriority="high" /></div>
          <p class="bulle bulle-a" data-pop>Commence par la presse. Filme ta 2e série, je regarde.</p>
          <p class="bulle bulle-b" data-pop><i>${icon("check")}</i>Séance terminée</p>
        </div>
      </div>
    </section>`;

const miroir = `
    <section class="miroir">
      <p class="lit" data-lit>Tu arrives à la salle et tu sais pas par quelle machine commencer. T'as l'impression que tout le monde te regarde. Tu fais attention 2 semaines, tu craques un samedi, et tu lâches tout. <em>C'est normal. On t'a juste jamais montré comment faire.</em></p>
    </section>`;

const exo = (pic, name, kg, i) => `<li style="--i:${i}"><img src="${img(pic)}" alt="" width="52" height="52" loading="lazy" /><span>${name}<small>3 séries</small></span><b data-count="${kg}">${kg}<small>kg</small></b><i>${icon("check")}</i></li>`;
const methode = `
    <section class="methode" id="methode">
      <h2>Tous les jours, tu sais quoi faire.</h2>
      <div class="trio">
        <article class="scene salle" data-scene>
          <h3>À la salle</h3>
          <p>Ta séance est prête, dans l'ordre. Tu filmes une série, je te dis quoi corriger.</p>
          <ul class="exos" aria-hidden="true">${exo("cuisses", "Presse à cuisses", 45, 0)}${exo("dos", "Tirage vertical", 25, 1)}${exo("fessiers", "Hip thrust", 40, 2)}</ul>
        </article>
        <article class="scene table" data-scene>
          <h3>À table</h3>
          <p>Tu gardes ce que t'aimes. Le resto du samedi rentre dans le plan.</p>
          <div class="plat" aria-hidden="true">
            <div class="anneau"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="51" /><circle class="anneau-v" cx="60" cy="60" r="51" pathLength="100" /></svg><span>Samedi<b>C'est bon</b></span></div>
            <p class="saisie"><i>${icon("pen")}</i><span data-type="une pizza et un tiramisu">une pizza et un tiramisu</span></p>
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
    </section>`;

const semaine = `
    <section class="semaine">
      <div class="semaine-txt">
        <h2>Ta semaine déborde&nbsp;? On allège.</h2>
        <p class="lead">Un plan que tu tiens à moitié vaut mieux qu'un plan parfait que tu lâches. Essaie.</p>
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

const etape = (n, pic, t, d) => `<li><img src="${img(pic)}" alt="" width="112" height="112" loading="lazy" /><h3>${t}</h3><p>${d}</p></li>`;
const etapes = `
    <section class="etapes" id="etapes">
      <h2>Comment ça se passe</h2>
      <ol data-trait>
        ${etape(1, "tel", "On s'appelle", "30 minutes, sans frais. Tu me racontes, et je te dis franchement si je peux t'aider.")}
        ${etape(2, "plan", "Je fais ton plan", "Tes séances, tes repas et tes étapes, à partir de ta vraie semaine.")}
        ${etape(3, "progres", "On avance 6 mois", "Un point chaque semaine, tes mouvements corrigés en vidéo, un plan qui bouge avec toi.")}
      </ol>
      <p class="etapes-fin">À la fin, tu sais faire seule.</p>
    </section>`;

const emmanuel = `
    <section class="lac" id="emmanuel">
      <div class="lac-fond" aria-hidden="true"></div>
      <div class="lac-in">
        <img src="${img("lac")}" alt="Emmanuel au bord du lac d'Annecy" width="537" height="671" loading="lazy" />
        <div>
          <h2>Moi, c'est Emmanuel.</h2>
          <p>Je suis né en Colombie et j'habite à Annecy. Je m'entraîne pour monter sur scène en 2028, en Classic Physique à la WNBF.</p>
          <p>Je suis quelqu'un de très sensible, et c'est comme ça que je coache : j'écoute d'abord, et je t'apprends à perdre du gras sans t'interdire de vivre.</p>
          <p class="mots"><span>Hypersensibilité</span><span>Harmonie</span><span>Empathie</span></p>
        </div>
      </div>
    </section>`;

export function homeBody({ faq, contact }) {
  return `${hero}${miroir}${methode}${semaine}${etapes}${emmanuel}
    <section class="questions" id="questions">
      <h2>Tes questions</h2>
      ${faq}
    </section>
    <section class="fin">
      <canvas class="satin" data-satin="nuit" aria-hidden="true"></canvas>
      <div class="fin-in">
        <h2>On en parle&nbsp;?</h2>
        <p class="lead">30 minutes, toi et moi, sans frais.</p>
        <a class="btn btn-l btn-clair" href="${LINKS.audit}">Réserver mon audit</a>
        ${contact}
      </div>
    </section>
    <div class="colle" data-colle><a class="btn btn-l" href="${LINKS.audit}">Réserver mon audit</a><a class="colle-w" href="${LINKS.whatsapp}" target="_blank" rel="noopener" aria-label="M'écrire sur WhatsApp">${icon("whatsapp")}</a></div>`;
}
