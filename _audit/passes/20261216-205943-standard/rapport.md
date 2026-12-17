# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 21:16:51 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261216-205943-standard` · version ?v=1
- Échecs : **2**
- À regarder : **22**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (9), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (4), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (16), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-201820-rapide | rapide | toutes | toutes | 44 | 21 | 1 | échecs |
| 20261216-202416-rapide-cible | rapide | /realisations | toutes | 1 | 26 | 1 | échecs |
| 20261216-202823-rapide-cible | rapide | /enseignement,/a-propos,/contact | toutes | 5 | 9 | 1 | échecs |
| 20261216-203744-standard | standard | toutes | toutes | 17 | 21 | 1 | échecs |
| **20261216-205943-standard** (celle-ci) | standard | toutes | toutes | 2 | 22 | 2 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/` — ol.services-liste > li.service:nth-of-type(3) > h3 > span.entoure « La gestion de projet » — coupé par main#contenu « LAURA VITRAC · COMMUNICATION & MARKETING Une commu » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### stabilité pendant le défilement (CLS) (1)

- **stabilité pendant le défilement (CLS)** — `/a-propos` — section#parcours.parcours.conteneur ; section#aurores.aurores-ap.fond-nuit ; div.fx-ligne-mask — 0.062 (0,05 au plus) _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — section#debut > figure.media.ouv-ens-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 79 ms (différence 21 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

## Non lancé

- **film de l'ouverture /enseignement 390×844** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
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
- Ouverture / (1366×768) : 2701 ms depuis le premier octet
- Ouverture /a-propos (1366×768) : 2452 ms depuis le premier octet
- film de l'ouverture /a-propos 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2448 ms depuis le premier octet
- Ouverture /enseignement (1366×768) : 2445 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2881 ms depuis le premier octet
- Ouverture / (390×844) : 2708 ms depuis le premier octet
- Ouverture /a-propos (390×844) : 2433 ms depuis le premier octet
- Ouverture /contact (390×844) : 2437 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2862 ms depuis le premier octet
- Bords de l’écran : 495 images d’intro, 31 de voile et 135 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /enseignement : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 332, tâche la plus longue 0 ms
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 223, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 118, tâche la plus longue 0 ms
- Fluidité /enseignement 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 1 % d'images lentes sur 364, tâche la plus longue 52 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1357, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /enseignement 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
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
- Vitesse /a-propos : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /enseignement : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,fluidite,films
```
