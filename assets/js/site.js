/* Laura Vitrac · effets propres au projet. Le socle gère ouverture, voile, en-tête, menu, boucles, mesures et la
   bibliothèque d'effets posée par attributs dans les pages. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, etat, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const retour = () => etat.arrivee === 'retour';

/* ---------- Le moment : L'envers des tirages ---------- */
const moment = { placer: null };
function momentTirages() {
  const sec = $('[data-moment]');
  if (!sec || !gsap) return;
  const pile = $('[data-pile]', sec);
  const cartes = $$('.carte-tirage', sec), n = cartes.length;
  const index = $$('[data-aller]', sec);
  const compte = $('[data-compte]', sec), voir = $('[data-voir]', sec);
  const liens = $$('a', $('[data-liens]', sec).content);
  const POS = [{ x: 0, y: 0, r: -2, s: 1 }, { x: 6, y: -3, r: 5, s: 0.97 }, { x: -6, y: 1.5, r: -6, s: 0.94 }, { x: 3, y: -1, r: 3, s: 0.91 }];
  let courant = 0, occupe = false, demo = null, eveille = false;

  function placer(anime) {
    cartes.forEach((el, k) => {
      const d = (k - courant + n) % n, p = POS[Math.min(d, 3)];
      const props = { xPercent: p.x, yPercent: p.y, rotation: p.r, scale: p.s, autoAlpha: d > 3 ? 0 : 1, zIndex: 10 - d };
      if (anime) gsap.to(el, { ...props, duration: 0.7, ease: 'power3.out', overwrite: 'auto' }); else gsap.set(el, props);
      const b = $('.carte-tirage-bouton', el);
      b.tabIndex = d === 0 ? 0 : -1;
      el.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
    index.forEach((b, i) => (i === courant ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    compte.textContent = String(courant + 1);
    const l = liens[courant];
    voir.href = l.getAttribute('href');
    voir.dataset.libelle = l.dataset.libelle;
    voir.textContent = l.dataset.libelle === 'À propos' ? 'Découvrir le projet' : 'Voir la réalisation';
  }
  moment.placer = placer;

  function retourner(el, valeur) {
    const r = valeur ?? !el.classList.contains('retourne');
    el.classList.toggle('retourne', r);
    $('.carte-tirage-bouton', el).setAttribute('aria-pressed', String(r));
  }
  function arreterDemo() {
    if (eveille) return;
    eveille = true;
    sec.classList.add('eveille');
    if (demo) { demo.kill(); demo = null; gsap.to(cartes[courant], { ...{ xPercent: 0, yPercent: 0, rotation: -2 }, duration: 0.3 }); }
  }
  function aller(cible, sens = 1) {
    cible = (cible + n) % n;
    if (occupe || cible === courant) return;
    occupe = true;
    const haut = cartes[courant];
    if (sens < 0) gsap.set(cartes[cible], { xPercent: 115, yPercent: -6, rotation: 14, autoAlpha: 1, zIndex: 11 });
    gsap.to(haut, {
      xPercent: sens > 0 ? -118 : -10, yPercent: sens > 0 ? -6 : 4, rotation: sens > 0 ? -16 : -8, autoAlpha: sens > 0 ? 0 : 1,
      duration: sens > 0 ? 0.42 : 0.2, ease: 'power2.in',
      onComplete: () => {
        retourner(haut, false);
        courant = cible;
        placer(true);
        gsap.delayedCall(0.5, () => { occupe = false; });
      },
    });
  }

  /* Gestes : toucher ou cliquer retourne ; glisser change de tirage ; flèches du clavier. */
  let x0 = null, dx = 0, glisse = false, ignorerClic = false;
  pile.addEventListener('pointerdown', (e) => { arreterDemo(); if (occupe) return; x0 = e.clientX; dx = 0; glisse = false; });
  pile.addEventListener('pointermove', (e) => {
    if (x0 === null || occupe) return;
    dx = e.clientX - x0;
    if (!glisse && Math.abs(dx) > 12) glisse = true;
    if (glisse) gsap.set(cartes[courant], { x: dx, rotation: -2 + dx / 40 });
  });
  const fin = () => {
    if (x0 === null) return;
    x0 = null;
    if (!glisse) return;
    ignorerClic = true;
    setTimeout(() => { ignorerClic = false; }, 60);
    gsap.to(cartes[courant], { x: 0, duration: 0.3 });
    if (dx < -60) aller(courant + 1, 1); else if (dx > 60) aller(courant - 1, -1); else gsap.to(cartes[courant], { rotation: -2, duration: 0.3 });
  };
  pile.addEventListener('pointerup', fin);
  pile.addEventListener('pointercancel', fin);
  pile.addEventListener('pointerleave', fin);
  cartes.forEach((el) => $('.carte-tirage-bouton', el).addEventListener('click', () => {
    arreterDemo();
    if (ignorerClic || occupe) return;
    retourner(el);
  }));
  $('[data-suivant]', sec).addEventListener('click', () => { arreterDemo(); aller(courant + 1, 1); });
  $('[data-precedent]', sec).addEventListener('click', () => { arreterDemo(); aller(courant - 1, -1); });
  index.forEach((b, i) => b.addEventListener('click', () => { arreterDemo(); aller(i, i > courant ? 1 : -1); }));
  sec.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { arreterDemo(); aller(courant + 1, 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { arreterDemo(); aller(courant - 1, -1); e.preventDefault(); }
  });

  placer(false);

  /* Invitation : tant que personne n'a touché, le tirage du dessus se soulève et montre un coin de son dos.
     Elle ne joue qu'à l'écran et s'arrête définitivement au premier geste. */
  if (!retour()) {
    demo = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true, delay: 0.6 })
      .to(cartes[0], { yPercent: -5, xPercent: -2, rotation: -6, duration: 0.55, ease: 'power2.out' })
      .to($('.carte-tirage-int', cartes[0]), { rotationY: 28, duration: 0.55, ease: 'power2.inOut' }, 0.1)
      .to($('.carte-tirage-int', cartes[0]), { rotationY: 0, duration: 0.55, ease: 'power2.inOut' }, 0.95)
      .to(cartes[0], { yPercent: 0, xPercent: 0, rotation: -2, duration: 0.6, ease: 'power2.inOut' }, 1);
    const io = new IntersectionObserver(([e]) => { if (!demo) return; e.isIntersecting ? demo.play() : demo.pause(); }, { threshold: 0.35 });
    io.observe(sec);
    const kill = demo.kill.bind(demo);
    demo.kill = () => { io.disconnect(); kill(); gsap.set($('.carte-tirage-int', cartes[0]), { clearProps: 'transform' }); };
  }
}

/* ---------- Les Aurores Nocturnes, tapées à la machine ---------- */
function machine() {
  const el = $('[data-machine]');
  if (!el || retour()) return;
  const texte = el.textContent;
  el.textContent = '';
  const cars = [...texte].map((ch) => { const s = document.createElement('span'); s.className = 'car'; s.textContent = ch; el.append(s); return s; });
  const curseur = document.createElement('span'); curseur.className = 'curseur-machine'; el.append(curseur);
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    let i = 0;
    const pas = () => { if (i < cars.length) { cars[i++].classList.add('tape'); setTimeout(pas, cars[i - 1].textContent === ',' ? 220 : 34); } };
    pas();
  }, { threshold: 0.6 });
  io.observe(el);
  moment.machine = () => cars.forEach((c) => c.classList.add('tape'));
}

