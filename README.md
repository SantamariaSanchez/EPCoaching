# EP Coaching, le site

Page de vente du coaching d'Emmanuel, refaite le 24/12/2026.
En ligne : https://coachingep.com/ (GitHub Pages, à chaque fusion dans `main`).

## Modifier

1. Changer le texte dans `tools/home.mjs` (accueil), `tools/faq.mjs` (questions), `tools/build.mjs` (autres pages) ou `tools/config.mjs` (liens, téléphone, email).
2. Lancer `node tools/build.mjs`. Node seul, rien à installer. Les pages générées se commitent.

La génération s'arrête s'il y a un tiret long, un prix ou un nombre écrit en lettres.

## Ce que contient le site

- `/` : la page de vente. Une idée par écran, une seule action (réserver l'audit).
- `/a-propos/`, `/faq/`, `/contact/`, `/securite/`, `/legal/…` : les pages utiles.
- `tools/redirects.json` : les anciennes adresses, qui renvoient vers la bonne page.

Style dans `assets/css/ep.css`, mouvements dans `assets/js/ep.js` (satin calculé en WebGL, aucune bibliothèque). Les mouvements s'arrêtent si le téléphone demande moins d'animations.

## Règles

- La cible : un débutant de 18 ans et plus, femme ou homme, qui doute de son corps et veut vraiment changer. Quelqu'un qui s'entraîne déjà est le bienvenu. On parle à une seule personne, avec ses mots.
- Aucun résultat ni délai garanti, aucun témoignage inventé, aucun prix (il se donne pendant l'audit).
- Aucune liste de guides : un guide s'ouvre par son lien, reçu après un commentaire.
- L'audit est « sans frais ».

L'historique des versions d'avant est dans `tools/JOURNAL.md`. La vidéo de vente et son projet Remotion restent dans `vsl/` et `assets/video/`.
