/* ==========================================================
   ACCUEIL : preloader → présentation → manifeste → projets
   ========================================================== */
(() => {
  const D = window.PORTFOLIO;
  const projets = D.projets;

  /* Sens de défilement des cartes : 1 = elles arrivent par la droite
     et filent vers la gauche ; -1 = elles se déroulent vers la droite */
  const SENS = 1;

  /* ---------- Cartes projets ---------- */
  const piste = $(".projets__piste");
  piste.innerHTML = projets
    .map(
      (p, i) => `
      <a class="carte" href="projet.html?p=${p.slug}" data-slug="${p.slug}" data-curseur="${p.titre} — voir"
         style="--r:${[-3, 2.5, -1.5, 3, -2.5, 1.5][i % 6]}deg">
        <span class="carte__num">0${i + 1}</span>
        <span class="carte__visuel">${visuel(p)}</span>
        <span class="carte__infos">
          <span class="carte__titre">${p.titre}</span>
          <span class="carte__type">${p.type}</span>
        </span>
      </a>`
    )
    .join("");
  activerPinceau(piste);
  $(".cpt-total").textContent = String(projets.length).padStart(2, "0");

  /* ---------- Agrandissement carte → page projet (réf. 12) ---------- */
  $$(".carte").forEach((c) =>
    c.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const v = $(".carte__visuel", c), r = v.getBoundingClientRect();
      const clone = document.createElement("div");
      clone.className = "agrandi";
      clone.innerHTML = v.innerHTML;
      Object.assign(clone.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
      document.body.append(clone);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => Object.assign(clone.style, { left: 0, top: 0, width: "100vw", height: "100vh", borderRadius: 0 }))
      );
      sessionStorage.setItem("agrandi", c.dataset.slug);
      setTimeout(() => naviguer(c.href, { avecRideau: false }), 950);
    })
  );

  /* ---------- Manifeste : découpe en mots ---------- */
  const m = $("[data-mots]");
  let manu = false;
  m.innerHTML = m.textContent
    .trim()
    .split(/\s+/)
    .map((w) => {
      let ouvre = w.startsWith("*"), ferme = w.endsWith("*");
      if (ouvre) manu = true;
      const html = `<span class="mot${manu ? " manu" : ""}">${w.replace(/\*/g, "")}</span>`;
      if (ferme) manu = false;
      return html;
    })
    .join(" ");
  const mots = $$(".mot", m);

  /* ---------- Boucle de scroll ---------- */
  const section = $(".projets"), roue = $(".projets__roue svg"), forme = $(".roue__forme"), vague = $(".projets__vague path"), cpt = $(".cpt-actuel"), fleur = $("[data-tourne]");
  const cartes = $$(".carte");
  let cible = 0, lisse = 0;

  // Mesures mises en cache (relues seulement au redimensionnement)
  let course = 0, centres = [], dernierCpt = -1, dernierN = -1, dernierCotes = 0, actif = false;
  const polygone = (n) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return `${i ? "L" : "M"}${(Math.cos(a) * 100).toFixed(2)},${(Math.sin(a) * 100).toFixed(2)}`;
    }).join("") + "Z";
  // ligne ondulée (dessinée une fois, puis translatée)
  vague.setAttribute("d", Array.from({ length: 34 }, (_, i) => `${i ? "" : "M0,10"}q20,${i % 2 ? 9 : -9} 40,0`).join(""));
  function mesurerLayout() {
    course = piste.scrollWidth - innerWidth;
    centres = cartes.map((c) => c.offsetLeft + c.offsetWidth / 2);
  }
  function mesurer() {
    const r = section.getBoundingClientRect();
    cible = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    lancer();
  }
  function lancer() {
    if (!actif) { actif = true; requestAnimationFrame(boucle); }
  }
  addEventListener("scroll", mesurer, { passive: true });
  addEventListener("resize", () => { mesurerLayout(); mesurer(); });
  addEventListener("load", () => { mesurerLayout(); mesurer(); });
  document.fonts.ready.then(() => { mesurerLayout(); mesurer(); });

  function boucle() {
    lisse += (cible - lisse) * 0.09;
    if (Math.abs(cible - lisse) < 0.0002) lisse = cible;
    const x = SENS === 1 ? -lisse * course : -(1 - lisse) * course;
    piste.style.transform = `translate3d(${x}px, -46%, 0)`;
    // Le rond roule sur la ligne (réf. 1) : rotation = distance parcourue / rayon,
    // et il passe d'un octogone à un cercle au fil de la sélection
    const rayon = roue.getBoundingClientRect().width / 2 || 80;
    roue.style.transform = `rotate(${((-x / rayon) * 180) / Math.PI}deg)`;
    const cotes = Math.round(8 + lisse * lisse * 56);
    if (cotes !== dernierCotes) {
      dernierCotes = cotes;
      forme.setAttribute("d", polygone(cotes));
    }
    vague.parentNode.style.transform = `translateX(${(x % 80) - 80}px)`;

    // ondulation légère des cartes autour du centre + carte active
    let meilleur = 0, dist = Infinity;
    centres.forEach((cx, i) => {
      const d = (cx + x - innerWidth / 2) / innerWidth;
      cartes[i].style.setProperty("--y", `${(Math.abs(d) * 60).toFixed(1)}px`);
      if (Math.abs(d) < dist) (dist = Math.abs(d)), (meilleur = i);
    });
    if (meilleur !== dernierCpt) cpt.textContent = String((dernierCpt = meilleur) + 1).padStart(2, "0");

    // mots qui s'allument
    const rm = m.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - rm.top) / (rm.height + innerHeight * 0.3)));
    const n = Math.floor(p * mots.length);
    if (n !== dernierN) { dernierN = n; mots.forEach((w, i) => w.classList.toggle("allume", i < n)); }
    fleur.style.transform = `rotate(${scrollY * 0.15}deg)`;

    if (lisse !== cible) requestAnimationFrame(boucle);
    else actif = false;
  }
  mesurerLayout();
  mesurer();

  /* ---------- Démarrage ---------- */
  construireNavCote();
  lancerPreloader(() => {
    observerRevelations();
    mesurer();
  });
})();