/* ---------- Petites animations au défilement ---------- */
function auDefilement() {
  const ST = window.ScrollTrigger;
  if (!ST || retour()) return;
  /* Quatre métiers : les tirages sont distribués sur la table. */
  const metiers = $$('.metiers-liste .metier-t');
  if (metiers.length) {
    gsap.set(metiers, { y: 90, rotation: (i) => (i % 2 ? 14 : -14), autoAlpha: 0 });
    ST.create({ trigger: '.metiers-liste', start: 'top 82%', once: true,
      onEnter: () => gsap.to(metiers, { y: 0, rotation: 0, autoAlpha: 1, duration: 0.9, ease: 'back.out(1.3)', stagger: 0.12 }) });
  }
  /* Appel final : la lueur rouge monte avec le défilement. */
  if ($('.appel-lueur')) {
    gsap.fromTo('.appel-lueur', { yPercent: -10 }, { yPercent: -48, ease: 'none', scrollTrigger: { trigger: '.appel', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  /* Tirages d'ouverture des pages intérieures : posés sur la table à l'arrivée (voir arrivee). */
}

function finalMetiers() {
  gsap && gsap.set('.metiers-liste .metier-t', { clearProps: 'transform,opacity,visibility' });
}


/* ---------- Pages intérieures ---------- */
function realisations() {
  const fiches = $$('[data-fiches] [data-type]');
  const boutons = $$('[data-filtre]');
  if (boutons.length) {
    const appliquer = (f, maj = true) => {
      boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
      fiches.forEach((el) => {
        const voir = f === 'tout' || el.dataset.type === f;
        el.classList.toggle('est-cachee', !voir);
        if (voir && gsap && !retour()) gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.45, clearProps: 'opacity' });
      });
      if (maj) {
        const u = new URL(location.href);
        if (f === 'tout') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', f);
        history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      }
      window.ScrollTrigger?.refresh();
    };
    boutons.forEach((b) => b.addEventListener('click', () => {
      appliquer(b.dataset.filtre);
      const liste = $('#liste');
      if (liste && liste.getBoundingClientRect().top < 0) liste.scrollIntoView({ block: 'start' });
    }));
    const depart = new URL(location.href).searchParams.get('filtre');
    if (depart && boutons.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);
  }

  /* Visionneuse des planches : chaque vignette a son lien (#planche-…), qui l'ouvre directement. */
  const v = $('[data-visionneuse]');
  const vignettes = $$('[data-planche]');
  if (v && vignettes.length) {
    const leg = $('[data-visionneuse-legende]', v);
    const img = document.createElement('img'); img.alt = ''; img.decoding = 'async';
    let posee = false;
    let i = 0, ouvreur = null;
    const source = (el) => { const s = $('img', el); const set = (s.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')[0]).filter(Boolean); return set[set.length - 1] || s.src; };
    const montrer = (k) => {
      i = (k + vignettes.length) % vignettes.length;
      const el = vignettes[i];
      if (!posee) { $('.visionneuse-cadre', v).prepend(img); posee = true; }
      img.src = source(el); img.alt = el.dataset.alt || ''; leg.textContent = el.dataset.alt || '';
      history.replaceState(history.state, '', '#' + el.id);
    };
    const ouvrir = (k, el) => {
      ouvreur = el || document.activeElement;
      v.hidden = false; document.documentElement.classList.add('defilement-bloque');
      montrer(k);
      $('[data-visionneuse-fermer]', v).focus();
    };
    const fermer = () => {
      v.hidden = true; document.documentElement.classList.remove('defilement-bloque');
      history.replaceState(history.state, '', location.pathname + location.search);
      ouvreur?.focus?.({ preventScroll: true });
    };
    vignettes.forEach((el, k) => el.addEventListener('click', (e) => { e.preventDefault(); ouvrir(k, el); }));
    $('[data-visionneuse-fermer]', v).addEventListener('click', fermer);
    $('[data-visionneuse-prec]', v).addEventListener('click', () => montrer(i - 1));
    $('[data-visionneuse-suiv]', v).addEventListener('click', () => montrer(i + 1));
    v.addEventListener('click', (e) => { if (e.target === v) fermer(); });
    v.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') fermer();
      if (e.key === 'ArrowRight') montrer(i + 1);
      if (e.key === 'ArrowLeft') montrer(i - 1);
      if (e.key === 'Tab') {
        const f = $$('button', v), premier = f[0], dernier = f[f.length - 1];
        if (e.shiftKey && document.activeElement === premier) { dernier.focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === dernier) { premier.focus(); e.preventDefault(); }
      }
    });
    let x0 = null;
    v.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    v.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) montrer(i + (dx < 0 ? 1 : -1)); });
    const h = location.hash.slice(1);
    const k = vignettes.findIndex((el) => el.id === h);
    if (k >= 0) setTimeout(() => ouvrir(k, vignettes[k]), 400);
  }

  const ST = window.ScrollTrigger;
  if (!ST || !gsap || retour()) return;
  /* La rangée de tirages glisse avec le défilement. */
  const piste = $('.bande-piste');
  if (piste) gsap.to(piste, { x: () => -Math.max(0, piste.scrollWidth - innerWidth) * 0.6, ease: 'none', scrollTrigger: { trigger: '.ouv-real', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  /* Les planches de chaque fiche s'ouvrent en éventail. */
  $$('.planches').forEach((ul) => {
    const lis = $$('li', ul);
    gsap.set(lis, { x: (k) => -k * 60, rotation: (k) => (k % 2 ? 6 : -6), autoAlpha: 0 });
    ST.create({ trigger: ul, start: 'top 88%', once: true, onEnter: () => gsap.to(lis, { x: 0, rotation: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out', stagger: 0.07 }) });
  });
}

function enseignement() {
  const g = $('.amphi-places');
  if (!g) return;
  if (retour()) { g.classList.add('allume'); return; }
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { g.classList.add('allume'); io.disconnect(); } }, { threshold: 0.4 });
  io.observe(g);
}

function aPropos() {
  const ST = window.ScrollTrigger;
  if (!ST || !gsap || retour()) return;
  const ligne = $('.frise-ligne');
  if (ligne) {
    const vertical = true;
    gsap.fromTo(ligne, vertical ? { scaleY: 0 } : { scaleX: 0 }, { ...(vertical ? { scaleY: 1 } : { scaleX: 1 }), ease: 'none', scrollTrigger: { trigger: '.frise', start: 'top 80%', end: 'bottom 55%', scrub: true } });
    const etapes = $$('.frise-etape');
    gsap.set(etapes, { autoAlpha: 0, y: 14 });
    ST.batch(etapes, { start: 'top 88%', once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 }) });
  }
  $$('.aurores-ap-t').forEach((t, k) => gsap.fromTo(t, { y: [60, -30, 30][k] || 0 }, { y: [-40, 40, -20][k] || 0, ease: 'none', scrollTrigger: { trigger: '.aurores-ap', start: 'top bottom', end: 'bottom top', scrub: true } }));
}

function contact() {
  const trait = $('.villes-trace');
  if (!trait || !gsap) return;
  if (retour()) return;
  gsap.set(trait, { strokeDasharray: 1, strokeDashoffset: 1 });
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { gsap.to(trait, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }); io.disconnect(); } }, { threshold: 0.5 });
  io.observe(trait.closest('svg'));
}

