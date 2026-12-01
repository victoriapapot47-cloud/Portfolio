/* ==========================================================
   PAGE PROJET (réf. 4 : mise en page La Boîte à Slides /
   réf. 8 : annotations manuscrites / réf. 9 : avancement
   cliquable dans la bande de droite / réf. 12 : arrivée agrandie)
   ========================================================== */
(() => {
  const D = window.PORTFOLIO;
  const slug = new URLSearchParams(location.search).get("p");
  const i = Math.max(0, D.projets.findIndex((p) => p.slug === slug));
  const p = D.projets[i];
  const suivant = D.projets[(i + 1) % D.projets.length];
  const autres = D.projets.filter((x) => x !== p).slice(0, 2);
  const S = D.sectionsProjet;
  document.title = `${p.titre} — ${D.nom}`;

  const lorem =
    "Texte à venir : explique ici la demande, ta démarche, tes choix graphiques et ce que tu as appris. Deux ou trois phrases suffisent par étape, les images parlent pour toi.";
  const grilles = ["p-images--carte", "p-images--2", "p-images--1", "p-images--decale", "p-images--1"];
  const nbImages = [1, 2, 1, 3, 1];

  $("#contenu").innerHTML = `
    <header class="p-hero" id="haut" data-section="${p.titre}" data-fonce>
      <div class="p-hero__fond" aria-hidden="true">${visuel(p, 0, false)}</div>
      <div class="p-couverture">${visuel(p, 0)}</div>
      <div class="p-hero__texte">
        <nav class="p-fil" aria-label="Fil d'Ariane">
          <a href="index.html">accueil</a><span>›</span><a href="index.html#projets">projets</a><span>›</span><b>${p.titre}</b>
        </nav>
        <h1 class="p-hero__titre"><span class="ligne"><span>${p.titre}</span></span></h1>
        <span class="p-tag">${p.type} · ${p.annee}</span>
      </div>
      <span class="main p-hero__note">(scrolle pour les détails)</span>
    </header>

    <div class="p-parcours">
    <section class="p-intro" id="intro" data-section="En bref">
      <div class="p-intro__texte apparait">
        <span class="main note">(détails)</span>
        <h2 class="titre-l">${p.resume}</h2>
        <dl class="p-infos">
          <div><dt class="etiquette">Année</dt><dd>${p.annee}</dd></div>
          <div><dt class="etiquette">Contexte</dt><dd>${p.contexte}</dd></div>
          <div><dt class="etiquette">Outils</dt><dd>${p.outils}</dd></div>
          <div><dt class="etiquette">Discipline</dt><dd>${p.type}</dd></div>
        </dl>
      </div>
    </section>

    ${S.map(
      (s, k) => `
      <section class="p-bloc" id="${s.id}" data-section="${s.titre}">
        <div class="p-bloc__entete">
          <h2 class="titre-l"><span class="main num">(étape 0${k + 1})</span><span class="ligne"><span>${s.titre}</span></span></h2>
          <p class="texte apparait">${lorem}</p>
        </div>
        <div class="p-images ${grilles[k]}">
          ${Array.from({ length: nbImages[k] }, (_, j) => `<div class="apparait">${visuel(p, k + j + 1)}</div>`).join("")}
        </div>
      </section>
      ${k === 2 ? `<blockquote class="p-citation apparait">« Une phrase forte sur l'intention du projet. »<span class="main">(une note manuscrite pour l'humain derrière)</span></blockquote>` : ""}`
    ).join("")}

    </div>

    <section class="p-suite" id="autres" data-section="Découvrez aussi">
      <div class="p-suite__entete">
        <h2 class="titre-xl"><span class="ligne"><span>Découvrez <i>aussi</i></span></span></h2>
        <a class="pilule" href="index.html#projets">voir tous les projets <img src="assets/svg/fleche-droite.svg" alt=""></a>
      </div>
      <div class="p-suite__grille">
        ${autres
          .map(
            (a) => `
          <a class="p-mini apparait" href="projet.html?p=${a.slug}" data-curseur="${a.titre} — voir">
            <span class="p-mini__visuel">${visuel(a, 0, false)}</span>
            <span class="p-mini__legende"><b>${a.titre}</b><span>${a.type}</span></span>
          </a>`
          )
          .join("")}
      </div>
      <a class="p-suivant" href="projet.html?p=${suivant.slug}" data-curseur="${suivant.titre} — suivant">
        <span><span class="main">(projet suivant)</span><span class="titre-xl" style="display:block">${suivant.titre}</span></span>
        <img src="assets/svg/fleche-droite-riso.svg" alt="">
      </a>
    </section>

    <section class="p-appel" id="contact" data-section="Contact" data-fonce>
      <span class="main">(un projet en tête ?)</span>
      <h2 class="titre-xl"><span class="ligne"><span>Prête à créer</span></span><span class="ligne"><span><i>ensemble ?</i></span></span></h2>
      <a class="pilule pilule--blanche" href="mailto:${D.email}" data-curseur="écrire">contacte-moi <img src="assets/svg/fleche-droite.svg" alt=""></a>
    </section>
    ${piedDePage()}`;

  construireNavCote();
  preparerRoule();
  observerRevelations();
  activerPinceau();

  /* ---------- Effet de scroll façon Two26 (réf. 10) ----------
     une grande ligne bleue serpente derrière le projet et se dessine
     au fil du scroll ; des illustrations s'y accrochent au passage */
  const parcours = $(".p-parcours");
  const majLigne = ligneScroll(parcours, {
    boucles: 6,
    decors: [
      { src: "fleur-riso.svg", a: 0.1, taille: "clamp(60px, 7vw, 110px)" },
      { src: "etoiles-riso.svg", a: 0.27, taille: "clamp(70px, 8vw, 130px)" },
      { src: "fleche-droite-riso.svg", a: 0.45, taille: "clamp(50px, 5vw, 80px)" },
      { src: "personnage-riso.svg", a: 0.62, taille: "clamp(80px, 9vw, 140px)" },
      { src: "fleur-riso.svg", a: 0.8, taille: "clamp(50px, 5vw, 90px)" },
      { src: "etoiles-riso.svg", a: 0.95, taille: "clamp(60px, 7vw, 110px)" },
    ],
  });
  // les images glissent et se redressent en entrant (parallaxe douce)
  const images = $$(".p-images > div");
  let actif = false;
  const boucle = () => {
    const r = parcours.getBoundingClientRect();
    majLigne((innerHeight * 0.65 - r.top) / r.height);
    images.forEach((im, k) => {
      const b = im.getBoundingClientRect();
      const d = Math.max(-1, Math.min(1, (b.top + b.height / 2 - innerHeight / 2) / innerHeight));
      im.style.translate = `0 ${(d * 60).toFixed(1)}px`;
      im.style.rotate = `${(d * (k % 2 ? 3 : -3)).toFixed(2)}deg`;
    });
    actif = false;
  };
  const lancer = () => { if (!actif) { actif = true; requestAnimationFrame(boucle); } };
  addEventListener("scroll", lancer, { passive: true });
  addEventListener("resize", lancer);
  lancer();

  /* ---------- Arrivée depuis une carte agrandie (réf. 12) ---------- */
  if (sessionStorage.getItem("agrandi") === p.slug) {
    sessionStorage.removeItem("agrandi");
    const couv = $(".p-couverture");
    const clone = document.createElement("div");
    clone.className = "agrandi";
    clone.innerHTML = couv.innerHTML;
    Object.assign(clone.style, { left: 0, top: 0, width: "100vw", height: "100vh", borderRadius: 0, transition: "none" });
    document.body.append(clone);
    couv.style.visibility = "hidden";
    setTimeout(() => {
      const r = couv.getBoundingClientRect();
      clone.style.transition = "";
      Object.assign(clone.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: "18px" });
      setTimeout(() => {
        couv.style.visibility = "";
        clone.hidden = true;
      }, 950);
    }, 200);
  }
})();
