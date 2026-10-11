# HANDOVER.md

# Transmission de session

Ce document permet à un nouvel assistant IA de reprendre le projet GH Épaviste à partir de l'état documenté de la dernière session.

Il ne définit pas les règles générales du projet, la hiérarchie documentaire ni la procédure d'exécution.

- `AI_RULES.md` définit les règles fondamentales et la hiérarchie documentaire.
- `PROJECT_CONTEXT.md` décrit le contexte général du projet.
- `CURRENT_TASK.md` définit la mission et l'état courant.
- `PROJECT_ROADMAP.md` définit la stratégie globale et les phases du projet.
- `docs/DECISIONS.md` contient les décisions validées.
- `docs/WORKFLOW.md` définit la procédure d'exécution.
- `HANDOVER.md` fournit uniquement le contexte pratique nécessaire à la reprise d'une session.

En cas de contradiction, appliquer la hiérarchie définie dans `AI_RULES.md`.

---

# Dernière mise à jour

Date : 2026-10-11

Session : Commit A UX/UI local (menu mobile + hauteur des boutons) — documentation préparée pour un Commit B non exécuté

Assistant : Antigravity / ChatGPT

## Historique des mises à jour

- 2026-10-11 : Commit A `4dea4b8` créé localement ; aucun push ; Commit B documentaire en attente d'un audit indépendant puis d'une autorisation explicite.
- 2026-10-08 : passage officiel Phase 4.3 → Phase 5 + synchronisation documentaire.

---

# État Git et travaux en cours (2026-10-11)

## Dépôt local

