/* ==========================================================
   COMMUN À TOUTES LES PAGES
   textures, filtres riso, curseur, logo central, menu stickers,
   navigation latérale, révélations au scroll, transitions
   ========================================================== */
(() => {
  const D = window.PORTFOLIO;
  const page = document.body.dataset.page || "";
  const A = "assets/svg/";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.$ = $; window.$$ = $$;

  /* ---------- Formes (tracés de ton identité) ---------- */
  const FORMES = {
    fleur: {
      vb: "0 0 80.14 80.14",
      d: "M11.81,72.45s14.71-6.97,26.8-31.4c-9.72-6.49-29.29-7.26-35.03,3.52-5.81,10.92-5.55,21.89,8.23,27.89ZM7.69,11.81s6.97,14.71,31.4,26.8c6.49-9.72,7.26-29.29-3.52-35.03C24.66-2.22,13.68-1.97,7.69,11.81ZM68.32,7.69s-14.71,6.97-26.8,31.4c9.72,6.49,29.29,7.26,35.03-3.52,5.81-10.92,5.55-21.89-8.23-27.89ZM72.45,68.32s-6.97-14.71-31.4-26.8c-6.49,9.72-7.26,29.29,3.52,35.03,10.92,5.81,21.89,5.55,27.89-8.23Z",
    },
    flecheD: {
      vb: "0 0 69.06 66.51",
      d: "M.71,64.71c3.83,6.84,32.34-6.66,63.79-25.72,6.38-3.87,5.95-10.01-.61-13.57C24.72,4.16,5.17-3.95.71,1.79c-3.15,4.05,4.35,10.25,18.25,27.48,1.51,1.87,1.68,4.53.36,6.54C8.54,52.2-2.88,58.29.71,64.71Z",
    },
    bulle: {
      vb: "0 0 100 100",
      d: "M50,3C68,2,83,10,92,24C99,36,99,55,94,68C88,84,74,96,55,97C36,99,18,91,9,77C1,64,0,45,6,31C13,15,30,4,50,3Z",
    },
    etiquette: {
      vb: "0 0 100 64",
      d: "M8,6C30,3,68,2,93,5C97,6,98,9,98,13L97,52C97,57,94,59,90,59C64,61,34,62,9,59C5,58,3,56,3,52L2,12C2,8,4,6,8,6Z",
    },
  };
  window.FORMES = FORMES;
  const svgForme = (f, cls = "") =>
    `<svg viewBox="${FORMES[f].vb}" class="${cls}" aria-hidden="true"><path d="${FORMES[f].d}"/></svg>`;
  window.svgForme = svgForme;

  /* ---------- Filtres SVG + textures ---------- */
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <filter id="tremble" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence id="tremble-bruit" type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1"/>
        <feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </svg>
    <div class="rideau" aria-hidden="true"></div>`
  );

  // Les contours « tremblent » comme une animation image par image (fait main)
  const bruit = $("#tremble-bruit");
  let s = 1;
  if (!reduit)
    setInterval(() => document.body.classList.contains("menu-ouvert") && bruit.setAttribute("seed", (s = (s % 6) + 1)), 140);

  /* ---------- Logo central cliquable + marque + menu ---------- */
  document.body.insertAdjacentHTML(
    "beforeend",
    `<aside class="bande bande--gauche" aria-hidden="true">
      <a href="index.html" class="bande__texte" tabindex="-1">${D.nom} <i>✦</i> designer graphique <i>✦</i> portfolio ${new Date().getFullYear()}</a>
    </aside>
    <aside class="bande bande--droite">
      <nav class="bande__nav" aria-label="Sections de la page"></nav>
      <span class="bande__barre"><i></i></span>
    </aside>
    <a class="logo-central" href="index.html" aria-label="Retour à l'accueil" data-curseur="accueil">
      <svg class="logo-anime" viewBox="${window.LOGO.vb}" aria-hidden="true">
        <g>${window.LOGO.petales
          .map((d, i) => {
            const [cx, cy] = window.LOGO.centres[i];
            const [w, h] = window.LOGO.vb.split(" ").slice(2).map(Number);
            const dx = ((cx - w / 2) / w) * 60, dy = ((cy - h / 2) / h) * 60;
            return `<path d="${d}" style="--i:${i};--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;transform-origin:${cx}px ${cy}px"/>`;
          })
          .join("")}</g>
      </svg>
      <span class="logo-central__bulle">(accueil)</span>
    </a>
    <button class="bouton-menu burger" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu">
      <svg class="burger__svg" viewBox="0 0 332 541" aria-hidden="true">
        <g class="burger__tout">
          <path class="burger__haut" d="M1,147 C1,64 75,0 166,0 C257,0 331,64 331,147 Z"/>
          <rect class="burger__barre" x="1" y="0" width="330" height="27" rx="13.5" style="--k:0"/>
          <rect class="burger__barre" x="1" y="0" width="330" height="27" rx="13.5" style="--k:1"/>
          <rect class="burger__barre" x="1" y="0" width="330" height="27" rx="13.5" style="--k:2"/>
          <path class="burger__bas" d="M1,0 L331,0 C331,83 257,147 166,147 C75,147 1,83 1,0 Z"/>
        </g>
      </svg>
      <span class="burger__mot">menu</span>
    </button>
    <nav class="menu" id="menu" aria-label="Menu principal">
      <div class="menu__fond"></div>
      <a class="sticker" href="about.html" style="left:28%;top:36%;width:clamp(170px,22vw,300px);height:clamp(170px,22vw,300px);--r:-8deg;color:var(--bleu)">
        <span class="sticker__forme tremble" style="fill:var(--jaune)">${svgForme("bulle")}</span>
        <span class="sticker__texte">about<small>qui suis-je ?</small></span>
      </a>
      <a class="sticker" href="index.html#projets" style="left:62%;top:30%;width:clamp(200px,26vw,360px);height:clamp(200px,26vw,360px);--r:6deg;color:var(--bleu)">
        <span class="sticker__forme tremble" style="fill:var(--ciel)">${svgForme("fleur")}</span>
        <span class="sticker__texte">projets<small>mes travaux</small></span>
      </a>
      <a class="sticker" href="cv.html" style="left:40%;top:70%;width:clamp(180px,21vw,290px);height:clamp(115px,13.4vw,186px);--r:-4deg;color:var(--bleu)">
        <span class="sticker__forme tremble" style="fill:var(--peche)">${svgForme("etiquette")}</span>
        <span class="sticker__texte">CV<small>mon parcours</small></span>
      </a>
      <a class="sticker" href="404.html" style="left:75%;top:68%;width:clamp(150px,17vw,240px);height:clamp(145px,16.4vw,232px);--r:12deg;color:var(--bleu)">
        <span class="sticker__forme tremble" style="fill:var(--rose)">${svgForme("flecheD")}</span>
        <span class="sticker__texte" style="margin-right:22%">404<small>perdu·e ?</small></span>
      </a>
      <p class="menu__note">psst… les stickers se décollent, attrape-les !</p>
      <div class="menu__contact">
        <span class="etiquette">contact</span><br>
        <a href="mailto:${D.email}" class="roule">${D.email}</a>
      </div>
    </nav>
    <div class="curseur cache" aria-hidden="true">
      <div class="curseur__fleur">${svgForme("fleur")}</div>
      <div class="curseur__pastille"><span class="curseur__label"></span></div>
    </div>`
  );

  const boutonMenu = $(".bouton-menu");
  const basculerMenu = (ouvrir) => {
    const o = ouvrir ?? !document.body.classList.contains("menu-ouvert");
    document.body.classList.toggle("menu-ouvert", o);
    boutonMenu.setAttribute("aria-expanded", o);
    boutonMenu.setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu");
    boutonMenu.querySelector(".burger__mot").textContent = o ? "fermer" : "menu";
    burger(o ? 0 : 1);
  };
  boutonMenu.addEventListener("click", () => basculerMenu());

  /* ---------- Burger animé (à partir de tes icônes : 0, 1, 2 ou 3 barres) ----------
     Repos : 1 barre · survol : 3 barres · scroll rapide : 2-3 barres
     menu ouvert : 0 barre, les deux dômes se referment et pivotent */
  const HAUT = 147, GAP = 41, BARRE = 27, PAS = 68, VIDE = 44, BOITE = 541;
  const haut = $(".burger__haut"), bas = $(".burger__bas"), barres = $$(".burger__barre");
  let nBurger = -1;
  function burger(n) {
    if (n === nBurger) return;
    nBurger = n;
    const total = n === 0 ? HAUT * 2 + VIDE : HAUT * 2 + GAP * 2 + n * BARRE + (n - 1) * (PAS - BARRE);
    const y0 = (BOITE - total) / 2;
    haut.style.transform = `translateY(${y0}px)`;
    bas.style.transform = `translateY(${y0 + total - HAUT}px)`;
    barres.forEach((b, k) => {
      const visible = k < n;
      const y = visible ? y0 + HAUT + GAP + k * PAS : BOITE / 2 - BARRE / 2;
      b.style.transform = `translateY(${y}px) scaleX(${visible ? 1 : 0})`;
      b.style.opacity = visible ? 1 : 0;
    });
    boutonMenu.dataset.n = n;
  }
  burger(1);
  const ouvert = () => document.body.classList.contains("menu-ouvert");
  let survol = false, retour = 0;
  boutonMenu.addEventListener("pointerenter", () => { survol = true; if (!ouvert()) burger(3); });
  boutonMenu.addEventListener("pointerleave", () => { survol = false; if (!ouvert()) burger(1); });
  // plus on scrolle vite, plus le burger « s'empile »
  let dernierY = scrollY, dernierT = performance.now();
  addEventListener("scroll", () => {
    const t = performance.now(), v = Math.abs(scrollY - dernierY) / Math.max(1, t - dernierT);
    dernierY = scrollY; dernierT = t;
    if (ouvert() || survol) return;
    burger(v > 2.2 ? 3 : v > 0.9 ? 2 : nBurger);
    clearTimeout(retour);
    retour = setTimeout(() => !ouvert() && !survol && burger(1), 260);
  }, { passive: true });
  // petite respiration de temps en temps (1 → 2 → 1)
  setInterval(() => {
    if (ouvert() || survol || document.hidden || nBurger !== 1) return;
    burger(2);
    setTimeout(() => !ouvert() && !survol && burger(1), 420);
  }, 5200);
  addEventListener("keydown", (e) => e.key === "Escape" && basculerMenu(false));

  // Stickers déplaçables (un clic sans glisser = navigation)
  $$(".sticker").forEach((st) => {
    let x0, y0, l0, t0, bouge = false;
    st.addEventListener("pointerdown", (e) => {
      bouge = false;
      x0 = e.clientX; y0 = e.clientY;
      l0 = st.offsetLeft; t0 = st.offsetTop;
      st.setPointerCapture(e.pointerId);
      st.classList.add("attrape");
    });
    st.addEventListener("pointermove", (e) => {
      if (!st.classList.contains("attrape")) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      if (Math.hypot(dx, dy) > 6) bouge = true;
      if (bouge) { st.style.left = l0 + dx + "px"; st.style.top = t0 + dy + "px"; }
    });
    st.addEventListener("pointerup", () => st.classList.remove("attrape"));
    st.addEventListener("click", (e) => {
      if (bouge) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      basculerMenu(false);
    });
    st.dataset.curseur = "glisse ou clique";
  });

  /* ---------- Curseur personnalisé ---------- */
  const curseur = $(".curseur");
  const fin = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fin) {
    document.body.classList.add("has-cursor");
    const label = $(".curseur__label");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      curseur.classList.remove("cache");
      const cible = e.target.closest("[data-curseur], a, button");
      const txt = cible?.dataset.curseur;
      curseur.classList.toggle("survol", !!txt);
      curseur.classList.toggle("lien", !txt && !!cible);
      if (txt) label.textContent = txt;
    });
    document.addEventListener("pointerleave", () => curseur.classList.add("cache"));
    addEventListener("pointerdown", () => curseur.classList.add("appui"));
    addEventListener("pointerup", () => curseur.classList.remove("appui"));
    let vx = 0;
    (function boucle() {
      const ax = (mx - cx) * 0.22, ay = (my - cy) * 0.22;
      cx += ax; cy += ay;
      vx += (ax - vx) * 0.2;
      // la forme penche dans le sens du mouvement, comme un objet qu'on traîne
      curseur.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${Math.max(-25, Math.min(25, vx * 1.5))}deg)`;
      requestAnimationFrame(boucle);
    })();
  }

  /* ---------- Texte qui roule au survol ---------- */
  window.preparerRoule = (racine = document) =>
    $$(".roule", racine).forEach((el) => {
      if (el.dataset.ok) return;
      el.dataset.ok = 1;
      el.setAttribute("aria-label", el.textContent);
      el.innerHTML = [...el.textContent]
        .map((c, i) => `<span class="l" style="--i:${i}" data-l="${c}" aria-hidden="true">${c}</span>`)
        .join("");
    });
  preparerRoule();

  /* ---------- Révélations au scroll ---------- */
  const io = new IntersectionObserver(
    (ents) => ents.forEach((e) => e.isIntersecting && (e.target.classList.add("est-visible"), io.unobserve(e.target))),
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  window.observerRevelations = (racine = document) =>
    $$(".apparait, .ligne, [data-revele]", racine).forEach((el) => io.observe(el));

  /* ---------- Navigation latérale (titres sur les côtés) ---------- */
  window.construireNavCote = () => {
    const sections = $$("[data-section]");
    const nav = $(".bande__nav"), barre = $(".bande__barre i");
    nav.innerHTML = sections.map((s, i) => `<a href="#${s.id}"><span>0${i + 1}</span> ${s.dataset.section}</a>`).join("");
    const liens = $$("a", nav);
    let courant = -2;
    const maj = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      barre.style.transform = `scaleY(${h > 0 ? scrollY / h : 0})`;
      let idx = -1;
      sections.forEach((s, i) => s.getBoundingClientRect().top <= innerHeight * 0.5 && (idx = i));
      if (idx === courant) return;
      courant = idx;
      liens.forEach((l, i) => l.classList.toggle("actif", i === idx));
      document.body.classList.toggle("sur-fonce", !!sections[idx]?.hasAttribute("data-fonce"));
    };
    addEventListener("scroll", maj, { passive: true });
    addEventListener("resize", maj);
    maj();
  };

  /* ---------- Visuels riso générés (en attendant tes vrais visuels) ---------- */
  const alea = (graine) => () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
  window.visuel = (projet, variante = 0, legende = true) => {
    if (projet.cover && variante === 0) return `<img class="visuel" src="${projet.cover}" alt="${projet.titre}">`;
    const FONDS = ["bleu", "ciel", "peche", "jaune", "rose"];
    const fond = FONDS[(Math.max(0, FONDS.indexOf(projet.fond)) + variante) % FONDS.length];
    const clair = fond === "bleu"; // sur fond bleu, les formes passent en rose
    const coul = clair ? "var(--rose)" : "var(--bleu)";
    const r = alea([...projet.slug].reduce((a, c) => a + c.charCodeAt(0), 0) * 31 + variante * 977 + 1);
    const img = (src, style) =>
      `<img src="${A}${src.replace(".svg", clair && src !== "personnage.svg" ? "-blanc.svg" : "-riso.svg")}" alt="" decoding="async" style="position:absolute;${style}">`;
    let contenu = "";
    const m = projet.motif;
    if (m === "fleur") {
      contenu += img("fleur.svg", `width:${70 + r() * 25}%;left:${-10 + r() * 30}%;top:${10 + r() * 30}%;transform:rotate(${r() * 90}deg)`);
      for (let i = 0; i < 4; i++)
        contenu += img("fleur.svg", `width:${10 + r() * 12}%;left:${r() * 85}%;top:${r() * 85}%;transform:rotate(${r() * 90}deg)`);
    } else if (m === "etoiles") {
      contenu += img("etoiles.svg", `width:${62 + r() * 25}%;left:${5 + r() * 20}%;top:${12 + r() * 25}%;transform:rotate(${r() * 40 - 20}deg)`);
      contenu += img("fleche-gauche.svg", `width:20%;left:${r() * 20}%;bottom:8%`);
    } else if (m === "fleches") {
      for (let y = 0; y < 5; y++)
        for (let x = 0; x < 4; x++)
          contenu += img((x + y) % 2 ? "fleche-gauche.svg" : "fleche-droite.svg", `width:20%;left:${4 + x * 24}%;top:${4 + y * 19 + (x % 2) * 4}%`);
    } else if (m === "logo") {
      contenu += img("logo.svg", `width:${130 + r() * 40}%;left:${-35 - r() * 20}%;top:${25 + r() * 25}%;transform:rotate(${-90 + r() * 30}deg)`);
      contenu += img("fleur.svg", `width:18%;right:8%;top:8%`);
    } else {
      contenu += `<span style="position:absolute;width:78%;aspect-ratio:1;left:11%;top:16%;border-radius:50%;background:${clair ? "var(--jaune)" : "var(--bleu)"}"></span>`;
      contenu += img("personnage.svg", `width:46%;left:27%;top:14%;transform:rotate(${r() * 16 - 8}deg)`);
      contenu += img("etoiles.svg", `width:26%;right:6%;top:6%`);
    }
    return `<span class="visuel visuel--${fond} pinceau-ok" style="color:${coul}">${contenu}${
      legende ? `<span class="visuel__legende">visuel à venir</span>` : ""
    }</span>`;
  };

  /* ---------- Transition entre les pages ---------- */
  const rideau = $(".rideau");
  if (sessionStorage.getItem("rideau")) {
    sessionStorage.removeItem("rideau");
    rideau.classList.add("couvre");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      rideau.classList.remove("couvre");
      rideau.classList.add("part");
    }));
  }
  /* ---------- Navigation sans rechargement ----------
     Pour que la musique continue d'une page à l'autre, on ne recharge
     plus la page : on va chercher la page suivante, on remplace le
     contenu (<main>) et on relance son script. Le curseur, les bandes,
     le menu et le son restent en place. */
  const SOCLE = ["data.js", "logo.js", "son.js", "main.js"];
  const cle = (u) => {
    const url = new URL(u, location.href);
    return url.pathname.replace(/\.html$/, "").replace(/\/index$/, "/") + url.search;
  };
  let ecouteursPage = [], chargement = false;

  // pendant l'exécution du script d'une page, on note ses écouteurs globaux
  // pour pouvoir les retirer quand on quitte la page
  function enregistrerEcouteurs(actif) {
    [window, document].forEach((cible) => {
      if (actif) {
        cible.__ajout = cible.addEventListener;
        cible.addEventListener = function (type, fn, opts) {
          ecouteursPage.push([cible, type, fn, opts]);
          return cible.__ajout.call(cible, type, fn, opts);
        };
      } else if (cible.__ajout) {
        cible.addEventListener = cible.__ajout;
        delete cible.__ajout;
      }
    });
  }
  function lancerScript(src) {
    return new Promise((ok) => {
      const sc = document.createElement("script");
      sc.src = src;
      enregistrerEcouteurs(true);
      sc.onload = sc.onerror = () => { enregistrerEcouteurs(false); ok(); };
      document.body.append(sc);
    });
  }

  window.naviguer = async (href, { historique = true, avecRideau = true } = {}) => {
    if (chargement) return;
    chargement = true;
    const url = new URL(href, location.href);
    if (avecRideau) {
      window.SON?.whoosh();
      rideau.classList.remove("part", "couvre");
      rideau.classList.add("monte");
    }
    try {
      const [rep] = await Promise.all([fetch(url.href), new Promise((r) => setTimeout(r, avecRideau ? 650 : 0))]);
      if (!rep.ok) throw new Error(rep.status);
      const doc = new DOMParser().parseFromString(await rep.text(), "text/html");
      const nouveau = doc.querySelector("main");
      if (!nouveau) throw new Error("pas de main");
      // on quitte l'ancienne page
      ecouteursPage.forEach(([c, t, f, o]) => c.removeEventListener(t, f, o));
      ecouteursPage = [];
      basculerMenu(false);
      document.body.classList.remove("sur-fonce", "is-loading");
      $$("body > script").forEach((sc) => !SOCLE.some((n) => sc.src.endsWith("js/" + n)) && sc.remove());
      $$(".agrandi").forEach((el) => sessionStorage.getItem("agrandi") ? null : el.remove());
      $("main").replaceWith(document.importNode(nouveau, true));
      document.title = doc.title;
      document.body.dataset.page = doc.body.dataset.page || "";
      const finale = new URL(rep.url || url.href);
      finale.hash = url.hash;
      if (historique) history.pushState({}, "", finale.pathname + finale.search + finale.hash);
      scrollTo(0, 0);
      // on relance le script propre à la page
      const scripts = [...doc.querySelectorAll("body > script[src]")]
        .map((sc) => sc.getAttribute("src"))
        .filter((src) => !SOCLE.some((n) => src.endsWith(n)));
      for (const src of scripts) await lancerScript(src);
      $$(".agrandi").forEach((el, i, l) => i < l.length - 1 && el.remove());
      if (url.hash) requestAnimationFrame(() => $(url.hash)?.scrollIntoView());
      rideau.classList.remove("monte");
      rideau.classList.add("part");
    } catch (err) {
      location.href = url.href; // en cas de souci, navigation classique
    }
    chargement = false;
  };
  window.allerA = (href) => naviguer(href);

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || a.href.startsWith("mailto:")) return;
    e.preventDefault();
    if (cle(url.href) === cle(location.href) && url.hash) {
      basculerMenu(false);
      $(url.hash)?.scrollIntoView({ behavior: reduit ? "auto" : "smooth" });
      return;
    }
    naviguer(url.href);
  });
  // boutons précédent / suivant du navigateur
  history.replaceState({}, "", location.href);
  addEventListener("popstate", () => naviguer(location.href, { historique: false }));

  /* ---------- Preloader (accueil) ---------- */
  window.lancerPreloader = (fini) => {
    const forcer = location.search.includes("preloader");
    if (sessionStorage.getItem("vu") && !forcer) return fini();
    sessionStorage.setItem("vu", 1);
    document.body.classList.add("is-loading");
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div class="preloader" aria-hidden="true">
        <div class="preloader__monte"></div>
        <div class="preloader__centre">
          <img class="preloader__fleur" src="${A}fleur-riso.svg" alt="">
          <span class="preloader__nom">${D.nom}</span>
        </div>
        <span class="preloader__info preloader__info--g">chargement <b class="preloader__pct">0</b>%</span>
        <span class="preloader__mot">(ça arrive, promis…)</span>
        <span class="preloader__info preloader__info--d">© ${new Date().getFullYear()} — portfolio</span>
        <div class="preloader__entrer">
          <button class="preloader__avec" data-son="on">♪ entrer avec le son</button>
          <button class="preloader__sans" data-son="off">entrer sans le son</button>
        </div>
      </div>`
    );
    const pl = $(".preloader"), pct = $(".preloader__pct"), monte = $(".preloader__monte"), mot = $(".preloader__mot");
    const mots = ["(ça arrive, promis…)", "(j'encre les formes…)", "(je cale le bleu…)", "(presque !)"];
    const duree = 2200, t0 = performance.now();
    let pret = false;
    Promise.all([document.fonts.ready, new Promise((r) => (document.readyState === "complete" ? r() : addEventListener("load", r)))]).then(() => (pret = true));
    (function compter(t) {
      let p = Math.min(1, (t - t0) / duree);
      if (!pret) p = Math.min(p, 0.9);
      const v = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      pct.textContent = v;
      monte.style.transform = `scaleY(${v / 100})`;
      pl.classList.toggle("passe", v >= 50);
      mot.textContent = mots[Math.min(3, Math.floor(v / 26))];
      if (v < 100) return requestAnimationFrame(compter);
      // première visite : on propose d'entrer avec ou sans le son (comme Emotion)
      if (window.SON && !window.SON.decide()) {
        pl.classList.add("choix");
        $$(".preloader__entrer button", pl).forEach((b) =>
          b.addEventListener("click", () => {
            window.SON.choisir(b.dataset.son === "on");
            sortir();
          })
        );
      } else setTimeout(sortir, 200);
    })(t0);
    function sortir() {
      if (pl.classList.contains("sort")) return;
      pl.classList.add("sort");
      fini();
      setTimeout(() => {
        pl.hidden = true;
        document.body.classList.remove("is-loading");
      }, 1100);
    }
  };

  /* ---------- Survol « pinceau » sur les images (réf. 8) ----------
     Une copie floutée de l'image apparaît sous la souris en traînée,
     comme un coup de pinceau mouillé qui s'estompe. */
  window.activerPinceau = (racine = document) => {
    if (!fin || reduit) return;
    $$(".carte__visuel, .p-images .apparait, .p-mini__visuel, .p-couverture", racine).forEach((el) => {
      if (el.dataset.pinceau) return;
      el.dataset.pinceau = 1;
      el.classList.add("a-pinceau");
      let calque = null, trace = [], anim = 0;
      const dessiner = () => {
        const t = performance.now();
        trace = trace.filter((pt) => t - pt.t < 900);
        if (!trace.length) { anim = 0; calque.style.opacity = 0; return; }
        calque.style.opacity = 1;
        calque.style.webkitMaskImage = calque.style.maskImage = trace
          .map((pt) => {
            const age = (t - pt.t) / 900, r = (1 - age) * pt.r;
            return `radial-gradient(${(r * 1.25).toFixed(0)}px ${(r * 0.8).toFixed(0)}px at ${pt.x.toFixed(0)}px ${pt.y.toFixed(0)}px, #000 0, rgba(0,0,0,${(0.9 - age * 0.7).toFixed(2)}) 45%, transparent 100%)`;
          })
          .join(",");
        anim = requestAnimationFrame(dessiner);
      };
      el.addEventListener("pointerenter", () => {
        if (!calque) {
          calque = document.createElement("div");
          calque.className = "pinceau";
          calque.setAttribute("aria-hidden", "true");
          calque.innerHTML = el.querySelector(".visuel")?.outerHTML || el.innerHTML;
          el.append(calque);
        }
      });
      el.addEventListener("pointermove", (e) => {
        if (!calque) return;
        const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        const der = trace[trace.length - 1];
        // on ajoute des points intermédiaires pour une traînée continue
        const pas = der ? Math.max(1, Math.floor(Math.hypot(x - der.x, y - der.y) / 18)) : 1;
        for (let k = 1; k <= pas; k++) {
          const px = der ? der.x + ((x - der.x) * k) / pas : x, py = der ? der.y + ((y - der.y) * k) / pas : y;
          trace.push({ x: px, y: py, t: performance.now(), r: 55 + Math.random() * 30 });
        }
        if (trace.length > 26) trace = trace.slice(-26);
        if (!anim) anim = requestAnimationFrame(dessiner);
      });
    });
  };

  /* ---------- Grande ligne qui se dessine au scroll (réf. 10) ----------
     scene : conteneur ; options : décors à accrocher le long de la ligne */
  window.ligneScroll = (scene, { boucles = 7, decors = [] } = {}) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "ligne-scroll");
    svg.setAttribute("aria-hidden", "true");
    const chemin = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.append(chemin);
    scene.prepend(svg);
    const elts = decors.map((d) => {
      const img = document.createElement("img");
      img.src = A + d.src;
      img.alt = "";
      img.className = "ligne-deco";
      img.style.width = d.taille || "90px";
      scene.append(img);
      return { ...d, img };
    });
    let longueur = 1;
    const tracer = () => {
      const w = scene.offsetWidth, h = scene.offsetHeight;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const pas = h / boucles;
      let d = `M${w * 0.62},-40`;
      for (let k = 0; k < boucles; k++) {
        const y0 = k * pas, y1 = (k + 1) * pas, g = k % 2 === 0;
        d += ` C${g ? w * 1.05 : -w * 0.05},${y0 + pas * 0.25} ${g ? -w * 0.05 : w * 1.05},${y1 - pas * 0.35} ${g ? w * 0.28 : w * 0.7},${y1}`;
      }
      chemin.setAttribute("d", d);
      longueur = chemin.getTotalLength();
      chemin.style.strokeDasharray = longueur;
      elts.forEach((e) => {
        const pt = chemin.getPointAtLength(longueur * e.a);
        e.img.style.left = pt.x + "px";
        e.img.style.top = pt.y + "px";
      });
    };
    tracer();
    addEventListener("resize", tracer);
    addEventListener("load", tracer);
    document.fonts.ready.then(tracer);
    return (p) => {
      chemin.style.strokeDashoffset = longueur * (1 - Math.min(1, p));
      elts.forEach((e) => e.img.classList.toggle("visible", p >= e.a));
    };
  };

  /* ---------- Pied de page ---------- */
  window.piedDePage = () =>
    `<footer class="pied"><span>© ${new Date().getFullYear()} ${D.nom}</span><span class="main" style="font-size:20px">(fait main, avec beaucoup de bleu)</span><a href="mailto:${D.email}" class="roule">${D.email}</a></footer>`;
})();
