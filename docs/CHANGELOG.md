# ==========================================================
# CHANGELOG.md
# GH ÉPAVISTE
# HISTORIQUE OFFICIEL DES MODIFICATIONS
# VERSION OFFICIELLE
# ==========================================================


# Objectif

Le fichier CHANGELOG.md contient l'historique officiel des évolutions du projet GH Épaviste.

Il permet de suivre :


• les nouvelles fonctionnalités ;

• les corrections ;

• les améliorations ;

• les changements techniques ;

• les décisions importantes intégrées.


Chaque modification significative doit être enregistrée.


---


# Philosophie

Un projet professionnel doit garder une mémoire claire de son évolution.


Le principe est :


**Document What Changes.**


Une modification non documentée devient difficile à comprendre et à maintenir.


---


# Format des versions


Le projet utilise une organisation par versions.


Format recommandé :


MAJEUR.MINEUR.CORRECTIF


Exemple :


1.4.2


Signification :


MAJEUR :

Changement important d'architecture ou de produit.


MINEUR :

Nouvelle fonctionnalité ou amélioration importante.


CORRECTIF :

Correction de bug ou amélioration technique.


---


# Catégories de modifications


Chaque entrée utilise les catégories suivantes :


## Added

Nouveaux éléments ajoutés.


Exemples :


• nouvelle page ;

• nouveau composant ;

• nouvelle fonctionnalité.


---


## Changed

Modification d'un élément existant.


Exemples :


• amélioration design ;

• changement architecture ;

• optimisation.


---


## Fixed

Correction d'un problème.


Exemples :


• bug ;

• erreur SEO ;

• problème responsive.


---


## Removed

Élément supprimé du projet.


Exemples :


• ancien composant ;

• ancienne fonctionnalité.


---


## Security

Modification liée à la sécurité.


Exemples :


• correction vulnérabilité ;

• amélioration protection.


---


# Règles d'utilisation


Toute modification importante doit être ajoutée.


Obligatoire pour :


□ nouvelles fonctionnalités ;

□ changements architecture ;

□ modifications SEO majeures ;

□ changements sécurité ;

□ changements production.


Facultatif pour :


□ corrections mineures internes ;

□ changements sans impact.


---


# Historique du projet


# Version 1.0.0

Date : À définir


## Added


- Création du projet GH Épaviste.

- Mise en place de l'architecture Next.js.

- Mise en place du système documentaire.


## Changed


- Mise en place des standards qualité.


## Fixed


- Corrections initiales du projet.


---


# Entrée précédente — 2026-10-11 (commit `4dea4b8`)


## Version :

Non attribuée — aucune version de release n'a été définie pour cette modification. Le champ reste volontairement non renseigné afin de ne pas introduire de numéro de version non validé.


## Date :

2026-10-11 (date du commit `4dea4b8`) — date de la modification, et non date de release validée.


## Résumé :

Correction responsive de la variante `size="lg"` de `components/ui/button.tsx` ; le détail figure dans la section `Changed` ci-dessous. Aucune version de release n'est déclarée par cette entrée.


## Added


- 


## Changed


