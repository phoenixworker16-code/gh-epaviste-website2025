# CURRENT_TASK.md

# Tâche actuelle

Ce document est la source de vérité concernant la mission et l'état courant du projet.

L'assistant ne doit jamais commencer une autre phase tant que la phase actuelle n'est pas validée.

En cas de contradiction avec un autre document, appliquer la hiérarchie documentaire définie dans `AI_RULES.md`.

---

# Phase actuelle

## PHASE 5 — UX/UI PREMIUM

**Statut : EN COURS**

**Priorité : MAXIMALE**

La Phase 5 constitue la priorité officielle actuelle du projet conformément à `PROJECT_ROADMAP.md`.

---

# Objectif

Améliorer l'expérience utilisateur du site GH Épaviste avec une approche **mobile-first**, tout en conservant l'intégrité du projet existant.

Les améliorations doivent notamment porter sur :

- l'expérience utilisateur ;
- l'interface utilisateur ;
- le responsive ;
- Android ;
- iPhone ;
- l'accessibilité ;
- la conversion ;
- la lisibilité ;
- la hiérarchie visuelle ;
- les composants ;
- le Design System ;
- les formulaires ;
- les micro-interactions ;
- la cohérence visuelle.

Toute amélioration doit privilégier :

**qualité > quantité**

**mobile > desktop**

**expérience utilisateur > nouvelles fonctionnalités**

**cohérence > rapidité**

---

# Contraintes obligatoires

Toutes les modifications de la Phase 5 doivent préserver :

- le SEO existant ;
- les URLs existantes ;
- les slugs existants ;
- les routes existantes ;
- l'architecture validée ;
- le pipeline V4 ;
- le PageBuilder ;
- les Golden Files ;
- les Snapshots ;
- les données existantes ;
- les performances ;
- le fonctionnement responsive ;
- les règles métier ;
- les décisions validées dans `docs/DECISIONS.md`.

Aucune modification ne doit être effectuée sans preuve et justification.

---

# Travail UX/UI déjà réalisé

Les travaux UX/UI précédents comprennent notamment :

- corrections responsive ;
- amélioration du comportement mobile ;
- audit du Header ;
- audit de la navigation responsive ;
- audit du Focus Trap mobile ;
- correction du Focus Trap ;
- gestion du focus initial ;
- gestion de `Tab` / `Shift+Tab` ;
- gestion de `Escape` ;
- restauration du focus sur le trigger ;
- fermeture via bouton X ;
- fermeture via overlay ;
- fermeture via liens et CTA ;
- validation responsive de 320 px à 1280 px ;
- validation ESLint ;
- validation TypeScript ;
- validation Build ;
- validation du rendu généré.

La Phase 11 — Audit Header & Navigation Responsive + Correction Focus Trap Mobile — a été clôturée avec succès selon le dernier `HANDOVER.md`.

Les réserves non bloquantes documentées doivent être conservées comme contexte et ne doivent pas être transformées en problème sans nouvelle preuve.

---

# État SEO / Google

La Phase 4.3 SEO et indexation est terminée.

Le contrôle du sitemap Google est validé.

## Sitemap

Sitemap :

`https://gh-epaviste.fr/sitemap.xml`

Dernière lecture Google documentée :

**27/09/2026**

Résultat :

- URLs envoyées : **176**
- Pages découvertes : **176**
- Vidéos découvertes : **0**
- Statut : **Opération effectuée**

Le sitemap est donc considéré comme cohérent et correctement découvert par Google.

## Indexation

Les données GSC analysées indiquent :

- **192 pages indexées**
- **910 pages non indexées**

La répartition des 910 pages non indexées a été analysée :

- 756 `noindex` intentionnels ;
- 107 crawled, currently not indexed ;
- 42 discovered, currently not indexed ;
- 4 doublons ;
- 1 redirection.

Aucune anomalie technique généralisée d'indexation n'a été identifiée à partir des données disponibles.

Le nombre de pages non indexées ne doit pas être traité comme un objectif à ramener à zéro.

---

# Règles SEO pendant la Phase 5

Pendant la Phase 5 :

- ne pas modifier les URLs ;
- ne pas modifier les slugs ;
- ne pas modifier inutilement les métadonnées validées ;
- ne pas modifier le sitemap sans preuve ;
- ne pas modifier les règles `noindex` sans justification ;
- ne pas modifier l'architecture SEO validée ;
- ne pas générer massivement de nouvelles pages ;
- préserver les données structurées existantes ;
- préserver les liens internes existants sauf nécessité UX clairement démontrée.

Toute modification UX/UI ayant un impact potentiel sur le SEO doit être auditée avant validation.

---

# Phase 6 — SEO Local

## STATUT : STOP

La Phase 6 n'est pas commencée.

Elle concerne le déploiement progressif des communes locales.

Ne pas :

- générer les 1326 communes ;
- lancer le Batch 80 ;
- lancer un nouveau lot de communes ;
- créer massivement de nouvelles pages ;
- modifier le catalogue local dans le but de préparer la Phase 6.

