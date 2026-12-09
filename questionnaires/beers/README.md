# The Mute Swan — Beers & Ales Quiz Bank (200 Questions)

A verified, zero-duplicate, 200-question staff training quiz bank tailored to **The Mute Swan** pub bar and cellar range, structured to match [`src/types/quiz.ts`](../../src/types/quiz.ts) (`Question[]`).

---

## Files in This Folder

| File | Purpose | Count |
| :--- | :--- | :---: |
| [`beersQuestions.ts`](./beersQuestions.ts) | Combined drop-in TypeScript module exporting `BEERS_QUESTIONS: Question[]` (`easy` → `medium` → `hard` → `extreme`) | 200 |
| [`beersQuestions.json`](./beersQuestions.json) | Clean JSON array of all 200 `Question` objects | 200 |
| [`easy.ts`](./easy.ts) | Level 1 — Easy (`Bar Essentials`), exporting `BEERS_EASY_QUESTIONS` | 50 |
| [`medium.ts`](./medium.ts) | Level 2 — Medium (`Confident Server`), exporting `BEERS_MEDIUM_QUESTIONS` | 50 |
| [`hard.ts`](./hard.ts) | Level 3 — Hard (`Senior Bartender`), exporting `BEERS_HARD_QUESTIONS` | 50 |
| [`extreme.ts`](./extreme.ts) | Level 4 — Extreme (`Cellar & Sommelier Master`), exporting `BEERS_EXTREME_QUESTIONS` | 50 |

---

## Difficulty & Topic Breakdown

### Level 1: Easy — *Bar Essentials* (`beer-easy-01` to `beer-easy-50`) — 50 Qs
1. Always-on menu recognition & countries/regions of origin (**16 Qs** — `01–16`)
2. Core style definitions for beginners (**12 Qs** — `17–28`)
3. Dietary, allergen & low/no-alcohol essentials (**10 Qs** — `29–38`)
4. Bar pouring, glassware & UK pub basics (**12 Qs** — `39–50`)

### Level 2: Medium — *Confident Server* (`beer-medium-01` to `beer-medium-50`) — 50 Qs
1. Rotating guest brewery locations & flagships across all 20 breweries (**16 Qs** — `01–16`)
2. Style comparisons & tasting profiles (**14 Qs** — `17–30`)
3. Filtering, unfiltered & vegan essentials (**10 Qs** — `31–40`)
4. Brewing basics & server recommendations / food pairings (**10 Qs** — `41–50`)

### Level 3: Hard — *Senior Bartender* (`beer-hard-01` to `beer-hard-50`) — 50 Qs
1. Tricky brewing process questions (**14 Qs** — `01–14`)
2. Tricky vegan & filtering/finings questions (**10 Qs** — `15–24`)
3. Deeper style nuances (**12 Qs** — `25–36`)
4. Brewery geography, stories & heritage (**14 Qs** — `37–50`)

### Level 4: Extreme — *Cellar & Sommelier Master* (`beer-extreme-01` to `beer-extreme-50`) — 50 Qs
1. Deep beer history, myths & brewery stories (**15 Qs** — `01–15`)
2. Advanced brewing chemistry & physics (**15 Qs** — `16–30`)
3. Tricky vegan, gluten & unfiltered edge cases (**10 Qs** — `31–40`)
4. Master cellar craft & rotating-brewery geography clusters (**10 Qs** — `41–50`)

### Answer Index (`correctIndex`) Distribution

| Level | `0` | `1` | `2` | `3` | Total |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Easy | 12 | 13 | 13 | 12 | **50** |
| Medium | 13 | 13 | 12 | 12 | **50** |
| Hard | 13 | 13 | 12 | 12 | **50** |
| Extreme | 12 | 13 | 13 | 12 | **50** |
| **Overall** | **50** | **52** | **50** | **48** | **200** |

---

## Full Mute Swan Venue Coverage Checklist

### Always-On Draught Beers (10/10)
- [x] **Guinness** (Irish dry stout, two-part pour, 70/30 N₂/CO₂ restrictor plate, vegan since 2017–2018)
- [x] **Estrella 0%** (brand-safe Spanish 0.0% alcohol-free draught lager; contains barley gluten)
- [x] **Mahou** (Spanish lager, 1890 Madrid *fábrica de hielo y cerveza* origin)
- [x] **Löwenbräu** (German Munich Helles lager, Munich "Big Six" Oktoberfest brewery)
- [x] **Peroni** (Italian Nastro Azzurro lager, 1963 / SS Rex 1933 Blue Riband)
- [x] **Asahi** (Japanese Super Dry rice/maize lager, 1987 *karakuchi* dry finish)
- [x] **Budvar** (*Budějovický Budvar*, Czech Republic, 300 m artesian water, Moravian malt, Saaz hops, 1895 vs. Anheuser-Busch)
- [x] **Camden Eazy** (London 5.0% hazy/unfiltered IPA, dry-hopped stone-fruit/citrus)
- [x] **Erdinger** (Bavarian Weissbier from Erding est. 1886, banana/clove yeast profile, *Flaschengärung* with *Speise*, rinse & swirl pour)
- [x] **St Austell House Bitter** (Cornwall, Walter Hicks est. 1851, HSD, cask-conditioned bitter)

