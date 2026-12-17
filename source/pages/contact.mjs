/* Contact : « De vous à moi », bureau en bandeau, formulaire simulé (sujet prérempli par l'adresse),
   Bordeaux et Paris reliées d'un trait, réseaux. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/atelier-bureau-1280.webp' };

export default (c) => html`
<section class="ouv-contact" id="debut">
  <div class="ouv-contact-texte">
    <p class="surtitre" data-anime>${c.t('contact.surtitre')}</p>
    <h1 class="ouv-contact-titre" data-anime="lignes">${c.t('contact.titre')}</h1>
    <p class="ouv-contact-intro masque-ecran-bas" data-anime>${c.t('contact.texte')}</p>
    <p data-anime class="ouv-contact-actions"><a class="bouton" href="mailto:${c.site.contact.email}" data-action-principale data-survol="magnetique">${c.t('contact.ecrire')}</a></p>
    <p class="ouv-info" data-info-cle data-anime>${c.t('contact.info')}</p>
  </div>
  <div class="ouv-contact-bureau" id="formulaire">
    ${c.media({ nom: 'grok/atelier-bureau', alt: c.s('contact.altBureau'), priorite: true, classe: 'ouv-contact-media', sizes: '(max-width: 760px) 100vw, 55vw', cadrage: '78% 50%', attrs: 'data-fx="parallaxe" data-iris-centre' })}
    <div class="carte-lettre" data-effet="lettre" data-anime="gsap" data-superpose>
  <form data-formulaire class="formulaire" action="#" novalidate>
      <h2 class="carte-lettre-titre">${c.t('contact.formTitre')}</h2>
      <div class="champs-duo">
        <div class="champ"><label for="f-prenom">${c.t('contact.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="champs-duo">
        <div class="champ"><label for="f-email">${c.t('contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="f-sujet">${c.t('contact.sujet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="conseil">${c.t('contact.sujetConseil')}</option>
          <option value="diagnostic">${c.t('contact.sujetDiagnostic')}</option>
          <option value="enseignement">${c.t('contact.sujetEnseignement')}</option>
          <option value="autre">${c.t('contact.sujetAutre')}</option>
        </select></div>
      <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="6" required></textarea></div>
      <p class="mention-donnees">${c.tb('contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
    </div>
  </div>
</section>

<section class="contact-corps conteneur" id="ailleurs">
  <div class="contact-cote">
    <blockquote class="contact-citation"><p data-anime="lignes">${c.t('contact.citation')}</p></blockquote>
    <div class="villes" data-visuel>
      <h2 class="villes-titre" data-anime>${c.t('contact.villesTitre')}</h2>
      <svg class="villes-carte" viewBox="0 0 320 260" role="img" aria-label="Bordeaux et Paris, reliées par un trait" data-effet="relier">
        <path class="villes-trait" d="M88 214 C 120 150 190 110 236 52" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 7" stroke-linecap="round"/>
        <path class="villes-trace" d="M88 214 C 120 150 190 110 236 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" pathLength="1"/>
        <circle class="villes-point" cx="88" cy="214" r="7"/><circle class="villes-point" cx="236" cy="52" r="7"/>
        <circle class="villes-onde" cx="236" cy="52" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="104" y="232" class="villes-nom">Bordeaux</text><text x="200" y="36" class="villes-nom">Paris</text>
      </svg>
      <p data-anime>${c.t('contact.villesTexte')}</p>
    </div>
    <p class="contact-reseaux" data-anime><a class="lien-fleche" href="${c.site.contact.linkedin}" target="_blank" rel="noopener">LinkedIn</a> <a class="lien-fleche" href="${c.site.contact.instagram}" target="_blank" rel="noopener">Instagram</a></p>
  </div>
</section>

<section class="confidentialite conteneur" id="confidentialite" data-sans-visuel data-sans-effet>
  <p>${c.t('contact.confidentialite')}</p>
</section>
`;
