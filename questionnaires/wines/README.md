# The Mute Swan — Wines Quiz Bank (200 Questions)

A verified, zero-duplicate, 200-question staff training quiz bank tailored to **The Mute Swan** Berkmann wine list (54 wines across Red BTG, Red BTB, White BTG, White BTB, Rosé/Sparkling, and Sweet), structured to match [`src/types/quiz.ts`](../../src/types/quiz.ts) (`Question[]`) using all five native interactive question formats.

---

## Files in This Folder

| File | Purpose | Count |
| :--- | :--- | :---: |
| [`winesQuestions.ts`](./winesQuestions.ts) | Combined drop-in TypeScript module exporting `WINES_QUESTIONS: Question[]` (`easy` → `medium` → `hard` → `extreme`) | 200 |
| [`winesQuestions.json`](./winesQuestions.json) | Clean JSON array of all 200 `Question` objects | 200 |
| [`easy.ts`](./easy.ts) | Level 1 — Easy (*Bar Essentials*), exporting `WINES_EASY_QUESTIONS` | 50 |
| [`medium.ts`](./medium.ts) | Level 2 — Medium (*Confident Server*), exporting `WINES_MEDIUM_QUESTIONS` | 50 |
| [`hard.ts`](./hard.ts) | Level 3 — Hard (*Senior Bartender*), exporting `WINES_HARD_QUESTIONS` | 50 |
| [`extreme.ts`](./extreme.ts) | Level 4 — Extreme (*Cellar & Sommelier Master*), exporting `WINES_EXTREME_QUESTIONS` | 50 |

---

## Difficulty & 5-Theme Breakdown

Every difficulty level follows the exact same 5-theme structure (**50 questions per level**, **200 total**):

| # | Theme | Easy (`01–50`) | Medium (`01–50`) | Hard (`01–50`) | Extreme (`01–50`) | Total |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | Wine Basics, Service & By-the-Glass Menu (`01–10`) | 10 | 10 | 10 | 10 | **40** |
| 2 | Grape Varieties & Wine Identity (`11–21`) | 11 | 11 | 11 | 11 | **44** |
| 3 | Regions, Terroir & Producer Geography (`22–31`) | 10 | 10 | 10 | 10 | **40** |
| 4 | Label Understanding & Classifications (`32–41`) | 10 | 10 | 10 | 10 | **40** |
| 5 | Winemaking Processes & Styles (`42–50`) | 9 | 9 | 9 | 9 | **36** |
| | **Total** | **50** | **50** | **50** | **50** | **200** |

