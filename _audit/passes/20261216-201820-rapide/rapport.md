# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 20:22:47 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **44 échec(s)**
- Passe : `20261216-201820-rapide` · version ?v=1
- Échecs : **44**
- À regarder : **21**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), tient dans l’écran (2), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), souris immobile (1), vitesse (1), captures (1)

## Échecs

### texte sous 12 px (2)

- **texte sous 12 px** — `/` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 9.9 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-bas:nth-of-type(5) > span.verso-tampon « RÉALISATION » — 11.5 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Caviar d'Aquitaine · depuis 2022 » — avec button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « MyTraiteur · 2020 – 2022 » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Château Jean Voisin · 2022 – 2023 » — avec button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Cheops Technology · 2017 – 2019 » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Caviar d'Aquitaine · depuis 2022 » — avec button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Château Jean Voisin · 2022 – 2023 » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Château Jean Voisin · 2022 – 2023 » — avec button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « MyTraiteur · 2020 – 2022 » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Caviar d'Aquitaine · depuis 2022 » — avec button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Cheops Technology · 2017 – 2019 » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « MyTraiteur · 2020 – 2022 » — avec button.carte-tirage-bouton > span.carte-tirage-int > span.face.recto:nth-of-type(1) > span.recto-legende « Cheops Technology · 2017 – 2019 » _(844×390 normal)_

### texte coupé (4)

- **texte coupé** — `/` — span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-lignes:nth-of-type(4) > span:nth-of-type(2) « Cinq réseaux sociaux animés » — coupé par section#realisations « MES RÉALISATIONS Derrière chaque image, une straté » _(844×390 normal)_
- **texte coupé** — `/` — span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-lignes:nth-of-type(4) > span:nth-of-type(1) « Newsletter mensuelle, de la ligne éditoriale aux a » — coupé par section#realisations « MES RÉALISATIONS Derrière chaque image, une straté » _(844×390 normal)_
- **texte coupé** — `/` — span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-lignes:nth-of-type(4) > span:nth-of-type(3) « Lancements et inaugurations » — coupé par section#realisations « MES RÉALISATIONS Derrière chaque image, une straté » _(844×390 normal)_
- **texte coupé** — `/` — span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-lignes:nth-of-type(4) > span:nth-of-type(2) « Événements pour les 14 agences » — coupé par section#realisations « MES RÉALISATIONS Derrière chaque image, une straté » _(844×390 normal)_

### élément recouvert (4)

- **élément recouvert** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info:nth-of-type(4) « Depuis plus de 15 ans · Bordeaux et Paris » — par section#debut > div.ouv-table:nth-of-type(2) > span.lueur _(390×844 normal)_
- **élément recouvert** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(2) > button.carte-tirage-bouton « Château Jean Voisin · 2022 – 2023 2022 – 2023 · Sa » — par span.face.recto:nth-of-type(1) > figure.media.recto-photo > picture > img _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(3) > button.carte-tirage-bouton « MyTraiteur · 2020 – 2022 2020 – 2022 · Bordeaux My » — par span.face.recto:nth-of-type(1) > figure.media.recto-photo > picture > img _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(4) > button.carte-tirage-bouton « Cheops Technology · 2017 – 2019 2017 – 2019 · Cané » — par span.face.recto:nth-of-type(1) > figure.media.recto-photo > picture > img _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : aria-prohibited-attr (1)

- **accessibilité (axe) : aria-prohibited-attr** — `/` — .machine — Elements must only use permitted ARIA attributes _(390×844 normal, 1366×768 normal)_

### transition : élément visible, caché puis réaffiché (flash) (7)

- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — div.bande-tirages > div.bande-piste > figure.tirage.bande-t _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — div.bande-piste > figure.tirage.bande-t > figure.media.tirage-photo _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — figure.media.tirage-photo > picture > img « Deux boîtes de caviar ouvertes, tenues à » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — figure.media.tirage-photo > picture > img « Pelle et échelle posées devant les cuves » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — figure.media.tirage-photo > picture > img « Plateau-repas MyTraiteur présenté dans u » _(1366×768 film, 390×844 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — figure.media.tirage-photo > picture > img « Lancement d'une BMW devant les invités d » _(1366×768 film)_
- **transition : élément visible, caché puis réaffiché (flash)** — `/ → /realisations` — figure.media.tirage-photo > picture > img « Cuve inox marquée à la craie « 2021 », r » _(1366×768 film)_

### ne tient pas dans l’écran (20)

- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > button.rond:nth-of-type(1) « ‹ » — coupé en bas de 20 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > p.moment-compte « 1 sur 6 » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > button.rond:nth-of-type(2) « › » — coupé en bas de 20 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#realisations > div.moment-grille > div.moment-pied:nth-of-type(2) > a.bouton.bouton--clair « Voir la réalisation » — coupé en bas de 20 px (à 4 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 15 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > button.rond:nth-of-type(1) « ‹ » — coupé en bas de 20 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > p.moment-compte « 1 sur 6 » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > button.rond:nth-of-type(2) « › » — coupé en bas de 20 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#realisations > div.moment-grille > div.moment-pied:nth-of-type(2) > a.bouton.bouton--clair « Voir la réalisation » — coupé en bas de 20 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 18 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > button.rond:nth-of-type(1) « ‹ » — coupé en bas de 20 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > p.moment-compte « 1 sur 6 » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.moment-pied:nth-of-type(2) > div.moment-nav > button.rond:nth-of-type(2) « › » — coupé en bas de 20 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#realisations > div.moment-grille > div.moment-pied:nth-of-type(2) > a.bouton.bouton--clair « Voir la réalisation » — coupé en bas de 20 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(2) > button.carte-tirage-bouton « Château Jean Voisin · 2022 – 2023 2022 – 2023 · Sa » — caché sous l'en-tête de 8 px (à 4 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 27 px (à 50 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — span.face.recto:nth-of-type(1) > figure.media.recto-photo > picture > img — caché sous l'en-tête de 4 px (à 50 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(2) > button.carte-tirage-bouton « Château Jean Voisin · 2022 – 2023 2022 – 2023 · Sa » — caché sous l'en-tête de 8 px (à 50 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 33 px (à 96 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(2) > button.carte-tirage-bouton « Château Jean Voisin · 2022 – 2023 2022 – 2023 · Sa » — caché sous l'en-tête de 8 px (à 96 % de la scène) _(1366×768 épinglé)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/chambre-noire, grok/atelier-bureau, grok/micro-pupitre, grok/bac-revelateur (poser les vraies images puis relancer produire.mjs)

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « LAURA VITRAC · COMMUNICATION & MARKETING » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-table:nth-of-type(2) > figure.tirage.ouv-t:nth-of-type(1) > figcaption.tirage-legende « Château Jean Voisin » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-table:nth-of-type(2) > figure.tirage.ouv-t:nth-of-type(2) > figcaption.tirage-legende « Caviar d'Aquitaine » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-table:nth-of-type(2) > figure.tirage.ouv-t:nth-of-type(3) > figcaption.tirage-legende « Au chai · Château Jean Voisin » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#realisations > div.moment-grille > header.moment-tete > p.surtitre:nth-of-type(1) « MES RÉALISATIONS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-annees:nth-of-type(1) « Depuis 2022 · Nouvelle-Aquitaine » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-annees:nth-of-type(1) « 2022 – 2023 · Saint-Émilion Grand Cru » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-annees:nth-of-type(1) « 2020 – 2022 · Bordeaux » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — button.carte-tirage-bouton > span.carte-tirage-int > span.face.verso:nth-of-type(2) > span.verso-annees:nth-of-type(1) « 2017 – 2019 · Canéjan » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste > li.metier:nth-of-type(1) > figure.tirage.metier-t > figcaption.tirage-legende « Caviar d'Aquitaine » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste > li.metier:nth-of-type(2) > figure.tirage.metier-t > figcaption.tirage-legende « Bayern Automobiles » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.metier:nth-of-type(3) > figure.tirage.metier-t > figure.media.tirage-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste > li.metier:nth-of-type(3) > figure.tirage.metier-t > figcaption.tirage-legende « Enseignement » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.metiers-liste > li.metier:nth-of-type(4) > figure.tirage.metier-t > figcaption.tirage-legende « Les Aurores Nocturnes » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#aurores > div.conteneur.aurores-grille > figure.tirage.aurores-t > figcaption.tirage-legende « Les Aurores Nocturnes · depuis 2020 » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#aurores > div.conteneur.aurores-grille > div.aurores-texte > p.surtitre:nth-of-type(1) « ÉCRITURE ET PHOTOGRAPHIE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/` — section#references « Ils m'ont fait confiance Entreprises, domaines et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ol.services-liste — entourer : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 52 min de travail pour 65 min de budget, 16 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 23 min pour 15 prévues.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2725 ms depuis le premier octet
- Ouverture / (390×844) : 2755 ms depuis le premier octet
- Bords de l’écran : 96 images d’intro, 5 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 333, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1369, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse / : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films,ecran
```