La Phase 6 ne pourra commencer qu'après validation complète de la Phase 5 et respect des conditions définies dans `PROJECT_ROADMAP.md`.

---

# STOP GLOBAL

Tant que la Phase 5 n'est pas officiellement validée :

**NE PAS :**

- lancer la Phase 6 ;
- générer les 1326 communes ;
- lancer le Batch 80 ;
- modifier les URLs ;
- modifier les slugs ;
- supprimer des pages ;
- modifier l'architecture validée ;
- modifier le pipeline V4 ;
- modifier le PageBuilder ;
- modifier les Golden Files ;
- modifier les Snapshots sans autorisation explicite ;
- effectuer une refonte technique non justifiée.

En cas d'incertitude :

**STOP.**

---

# Vérifications techniques

Les validations techniques précédemment documentées comprennent :

- [x] ESLint / Lint validé ;
- [x] TypeScript validé ;
- [x] Build validé ;
- [x] `validate-batch` validé ;
- [x] validation du Pipeline V4 ;
- [x] validation de la commune de référence Levallois-Perret.

Toute nouvelle modification doit refaire les validations obligatoires applicables conformément à `AI_RULES.md`, `docs/QUALITY_GATE.md` et `docs/WORKFLOW.md`.

Une validation ne doit jamais être déclarée PASS sans preuve réelle.

---

# Vérifications externes

Les vérifications externes doivent être distinguées des validations techniques locales.

## Validé

- [x] Google Search Console — sitemap relu le 27/09/2026 ;
- [x] Sitemap : 176 URLs envoyées / 176 pages découvertes.

## À maintenir / vérifier selon la mission

- [ ] Google Rich Results Test ;
- [ ] Google PageSpeed Insights Mobile ;
- [ ] Google PageSpeed Insights Desktop ;
- [ ] Google Business Profile ;
- [ ] éventuelles nouvelles preuves externes nécessaires à la validation finale de la Phase 5.

Aucune vérification externe ne doit être considérée comme validée sans preuve correspondante.

---

# Critères de réussite de la Phase 5

La Phase 5 sera considérée comme terminée lorsque les critères définis dans `PROJECT_ROADMAP.md` seront satisfaits.

Notamment :

- [ ] UX validée ;
- [ ] UI validée ;
- [ ] responsive validé ;
- [ ] Android validé ;
- [ ] iPhone validé ;
- [ ] accessibilité validée ;
- [ ] Lighthouse validé ;
- [ ] WAVE validé ;
- [ ] Accessibility Insights validé ;
- [ ] Design System stabilisé ;
- [ ] aucune régression SEO détectée ;
- [ ] aucune régression fonctionnelle détectée ;
- [ ] validations techniques obligatoires PASS.

---

# Méthode obligatoire

Toute intervention doit suivre la séquence :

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

Aucune modification de code ne doit être effectuée simplement sur la base d'une hypothèse.

---

# Documentation obligatoire

Avant toute intervention importante, consulter les documents applicables :

- `AI_RULES.md`
- `PROJECT_CONTEXT.md`
- `CURRENT_TASK.md`
- `PROJECT_ROADMAP.md`
- `HANDOVER.md`
- `docs/DECISIONS.md`
- `docs/WORKFLOW.md`
- `docs/QUALITY_GATE.md`
- `docs/UX_UI_MASTER_SPEC.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/RESPONSIVE_SPEC.md`

Les documents spécialisés supplémentaires doivent être consultés lorsque la mission le nécessite.

---

# Règles métier permanentes

GH Épaviste ne doit jamais être présenté comme :

- un centre VHU agréé ;
- un centre agréé ;
- un détenteur d'un agrément VHU ;
- une casse ;
- un acteur réalisant lui-même une activité réglementée qui relève de partenaires agréés.

Les formulations doivent rester conformes aux décisions validées dans `docs/DECISIONS.md`.

---

# Prochaine étape

La prochaine action doit poursuivre la **Phase 5 — UX/UI Premium**.

Aucune nouvelle phase ne doit être commencée.

Aucun lot de communes ne doit être généré.

Le prochain travail doit être déterminé à partir :

1. de l'état UX/UI réellement validé ;
2. des preuves disponibles ;
3. du dernier `HANDOVER.md` ;
4. des spécifications UX/UI applicables ;
5. des éventuels problèmes ouverts ;
6. des critères de réussite de la Phase 5.

Une nouvelle sous-phase ne doit pas être inventée sans justification documentaire.

---

# Règle finale

`CURRENT_TASK.md` définit la mission immédiate.

Aucune IA ne doit considérer `HANDOVER.md` comme une autorisation d'action.

En cas de contradiction, d'ambiguïté ou de preuve insuffisante :

**STOP.**

La stabilité, la qualité et la cohérence du projet priment sur la vitesse d'exécution.

---

# État actuel officiel

**PHASE 4.3 SEO / INDEXATION : TERMINÉE**

**GSC SITEMAP GATE : PASS**

**PHASE 5 UX/UI PREMIUM : EN COURS**

**PHASE 6 SEO LOCAL : STOP**

**BATCH 80 : STOP**

**1326 COMMUNES : STOP**