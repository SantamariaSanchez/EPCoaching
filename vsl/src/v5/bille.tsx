// La bille rose, c'est elle : elle traverse toute la vidéo, l'œil la suit d'une scène à l'autre.
import React from "react";
import { av, borne, coupe, debut, mix, mot, phrase, useCadre, useT, type NomEase } from "./temps";
import { C, surTel, type Tel5 } from "./kit";

export type Cle = { t: number; p: [number, number]; r?: number; o?: number; e?: NomEase; arc?: number; saut?: boolean };

export const boite = (W: number, H: number) => (H > W ? { x: 75, y: 760, s: 930 / 900 } : { x: 960, y: 90, s: 1 });
export const poses = (W: number, H: number): Record<"plein" | "gros" | "bas", Tel5> =>
  H > W ? { plein: { cx: 540, haut: 700, k: 1.36 }, gros: { cx: 540, haut: 700, k: 1.95 }, bas: { cx: 540, haut: 700, k: 1.36 } } : { plein: { cx: 1400, haut: 62, k: 1.1 }, gros: { cx: 1400, haut: 90, k: 1.62 }, bas: { cx: 1400, haut: -262, k: 1.5 } };
export const reponse = (W: number, H: number): [number, number] => (H > W ? [540, 1210] : [960, 730]);
export const carte = (W: number, H: number) => (H > W ? { x: 72, y: 1230, l: 610 } : { x: 916, y: 560, l: 500 });
export const boutonFin = (W: number, H: number): [number, number] => (H > W ? [540, 1210] : [960, 690]);

export const CASE = (i: number): [number, number] => [55 + (i % 7) * 131.6, 330 + Math.floor(i / 7) * 160];
/** Quand la bille se pose sur le jour i : 12 jours tenus pendant « tu fais attention 2 semaines ». */
export const saute = (i: number) => mix(mot(1, 1, "fais"), mot(1, 1, "y'a") + 0.12, i / 12);
export const lache = () => mot(1, 1, "lâches");
export const TAPS4 = () => [debut(3) + 1.25, debut(3) + 1.95, debut(3) + 2.65, debut(3) + 3.3, mot(3, 1, "programme") - 0.35];
export const SEANCES = [0, 1, 3, 4, 5];
export const colonne = (i: number) => 55 + i * 131.6;
export const COURBE: [number, number][] = [[20, 560], [235, 500], [450, 400], [665, 270], [880, 120]];
export const ici = (u: number): [number, number] => {
  const n = COURBE.length - 1, i = Math.min(n - 1, Math.floor(u * n)), v = u * n - i;
  const q = v * v * (3 - 2 * v);
  return [mix(COURBE[i][0], COURBE[i + 1][0], v), mix(COURBE[i][1], COURBE[i + 1][1], q * 0.55 + v * 0.45)];
};

