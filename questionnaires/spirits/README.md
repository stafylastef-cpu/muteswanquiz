# The Mute Swan — Spirits Quiz Bank (320 Questions)

A verified, zero-duplicate, zero-cocktail, 320-question staff training quiz bank for **The Mute Swan** pub bar team, structured to match [`src/types/quiz.ts`](../../src/types/quiz.ts) (`Question[]`).

---

## Files in This Folder

| File | Purpose | Count |
| :--- | :--- | :---: |
| [`spiritsQuestions.ts`](./spiritsQuestions.ts) | Combined drop-in TypeScript module exporting `SPIRITS_QUESTIONS: Question[]` (`easy` → `medium` → `hard` → `extreme`) | 320 |
| [`spiritsQuestions.json`](./spiritsQuestions.json) | Clean JSON array of all 320 `Question` objects | 320 |
| [`easy.ts`](./easy.ts) | Level 1 — Easy (*Bar Essentials*), exporting `SPIRITS_EASY_QUESTIONS` | 80 |
| [`medium.ts`](./medium.ts) | Level 2 — Medium (*Confident Server*), exporting `SPIRITS_MEDIUM_QUESTIONS` | 80 |
| [`hard.ts`](./hard.ts) | Level 3 — Hard (*Senior Bartender*), exporting `SPIRITS_HARD_QUESTIONS` | 80 |
| [`extreme.ts`](./extreme.ts) | Level 4 — Extreme (*Cellar & Sommelier Master*), exporting `SPIRITS_EXTREME_QUESTIONS` | 80 |

---

## Difficulty & 9-Category Breakdown

Every difficulty level follows the exact same 9-category structure (**80 questions per level**, **320 total**):

| # | Category | Easy (`01–80`) | Medium (`01–80`) | Hard (`01–80`) | Extreme (`01–80`) | Total |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | Vodka & Distillation Foundations (`01–06`) | 6 | 6 | 6 | 6 | **24** |
| 2 | Gin (`07–17`) | 11 | 11 | 11 | 11 | **44** |
| 3 | Scotch Whisky (`18–28`) | 11 | 11 | 11 | 11 | **44** |
| 4 | Bourbon, Rye Whiskey & Jack Daniel's (`29–38`) | 10 | 10 | 10 | 10 | **40** |
| 5 | Japanese Whisky (`39–44`) | 6 | 6 | 6 | 6 | **24** |
| 6 | Rum (`45–54`) | 10 | 10 | 10 | 10 | **40** |
| 7 | Tequila (& Mezcal Contrast) (`55–60`) | 6 | 6 | 6 | 6 | **24** |
| 8 | Brandies & Cognac (`61–69`) | 9 | 9 | 9 | 9 | **36** |
| 9 | Liqueurs, Aperitifs & Martini Vermouths (`70–80`) | 11 | 11 | 11 | 11 | **44** |
| | **Total** | **80** | **80** | **80** | **80** | **320** |

### Level Focus Summary
- **Level 1: Easy — *Bar Essentials*** (`spirit-easy-01` to `spirit-easy-80`): Core definitions, raw materials, countries/regions of origin, entry-level style names and label tiers, Baileys dairy allergen, UK 25 ml / 50 ml measures, and chilling opened Martini vermouth.
- **Level 2: Medium — *Confident Server*** (`spirit-medium-01` to `spirit-medium-80`): Flavour and texture identification from labels and regions, style-to-style comparisons, production differences, and guest recommendations.
- **Level 3: Hard — *Senior Bartender*** (`spirit-hard-01` to `spirit-hard-80`): UK/EU/US/Mexican/Japanese legal thresholds, label traps (Solera rum ages, Canadian "Rye", NAS, Mixto, 35% ABV whiskey specialties), still/filtration physics, allergen nuances, and heritage stories.
- **Level 4: Extreme — *Cellar & Sommelier Master*** (`spirit-extreme-01` to `spirit-extreme-80`): Azeotrope and cut-point distillation chemistry, ester/lactone wood science, EU Reg 2019/787 & Vermouth di Torino PGI statutory clauses, historic acts and stills, and colligative/emulsion physics.

### Answer Index (`correctIndex`) Distribution

