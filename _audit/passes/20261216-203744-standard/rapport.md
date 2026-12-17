# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 20:55:02 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **17 échec(s)**
- Passe : `20261216-203744-standard` · version ?v=1
- Échecs : **17**
- À regarder : **21**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (4), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (16), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-201820-rapide | rapide | toutes | toutes | 44 | 21 | 1 | échecs |
| 20261216-202416-rapide-cible | rapide | /realisations | toutes | 1 | 26 | 1 | échecs |
| 20261216-202823-rapide-cible | rapide | /enseignement,/a-propos,/contact | toutes | 5 | 9 | 1 | échecs |
| **20261216-203744-standard** (celle-ci) | standard | toutes | toutes | 17 | 21 | 1 | échecs |

## Échecs

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/chambre-noire, grok/atelier-bureau, grok/micro-pupitre, grok/bac-revelateur (poser les vraies images puis relancer produire.mjs)

### élément recouvert (2)

- **élément recouvert** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info:nth-of-type(4) « Depuis plus de 15 ans · Bordeaux et Paris » — par section#debut > div.ouv-table:nth-of-type(2) > span.lueur _(390×844 normal)_
- **élément recouvert** — `/enseignement` — section#debut > div.ouv-ens-texte > h1 « Transmettre » — par section#debut > div.ouv-ens-texte > p.ouv-ens-chiffre:nth-of-type(2) « 1 500 h » _(768×1024 normal, 1920×1080 normal)_

### texte coupé (1)

- **texte coupé** — `/` — div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) > span.ouv-ligne « Une communication » — coupé par section#debut > div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.ligne-masque:nth-of-type(1) « Une communication » _(1920×1080 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — section#chiffres > ul.chiffres-liste.fx-fini > li.chiffre:nth-of-type(3) > span.chiffre-valeur:nth-of-type(1) « + de 1,5 M€ » — avec section#chiffres > ul.chiffres-liste.fx-fini > li.chiffre:nth-of-type(4) > span.chiffre-valeur:nth-of-type(1) « + de 1 500 h » _(1920×1080 normal)_

### contraste sur image (6)

- **contraste sur image** — `/404` — section#debut > div.introuvable-texte.conteneur > p.surtitre:nth-of-type(1) « ERREUR 404 » — 2.54:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.introuvable-texte.conteneur > h1 « Ce tirage ne s'est pas révélé » — 2.71:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.introuvable-texte.conteneur > p:nth-of-type(2) « La page que vous cherchez n'existe pas ou plus. Re » — 4.08:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.introuvable-texte.conteneur > p:nth-of-type(3) > span.ouv-info « contact@lauravitrac.fr » — 2.83:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.introuvable-texte.conteneur > p.surtitre:nth-of-type(1) « ERREUR 404 » — 3.12:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/404` — section#debut > div.introuvable-texte.conteneur > p:nth-of-type(3) > span.ouv-info « contact@lauravitrac.fr » — 3.20:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/` — page large de 834 px — largeurs : 800 à 1080 px (8 largeurs) _(balayage 320–1920 normal)_

### ne tient pas dans l’écran (5)

- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1280×720 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 7 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 8 px (à 96 % de la scène) _(1280×720 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 8 px (à 50 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div.moment-grille > div.pile:nth-of-type(1) > article.carte-tirage:nth-of-type(1) > button.carte-tirage-bouton « Caviar d'Aquitaine · depuis 2022 Depuis 2022 · Nou » — caché sous l'en-tête de 12 px (à 96 % de la scène) _(1366×768 épinglé)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (3)

- **section sans visuel** — `/` — section#references « Ils m'ont fait confiance Entreprises, domaines et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/enseignement` — section#pedagogie « Derrière chaque acte de communication, il y a avan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/enseignement` — section#etablissements « Les établissements Chargée d'enseignement · Depuis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(1) > button > span.moment-index-role:nth-of-type(2) « Accompagnement mensuel » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(2) > button > span.moment-index-role:nth-of-type(2) « Newsletter et réseaux sociaux » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(3) > button > span.moment-index-role:nth-of-type(2) « City manager » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(4) > button > span.moment-index-role:nth-of-type(2) « Responsable marketing groupe » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(5) > button > span.moment-index-role:nth-of-type(2) « Responsable marketing et qualité » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(6) > button > span.moment-index-role:nth-of-type(2) « Projet personnel » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.metier:nth-of-type(3) > figure.tirage.metier-t > figure.media.tirage-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — section#debut > figure.media.ouv-ens-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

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
- Audit standard : étapes lourdes sur /, /a-propos, /contact, /enseignement, /realisations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2670 ms depuis le premier octet
- Ouverture /a-propos (1366×768) : 2439 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2445 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /enseignement (1366×768) : 2444 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2892 ms depuis le premier octet
- film de l'ouverture /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2729 ms depuis le premier octet
- Ouverture /a-propos (390×844) : 2489 ms depuis le premier octet
- Ouverture /contact (390×844) : 2431 ms depuis le premier octet
- Ouverture /enseignement (390×844) : 2513 ms depuis le premier octet
- film de l'ouverture /enseignement 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (390×844) : 2872 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 495 images d’intro, 31 de voile et 135 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /enseignement : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 336, tâche la plus longue 0 ms
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 242, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 132, tâche la plus longue 0 ms
- Fluidité /enseignement 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 1 % d'images lentes sur 375, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1362, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1358, tâche la plus longue 0 ms
- Fluidité /enseignement 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /a-propos 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /enseignement 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /realisations 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /a-propos 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /enseignement 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /realisations 390×844 : 3 section(s) sur 3 bougent au défilement
- Vitesse / : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /a-propos : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /enseignement : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,ecran
```
