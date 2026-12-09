import type { Question } from '../../src/types/quiz';

export const WINES_HARD_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. Wine Basics, Service & By-the-Glass Menu (10 Qs: wine-hard-01 to 10)
  // =========================================================================
  {
    id: 'wine-hard-01',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'A guest returns a freshly opened bottle of Villa Antinori Chianti Classico Riserva saying the wine smells of damp cardboard and stripped-out fruit. What caused this fault, and can decanting fix it?',
    options: [
      'TCA cork taint; it is irreversible and requires a fresh bottle',
      'Mild volatile sulphur reduction; swirling in a decanter will blow it off',
      'Brettanomyces microbial spoilage; decanting for an hour opens the fruit',
      'Harmless potassium tartrate crystals; chilling deeper restores the fruit',
    ],
    correctIndex: 0,
    tip: 'TCA (2,4,6-trichloroanisole) forms when airborne fungi react with chlorophenols in cork bark or winery wood; even tiny concentrations permanently mute fruit and cannot be decanted away.',
  },
  {
    id: 'wine-hard-02',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'An open by-the-glass bottle of Badet Clément Viognier has turned deep amber-gold and smells flat, nutty, and of bruised apples without sharp vinegar notes. Which fault has occurred?',
    options: [
      'Volatile acidity from Acetobacter spoilage',
      'Lightstrike from UV bar-fridge exposure',
      'Premature or excessive oxidation',
      'Harmless tartrate crystals from cold storage',
    ],
    correctIndex: 2,
    tip: 'Excess oxygen contact degrades fresh stone-fruit aromatics into acetaldehyde (bruised apple, stale sherry) and browns the wine’s colour—always reseal and chill BTG whites promptly.',
  },
  {
    id: 'wine-hard-03',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Upon opening a screwcapped white such as Dog Point Chardonnay, you notice a pungent whiff of struck match or boiled egg. What is the likeliest cause, and what should you try before rejecting the bottle?',
    options: [
      'Elevated free sulphur dioxide; chill the bottle colder to mute it',
      'Volatile sulphur reduction; swirl or decant briefly to aerate it',
      'Early lightstrike spoilage; pour gently without swirling to spare it',
      'TCA cork taint from the cap liner; discard the bottle immediately',
    ],
    correctIndex: 1,
    tip: 'Mild reductive sulphur notes (hydrogen sulphide or struck-match flintiness) often clear cleanly with a vigorous swirl or short decant, unlike irreversible TCA cork taint.',
  },
  {
    id: 'wine-hard-04',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'A bottle of red wine smells sharply of nail polish remover and cider vinegar on the nose. Which microbial wine fault is responsible?',
    options: [
      'Tartrate crystal precipitation from cold cellaring',
      'Brettanomyces yeast producing earthy ethyl phenols',
      'Reductive mercaptans formed during long lees ageing',
      'Volatile acidity (VA) from Acetobacter bacteria',
    ],
    correctIndex: 3,
    tip: 'Acetic acid bacteria (Acetobacter) thrive when oxygen meets wine, producing acetic acid (vinegar) and ethyl acetate (nail polish remover); high levels mean the bottle is faulty.',
  },
  {
    id: 'wine-hard-05',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'A guest notices a slight natural cloudiness in their glass of Fresco di Masi, one of The Mute Swan’s by-the-glass reds. How should a senior bartender explain this?',
    options: [
      'It is deliberately unfiltered and unfined to preserve vibrant raw fruit',
      'It underwent unintended secondary malolactic fermentation in bottle',
      'Heat-driven protein instability occurred after warming on the bar',
      'It was blended with unfiltered Italian wheat beer yeast at bottling',
    ],
    correctIndex: 0,
    tip: 'Masi crafts the Fresco di Masi range by "subtraction"—unfiltered, wild-yeast fermented, unoaked, vegan-friendly, and bottled at a lower natural ABV (~9.5–11.5%) for vibrant freshness.',
  },
  {
    id: 'wine-hard-06',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: Because wine is fermented solely from grapes and yeast, every dry still wine on a pub list is automatically suitable for vegan guests.',
    correctAnswer: false,
    tip: 'False! Many producers clarify ("fine") wines using animal-derived agents—such as isinglass, egg albumen, gelatine, or casein—that settle out particulates before bottling.',
  },
  {
    id: 'wine-hard-07',
    type: 'multi-select',
    category: 'wines',
    level: 'hard',
    prompt:
      'Select ALL three traditional wine fining agents that make a wine UNSUITABLE for strict vegan guests (one option below is vegan-friendly):',
    options: [
      'Isinglass',
      'Bentonite',
      'Albumen',
      'Casein',
    ],
    correctIndices: [0, 2, 3],
    tip: 'Bentonite clay and pea protein are vegan-friendly fining options, whereas isinglass (fish), albumen (egg), casein (dairy), and gelatine are animal-derived.',
  },
  {
    id: 'wine-hard-08',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these wine observations are harmless or often improved with air/time, while ONE is an irreversible fault requiring a replacement bottle. Spot the irreversible fault:',
    options: [
      'Faint struck-match reduction on a young screwcap white',
      'Harmless potassium bitartrate crystals in a chilled bottle',
      'Musty damp-cardboard TCA cork taint in a newly opened red',
      'Tight, austere tannins in a newly opened young Barbaresco',
    ],
    correctIndex: 2,
    tip: 'Tartrates are harmless, young Barbaresco softens with decanting, and mild reduction often blows off with air—but TCA cork taint is permanent.',
  },
  {
    id: 'wine-hard-09',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: Fresco di Masi Rosso is fermented with wild yeasts, receives zero oak ageing, is left unfiltered without animal fining agents, and can be served slightly chilled.',
    correctAnswer: true,
    tip: 'True! Its bright Corvina-led cherry and pomegranate fruit, vegan-friendly handling, and naturally lower alcohol make it a superb slightly chilled pour.',
  },
  {
    id: 'wine-hard-10',
    type: 'match-pairs',
    category: 'wines',
    level: 'hard',
    prompt: 'Match each wine fault to its classic sensory signature at the bar:',
    pairs: [
      { left: 'TCA cork taint', right: 'Damp cardboard & muted fruit' },
      { left: 'Oxidation', right: 'Bruised apple, nutty & browned' },
      { left: 'Volatile acidity (VA)', right: 'Sharp vinegar & nail polish' },
    ],
    tip: 'Recognising each fault’s distinct aroma immediately helps you decide whether a bottle needs air or an instant replacement.',
  },

  // =========================================================================
  // 2. Grape Varieties & Wine Identity (11 Qs: wine-hard-11 to 21)
  // =========================================================================
  {
    id: 'wine-hard-11',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Tormaresca Nèprica Primitivo (Puglia) and the Zinfandel leading Ridge Geyserville (Sonoma) share a celebrated DNA link. What did genetic profiling prove about Primitivo and Zinfandel?',
    options: [
      'They are half-siblings sharing Sangiovese as their common parent grape',
      'Zinfandel is a natural offspring of Puglian Primitivo and Negroamaro',
      'Primitivo is actually red Pinot Noir renamed for southern Italian export',
      'They are genetically identical clones of Croatia’s ancient Tribidrag',
    ],
    correctIndex: 3,
    tip: 'DNA testing confirmed that Puglia’s Primitivo and California’s Zinfandel are the same variety—originally Croatia’s Tribidrag (Crljenak Kaštelanski)—though terroir gives each distinct expression.',
  },
  {
    id: 'wine-hard-12',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Thymiopoulos Naoussa showcases Xinomavro, whose Greek name translates as "acid black". Which noble Italian grape does it closely mirror in pale colour, high acidity, and firm tannins?',
    options: [
      'Sangiovese',
      'Nebbiolo',
      'Barbera',
      'Primitivo',
    ],
    correctIndex: 1,
    tip: 'Like Piedmont’s Nebbiolo, northern Greece’s Xinomavro pours deceptively pale ruby-garnet yet delivers gripping tannins, bracing acidity, and savoury tomato-leaf/cherry complexity.',
  },
  {
    id: 'wine-hard-13',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'The Languedoc white grape Piquepoul—bottled as Picpoul on The Mute Swan white list—translates from Occitan as "lip stinger". Why did it earn that nickname?',
    options: [
      'It develops high phenolic bitterness from late-harvest thick skins',
      'It is routinely bottled petillant with brisk dissolved carbonation',
      'It retains razor-sharp natural acidity even in hot Mediterranean sun',
      'It undergoes extended oak-chip maceration for woody astringency',
    ],
    correctIndex: 2,
    tip: 'Piquepoul Blanc’s electric, lip-tingling acidity and saline citrus freshness make Picpoul de Pinet a classic match for oysters and crisp seafood.',
  },
  {
    id: 'wine-hard-14',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'A guest asks how Kooyong Pinot Gris (Mornington Peninsula) differs stylistically from light, zesty northern Italian Pinot Grigio, given both use the exact same grape:',
    options: [
      'Riper fruit and barrel/lees texture make Pinot Gris richer and spicier',
      'Extended pink-skin maceration makes Pinot Gris darker and more tannic',
      'Appellation laws require Pinot Gris to retain 20+ g/L of residual sugar',
      'Pinot Gris is fortified with neutral spirit, unlike dry Pinot Grigio',
    ],
    correctIndex: 0,
    tip: 'Same grape, contrasting winemaking: Kooyong uses riper fruit, wild barrel fermentation, and lees texture for pear/spice depth, unlike brisk, steel-fermented Pinot Grigio.',
  },
  {
    id: 'wine-hard-15',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Which thin-skinned white grape forms around 80–90% of La Fleur d’Or Sauternes because its delicate skin is ideal for noble rot (Botrytis cinerea)?',
    options: [
      'Chenin Blanc',
      'Sémillon',
      'Sauvignon Blanc',
      'Chardonnay',
    ],
    correctIndex: 1,
    tip: 'Sémillon provides Sauternes with lush honeyed apricot body and marmalade depth, while a smaller splash of Sauvignon Blanc supplies brisk balancing acidity.',
  },
  {
    id: 'wine-hard-16',
    type: 'multi-select',
    category: 'wines',
    level: 'hard',
    prompt:
      'Select ALL three native Portuguese white grape varieties commonly blended in Dão Branco wines such as Prunus:',
    options: [
      'Encruzado',
      'Bical',
      'Malvasia Fina',
      'Sauvignon Blanc',
    ],
    correctIndices: [0, 1, 2],
    tip: 'Encruzado is the structured flagship white grape of Portugal’s mountainous Dão DOC, supported by crisp Bical and floral Malvasia Fina (often alongside Cerceal Branco).',
  },
  {
    id: 'wine-hard-17',
    type: 'multi-select',
    category: 'wines',
    level: 'hard',
    prompt:
      'Select ALL three traditional Valpolicella red grape varieties blended in Masi Costasera Amarone Classico:',
    options: [
      'Corvina',
      'Rondinella',
      'Molinara',
      'Nebbiolo',
    ],
    correctIndices: [0, 1, 2],
    tip: 'Corvina leads Amarone with cherry structure, supported by Rondinella (colour and herbs) and Molinara (freshness); Nebbiolo belongs to Piedmont.',
  },
  {
    id: 'wine-hard-18',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these Mute Swan wines showcase native Italian grape varieties, while ONE showcases a classic French Rhône grape grown in Italy. Spot the odd one out:',
    options: [
      'Mánnara Syrah',
      'Tormaresca Calafuria Negroamaro',
      'Pala Vermentino Soprasole',
      'Umani Ronchi Pecorino Vellodoro',
    ],
    correctIndex: 0,
    tip: 'Syrah originates in France’s Northern Rhône, whereas Negroamaro, Vermentino, and Pecorino are classic Italian varieties.',
  },
  {
    id: 'wine-hard-19',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these white wines on the list come from intensely aromatic floral, citrus, or stone-fruit varieties, whereas ONE is a classic restrained, chalky Burgundy Chardonnay. Spot the odd one out:',
    options: [
      'Morandé Gewürztraminer (Casablanca)',
      'Badet Clément Viognier Pays d’Oc',
      'Muré Riesling Calcaires Jaunes (Alsace)',
      'Hamelin Chablis 1er Cru Vau Ligneau',
    ],
    correctIndex: 3,
    tip: 'Gewürztraminer, Viognier, and Riesling are classic aromatic whites; Chablis is 100% Chardonnay prized for chalky mineral precision rather than grapey perfume.',
  },
  {
    id: 'wine-hard-20',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: Tormaresca Calafuria is a pale southern Italian rosato made from Puglia’s dark-skinned Negroamaro grape, while Pala Soprasole highlights coastal Sardinian Vermentino.',
    correctAnswer: true,
    tip: 'True! Negroamaro ("black bitter") makes vibrant, saline pink-grapefruit rosé when gently direct-pressed, and Sardinian Vermentino brings zesty citrus and Mediterranean herb salinity.',
  },
  {
    id: 'wine-hard-21',
    type: 'match-pairs',
    category: 'wines',
    level: 'hard',
    prompt: 'Match each Mute Swan bottle to its primary grape variety:',
    pairs: [
      { left: 'Ridge Geyserville', right: 'Zinfandel-led field blend' },
      { left: 'La Fleur d’Or Sauternes', right: 'Sémillon & Sauvignon Blanc' },
      { left: 'Thymiopoulos Naoussa', right: 'Xinomavro' },
    ],
    tip: 'Ridge Geyserville showcases old-vine Sonoma Zinfandel, Sauternes relies on botrytis-friendly Sémillon, and Naoussa is northern Greece’s Xinomavro capital.',
  },

  // =========================================================================
  // 3. Regions, Terroir & Producer Geography (10 Qs: wine-hard-22 to 31)
  // =========================================================================
  {
    id: 'wine-hard-22',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'What geological feature beneath vineyards such as Hamelin’s Chablis 1er Cru Vau Ligneau gives Chablis its hallmark flinty, oyster-shell salinity?',
    options: [
      'Portlandian chalk marl mixed with wind-blown river clay',
      'Decomposed pink granite bedrock like Beaujolais cru hills',
      'Black volcanic lava flows erupted during the last Ice Age',
      'Kimmeridgian limestone rich in fossilised marine shells',
    ],
    correctIndex: 3,
    tip: 'Chablis’s 150-million-year-old Kimmeridgian seabed limestone—rich in tiny fossilised Exogyra virgula shells—is famous for imparting taut, saline minerality.',
  },
  {
    id: 'wine-hard-23',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'How do the large, rounded quartzite cobbles called galets roulés shape the ripening of Grenache and Syrah in Ferraton Châteauneuf-du-Pape Le Parvis?',
    options: [
      'They reflect white chalk glare upward to speed early sugar build',
      'They trap deep morning river mist to cool vines before midday heat',
      'They store daytime heat and radiate warmth onto vines overnight',
      'They dissolve alkaline lime into skins to keep colour pale ruby',
    ],
    correctIndex: 2,
    tip: 'Galets roulés act like thermal storage heaters on Southern Rhône terraces, helping late-ripening Grenache and Mourvèdre reach full, spicy concentration.',
  },
  {
    id: 'wine-hard-24',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Despite sitting at a cool northern latitude, Alsace—home to Muré Riesling Calcaires Jaunes—is one of France’s driest and sunniest wine regions. Why?',
    options: [
      'Warm Foehn winds funnel directly north from the Mediterranean Sea',
      'The Vosges Mountains create a rain shadow blocking Atlantic fronts',
      'Wide Rhine River thermal mass deflects autumn clouds eastward',
      'Appellation rules mandate glass canopies over Grand Cru slopes',
    ],
    correctIndex: 1,
    tip: 'Because wet Atlantic clouds drop their rain on the western slopes of the Vosges, Alsace’s eastern foothills enjoy dry, sunny ripening and crisp diurnal coolness.',
  },
  {
    id: 'wine-hard-25',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'How does the high altitude (roughly 1,000–1,400 m) of Mendoza’s Uco Valley influence wines such as Norton Lote Negro despite Argentina’s sunny continental setting?',
    options: [
      'High UV thickens skins while cool Andean nights lock in acidity',
      'Thin mountain air dims sunlight, yielding pale, low-tannin reds',
      'Heavy Andean cloud cover delays ripening until late winter frost',
      'Cold Pacific sea fog triggers annual noble rot on Malbec bunches',
    ],
    correctIndex: 0,
    tip: 'High UV boosts anthocyanins and tannins in Malbec and Cabernet Franc skins, while dramatic day-to-night temperature drops keep Uco Valley reds fresh rather than jammy.',
  },
  {
    id: 'wine-hard-26',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Why can Lebanon’s Bekaa Valley produce poised, balanced reds like Château Ksara Le Prieuré Rouge at a sunny eastern Mediterranean latitude?',
    options: [
      'Coastal sea breezes sweep straight across low-lying valley floors',
      'Producers harvest grapes three weeks early to avoid heat spikes',
      'Vineyards sit at 1,000–1,300 m, bringing cool nights and snowmelt',
      'Fermentation tanks are packed with sea ice hauled from the coast',
    ],
    correctIndex: 2,
    tip: 'Shielded by the Mount Lebanon range at ~1,000 m+ elevation, Château Ksara’s vines enjoy long sunny days followed by crisp mountain nights.',
  },
  {
    id: 'wine-hard-27',
    type: 'multi-select',
    category: 'wines',
    level: 'hard',
    prompt:
      'Select BOTH New World cool-climate wine regions on The Mute Swan list whose freshness relies primarily on nearby ocean bays and sea breezes:',
    options: [
      'Constantia, South Africa (Buitenverwachting)',
      'Uco Valley, Mendoza, Argentina (Norton Lote Negro)',
      'Mornington Peninsula, Victoria, Australia (Kooyong)',
      'Alexander Valley, Sonoma, California (Ridge Geyserville)',
    ],
    correctIndices: [0, 2],
    tip: 'Constantia is cooled by False Bay and Atlantic breezes (the "Cape Doctor"), while Mornington Peninsula is surrounded on three sides by Port Phillip Bay, Western Port, and Bass Strait.',
  },
  {
    id: 'wine-hard-28',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these Mute Swan wines owe their crisp acidity primarily to coastal maritime cooling, whereas ONE relies on high inland mountain-plateau altitude (~850–920 m). Spot the mountain-altitude wine:',
    options: [
      'Pala Vermentino Soprasole (Sardinia)',
      'Fincas Valdemacuco Crianza (Ribera del Duero)',
      'Casal Caeiro Albariño Sobre Lías (Rías Baixas)',
      'Buitenverwachting Sauvignon Blanc (Constantia)',
    ],
    correctIndex: 1,
    tip: 'Ribera del Duero sits high inland on Spain’s Castilian plateau (Nava de Roa at 850–920 m), whereas Sardinia, Rías Baixas, and Constantia are cooled by the sea.',
  },
  {
    id: 'wine-hard-29',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: Both Antinori Bramìto Chardonnay and Fattoria Mancini Impero Blanc de Pinot Noir are produced in Piedmont in north-west Italy.',
    correctAnswer: false,
    tip: 'False! Antinori Bramìto is made at Castello della Sala in Umbria (central Italy), while Impero Blanc de Pinot Noir comes from Monte San Bartolo on the Marche coast.',
  },
  {
    id: 'wine-hard-30',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: Morandé Gewürztraminer thrives in Chile’s Casablanca Valley because cold Humboldt Current Pacific fog and afternoon sea breezes slow ripening and lock in rose-petal and lychee aromatics.',
    correctAnswer: true,
    tip: 'True! Casablanca Valley is a classic coastal Chilean cool-climate corridor where Pacific cooling preserves delicate aromatics and crisp acidity.',
  },
  {
    id: 'wine-hard-31',
    type: 'match-pairs',
    category: 'wines',
    level: 'hard',
    prompt: 'Match each Mute Swan estate to its signature wine region and country:',
    pairs: [
      { left: 'Château Ksara', right: 'Bekaa Valley, Lebanon' },
      { left: 'Buitenverwachting', right: 'Constantia, South Africa' },
      { left: 'Dog Point', right: 'Marlborough, New Zealand' },
    ],
    tip: 'Connecting these flagship estates directly to their valleys and countries makes tableside recommendations effortless.',
  },

  // =========================================================================
  // 4. Label Understanding & Classifications (10 Qs: wine-hard-32 to 41)
  // =========================================================================
  {
    id: 'wine-hard-32',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Comparing Fincas Valdemacuco Crianza (Ribera del Duero DO) with Conde Valdemar Reserva (Rioja DOCa), how do their Spanish legal minimum ageing periods compare?',
    options: [
      'Crianza needs 6 months in oak (24 total); Reserva needs 18 (36 total)',
      'Both require 36 months total, with Reserva spending 24 months in oak',
      'Crianza is legally unoaked; Reserva needs 36 months in American oak',
      'Both need 12 months in oak; Reserva needs 36 total vs 24 for Crianza',
    ],
    correctIndex: 3,
    tip: 'Red Ribera del Duero Crianza = 24 months total (min 12 in oak); red Rioja Reserva = 36 months total (min 12 in oak + at least 6 in bottle).',
  },
  {
    id: 'wine-hard-33',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Prunotto Barbaresco and Barolo DOCG are both 100% Nebbiolo from Piedmont. Why can Barbaresco legally be released a full year earlier than Barolo?',
    options: [
      'Barbaresco ages 24 months (12 in wood) vs Barolo’s 36 months (24 in wood)',
      'Barbaresco ages 26 months (9 in wood) vs Barolo’s 38 months (18 in wood)',
      'Barbaresco uses smaller barriques by law, halving its mandatory bottle age',
      'Barbaresco is pressed as a white wine without extended red skin contact',
    ],
    correctIndex: 1,
    tip: 'Standard Barbaresco DOCG ages 26 months (9 in wood) from November 1st of harvest year; Barolo DOCG ages 38 months (18 in wood) to tame its heavier tannins.',
  },
  {
    id: 'wine-hard-34',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'On Villa Antinori Chianti Classico Riserva, what do the Gallo Nero (Black Rooster) seal and "Riserva" tier legally confirm?',
    options: [
      'Chianti Classico DOCG (80%+ Sangiovese) aged 24 months, 3 in bottle',
      'Chianti Classico DOCG (100% Sangiovese) aged 30 months from one site',
      'Historic Tuscan DOCG red aged 36 months in Slavonian oak plus bottle',
      'Sweet late-harvest Tuscan red blended with 15% white Malvasia grapes',
    ],
    correctIndex: 0,
    tip: 'The Gallo Nero emblem identifies Chianti Classico DOCG (where white grapes are banned); Riserva mandates 24 months minimum ageing (min 3 in bottle) and ≥12.5% ABV.',
  },
  {
    id: 'wine-hard-35',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'On our Bordeaux list, what does the name "Charmes de Kirwan" indicate about its relationship to Margaux 1855 Third Growth Château Kirwan?',
    options: [
      'A single-parcel luxury cuvée aged longer than the estate Grand Vin',
      'A négociant brand blended from neighbouring Margaux cooperatives',
      'Château Kirwan’s official Second Wine, made for earlier drinking',
      'Château Kirwan’s botrytised sweet white from nearby Sauternes',
    ],
    correctIndex: 2,
    tip: 'Top Bordeaux estates create Second Wines like Charmes de Kirwan (introduced 1993, slightly higher Merlot share) so the Grand Vin stays strictly selected while offering approachable Margaux elegance sooner.',
  },
  {
    id: 'wine-hard-36',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'On the label "Hamelin Chablis 1er Cru Vau Ligneau", what does "Vau Ligneau" specifically identify?',
    options: [
      'A reserve blend sourced across all seven Chablis Grand Cru hills',
      'The Chablis village commune where the Hamelin winery is cellared',
      'A statutory sweetness tier showing 12–17 g/L of residual sugar',
      'A named Premier Cru vineyard climat on the Serein’s Left Bank',
    ],
    correctIndex: 3,
    tip: 'In Burgundy and Chablis, a named Premier Cru like Vau Ligneau (in Beine on the Serein’s Left Bank) denotes a single classified vineyard climat, famed here for taut citrus and chalky poise.',
  },
  {
    id: 'wine-hard-37',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: The "815" on Joel Gott 815 Cabernet Sauvignon indicates that the wine is legally matured for 815 days in new American oak.',
    correctAnswer: false,
    tip: 'False! "815" honours August 15th (8/15), the birthday of Joel Gott’s firstborn daughter, which coincided with his inaugural grape harvest.',
  },
  {
    id: 'wine-hard-38',
    type: 'multi-select',
    category: 'wines',
    level: 'hard',
    prompt:
      'Under Côtes du Rhône AOC rules, white blends like Ferraton Côtes du Rhône Blanc must combine at least two grapes with ≥80% from six principal varieties. Select ALL three principal white Rhône grapes below:',
    options: [
      'Grenache Blanc',
      'Clairette',
      'Marsanne',
      'Chardonnay',
    ],
    correctIndices: [0, 1, 2],
    tip: 'The six principal Côtes du Rhône Blanc grapes are Grenache Blanc, Clairette, Marsanne, Roussanne, Bourboulenc, and Viognier (Ferraton’s Samorëns Blanc focuses on Grenache Blanc and Clairette); Chardonnay is not permitted.',
  },
  {
    id: 'wine-hard-39',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these Mute Swan red wines are 100% single-varietal wines, while ONE is a classic Bordeaux-style blend. Spot the blend:',
    options: [
      'Prunotto Barbaresco',
      'Tollot-Beaut Savigny-lès-Beaune',
      'Charmes de Kirwan',
      'Vistamonte Barbera',
    ],
    correctIndex: 2,
    tip: 'Charmes de Kirwan (Margaux) is a classic Left Bank Cabernet Sauvignon/Merlot blend; Barbaresco (Nebbiolo), Savigny-lès-Beaune (Pinot Noir), and Barbera are single-grape reds.',
  },
  {
    id: 'wine-hard-40',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these Burgundy bottles sit at Village or Premier Cru level, while ONE sits at the broader Regional tier. Spot the Regional wine:',
    options: [
      'Savigny-lès-Beaune (Tollot-Beaut)',
      'Bourgogne Pinot Noir (Villamont)',
      'Chablis 1er Cru Vau Ligneau (Hamelin)',
      'Saint-Aubin Blanc (Chardonnay)',
    ],
    correctIndex: 1,
    tip: 'Savigny-lès-Beaune and Saint-Aubin are Côte de Beaune Village appellations, and Vau Ligneau is a Chablis 1er Cru; "Bourgogne" denotes the regional tier.',
  },
  {
    id: 'wine-hard-41',
    type: 'match-pairs',
    category: 'wines',
    level: 'hard',
    prompt: 'Match each wine label term to its meaning at the table:',
    pairs: [
      { left: 'Gallo Nero (Black Rooster)', right: 'Chianti Classico DOCG heritage seal' },
      { left: 'Second Wine (e.g. Charmes de Kirwan)', right: 'Approachable sister wine of a top château' },
      { left: '1er Cru Climat (e.g. Vau Ligneau)', right: 'Classified hillside vineyard in Burgundy' },
    ],
    tip: 'Decoding these heritage terms lets you explain pedigree and value confidently to curious guests.',
  },

  // =========================================================================
  // 5. Winemaking Processes & Styles (9 Qs: wine-hard-42 to 50)
  // =========================================================================
  {
    id: 'wine-hard-42',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'How does malolactic fermentation (MLF)—used selectively in the oak-fermented portion of Antinori Bramìto Chardonnay—transform a wine compared with non-MLF whites like Picpoul?',
    options: [
      'Wild yeast converts tartaric acid into glycerol for fuller palate weight',
      'Bacteria soften crisp apple-like acid into creamy smoothness',
      'Extended barrel lees contact strips sharp citric acid and boosts oak spice',
      'Prolonged grape-skin contact turns white juice amber with firm seed tannin',
    ],
    correctIndex: 1,
    tip: 'Antinori splits Bramìto: the barrique lot goes through MLF for creamy richness, while the stainless-steel lot skips MLF to retain crisp citrus drive.',
  },
  {
    id: 'wine-hard-43',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Why does semi-carbonic maceration give Gamay in Georges Duboeuf Fleurie "La Madone" such vivid red-berry and floral aromatics with silky, low tannins?',
    options: [
      'Whole berries ferment under CO₂, lifting esters while keeping tannins low',
      'Crushed must is cold-soaked at 4°C before hot cultured-yeast fermentation',
      'Early saignée pressing removes half the skins mid-ferment to cut tannin',
      'Grapes are dried on straw racks for 100 days before new-oak fermentation',
    ],
    correctIndex: 0,
    tip: 'Intracellular fermentation inside intact berries creates fragrant strawberry/peony esters and keeps harsh seed tannins out—making Fleurie wonderfully food-friendly and great lightly chilled.',
  },
  {
    id: 'wine-hard-44',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'During 5–6 months of sobre lías ageing in Casal Caeiro Albariño—or bâtonnage in white Burgundy like Saint-Aubin—how does yeast autolysis change the wine?',
    options: [
      'Live yeast metabolises residual malic acid into rich buttery diacetyl notes',
      'Settled yeast absorbs harsh tannins while lifting crisp green-apple acidity',
      'Spent yeast cells turn the white wine pale pink by releasing red pigments',
      'Spent yeast breaks down, adding creamy texture and savoury depth',
    ],
    correctIndex: 3,
    tip: 'Yeast autolysis ("self-digestion") adds silkiness and bready complexity without relying on sweet oak; stirring the lees (bâtonnage) accelerates this textural gain.',
  },
  {
    id: 'wine-hard-45',
    type: 'multiple-choice',
    category: 'wines',
    level: 'hard',
    prompt:
      'Tormaresca Calafuria Negroamaro Rosato is made via the direct-press method rather than saignée. How do those two rosé techniques differ?',
    options: [
      'Direct press macerates skins for 48 hours first; saignée presses whole clusters fast',
      'Direct press ferments free-run juice in oak; saignée blends light red into white wine',
      'Direct press crushes dedicated grapes immediately; saignée bleeds off red-vat juice',
      'Direct press needs Botrytis noble rot; saignée freezes red berries before crushing',
    ],
    correctIndex: 2,
    tip: 'Direct pressing grapes picked specifically for rosé (like Calafuria) yields delicate coral colour, high acidity, and bright grapefruit/peach freshness rather than heavy extracted tannins.',
  },
  {
    id: 'wine-hard-46',
    type: 'true-false',
    category: 'wines',
    level: 'hard',
    prompt:
      'True or False: Dog Point Chardonnay is fermented with wild (indigenous) yeasts in French oak barrels—yielding complex struck-match, flint, and nutty depth rather than simple cultured-yeast fruit.',
    correctAnswer: true,
    tip: 'True! Wild yeast fermentation plus around 18 months on full lees in mostly older French oak (only ~10% new) gives Dog Point its benchmark savoury Marlborough signature.',
  },
  {
    id: 'wine-hard-47',
    type: 'odd-one-out',
    category: 'wines',
    level: 'hard',
    prompt:
      'Three of these white wines avoid oak ageing and malolactic fermentation to preserve brisk, linear citrus purity, whereas ONE uses barrel fermentation, MLF, and 18 months on lees for rich savoury texture. Spot the barrel-and-MLF white:',
    options: [
      'Dog Point Chardonnay (Marlborough)',
      'Ferraton Côtes du Rhône Blanc (Samorëns)',
      'Quinta da Lixa Vinho Verde',
      'Picpoul (Languedoc)',
    ],
    correctIndex: 0,
    tip: 'Ferraton’s Samorëns Blanc, Vinho Verde, and Picpoul are raised in inert tanks without MLF to stay razor-fresh; Dog Point Chardonnay embraces barrel ferment, MLF, and extended lees ageing.',
  },
  {
    id: 'wine-hard-48',
    type: 'multi-select',
    category: 'wines',
    level: 'hard',
    prompt:
      'Select BOTH sweet wines on The Mute Swan list that owe their honeyed concentration to Botrytis cinerea (Noble Rot) dehydrating late-harvested grapes on the vine:',
    options: [
      'Buitenverwachting 1769 Muscat (Constantia)',
      'Masi Costasera Amarone Classico (Veneto)',
      'La Fleur d’Or Sauternes Half (Bordeaux)',
      'Ca’ del Bosco Franciacorta Cuvée Prestige Ed. 44',
    ],
    correctIndices: [0, 2],
    tip: 'Both Buitenverwachting 1769 (Noble Late Harvest Muscat de Frontignan) and La Fleur d’Or Sauternes rely on vineyard Botrytis; Amarone dries grapes indoors off the vine and ferments dry.',
  },
  {
    id: 'wine-hard-49',
    type: 'match-pairs',
    category: 'wines',
    level: 'hard',
    prompt: 'Match each winemaking process to its signature effect on the finished wine:',
    pairs: [
      { left: 'Malolactic fermentation (MLF)', right: 'Soft lactic texture & buttery diacetyl' },
      { left: 'Semi-carbonic maceration', right: 'Vibrant berry esters & silky low tannins' },
      { left: 'Yeast autolysis (sobre lías)', right: 'Creamy mid-palate & savoury depth' },
    ],
    tip: 'Understanding how acid conversion, whole-berry fermentation, and lees breakdown shape texture lets you predict a bottle’s style from its tech sheet.',
  },
  {
    id: 'wine-hard-50',
    type: 'match-pairs',
    category: 'wines',
    level: 'hard',
    prompt: 'Match each Mute Swan wine to its defining production method:',
    pairs: [
      { left: 'Dog Point Chardonnay', right: 'Wild yeast + 18-month oak barrel lees' },
      { left: 'Tormaresca Calafuria Rosato', right: 'Direct-press Negroamaro in stainless steel' },
      { left: 'Antinori Bramìto della Sala', right: 'Split steel (no MLF) + barrique (MLF) blend' },
    ],
    tip: 'Three contrasting modern cellar approaches that explain why each wine tastes distinct in the glass.',
  },
];
