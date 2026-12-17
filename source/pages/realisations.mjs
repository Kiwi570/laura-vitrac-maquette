/* Réalisations : titre géant et rangée de tirages, filtres, fiches mises en page selon leurs pièces, planches en visionneuse. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'tirage-bourriche-800.webp' };

const tirage = (c, nom, legende, classe = '', attrs = '') => html`<figure class="tirage ${classe}"${brut(attrs ? ' ' + attrs : '')}>
  ${c.media({ nom, alt: c.donnees.images?.[nom]?.alt || '', classe: 'tirage-photo', sizes: '(max-width: 760px) 70vw, 24vw' })}
  ${legende ? html`<figcaption class="tirage-legende">${legende}</figcaption>` : ''}
</figure>`;

export default (c) => {
  const R = c.donnees.realisations;
  const pleines = R.filter((r) => r.missions.length);
  const courtes = R.filter((r) => !r.missions.length);
  const alt = (nom) => c.donnees.images?.[nom]?.alt || '';
  const bande = ['tirage-caviar', 'tirage-pelle', 'tirage-bourriche', 'tirage-thermometre', 'tirage-mini', 'tirage-cuve-2021', 'tirage-cheops'];
  return html`
<section class="ouv-real" id="debut">
  <div class="conteneur ouv-real-tete">
    <p class="surtitre" data-anime>${c.t('realisations.surtitre')}</p>
    <h1 class="titre-geant" data-anime="lettres">${c.t('realisations.titre')}</h1>
    <div class="ouv-real-bas">
      <p class="ouv-real-texte masque-ecran-bas" data-anime>${c.t('realisations.texte')}</p>
      <p class="ouv-real-actions" data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('realisations.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle>${c.t('realisations.info')}</span></p>
    </div>
  </div>
  <div class="bande-tirages" data-effet="bande">
    <div class="bande-piste">
      ${bande.map((n, i) => tirage(c, n, '', `bande-t bande-t--${i}`, i === 1 ? 'data-iris-centre' : 'data-pose data-anime="gsap"'))}
    </div>
  </div>
</section>

<section class="liste-real conteneur" id="liste" aria-labelledby="liste-titre">
  <h2 id="liste-titre" class="visuellement-cache">${c.t('realisations.titre')}</h2>
  <div class="filtres" role="group" aria-label="${c.s('realisations.filtres')}" data-filtres data-anime="cascade">
    <button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${c.t('realisations.tout')} <span>${R.length}</span></button>
    <button type="button" class="filtre" data-filtre="conseil" aria-pressed="false">${c.t('realisations.conseil')} <span>${R.filter((r) => r.type === 'conseil').length}</span></button>
    <button type="button" class="filtre" data-filtre="marketing" aria-pressed="false">${c.t('realisations.marketing')} <span>${R.filter((r) => r.type === 'marketing').length}</span></button>
  </div>
  <nav class="index-real" aria-label="Aller à une réalisation" data-index-real>
    ${R.map((r) => html`<a class="index-real-lien" href="#${r.id}" data-sans-transition><span class="index-real-annees">${r.annees}</span>${r.client}</a>`)}
  </nav>
  <div class="fiches" data-fiches>
    ${pleines.map((r, i) => html`<article class="fiche fiche--${r.tirages.length >= 3 ? 'large' : r.tirages.length ? 'duo' : 'planches'} ${i % 2 ? 'fiche--inverse' : ''}" id="${r.id}" data-type="${r.type}">
      <header class="fiche-tete">
        ${c.media({ nom: r.logo, alt: '', classe: 'logo-client fiche-logo', sizes: '120px' })}
        <p class="fiche-type">${r.type === 'conseil' ? c.t('realisations.typeConseil') : c.t('realisations.typeMarketing')} · ${r.annees}${r.lieu ? ` · ${r.lieu}` : ''}</p>
        <h2 data-anime="lignes">${r.client}</h2>
        <p class="fiche-role">${r.role}</p>
        ${r.resume ? html`<p class="fiche-resume" data-anime>${r.resume}</p>` : ''}
      </header>
      <div class="fiche-missions">
        <h3>${c.t('realisations.missions')}</h3>
        <ul data-anime="cascade">${r.missions.map((m) => html`<li>${m}</li>`)}</ul>
      </div>
      ${r.tirages.length ? html`<div class="fiche-tirages fiche-tirages--${r.tirages.length}">${r.tirages.map((t, k) => tirage(c, t, '', `fiche-t fiche-t--${k}`, 'data-anime="rideau"'))}</div>` : ''}
      ${r.planches.length ? html`<div class="fiche-planches">
        <h3>${c.t('realisations.planches')} <span>${r.planches.length}</span></h3>
        <ul class="planches" data-effet="eventail">${r.planches.map((p, k) => html`<li style="--k:${k}"><a class="planche-vignette" id="planche-${p.split('/').pop()}" href="#planche-${p.split('/').pop()}" data-planche="${p}" data-alt="${alt(p)}" aria-label="${c.s('realisations.ouvrir')} : ${alt(p)}">${c.media({ nom: p, alt: '', sizes: '220px' })}</a></li>`)}</ul>
      </div>` : ''}
    </article>`)}
    <div class="fiches-courtes">
      ${courtes.map((r) => html`<article class="fiche-courte" id="${r.id}" data-type="${r.type}">
        ${c.media({ nom: r.logo, alt: '', classe: 'logo-client', sizes: '120px' })}
        <div><p class="fiche-type">${c.t('realisations.typeConseil')} · ${r.annees}</p><h2 data-anime="lignes">${r.client}</h2><p>${r.role}</p></div>
      </article>`)}
    </div>
  </div>
</section>

<section class="fin-bande fond-nuit" id="fin">
  <div class="conteneur fin-bande-int">
    <svg class="fin-bande-dessin" viewBox="0 0 120 90" aria-hidden="true" data-visuel data-fx="trace"><path d="M10 26 L40 26 L48 14 L72 14 L80 26 L110 26 L110 80 L10 80 Z M60 34 C 46 34 38 44 38 54 C 38 64 46 72 60 72 C 74 72 82 64 82 54 C 82 44 74 34 60 34 Z M60 44 C 54 44 50 48 50 54 M96 34 L102 34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>
    <p class="fin-bande-titre" data-anime="mots">${c.t('realisations.fin')}</p>
    <p data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('realisations.finAction') })}</p>
  </div>
</section>

<div class="visionneuse" data-visionneuse data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('realisations.visionneuse')}" hidden>
  <figure class="visionneuse-cadre"><figcaption data-visionneuse-legende></figcaption></figure>
  <button type="button" class="rond visionneuse-fermer" data-visionneuse-fermer aria-label="${c.s('realisations.fermer')}"><span aria-hidden="true">×</span></button>
  <button type="button" class="rond visionneuse-prec" data-visionneuse-prec aria-label="${c.s('realisations.precedente')}"><span aria-hidden="true">‹</span></button>
  <button type="button" class="rond visionneuse-suiv" data-visionneuse-suiv aria-label="${c.s('realisations.suivante')}"><span aria-hidden="true">›</span></button>
</div>
`;
};
