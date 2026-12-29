import React, { useLayoutEffect, useRef } from "react";
import { Img, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { av, borne, coupe, mix, phrase, useCadre, useT, NB } from "./temps";
import V from "./voix.json";
import E from "./ecrans.json";

loadFont({ family: "InterV5", url: staticFile("v5/inter.woff2"), weight: "300 700", format: "woff2" });

export const C = { encre: "#2c0e1a", encre2: "#785460", papier: "#fdf4f5", poudre: "#f9dde3", rose: "#c43a6b", rose2: "#a92c59", ligne: "rgba(74,20,42,0.13)", blanc: "#ffffff" };
export const POLICE = "InterV5, Inter, sans-serif";

/** Le satin du site, calculé en petit puis étiré : il est flou par nature. */
export const Satin: React.FC<{ nuit?: boolean }> = ({ nuit }) => {
  const t = useT();
  const { W, H } = useCadre();
  const ref = useRef<HTMLCanvasElement>(null);
  const w = W > H ? 256 : 144, h = Math.round((w * H) / W);
  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    const im = g.createImageData(w, h);
    const T = 8 + t;
    const { sin, max, sqrt, min } = Math;
    const f = (px: number, py: number) => {
      let x = 0.86 * px - 0.5 * py;
      const y = 0.5 * px + 0.86 * py;
      const v = sin(x * 1.5 + T * 0.13 + 1.3 * sin(y * 1.1 + T * 0.1));
      x += 0.5 * v;
      return sin(x * 2.7 + 1.7 * sin(y * 1.5 - T * 0.09)) * 0.55 + sin(x * 5.6 + y * 1.9 + 1.4 * sin(y * 2.7 + T * 0.11)) * 0.2 + sin(x * 11 - y * 2.6 + v * 2.2) * 0.045;
    };
    const e = 0.012, m = min(w, h);
    const L = [-0.45, 0.62, 0.72], ln = sqrt(L[0] ** 2 + L[1] ** 2 + L[2] ** 2), l = L.map((v) => v / ln);
    const D = [l[0], l[1], l[2] + 1], dn = sqrt(D[0] ** 2 + D[1] ** 2 + D[2] ** 2), hv = D.map((v) => v / dn);
    const A = nuit ? [0.13, 0.02, 0.07] : [0.85, 0.47, 0.58], B = nuit ? [0.55, 0.12, 0.29] : [0.985, 0.8, 0.845], R = nuit ? [1, 0.55, 0.7] : [1, 0.95, 0.96];
    const s0 = 0.2, s1 = nuit ? 1 : 0.95, br = nuit ? 0.3 : 0.24;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const px = ((i + 0.5 - 0.5 * w) / m) * 1.55, py = ((h - j - 0.5 - 0.5 * h) / m) * 1.55;
        const a = f(px, py), gx = (f(px + e, py) - a) / e, gy = (f(px, py + e) - a) / e;
        const nx = -gx * 0.5, ny = -gy * 0.5, n = sqrt(nx * nx + ny * ny + 1);
        const d = max((nx * l[0] + ny * l[1] + l[2]) / n, 0), sp = max((nx * hv[0] + ny * hv[1] + hv[2]) / n, 0) ** 26;
        let q = borne((d - s0) / (s1 - s0));
        q = q * q * (3 - 2 * q);
        const o = (j * w + i) * 4;
        for (let c = 0; c < 3; c++) im.data[o + c] = 255 * borne(A[c] + (B[c] - A[c]) * q + R[c] * sp * br);
        im.data[o + 3] = 255;
      }
    g.putImageData(im, 0, 0);
  }, [t, w, h, nuit]);
  return <canvas ref={ref} width={w} height={h} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