| Level | `0` | `1` | `2` | `3` | Total |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Easy | 20 | 20 | 20 | 20 | **80** |
| Medium | 20 | 20 | 20 | 20 | **80** |
| Hard | 20 | 20 | 20 | 20 | **80** |
| Extreme | 20 | 20 | 20 | 20 | **80** |
| **Overall** | **80** | **80** | **80** | **80** | **320** |

---

## Verification & Zero-Cocktail Confirmation

- **Strict Zero-Cocktail Audit:** Programmatically audited across all 320 prompts, 1,280 options, and 320 tips. Zero cocktail recipes, cocktail names, cocktail garnishes, or mixology steps appear anywhere in the bank. Every occurrence of `"Martini"` refers strictly to **Martini & Rossi vermouth** (Rosso, Bianco, Extra Dry, Rosato, Fiero, Riserva Speciale Rubino & Ambrato).
- **Schema & TypeScript Validation:** Compiled cleanly with `tsc --noEmit` (`strict: true`) against `src/types/quiz.ts`, and verified that `JSON.parse(spiritsQuestions.json)` matches `SPIRITS_QUESTIONS` from `spiritsQuestions.ts` identically.
- **UK English & Deduplication:** Verified UK English spelling (`flavour`, `colour`, `ageing`, `millilitres`, `caramelised`, `glycerine`) alongside regional `whisky` (Scotch, Japanese, Canadian) vs `whiskey` (American Bourbon/Rye/Jack Daniel's, Irish), and cross-level deduplication across all 320 questions.

---

## Full Spirit, Brand & Liqueur Coverage Checklist

- [x] **Vodka & Distillation Foundations:** Column stripping vs rectification, azeotrope (~95.6% by weight), EU 96% vs US 95% ABV, wheat/rye/potato/grape (Absolut, Belvedere, Chopin, Grey Goose, Stolichnaya, Ketel One, Cîroc), Polska Wódka GI, charcoal & chill filtration, EU 8 g/L vs US 2 g/L + citric acid, UK 25 ml / 50 ml measures.
- [x] **Gin:** Juniper mandate, core botanicals (coriander, citrus peel, angelica, orris root), Dutch Genever heritage, 1751 Gin Act, London Dry (0.1 g/L sugar cap, 5 g/hL methanol, ≥70% distillate ABV), Distilled Gin, Compound Gin, Plymouth Gin (Black Friars 1793, 2015 PGI lapse), Sloe Gin (≥25% ABV), Old Tom ("Puss and Mew"), Navy Strength (57.15% ABV / 100° Sikes), Carterhead vapour infusion vs pot steeping, one-shot vs multi-shot, louching.
- [x] **Scotch Whisky:** 2009 Regulations (3 years oak ≤700L in Scotland, ≥40% ABV), Single Malt, Blended Malt, Blended Scotch, Single Grain, all 5 regions (**Speyside**, **Highlands**, **Islay**, **Lowlands**, **Campbeltown** — Springbank/Glen Scotia/Glengyle), ex-Bourbon/Sherry (Oloroso, PX, Fino)/Port/Rum/2019 cask finishes, 1990 Paxarete ban, E150a, NCF "Scotch Mist", copper sulphur reaction, worm tubs, Loch Lomond straight-neck stills.
- [x] **Bourbon, Rye Whiskey & Jack Daniel's:** ≥51% corn, new charred oak (#4 alligator char), ≤160 proof distillation, ≤125 proof entry, Straight (2yr/4yr rule), Wheated vs High-Rye mashbills, Bottled-in-Bond Act 1897, sour mash backset, rickhouse stratification, Straight Rye (≥51% rye, 95/5 Indiana vs 51–53% Kentucky) vs Canadian "Rye" trap, Jack Daniel's (Lynchburg/Moore County paradox, Lincoln County Process, Nearest Green, Old No. 7 80/12/8, Gentleman Jack, Single Barrel Select, 35% ABV Honey/Fire specialty trap).
- [x] **Japanese Whisky:** Masataka Taketsuru & Shinjiro Torii, Yamazaki (1923), Hakushu, Hibiki, Nikka (Yoichi coal-fired stills, Miyagikyo, Coffey stills), *Mizunara* oak (*Quercus mongolica*, *trans*-oak lactones), in-house still diversity, Liquor Tax Act 10% loophole vs JSLMA 2021/April 2024 mandatory standards.
- [x] **Rum:** Sugarcane molasses vs fresh juice (*vesou*), White/Gold/Dark/Spiced/Overproof/Navy (Black Tot Day 1970), Jamaica pot-still *dunder*/muck esters (ethyl acetate, ethyl butyrate), Martinique AOC Rhum Agricole (1 Jan–31 Aug, ≥14° Brix, Savalle column 65–75% ABV, VO/VSOP/XO), Guyana Diamond Distillery wooden heritage stills (Port Mourant, Versailles, Enmore), Barbados (Mount Gay, Foursquare), Puerto Rico vs Cuba DOP, Solera age-statement trap, tropical vs continental angel's share, Luca Gargano classification, EU 20 g/L sugar cap.
- [x] **Tequila (& Mezcal Contrast):** Blue Weber agave, Jalisco + 5 DOT states, CRT & NOM-006, Blanco/Reposado/Añejo/Extra Añejo/Cristalino, 100% de Agave vs Mixto, Highlands (*Los Altos*) vs Lowlands (*El Valle*), *coa de jima*, *hornos* + *tahona* vs diffuser hydrolysis, *abocantes* (≤1% by weight), Mezcal NOM-070 contrast.
- [x] **Brandies & Cognac:** *Alambic charentais* (*brouillis* & *bonne chauffe* *sur lie*), 6 crus & Fine Champagne (≥50% Grande Champagne), Ugni Blanc, VS (2yr)/VSOP (4yr)/Napoléon (6yr)/XO (10yr)/XXO (14yr), *rancio*, *Paradis* *dame-jeannes*, *petites eaux*, Armagnac (*alambic armagnacais*, 3 sub-regions), Calvados (Pays d'Auge vs Domfrontais), Brandy de Jerez (Solera tiers, *holandas* vs *aguardientes*), Grappa, Peruvian/Chilean Pisco.
- [x] **Liqueurs, Aperitifs & Martini Vermouths:** **The King's Ginger** (1903 Berry Bros. & Rudd / Dr. Giles / King Edward VII Daimler story, 41% historic vs 29.9% modern UK ABV), **Sambuca** (star anise, elderberry, *con la mosca*, EU ≥38% ABV & ≥350 g/L sugar, *trans*-anethole ouzo effect), **Limoncello** (yellow flavedo zest vs bitter pith, -18°C freezer freezing-point depression), **Campari** (vs Aperol, 2006 cochineal removal / vegan status, global ABV tax brackets), **Martini vermouths** (Rosso, Bianco, Extra Dry, Rosato, Fiero, Riserva Speciale Rubino & Ambrato, Vermouth di Torino PGI, oxidation & fridge storage), plus **Cointreau**, **Grand Marnier**, **Baileys** (dairy allergen & homogenisation), **Disaronno Amaretto** (apricot kernel nuance), **Frangelico**, **Chartreuse** (Green 55% vs Yellow 43%, chlorophyll, V.E.P.), **Bénédictine D.O.M.** (1863 Alexandre Le Grand), **Drambuie**, **Tia Maria** vs **Kahlúa**, **Chambord**, **St-Germain**, **Midori**, **Licor 43**, **Luxardo Maraschino**, **Jägermeister**, **Malibu** (21% ABV liqueur classification), and EU Reg 2019/787 liqueur/*Crème* sugar floors.

---

## Instructions for the Builder Chat

To integrate this 320-question bank into the live web app:

1. **Copy `spiritsQuestions.ts` into `src/data/`**:
   - Place [`questionnaires/spirits/spiritsQuestions.ts`](./spiritsQuestions.ts) at `src/data/spiritsQuestions.ts`.
2. **Update the TypeScript import path** at the top of `src/data/spiritsQuestions.ts`:
   ```ts
   // Change from:
   import type { Question } from '../../src/types/quiz';
   // To:
   import type { Question } from '../types/quiz';
   ```
3. **Wire into `src/data/defaultQuestions.ts`** (replacing placeholder Spirits questions with `SPIRITS_QUESTIONS`) and verify `npm run build` (`tsc -b && vite build`) and `npm test` (`vitest run`).
4. **Optional JSON consumption**:
   - [`spiritsQuestions.json`](./spiritsQuestions.json) contains the exact same 320 `Question` objects in order (`easy` → `medium` → `hard` → `extreme`).