### Level Focus Summary
- **Level 1: Easy — *Bar Essentials*** (`wine-easy-01` to `wine-easy-50`): UK still wine measures (`125 / 175 / 250 ml`), `375 ml` half-bottle vs `750 ml` bottle, serving temperatures, `>10 mg/L` sulphites allergen, recognising all 10 BTG pours, core red vs white grape varieties, Mute Swan wine-list countries, plain-English label terms (*Vinho Verde*, *Rosato*, *Blanc de Pinot Noir*, *Organic*, *Cuvée*), and fermentation/skin-contact/oak/sparkling/sweet wine basics.
- **Level 2: Medium — *Confident Server*** (`wine-medium-01` to `wine-medium-50`): Guest recommendations and pub food pairings, decanting and chilling light reds, decoding place-named wines to grapes (Chablis/Saint-Aubin → Chardonnay, Fleurie → Gamay, Chinon → Cab Franc, Barbaresco → Nebbiolo, Chianti Classico/Morellino → Sangiovese, Rosso Conero → Montepulciano, Rioja Blanco → Viura, Ribera del Duero → Tempranillo, Pecorino grape vs cheese), regional producer mapping, Italian/French/Spanish classifications (*DOC/DOCG*, *AOC/IGP Pays d’Oc*, *1er Cru*, *Riserva*, *Classico*, *Crianza/Reserva*, *Sobre Lías*, *Cuvée 28+*, *Ed. 44*), and *Appassimento*, *Ripasso*, *Metodo Classico*, *Botrytis*, and unoaked vs oaked Chardonnay.
- **Level 3: Hard — *Senior Bartender*** (`wine-hard-01` to `wine-hard-50`): Wine faults (*TCA*, oxidation, screwcap reduction, *VA*), vegan fining traps (isinglass, egg albumen, casein vs bentonite), *Fresco di Masi* unfiltered profile, indigenous grapes (*Xinomavro*, *Negroamaro*, *Piquepoul*, *Vermentino*, *Albariño*, Dão *Encruzado/Bical/Malvasia Fina*, *Sémillon*, *Primitivo = Zinfandel = Tribidrag*), terroir drivers (Kimmeridgian limestone, *galets roulés*, Vosges rain shadow, Uco Valley UV/altitude, Constantia & Mornington maritime cooling, Bekaa Valley elevation), statutory ageing rules (Spain *Crianza* vs *Reserva*, *Barbaresco* 26 mo vs *Barolo* 38 mo, *Chianti Classico Riserva* 24 mo & *Gallo Nero*), *Charmes de Kirwan* Second Wine, *Vau Ligneau* climat, *Joel Gott 815* meaning, Côtes du Rhône Blanc blend rules, MLF, semi-carbonic maceration, *bâtonnage*/autolysis, and direct-press vs *saignée*.
- **Level 4: Extreme — *Cellar & Sommelier Master*** (`wine-extreme-01` to `wine-extreme-50`): Potassium bitartrate crystals, `375 ml` half-bottle oxygen physics, Saranex vs Saran-Tin screwcap OTR, Brix vs phenolic ripeness, serving temperature tannin physics, heritage field blends (*Ridge Geyserville*, *Oseleta* in *Brolo Campofiorin Oro*, *Château Ksara* blend, *Franciacorta DOCG* + *Erbamat*, *Châteauneuf-du-Pape* 18 cultivars), estate histories (*Ksara* 1857/1898, *Buena Vista* 1857 Haraszthy, *Kirwan* 1855 3ème Cru, *Buitenverwachting* 1769 Constantia split, *Muré* 12th-gen *Calcaires Jaunes*, *Antinori* portfolio vs independent *Umani Ronchi*, *Dog Point* 2002 founders), Spain DOCa vs DO, Franciacorta vs Trentodoc lees minimums, Burgundy 4-tier hierarchy, EU `>10 mg/L` SO₂ law, *Ca’ del Bosco* zero-oxygen disgorgement, Sauternes Ciron/Garonne mist + *sotolon*, Masi 1964 *Ripasso* / *appassimento* (`35–40%` loss), and anthocyanin vs seed-tannin extraction.

---

## Native 5-Type & Answer Distribution

| Level | `multiple-choice` | `odd-one-out` | `true-false` | `multi-select` | `match-pairs` | Total |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Easy | 24 | 7 | 7 | 6 | 6 | **50** |
| Medium | 24 | 7 | 7 | 6 | 6 | **50** |
| Hard | 24 | 7 | 7 | 6 | 6 | **50** |
| Extreme | 24 | 7 | 7 | 6 | 6 | **50** |
| **Overall** | **96** | **28** | **28** | **24** | **24** | **200** |

### Single-Select Index & True/False Balance

| Level | `multiple-choice` (`0 / 1 / 2 / 3`) | `odd-one-out` (`0 / 1 / 2 / 3`) | `true-false` (`true / false`) |
| :--- | :---: | :---: | :---: |
| Easy | `6 / 6 / 6 / 6` | `2 / 2 / 2 / 1` | `4 / 3` |
| Medium | `6 / 6 / 6 / 6` | `2 / 2 / 2 / 1` | `4 / 3` |
| Hard | `6 / 6 / 6 / 6` | `2 / 2 / 2 / 1` | `4 / 3` |
| Extreme | `6 / 6 / 6 / 6` | `2 / 2 / 2 / 1` | `3 / 4` |
| **Overall** | **`24 / 24 / 24 / 24`** | **`8 / 8 / 8 / 4`** | **`15 / 13`** |

---

## Complete 54-Wine Mute Swan Coverage Checklist

All 54 wines on The Mute Swan Berkmann wine list are explicitly covered across the 200 questions (with CSV typos corrected to `Chardonnay`, `Gewürztraminer`, and `Kooyong`):

