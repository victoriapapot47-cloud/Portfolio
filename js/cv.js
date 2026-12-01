/* ==========================================================
   CV (réf. 9 : fenêtres rétro, pastilles, chiffres clés)
   Remplace les lignes par ton vrai parcours.
   Dépose ton PDF dans assets/cv.pdf pour activer le bouton.
   ========================================================== */
(() => {
  const D = window.PORTFOLIO;
  const fenetre = (fichier, contenu, cls = "") => `
    <div class="fenetre apparait ${cls}">
      <div class="fenetre__barre"><span>${fichier}</span><i></i><i></i><i></i></div>
      <div class="fenetre__corps">${contenu}</div>
    </div>`;
  const tags = (l) => `<ul class="tags">${l.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  const poste = (titre, lieu, date, type, puces) => `
    <article class="poste">
      <header><h3>${titre}</h3><span class="tag-date">${date}</span>${type ? `<span class="tag-type">${type}</span>` : ""}</header>
      <p class="poste__lieu">${lieu}</p>
      ${puces ? `<ul class="puces">${puces.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
    </article>`;

  $("#contenu").innerHTML = `
    <section class="cv" id="cv" data-section="CV">
      <div class="cv__barre">
        <a class="pastille" href="index.html">← accueil</a>
        <span class="pastille pastille--active">CV</span>
        <span class="cv__papier main">(version papier ? par ici →)</span>
        <a class="cv__telecharger" href="assets/cv.pdf" download data-curseur="télécharger">↓ télécharger le CV</a>
      </div>

      ${fenetre(
        "cv.txt",
        `<h1 class="cv__nom">${D.nom}</h1>
         <span class="tag-role">Designer graphique — alternance</span>
         <p class="texte">Designer graphique en 3e année de bachelor, en alternance graphiste au ministère des armées. J'aime les identités vivantes, l'édition et l'illustration vectorielle au grain riso.</p>
         ${tags(["France", "Alternance en cours", "Ouverte aux opportunités"])}
         <div class="cv__actions"><a class="cv__telecharger" href="assets/cv.pdf" download>↓ télécharger le CV</a><a class="pastille" href="mailto:${D.email}">écris-moi</a></div>`,
        "fenetre--grande"
      )}

      <div class="cv__chiffres">
        ${[
          ["3e", "année de bachelor design graphique"],
          ["2", "ans d'alternance (à ajuster)"],
          ["6", "projets à découvrir"],
          ["∞", "formes bleues dessinées"],
        ]
          .map(([n, t]) => `<div class="chiffre apparait"><b>${n}</b><span>${t}</span></div>`)
          .join("")}
      </div>

      <div class="cv__grille">
        <div class="cv__colonne">
          ${fenetre("competences.cfg", `<h2>Compétences</h2>
            <h4>création</h4>${tags(["identité visuelle", "édition", "illustration", "typographie", "packaging", "risographie", "motion"])}
            <h4>logiciels</h4>${tags(["Illustrator", "InDesign", "Photoshop", "After Effects", "Figma", "Procreate"])}
            <h4>à la main</h4>${tags(["croquis", "carnets", "sérigraphie", "riso"])}`)}
          ${fenetre("langues.txt", `<h2>Langues</h2>
            <div class="ligne-tag"><span>Français</span><b>langue maternelle</b></div>
            <div class="ligne-tag"><span>Anglais</span><b>à compléter</b></div>`)}
          ${fenetre("formation.doc", `<h2>Formation</h2>
            ${poste("Bachelor design graphique", "École — ville", "2023 — 2026", "3e année")}
            ${poste("Baccalauréat — à compléter", "Lycée — ville", "2023", "")}`)}
        </div>
        <div class="cv__colonne">
          <span class="cv__rubrique">Expérience</span>
          ${fenetre("experience.exe", `
            ${poste("Graphiste en alternance", "Ministère des armées", "2024 — auj.", "alternance", ["Communication interne : affiches, supports imprimés", "Déclinaisons numériques et réseaux internes", "Respect d'une charte graphique institutionnelle"])}
            ${poste("Stage — à compléter", "Studio / agence — ville", "été 2024", "stage", ["Mission principale", "Deuxième mission"])}`)}
          ${fenetre("suite.exe", `<h2>Et maintenant ?</h2>
            <p class="texte">Retrouve mes projets en détail ou télécharge la version PDF de ce CV.</p>
            <div class="cv__actions"><a class="cv__telecharger" href="assets/cv.pdf" download>↓ télécharger le CV</a><a class="pastille" href="index.html#projets">voir les projets →</a></div>`)}
        </div>
      </div>
    </section>
    ${piedDePage()}`;
  construireNavCote();
  preparerRoule();
  observerRevelations();
})();
