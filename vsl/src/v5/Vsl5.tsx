import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import { av, borne, coupe, debut, DUREE, IPS, mix, mot, NB, phrase, useCadre, useT } from "./temps";
import { C, Cerne, POLICE, Satin, Scene, Telephone, Textes, Uni, type Ecran } from "./kit";
import { Bille, boite, boutonFin, carte, CASE, chemin, colonne, COURBE, ici, lache, lit, poses, reponse, saute, SEANCES, TAPS4 } from "./bille";
import E from "./ecrans.json";

const Boite: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { W, H } = useCadre();
  const b = boite(W, H);
  return <div style={{ position: "absolute", left: b.x, top: b.y, width: 900, height: 900, transform: `scale(${b.s})`, transformOrigin: "0 0", fontFamily: POLICE, color: C.encre }}>{children}</div>;
};
const carteCss: React.CSSProperties = { background: "#fff", borderRadius: 30, boxShadow: "0 2px 0 rgba(255,255,255,.9) inset, 0 22px 46px -22px rgba(110,16,52,.38), 0 2px 8px rgba(110,16,52,.07)" };

/* 1. La salle vue d'en haut : des machines sans mode d'emploi, puis des regards, puis le tapis. */
const MACHINES = ["Presse à cuisses", "Tirage vertical", "Leg curl", "Hip thrust", "Leg extension", "Rowing", "Adducteurs", "Poulie", "Développé", "Smith machine", "Hack squat", "Pec deck"];
const Salle: React.FC = () => {
  const t = useT();
  const { W, H } = useCadre();
  const b = boite(W, H);
  const { cles } = React.useMemo(() => chemin(W, H), [W, H]);
  const tr = mot(0, 1, "tout"), ta = mot(0, 2, "alors");
  const belt = av(t, ta + 0.05, 0.5), min = Math.round(20 * av(t, mot(0, 2, "fais") + 0.1, mot(0, 2, "tapis") + 0.35 - mot(0, 2, "fais"), "lin"));
  const ou = lit(cles, t), sx = (ou.x - b.x) / b.s, sy = (ou.y - b.y) / b.s;
  const part = av(t, mot(0, 2, "rentres"), 0.4, "in");
  return (
    <Boite>
      {MACHINES.map((nom, i) => {
        const x = (i % 3) * 300, y = 100 + Math.floor(i / 3) * 180, cx = x + 125, cy = y + 65;
        const e = av(t, -0.15 + i * 0.035, 0.5), r = av(t, tr - 0.05 + ((i * 7) % 12) * 0.035, 0.34), f = av(t, ta - 0.05 + (i % 3) * 0.04 + Math.floor(i / 3) * 0.03, 0.34, "in");
        const pres = Math.hypot(sx - cx, sy - cy) < 175 && r === 0;
        const dx = sx - cx, dy = sy - cy, d = Math.hypot(dx, dy) || 1;
        const cligne = 1 - Math.max(0, 1 - Math.abs(((t * 0.55 + i * 0.37) % 1) - 0.5) * 26);
        return (
          <div key={i} style={{ position: "absolute", left: x + (1 - e) * 160, top: y, width: 250, height: 130, opacity: borne(e * 1.5) * (1 - f), transform: `translateY(${f * 120}px) scale(${1 - f * 0.2})` }}>
            <div style={{ position: "absolute", inset: 0, ...carteCss, background: r > 0.5 ? C.poudre : "#fff", outline: pres ? `3px solid ${C.rose}` : "3px solid transparent", display: "grid", placeItems: "center" }}>
              <span style={{ fontSize: 29, fontWeight: 540, letterSpacing: "-0.03em", color: C.encre2, opacity: 1 - borne(r * 2), whiteSpace: "nowrap" }}>{nom}</span>
              <div style={{ position: "absolute", display: "flex", gap: 14, opacity: borne(r * 2 - 0.6), transform: `scaleY(${borne(r * 2 - 0.8) * Math.max(0.06, cligne)})` }}>
                {[0, 1].map((o) => (
                  <span key={o} style={{ width: 62, height: 62, borderRadius: "50%", background: "#fff", boxShadow: "inset 0 2px 7px rgba(74,20,42,.26)", position: "relative" }}>
                    <span style={{ position: "absolute", left: 17 + (dx / d) * 15, top: 17 + (dy / d) * 15, width: 28, height: 28, borderRadius: "50%", background: C.encre }} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
      {belt > 0 ? (
        <div style={{ position: "absolute", left: 0, top: 0, opacity: borne(belt * 2), transform: `translateX(${(1 - belt) * 240 - part * 0}px)` }}>
          <div style={{ position: "absolute", left: 0, width: 850, top: 210, textAlign: "center", fontSize: 190, fontWeight: 540, letterSpacing: "-0.06em", fontVariantNumeric: "tabular-nums", color: C.encre }}>{min}<span style={{ fontSize: 62, letterSpacing: "-0.03em", color: C.encre2 }}> min</span></div>
          <div style={{ position: "absolute", left: 60, top: 578, width: 730, height: 62, borderRadius: 40, background: C.encre, overflow: "hidden", boxShadow: "0 30px 44px -22px rgba(74,20,42,.6)" }}>
            {Array.from({ length: 13 }, (_, i) => <span key={i} style={{ position: "absolute", top: 14, width: 34, height: 34, left: ((((i * 72 - t * 330) % 936) + 936) % 936) - 60, transform: "skewX(-24deg)", background: "rgba(255,214,226,.2)" }} />)}
          </div>
          <div style={{ position: "absolute", left: 60, top: 656, width: 730, height: 14, borderRadius: 20, background: "rgba(74,20,42,.12)" }} />
        </div>
      ) : null}
    </Boite>
  );
};

/* 2. 12 jours tenus, le resto du samedi, et tout tombe. */
const Calendrier: React.FC = () => {
  const t = useT();
  const L = lache(), resto = av(t, mot(1, 1, "resto") - 0.08, 0.3);
  return (
    <Boite>
      {["L", "M", "M", "J", "V", "S", "D"].map((j, i) => <span key={i} style={{ position: "absolute", left: CASE(i)[0] - 40, width: 80, textAlign: "center", top: 196, fontSize: 34, fontWeight: 540, color: C.encre2 }}>{j}</span>)}
      {Array.from({ length: 14 }, (_, i) => {
        const [x, y] = CASE(i), e = av(t, coupe(1) - 0.1 + i * 0.02, 0.4), plein = i < 12 && t >= saute(i) - 0.02, u = plein ? av(t, saute(i) - 0.02, 0.26) : 0;
        const f = Math.max(0, t - L - 0.06 - ((i * 5) % 12) * 0.028), dy = 1900 * f * f, rot = ((i % 2 ? 1 : -1) * f * 160) % 360;
        return (
          <div key={i} style={{ position: "absolute", left: x - 55, top: y - 62, width: 110, height: 124, zIndex: plein ? 2 : 1, opacity: borne(e * 1.6) }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: i === 12 && resto > 0 ? "#fff" : "rgba(255,255,255,.62)", boxShadow: "inset 0 0 0 2px rgba(196,58,107,.16)" }} />
            {plein ? (
              <div style={{ position: "absolute", zIndex: 2, left: 17, top: 24, width: 76, height: 76, borderRadius: "50%", background: C.rose, transform: `translateY(${dy}px) rotate(${rot}deg) scale(${u})`, display: "grid", placeItems: "center" }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5 10 17.5 19 7" /></svg>
              </div>
            ) : null}
          </div>
        );
      })}
      {resto > 0 ? <div style={{ position: "absolute", left: CASE(12)[0] - 88, top: CASE(12)[1] + 82, width: 176, height: 70, borderRadius: 40, background: C.encre, color: "#fff", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 560, letterSpacing: "-0.03em", transform: `scale(${mix(0.6, 1, resto)})`, opacity: borne(resto * 2) }}>resto</div> : null}
    </Boite>
  );
};

/* 4 à 6. Les vrais écrans de l'appli. */
const Questions: React.FC = () => {
  const t = useT();
  const { W, H } = useCadre();
  const T = TAPS4(), u = av(t, coupe(3) + 0.1, 0.75);
  const ecrans: Ecran[] = [{ a: 0, src: "o-1" }, ...["o-2", "o-3", "o-4", "o-j", "o-pret"].map((src, i) => ({ a: T[i] + 0.1, src, pousse: true }))];
  return <Telephone pose={poses(W, H).plein} ecrans={ecrans} dy={(1 - u) * 260} />;
};
const Seance: React.FC = () => {
  const { W, H } = useCadre();
  const p = poses(W, H).gros, c = mot(4, 0, "comment"), v = mot(4, 1, "valides") + 0.1;
  return (
    <Telephone pose={p} ecrans={[{ a: 0, src: "h-0" }, { a: debut(4) + 0.65, src: "k-0", pousse: true }, { a: c + 0.06, src: "k-1" }, { a: v + 0.06, src: "k-2" }, { a: phrase(4, 2).s - 0.05, src: "k-3" }]}>
      <Cerne a={mot(4, 0, "quelle")} b={c - 0.25} x={172} y={107} l={302} h={50} k={p.k} />
      <Cerne a={mot(4, 2, "combien") - 0.05} b={99} x={304} y={253} l={134} h={36} k={p.k} />
    </Telephone>
  );
};
const Repas: React.FC = () => {
  const t = useT();
  const { W, H, haut } = useCadre();
  const b = boite(W, H), a = phrase(5, 1).s - 0.3, ecrit = mot(5, 1, "l'écris") - 0.05;
  const arr = av(t, a, 0.5), sort = av(t, a - 0.05, 0.42, "in");
  const n = E.saisie.length;
  const ecrans: Ecran[] = [...E.saisie.map((src, i) => ({ a: i === 0 ? 0 : ecrit + (i / n) * 1.05, src })), { a: phrase(5, 2).s - 0.1, src: "c-0", pousse: true }, { a: mot(5, 2, "coches") + 0.21, src: "c-2" }];
  const plat = (src: string, x: number, y: number, l: number, at: number) => {
    const e = av(t, at, 0.55);
    return <Img src={staticFile(`v5/${src}.png`)} style={{ position: "absolute", left: b.x + x * b.s, top: b.y + y * b.s, width: l * b.s, transform: `translate(${(1 - e) * 420 - sort * 900}px, ${sort * 40}px) rotate(${(1 - e) * 14 - sort * 10}deg)`, opacity: borne(e * 2) * (1 - borne(sort * 1.2 - 0.2)), filter: "drop-shadow(0 34px 34px rgba(110,16,52,.3))" }} />;
  };
  return (
    <>
      {sort < 1 ? plat("pizza", 20, 60, 640, debut(5) - 0.2) : null}
      {sort < 1 ? plat("tiramisu", 370, 450, 500, mot(5, 0, "tiramisu") - 0.25) : null}
      {t >= a ? <Telephone pose={poses(W, H).bas} ecrans={ecrans} dx={(1 - arr) * (haut ? 760 : 700)} /> : null}
    </>
  );
};

/* 7. La semaine déborde, l'appli enlève 2 séances, et elles reviennent. */
const VIE: [number, string][] = [[1, "Cours"], [3, "Boulot"], [0, "Boulot"], [4, "Partiel"], [2, "Cours"], [5, "Famille"], [1, "Courses"], [3, "Cours"], [6, "Repas"], [0, "Cours"], [4, "Boulot"], [2, "Rdv"], [1, "Boulot"], [3, "Mamie"], [5, "Ménage"], [6, "Révisions"], [4, "Anniv"]];
const SEANCE_NOM = ["Jambes", "Dos", "", "Fessiers", "Haut", "Bas", ""];
const Semaine: React.FC = () => {
  const t = useT();
  const t0 = mot(6, 0, "quand"), t1 = mot(6, 0, "faire"), moins = mot(6, 0, "moins"), g = mot(6, 1, "gardes") + 0.1, r = mot(6, 1, "rythme"), rem = mot(6, 1, "remontes");
  const fait: Record<number, number> = { 0: g, 3: r + 0.3, 5: r + 0.72, 1: rem + 0.4 };
  const pile: number[] = Array(7).fill(0);
  return (
    <Boite>
      {["L", "M", "M", "J", "V", "S", "D"].map((j, i) => (
        <React.Fragment key={i}>
          <span style={{ position: "absolute", left: colonne(i) - 40, width: 80, textAlign: "center", top: 60, fontSize: 34, fontWeight: 540, color: C.encre2 }}>{j}</span>
          <div style={{ position: "absolute", left: colonne(i) - 58, top: 118, width: 116, height: 690, borderRadius: 32, background: "rgba(255,255,255,.55)", opacity: borne(av(t, coupe(6) + i * 0.03, 0.4) * 1.5) }} />
        </React.Fragment>
      ))}
      {SEANCES.map((c, i) => {
        const e = av(t, coupe(6) + 0.05 + i * 0.05, 0.45), enleve = c === 1 || c === 4;
        const s = enleve ? av(t, moins + (c === 4 ? 0.12 : 0), 0.42, "in") : 0, back = c === 1 ? av(t, rem - 0.1, 0.45) : 0;
        const y = s * -360 * (1 - back), ok = fait[c] !== undefined && t >= fait[c] ? av(t, fait[c], 0.3) : 0;
        return (
          <div key={c} style={{ position: "absolute", left: colonne(c) - 52, top: 206, width: 104, height: 104, borderRadius: 26, background: C.rose, color: "#fff", display: "grid", placeItems: "center", fontSize: 23, fontWeight: 580, letterSpacing: "-0.03em", transform: `translateY(${y + (1 - e) * 40}px)`, opacity: borne(e * 1.6) * (1 - s * (1 - back)), boxShadow: `0 16px 26px -14px rgba(169,44,89,.8), 0 0 0 ${ok * 7}px rgba(196,58,107,.22)` }}>{SEANCE_NOM[c]}</div>
        );
      })}
      {VIE.map(([c, nom], i) => {
        const rang = pile[c]++;
        const at = mix(t0 - 0.1, t1 + 0.1, i / VIE.length), e = av(t, at, 0.34, "chute");
        return <div key={i} style={{ position: "absolute", left: colonne(c) - 52, top: 712 - rang * 92, width: 104, height: 84, borderRadius: 22, background: i % 3 === 0 ? "#fff" : i % 3 === 1 ? "#f4e3e8" : "#fff8f3", color: C.encre2, display: "grid", placeItems: "center", fontSize: nom.length > 7 ? 19 : 22, fontWeight: 540, letterSpacing: "-0.03em", transform: `translateY(${(1 - e) * -760}px)`, opacity: t < at ? 0 : 1, boxShadow: "0 10px 18px -12px rgba(110,16,52,.4)" }}>{nom}</div>;
      })}
    </Boite>
  );
};

/* 8. Le poids ne bouge pas, la charge monte. */
const Photo: React.FC<{ x: number; l: string; at: number }> = ({ x, l, at }) => {
  const t = useT(), e = av(t, at, 0.5);
  return (
    <div style={{ position: "absolute", left: x + (1 - e) * 300, top: 470, width: 330, opacity: borne(e * 1.8) }}>
      <div style={{ height: 330, borderRadius: 34, background: "linear-gradient(165deg,#f7cfd9,#eba3b7)", border: "10px solid #fff", boxShadow: "0 30px 46px -24px rgba(110,16,52,.5)", display: "grid", placeItems: "center" }}>
        <svg width="220" height="300" viewBox="0 0 110 150" style={{ alignSelf: "end" }} fill="#fff" fillOpacity="0.92">
          <circle cx="55" cy="17" r="8" /><circle cx="55" cy="34" r="15" />
          <path d="M48 47h14v9c0 5 5 7 12 9 11 3 15 9 17 20l8 65H80l-5-38-3 38H38l-3-38-5 38H11l8-65c2-11 6-17 17-20 7-2 12-4 12-9z" />
        </svg>
      </div>
      <div style={{ marginTop: 16, textAlign: "center", fontSize: 32, fontWeight: 550, letterSpacing: "-0.03em" }}>{l}</div>
    </div>
  );
};
const Progres: React.FC = () => {
  const t = useT();
  const m = mot(7, 1, "soulèves") - 0.15, d = 1.35, u = borne((t - m) / d), ph = mot(7, 1, "photos") - 0.25;
  const plat = av(t, coupe(7) + 0.4, phrase(7, 0).e + 0.1 - coupe(7) - 0.4, "io"), pale = av(t, m - 0.3, 0.4), haut = av(t, ph, 0.6, "io");
  const nb = Math.max(1, Math.round(u * 60)), pts = Array.from({ length: nb + 1 }, (_, i) => ici((i / nb) * u));
  const etiq = (txt: string, x: number, y: number, o: number, fort = false) => <div style={{ position: "absolute", left: x, top: y, opacity: o, fontSize: 36, fontWeight: 560, letterSpacing: "-0.035em", color: fort ? C.rose : C.encre2, whiteSpace: "nowrap" }}>{txt}</div>;
  return (
    <Boite>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-haut * 30}px) scale(${mix(1, 0.62, haut)})`, transformOrigin: "50% 0" }}>
        <svg width="900" height="700" style={{ position: "absolute", overflow: "visible" }}>
          {[120, 230, 340, 450, 560].map((y) => <line key={y} x1="20" x2="880" y1={y} y2={y} stroke={C.ligne} strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" />)}
          <line x1="20" x2={mix(20, 880, plat)} y1="560" y2="560" stroke={C.encre2} strokeOpacity={mix(0.9, 0.32, pale)} strokeWidth="9" strokeLinecap="round" />
          {u > 0 ? <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.rose} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /> : null}
          {COURBE.map(([x, y], i) => (u >= i / 4 - 0.001 && u > 0 ? <circle key={i} cx={x} cy={y} r={14 * av(t, m + (d * i) / 4, 0.25)} fill="#fff" stroke={C.rose} strokeWidth="7" /> : null))}
        </svg>
        {etiq("Ton poids", 20, 590, borne(plat * 4) * mix(1, 0.6, pale))}
        {etiq("Presse à cuisses", 20, 30, av(t, m, 0.3), true)}
        {u > 0 ? etiq("30 kg", 10, 486, av(t, m, 0.3)) : null}
        {u >= 1 ? etiq("46 kg", 730, 62, av(t, m + d, 0.3), true) : null}
      </div>
      {t >= ph - 0.05 ? <><Photo x={90} l="Au début" at={ph} /><Photo x={480} l="Aujourd'hui" at={ph + 0.14} /></> : null}
    </Boite>
  );
};

/* 9. Emmanuel, en option. */
const Coach: React.FC = () => {
  const t = useT();
  const { W, H, haut } = useCadre();
  const K = carte(W, H), u = av(t, coupe(8) + 0.05, 0.7);
  const l = haut ? 640 : 536;
  const cartes: [number, React.ReactNode][] = [
    [phrase(8, 0).s + 0.9, <div key="n" style={{ padding: "30px 34px" }}><div style={{ fontSize: 44, fontWeight: 580, letterSpacing: "-0.04em" }}>Emmanuel</div><div style={{ fontSize: 30, color: C.encre2, marginTop: 6 }}>Coach, à Annecy</div><div style={{ display: "inline-block", marginTop: 20, padding: "12px 20px", borderRadius: 40, background: C.poudre, color: C.rose2, fontSize: 27, fontWeight: 560 }}>En option, sur 6 mois</div></div>],
    [phrase(8, 1).s - 0.1, <div key="p" style={{ padding: "26px 34px 18px" }}><div style={{ fontSize: 34, fontWeight: 580, letterSpacing: "-0.035em", marginBottom: 8 }}>Ton programme</div>{["Presse à cuisses", "Tirage vertical", "Hip thrust"].map((n, i) => { const e = av(t, phrase(8, 1).s + 0.15 + i * 0.16, 0.35); return <div key={n} style={{ display: "flex", justifyContent: "space-between", padding: "15px 0", borderTop: `2px solid ${C.ligne}`, fontSize: 30, opacity: e, transform: `translateX(${(1 - e) * 40}px)` }}><span style={{ fontWeight: 540 }}>{n}</span><span style={{ color: C.encre2 }}>3 séries</span></div>; })}</div>],
    [phrase(8, 2).s - 0.1, <div key="v" style={{ padding: 26 }}><div style={{ height: 156, borderRadius: 24, background: "linear-gradient(150deg,#e895ab,#a92c59)", display: "grid", placeItems: "center", position: "relative" }}><svg width="66" height="66" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.200v13.600a1 1 0 0 0 1.520.850l11-6.800a1 1 0 0 0 0-1.700l-11-6.800A1 1 0 0 0 8 5.200z" /></svg><span style={{ position: "absolute", left: 22, right: 22, bottom: 18, height: 7, borderRadius: 9, background: "rgba(255,255,255,.35)" }}><span style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 9, background: "#fff", width: `${100 * borne((t - phrase(8, 2).s) / 3)}%` }} /></span></div><Bulle at={mot(8, 2, "corriger") - 0.35} moi>Garde ton dos collé au dossier</Bulle></div>],
    [phrase(8, 3).s - 0.1, <div key="m" style={{ padding: "26px 26px 30px" }}><Bulle at={phrase(8, 3).s}>J'ai raté ma séance d'hier</Bulle><Bulle at={mot(8, 3, "répond") - 0.35} moi>C'est pas grave. On la met vendredi.</Bulle></div>],
    [phrase(8, 4).s - 0.1, <div key="r" style={{ padding: "30px 34px 0", height: 224 }}><div style={{ fontSize: 40, fontWeight: 580, letterSpacing: "-0.04em" }}>30 min en visio</div><div style={{ fontSize: 30, color: C.encre2, marginTop: 8, lineHeight: 1.3 }}>Sans frais. S'il peut pas t'aider, il te le dit.</div></div>],
  ];
  const i = cartes.findLastIndex(([a]) => t >= a);
  const bouge = i >= 0 ? av(t, cartes[i][0], 0.42) : 0;
  return (
    <>
      <div style={{ position: "absolute", left: haut ? 330 : 1300, bottom: 0, width: haut ? 700 : l, height: haut ? 1130 : 950, transform: `translateY(${(1 - u) * 180}px)` }}>
        <Img src={staticFile("v5/emmanuel.webp")} style={{ position: "absolute", left: 0, bottom: 0, height: "100%", filter: "drop-shadow(0 30px 50px rgba(110,16,52,.35))" }} />
      </div>
      {cartes.map(([a, c], n) => {
        if (n > i || n < i - 1) return null;
        const s = n < i ? bouge : 0, e = n === i ? bouge : 1;
        if (s >= 1) return null;
        return <div key={n} style={{ position: "absolute", left: K.x, top: K.y, width: K.l, transform: `translateX(${(1 - e) * 300 - s * 260}px) scale(${1 - s * 0.06})`, opacity: borne(e * 1.6) * (1 - borne(s * 1.5)) }}><div style={{ ...carteCss, position: "relative", height: n === 4 ? 342 : undefined, fontFamily: POLICE, color: C.encre }}>{c}{n === 4 ? <div style={{ position: "absolute", left: 34, right: 34, top: 224, height: 84, borderRadius: 60, background: C.rose, color: "#fff", display: "grid", placeItems: "center", fontSize: 32, fontWeight: 580, letterSpacing: "-0.02em" }}>Réserver</div> : null}</div></div>;
      })}
    </>
  );
};
const Bulle: React.FC<{ at: number; moi?: boolean; children: React.ReactNode }> = ({ at, moi, children }) => {
  const t = useT(), e = av(t, at, 0.36);
  if (moi && t < at) return <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18, height: 70 }}><div style={{ display: "flex", gap: 9, alignItems: "center", padding: "0 26px", borderRadius: 30, background: C.poudre }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 9, background: C.rose, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 9 - i * 0.9)) }} />)}</div></div>;
  return <div style={{ display: "flex", justifyContent: moi ? "flex-end" : "flex-start", alignItems: "flex-end", gap: 12, marginTop: 18, opacity: borne(e * 1.8), transform: `translateY(${(1 - e) * 26}px)` }}><div style={{ maxWidth: "84%", padding: "17px 24px", borderRadius: 30, [moi ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: 8, background: moi ? C.rose : C.poudre, color: moi ? "#fff" : C.encre, fontSize: 29, lineHeight: 1.25, letterSpacing: "-0.02em" }}>{children}</div>{moi ? <Img src={staticFile("v5/visage.webp")} style={{ width: 54, height: 54, borderRadius: "50%", order: 2 }} /> : null}</div>;
};

/* 10. La bille devient le bouton. */
const Fin: React.FC = () => {
  const t = useT();
  const { W, H, haut } = useCadre();
  const [x, y] = boutonFin(W, H), a = mot(9, 0, "compte") - 0.02, u = av(t, a, 0.5), g = haut ? 1.12 : 1;
  const l = mix(60, 560, u) * g, h = mix(60, 124, u) * g, s1 = av(t, mot(9, 0, "60") - 0.1, 0.45), p = av(t, DUREE - 2.2, 0.16, "lin") - av(t, DUREE - 2.0, 0.3, "lin");
  return (
    <>
      <Img src={staticFile("v5/logo.webp")} style={{ position: "absolute", width: 210 * g, left: W / 2 - 105 * g, top: haut ? 300 : 84, opacity: av(t, coupe(9) + 0.1, 0.5) }} />
      {t >= a ? (
        <div style={{ position: "absolute", left: x - l / 2, top: y - h / 2, width: l, height: h, borderRadius: 200, transform: `scale(${1 - p * 0.05})`, background: `linear-gradient(180deg, #d2517f, ${C.rose} 45%, ${C.rose2})`, boxShadow: "inset 0 2px 0 rgba(255,255,255,.4), 0 30px 60px -20px rgba(110,16,52,.65)", display: "grid", placeItems: "center", overflow: "hidden" }}>
          <span style={{ fontFamily: POLICE, fontWeight: 580, fontSize: 48 * g, letterSpacing: "-0.035em", color: "#fff", whiteSpace: "nowrap", opacity: borne(u * 2 - 1) }}>Créer mon compte</span>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 0, width: W, top: y + 96 * g, textAlign: "center", fontFamily: POLICE, fontSize: 34 * g, fontWeight: 500, letterSpacing: "-0.02em", color: C.encre, opacity: s1, transform: `translateY(${(1 - s1) * 18}px)`, lineHeight: 1.5 }}><span style={{ opacity: av(t, phrase(9, 1).s, 0.4) }}>60 jours gratuits, sans carte bancaire</span><br /><span style={{ color: C.encre, fontWeight: 580 }}>ep-coaching.vercel.app</span></div>
    </>
  );
};

const ACCENTS: Record<string, string[]> = { "0-0": ["quelle", "machine"], "0-1": ["tout", "le", "monde"], "0-2": ["tapis"], "1-1": ["lâches", "tout"], "2-0": ["montré"], "3-0": ["débutent"], "3-1": ["programme", "repas"], "4-0": ["quelle", "machine"], "4-1": ["valides"], "4-2": ["combien"], "5-0": ["pizza", "tiramisu"], "5-1": ["compte"], "5-2": ["coches"], "6-0": ["moins", "de", "séances"], "6-1": ["remontes"], "7-0": ["bouge", "pas"], "7-1": ["plus", "lourd"], "8-0": ["emmanuel"], "8-1": ["lui-même", "luimême"], "8-2": ["corriger"], "8-3": ["lui"], "8-4": ["sans", "frais"], "9-0": ["60", "jours", "gratuits"], "9-1": ["ce", "soir"] };

const Son: React.FC<{ a: number; src: string; v: number; d?: number }> = ({ a, src, v, d = 1 }) => <Sequence from={Math.max(0, Math.round(a * IPS))} durationInFrames={Math.round(d * IPS)} layout="none"><Audio src={staticFile(`sfx/${src}.mp3`)} volume={v} /></Sequence>;

export const Vsl5: React.FC = () => {
  const { W, H } = useCadre();
  const { taps } = React.useMemo(() => chemin(W, H), [W, H]);
  return (
    <AbsoluteFill style={{ background: C.papier, overflow: "hidden" }}>
      <Scene k={0} fond={<Uni c="#fdf4f5" c2="#f8dfe5" />}><Salle /></Scene>
      <Scene k={1} fond={<Uni c="#f9e3e8" c2="#f3c6d2" />} sortie="fixe"><Calendrier /></Scene>
      <Scene k={2} fond={<Satin nuit />} entree="fixe" sortie="fixe" reste={0.8} />
      <Scene k={3} fond={<Satin />} entree="cercle" centre={reponse(W, H)}><Questions /></Scene>
      <Scene k={4} fond={<Uni c="#fdf4f5" c2="#f6cfd9" />}><Seance /></Scene>
      <Scene k={5} fond={<Uni c="#fbe7ec" c2="#f0a9bb" />}><Repas /></Scene>
      <Scene k={6} fond={<Uni c="#fdf4f5" c2="#f8dfe5" />}><Semaine /></Scene>
      <Scene k={7} fond={<Uni c="#fff8f7" c2="#fbe3e9" />}><Progres /></Scene>
      <Scene k={8} fond={<Satin />}><Coach /></Scene>
      <Scene k={9} fond={<Satin />}><Fin /></Scene>
      <Bille />
      <Textes accents={ACCENTS} centrees={[2, 9]} claires={[2]} satin={[3, 8, 9]} />
      <Audio src={staticFile("v5/voix.mp3")} />
      <Audio src={staticFile("v5/musique.mp3")} volume={0.9} />
      {Array.from({ length: NB - 1 }, (_, i) => (i + 1 === 3 ? <Son key={i} a={coupe(3) - 0.05} src="swoosh" v={0.22} /> : i + 1 === 2 ? null : <Son key={i} a={coupe(i + 1) - 0.22} src="whoosh" v={0.07} />))}
      {taps.map((k, i) => <Son key={`t${i}`} a={k.t} src="click" v={0.2} d={0.4} />)}
      {Array.from({ length: 12 }, (_, i) => <Son key={`s${i}`} a={saute(i + 1)} src="tick" v={0.12} d={0.2} />)}
      <Son a={mot(9, 0, "compte")} src="pop" v={0.24} />
    </AbsoluteFill>
  );
};
export const IMAGES5 = Math.round(DUREE * IPS);