### Red By the Glass (5/5)
- [x] **Tormaresca Nèprica Primitivo** (Puglia, Italy — Antinori; Primitivo/Zinfandel DNA link)
- [x] **Norton Finca La Colonia Malbec** (Mendoza, Argentina)
- [x] **Buitenverwachting Cabernet Sauvignon / Merlot** (Constantia, South Africa)
- [x] **Vistamonte Barbera** (Piedmont, Italy)
- [x] **Fresco di Masi** (Rosso Verona IGT, Veneto — organic, wild yeast, unfiltered, unoaked, vegan)

### Red By the Bottle (22/22)
- [x] **Château Ksara Le Prieuré Rouge** (Bekaa Valley, Lebanon — 1857 Jesuits, 1898 Roman caves, concrete vats)
- [x] **Thymiopoulos Xinomavro** (Naoussa, Greece — Mount Vermio, biodynamic, "acid black" Nebbiolo parallel)
- [x] **Umani Ronchi San Lorenzo Rosso Conero** (Marche, Italy — 100% Montepulciano, independent estate)
- [x] **Morellino di Scansano** (Maremma, Tuscany — coastal Sangiovese DOCG)
- [x] **Ridge Geyserville** (Alexander Valley, Sonoma, California — Zinfandel field blend)
- [x] **Georges Duboeuf Fleurie La Madone** (Beaujolais, France — Gamay, semi-carbonic maceration)
- [x] **Prunotto Barbaresco** (Piedmont, Italy — Nebbiolo DOCG, 26 mo ageing, Antinori)
- [x] **Diego Morra Nebbiolo** (Verduno, Piedmont, Italy)
- [x] **Buena Vista North Coast Pinot Noir** (California, USA — Count Agoston Haraszthy, est. 1857)
- [x] **Norton Lote Negro** (Uco Valley, Mendoza, Argentina — 60% Malbec / 40% Cabernet Franc)
- [x] **Masi Brolo Campofiorin Oro** (Veneto, Italy — double fermentation, Corvina/Rondinella/Oseleta)
- [x] **Villa Antinori Chianti Classico Riserva** (Tuscany, Italy — *Gallo Nero* DOCG, ≥80% Sangiovese, 24 mo)
- [x] **Fincas Valdemacuco Crianza** (Ribera del Duero DO, Spain — Nava de Roa 850–920 m, Tempranillo)
- [x] **Tollot-Beaut Savigny-lès-Beaune** (Côte de Beaune, Burgundy — Pinot Noir, Chorey/Savigny heritage)
- [x] **Joel Gott 815 Cabernet Sauvignon** (California, USA — named for daughter's 15 August birthday)
- [x] **Ferraton Châteauneuf-du-Pape Le Parvis** (Southern Rhône, France — *galets roulés*, 18 AOC cultivars)
- [x] **Masi Costasera Amarone Classico** (Valpolicella Classico DOCG, Veneto — *Appassimento* on *arele*)
- [x] **Henri de Villamont Bourgogne Pinot Noir Prestige** (Regional Bourgogne AOC, France)
- [x] **Charmes de Kirwan** (Margaux, Bordeaux — Second Wine of 1855 3ème Cru Classé Château Kirwan)
- [x] **Chinon Rouge** (Loire Valley, France — Cabernet Franc)
- [x] **Mánnara Syrah** (Sicily, Italy)
- [x] **Conde Valdemar Rioja Reserva** (Rioja DOCa, Spain — Tempranillo, 36 mo total ageing)

### White By the Glass (5/5)
- [x] **Arcano Sauvignon Blanc** (Chile)
- [x] **Badet Clément Viognier Pays d’Oc** (Languedoc, France — IGP Pays d’Oc)
- [x] **Buitenverwachting Sauvignon Blanc** (Constantia, South Africa)
- [x] **Picpoul** (Languedoc, France — Piquepoul Blanc "lip stinger")
- [x] **Weinhaus Riesling** (Germany)

### White By the Bottle (17/17)
- [x] **Hamelin Chablis 1er Cru Vau Ligneau** (Chablis, Burgundy — Kimmeridgian limestone, Left Bank of Serein, 100% steel)
- [x] **Ferraton Côtes du Rhône White** (Rhône, France — AOC Blanc ≥80% principal Rhône white grapes)
- [x] **Dog Point Chardonnay** (Marlborough, New Zealand — Sutherland & Healy 2002, wild yeast & oak lees)
- [x] **Impero Blanc de Pinot Noir** (Fattoria Mancini, Marche — still white from black Pinot Noir grapes)
- [x] **Antinori Castello della Sala Bramìto Chardonnay** (Umbria IGT, Italy — split steel + MLF barrique)
- [x] **Joel Gott Chardonnay** (California, USA)
- [x] **Umani Ronchi Pecorino Vellodoro** (Abruzzo/Marche, Italy — 100% indigenous Pecorino grape)
- [x] **Conde Valdemar Rioja Blanco** (Rioja DOCa, Spain — Viura/Macabeo led)
- [x] **Cap au Sud Chardonnay** (Pays d’Oc IGP, Languedoc, France)
- [x] **Casal Caeiro Albariño Sobre Lías** (Rías Baixas, Spain — lees-aged Albariño)
- [x] **Muré Riesling Calcaires Jaunes** (Alsace, France — biodynamic, Vosges rain shadow, Bajocian yellow limestone)
- [x] **Quinta da Lixa Vinho Verde** (Vinho Verde, Portugal — Anjos de Portugal, young/fresh style)
- [x] **Morandé Gewürztraminer** (Casablanca Valley, Chile — Humboldt Current Pacific cooling)
- [x] **Prunus Dão Branco** (Dão DOC, Portugal — Encruzado, Bical, Malvasia Fina, Cerceal Branco)
- [x] **Pala Vermentino Soprasole** (Sardinia, Italy — 100% Vermentino)
- [x] **Kooyong Pinot Gris** (Mornington Peninsula, Victoria, Australia)
- [x] **Saint-Aubin** (Côte de Beaune, Burgundy — Chardonnay, Village AOC)

### Rosé & Sparkling (3/3)
- [x] **Tormaresca Calafuria Negroamaro Rosato** (Puglia, Italy — direct-press Negroamaro rosé)
- [x] **Mezzacorona Rotari Cuvée 28+** (Trentodoc, Trentino — *Metodo Classico*, 28+ months on lees)
- [x] **Ca’ del Bosco Franciacorta Cuvée Prestige Ed. 44** (Franciacorta DOCG, Lombardy — zero-oxygen disgorgement, 44th edition)

### Sweet Wines (2/2)
- [x] **Buitenverwachting 1769 Muscat** (Constantia, South Africa — Muscat de Frontignan Noble Late Harvest, 1769 estate heritage)
- [x] **La Fleur d’Or Sauternes Half** (Sauternes, Bordeaux — 375 ml half-bottle, Sémillon, Ciron/Garonne *Botrytis cinerea*, *sotolon*)

---

## Verification & Quality Audit

- **Schema & TypeScript Validation:** Compiled cleanly with `npx tsc --noEmit` (`strict: true`) against `src/types/quiz.ts` across `easy.ts`, `medium.ts`, `hard.ts`, `extreme.ts`, and `winesQuestions.ts`.
- **JSON Parity:** Verified that `JSON.parse(winesQuestions.json)` matches `WINES_QUESTIONS` exported from `winesQuestions.ts` identically.
- **Deduplication & Spelling:** Audited all 200 questions for cross-level duplicates, UK English spelling (`flavour`, `colour`, `ageing`, `millilitres`, `sulphites`, `caramelised`), and corrected wine spellings (`Chardonnay`, `Gewürztraminer`, `Kooyong`).

---

## Instructions for the Builder Chat

To integrate this 200-question bank into the live web app:

1. **Copy `winesQuestions.ts` into `src/data/`**:
   - Place [`questionnaires/wines/winesQuestions.ts`](./winesQuestions.ts) at `src/data/winesQuestions.ts`.
2. **Update the TypeScript import path** at the top of `src/data/winesQuestions.ts`:
   ```ts
   // Change from:
   import type { Question } from '../../src/types/quiz';
   // To:
   import type { Question } from '../types/quiz';
   ```
3. **Wire into `src/data/defaultQuestions.ts`** (replacing placeholder Wines questions with `WINES_QUESTIONS`) and verify `npm run build` (`tsc -b && vite build`) and `npm test` (`vitest run`).
4. **Optional JSON consumption**:
   - [`winesQuestions.json`](./winesQuestions.json) contains the exact same 200 `Question` objects in order (`easy` → `medium` → `hard` → `extreme`).
