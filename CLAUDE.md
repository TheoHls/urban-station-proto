# Urban Station — Proto codé (DA)

## Contexte client
**Urban Station** est la marque de bureaux opérés et de lieux événementiels de **RATP Real Estate**, lancée en 2019. Elle exploite d'anciens sites RATP réhabilités à Paris : sous-stations électriques, dépôts, une rame de métro de 1910…
**Promesse** : « Le patrimoine du métro parisien, réservable en ligne. » Prix affiché, disponibilité réelle, confirmation immédiate.

## Objectif de CE projet
- Proto **codé** d'un parcours de la **webapp desktop (1440 px)** pour **valider la DA** avec le client.
- **C'est du design, pas une vraie app.** Pas de backend, pas d'API, pas d'auth. Données en dur, interactions simulées (états, sélection, navigation).
- **Priorité : vitesse et fidélité visuelle à Figma.** Le design system et les composants n'ont pas besoin d'être parfaits.
- Plus tard viendra un proto « propre » (ici ou dans un nouveau projet) avec un vrai DS et un `design.md` pour IA. D'ici là : garder tokens et composants partagés centralisés, sans sur-ingénierie.

## Parcours (écrans)
| Route | Écran | Figma node |
|---|---|---|
| `/` | Home | `301:11453` |
| `/reunions` | Liste des espaces (Réserver une salle) | `301:9601` |
| `/espaces/auteuil` | Fiche salle · Auteuil (sélection + récap) | `301:9706` |
| `/reservation` | Tunnel « Confirmer et réserver » (4 étapes) | `301:9870` (étape 1 seulement) |
| `/confirmation` | « Votre espace est réservé » | `307:12444` |

Figma : fichier `GLg9X14W36kMnMgti7DjcG` (Urban Station). Maquettes à jour : section `306:8660` (v2, 18/12/2026). Header : composant `203:2338` (+ variante transparente `301:9690`).
- Design System : page `11:147` · Foundations (tokens, couleurs, typo) : page `0:1` · Hi-Fi : page `10:2329`
- Lien : `https://www.figma.com/design/GLg9X14W36kMnMgti7DjcG/Urban-Station?node-id=<id avec tiret>`

## Stack
- Vite + React + TypeScript + Tailwind CSS v4 + react-router-dom
- Icônes : `lucide-react` (le DS Figma utilise **uniquement** des icônes Lucide → même nom).
- Lancer : `npm install` puis `npm run dev` → http://localhost:5173

## Mise en ligne
- Dépôt : `github.com/TheoHls/urban-station-proto` · proto en ligne : https://theohls.github.io/urban-station-proto/
- `npm run deploy` : build avec le sous-dossier GitHub Pages (`PAGES_BASE`) puis publie `dist/` sur la branche `gh-pages`.
- Les chemins d'images restent écrits `/images/...` dans le code : `vite.config.ts` les préfixe au build.

