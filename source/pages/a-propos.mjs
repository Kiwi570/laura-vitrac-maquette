/* À propos : le nom en très grand et le portrait en tirage, quelques mots, six valeurs, le parcours qui se trace,
   Les Aurores Nocturnes, carte de fin. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'a-propos', fichier: 'a-propos', imagePartage: 'portrait-laura-840.webp' };

export default (c) => {
  const P = c.donnees.parcours;
  return html`
<section class="ouv-ap ecran" id="debut">
  <figure class="tirage ouv-ap-portrait" data-iris-centre>
    ${c.media({ nom: 'portrait-laura', alt: c.s('apropos.altPortrait'), priorite: true, classe: 'tirage-photo', sizes: '(max-width: 760px) 70vw, 34vw' })}
    <figcaption class="tirage-legende">Laura Vitrac · Bordeaux, Paris</figcaption>
  </figure>
  <div class="ouv-ap-texte">
    <p class="surtitre" data-anime>${c.t('apropos.surtitre')}</p>
    <h1 class="ouv-ap-nom" data-anime="lettres">${c.t('apropos.titre')}</h1>
    <p class="ouv-ap-intro masque-ecran-tres-bas" data-anime>${c.t('apropos.texte')}</p>
    <p class="ouv-ap-actions" data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('apropos.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle>${c.t('apropos.info')}</span></p>
  </div>
</section>

<section class="mots conteneur" id="quelques-mots">
  <div class="mots-texte">
    <h2 data-anime="lignes">${c.t('apropos.motsTitre')}</h2>
    <p data-anime>${c.t('apropos.mots1')}</p>
    <p data-anime>${c.t('apropos.mots2')}</p>
    <p data-anime>${c.t('apropos.mots3')}</p>
  </div>
  <figure class="tirage mots-t" data-anime="rideau">
    ${c.media({ nom: 'portrait-laura-robe', alt: c.donnees.images['portrait-laura-robe'].alt, classe: 'tirage-photo', sizes: '(max-width: 760px) 60vw, 22vw' })}
    <figcaption class="tirage-legende">Laura Vitrac</figcaption>
  </figure>
</section>

<section class="valeurs fond-argent" id="valeurs">
  <div class="conteneur">
    <h2 data-anime>${c.t('apropos.valeursTitre')}</h2>
    <ul class="valeurs-liste" data-anime="cascade" data-visuel>
      ${c.donnees.valeurs.map((v) => html`<li class="valeur"><h3>${v.nom}</h3><svg class="valeur-trait" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M2 6 C 60 2 120 9 198 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><p>${v.texte}</p></li>`)}
    </ul>
  </div>
</section>

<section class="parcours conteneur" id="parcours">
  <h2 data-anime>${c.t('apropos.parcoursTitre')}</h2>
  <div class="frise" data-effet="frise" data-visuel>
    <span class="frise-ligne" aria-hidden="true"></span>
    <ol class="frise-liste">
      ${P.map((e, i) => html`<li class="frise-etape" style="--i:${i}"><span class="frise-annees">${e.annees}</span><span class="frise-nom">${e.lien ? c.lien('realisations', { ancre: e.lien, texte: e.nom }) : e.nom}</span><span class="frise-type">${e.type}</span></li>`)}
    </ol>
  </div>
</section>

<section class="aurores-ap fond-nuit" id="aurores">
  <div class="conteneur aurores-ap-grille">
    <div class="aurores-ap-texte">
      <p class="surtitre" data-anime>${c.t('accueil.aurores.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('apropos.auroresTitre')}</h2>
      <p data-anime>${c.t('apropos.auroresTexte')}</p>
      <blockquote class="aurores-ap-extrait" data-anime><p>${c.t('accueil.aurores.extrait')}</p></blockquote>
      <p data-anime><a class="lien-fleche" href="${c.site.contact.instagram}" target="_blank" rel="noopener">Suivre Laura sur Instagram</a></p>
    </div>
    <div class="aurores-ap-tirages" data-effet="nuit">
      ${[['tirage-nuit', 'Nuit · reflets'], ['tirage-ville', 'Nuit · lumières'], ['tirage-coeur', 'Un cœur sur le bitume']].map(([n, l], i) => html`<figure class="tirage aurores-ap-t aurores-ap-t--${i}">${c.media({ nom: n, alt: c.donnees.images[n].alt, classe: 'tirage-photo', sizes: '(max-width: 760px) 60vw, 22vw' })}<figcaption class="tirage-legende">${l}</figcaption></figure>`)}
    </div>
  </div>
</section>

<section class="fin-carte conteneur" id="fin">
  <div class="fin-carte-int" data-anime="cascade">
    <h2>${c.t('apropos.fin')}</h2>
    <p><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    <p>${c.lien('contact', { classe: 'bouton', texte: c.t('apropos.finAction') })}</p>
  </div>
  <svg class="fin-carte-dessin" viewBox="0 0 220 160" aria-hidden="true" data-visuel data-fx="trace"><path d="M14 30 L206 30 L206 146 L14 146 Z M14 30 L110 96 L206 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>
</section>
`;
};
