# Laura Vitrac · maquette du site (direction « Tirages »)

Maquette d'une nouvelle version de lauravitrac.fr : papier blanc chaud, ses vraies photos tirées en noir et blanc, encre noire et un seul rouge, celui de la lumière de chambre noire.
Adresse prévue : https://laura-vitrac-maquette.vercel.app (pages non indexées par les moteurs de recherche).

## Pages
- **Accueil** : ouverture et trois tirages, citation de Paul Éluard, **le moment « L'envers des tirages »** (on retourne les tirages des missions pour lire le client, les années et le travail fait), quatre métiers, services, chiffres, références, Les Aurores Nocturnes, appel final.
- **Réalisations** : six missions de conseil et deux postes de responsable marketing, filtres, planches de réalisations en visionneuse (chaque planche a son lien direct).
- **Enseignement** : ISIC, ISEG, Campus Diderot, Euridis ; l'amphithéâtre des 150 étudiants.
- **À propos** : quelques mots, six valeurs, parcours, Les Aurores Nocturnes.
- **Contact** : formulaire simulé (le sujet se préremplit par l'adresse : `/contact?sujet=enseignement`, `?sujet=diagnostic`), e-mail, réseaux.
- **404**.

## À fournir par Laura Vitrac (à compléter)
- **Mentions légales** : nom ou raison sociale, statut, SIRET, adresse, responsable de la publication.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse de la politique de confidentialité de Vercel, relevée en décembre 2026).
- **Politique de confidentialité** (le formulaire de contact recueille nom, e-mail, téléphone et message).
- **Crédits** : les illustrations marquées « Illustration générée » ont été créées avec une intelligence artificielle (Grok) ; la mention reste sur le site final.
- **Photos en haute définition** : les photos de ses missions ont été découpées dans ses planches de présentation (500 à 1 100 px). Les fichiers d'origine des reportages (chai de Château Jean Voisin, piscicultures de Caviar d'Aquitaine, MyTraiteur, Aurores Nocturnes) permettraient de les montrer plus grand.
- **Un portrait récent** en haute définition (l'actuel est découpé dans un montage de quatre photos).
- **Le logo** en fichier vectoriel (le nom est recomposé en texte dans la maquette).
- **YNOV et C.B.S** : le détail de ces deux missions (la fiche du site actuel est vide).
- **Le lien Instagram des Aurores Nocturnes** (la maquette renvoie vers le compte de Laura).
- **Un nombre d'étudiants** : la fiche ISIC dit 150 étudiants par an, la page de présentation 170. La maquette garde 150.
- **Prix ou formules**, s'ils doivent apparaître (aucun tarif sur le site actuel : la maquette n'en affiche pas).

## Corrigé par rapport au site actuel
- Coordonnées et réseaux du modèle Wix retirés du pied de page (info@mysite.com, 123-456-7890, adresse à San Francisco, comptes Wix).
- « soft kills » corrigé en « soft skills ».
- Intitulé « R.O.I » remplacé par « En chiffres ».
- Liens « Mes réalisations » en triple, texte « Create Your First Project », adresses de fiches sans rapport (ny-art-museum-bridge…) : disparus.
- Textes alternatifs écrits pour chaque image.

## À retirer ou garder à la mise en ligne définitive
- Retirer : `noindex` dans chaque page et dans `vercel.json`, les formulaires simulés (à brancher sur un vrai service), les mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette
- Textes : `donnees/textes/fr.json` ; réalisations, écoles, valeurs, parcours : `donnees/*.json`. Puis `node outils/generer.mjs` (ne jamais modifier les pages `.html` à la main).
- Images : `plan-images.json`, puis `node _biblio/images/produire.mjs plan-images.json` (outils de la bibliothèque de la skill).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