- `components/ui/button.tsx` — variante `size="lg"` : suppression de la hauteur fixe `h-11` (44 px), remplacée par un padding vertical `py-3` (0,75 rem) ; `px-8` et `min-h-[44px]` sont conservés.
- Motif responsive : la hauteur fixe empêchait le bouton de s'adapter à un libellé réparti sur plusieurs lignes, le texte pouvant alors déborder du fond coloré du bouton.
- Portée potentielle : la variante `size="lg"` est invoquée 55 fois dans 23 fichiers, dont `components/blocks/PageBuilder.tsx` (4 invocations), composant de rendu des pages communes. Aucune autre invocation de cette variante n'a été identifiée dans `app/` et `components/`.
- Effet selon les consommateurs (analyse statique des classes réellement présentes dans le `className`) — catégorie A, 24 invocations portant `h-14` : hauteur fixe 56 px, non affectées par le changement (`components/blocks/PageBuilder.tsx` ×4 et 10 pages `app/blog/*` ×2).
- Catégorie B — 20 invocations sans hauteur fixe ni classe de taille de texte : `app/a-propos/page.tsx` ×2, `app/avis-clients/page.tsx` ×2, `app/blog/combien-vaut-voiture-accidentee/page.tsx` ×2, `app/blog/comment-vendre-voiture-en-panne/page.tsx` ×2, `app/blog/epave-brulee-que-faire/page.tsx` ×2, `app/blog/vehicule-immobilise-solutions/page.tsx` ×2, `app/contact/page.tsx` ×2, `app/services/page.tsx` ×2, `app/services/[slug]/page.tsx` ×4. La taille de police de base reste `text-sm` (interligne 20 px) et la hauteur reste 44 px (12 px de padding vertical par côté, soit 24 px de padding vertical total, plus 20 px de ligne), ce qui correspond au plancher `min-h-[44px]`.
- Catégorie C — 11 invocations sans hauteur fixe mais avec une classe de taille de texte : elles perdent la contrainte de hauteur fixe de 44 px. Neuf sont en `text-lg` : `app/page.tsx:70`, `app/page.tsx:335`, `app/page.tsx:343`, `app/services/page.tsx:85`, `components/formulaire-content.tsx:271`, `components/vehicules-content.tsx:87`, `components/vehicules-content.tsx:95`, `components/vehicules-content.tsx:305`, `components/vehicules-content.tsx:313`. Deux sont en `text-base` puis `sm:text-lg` : `app/page.tsx:376` et `app/page.tsx:381`.
- Limite de cette analyse statique : la hauteur effective des 11 invocations de la catégorie C n'est pas garantie par les classes seules (libellé pouvant passer sur plusieurs lignes, présence de `whitespace-normal` chez certains consommateurs, priorité donnée aux classes du consommateur par `twMerge`). Une estimation sur une seule ligne donnerait environ 48 px (`text-base`, interligne 24 px) ou environ 52 px (`text-lg`, interligne 28 px) ; ces valeurs sont des estimations non mesurées et aucune de ces 11 invocations n'a été vérifiée isolément dans le navigateur.
- Mesures réalisées — CTA du formulaire (serveur de développement local, navigateur automatisé Chrome 127 via Puppeteer, après hydratation React), viewports 320 / 360 / 390 / 430 / 768 / 1440 px : padding horizontal 16 px en dessous de 640 px puis 32 px au-delà, padding vertical 24 px par côté, soit 48 px de padding vertical total (valeur issue du `py-6` du consommateur, prioritaire après `twMerge` sur le `py-3` de la variante), hauteurs relevées 132 px (3 lignes) / 104 px (2 lignes) / 76 px (1 ligne), aucun débordement horizontal, aucune troncature verticale.
- Mesures réalisées — CTA de la variante `lg` (PageBuilder), mêmes conditions, viewports 360 et 1440 px : hauteur 56 px, aucun débordement, aucune troncature.
- Limites : ces mesures ne couvrent que les composants et les viewports cités. Elles ne constituent pas une preuve de non-régression globale : les 1320 pages générées n'ont pas été testées, aucune mesure n'a été réalisée sur appareil physique, et aucune vérification n'a été faite en build de production pour ce changement. Un build de production PASS et une génération 1320/1320 documentés par ailleurs (`docs/DECISIONS.md`, DEC-009) valident la compilation et la génération, et non le rendu visuel du bouton sur l'ensemble des 1320 pages.


## Fixed


- 


## Security


- 


---


# Entrée précédente — 2026-12-03 (commit `d7ea1f9`)


## Version :

Non attribuée — aucune version de release n'a été déclarée pour cette modification (Phase 5 toujours EN COURS et non clôturée).


## Date :

2026-12-03 (date du commit `d7ea1f9`) — `fix(a11y,ux): corriger le focus clavier, les contrastes WCAG et le menu mobile (Phase 5)`.


## Résumé :

Mise en conformité ciblée du focus clavier, des contrastes WCAG et du menu mobile sur 8 fichiers via staging sélectif (`82 insertions, 73 suppressions`), sans inclusion des modifications SEO ou des 130 fichiers de communes restés hors commit dans le working tree.


## Changed