### Always-On Draught Cider (1/1)
- [x] **Aspall** (Suffolk Cyder pressed since 1728 by Clement Chevallier; naturally gluten-free & vegan)

### Always-On Bottles (5/5 Lines + All 3 Rekorderlig Flavours)
- [x] **Peroni Gluten Free** (enzyme-treated barley/maize <20 ppm gluten, AIC-certified, vegan)
- [x] **Pacífico Clara** (Mexican pilsner-style lager founded 1900 in Mazatlán, Sinaloa)
- [x] **Guinness 0.0%** (cold-filtered dealcoholised stout, vegan, contains barley gluten)
- [x] **Adnams Ghost Ship 0.5%** (Southwold, Suffolk; 2018 cold reverse-osmosis dealcoholisation; Walberswick/Bell Inn legend; contains barley & rye)
- [x] **Rekorderlig** (Swedish fruit cider; vegan since 2019 gelatine removal; naturally gluten-free)
  - [x] **Strawberry-Lime**
  - [x] **Mango-Raspberry**
  - [x] **Passionfruit**

### Rotating Guest Breweries (20/20)
- [x] **Twickenham** — Twickenham, SW London (*Naked Ladies*, est. 2004, London's oldest surviving independent microbrewery)
- [x] **Sambrook's** — Wandsworth, SW London (*Wandle*, Ram Quarter historic 1533 Ram Brewery site)
- [x] **Hogs Back** — Tongham, Surrey (*TEA* — Traditional English Ale, 8.5-acre hop garden, Farnham White Bine)
- [x] **Dorking** — Capel near Dorking, Surrey (*DB One* best bitter, *Pilcrow* pale ale)
- [x] **DEYA** — Cheltenham, Gloucestershire (*Steady Rolling Man*, hazy NEIPA wave, biotransformation)
- [x] **Verdant** — Penryn (near Falmouth), Cornwall (*Lightbulb*, hazy pale/IPA wave, biotransformation)
- [x] **Siren** — Finchampstead, Berkshire (*Broken Dream* breakfast/milk stout with lactose)
- [x] **Bristol Beer Factory** — Bristol (*Independence*)
- [x] **Adnams** — Southwold, Suffolk (*Ghost Ship*, est. 1872, reverse osmosis)
- [x] **Timothy Taylor's** — Keighley, West Yorkshire (*Landlord*, Knowle Spring, 4× CAMRA Champion Beer of Britain)
- [x] **Wimbledon** — SW London (*Wimbledon Gold*, *Wimbledon Common*, *Quartermaine IPA*)
- [x] **Surrey Hills** — Dorking (Denbies Wine Estate), Surrey (*Shere Drop*)
- [x] **Tiny Rebel** — Newport, South Wales (*Clwb Tropica*, *Cwtch* — first Welsh CAMRA Champion Beer of Britain 2015)
- [x] **Oakham Ales** — Peterborough, Cambridgeshire (*Oakham Citra* — first UK 100% single-hop Citra beer, 2009)
- [x] **Thornbridge** — Bakewell (Thornbridge Hall), Derbyshire (*Jaipur* IPA, est. 2005)
- [x] **Arbor Ales** — Bristol (*Yakima Valley IPA*)
- [x] **The Park Brewery** — Kingston upon Thames, SW London (*Spankers IPA*, *Killcat Pale Ale*, inspired by Richmond Park)
- [x] **Burning Sky** — Firle, East Sussex (*Saison à la Provision*, coolship & oak-foudre mixed/spontaneous fermentation)
- [x] **Ilkley Brewery** — Ilkley, West Yorkshire (*Mary Jane*)
- [x] **Gun Brewery** — Chiddingly / Gun Hill (near Heathfield), East Sussex (*Scaramanga*, organic Weald spring water)

---

## Instructions for the Builder Chat

To integrate this 200-question bank into the live web app:

1. **Copy `beersQuestions.ts` into `src/data/`**:
   - Replace `src/data/beersQuestions.ts` with [`questionnaires/beers/beersQuestions.ts`](./beersQuestions.ts).
2. **Update the TypeScript import path** at the top of `src/data/beersQuestions.ts`:
   ```ts
   // Change from:
   import type { Question } from '../../src/types/quiz';
   // To:
   import type { Question } from '../types/quiz';
   ```
3. **Verify build & tests**:
   - Run `npm run build` (`tsc -b && vite build`) and `npm test` (`vitest run`) to confirm clean integration with `src/engine/quizEngine.ts` and `src/data/defaultQuestions.ts`.
4. **Optional JSON consumption**:
   - If using dynamic loading or an external CMS/manager import, [`beersQuestions.json`](./beersQuestions.json) contains the exact same 200 `Question` objects in order (`easy` → `medium` → `hard` → `extreme`).
