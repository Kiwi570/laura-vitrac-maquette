/* Enseignement : ouverture scindée avec « 1 500 h » en très grand, pédagogie, établissements, l'amphithéâtre des
   150 étudiants, matières de l'ISEG, carte de fin. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'enseignement', fichier: 'enseignement', imagePartage: 'grok/micro-pupitre-1280.webp' };

/* Amphithéâtre : 150 places sur 7 rangées en arc. */
function amphi() {
  const rangs = [14, 17, 20, 22, 24, 26, 27];
  const places = [];
  let n = 0;
  rangs.forEach((nb, r) => {
    const rayon = 120 + r * 34, debut = Math.PI * 1.08, fin = Math.PI * 1.92;
    for (let i = 0; i < nb; i++) {
      const a = debut + (fin - debut) * (i / (nb - 1));
      places.push(`<circle cx="${(400 + Math.cos(a) * rayon).toFixed(1)}" cy="${(380 + Math.sin(a) * rayon * 0.62).toFixed(1)}" r="7" style="--n:${n++}"/>`);
    }
  });
  return { svg: places.join(''), total: n };
}

export default (c) => {
  const A = amphi();
  return html`
<section class="ouv-ens ecran" id="debut">
  <div class="ouv-ens-texte">
    <p class="surtitre" data-anime>${c.t('enseignement.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('enseignement.titre')}</h1>
    <p class="ouv-ens-chiffre" data-anime aria-hidden="true" data-effet="heures"><span data-compteur="1500">1 500</span> h</p>
    <p class="ouv-ens-legende" data-anime>${c.t('enseignement.chiffreLegende')}</p>
    <p class="ouv-ens-intro masque-ecran-bas" data-anime>${c.t('enseignement.texte')}</p>
    <p data-anime class="ouv-ens-actions">${c.lien('contact', { params: 'sujet=enseignement', classe: 'bouton', texte: c.t('enseignement.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle>${c.t('enseignement.info')}</span></p>
  </div>
  ${c.media({ nom: 'grok/micro-pupitre', alt: c.s('enseignement.altMicro'), priorite: true, classe: 'ouv-ens-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
</section>

<section class="pedagogie conteneur" id="pedagogie">
  <svg class="guillemets" viewBox="0 0 120 90" aria-hidden="true" data-visuel data-fx="trace"><path d="M14 70 C 6 52 10 28 34 14 M20 58 C 30 52 46 56 46 68 C 46 80 30 84 22 76 M66 70 C 58 52 62 28 86 14 M72 58 C 82 52 98 56 98 68 C 98 80 82 84 74 76" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
  <blockquote class="pedagogie-citation"><p data-anime="lignes">${c.t('enseignement.citation')}</p></blockquote>
  <div class="pedagogie-texte">
    <h2 data-anime="lignes">${c.t('enseignement.pedagogie')}</h2>
    <p data-anime>${c.t('enseignement.pedagogieTexte')}</p>
  </div>
</section>

<section class="ecoles fond-argent" id="etablissements">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('enseignement.ecoles')}</h2>
    <ul class="ecoles-liste" data-anime="cascade">
      ${c.donnees.ecoles.map((e) => html`<li class="ecole" id="${e.id}">
        ${c.media({ nom: e.logo, alt: e.nom, classe: 'logo-client ecole-logo', sizes: '160px' })}
        <p class="fiche-type">${e.statut}${e.depuis ? ` · ${e.depuis}` : ''}</p>
        <h3>${e.nom}</h3>
        <p class="ecole-niveau">${e.niveau}</p>
        <ul>${e.matieres.map((m) => html`<li>${m}</li>`)}</ul>
      </li>`)}
    </ul>
  </div>
</section>

<section class="amphi fond-nuit" id="amphi">
  <div class="conteneur amphi-grille">
    <div class="amphi-texte">
      <h2 data-anime="lignes">${c.t('enseignement.amphiTitre')}</h2>
      <p data-anime>${c.t('enseignement.amphiTexte')}</p>
      <p class="amphi-compte" data-anime><span data-compteur="150">150</span> <span>places</span></p>
    </div>
    <figure class="amphi-figure">
      <svg class="amphi-svg" viewBox="0 0 800 400" role="img" aria-label="${c.s('enseignement.amphiLegende')}" data-effet="amphi">
        <path class="amphi-scene" d="M300 392 L500 392" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/>
        <g class="amphi-places">${brut(A.svg)}</g>
      </svg>
      <figcaption class="amphi-legende">${c.t('enseignement.amphiLegende')}</figcaption>
    </figure>
  </div>
</section>

<section class="matieres conteneur" id="matieres">
  <h2 data-anime="lignes">${c.t('enseignement.matieres')}</h2>
  <ol class="emploi" data-anime="cascade" data-visuel>
    ${c.donnees.iseg.map((m) => html`<li><span class="emploi-niveau">${m.niveau}</span><span class="emploi-matiere">${m.matiere}</span></li>`)}
  </ol>
  <p class="matieres-coach" data-anime>${c.t('enseignement.coachIntro')}</p>
  <ul class="marques" data-effet="marques">${['Coosto', 'Meetic', 'JCDecaux', 'Lacoste', 'Coca-Cola', 'Bernard Magrez', 'Microsoft'].map((m, i) => html`<li style="--i:${i}">${m}</li>`)}</ul>
  <p class="matieres-coach" data-anime>${c.t('enseignement.coach2')}</p>
</section>

<section class="fin-carte conteneur" id="fin">
  <div class="fin-carte-int" data-anime="cascade">
    <h2>${c.t('enseignement.fin')}</h2>
    <p>${c.t('enseignement.finTexte')}</p>
    <p>${c.lien('contact', { params: 'sujet=enseignement', classe: 'bouton', texte: c.t('enseignement.finAction') })}</p>
  </div>
  <svg class="fin-carte-dessin" viewBox="0 0 160 220" aria-hidden="true" data-visuel data-fx="trace"><path d="M80 18 C 58 18 52 34 52 50 L52 96 C 52 114 64 126 80 126 C 96 126 108 114 108 96 L108 50 C 108 34 102 18 80 18 Z M40 92 C 40 124 58 146 80 146 C 102 146 120 124 120 92 M80 146 L80 190 M54 196 L106 196 M62 52 L98 52 M62 68 L98 68 M62 84 L98 84" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
</section>
`;
};
