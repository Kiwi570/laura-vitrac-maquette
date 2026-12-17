# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 21:21:39 · 4 min · 3 page(s) · audit standard ciblé sur /,/a-propos,/enseignement (étapes : fichiers, mesures, fluidite, films)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-211719-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **17**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (3), films d’ouverture (6), films de transition (6), fluidité (6), défilement selon l’appareil (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-201820-rapide | rapide | toutes | toutes | 44 | 21 | 1 | échecs |
| 20261216-202416-rapide-cible | rapide | /realisations | toutes | 1 | 26 | 1 | échecs |
| 20261216-202823-rapide-cible | rapide | /enseignement,/a-propos,/contact | toutes | 5 | 9 | 1 | échecs |
| 20261216-203744-standard | standard | toutes | toutes | 17 | 21 | 1 | échecs |
| 20261216-205943-standard | standard | toutes | toutes | 2 | 22 | 2 | échecs |
| **20261216-211719-standard-cible-partiel** (celle-ci) | standard | /,/a-propos,/enseignement | fichiers, mesures, fluidite, films | 1 | 17 | 0 | échecs |

## Échecs

### stabilité pendant le défilement (CLS) (1)

- **stabilité pendant le défilement (CLS)** — `/a-propos` — section#parcours.parcours.conteneur ; section#valeurs.valeurs.fond-argent ; div.fx-ligne-mask — 0.062 (0,05 au plus) _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (3)

- **section sans visuel** — `/` — section#references « Ils m'ont fait confiance Entreprises, domaines et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/enseignement` — section#pedagogie « Derrière chaque acte de communication, il y a avan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/enseignement` — section#etablissements « Les établissements Chargée d'enseignement · Depuis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (12)

- **texte de contenu sous 13 px (ordinateur)** — `/` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(1) > button > span.moment-index-role:nth-of-type(2) « Accompagnement mensuel » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(2) > button > span.moment-index-role:nth-of-type(2) « Newsletter et réseaux sociaux » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(3) > button > span.moment-index-role:nth-of-type(2) « City manager » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(4) > button > span.moment-index-role:nth-of-type(2) « Responsable marketing groupe » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(5) > button > span.moment-index-role:nth-of-type(2) « Responsable marketing et qualité » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(6) > button > span.moment-index-role:nth-of-type(2) « Projet personnel » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.metier:nth-of-type(3) > figure.tirage.metier-t > figure.media.tirage-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — section#debut > figure.media.ouv-ens-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/realisations` — à 67 ms (différence 21 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 52 min de travail pour 65 min de budget, 16 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 23 min pour 15 prévues.
- Audit standard : étapes lourdes sur /, /a-propos, /enseignement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2695 ms depuis le premier octet
- Ouverture /a-propos (1366×768) : 2444 ms depuis le premier octet
- Ouverture /enseignement (1366×768) : 2437 ms depuis le premier octet
- Ouverture / (390×844) : 2701 ms depuis le premier octet
- Ouverture /a-propos (390×844) : 2423 ms depuis le premier octet
- Ouverture /enseignement (390×844) : 2449 ms depuis le premier octet
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 338, tâche la plus longue 0 ms
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /enseignement 1366×768 (molette) : 0 % d'images lentes sur 227, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1374, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /enseignement 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/a-propos --seulement=fichiers,fluidite
```