- Fichiers modifiés dans le commit `d7ea1f9` (8 fichiers) :
  - `app/globals.css`
  - `app/layout.tsx`
  - `app/page.tsx`
  - `app/services/page.tsx` (uniquement les hunks de contraste WCAG ; le hunk SEO sur `metadata.title` a été exclu)
  - `components/breadcrumb-nav.tsx`
  - `components/formulaire-content.tsx`
  - `components/mobile-nav.tsx`
  - `components/site-footer.tsx`


## Fixed


- Corrections du focus clavier (`focus-visible` / anneaux de focus et contraste de bordures), des contrastes WCAG et du comportement / contraste du menu mobile sur les 8 fichiers du commit `d7ea1f9`.


## Validation et statut :

- Vérifications Puppeteer réalisées localement sur le périmètre du commit `d7ea1f9` (`1280×900`, `375×812`, mode `forced-colors`).
- Validation isolée exécutée sur le contenu exact de `HEAD` (`d7ea1f949b6d823ad50a79b6b5002e32b9257584`, hors modifications locales non commitées) :
  - TypeScript (`npx tsc --noEmit`) : **PASS** (code sortie 0) ;
  - Build (`npm run build` / `next build`) : **PASS**, **1320 pages** générées (code sortie 0) ;
  - `npm run validate-batch` : **PASS**, **176 URL** explorées, **82 liens internes HTTP 200**, **0 erreur SEO**.
- Statut de phase : **Phase 5 reste EN COURS et n'est pas clôturée** ; commit `d7ea1f9` poussé vers `origin/phase4-3-full-generation`.


---


# Version actuelle — 2026-12-20 (commits `61b0daa`, `c7a2962`, `a5f7bd8`)


## Version :

Non attribuée — aucune version de release déclarée (Phase 5 toujours EN COURS, Gate Phase 5 non clôturé).


## Date :

2026-12-20 — Trois commits techniques isolés Phase 5 sur `phase4-3-full-generation` :
- `61b0daa` — `fix(a11y): fiabiliser le WhatsApp flottant et ses états de visibilité`
- `c7a2962` — `fix(a11y): corriger le responsive de la page services`
- `a5f7bd8` — `fix(a11y): corriger les contrastes et boutons imbriqués sur /contact`


## Résumé :

Intégration sélective et validée isolément des correctifs Phase 5 restants sur trois composants/pages, sans inclure les modifications SEO, les changements commerciaux/horaires ni les `1 262` fichiers communaux du working tree. Restauration préalable sur `HEAD` de `components/mobile-nav.tsx` et `components/ui/sheet.tsx` après audit Radix Dialog (`1.1.4`).


## Fixed


- **`components/whatsapp-float.tsx` (`61b0daa`, `D181EDFAE8A0427BCEDC1926A7EC0DF2E9DD9B817714BCB4CF2DC56D3FC79C1B`)** : conteneur neutre `display: contents` (`Option D`) isolant `aria-hidden` de Radix `hideOthers`, gestion complète du cycle de sortie modale (`hasActiveModal`, Correction A), état initial SSR `OCCLUDED_HIDDEN` anti-flash (`data-wa-evaluated="false"`, Correction B) et repositionnement de secours `FOCUSED_FALLBACK` sans chevauchement.
- **`app/services/page.tsx` (`c7a2962`)** : staging partiel des deux hunks responsive uniquement (`4 insertions, 4 suppressions`) corrigeant le conteneur/H1 (`pl-4 sm:pl-6 max-w-full`, `text-4xl sm:text-5xl`) et le CTA C6 (`w-full sm:w-auto whitespace-normal text-center`) sans débordement à `320 px` (hunks SEO/horaires/formatage exclus).
- **`app/contact/page.tsx` (`a5f7bd8`)** : patch A11y chirurgical (`14 insertions, 14 suppressions`) appliquant `text-neutral-600` (H1 et icônes décoratives), `text-yellow-700 hover:text-yellow-800` (téléphone), `hover:text-yellow-700` (email) et `Button asChild` (suppression des imbrications `<a>` / `<button>`) sans toucher aux modifications commerciales locales.


## Validation et limites :

