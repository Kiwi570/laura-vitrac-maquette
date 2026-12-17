# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 20:27:59 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /realisations

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-202416-rapide-cible` · version ?v=1
- Échecs : **1**
- À regarder : **26**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-201820-rapide | rapide | toutes | toutes | 44 | 21 | 1 | échecs |
| **20261216-202416-rapide-cible** (celle-ci) | rapide | /realisations | toutes | 1 | 26 | 1 | échecs |

## Échecs

### image non chargée (1)

- **image non chargée** — `/realisations` — main#contenu > div.visionneuse > figure.visionneuse-cadre > img _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/chambre-noire, grok/atelier-bureau, grok/micro-pupitre, grok/bac-revelateur (poser les vraies images puis relancer produire.mjs)

### ouverture : objet d’ouverture hors du premier écran (1)

- **ouverture : objet d’ouverture hors du premier écran** — `/realisations` — 0 × 190 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### texte de contenu sous 13 px (ordinateur) (21)

- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#caviar-aquitaine > header.fiche-tete > p.fiche-type:nth-of-type(1) « Mission de conseil · Depuis 2022 · Nouvelle-Aquita » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#caviar-aquitaine > div.fiche-missions:nth-of-type(1) > h3 « CE QUE J'AI FAIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#caviar-aquitaine > div.fiche-planches:nth-of-type(3) > h3 « LES PLANCHES 5 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#chateau-jean-voisin > header.fiche-tete > p.fiche-type:nth-of-type(1) « Mission de conseil · 2022 – 2023 · Saint-Émilion ( » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#chateau-jean-voisin > div.fiche-missions:nth-of-type(1) > h3 « CE QUE J'AI FAIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#chateau-jean-voisin > div.fiche-planches:nth-of-type(3) > h3 « LES PLANCHES 5 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#mytraiteur > header.fiche-tete > p.fiche-type:nth-of-type(1) « Mission de conseil · 2020 – 2022 · Bordeaux et sa  » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#mytraiteur > div.fiche-missions:nth-of-type(1) > h3 « CE QUE J'AI FAIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#mytraiteur > div.fiche-planches:nth-of-type(3) > h3 « LES PLANCHES 6 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cheops-newsletter > header.fiche-tete > p.fiche-type:nth-of-type(1) « Mission de conseil · 2020 – 2021 · Canéjan (33) » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cheops-newsletter > div.fiche-missions:nth-of-type(1) > h3 « CE QUE J'AI FAIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cheops-newsletter > div.fiche-planches:nth-of-type(2) > h3 « LES PLANCHES 3 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cheops-technology > header.fiche-tete > p.fiche-type:nth-of-type(1) « Responsable marketing · 2017 – 2019 · Canéjan (33) » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cheops-technology > div.fiche-missions:nth-of-type(1) > h3 « CE QUE J'AI FAIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cheops-technology > div.fiche-planches:nth-of-type(3) > h3 « LES PLANCHES 3 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#bayern-automobiles > header.fiche-tete > p.fiche-type:nth-of-type(1) « Responsable marketing · 2015 – 2017 · Mérignac et  » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#bayern-automobiles > div.fiche-missions:nth-of-type(1) > h3 « CE QUE J'AI FAIT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#bayern-automobiles > div.fiche-planches:nth-of-type(3) > h3 « LES PLANCHES 2 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#ynov > div > p.fiche-type:nth-of-type(1) « Mission de conseil · Août – décembre 2023 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — article#cbs > div > p.fiche-type:nth-of-type(1) « Mission de conseil · 2007 – 2009 » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/realisations` — section#fin « Votre projet sera peut-être le prochain tirage. Éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### fluidité (1)

- **fluidité** — `/realisations` — 5 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- Audit rapide : étapes lourdes sur /realisations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /realisations (1366×768) : 2882 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2889 ms depuis le premier octet
- Bords de l’écran : 67 images d’intro, 4 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- mouvement /realisations 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /realisations 390×844 : 3 section(s) sur 3 bougent au défilement
- Vitesse /realisations : 0.40 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/realisations --seulement=fichiers,mesures
```
