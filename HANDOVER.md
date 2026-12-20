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

Date : 2026-12-20

Session : Consolidation Phase 5 après commits isolés (`61b0daa`, `c7a2962`, `a5f7bd8`), restauration de `mobile-nav.tsx`/`sheet.tsx` et validation combinée `validate-batch` sur `HEAD`

Assistant : Antigravity

## Historique des mises à jour

- 2026-12-20 : validation combinée isolée sur `HEAD = a5f7bd8` PASS (`npm run validate-batch` : code sortie `0`, `176` URLs explorées, `82` liens internes HTTP `200`, `0` erreur 404/réseau, `0` erreur SEO On-Page, `0` doublon ; preuve `scratch/head-a5f7bd8-val-20261220-proofs/validate-batch.log`) ; synchronisation documentaire de `CURRENT_TASK.md`, `HANDOVER.md` et `docs/CHANGELOG.md`.
- 2026-12-20 : création séquentielle des 3 commits Phase 5 sur `phase4-3-full-generation` (`61b0daa` WhatsApp flottant, `c7a2962` responsive `/services`, `a5f7bd8` A11y `/contact`) et restauration de `components/mobile-nav.tsx` / `components/ui/sheet.tsx` sur `HEAD` (0 warning Radix).
- 2026-12-03 : validation isolée sur `HEAD` (`d7ea1f9`) PASS (`npx tsc --noEmit`, `npm run build` 1320 pages, `npm run validate-batch` 176 URL / 82 liens HTTP 200 / 0 erreur SEO) ; synchronisation documentaire de `HANDOVER.md` et `CURRENT_TASK.md`, puis push de `d7ea1f9` vers `origin/phase4-3-full-generation`.
- 2026-10-11 : Commit A `4dea4b8` créé localement (`fix(ux): fiabiliser le menu mobile et la hauteur des boutons`), suivi du commit documentaire `3d26541`.
- 2026-10-08 : passage officiel Phase 4.3 → Phase 5 + synchronisation documentaire.

---

# État Git et travaux en cours (2026-12-20)

## Dépôt local

* Branche : `phase4-3-full-generation`.
* `HEAD` : `a5f7bd82e94fd7e3732e46985e767733b9a76ffc` (`a5f7bd8`) — `fix(a11y): corriger les contrastes et boutons imbriqués sur /contact`.
* Trois commits locaux créés et **en attente de push** (avance de 3 commits sur `origin/phase4-3-full-generation`, où `d7ea1f9` est déjà publié) :
  1. `61b0daa` — `fix(a11y): fiabiliser le WhatsApp flottant et ses états de visibilité`
  2. `c7a2962` — `fix(a11y): corriger le responsive de la page services`
  3. `a5f7bd8` — `fix(a11y): corriger les contrastes et boutons imbriqués sur /contact`
* Validation combinée isolée sur l'export exact de `HEAD` (`a5f7bd8`, sans les modifications locales non commitées) :
  * `npm run validate-batch` : **PASS** (code sortie `0`, **176** URLs explorées, **82** liens internes HTTP `200`, **0** erreur 404/réseau, **0** erreur SEO On-Page, **0** doublon) ;
  * Chemin du rapport de preuve : `C:\Users\Administrateur\.gemini\antigravity\brain\8ea4fcc3-ebdd-4c11-acdf-9901ca6b0d77\scratch\head-a5f7bd8-val-20261220-proofs\validate-batch.log`.
* Validations unitaires isolées préalables par lot (`61b0daa`, `c7a2962`, `a5f7bd8`) : ESLint `0`, `npx tsc --noEmit --incremental false` `0`, `npm run build` `1320/1320` pages PASS, Puppeteer `/services` `320–1440 px` PASS, `axe-core` `/contact` `0` violation `color-contrast` / `nested-interactive`, `mobile-nav.tsx` clavier/`0` warning Radix PASS.
* Push : aucun pour les 3 derniers commits (`61b0daa`, `c7a2962`, `a5f7bd8`).
* Index Git : vide (`0` fichier stagé).
* Working tree local (**dépôt non propre — volontairement préservé**) : **`1 302` entrées `--short` / `1 324` entrées `--porcelain=v1 -uall`** (lot commercial/horaires, `app/sitemap.ts`, `components/internal-linking.tsx`, `1 262 data/cities/*.ts`, `reports/`, `tmp/`, `.claude/`, artefacts racine), toutes préservées intactes hors périmètre Phase 5.
* Prochaine action : finaliser la traçabilité documentaire (synchronisation de `CURRENT_TASK.md`, `HANDOVER.md`, `docs/CHANGELOG.md`), puis demander l'autorisation de **commit** et de **push** séparément.

## État des phases

* Phase 4.3 SEO / indexation : terminée.
* Phase 5 UX/UI Premium : toujours **EN COURS** (Gate Phase 5 non clôturé).
* Phase 11 UX/UI : CLOSED.
* Phase 6 SEO local, Batch 80 et génération des 1326 communes : **STOP**.

## Validations non acquises à ce stade

* **iPhone physique** : NON VALIDÉ (aucune preuve sur appareil iOS).
* **WAVE** et **Accessibility Insights** : NON VALIDÉS.
* **Lighthouse** : PARTIEL (baseline `03/12` Perf `99`/A11y `92`/BP `100`/SEO `100` et Preview Vercel `15/12` A11y `100/100`, SEO `69/100` `noindex` Preview sont antérieures à `61b0daa`, `c7a2962`, `a5f7bd8`).
* **Responsive `/contact`** : PARTIEL (`docOverflowX = 59` à `320×800` et `4` à `375×812` relevés le `20/12`).
* **Accessibilité `/contact`** : PARTIEL (anomalies modérées résiduelles `heading-order`, `landmark-unique`, `region`).
* **Contrôles externes / production post-push** : Google Rich Results Test, PageSpeed Insights Mobile/Desktop, Google Business Profile et contrôle SEO production après publication des nouveaux commits.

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

## Phase 5 — Commit `d7ea1f9` (A11y, focus clavier, contrastes WCAG et menu mobile)

Statut :

**VALIDÉ ISOLÉMENT (PHASE 5 TOUJOURS EN COURS)**

Travail inclus dans `d7ea1f9` (staging sélectif de 8 fichiers, hors changement SEO de titre sur `app/services/page.tsx`) :

- `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/services/page.tsx` (hunks de contraste uniquement) ;
- `components/breadcrumb-nav.tsx`, `components/formulaire-content.tsx`, `components/mobile-nav.tsx`, `components/site-footer.tsx` ;
- vérifications Puppeteer locales sur ce périmètre (`1280×900`, `375×812`, `forced-colors`) ;
- validation isolée sur `HEAD = d7ea1f9` : TypeScript (`npx tsc --noEmit`) PASS, Build (`npm run build`) PASS (1320 pages), `npm run validate-batch` PASS (176 URL, 82 liens HTTP 200, 0 erreur SEO).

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

**PROCHAINE ACTION : DEMANDER L'AUTORISATION DE COMMIT DOCUMENTAIRE PUIS L'AUTORISATION DE PUSH DES COMMITS PHASE 5 (`61b0daa`, `c7a2962`, `a5f7bd8` + DOC)**