const SLIDE = 0.2;
/** Une scène : elle part vers la gauche et la suivante arrive de droite, à la même vitesse. */
export const Scene: React.FC<{ k: number; fond: React.ReactNode; entree?: "gauche" | "fixe" | "cercle"; sortie?: "gauche" | "fixe"; reste?: number; centre?: [number, number]; children?: React.ReactNode }> = ({ k, fond, entree = "gauche", sortie = "gauche", reste = 0, centre, children }) => {
  const t = useT();
  const { W, H } = useCadre();
  const a = coupe(k), b = k + 1 < NB ? coupe(k + 1) : 1e9;
  if (t < a || t >= b + reste) return null;
  const x = (entree === "gauche" && k > 0 ? (1 - av(t, a, 0.34)) * SLIDE * W : 0) - (sortie === "gauche" ? av(t, b - 0.28, 0.28, "in") * SLIDE * W : 0);
  const r = entree === "cercle" ? mix(0, Math.hypot(W, H), av(t, a, 0.75, "io")) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", clipPath: entree === "cercle" && centre ? `circle(${r}px at ${centre[0]}px ${centre[1]}px)` : undefined }}>
      {fond}
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${x}px)` }}>{children}</div>
    </div>
  );
};

export const Uni: React.FC<{ c: string; c2?: string }> = ({ c, c2 }) => <div style={{ position: "absolute", inset: 0, background: c2 ? `linear-gradient(160deg, ${c}, ${c2})` : c }} />;

type Mot = { m: string; s: number };
const colle = (mots: Mot[]) => mots.reduce<Mot[]>((l, w) => (/^[?!:;]$/.test(w.m) && l.length ? [...l.slice(0, -1), { m: `${l[l.length - 1].m} ${w.m}`, s: l[l.length - 1].s }] : [...l, w]), []);
const nu = (s: string) => s.toLowerCase().replace(/[^a-z0-9àâçéèêëîïôûùüœ']/g, "");

/** La phrase s'écrit au rythme de la voix. On la lit aussi sans le son. */
export const Textes: React.FC<{ accents: Record<string, string[]>; centrees: number[]; claires: number[]; satin: number[] }> = ({ accents, centrees, claires, satin }) => {
  const t = useT();
  const { W, H, haut } = useCadre();
  return (
    <>
      {V.scenes.map((sc, k) =>
        sc.phrases.map((ph, p) => {
          const fin = p + 1 < sc.phrases.length ? sc.phrases[p + 1].s - 0.06 : k + 1 < NB ? coupe(k + 1) : 1e9;
          if (t < ph.s - 0.1 || t >= fin) return null;
          const part = av(t, fin - 0.2, 0.2, "in");
          const c = centrees.includes(k), col = claires.includes(k) ? C.papier : C.encre;
          const taille = c ? (haut ? 100 : 108) : haut ? 82 : 80;
          return (
            <div key={`${k}-${p}`} style={{ position: "absolute", ...(c ? { left: (W - (haut ? 930 : 1360)) / 2, width: haut ? 930 : 1360, top: haut ? 560 : 190, height: haut ? 480 : 420, justifyContent: "center", textAlign: "center" } : haut ? { left: 72, width: 936, top: 150, height: 470, justifyContent: "flex-end" } : { left: 116, width: 760, top: 0, height: H, justifyContent: "center" }), display: "flex", flexDirection: "column", transform: `translateX(${-part * (p + 1 < sc.phrases.length ? 0.1 : SLIDE) * W}px)`, opacity: 1 - part * 0.9 }}>
              <div style={{ fontFamily: POLICE, fontWeight: 560, fontSize: taille, lineHeight: 1.06, letterSpacing: "-0.045em", color: col, textWrap: "balance" }}>
                {colle(ph.mots).map((w, i) => {
                  const u = av(t, w.s - 0.07, 0.3);
                  const fort = accents[`${k}-${p}`]?.includes(nu(w.m));
                  return (
                    <React.Fragment key={i}>
                      <span style={{ display: "inline-block", opacity: borne(u * 1.4), transform: `translateY(${(1 - u) * 0.34}em)`, color: fort ? (claires.includes(k) ? "#f5a9bf" : satin.includes(k) ? "#94184a" : C.rose) : undefined }}>{w.m}</span>{" "}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          );
        }),
      )}
    </>
  );
};

export type Ecran = { a: number; src: string; pousse?: boolean };
export type Tel5 = { cx: number; haut: number; k: number };
export const H_TEL = 872;
/** Un point de l'écran de l'appli (en points CSS, 390 de large) posé sur la vidéo. */
export const surTel = (p: Tel5, x: number, y: number): [number, number] => [p.cx + (x - 195) * p.k, p.haut + (50 + y) * p.k];

export const Telephone: React.FC<{ pose: Tel5; ecrans: Ecran[]; dy?: number; dx?: number; children?: React.ReactNode }> = ({ pose, ecrans, dy = 0, dx = 0, children }) => {
  const t = useT();
  const { cx, haut, k } = pose;
  const i = Math.max(0, ecrans.findLastIndex((e) => t >= e.a));
  const e = ecrans[i], avant = ecrans[i - 1];
  const u = e.pousse && avant ? av(t, e.a, 0.36) : 1;
  const image = (src: string, x: number) => (
    <div key={src} style={{ position: "absolute", inset: 0, transform: `translateX(${x}%)` }}>
      <div style={{ height: 50 * k, background: (E.haut as Record<string, string>)[src] }} />
      <Img src={staticFile(`v5/ecrans/${src}.jpg`)} style={{ display: "block", width: 390 * k, height: 844 * k }} />
    </div>
  );
  return (
    <div style={{ position: "absolute", left: cx - 195 * k + dx, top: haut + dy, width: 390 * k, height: H_TEL * k }}>
      <div style={{ position: "absolute", inset: -11 * k, borderRadius: 62 * k, background: "linear-gradient(145deg, #4a2032, #2c0e1a 40%, #5b2b40)", boxShadow: `0 ${50 * k}px ${90 * k}px ${-30 * k}px rgba(110,16,52,0.5), 0 ${14 * k}px ${30 * k}px rgba(110,16,52,0.16), inset 0 0 0 ${1.6 * k}px rgba(255,214,226,0.35)` }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 52 * k, overflow: "hidden", background: C.papier }}>
        {u < 1 && avant ? image(avant.src, -26 * u) : null}
        {image(e.src, (1 - u) * 100)}
        {children}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50 * k, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${30 * k}px`, fontFamily: POLICE, fontWeight: 600, fontSize: 16 * k, color: C.encre }}>
          <span>18:04</span>
          <span style={{ position: "absolute", left: "50%", top: 11 * k, width: 104 * k, height: 29 * k, marginLeft: -52 * k, borderRadius: 99, background: "#1b0810" }} />
          <span style={{ width: 25 * k, height: 12 * k, borderRadius: 4 * k, boxShadow: `inset 0 0 0 ${1.4 * k}px ${C.encre}`, position: "relative" }}>
            <span style={{ position: "absolute", inset: 2.6 * k, right: 8 * k, borderRadius: 2 * k, background: C.encre }} />
          </span>
        </div>
      </div>
    </div>
  );
};

/** Le trait qui entoure ce dont la voix parle. */
export const Cerne: React.FC<{ a: number; b: number; x: number; y: number; l: number; h: number; k: number }> = ({ a, b, x, y, l, h, k }) => {
  const t = useT();
  if (t < a || t > b) return null;
  const u = av(t, a, 0.42), s = av(t, b - 0.18, 0.18, "in");
  const W = l * k, H = h * k, P = 2 * (W + H);
  return (
    <svg style={{ position: "absolute", left: (x - l / 2) * k, top: (50 + y - h / 2) * k, overflow: "visible", opacity: 1 - s }} width={W} height={H}>
      <rect width={W} height={H} rx={H / 2.6} fill="rgba(196,58,107,0.1)" stroke={C.rose} strokeWidth={3 * k} strokeDasharray={P} strokeDashoffset={P * (1 - u)} opacity={borne(u * 2)} />
    </svg>
  );
};
export { phrase };