* Branche : `phase4-3-full-generation`.
* HEAD : `4dea4b8b2da9949b88c339cab011f90d54605034` — `fix(ux): fiabiliser le menu mobile et la hauteur des boutons` (Commit A).
* Commit A : créé localement ; il porte sur `components/formulaire-content.tsx`, `components/mobile-nav.tsx` et `components/ui/button.tsx`.
* Push : aucun. La branche locale est en avance de 1 commit sur `origin/phase4-3-full-generation`.
* Commit B : non exécuté. Il concerne uniquement la documentation (`CURRENT_TASK.md`, `HANDOVER.md`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`) et reste en attente d'un audit indépendant puis d'une autorisation explicite.
* Index Git : vide au moment de la rédaction de cette mise à jour.

## État des phases

* Phase 4.3 SEO / indexation : terminée.
* Phase 5 UX/UI Premium : toujours EN COURS ; les critères globaux de clôture ne sont pas satisfaits.
* Phase 11 UX/UI : CLOSED.
* Phase 6 SEO local, Batch 80 et génération des 1326 communes : STOP.

## Validations non acquises à ce stade

* Contrôles externes (Google Rich Results Test, PageSpeed Insights Mobile et Desktop, Google Business Profile) : non validés faute de preuve.
* Commit A : aucune vérification en build de production et aucune mesure sur appareil physique pour ce changement.
* Documentation (Commit B) : aucune validation documentaire effectuée à ce stade.

---

# Clôture de la Phase 4.3

La Phase 4.3 SEO / indexation est considérée comme terminée.

Les travaux précédemment réalisés comprennent notamment :

- optimisation SEO On-Page ;
- optimisation H1 / Meta ;
- injection et correction du Schema.org JSON-LD ;
- validation technique locale ;
- validation du Pipeline V4 ;
- validation de la commune de référence Levallois-Perret ;
- correction du sitemap ;
- correction du slug Val-d'Oise ;
- stabilisation de la valeur `lastModified`.

Les validations techniques précédemment documentées comprennent :

- ESLint / Lint : PASS ;
- TypeScript : PASS ;
- Build : PASS ;
- `validate-batch` : PASS ;
- validation du Pipeline V4 : PASS.

Ces validations restent soumises aux règles de preuve définies dans `AI_RULES.md`.

---

# GSC — Gate 1

## Statut : PASS

Le sitemap de production :

`https://gh-epaviste.fr/sitemap.xml`

a été relu par Google le :

**27/09/2026**

Données documentées dans Google Search Console :

- URLs envoyées : **176**
- Pages découvertes : **176**
- Vidéos découvertes : **0**
- Statut : **Opération effectuée**

Le sitemap est considéré comme correctement découvert par Google.

Aucune modification supplémentaire du sitemap n'est requise sur la base des preuves actuellement disponibles.

---

# Indexation Google

Les données GSC analysées indiquent :

- **192 pages indexées**
- **910 pages non indexées**

Répartition documentée des pages non indexées :

- 756 `noindex` intentionnels ;
- 107 crawled, currently not indexed ;
- 42 discovered, currently not indexed ;
- 4 doublons ;
- 1 redirection.

Le nombre de pages non indexées ne constitue pas à lui seul une anomalie.

Les exclusions `noindex` intentionnelles ne doivent pas être supprimées dans le but artificiel de réduire le nombre de pages non indexées.

Aucune anomalie technique généralisée d'indexation n'a été identifiée à partir des données disponibles.

Aucune génération massive de pages ne doit être déclenchée sur la seule base du nombre de pages indexées.

---

# Phase 5 — UX/UI Premium

## Statut : EN COURS

La Phase 5 constitue désormais la priorité officielle du projet conformément à `PROJECT_ROADMAP.md`.

Priorité :

**MAXIMALE**

Objectif :

Améliorer l'expérience utilisateur et l'interface du site GH Épaviste avec une approche **mobile-first**, tout en préservant le SEO, les performances, les URLs, les routes et l'architecture validée.

Les domaines concernés comprennent notamment :

- UX ;
- UI ;
- responsive ;
- Android ;
- iPhone ;
- accessibilité ;
- conversion ;
- lisibilité ;
- hiérarchie visuelle ;
- composants ;
- Design System ;
- formulaires ;
- micro-interactions.

---

# Travaux UX/UI déjà réalisés

Les travaux précédents comprennent notamment :

## Phase 10

- correction responsive du bouton du formulaire ;
- correction de l'espacement documenté ;
- ESLint : PASS ;
- TypeScript : PASS ;
- Build : PASS ;
- génération complète : 1320/1320 pages PASS.

## Phase 11

### Audit Header & Navigation Responsive

Statut :

**PASS AVEC RÉSERVES**

### Phase 11.1 — Warning Image fill

Statut :

**STOP**

Les parents étaient déjà correctement positionnés.

Aucune modification inutile n'a été effectuée.

### Phase 11.2 — Audit Focus Trap

Problèmes identifiés :

- Focus Trap absent ;
- gestion de `Escape` absente ;
- restauration du focus absente.

### Phase 11.3 — Correction Focus Trap Mobile

Statut :

**PASS**

Travail réalisé :

- utilisation de `Sheet` / `@radix-ui/react-dialog` déjà présent dans le projet ;
- focus initial validé ;
- Focus Trap `Tab` / `Shift+Tab` validé ;
- `Escape` validé ;
- restauration du focus sur le trigger validée ;
- fermeture X validée ;
- fermeture overlay validée ;
- fermeture par liens / CTA validée ;
- responsive 320 → 1280 px validé ;
- ESLint : PASS ;
- TypeScript : PASS ;
- Build : PASS ;
- 1320/1320 pages : PASS.

Réserve mineure documentée :

- overlay Radix `bg-black/80` contre `bg-black/40` original.

Cette différence est considérée comme non bloquante tant qu'aucune nouvelle preuve UX, visuelle ou accessibilité ne justifie une correction.

### Phase 11

**CLOSED**

---

# État UX/UI actuel

La Phase 5 reste ouverte.

La clôture de la Phase 11 ne signifie pas que toute la Phase 5 est terminée.

Les critères globaux de Phase 5 restent à valider conformément à `PROJECT_ROADMAP.md`.

Les prochains travaux doivent être déterminés à partir :

1. des preuves disponibles ;
2. des audits déjà réalisés ;
3. des problèmes UX/UI réellement observés ;
4. des spécifications UX/UI applicables ;
5. des critères de réussite de la Phase 5.

Aucune nouvelle sous-phase ne doit être inventée sans justification.

---

# Contraintes de la Phase 5

Toutes les modifications UX/UI doivent préserver :

- le SEO existant ;
- les URLs ;
- les slugs ;
- les routes ;
- l'architecture ;
- le Pipeline V4 ;
- le PageBuilder ;
- les Golden Files ;
- les Snapshots ;
- les performances ;
- les fonctionnalités existantes ;
- les règles métier ;
- les décisions validées.

Toute modification doit être justifiée par une observation ou une preuve.

---

# Méthode obligatoire

Toute intervention doit suivre :

**OBSERVATION**

↓

**PREUVE**

↓

**DIAGNOSTIC**

↓

**DÉCISION**

↓

**PROMPT ANTIGRAVITY**

↓

**MODIFICATION**

↓

**VALIDATION**

↓

**DOCUMENTATION**

↓

**GATE**

↓

**PHASE SUIVANTE**

Aucune réussite ne doit être déclarée sans preuve réelle.

---

# Phase 6 — SEO Local

## STATUT : STOP

La Phase 6 n'est pas commencée.

Elle concerne le déploiement progressif des communes locales.

Il est interdit actuellement de :

- générer les 1326 communes ;
- lancer le Batch 80 ;
- lancer un nouveau lot de communes ;
- générer massivement de nouvelles pages ;
- préparer une génération massive nécessitant une modification de l'architecture validée.

Le Batch 80 reste une étape future.

---

# Conditions de passage à la Phase 6

Le passage à la Phase 6 n'est autorisé qu'après :

- validation complète de la Phase 5 ;
- validation UX ;
- validation UI ;
- validation responsive ;
- validation Android ;
- validation iPhone ;
- validation accessibilité ;
- validation Lighthouse ;
- validation WAVE ;
- validation Accessibility Insights ;
- stabilisation du Design System ;
- absence de régression SEO ;
- absence de régression fonctionnelle ;
- performances maintenues ;
- respect des conditions définies dans `PROJECT_ROADMAP.md`.

Aucune génération de commune ne doit être lancée avant ce Gate.

---

# STOP actuel

Le STOP actuel concerne la Phase 6 et la génération massive de pages.

Ne pas :

- lancer les 1326 communes ;
- lancer le Batch 80 ;
- modifier les URLs ;
- modifier les slugs ;
- supprimer des pages ;
- modifier l'architecture validée ;
- modifier le Pipeline V4 ;
- modifier le PageBuilder ;
- modifier les Golden Files ;
- modifier les Snapshots sans autorisation explicite ;
- effectuer une refonte technique non justifiée.

Le STOP ne bloque pas les travaux UX/UI autorisés par la Phase 5.

---

# Vérifications externes

## Validées

- [x] Google Search Console — sitemap relu le 27/09/2026 ;
- [x] 176 URLs envoyées ;
- [x] 176 pages découvertes ;
- [x] aucune anomalie généralisée d'indexation identifiée à partir des données analysées.

## Non considérées comme validées sans preuve actuelle

- [ ] Google Rich Results Test ;
- [ ] Google PageSpeed Insights Mobile ;
- [ ] Google PageSpeed Insights Desktop ;
- [ ] Google Business Profile ;
- [ ] autres contrôles externes éventuellement requis par la mission.

Une case ne doit être cochée qu'après vérification effective et preuve correspondante.

---

# Documentation à consulter lors d'une reprise

Avant toute intervention, relire les documents applicables, notamment :

1. `AI_RULES.md`
2. `PROJECT_CONTEXT.md`
3. `CURRENT_TASK.md`
4. `PROJECT_ROADMAP.md`
5. `docs/DECISIONS.md`
6. `docs/WORKFLOW.md`
7. `docs/QUALITY_GATE.md`
8. les documents UX/UI spécialisés applicables
9. `HANDOVER.md`

L'assistant doit ensuite identifier :

- la mission actuelle ;
- les validations disponibles ;
- les problèmes réellement ouverts ;
- le dernier STOP ;
- l'action autorisée suivante.

---

# Problèmes ouverts

Aucun problème technique bloquant général n'est actuellement documenté.

La Phase 5 reste toutefois ouverte car les critères globaux de validation UX/UI ne sont pas encore tous satisfaits.

Les problèmes UX/UI non bloquants doivent être traités uniquement lorsqu'ils sont confirmés par une preuve ou une observation reproductible.

Une réserve ne doit pas devenir automatiquement une correction.

---

# Décisions importantes à préserver

- GH Épaviste ne doit jamais être présenté comme détenteur d'un agrément VHU.
- Les véhicules peuvent être pris en charge via des partenaires disposant des agréments nécessaires.
- Les communications doivent rester professionnelles, transparentes et vérifiables.
- Le formulaire doit rester simple et orienté conversion.
- Les évolutions doivent respecter l'architecture Next.js / App Router / TypeScript.
- Le déploiement doit rester compatible avec Vercel.
- Le SEO existant doit être préservé pendant la Phase 5.
- Les Golden Files et Snapshots sont protégés.
- Levallois-Perret constitue la référence qualité du Pipeline V4.
- Toute évolution importante doit respecter `docs/DECISIONS.md`.
- Toute exécution doit respecter `docs/WORKFLOW.md`.

---

# À ne pas refaire sans autorisation

Les éléments suivants ont déjà été réalisés ou validés :

- infrastructure SEO On-Page ;
- système Schema.org ;
- Pipeline V4 ;
- PageBuilder V4 ;
- validateur `validate-batch.js` ;
- validation de la commune de référence Levallois-Perret ;
- corrections SEO de la Phase 4.3 ;
- validations GSC déjà documentées ;
- travaux UX/UI déjà clôturés dans les Phases 10 et 11.

Ne pas recommencer ces travaux sans :

- nouvelle mission ;
- nouvelle preuve ;
- régression constatée ;
- ou justification documentée.

---

# Références importantes

Référence qualité V4 :

`Levallois-Perret`

Snapshot de référence :

`reports/reference-html/levallois-perret.html`

Rapport Legal Auditor :

`reports/legal-report.json`

Rapport SEO Auditor :

`reports/seo-report.json`

Documentation principale :

`AI_RULES.md`

`PROJECT_CONTEXT.md`

`CURRENT_TASK.md`

`PROJECT_ROADMAP.md`

`docs/DECISIONS.md`

`docs/WORKFLOW.md`

`docs/QUALITY_GATE.md`

---

# Règle finale de reprise

`HANDOVER.md` ne donne jamais à lui seul l'autorisation de poursuivre une phase.

Avant toute action, l'assistant doit déterminer :

1. quelle est la mission actuelle ;
2. quel est le dernier STOP ;
3. quelles validations sont réellement prouvées ;
4. quelle action est autorisée par `CURRENT_TASK.md` ;
5. quelles contraintes des documents de gouvernance s'appliquent.

En cas :

- d'incertitude ;
- de contradiction ;
- de preuve insuffisante ;
- de conflit documentaire ;

**STOP.**

Aucune modification ou génération ne doit être effectuée avant résolution de l'incertitude.

---

# État officiel à la clôture de cette transmission

**PHASE 4.3 SEO / INDEXATION : TERMINÉE**

**GSC SITEMAP GATE : PASS**

**PHASE 5 UX/UI PREMIUM : EN COURS**

**PHASE 11 UX/UI : CLOSED**

**PHASE 6 SEO LOCAL : STOP**

**BATCH 80 : STOP**

**1326 COMMUNES : STOP**

**PROCHAINE ORIENTATION : POURSUITE CONTRÔLÉE DE LA PHASE 5 UX/UI**