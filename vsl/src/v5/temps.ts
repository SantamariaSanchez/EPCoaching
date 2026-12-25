// Le temps de la vidéo vient de la voix (src/v5/voix.json, écrit par scripts/voix-v5.py).
import V from "./voix.json";
import { useCurrentFrame, useVideoConfig, Easing } from "remotion";

export const IPS = 30;
export const DUREE = V.duree;
export const NB = V.scenes.length;
export const phrase = (k: number, p: number) => V.scenes[k].phrases[p];
export const debut = (k: number) => (k >= NB ? V.duree + 1 : V.scenes[k].debut);
const net = (s: string) => s.toLowerCase().replace(/[^a-z0-9àâçéèêëîïôûùüœ']/g, "");
/** Quand la voix dit ce mot, en secondes. */
export const mot = (k: number, p: number, m: string) => {
  const w = phrase(k, p).mots.find((x) => net(x.m).startsWith(m));
  if (!w) throw new Error(`Mot absent de la voix : ${m} (${k}, ${p})`);
  return w.s;
};
// On coupe juste avant la parole, en plein mouvement. La réponse (scène 2) attend dans le silence.
const AVANCE: Record<number, number> = { 0: 0, 2: 0.85, 3: 0.55 };
export const coupe = (k: number) => (k >= NB ? V.duree + 1 : Math.max(0, debut(k) - (AVANCE[k] ?? 0.28)));

export const useT = () => useCurrentFrame() / IPS;
export const useCadre = () => {
  const { width: W, height: H } = useVideoConfig();
  return { W, H, haut: H > W };
};

export const borne = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const EASE = {
  lin: (x: number) => x,
  out: Easing.out(Easing.poly(4)),
  in: Easing.in(Easing.poly(4)),
  io: Easing.inOut(Easing.cubic),
  chute: Easing.in(Easing.quad),
};
export type NomEase = keyof typeof EASE;
/** Avancement de 0 à 1 entre a et a + d. */
export const av = (t: number, a: number, d: number, e: NomEase = "out") => EASE[e](borne((t - a) / d));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