## Synchronisation (Claude la fait seul, sans qu'on le demande)
Deux designers travaillent sur ce proto, chacun dans sa copie du projet. Ils ne connaissent pas Git : ne jamais leur demander de taper une commande Git.
1. **Avant de modifier quoi que ce soit** : `git pull` pour récupérer les modifs de l'autre.
2. **Après chaque modif demandée et vérifiée** : commit (message court en français) puis `git push`, puis `npm run deploy` pour mettre à jour le lien partagé.
3. Si `git pull` signale un conflit : montrer les deux versions en termes simples (ce que chacun a changé à l'écran) et laisser l'utilisateur choisir.
4. Première séance d'un collègue : voir `DEMARRER.md`. S'il n'est pas connecté à GitHub, le guider pas à pas.

## Structure
```
src/
  styles/tokens.css     ← TOUS les tokens Figma (couleurs, typo, radius, ombres) → source de vérité
  index.css             ← import Tailwind + tokens + mapping @theme
  components/           ← composants réutilisés (Header, Footer, Button, RoomCard, SearchBar…)
  pages/                ← un fichier par écran
  data/                 ← données en dur (espaces, services…)
public/images/
  photos/   people/   services/   ← photos brutes
  visuals/  ← compositions exportées de Figma (photo + tracé métro, sans texte)
  deco/     ← illustrations décoratives SVG (lignes de métro + symboles)
  brand/    ← logo, pictos lignes de métro, Symbole Icons
  logos-clients/
```

## Règles de travail
1. **Toujours utiliser les tokens** (`var(--…)` ou classes Tailwind mappées). Pas de hex en dur dans les composants.
2. **Typo** : titres en `DIN Condensed` Bold (classes `.h1 .h2 .h3 .t-overline`), texte en `Source Sans 3` (classes `.t-xl .t-lg .t-lg-medium .t-md .t-md-medium .t-sm .t-xs .caption`, définies dans `src/index.css`).
   - Couleurs Tailwind mappées sur les tokens : `bg-surface bg-brand bg-inverted bg-accent bg-selected bg-on-dark bg-highlight`, `text-fg text-fg-secondary text-fg-tertiary text-fg-brand text-fg-accent text-fg-inverted`, `border-line border-line-subtle border-line-accent`.
   - `DIN Condensed` est une police **système macOS**. Sur Windows/Linux, fallback `Barlow Condensed` (Google Fonts) : le rendu diffère un peu.
3. **Avant de créer un composant**, regarder dans `src/components/`. Réutiliser > dupliquer.
4. **Décorations** (lignes de métro, Symboles) : ce sont des **assets** (SVG/PNG exportés de Figma), on ne les redessine pas en code.
   - Règle rapide : visuel décoratif **sans texte** = PNG composite exporté (`public/images/visuals/`). Bloc **avec texte** = codé.
5. Nommer les fichiers images en français lisible (`auteuil-colonnes.jpg`), pas les hash Figma.
6. Textes de l'interface en **français**, typographie française (espace insécable avant `: ; ? !`, guillemets « »).
7. Ne pas ajouter de libs lourdes sans raison : c'est un proto.

## Vocabulaire du DS Figma (à respecter)
- **Button** : variantes `accent` (jade, action principale), `secondary` (blanc + contour), `on-dark` (blanc translucide sur fond foncé). Tailles `md` 40 px, `lg` 56 px.
- **Tag métro** : petit titre en forme de plaque de métro (au-dessus des titres, en tête des colonnes du footer).
- **Symbole Icon** (12–32 px, dans l'UI) ≠ **Symbole Illustration** (≥ 40 px, décoration). Ne pas mélanger.
- **Badge** (équipement), **Toggle Chip** (filtre), **Choice Card** (créneau/config), **Stepper**, **Room Card**, **Carte de réservation**.

## Collaboration
- Repo Git partagé (GitHub). Une branche par sujet, PR pour relire.
- Ne pas commiter `node_modules/` ni `dist/`.

## Pour le futur proto « propre »
Noter ici au fil de l'eau les décisions de DA validées et les écarts avec Figma. Elles serviront à écrire le `design.md`.

### Écarts connus avec Figma (v1 du proto, 16/12/2026)
- Symboles Icon des lieux (Home « Neuf lieux ») : seuls 5 symboles sont exportés (`public/images/brand/symbole-icon-*.svg`), les autres lieux réutilisent l'un d'eux.
- Pastilles de ligne de métro : dessinées en CSS (`MetroLine` dans `ui.tsx`), pas les SVG officiels.
- Décorations sur la photo Auteuil (Home, carte éditoriale M) : non reprises.
- Les textes des accordéons « Notre équipe » (sauf Chargé(e) d'affaires) sont inventés.
- Header (203:2338) : version transparente sur la page liste seulement, elle repasse en claire au défilement (pas à l'ouverture du menu). Menu « Nos espaces » (300:5657) ouvert au survol de « Réunions & évènements » ; les 4 cartes mènent toutes à la fiche Auteuil, « Bureaux » et « Gestion locatif » ne mènent nulle part.
- Tunnel de réservation : seule l'étape 1 est dans Figma (256:2901). Étapes 2 (services), 3 (coordonnées), 4 (paiement) sont dessinées sur son modèle, contenus inventés (le site de référence n'affiche rien sans réservation en cours).
- Le tunnel réserve l'Espace Centenaire (comme Figma) alors que la fiche est celle d'Auteuil.
- Modales de la barre de recherche (calendrier, créneau, effectif, lieu) : absentes de Figma, dessinées avec les tokens du DS.
- Formes du hero : recodées en SVG dans `HeroDeco.tsx` (mêmes tracés que Figma) pour s'étirer du bord de la page jusqu'à l'image.
- Décorations SVG exportées : les placer à la taille exacte du fichier (attributs width/height) et à l'origine indiquée par leur clipPath, sinon elles se décalent.
- Les SVG exportés de Figma peuvent contenir un fond `#DDDDDD` et des calques « Cleaning (en cours) » : les retirer avant usage.

### Journal DA
- 18/12/2026 · v2 Figma : « Que voulez-vous faire » en grille de 4 cartes photo ; « Plan des lieux » sur fond rouge (red-500) ; fond gris (surface) autour de « Vous ne trouvez pas ? » sur la Home ; intro de la liste sur photo avec header transparent ; « L’histoire du lieu » (fond orange-200) sur la fiche ; liens du header en bleu marque.
- 18/12/2026 · Hero Home : animation au chargement (une seule fois) : les lignes se tracent, les Symboles roulent dessus comme une rame puis font un petit mouvement. Même animation sur l'illustration de la carte « Ils ont réuni leurs équipes », lancée quand elle apparaît à l'écran, et sur le bandeau du footer. Pas d'animation en continu (perturbe la lecture), pas d'effet à la souris. Désactivée si « réduire les animations ».
- 18/12/2026 · Plan des lieux : la ligne part grise et se remplit en rose comme une jauge à l'arrivée sur la section, les cartes apparaissent au passage du rose (validé).
- 18/12/2026 · Confirmation refaite d'après Figma (307:12444) : colonne centrée de 720 px, photo de l'espace, « Et maintenant ? », « Ce que vous pouvez encore changer » + carte interlocutrice (Sonia Aubanel). Le récapitulatif de prix n'y figure plus. Nouveau token `--text-icon-danger` (#b7221e). Dans Figma, le header de cette page est sur fond gris ; ici il reste blanc (composant partagé).
