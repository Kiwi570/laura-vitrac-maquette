/* Accueil · direction « Tirages ». Plan : ouverture, manifeste, le moment (L'envers des tirages), quatre métiers,
   services, chiffres, références, Les Aurores Nocturnes, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'tirage-pelle-800.webp' };

const tirage = (c, nom, alt, legende, classe, attrs = '', priorite = false) => html`<figure class="tirage ${classe}"${brut(attrs ? ' ' + attrs : '')}>
  ${c.media({ nom, alt, priorite, classe: 'tirage-photo', sizes: '(max-width: 760px) 60vw, 26vw' })}
  <figcaption class="tirage-legende">${legende}</figcaption>
</figure>`;

export default (c) => {
  const T = c.donnees.tirages, R = c.donnees.realisations;
  const logos = [...new Map(R.map((r) => [r.logo, r])).values()].map((r) => ({ logo: r.logo, nom: r.client }))
    .concat([
      { logo: 'logos/universite-bordeaux-montaigne-isic', nom: 'Université Bordeaux Montaigne · ISIC' },
      { logo: 'logos/iseg-ecole-marketing-communication', nom: 'ISEG' },
      { logo: 'logos/diderot-education-ecoles-egpn', nom: 'Campus Diderot Education' },
      { logo: 'logos/euridis-business-school-ecole', nom: 'Euridis Business School' },
    ]);
  const rangLogos = (cache) => logos.map((l) => html`<li${cache ? brut(' aria-hidden="true"') : ''}>${c.media({ nom: l.logo, alt: cache ? '' : l.nom, classe: 'logo-client', sizes: '160px' })}</li>`);
  const lienTirage = (t) => (t.lien ? c.url('realisations', t.lien) : c.url('a-propos', 'aurores'));
  return html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre"><span class="ligne-masque"><span data-anime="gsap" class="ouv-ligne">Une communication</span></span><span class="ligne-masque"><span data-anime="gsap" class="ouv-ligne">profondément</span></span><span class="ligne-masque"><span data-anime="gsap" class="ouv-ligne">à votre image</span></span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('realisations', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.action2') })}
    </p>
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="ouv-table" data-effet="pose-tirage" data-boucle-css>
    <span class="lueur" aria-hidden="true" data-audit-ignorer></span>
    ${tirage(c, 'tirage-pelle', "Pelle et échelle posées devant les cuves du chai de Château Jean Voisin", 'Château Jean Voisin', 'ouv-t ouv-t--1')}
    ${tirage(c, 'tirage-caviar', "Deux boîtes de caviar ouvertes, Caviar d'Aquitaine", "Caviar d'Aquitaine", 'ouv-t ouv-t--2')}
    ${tirage(c, 'tirage-thermometre', c.s('accueil.hero.altDessus'), 'Au chai · Château Jean Voisin', 'ouv-t ouv-t--3', 'data-iris-centre', true)}
  </div>
</section>

<section class="manifeste conteneur" id="manifeste">
  <blockquote class="manifeste-citation">
    <p data-anime="mots" data-effet="ecriture">${c.t('accueil.manifeste.citation')}</p>
    <footer data-anime>${c.t('accueil.manifeste.auteur')}</footer>
  </blockquote>
  <div class="manifeste-texte">
    <p data-anime>${c.t('accueil.manifeste.texte1')}</p>
    <p data-anime>${c.t('accueil.manifeste.texte2')}</p>
    <svg class="signature" viewBox="0 0 220 90" role="img" aria-label="${c.s('accueil.manifeste.signature')}" data-fx="trace" data-effet="signature" data-visuel><path d="M14 62 C 22 40 30 16 34 10 C 30 30 24 52 22 70 C 34 66 44 64 54 66 M 70 52 C 60 46 54 58 60 66 C 66 72 74 60 76 50 C 74 60 76 70 86 64 M 98 50 C 96 60 98 68 106 66 C 112 62 116 54 118 48 C 116 58 118 68 126 64 M 136 66 C 138 58 140 52 146 48 C 148 50 150 50 154 48 M 178 52 C 168 46 160 58 166 66 C 172 72 180 60 182 50 C 180 60 184 70 196 62 C 204 56 210 50 214 46" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </div>
</section>

<section class="moment fond-nuit" id="realisations" data-moment data-plein-ecran data-effet="tirages" aria-labelledby="moment-titre">
  <span class="moment-lueur" aria-hidden="true"></span>
  <div class="moment-grille">
    <header class="moment-tete">
      <p class="surtitre">${c.t('accueil.moment.surtitre')}</p>
      <h2 id="moment-titre" data-anime="lignes">${c.t('accueil.moment.titre')}</h2>
      <p class="moment-consigne"><span class="si-souris">${c.t('accueil.moment.consigne')}</span><span class="si-tactile">${c.t('accueil.moment.consigneTactile')}</span></p>
      <ol class="moment-index" aria-label="${c.s('accueil.moment.index')}">
        ${T.map((t, i) => html`<li><button type="button" data-aller="${i}"${i === 0 ? brut(' aria-current="true"') : ''}><span class="moment-index-nom">${t.client}</span><span class="moment-index-role">${t.role}</span></button></li>`)}
      </ol>
    </header>
    <div class="pile" data-pile>
      ${T.map((t, i) => html`<article class="carte-tirage" data-superpose data-tirage="${i}" style="--d:${i}" aria-label="${t.client}">
        <button type="button" class="carte-tirage-bouton" aria-pressed="false" aria-label="${c.s('accueil.moment.retourner')} : ${t.client}"${i ? brut(' tabindex="-1"') : ''}>
          <span class="carte-tirage-int">
            <span class="face recto">
              ${c.media({ nom: t.image, alt: '', classe: 'recto-photo', sizes: '(max-width: 760px) 70vw, 30vw' })}
              <span class="recto-legende">${t.legende}</span>
            </span>
            <span class="face verso" data-face="dos" aria-hidden="true">
              <span class="verso-annees">${t.annees}</span>
              <span class="verso-client">${t.client}</span>
              <span class="verso-role">${t.role}</span>
              <span class="verso-lignes">${t.lignes.map((l) => html`<span>${l}</span>`)}</span>
              <span class="verso-bas">${c.media({ nom: t.image, alt: '', classe: 'verso-photo', sizes: '120px' })}<span class="verso-tampon">${t.lien ? 'Réalisation' : 'Projet personnel'}</span></span>
            </span>
          </span>
        </button>
      </article>`)}
    </div>
    <div class="moment-pied">
      <div class="moment-nav">
        <button type="button" class="rond" data-precedent aria-label="${c.s('accueil.moment.precedent')}"><span aria-hidden="true">‹</span></button>
        <p class="moment-compte" aria-live="polite"><span data-compte>1</span> ${c.t('accueil.moment.sur')} ${T.length}</p>
        <button type="button" class="rond" data-suivant aria-label="${c.s('accueil.moment.suivant')}"><span aria-hidden="true">›</span></button>
      </div>
      <a class="bouton bouton--clair" data-voir href="${lienTirage(T[0])}" data-libelle="${c.libelle('realisations')}">${c.t('accueil.moment.voir')}</a>
      <template data-liens>${T.map((t) => html`<a href="${lienTirage(t)}" data-libelle="${c.libelle(t.lien ? 'realisations' : 'a-propos')}"></a>`)}</template>
    </div>
  </div>
</section>

<section class="metiers conteneur" id="metiers">
  <header class="tete-section">
    <h2 data-anime="lignes">${c.t('accueil.metiers.titre')}</h2>
    <p data-anime class="masque-ecran-tres-bas">${c.t('accueil.metiers.texte')}</p>
  </header>
  <ul class="metiers-liste" data-effet="distribuer">
    <li class="metier">${tirage(c, 'tirage-bassins', "Un enfant de dos devant les bassins d'une pisciculture", "Caviar d'Aquitaine", 'metier-t')}<h3>${c.t('accueil.metiers.m1')}</h3><p>${c.t('accueil.metiers.m1t')}</p>${c.lien('realisations', { params: 'filtre=conseil', texte: c.t('accueil.metiers.voir1'), classe: 'lien-fleche' })}</li>
    <li class="metier">${tirage(c, 'tirage-mini', "Lancement d'une BMW devant les invités d'une soirée", 'Bayern Automobiles', 'metier-t')}<h3>${c.t('accueil.metiers.m2')}</h3><p>${c.t('accueil.metiers.m2t')}</p>${c.lien('realisations', { params: 'filtre=marketing', texte: c.t('accueil.metiers.voir2'), classe: 'lien-fleche' })}</li>
    <li class="metier">${tirage(c, 'grok/micro-pupitre', c.s('enseignement.altMicro'), 'Enseignement', 'metier-t')}<h3>${c.t('accueil.metiers.m3')}</h3><p>${c.t('accueil.metiers.m3t')}</p>${c.lien('enseignement', { texte: c.t('accueil.metiers.voir3'), classe: 'lien-fleche' })}</li>
    <li class="metier">${tirage(c, 'tirage-coeur', 'Un cœur de papier sur le bitume, deux baskets blanches', 'Les Aurores Nocturnes', 'metier-t')}<h3>${c.t('accueil.metiers.m4')}</h3><p>${c.t('accueil.metiers.m4t')}</p>${c.lien('a-propos', { ancre: 'aurores', texte: c.t('accueil.metiers.voir4'), classe: 'lien-fleche' })}</li>
  </ul>
</section>

<section class="services fond-argent" id="services">
  <div class="conteneur services-grille">
    <h2 data-anime="lignes">${c.t('accueil.services.titre')}</h2>
    <ol class="services-liste" data-visuel>
      ${[1, 2, 3].map((n) => html`<li class="service" data-anime>
        <h3><span class="entoure" data-effet="entourer">${c.t(`accueil.services.s${n}`)}<svg class="stylo" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M18 46 C 30 14 130 6 220 12 C 290 18 296 50 252 64 C 190 82 70 78 26 62 C 8 54 14 34 40 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></span></h3>
        <p>${c.t(`accueil.services.s${n}t`)}</p>
      </li>`)}
    </ol>
    <p class="services-action" data-anime>${c.lien('contact', { params: 'sujet=diagnostic', classe: 'bouton', texte: c.t('accueil.services.action') })}</p>
  </div>
</section>

<section class="chiffres conteneur" id="chiffres">
  <h2 data-anime="lignes">${c.t('accueil.chiffres.titre')}</h2>
  <p class="chiffres-intro" data-anime>${c.t('accueil.chiffres.texte')}</p>
  <ul class="chiffres-liste" data-anime="cascade" data-effet="compteurs" data-visuel>
    ${c.donnees.chiffres.map((ch) => html`<li class="chiffre"><span class="chiffre-prefixe">${ch.prefixe}</span><span class="chiffre-valeur"><span data-compteur="${ch.valeur}">${ch.decimales ? String(ch.valeur).replace('.', ',') : ch.valeur.toLocaleString('fr-FR')}</span>${ch.suffixe}</span><svg class="chiffre-trait" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M2 8 C 50 2 120 12 198 4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span class="chiffre-libelle">${ch.libelle}</span></li>`)}
  </ul>
</section>

<section class="references" id="references">
  <div class="conteneur references-tete">
    <h2 data-anime="lignes">${c.t('accueil.references.titre')}</h2>
    <p data-anime>${c.t('accueil.references.texte')}</p>
  </div>
  <div class="ruban-logos" id="ruban-logos" data-boucle-css data-visuel>
    <ul class="ruban-piste" data-ruban data-effet="references">${rangLogos(false)}${rangLogos(true)}</ul>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-logos" aria-pressed="false">${c.t('commun.pause')}</button>
  </div>
</section>

<section class="aurores fond-argent" id="aurores">
  <div class="conteneur aurores-grille">
    ${tirage(c, 'tirage-nuit', 'Reflets de lune sur le fleuve, la nuit', 'Les Aurores Nocturnes · depuis 2020', 'aurores-t', 'data-anime="rideau"')}
    <div class="aurores-texte">
      <p class="surtitre" data-anime>${c.t('accueil.aurores.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.aurores.titre')}</h2>
      <p class="machine" data-effet="machine"><span class="visuellement-cache">${c.t('accueil.aurores.extrait')}</span><span aria-hidden="true" data-machine>${c.t('accueil.aurores.extrait')}</span></p>
      <p data-anime>${c.t('accueil.aurores.texte')}</p>
      <p data-anime>${c.lien('a-propos', { ancre: 'aurores', classe: 'lien-fleche', texte: c.t('accueil.aurores.action') })}</p>
    </div>
  </div>
</section>

<section class="appel fond-nuit" id="appel">
  ${c.media({ nom: 'grok/chambre-noire', alt: '', classe: 'appel-fond', sizes: '100vw', attrs: 'aria-hidden="true"' })}
  <span class="appel-lueur" aria-hidden="true" data-effet="lueur"></span>
  <div class="conteneur appel-int">
    <blockquote class="appel-citation"><p data-anime="lignes">${c.t('accueil.appel.citation')}</p><footer data-anime>${c.t('accueil.appel.auteur')}</footer></blockquote>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>
`;
};
