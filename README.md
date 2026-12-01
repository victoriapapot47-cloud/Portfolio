# Portfolio — Victoria Papot

Site statique (HTML / CSS / JS sans dépendance). Ouvrir avec un petit serveur local :

```bash
cd portfolio && python3 -m http.server 8000
```

puis http://localhost:8000 (ajouter `?preloader` à l'URL pour revoir le chargement).

## Palette
`#FFE8F0` rose (fond général) · `#1500FE` bleu (texte, formes, sections foncées) · `#D6EBFB` bleu clair (sections) ·
`#FFC7B0` pêche · `#EBD62A` jaune (accents). Texture papier Canson sur tous les fonds (`assets/textures/canson.svg`).

## Son (réf. 7)
`js/son.js` : bruitages (clic, survol, sticker, menu, changement de page) et musique d'ambiance générés en direct
(Web Audio API, aucun fichier). À la première visite, le preloader propose « entrer avec / sans le son » ;
le choix est mémorisé et modifiable avec le bouton « son » en bas à gauche.

## Typos (à changer dans `css/style.css` → `:root`)
- **Newsreader** (titres, Google Fonts) — alternative libre la plus proche de TRJN DaVinci (réf. 3)
- **Apfel Grotezk** (texte, Collletttivo, licence OFL — fichiers dans `assets/fonts/`) — la typo de texte de la réf. 3
- **Caveat** (annotations manuscrites entre parenthèses, réf. 8)

## Fichiers
| Fichier | Rôle |
| --- | --- |
| `js/data.js` | **Contenu à éditer** : nom, email, projets (titre, type, année, outils…) |
| `js/main.js` | Commun : textures, curseur, logo animé, bandes latérales, menu stickers, transitions, preloader |
| `js/logo.js` | Logo découpé en pétales (pour l'animation) |
| `js/accueil.js` | Accueil : manifeste animé, rond qui tourne + cartes projets, agrandissement vers la page projet |
| `js/projet.js` | Page projet (`projet.html?p=slug`) : étapes, progression cliquable, autres projets, projet suivant |
| `js/about.js`, `js/cv.js`, `js/404.js` | Pages About, CV, 404 |
| `assets/svg/` | Identité : logo, fleur, flèches, étoiles, personnage (vectorisés) |
| `assets/textures/` | Grain riso + fibres de papier |

## Références → éléments
1 rond qui roule et passe d'octogone à cercle (Neutomni) · 2 curseur plein + pastille au nom du projet (Laref) ·
3 typo Newsreader / Apfel Grotezk + paragraphe en retrait (Ethel Coppieters) · 4 page projet : couverture floutée, fil d'Ariane,
« Découvrez aussi », appel à contact (La Boîte à Slides) · 5 preloader à bande bleue qui monte + pourcentage (Vana) ·
6/13 grain + poussière d'étoiles (Carter Ogunsola, Nesil Noble) · 7 mots révélés au scroll + survols (Emotion) ·
8 bandes latérales verticales + notes manuscrites entre parenthèses (Maria Vasilyeva) · 9 avancement cliquable dans la bande
de droite + CV en fenêtres rétro (uimaven) · 10 grande ligne qui se dessine au scroll (Two26) · 11 présentation (site
inaccessible) · 12 logo animé en pétales + carte qui s'agrandit + grand nom en pied de page (Effepinna)

## Remplacer les visuels
Ajouter `cover: "assets/img/mon-projet.jpg"` à un projet dans `data.js` ; les autres visuels générés
(« visuel à venir ») se remplacent dans `js/projet.js`. Déposer le CV dans `assets/cv.pdf`.
