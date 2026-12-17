# Rapport d’audit

Projet : `laura-vitrac-maquette` · 16/12/2026 21:32:22 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-212617-complet-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **20**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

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
| 20261216-212208-standard-cible-partiel | standard | /,/a-propos | fichiers, fluidite | 1 | 1 | 0 | échecs |
| 20261216-212340-standard-cible-partiel | standard | /a-propos | fichiers, fluidite | 1 | 1 | 0 | échecs |
| **20261216-212617-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 1 | 20 | 0 | échecs |

## Échecs

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/a-propos` — figure.tirage.mots-t > figure.media.tirage-photo > picture > img « Laura Vitrac en robe sombre, dans un halo de lumiè » — portrait-laura-robe (3/5, faible, 46 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

## À regarder

### section sans visuel (3)

- **section sans visuel** — `/` — section#references « Ils m'ont fait confiance Entreprises, domaines et  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +15)_
- **section sans visuel** — `/enseignement` — section#pedagogie « Derrière chaque acte de communication, il y a avan » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +15)_
- **section sans visuel** — `/enseignement` — section#etablissements « Les établissements Chargée d'enseignement · Depuis » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.metier:nth-of-type(3) > figure.tirage.metier-t > figure.media.tirage-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(1) > button > span.moment-index-role:nth-of-type(2) « Accompagnement mensuel » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, 1440×900 sansJs, 1728×1000 sansJs, +6)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(2) > button > span.moment-index-role:nth-of-type(2) « Newsletter et réseaux sociaux » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, 1440×900 sansJs, 1728×1000 sansJs, +6)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(3) > button > span.moment-index-role:nth-of-type(2) « City manager » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, 1440×900 sansJs, 1728×1000 sansJs, +6)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(4) > button > span.moment-index-role:nth-of-type(2) « Responsable marketing groupe » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, 1440×900 sansJs, 1728×1000 sansJs, +6)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(5) > button > span.moment-index-role:nth-of-type(2) « Responsable marketing et qualité » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, 1440×900 sansJs, 1728×1000 sansJs, +6)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.moment-index > li:nth-of-type(6) > button > span.moment-index-role:nth-of-type(2) « Projet personnel » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, 1440×900 sansJs, 1728×1000 sansJs, +6)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/a-propos` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1920×1080 normal, 1728×1000 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/enseignement` — section#debut > figure.media.ouv-ens-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « communication & marketing » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /enseignement : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/a-propos --seulement=fichiers,mesures
```
