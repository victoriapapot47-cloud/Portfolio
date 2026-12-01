/* ==========================================================
   SON (réf. 7 : Emotion) — bruitages + musique d'ambiance
   Tout est synthétisé en direct avec la Web Audio API :
   aucun fichier audio à charger, rien de lourd.
   Le choix « avec / sans le son » est mémorisé.
   ========================================================== */
(() => {
  const CLE = "portfolio-son";
  let pref = null;
  try { pref = localStorage.getItem(CLE); } catch (e) {}

  let ctx = null, sortie, effets, musique, bus, enMarche = false, minuteur = null, prochain = 0, pas = 0;

  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    sortie = ctx.createGain();
    sortie.connect(ctx.destination);
    effets = ctx.createGain();
    effets.gain.value = 0.55;
    effets.connect(sortie);
    musique = ctx.createGain();
    musique.gain.value = 0;
    musique.connect(sortie);
    // petit écho doux pour la musique (boîte à musique dans une pièce)
    bus = ctx.createGain();
    const echo = ctx.createDelay(1.5), retour = ctx.createGain(), filtre = ctx.createBiquadFilter();
    echo.delayTime.value = 0.42;
    retour.gain.value = 0.38;
    filtre.type = "lowpass";
    filtre.frequency.value = 1600;
    bus.connect(musique);
    bus.connect(echo);
    echo.connect(filtre);
    filtre.connect(retour);
    retour.connect(echo);
    filtre.connect(musique);
    return ctx;
  }

  const actif = () => pref === "on";
  const pret = () => actif() && init() && ctx.state === "running";

  /* ---------- Bruitages ---------- */
  function enveloppe(g, t, a, v, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  let bruitBuffer = null;
  function bruit() {
    if (bruitBuffer) return bruitBuffer;
    bruitBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
    const d = bruitBuffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return bruitBuffer;
  }

  // « pop » rond et mat, comme un bouton en papier
  function pop(hauteur = 1) {
    if (!pret()) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(560 * hauteur, t);
    o.frequency.exponentialRampToValueAtTime(170 * hauteur, t + 0.11);
    enveloppe(g, t, 0.006, 0.5, 0.14);
    o.connect(g).connect(effets);
    o.start(t);
    o.stop(t + 0.2);
    const o2 = ctx.createOscillator(), g2 = ctx.createGain();
    o2.type = "triangle";
    o2.frequency.value = 1320 * hauteur;
    enveloppe(g2, t, 0.002, 0.08, 0.05);
    o2.connect(g2).connect(effets);
    o2.start(t);
    o2.stop(t + 0.08);
  }

  // petit « tic » au survol
  let dernierTic = 0;
  function tic() {
    if (!pret()) return;
    const t = ctx.currentTime;
    if (t - dernierTic < 0.07) return;
    dernierTic = t;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 1700 + Math.random() * 300;
    enveloppe(g, t, 0.002, 0.05, 0.035);
    o.connect(g).connect(effets);
    o.start(t);
    o.stop(t + 0.06);
  }

  // froissement de papier (stickers)
  function froissement() {
    if (!pret()) return;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = bruit();
    f.type = "bandpass";
    f.frequency.setValueAtTime(3200, t);
    f.frequency.exponentialRampToValueAtTime(1400, t + 0.25);
    f.Q.value = 0.8;
    enveloppe(g, t, 0.01, 0.35, 0.26);
    s.connect(f).connect(g).connect(effets);
    s.start(t);
    s.stop(t + 0.32);
  }

  // « whoosh » (menu, changement de page)
  function whoosh() {
    if (!pret()) return;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = bruit();
    f.type = "lowpass";
    f.frequency.setValueAtTime(250, t);
    f.frequency.exponentialRampToValueAtTime(3800, t + 0.32);
    enveloppe(g, t, 0.18, 0.4, 0.3);
    s.connect(f).connect(g).connect(effets);
    s.start(t);
    s.stop(t + 0.55);
  }

  /* ---------- Musique d'ambiance (berceuse générée) ---------- */
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Fmaj7 · Em7 · Dm9 · Cmaj7 (doux, un peu rêveur)
  const ACCORDS = [
    [53, 57, 60, 64],
    [52, 55, 59, 62],
    [50, 53, 57, 60, 64],
    [48, 52, 55, 59],
  ];
  const TEMPS = 60 / 70; // 70 bpm
  const CROCHE = TEMPS / 2;

  function nappe(notes, t, duree) {
    notes.forEach((m, k) => {
      [-4, 4].forEach((det) => {
        const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = "triangle";
        o.frequency.value = hz(m);
        o.detune.value = det;
        f.type = "lowpass";
        f.frequency.value = 900;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.018, t + 1.4);
        g.gain.setValueAtTime(0.018, t + duree - 0.4);
        g.gain.linearRampToValueAtTime(0.0001, t + duree + 1.2);
        o.connect(f).connect(g).connect(musique);
        o.start(t);
        o.stop(t + duree + 1.3);
      });
      if (k === 0) {
        const b = ctx.createOscillator(), gb = ctx.createGain();
        b.type = "sine";
        b.frequency.value = hz(m - 12);
        gb.gain.setValueAtTime(0.0001, t);
        gb.gain.linearRampToValueAtTime(0.06, t + 0.3);
        gb.gain.exponentialRampToValueAtTime(0.0001, t + duree);
        b.connect(gb).connect(musique);
        b.start(t);
        b.stop(t + duree + 0.1);
      }
    });
  }
  function boiteAMusique(m, t) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o2.type = "sine";
    o.frequency.value = hz(m);
    o2.frequency.value = hz(m) * 3.01;
    const g2 = ctx.createGain();
    g2.gain.value = 0.12;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    o.connect(g);
    o2.connect(g2).connect(g);
    g.connect(bus);
    o.start(t);
    o2.start(t);
    o.stop(t + 1.7);
    o2.stop(t + 1.7);
  }
  function planifier() {
    while (prochain < ctx.currentTime + 0.8) {
      const mesure = Math.floor(pas / 16), dansMesure = pas % 16;
      const accord = ACCORDS[Math.floor(mesure / 2) % ACCORDS.length];
      if (pas % 32 === 0) nappe(accord, prochain, TEMPS * 16);
      // mélodie aléatoire mais douce, dans les notes de l'accord (+ octave)
      const proba = dansMesure % 4 === 0 ? 0.55 : 0.18;
      if (Math.random() < proba) {
        const n = accord[Math.floor(Math.random() * accord.length)] + (Math.random() < 0.6 ? 24 : 12);
        boiteAMusique(n, prochain + (Math.random() - 0.5) * 0.02);
      }
      prochain += CROCHE;
      pas++;
    }
  }
  function demarrerMusique() {
    if (!pret() || enMarche) return;
    enMarche = true;
    prochain = ctx.currentTime + 0.1;
    pas = 0;
    musique.gain.cancelScheduledValues(ctx.currentTime);
    musique.gain.setValueAtTime(musique.gain.value, ctx.currentTime);
    musique.gain.linearRampToValueAtTime(0.75, ctx.currentTime + 3);
    planifier();
    minuteur = setInterval(planifier, 200);
  }
  function arreterMusique() {
    if (!ctx || !enMarche) return;
    enMarche = false;
    clearInterval(minuteur);
    musique.gain.cancelScheduledValues(ctx.currentTime);
    musique.gain.setValueAtTime(musique.gain.value, ctx.currentTime);
    musique.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
  }

  /* ---------- Choix, bouton on/off ---------- */
  function choisir(on) {
    pref = on ? "on" : "off";
    try { localStorage.setItem(CLE, pref); } catch (e) {}
    if (on) {
      init();
      ctx.resume().then(() => { demarrerMusique(); pop(); });
    } else arreterMusique();
    majBouton();
  }
  function majBouton() {
    const b = document.querySelector(".bouton-son");
    if (!b) return;
    b.classList.toggle("on", actif());
    b.setAttribute("aria-pressed", actif());
    b.querySelector(".bouton-son__txt").textContent = actif() ? "son on" : "son off";
  }

  // Les navigateurs exigent une action de l'utilisateur pour lancer le son :
  // si le son est « on », il démarre au premier clic / toucher / touche.
  const premiereAction = () => {
    if (!actif()) return;
    init();
    ctx.resume().then(demarrerMusique);
  };
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, premiereAction, { once: true, passive: true }));

  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (actif()) ctx.resume();
  });

  // Bruitages branchés sur toute l'interface
  document.addEventListener("click", (e) => {
    const c = e.target.closest("a, button, [data-curseur], .carte");
    if (!c) return;
    if (c.matches(".bouton-menu")) whoosh();
    else if (c.matches(".bouton-son")) return;
    else pop(c.matches(".sticker") ? 0.8 : 1 + (Math.random() - 0.5) * 0.12);
  }, true);
  document.addEventListener("pointerover", (e) => {
    const c = e.target.closest("a, button, .carte, .pinceau-ok");
    if (c && !c.contains(e.relatedTarget)) tic();
  });
  document.addEventListener("pointerdown", (e) => e.target.closest(".sticker") && froissement());

  window.SON = { choisir, actif, decide: () => pref !== null, pop, tic, froissement, whoosh, majBouton };

  // Bouton on/off (en bas, à côté de la bande gauche) — barres animées
  addEventListener("DOMContentLoaded", () => {
    document.body.insertAdjacentHTML(
      "beforeend",
      `<button class="bouton-son" aria-pressed="false" data-curseur="musique & bruitages">
        <span class="bouton-son__barres" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="bouton-son__txt">son off</span>
      </button>`
    );
    document.querySelector(".bouton-son").addEventListener("click", () => choisir(!actif()));
    majBouton();
  });
})();