- **Validations unitaires isolées (`61b0daa`, `c7a2962`, `a5f7bd8`)** : ESLint `0`, `npx tsc --noEmit --incremental false` `0`, `npm run build` **PASS** (`1320` pages) ; Puppeteer `/services` `320–1440 px` **PASS** ; `axe-core` `/contact` (`320×800`, `375×812`, `1280×900`) **0** violation `color-contrast` / `nested-interactive` ; `MobileNav` clavier (`Tab`, `Shift+Tab`, `Échap`, restitution focus, **0** warning Radix) **PASS**.
- **Validation combinée sur l'export exact de `HEAD` (`a5f7bd8`)** : `npm run validate-batch` **PASS** (code sortie `0`, **176** URLs explorées, **82** liens internes HTTP `200`, **0** erreur 404/réseau, **0** erreur SEO On-Page, **0** doublon).
- **Limites et critères encore ouverts** : Phase 5 **non clôturée** (`iPhone` physique, `WAVE` et `Accessibility Insights` NON VALIDÉS ; `Lighthouse` PARTIEL car baseline `03/12` et Preview `15/12` antérieures aux 3 commits ; responsive `/contact` PARTIEL avec `docOverflowX` `59` à `320×800` et `4` à `375×812` ; anomalies modérées résiduelles `heading-order`, `landmark-unique`, `region` sur `/contact` ; contrôle SEO production post-push requis).
- **État Git** : les trois commits `61b0daa`, `c7a2962` et `a5f7bd8` restent **en attente de push** vers `origin/phase4-3-full-generation` ; `1 302` entrées `--short` / `1 324` entrées `--porcelain=v1 -uall` conservées localement.


---


# Exemple d'entrée


# Version 1.1.0

Date : 2026-08-XX


## Added


- Ajout d'un nouveau composant.

- Création d'une nouvelle page locale.


## Changed


- Optimisation des performances.


## Fixed


- Correction d'un problème d'affichage mobile.


---


# Changements techniques importants


Les modifications suivantes doivent être particulièrement documentées :


## Architecture


Exemples :


- changement structure dossiers ;

- modification routing ;

- évolution Next.js.


---


## SEO


Exemples :


- modification sitemap ;

- ajout pages locales ;

- changement metadata.


---


## Infrastructure


Exemples :


- changement hébergement ;

- configuration Vercel ;

- modification DNS.


---


## Email


Exemples :


- changement service email ;

- modification formulaire contact ;

- configuration API.


---


# Règles pour les IA


Toute IA travaillant sur GH Épaviste doit :


□ consulter le CHANGELOG avant modification importante ;

□ ajouter une entrée après changement majeur ;

□ ne jamais supprimer l'historique existant.


L'historique du projet est une source de vérité.


---


# Lien avec Git


Le CHANGELOG complète Git.


Git indique :

"Quel fichier a changé ?"


CHANGELOG indique :

"Pourquoi ce changement existe ?"


Les deux doivent rester cohérents.


---


# Cas spécifique GH ÉPAVISTE


Les éléments suivants doivent être suivis :


• évolution SEO local ;

• génération pages communes ;

• modifications sitemap ;

• composants UI ;

• formulaire contact ;

• performances ;

• sécurité ;

• changements métier.


---


# Critères de qualité


Un bon CHANGELOG doit être :


✔ clair ;

✔ chronologique ;

✔ compréhensible ;

✔ précis ;

✔ utile aux futurs intervenants.


---


# Anti-Patterns


❌ écrire uniquement "fix bug" ;

❌ supprimer les anciennes versions ;

❌ oublier les changements importants ;

❌ utiliser le CHANGELOG comme journal personnel.


---


# Validation


Avant chaque Release importante :


✔ CHANGELOG mis à jour.

✔ Version identifiée.

✔ Changements résumés.

✔ Historique conservé.


---


# Principe final


Le CHANGELOG.md représente la mémoire officielle du projet GH Épaviste.


Il permet à chaque développeur ou intelligence artificielle de comprendre l'évolution du produit et de continuer son amélioration sans perdre le contexte.


# Fin du CHANGELOG.md

# ==========================================================