function finalPages() {
  if (!gsap) return;
  gsap.set('.frise-etape, .aurores-ap-t, .planches li, .bande-piste, .frise-ligne', { clearProps: 'transform,opacity,visibility' });
  $('.amphi-places')?.classList.add('allume');
  const t = $('.villes-trace'); if (t) gsap.set(t, { strokeDashoffset: 0 });
}


/* ---------- v2 : petites interactions ---------- */
/* Ouverture de l'accueil : les tirages suivent un peu la souris (souris seulement), puis se reposent. */
function tirageSouris() {
  const table = $('.ouv-table');
  if (!table || !gsap || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const t = $$('.ouv-t', table);
  const prof = [14, 22, 9];
  const qx = t.map((el) => gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3.out' }));
  const qy = t.map((el) => gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3.out' }));
  const ouv = table.closest('section');
  ouv.addEventListener('pointermove', (e) => {
    if (!document.documentElement.classList.contains('intro-finie') && etat.arrivee === 'intro') return;
    const r = ouv.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    t.forEach((el, i) => { qx[i](dx * prof[i]); qy[i](dy * prof[i]); });
  });
  ouv.addEventListener('pointerleave', () => t.forEach((el, i) => { qx[i](0); qy[i](0); }));
}

/* Réalisations : l'index mène à une fiche, même filtrée. */
function indexReal() {
  $$('[data-index-real] a').forEach((a) => a.addEventListener('click', () => {
    const cible = document.getElementById(a.getAttribute('href').slice(1));
    if (cible && cible.classList.contains('est-cachee')) $('[data-filtre="tout"]')?.click();
  }, true));
}

/* Enseignement : les marques tombent sur la table, une à une. */
function marques() {
  const ul = $('.marques');
  const ST = window.ScrollTrigger;
  if (!ul || !gsap || !ST || retour()) return;
  const lis = $$('li', ul);
  gsap.set(lis, { y: -46, rotation: (i) => (i % 2 ? 10 : -12), autoAlpha: 0 });
  ST.create({ trigger: ul, start: 'top 88%', once: true, onEnter: () => gsap.to(lis, { y: 0, rotation: 0, autoAlpha: 1, duration: 0.7, ease: 'bounce.out', stagger: 0.09 }) });
}

/* ---------- Démarrage ---------- */
demarrer({
  preparer() {
    momentTirages();
    machine();
    auDefilement();
    realisations();
    enseignement();
    aPropos();
    contact();
    tirageSouris();
    indexReal();
    marques();
    if (window.siteProjet?.preparer) window.siteProjet.preparer();
  },
  /* Intro (moins de 3 s) : chambre noire, la lueur rouge s'allume, le nom apparaît puis glisse jusqu'au tirage
     d'ouverture ([data-iris-centre]) et le panneau s'ouvre en cercle sur lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to('.ouverture-lueur', { opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.15)
      .fromTo('.ouverture-nom', { opacity: 0, letterSpacing: '.8em' }, { opacity: 1, letterSpacing: '.42em', duration: 0.75 }, 0.3)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 }, 0.65)
      .to('.ouverture-ligne', { opacity: 0, duration: 0.25 }, 1.15);
    versObjet(tl, { a: 1.0 });
    ouverturePage(tl, 1.5);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-ligne, .ouv-texte > *, .ouv-t--1, .ouv-t--2, [data-pose], .carte-lettre', { clearProps: 'transform,opacity,visibility' });
    finalMetiers();
    finalPages();
    if (moment.placer) moment.placer(false);
    if (moment.machine) moment.machine();
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    ouverturePage(tl, 0.1);
  },
});

/* Premier écran de chaque page : titre ligne à ligne, texte, tirages qui se posent ([data-pose]). */
function ouverturePage(tl, t) {
  if ($('.ouv-ligne')) {
    tl.fromTo('.ouv-ligne', { yPercent: 108, opacity: 1 }, { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1 }, t)
      .fromTo('.ouv-texte > :not(h1)', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, t + 0.15)
      .fromTo('.ouv-t--1', { y: -60, rotation: -10, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.8 }, t - 0.1)
      .fromTo('.ouv-t--2', { y: -70, rotation: 12, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.8 }, t);
  }
  if ($('.carte-lettre')) tl.fromTo('.carte-lettre', { y: 70, rotation: -3, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.9 }, t + 0.1);
  const poses = $$('[data-pose]');
  if (poses.length) tl.fromTo(poses, { y: -50, rotation: (i) => (i % 2 ? 9 : -9), opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.85, stagger: 0.12 }, t);
}

export { gsap, $, $$, retour };
