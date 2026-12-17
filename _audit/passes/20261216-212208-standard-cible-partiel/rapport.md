# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 21:23:29 · 1 min · 2 page(s) · audit standard ciblé sur /,/a-propos (étapes : fichiers, fluidite)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-212208-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), fluidité (4), défilement selon l’appareil (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-201820-rapide | rapide | toutes | toutes | 44 | 21 | 1 | échecs |
| 20261216-202416-rapide-cible | rapide | /realisations | toutes | 1 | 26 | 1 | échecs |
| 20261216-202823-rapide-cible | rapide | /enseignement,/a-propos,/contact | toutes | 5 | 9 | 1 | échecs |
| 20261216-203744-standard | standard | toutes | toutes | 17 | 21 | 1 | échecs |
| 20261216-205943-standard | standard | toutes | toutes | 2 | 22 | 2 | échecs |
| 20261216-211719-standard-cible-partiel | standard | /,/a-propos,/enseignement | fichiers, mesures, fluidite, films | 1 | 17 | 0 | échecs |
| **20261216-212208-standard-cible-partiel** (celle-ci) | standard | /,/a-propos | fichiers, fluidite | 1 | 1 | 0 | échecs |

## Échecs

### stabilité pendant le défilement (CLS) (1)

- **stabilité pendant le défilement (CLS)** — `/a-propos` — section#parcours.parcours.conteneur ; section#aurores.aurores-ap.fond-nuit ; section#valeurs.valeurs.fond-argent — 0.062 (0,05 au plus) _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 52 min de travail pour 65 min de budget, 16 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 23 min pour 15 prévues.
- Audit standard : étapes lourdes sur /, /a-propos.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 345, tâche la plus longue 0 ms
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1359, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms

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
