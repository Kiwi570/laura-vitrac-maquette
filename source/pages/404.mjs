/* 404 : « Ce tirage ne s'est pas révélé », bac de révélateur sous la lumière rouge. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable fond-nuit ecran" id="debut">
  ${c.media({ nom: 'grok/bac-revelateur', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
  <div class="introuvable-texte conteneur">
    <p class="surtitre" data-anime>Erreur 404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} <span class="ouv-info" data-info-cle>contact@lauravitrac.fr</span></p>
  </div>
</section>
`;