export const chemin = (W: number, H: number) => {
  const b = boite(W, H), P = poses(W, H);
  const B = (x: number, y: number): [number, number] => [b.x + x * b.s, b.y + y * b.s];
  const cles: Cle[] = [], taps: { t: number; p: [number, number] }[] = [];
  const pose = (...k: Cle[]) => cles.push(...k);
  const tape = (t: number, p: [number, number], avant = 0.42) => {
    pose({ t: t - avant, p: cles[cles.length - 1].p }, { t, p, r: 24, e: "io" });
    taps.push({ t, p });
  };
  // 1. La salle : elle hésite entre les machines, on la regarde, elle finit sur le tapis.
  pose({ t: 0, p: B(1060, 257), r: 21 }, { t: 0.85, p: B(575, 257), e: "out" }, { t: mot(0, 0, "sais"), p: B(575, 257) }, { t: mot(0, 0, "quelle"), p: B(575, 437), e: "io" }, { t: mot(0, 0, "quelle") + 0.12, p: B(575, 437) }, { t: mot(0, 0, "machine") + 0.15, p: B(275, 437), e: "io" }, { t: mot(0, 0, "commencer") + 0.05, p: B(275, 437) }, { t: mot(0, 0, "commencer") + 0.5, p: B(275, 617), e: "io" });
  pose({ t: mot(0, 1, "tout"), p: B(275, 617) }, { t: mot(0, 1, "monde") + 0.1, p: B(425, 437), r: 15, e: "io" }, { t: mot(0, 2, "alors") - 0.05, p: B(425, 437), r: 15 }, { t: mot(0, 2, "fais") + 0.05, p: B(425, 545), r: 30, e: "io" }, { t: mot(0, 2, "rentres") - 0.05, p: B(425, 545), r: 30 }, { t: coupe(1), p: [-90, B(0, 545)[1]], r: 30, e: "in" });
  // 2. Le calendrier : 12 jours tenus, le resto, elle lâche.
  pose({ t: coupe(1) + 0.001, p: [W + 90, B(0, 330)[1]], r: 26, saut: true }, { t: coupe(1) + 0.62, p: B(...CASE(0)), e: "out" }, { t: saute(0), p: B(...CASE(0)) });
  for (let i = 1; i <= 12; i++) pose({ t: saute(i), p: B(...CASE(i)), e: "lin", arc: i === 7 ? 90 : 46 });
  pose({ t: lache(), p: B(...CASE(12)) }, { t: lache() + 0.55, p: [B(...CASE(12))[0] - 40, H + 90], e: "chute" });
  // 3. Le silence, puis la réponse.
  const R = reponse(W, H);
  pose({ t: coupe(2) + 0.001, p: [R[0] + 30, -80], r: 15, saut: true }, { t: coupe(2) + 0.6, p: R, r: 15, e: "out" }, { t: coupe(3), p: R, r: 15 }, { t: coupe(3) + 0.02, p: R, r: 15, o: 0 }, { t: coupe(3) + 0.5, p: R, o: 0, r: 8 });
  // 4. Les questions.
  const T4 = TAPS4();
  pose({ t: T4[0] - 0.5, p: surTel(P.plein, 300, 420), o: 0, r: 8, saut: true });
  tape(T4[0], surTel(P.plein, 94, 130), 0.4);
  tape(T4[1], surTel(P.plein, 120, 162)); tape(T4[2], surTel(P.plein, 195, 802)); tape(T4[3], surTel(P.plein, 120, 162)); tape(T4[4], surTel(P.plein, 195, 802));
  pose({ t: coupe(4) - 0.5, p: surTel(P.plein, 195, 802) });
  // 5. La séance.
  tape(debut(4) + 0.55, surTel(P.gros, 167, 335), 0.55); tape(mot(4, 0, "comment"), surTel(P.gros, 58, 153)); tape(mot(4, 1, "valides") + 0.1, surTel(P.gros, 222, 423), 0.5);
  pose({ t: mot(4, 2, "vois"), p: surTel(P.gros, 222, 423) }, { t: mot(4, 2, "combien") + 0.2, p: surTel(P.gros, 352, 292), e: "io" }, { t: coupe(5) - 0.15, p: surTel(P.gros, 352, 292) }, { t: coupe(5) + 0.05, p: surTel(P.gros, 180, 292), o: 0, r: 8, e: "in" });
  // 6. Les repas.
  const finEcrit = mot(5, 1, "compte") + 0.42;
  pose({ t: finEcrit - 0.45, p: surTel(P.bas, 300, 640), o: 0, r: 8, saut: true });
  tape(finEcrit, surTel(P.bas, 195, 803), 0.38); tape(mot(5, 2, "coches") + 0.15, surTel(P.bas, 139, 631), 0.6);
  pose({ t: coupe(6) - 0.4, p: surTel(P.bas, 139, 631) });
  // 7. La semaine : elle passe d'une séance tenue à l'autre, puis remonte.
  const S = (c: number) => B(colonne(c), 172);
  pose({ t: coupe(6) + 0.45, p: B(colonne(6), 172), e: "out", r: 24 }, { t: mot(6, 1, "tu"), p: B(colonne(6), 172) }, { t: mot(6, 1, "gardes") + 0.1, p: S(0), e: "io", arc: 60 }, { t: mot(6, 1, "rythme"), p: S(0) }, { t: mot(6, 1, "rythme") + 0.3, p: S(3), e: "io", arc: 80 }, { t: mot(6, 1, "rythme") + 0.42, p: S(3) }, { t: mot(6, 1, "rythme") + 0.72, p: S(5), e: "io", arc: 70 }, { t: mot(6, 1, "remontes"), p: S(5) }, { t: mot(6, 1, "remontes") + 0.4, p: S(1), e: "io", arc: 110 }, { t: coupe(7) - 0.3, p: S(1) });
  // 8. Le poids stagne, la charge monte.
  const m = mot(7, 1, "soulèves") - 0.15, d = 1.35;
  pose({ t: coupe(7) + 0.4, p: B(20, 560), e: "out", r: 22 }, { t: phrase(7, 0).e + 0.1, p: B(880, 560), e: "io" }, { t: m - 0.45, p: B(880, 560) }, { t: m - 0.02, p: B(20, 560), e: "io" });
  for (let i = 1; i <= 24; i++) pose({ t: m + (d * i) / 24, p: B(...ici(i / 24)), e: "lin" });
  // La courbe se range en petit au-dessus des photos : la bille reste posée dessus.
  const ph = mot(7, 1, "photos") - 0.25, bout = B(450 + 430 * 0.62, 120 * 0.62 - 30);
  pose({ t: ph, p: B(880, 120) }, { t: ph + 0.6, p: bout, e: "io", r: 18 }, { t: coupe(8) - 0.3, p: bout, r: 18 });
  // 9. Emmanuel.
  const K = carte(W, H);
  pose({ t: coupe(8) + 0.55, p: [K.x + K.l - 6, K.y + 6], e: "out", r: 26 }, { t: mot(8, 4, "réserve") - 0.35, p: [K.x + K.l - 6, K.y + 6] });
  tape(mot(8, 4, "réserve") + 0.45, [K.x + K.l / 2 + 150, K.y + 266], 0.6);
  pose({ t: coupe(9) - 0.3, p: [K.x + K.l / 2 + 150, K.y + 266] });
  // 10. Elle devient le bouton.
  const F = boutonFin(W, H);
  pose({ t: coupe(9) + 0.5, p: F, r: 30, e: "out" }, { t: mot(9, 0, "compte"), p: F, r: 30 }, { t: mot(9, 0, "compte") + 0.03, p: F, r: 30, o: 0 });
  return { cles, taps };
};

