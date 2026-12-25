// Petits outils partagés par le générateur : échappement, liens, icônes.
export const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Bouton d'inscription et ce qu'il donne, écrit dessous : le même partout. */
export const NOTE = "60 jours gratuits, sans carte bancaire";

/** "/faq/" vu depuis "/a-propos/" devient "../faq/". */
export function resolve(href, from) {
  const up = "../".repeat(from.split("/").filter(Boolean).length);
  return up + href.slice(1) || "./";
}

const LINE = {
  phone: '<path d="M5 4h4l1.5 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.6 1.5C10.5 20 4 13.5 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 5.5 8-5.5"/>',
  whatsapp: '<path d="M4 20l1.2-4A8.5 8.5 0 1 1 8.3 19z"/><path d="M9 8.3c-.6.7-.5 2 .6 3.5 1.2 1.6 2.7 2.7 4.2 2.8.8 0 1.5-.5 1.7-1.2l-2-1.1-.9.9c-1-.4-1.8-1.2-2.3-2.2l.8-.9-.9-1.9z" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  play: '<path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
};
export const icon = (n) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE[n]}</svg>`;

const SOCIAL = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
  threads: '<circle cx="12" cy="12" r="3.6"/><path d="M15.6 12v1.4a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.3 6.7"/>',
  tiktok: '<path d="M14 3v11.6a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3c.6 2.7 2.6 4.6 5.4 4.9"/>',
  youtube: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor"/>',
};
export const social = (k) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL[k]}</svg>`;
