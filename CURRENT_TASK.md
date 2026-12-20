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
- validation du rendu généré ;
- commit Phase 5 `d7ea1f9` (focus clavier, contrastes WCAG et menu mobile sur 8 fichiers : `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/services/page.tsx` pour les contrastes uniquement, `components/breadcrumb-nav.tsx`, `components/formulaire-content.tsx`, `components/mobile-nav.tsx`, `components/site-footer.tsx`), avec vérification Puppeteer (`1280×900`, `375×812`, `forced-colors`) et validation isolée complète sur `HEAD` ;
- commit Phase 5 `61b0daa` (`components/whatsapp-float.tsx` — fiabilisation anti-collision, états de visibilité, `MODAL_HIDDEN` / `OCCLUDED_HIDDEN` / `FOCUSED_FALLBACK`, Option D + A + B) ;
- commit Phase 5 `c7a2962` (`app/services/page.tsx` — adaptation responsive H1 et CTA C6 sur `320`–`1440 px`, staging partiel sans hunk SEO/horaires) ;
- commit Phase 5 `a5f7bd8` (`app/contact/page.tsx` — contrastes WCAG et suppression des boutons/liens imbriqués via `Button asChild`, patch chirurgical sans modifications commerciales) ;
- restauration sur `HEAD` de `components/mobile-nav.tsx` et `components/ui/sheet.tsx` avec tests clavier (`Tab`, `Shift+Tab`, `Échap`, restitution focus) et `0` warning Radix `Missing Description`.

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

- [x] ESLint / Lint validé (y compris sur les lots isolés `61b0daa`, `c7a2962`, `a5f7bd8`) ;
- [x] TypeScript validé (`npx tsc --noEmit --incremental false` isolé sur `61b0daa`, `c7a2962`, `a5f7bd8` : PASS, code sortie 0) ;
- [x] Build validé (`npm run build` isolé sur `61b0daa`, `c7a2962`, `a5f7bd8` : PASS, 1320/1320 pages, code sortie 0) ;
- [x] `validate-batch` combiné validé sur l'export exact de `HEAD = a5f7bd8` (`npm run validate-batch` isolé : PASS, code sortie 0, **176** URLs explorées, **82** liens internes contrôlés / **82** HTTP 200, **0** erreur 404/réseau, **0** erreur SEO On-Page, **0** doublon détecté) ;
- [x] validation du Pipeline V4 ;
- [x] validation de la commune de référence Levallois-Perret.

État Git actuel vérifié (`2026-12-20`) :

- Branche : `phase4-3-full-generation`
- `HEAD` : `a5f7bd82e94fd7e3732e46985e767733b9a76ffc` (`a5f7bd8`)
- Avance locale : 3 commits non poussés (`61b0daa`, `c7a2962`, `a5f7bd8`) devant `origin/phase4-3-full-generation` (`d7ea1f9` déjà poussé)
- Index Git : vide (0 fichier stagé) ; `1 302` entrées `--short` / `1 324` entrées `--porcelain=v1 -uall` locales non commitées intégralement préservées.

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

- [x] UX validée (sur les périmètres corrigés : `4dea4b8`, `d7ea1f9`, `61b0daa`, `c7a2962`, `mobile-nav.tsx` restauré sur `HEAD`) ;
- [x] UI validée (sur les périmètres corrigés : `d7ea1f9`, `c7a2962`, `a5f7bd8`, `61b0daa`) ;
- [ ] responsive validé (**PARTIEL** : `/services` 320–1440 px et `/vehicules`, `/formulaire`, `/` PASS ; réserve sur `/contact` avec `docOverflowX = 59` à `320×800` et `4` à `375×812` lors de l'audit du `20/12/2026`) ;
- [x] Android validé (**PASS historique du `18/11/2026`**, `TASK-5-T01` sur smartphone Android physique, antérieur aux commits `d7ea1f9`, `61b0daa`, `c7a2962`, `a5f7bd8`) ;
- [ ] iPhone validé (**NON VALIDÉ** — aucune preuve sur appareil iOS physique) ;
- [ ] accessibilité validée (**PARTIEL** : `0` violation `color-contrast` et `nested-interactive` via `axe-core` sur `/contact` `a5f7bd8`, `mobile-nav.tsx` sans warning Radix, `WhatsAppFloat` `61b0daa` ; anomalies résiduelles documentées sur `/contact` : `heading-order`, `landmark-unique`, `region`) ;
- [ ] Lighthouse validé (**PARTIEL** : baseline `03/12` Perf `99`/A11y `92`/BP `100`/SEO `100` et Preview Vercel `15/12` A11y `100/100`, SEO `69/100` `noindex` Preview, antérieures aux trois derniers commits) ;
- [ ] WAVE validé (**NON VALIDÉ**) ;
- [ ] Accessibility Insights validé (**NON VALIDÉ**) ;
- [x] Design System stabilisé (`--ring`, `Button size="lg"` `min-h-[44px]`, `Sheet` restauré, `forced-colors`) ;
- [ ] aucune régression SEO détectée (**PARTIEL** : validation technique combinée `validate-batch` sur `a5f7bd8` PASS `0` erreur SEO ; contrôle production post-push encore requis) ;
- [x] aucune régression fonctionnelle détectée (sur les périmètres testés : `MobileNav`, `WhatsAppFloat`, `/services`, `/contact`, formulaire `TASK-5-T01`) ;
- [x] validations techniques obligatoires PASS (lint, TypeScript, build 1320 pages, `validate-batch` combiné sur `HEAD = a5f7bd8`).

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

## TASK-5-T01 – Android tactile validation – clôture documentaire

**Statut : TERMINÉ**  

### Résultats fonctionnels
- Ouverture du menu mobile : PASS
- Fermeture du menu via bouton X : PASS
- Fermeture du menu via overlay : PASS
- Retour Android : PASS
- Navigation via menu : PASS
- Swipe du menu : PASS — testé et confirmé par l'utilisateur sur smartphone Android. Le geste déclenche le retour vers la page précédente
- Affichage du formulaire : PASS
- Validation client du formulaire : PASS
- Envoi réel du formulaire : DEVIATION – soumission effectuée, email reçu (PASS confirmé par utilisateur)

### Preuves disponibles
- Captures d’écran des étapes du menu (voir pièces jointes).
- Capture d’écran du toast de succès après soumission réelle.
- Aucun enregistrement d’envoi invalide.

### Observations utilisateur
- La soumission réelle était une déviation du protocole, elle a été notée mais ne remet pas en cause la fonctionnalité.
- Aucun autre problème détecté.

### Déviation documentée
Le protocole initial interdisait toute soumission. Une soumission réelle a été effectuée pendant les tests, entraînant l’envoi d’un email à `contact@gh-epaviste.fr`. Cette déviation est consignée ici.

---