/** Où est la bille à cet instant. */
export const lit = (cles: Cle[], at: number) => {
  let i = 0;
  for (let k = 0; k < cles.length; k++) if (cles[k].t <= at) i = k;
  const a = cles[i], n = cles[i + 1];
  let r = 24, o = 1;
  for (let k = 0; k <= i; k++) { r = cles[k].r ?? r; o = cles[k].o ?? 1; }
  if (!n || n.saut || n.t <= a.t) return { x: a.p[0], y: a.p[1], r, o };
  const u = av(at, a.t, n.t - a.t, n.e ?? "lin"), v = borne((at - a.t) / (n.t - a.t));
  return { x: mix(a.p[0], n.p[0], u), y: mix(a.p[1], n.p[1], u) - (n.arc ?? 0) * 4 * v * (1 - v), r: mix(r, n.r ?? r, u), o: mix(o, n.o ?? 1, u) };
};

export const Bille: React.FC = () => {
  const t = useT();
  const { W, H } = useCadre();
  const { cles, taps } = React.useMemo(() => chemin(W, H), [W, H]);
  const g = H > W ? 1.15 : 1;
  const p = lit(cles, t), q = lit(cles, t - 1 / 60);
  // Sur le tapis, elle court.
  const c0 = mot(0, 2, "fais") + 0.05, c1 = mot(0, 2, "rentres") - 0.05;
  if (t > c0 && t < c1) p.y -= Math.abs(Math.sin((t - c0) * Math.PI * 3.1)) * 52;
  const vx = (p.x - q.x) * 60, vy = (p.y - q.y) * 60, v = Math.hypot(vx, vy);
  const et = 1 + Math.min(0.55, v / 5200), ang = (Math.atan2(vy, vx) * 180) / Math.PI;
  const tapU = taps.map((k) => (t >= k.t - 0.08 && t < k.t + 0.5 ? (t - k.t + 0.08) / 0.58 : -1));
  const presse = Math.max(0, ...tapU.map((u) => (u >= 0 && u < 0.5 ? Math.sin((u / 0.5) * Math.PI) : 0)));
  const r = p.r * g * (1 - presse * 0.24);
  return (
    <>
      {taps.map((k, i) => (tapU[i] > 0.14 ? <div key={i} style={{ position: "absolute", left: k.p[0], top: k.p[1], width: 0, height: 0 }}><div style={{ position: "absolute", left: -90 * g, top: -90 * g, width: 180 * g, height: 180 * g, borderRadius: "50%", border: `${5 * g}px solid ${C.rose}`, transform: `scale(${0.25 + 0.75 * av(tapU[i], 0.14, 0.86)})`, opacity: 1 - av(tapU[i], 0.14, 0.86, "lin") }} /></div> : null))}
      {p.o > 0.01 ? (
        <div style={{ position: "absolute", left: p.x - r, top: p.y - r, width: 2 * r, height: 2 * r, opacity: p.o, transform: `rotate(${ang}deg) scale(${et}, ${1 / Math.sqrt(et)}) rotate(${-ang}deg)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 34% 28%, #f7a6bf 0, #dd5a87 34%, #c43a6b 62%, #98204d 100%)", boxShadow: `0 ${r * 0.5}px ${r * 0.9}px rgba(110,16,52,0.34), 0 0 0 ${3.4 * g}px rgba(255,255,255,0.92)` }} />
        </div>
      ) : null}
    </>
  );
};
