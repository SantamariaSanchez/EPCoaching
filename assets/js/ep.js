// EP Coaching, site public. Aucune bibliothèque.
(() => {
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const borne = (v) => Math.min(1, Math.max(0, v));

  // Barre du haut et bouton collé en bas (téléphone).
  const top = $("[data-top]"), colle = $("[data-colle]"), fin = $(".fin"), lit = $("[data-lit]"), trait = $("[data-trait]");
  const menu = $(".top-menu");
  const ferme = () => { delete top.dataset.menu; menu.setAttribute("aria-expanded", "false"); };
  menu?.addEventListener("click", () => {
    const o = "menu" in top.dataset;
    if (o) ferme(); else { top.dataset.menu = ""; menu.setAttribute("aria-expanded", "true"); }
  });
  $("#menu")?.addEventListener("click", (e) => e.target.closest("a") && ferme());
  addEventListener("keydown", (e) => e.key === "Escape" && ferme());

  // Les mots s'allument au fil de la lecture.
  let mots = [];
  if (lit && !calme) {
    const coupe = (n) => {
      for (const c of [...n.childNodes]) {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          for (const p of c.data.split(/(\s+)/)) {
            if (!p.trim()) { f.append(p); continue; }
            const w = document.createElement("w"); w.textContent = p; mots.push(w); f.append(w);
          }
          c.replaceWith(f);
        } else coupe(c);
      }
    };
    coupe(lit);
  }

  let prevu = false;
  const defile = () => {
    prevu = false;
    const y = scrollY, h = innerHeight;
    top.toggleAttribute("data-on", y > 24);
    if (colle) colle.toggleAttribute("data-on", y > h * 0.7 && fin.getBoundingClientRect().top > h * 0.75);
    if (mots.length) {
      const b = lit.getBoundingClientRect();
      const p = borne((h * 0.82 - b.top) / (b.height + h * 0.28)) * (mots.length + 5);
      mots.forEach((w, i) => w.style.setProperty("--o", borne((p - i) / 5).toFixed(2)));
    }
    if (trait && !calme) {
      const b = trait.getBoundingClientRect();
      trait.style.setProperty("--p", borne((h * 0.86 - b.top) / Math.max(b.height, h * 0.42)).toFixed(3));
    }
  };
  const demande = () => { if (!prevu) { prevu = true; requestAnimationFrame(defile); } };
  addEventListener("scroll", demande, { passive: true });
  addEventListener("resize", demande);
  defile();

  // Les 3 scènes jouent quand elles arrivent à l'écran.
  const tape = (el) => {
    const t = el.dataset.type; let i = 0;
    el.textContent = ""; el.setAttribute("data-on", "");
    const id = setInterval(() => { el.textContent = t.slice(0, ++i); if (i >= t.length) { clearInterval(id); setTimeout(() => el.removeAttribute("data-on"), 900); } }, 58);
  };
  const compte = (el, attente) => {
    const n = +el.dataset.count, txt = el.firstChild, t0 = performance.now() + attente;
    txt.data = "0";
    const pas = (t) => { const p = borne((t - t0) / 700); txt.data = String(Math.round(n * (1 - (1 - p) ** 3))); if (p < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  };
  const vue = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    vue.unobserve(e.target); e.target.setAttribute("data-in", "");
    if (calme) return;
    $$("[data-type]", e.target).forEach((x) => setTimeout(tape, 350, x));
    $$("[data-count]", e.target).forEach((x, i) => compte(x, 300 + i * 750));
  }), { threshold: 0.45 });
  $$("[data-scene]").forEach((s) => vue.observe(s));

  // « Ta semaine déborde ? » : 3 semaines, le plan suit.
  const choix = $("[data-choix]"), agenda = $("[data-agenda]"), mot = $("[data-agenda-m]");
  if (choix) {
    const TXT = {
      ok: "3 séances de 45 minutes. On y va.",
      dur: "On garde 2 séances, les plus utiles, là où t'as de la place. Le reste attend.",
      zero: "On reprend doucement : 1 séance, une marche, et tu notes juste ce que tu manges.",
    };
    const pose = () => { const b = $('[aria-pressed="true"]', choix); choix.style.setProperty("--x", b.offsetLeft + "px"); choix.style.setProperty("--w", b.offsetWidth + "px"); };
    choix.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", choix).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      agenda.dataset.agenda = b.dataset.k; mot.textContent = TXT[b.dataset.k]; pose();
    });
    pose(); addEventListener("resize", pose); document.fonts?.ready.then(pose);
  }

  // Questions : la réponse se déplie, une seule ouverte à la fois.
  const glisse = (d, ouvre) => {
    const a = $(".faq-a", d);
    if (calme || !a.animate) { d.open = ouvre; return; }
    if (ouvre) d.open = true; else d.setAttribute("data-shut", "");
    const h = a.scrollHeight;
    const an = a.animate([{ height: ouvre ? "0px" : h + "px", opacity: ouvre ? 0 : 1 }, { height: ouvre ? h + "px" : "0px", opacity: ouvre ? 1 : 0 }], { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" });
    an.onfinish = () => { if (!ouvre) { d.open = false; d.removeAttribute("data-shut"); } };
  };
  $$(".faq details").forEach((d) => $("summary", d).addEventListener("click", (e) => {
    e.preventDefault();
    if (d.open) return glisse(d, false);
    $$(".faq details[open]").forEach((o) => glisse(o, false));
    glisse(d, true);
  }));

  // Satin : un tissu calculé, ses plis suivent la souris.
  const FRAG = `precision mediump float;uniform vec2 r;uniform float t,n;uniform vec2 m;
  float h(vec2 p){p=mat2(.86,.5,-.5,.86)*p;float w=sin(p.x*1.5+t*.13+1.3*sin(p.y*1.1+t*.1));p.x+=.5*w;
  return sin(p.x*2.7+1.7*sin(p.y*1.5-t*.09))*.55+sin(p.x*5.6+p.y*1.9+1.4*sin(p.y*2.7+t*.11))*.2+sin(p.x*11.-p.y*2.6+w*2.2)*.045;}
  void main(){vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*1.55;float e=.012,a=h(p),x=(h(p+vec2(e,0.))-a)/e,y=(h(p+vec2(0.,e))-a)/e;
  vec3 N=normalize(vec3(-x*.5,-y*.5,1.)),L=normalize(vec3(-.45+m.x*.5,.62+m.y*.4,.72));
  float d=max(dot(N,L),0.),s=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),26.);
  vec3 j=mix(vec3(.85,.47,.58),vec3(.985,.8,.845),smoothstep(.2,.95,d))+vec3(1.,.95,.96)*s*.24;
  vec3 k=mix(vec3(.13,.02,.07),vec3(.55,.12,.29),smoothstep(.2,1.,d))+vec3(1.,.55,.7)*s*.3;
  gl_FragColor=vec4(mix(j,k,n),1.);}`;
  const satin = (c) => {
    const g = c.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!g) return;
    const sh = (ty, src) => { const s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s); return s; };
    const pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
    g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(pr, "a"), 2, g.FLOAT, false, 0, 0);
    const u = (k) => g.getUniformLocation(pr, k), ur = u("r"), ut = u("t"), um = u("m");
    g.uniform1f(u("n"), c.dataset.satin === "nuit" ? 1 : 0);
    let mx = 0, my = 0, cx = 0, cy = 0, visible = false, avant = 0, id = 0;
    const taille = () => { const k = Math.min(1, 900 / c.clientWidth); c.width = Math.round(c.clientWidth * k); c.height = Math.round(c.clientHeight * k); g.viewport(0, 0, c.width, c.height); g.uniform2f(ur, c.width, c.height); };
    const dessine = (t) => {
      cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05;
      g.uniform1f(ut, 8 + t / 1000); g.uniform2f(um, cx, cy); g.drawArrays(g.TRIANGLES, 0, 3);
    };
    const boucle = (t) => { id = visible ? requestAnimationFrame(boucle) : 0; if (t - avant < 32) return; avant = t; dessine(t); };
    taille(); dessine(0); c.setAttribute("data-ok", "");
    addEventListener("resize", () => { taille(); dessine(avant); });
    if (calme) return;
    addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth * 2 - 1; my = 1 - e.clientY / innerHeight * 2; }, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; if (visible && !id) id = requestAnimationFrame(boucle); }).observe(c);
    document.addEventListener("visibilitychange", () => { visible = !document.hidden && c.getBoundingClientRect().bottom > 0 && c.getBoundingClientRect().top < innerHeight; if (visible && !id) id = requestAnimationFrame(boucle); });
  };
  $$("[data-satin]").forEach(satin);
})();
