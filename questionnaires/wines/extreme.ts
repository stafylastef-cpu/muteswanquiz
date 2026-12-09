import type { Question } from '../../src/types/quiz';

export const WINES_EXTREME_QUESTIONS: Question[] = [
  // ===================== 1. WINE BASICS, SERVICE & BY-THE-GLASS MENU (10) =====================
  {
    id: 'wine-extreme-01',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'What causes the harmless, translucent "wine diamonds" occasionally seen on the cork or bottom of a chilled bottle like Hamelin Chablis?',
    options: [
      'Natural tartaric acid crystallising when chilled (potassium bitartrate)',
      'Grape proteins solidifying after contact with free sulphur dioxide',
      'Residual grape sugar freezing out of dry wine in the bar fridge',
      'Tiny shards of glass flaking off the inside of the bottle neck',
    ],
    correctIndex: 0,
    tip: 'Potassium bitartrate crystals are completely harmless and tasteless; winemakers prevent them via cold stabilisation (chilling to around -2°C to -4°C) or leave wines minimally treated to preserve texture.',
  },
  {
    id: 'wine-extreme-02',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Why does a 375 ml half-bottle such as La Fleur d'Or Sauternes Half mature and oxidise noticeably faster than the exact same vintage bottled in a standard 750 ml format?",
    options: [
      'EU wine rules cap free sulphur dioxide at a stricter level for 375 ml bottles',
      'Half the liquid volume receives nearly the same cork oxygen ingress and neck headspace',
      'Narrower filling spouts create greater turbulence at bottling, raising dissolved air',
      'Thinner half-bottle flint glass lets cellar light degrade grape phenolics much faster',
    ],
    correctIndex: 1,
    tip: 'Oxygen enters through the closure and headspace at roughly the same absolute rate regardless of bottle size, giving half-bottles around double the oxygen exposure per millilitre of wine compared with 750 ml bottles.',
  },
  {
    id: 'wine-extreme-03',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Why do top collectors prize Magnum (1.5 L) bottles for long-term cellaring over standard 750 ml bottles?',
    options: [
      'Magnums are legally required to use thicker synthetic stoppers',
      'Magnums contain twice the added sulphites to halt bottle ageing',
      'Double the wine volume shares the same neck air, slowing evolution',
      'Magnums are fermented separately inside smaller oak barrels',
    ],
    correctIndex: 2,
    tip: 'A Magnum’s lower air-to-wine ratio slows oxidation gracefully—giving fine Bordeaux, Burgundy, or Franciacorta extra complexity and longevity.',
  },
  {
    id: 'wine-extreme-04',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'In sunny, warm vineyards (such as Puglia or California), why do winemakers taste grape skins and seeds rather than harvesting purely on sugar levels?',
    options: [
      'Seeds always ripen weeks before sugar rises, causing overly jammy flavours',
      'Natural acidity vanishes before sugar develops, halting fermentation',
      'Red skin colour disappears once grape sugar passes 13% potential ABV',
      'Sugar can outpace skin and seed ripeness, risking bitter green tannins',
    ],
    correctIndex: 3,
    tip: 'In warm regions, sugar ripeness often races ahead of skin and seed maturity ("phenolic ripeness")—harvesting too early leaves green astringency, while waiting too long spikes alcohol.',
  },
  {
    id: 'wine-extreme-05',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Why does lightly chilling a high-acid, low-tannin red like Duboeuf Fleurie La Madone or Chinon Rouge enhance drinkability, whereas serving Prunotto Barbaresco below 12°C backfires?',
    options: [
      'Cold temperatures mute aromatic esters and accentuate the harsh bite of phenolic tannins',
      'Chilling suppresses perceived acidity in Nebbiolo while amplifying ethanol heat on the finish',
      'Low temperatures force Nebbiolo’s unstable pigments and tannins to drop out as bitter sediment',
      'Chilled glassware causes Barbaresco’s residual grape sugars to crystallise on the mid-palate',
    ],
    correctIndex: 0,
    tip: 'Cold tightens tannins and exaggerates bitterness/astringency while lifting crisp acidity—ideal for low-tannin, juicy Gamay or Cabernet Franc at 12–14°C, punishing for fiercely tannic Nebbiolo.',
  },
  {
    id: 'wine-extreme-06',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Three of these classic wine styles deliberately embrace oxidative ageing for nutty, caramel complexity, while ONE prizes ultra-fresh, oxygen-free fruit. Spot the fresh, unoxidised style:',
    options: [
      'Tawny Port',
      'Oloroso Sherry',
      'Vinho Verde',
      'Bual Madeira',
    ],
    correctIndex: 2,
    tip: 'Vinho Verde is bottled young and bright in stainless steel to lock in zesty citrus freshness, whereas Tawny Port, Oloroso Sherry, and Madeira celebrate nutty oxidative ageing.',
  },
  {
    id: 'wine-extreme-07',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      'True or False: Unlike Spain’s legally regulated "Reserva" tier, the word "Reserve" on a Californian or Australian wine label has no strict legal ageing requirement.',
    correctAnswer: true,
    tip: 'True! In Spain and Italy ("Reserva" / "Riserva"), ageing is strictly regulated by law—whereas in the US or Australia, "Reserve" is simply a producer’s marketing choice.',
  },
  {
    id: 'wine-extreme-08',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      'True or False: In Bordeaux, "Grand Cru Classé" applies to a specific château estate, whereas in Burgundy, "Grand Cru" applies to a specific classified vineyard plot.',
    correctAnswer: true,
    tip: 'True! That is a classic sommelier distinction: in Bordeaux an estate can buy neighbouring vines and keep its rank, while Burgundy’s Grand Cru status is tied permanently to the land.',
  },
  {
    id: 'wine-extreme-09',
    type: 'multi-select',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Select ALL sommelier-correct service practices when presenting mature or structured Mute Swan reds:',
    options: [
      'Stand an older bottle such as Charmes de Kirwan or Costasera Amarone upright ahead of service and decant gently over a light solely to separate sediment',
      'Chill Thymiopoulos Xinomavro to 6°C to soften its firm tannins before pouring',
      'Splash-decant a youthful, tightly wound red like Norton Lote Negro or Ridge Geyserville to open aromatics and disperse mild reduction',
      'Recommend protein- and fat-rich dishes alongside high-tannin reds because food proteins bind tannins before they strip salivary lubrication',
    ],
    correctIndices: [0, 2, 3],
    tip: 'Aged reds need gentle sediment decanting without violent aeration that shatters delicate tertiary bouquet, while young powerful reds benefit from vigorous aeration; never ice-chill high-tannin Xinomavro.',
  },
  {
    id: 'wine-extreme-10',
    type: 'match-pairs',
    category: 'wines',
    level: 'extreme',
    prompt: 'Match each wine bottle format to its volume and ageing behaviour:',
    pairs: [
      {
        left: 'Half-bottle (375 ml)',
        right: 'Matures fastest due to higher air-to-wine ratio',
      },
      {
        left: 'Standard bottle (750 ml)',
        right: 'Classic six-glass (125 ml) restaurant format',
      },
      {
        left: 'Magnum (1.5 L)',
        right: 'Double volume; ages slowest and most gracefully',
      },
    ],
    tip: 'Bottle size directly shapes ageing speed—half-bottles open up early, while Magnums preserve freshness and evolve slowly over decades.',
  },

  // ===================== 2. GRAPE VARIETIES & WINE IDENTITY (11) =====================
  {
    id: 'wine-extreme-11',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Ridge Geyserville from Sonoma's Alexander Valley is co-fermented as an old-vine field blend anchored by Zinfandel. Which heritage trio completes its classic blend?",
    options: [
      'Cabernet Sauvignon, Cabernet Franc, and Malbec',
      'Carignane, Petite Sirah, and Alicante Bouschet',
      'Syrah, Grenache Noir, and Tempranillo Tinto',
      'Pinot Noir, Gewürztraminer, and Sauvignon Blanc',
    ],
    correctIndex: 1,
    tip: 'First bottled by Ridge in 1966, Geyserville typically pairs ~65–76% Zinfandel with Carignane (bright acidity), Petite Sirah (dark colour/tannin), and minor Alicante Bouschet & Mataro (Mourvèdre).',
  },
  {
    id: 'wine-extreme-12',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Which near-extinct native Veronese red grape did Masi rediscover and replant in the 1980s to add deep colour, acidity, and firm tannins alongside Corvina and Rondinella in Brolo Campofiorin Oro?',
    options: ['Refosco', 'Schiava', 'Oseleta', 'Lagrein'],
    correctIndex: 2,
    tip: 'Small-berried Oseleta has thick skins rich in polyphenols and acidity, elevating Brolo Campofiorin Oro (plus Costasera Riserva) with serious ageing structure.',
  },
  {
    id: 'wine-extreme-13',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Which noble Tuscan red grape—backbone of Chianti Classico and Brunello di Montalcino—is called "Morellino" on the coast and "Prugnolo Gentile" in Montepulciano?',
    options: ['Nebbiolo', 'Montepulciano', 'Barbera', 'Sangiovese'],
    correctIndex: 3,
    tip: 'Sangiovese goes by several local Tuscan names (Morellino, Brunello, Prugnolo Gentile)—and note that "Vino Nobile di Montepulciano" is made from Sangiovese, not the Montepulciano grape!',
  },
  {
    id: 'wine-extreme-14',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Famous for its traditional "13 grape varieties", how many distinct varieties/colour mutations are officially listed in the Châteauneuf-du-Pape AOC decree (such as Ferraton Le Parvis) when Noir, Gris, and Blanc forms are counted separately?',
    options: [
      '18, counting Grenache, Clairette, and Picpoul colour variants separately',
      '16, adding Syrah and Mourvèdre pink mutations to the classic 13 grapes',
      '13, as colour variants of one grape count as a single statutory entry',
      '6, restricting the decree strictly to dark Southern Rhône red grapes',
    ],
    correctIndex: 0,
    tip: 'The modern Cahier des Charges lists 18 cultivars (counting Grenache Noir/Gris/Blanc, Clairette Blanche/Rose, and Picpoul Noir/Gris/Blanc separately alongside Syrah, Mourvèdre, Cinsault, Counoise, Muscardin, Vaccarèse, Terret Noir, Roussanne, Bourboulenc, and Picardan).',
  },
  {
    id: 'wine-extreme-15',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      "On The Mute Swan's white bottle list, how does Fattoria Mancini's Impero Blanc de Pinot Noir (Marche) differ from a classic Champagne Blanc de Noirs?",
    options: [
      'It is a Charmat-method brut sparkling wine made from coastal Pinot Noir',
      'It is a dry still white wine gently pressed from coastal Pinot Noir',
      'It is a copper-hued still wine fermented with brief Pinot Noir skin contact',
      'It is a sweet oxidative dessert wine aged for ten years in chestnut casks',
    ],
    correctIndex: 1,
    tip: 'Like Champagne Blanc de Noirs, Impero uses black-skinned Pinot Noir (grown on Pesaro’s coastal Focara cliffs in Marche for over two centuries), but it is vinified as a crisp, still white table wine.',
  },
  {
    id: 'wine-extreme-16',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Franciacorta DOCG (represented on our list by Ca' del Bosco Cuvée Prestige Ed. 44) permits three core international varieties plus one native Lombard grape. Which variety is NOT permitted in Franciacorta DOCG?",
    options: ['Glera', 'Chardonnay', 'Pinot Nero', 'Erbamat'],
    correctIndex: 0,
    tip: 'Glera is Prosecco’s grape; Franciacorta DOCG permits Chardonnay, Pinot Nero, and Pinot Bianco (up to 50%), plus up to 10% late-ripening high-acid Erbamat since the 2017 vintage.',
  },
  {
    id: 'wine-extreme-17',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Château Ksara's Le Prieuré Rouge draws on a classic Mediterranean/Southern Rhône-style red blend. Which red grape does NOT belong in this blend?",
    options: ['Cinsault', 'Mourvèdre', 'Cabernet Sauvignon', 'Pinot Noir'],
    correctIndex: 3,
    tip: 'Le Prieuré Rouge blends warm-climate red grapes (Cinsault, Syrah, Carignan, Cabernet Sauvignon, and Mourvèdre) in unoaked concrete vats—delicate cool-climate Pinot Noir is not part of the blend.',
  },
  {
    id: 'wine-extreme-18',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      'True or False: Historic Constantia sweet Muscat wines (the heritage behind Buitenverwachting 1769) were famously prized by Napoleon Bonaparte in exile and praised in Jane Austen’s novels.',
    correctAnswer: true,
    tip: 'True! Constantia sweet wine was one of Europe’s most sought-after luxury wines in the 18th and 19th centuries—a fantastic story to share when pouring Buitenverwachting 1769.',
  },
  {
    id: 'wine-extreme-19',
    type: 'multi-select',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Select ALL accurate grape-to-wine matches from The Mute Swan's white bottle list:",
    options: [
      'Conde Valdemar Rioja Blanco blends Viura (Macabeo) with Malvasía and Tempranillo Blanco',
      'Umani Ronchi Pecorino Vellodoro is 100% Pecorino, an ancient crisp white grape from Abruzzo',
      'Prunus Dão Branco is 100% Sauvignon Blanc fermented in new American oak',
      'Pala Soprasole is 100% Vermentino from Sardinia',
    ],
    correctIndices: [0, 1, 3],
    tip: 'Prunus Dão Branco is a native Portuguese blend led by Encruzado, Bical, Malvasia Fina, and Cerceal Branco—never Sauvignon Blanc in new American oak.',
  },
  {
    id: 'wine-extreme-20',
    type: 'multi-select',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Select BOTH accurate statements regarding the grape identities of Umani Ronchi San Lorenzo Rosso Conero and Morellino di Scansano:',
    options: [
      'Rosso Conero is a 100% Nebbiolo wine grown in Piedmont’s Langhe hills',
      'Umani Ronchi San Lorenzo Rosso Conero is 100% Montepulciano grown on Marche’s coastal limestone slopes',
      '"Morellino" is the local coastal Tuscan name in Maremma for Sangiovese',
      'Morellino di Scansano must contain at least 50% Corvina and Rondinella',
    ],
    correctIndices: [1, 2],
    tip: 'Rosso Conero showcases coastal Marche Montepulciano (DOC rules require min. 85% Montepulciano, San Lorenzo is 100%), while Morellino di Scansano showcases warm coastal Tuscan Sangiovese.',
  },
  {
    id: 'wine-extreme-21',
    type: 'match-pairs',
    category: 'wines',
    level: 'extreme',
    prompt: 'Match each multi-varietal Mute Swan bottle to its core grape blend:',
    pairs: [
      {
        left: 'Ridge Geyserville (Sonoma)',
        right: 'Zinfandel, Carignane & Petite Sirah',
      },
      {
        left: 'Brolo Campofiorin Oro (Veneto)',
        right: 'Corvina, Rondinella & Oseleta',
      },
      {
        left: 'Château Ksara Le Prieuré (Lebanon)',
        right: 'Cinsault, Syrah, Cabernet & Carignan',
      },
    ],
    tip: 'Knowing the signature blends behind these flagship reds lets you describe their exact spice, fruit, and tannin balance at the table.',
  },

  // ===================== 3. REGIONS, TERROIR & PRODUCER GEOGRAPHY (10) =====================
  {
    id: 'wine-extreme-22',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Founded in Lebanon's high-altitude Bekaa Valley in 1857, which religious order established Château Ksara before uncovering subterranean caves of Roman origin in 1898?",
    options: [
      'Cistercian monks trained in Burgundy’s Côte d’Or',
      'Benedictine friars from Hautvillers in Champagne',
      'Jesuit monks pioneering modern Bekaa viticulture',
      'Franciscan missionaries relocating from Sonoma',
    ],
    correctIndex: 2,
    tip: 'Jesuit monks founded Château Ksara in 1857 and converted the 2 km of Roman-era underground caves (discovered in 1898) into cool ~13°C maturation cellars.',
  },
  {
    id: 'wine-extreme-23',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Which flamboyant Hungarian nobleman—often dubbed the "Father of California Viticulture"—founded Sonoma’s Buena Vista Winery in 1857?',
    options: [
      'Gustave Niebaum',
      'Georges de Latour',
      'Philippe de Rothschild',
      'Agoston Haraszthy',
    ],
    correctIndex: 3,
    tip: 'Count Agoston Haraszthy established Buena Vista in Sonoma in 1857, pioneering hillside dry-farming, stone gravity-flow caves, and European vine imports.',
  },
  {
    id: 'wine-extreme-24',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Charmes de Kirwan is the second wine of Château Kirwan in Margaux. What official classification did Château Kirwan earn in the 1855 Bordeaux Classification?',
    options: [
      'Troisième Cru Classé (Third Growth)',
      'Deuxième Cru Classé (Second Growth)',
      'Cinquième Cru Classé (Fifth Growth)',
      'Premier Grand Cru Classé (Saint-Émilion)',
    ],
    correctIndex: 0,
    tip: 'Named after 18th-century Irish merchant Mark Kirwan, Château Kirwan was ranked a 3ème Cru Classé (Third Growth) of Margaux in 1855.',
  },
  {
    id: 'wine-extreme-25',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Meaning "Beyond Expectation" in Dutch, Buitenverwachting shares common estate lineage with Klein Constantia in South Africa. What does "1769" on Buitenverwachting 1769 Muscat commemorate?',
    options: [
      'The year Constantia wine was first exported to European royal courts',
      'The year the estate was carved from Constantia and first planted',
      'The year Simon van der Stel founded the original Constantia farm',
      'The altitude in metres of Constantia’s highest granite vineyard slope',
    ],
    correctIndex: 1,
    tip: 'Following Simon van der Stel’s death in 1712, Constantia split into Groot Constantia, Klein Constantia, and Bergvliet; Buitenverwachting traces its own farm origin and first plantings to 1769.',
  },
  {
    id: 'wine-extreme-26',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Farmed biodynamically by the 12th-generation Muré family of Rouffach (custodians of the Clos Saint Landelin monopole), what does "Calcaires Jaunes" on Muré Riesling specifically refer to?',
    options: [
      'Weathered yellow Vosges granite soils yielding perfumed whites',
      'Late-harvest botrytised clusters aged in seasoned yellow acacia',
      'Yellow Jurassic limestone soils lending chalky mineral tension',
      'A traditional-method Crémant aged 44 months on autolytic lees',
    ],
    correctIndex: 2,
    tip: 'Around Rouffach in southern Alsace, golden-yellow Bajocian limestone ("Calcaires Jaunes") gives Muré’s dry Riesling razor-sharp mineral grip and citrus-lime poise.',
  },
  {
    id: 'wine-extreme-27',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Three of these Italian estates on The Mute Swan's list are owned by Tuscany's historic Marchesi Antinori family; which one is an independent family estate NOT owned by Antinori?",
    options: [
      'Castello della Sala (Umbria — Bramìto Chardonnay)',
      'Umani Ronchi (Marche — San Lorenzo Rosso Conero)',
      'Prunotto (Piedmont — Prunotto Barbaresco)',
      'Tormaresca (Puglia — Nèprica Primitivo & Calafuria)',
    ],
    correctIndex: 1,
    tip: 'Umani Ronchi is independently owned by the Bianchi-Bernetti family in Marche; Antinori owns Castello della Sala (1940), Prunotto (production takeover 1994), and Tormaresca (1998/1999).',
  },
  {
    id: 'wine-extreme-28',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      "True or False: Dog Point Vineyard in Marlborough's Southern Valleys was established in 2002 by former Cloudy Bay viticulturist Ivan Sutherland and former Cloudy Bay winemaker James Healy.",
    correctAnswer: true,
    tip: 'True! Sutherland and Healy helped build Cloudy Bay’s international reputation before founding organic Dog Point Vineyard in 2002 (releasing their first wines in 2004).',
  },
  {
    id: 'wine-extreme-29',
    type: 'multi-select',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Select ALL geographically accurate statements about the Burgundy estates and appellations on The Mute Swan's menu:",
    options: [
      'Domaine Tollot-Beaut is based in Chorey-lès-Beaune and owns Savigny-lès-Beaune parcels including the Champ Chevrey monopole',
      'Saint-Aubin is a red-only Grand Cru village located north of Gevrey-Chambertin in the Côte de Nuits',
      'Saint-Aubin sits in the southern Côte de Beaune tucked behind Puligny-Montrachet and Chassagne-Montrachet',
      'Domaine Hamelin’s Chablis 1er Cru Vau Ligneau lies on the left bank of the Serein River on Kimmeridgian limestone',
    ],
    correctIndices: [0, 2, 3],
    tip: 'Savigny-lès-Beaune sits in the northern Côte de Beaune just northwest of Beaune, whereas Saint-Aubin sits in the southern Côte de Beaune behind the Montrachets—famous for mineral-driven Chardonnay.',
  },
  {
    id: 'wine-extreme-30',
    type: 'match-pairs',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Match each European producer on the list to its exact terroir and estate identity:',
    pairs: [
      {
        left: 'Thymiopoulos Vineyards',
        right: 'Biodynamic Xinomavro on Mount Vermio slopes in Naoussa, Macedonia',
      },
      {
        left: 'Diego Morra',
        right: 'Family Langhe Nebbiolo estate based in Verduno, Piedmont',
      },
      {
        left: 'Ferraton Père & Fils',
        right: 'Tain-l’Hermitage house crafting Châteauneuf-du-Pape Le Parvis',
      },
    ],
    tip: 'Knowing exact sub-zones—Verduno in Barolo’s north, Mount Vermio above Naoussa, and Ferraton’s Rhône heritage—elevates tableside storytelling.',
  },
  {
    id: 'wine-extreme-31',
    type: 'match-pairs',
    category: 'wines',
    level: 'extreme',
    prompt: 'Match each Mute Swan producer to its region and signature wine:',
    pairs: [
      {
        left: 'Castello della Sala (Antinori)',
        right: 'Umbria near Orvieto — Bramìto Chardonnay',
      },
      {
        left: 'Tormaresca (Antinori)',
        right: 'Puglia — Nèprica Primitivo & Calafuria Rosato',
      },
      {
        left: 'Kooyong',
        right: 'Mornington Peninsula, Victoria — Pinot Gris',
      },
    ],
    tip: 'Antinori’s portfolio spans Tuscany, Umbria, Piedmont, and Puglia, while Kooyong showcases cool maritime Victoria in Australia.',
  },

  // ===================== 4. LABEL UNDERSTANDING & CLASSIFICATIONS (10) =====================
  {
    id: 'wine-extreme-32',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'On The Mute Swan Spanish list, Conde Valdemar Rioja holds DOCa (Denominación de Origen Calificada) status while Fincas Valdemacuco Ribera del Duero holds DO. Which two Spanish regions are the ONLY ones holding DOCa/DOQ status?',
    options: [
      'Rioja and Ribera del Duero',
      'Rías Baixas and Rueda',
      'Ribera del Duero and Priorat',
      'Rioja and Priorat',
    ],
    correctIndex: 3,
    tip: 'Rioja (elevated in 1991) and Catalonia’s Priorat (DOQ, elevated in the 2000s) remain Spain’s only two DOCa/DOQ appellations; Ribera del Duero and Rías Baixas are DOs.',
  },
  {
    id: 'wine-extreme-33',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'How do the legal minimum lees-ageing periods compare for standard Non-Vintage Franciacorta DOCG, Non-Vintage Trentodoc, and Prosecco DOC?',
    options: [
      'Franciacorta NV: 18 months; Trentodoc NV: 15 months; Prosecco DOC: no bottle-lees minimum',
      'Franciacorta NV: 15 months; Trentodoc NV: 18 months; Prosecco DOC: no bottle-lees minimum',
      'Franciacorta NV: 24 months; Trentodoc NV: 12 months; Prosecco DOC: 6 months in tank lees',
      'Franciacorta NV: 9 months; Trentodoc NV: 12 months; Prosecco DOC: 24 months on bottle lees',
    ],
    correctIndex: 0,
    tip: 'Franciacorta DOCG enforces the strictest NV bottle-lees minimum in Italy (18 months, beating Champagne’s 15-month total/12-on-lees baseline and Trentodoc’s 15 months).',
  },
  {
    id: 'wine-extreme-34',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Ordering from broadest regional tier to most site-specific vineyard rank, which sequence correctly reflects Burgundy’s 4-tier AOC hierarchy using Mute Swan wines?',
    options: [
      'Regional (Bourgogne) → Village (Savigny-lès-Beaune) → Grand Cru → Premier Cru (Vau Ligneau)',
      'Regional (Bourgogne) → Village (Savigny-lès-Beaune) → Premier Cru (Vau Ligneau) → Grand Cru',
      'Regional (Bourgogne) → Premier Cru (Vau Ligneau) → Village (Savigny-lès-Beaune) → Grand Cru',
      'Premier Cru (Vau Ligneau) → Village (Savigny-lès-Beaune) → Regional (Bourgogne) → Grand Cru',
    ],
    correctIndex: 1,
    tip: 'Burgundy ascends from Regional (Bourgogne) → Village (Savigny-lès-Beaune, Saint-Aubin) → Premier Cru named climat (Chablis 1er Cru Vau Ligneau) → Grand Cru (~1–2% of production).',
  },
  {
    id: 'wine-extreme-35',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'What does the French term "Monopole" signify on an Alsace or Burgundy bottle (such as Muré’s Clos Saint Landelin)?',
    options: [
      'A wine crafted from one single grape variety only',
      'A blend produced jointly by a village cooperative',
      'A single vineyard owned exclusively by one estate',
      'A bottle aged exclusively in one single oak foudre',
    ],
    correctIndex: 2,
    tip: 'Because Burgundy and Alsace vineyards are famously fragmented among many owners, a "Monopole" (like Muré’s Clos Saint Landelin or Tollot-Beaut’s Champ Chevrey) is a rare single-owner jewel.',
  },
  {
    id: 'wine-extreme-36',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'What uniquely defines "Franciacorta Satèn" compared with standard Franciacorta Brut?',
    options: [
      'It must contain at least 50% dark-skinned Pinot Nero',
      'It is a sweet sparkling rosé aged 60 months on lees',
      'It is fermented in stainless-steel tanks like Prosecco',
      'It is Blanc de Blancs bottled at lower pressure for a silky mousse',
    ],
    correctIndex: 3,
    tip: 'Franciacorta Satèn ("silk") uses white grapes only (Chardonnay + up to 50% Pinot Bianco) and stays under 5 atmospheres of pressure for a creamy, satin-soft fizz.',
  },
  {
    id: 'wine-extreme-37',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Three of these Italian wines on The Mute Swan menu carry Italy’s highest DOCG classification; which one holds DOC status rather than DOCG?',
    options: [
      'Prunotto Barbaresco',
      'Villa Antinori Chianti Classico Riserva',
      'Umani Ronchi San Lorenzo Rosso Conero',
      "Ca' del Bosco Franciacorta Cuvée Prestige Ed. 44",
    ],
    correctIndex: 2,
    tip: 'Standard Rosso Conero is a DOC appellation (only age-worthy Conero Riserva was elevated to DOCG in 2004); Barbaresco, Chianti Classico, and Franciacorta are all DOCG.',
  },
  {
    id: 'wine-extreme-38',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Three of these Spanish/Galician label terms represent legally regulated appellation quality or ageing tiers; which one describes a winemaking lees-ageing technique rather than a statutory ageing tier?',
    options: [
      'DOCa (Conde Valdemar Rioja)',
      'Sobre Lías (Casal Caeiro Albariño)',
      'Crianza (Rioja & Ribera del Duero)',
      'Reserva (Conde Valdemar Rioja)',
    ],
    correctIndex: 1,
    tip: '"Sobre Lías" translates as "on the lees"—telling guests that Casal Caeiro Albariño gains creamy texture from fine-lees contact rather than denoting a statutory Rioja/Ribera tier (Crianza: 24 mo; Reserva: 36 mo).',
  },
  {
    id: 'wine-extreme-39',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      'True or False: Today’s five Premier Cru (First Growth) Bordeaux estates from the 1855 Classification are Lafite Rothschild, Latour, Margaux, Haut-Brion, and Mouton Rothschild.',
    correctAnswer: true,
    tip: 'True! Originally four in 1855, Baron Philippe de Rothschild’s tireless campaign won Château Mouton Rothschild its historic promotion from Second to First Growth in 1973.',
  },
  {
    id: 'wine-extreme-40',
    type: 'multi-select',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Select ALL accurate statutory lees-ageing rules under Franciacorta DOCG and Trentodoc regulations:',
    options: [
      'Franciacorta Satèn and Rosé require a minimum of 24 months on the lees',
      'Trentodoc Non-Vintage requires a longer lees minimum (30 months) than Franciacorta Millesimato (15 months)',
      'Franciacorta Riserva requires a minimum of 60 months (5 years) on the lees',
      'Trentodoc Riserva requires a minimum of 36 months on the lees (and Millesimato 24 months)',
    ],
    correctIndices: [0, 2, 3],
    tip: 'Franciacorta tiers: 18 mo NV, 24 mo Satèn/Rosé, 30 mo Millesimato, 60 mo Riserva. Trentodoc tiers: 15 mo NV, 24 mo Millesimato, 36 mo Riserva.',
  },
  {
    id: 'wine-extreme-41',
    type: 'match-pairs',
    category: 'wines',
    level: 'extreme',
    prompt: 'Match each European wine classification to its exact legal rule:',
    pairs: [
      {
        left: "IGP Pays d'Oc (Badet Clément Viognier)",
        right: 'Flexible Languedoc regional tier allowing single-varietal labelling',
      },
      {
        left: 'DOCG Barbaresco (Prunotto)',
        right: 'Minimum 26 months total ageing, including at least 9 months in wood',
      },
      {
        left: 'DOCa Rioja Reserva (Conde Valdemar)',
        right: 'Minimum 36 months total ageing, with 12 in oak and 6 in bottle',
      },
    ],
    tip: 'Knowing exact ageing and appellation rules unlocks Barbaresco (26 mo vs Barolo’s 38 mo), Rioja Reserva (36 mo), and why Languedoc Viognier uses IGP Pays d’Oc.',
  },

  // ===================== 5. WINEMAKING PROCESSES & STYLES (9) =====================
  {
    id: 'wine-extreme-42',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'In Traditional Method (Metodo Classico) sparkling production such as Rotari Cuvée 28+ and Franciacorta, what occurs during prise de mousse and dégorgement?',
    options: [
      'Prise de mousse is the in-bottle second fermentation; dégorgement expels the frozen yeast plug',
      'Prise de mousse turns bottles on riddling racks; dégorgement doses the wine with sugar and yeast',
      'Prise de mousse tops bottles with liqueur d’expédition; dégorgement cools wine to chill-haze',
      'Prise de mousse presses whole grape clusters gently; dégorgement runs malolactic in steel vats',
    ],
    correctIndex: 0,
    tip: 'Traditional Method sequence: base wine + liqueur de tirage → prise de mousse (second fermentation trapping CO₂) → lees ageing → remuage (riddling) → dégorgement → dosage (liqueur d’expédition).',
  },
  {
    id: 'wine-extreme-43',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      "Why did Ca' del Bosco engineer a patented zero-oxygen disgorgement and dosage system for bottles like Franciacorta Cuvée Prestige Ed. 44?",
    options: [
      'To preserve higher bottle pressure so the mousse matches Champagne’s 6-bar standard',
      'To prevent oxidative shock, protect freshness, and minimise added sulphites',
      'To accelerate yeast autolysis in bottle, developing brioche aromas in half the time',
      'To inject inert nitrogen gas instead of relying on yeast for secondary carbonation',
    ],
    correctIndex: 1,
    tip: 'Conventional disgorgement exposes sparkling wine to an oxygen spike; Ca’ del Bosco’s oxygen-free chamber keeps aromatics vibrant and lets the estate bottle with minimal SO₂.',
  },
  {
    id: 'wine-extreme-44',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      "What natural river-valley microclimate makes Sauternes (such as La Fleur d'Or) uniquely capable of developing beneficial Botrytis cinerea (noble rot) rather than destructive grey rot?",
    options: [
      'Persistent maritime Atlantic fog blankets Sémillon vines all day until late November',
      'Warm afternoon winds off the Dordogne trigger spores before frosty nights halt decay',
      'Cold Ciron mist meets the warmer Garonne at dawn, then sunny afternoons dry the berries',
      'Subterranean Roman limestone caves radiate steady autumn heat beneath the vineyards',
    ],
    correctIndex: 2,
    tip: 'Morning fog from the cold Ciron meeting the warmer Garonne encourages Botrytis spores to pierce thin Sémillon skins, while dry afternoon sun evaporates water and prevents destructive grey rot.',
  },
  {
    id: 'wine-extreme-45',
    type: 'multiple-choice',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Roughly how much water weight do Valpolicella grapes lose during ~120 days of appassimento drying on bamboo arele racks for Masi Costasera Amarone?',
    options: [
      '10% to 15% of their fresh weight',
      '20% to 25% of their fresh weight',
      '60% to 70% of their fresh weight',
      '35% to 40% of their fresh weight',
    ],
    correctIndex: 3,
    tip: 'Costasera’s Corvina, Rondinella, and Molinara bunches lose 35–40% of their weight in airy fruttaio drying lofts—concentrating sugars, tannins, and dried-cherry intensity before fermenting dry.',
  },
  {
    id: 'wine-extreme-46',
    type: 'odd-one-out',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Three of these sparkling wine sweetness terms represent dry styles, while ONE represents a noticeably sweet sparkling wine. Spot the sweet style:',
    options: [
      'Demi-Sec',
      'Brut Nature (Pas Dosé)',
      'Extra Brut',
      'Brut',
    ],
    correctIndex: 0,
    tip: 'Sparkling sweetness runs from driest to sweetest: Brut Nature (<3 g/L) → Extra Brut → Brut (<12 g/L) → Extra Dry (12–17 g/L, slightly off-dry!) → Sec → Demi-Sec (32–50 g/L, noticeably sweet) → Doux.',
  },
  {
    id: 'wine-extreme-47',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      'True or False: Counterintuitively, a sparkling wine labelled "Extra Dry" (such as many Proseccos) is actually slightly SWEETER than a sparkling wine labelled "Brut".',
    correctAnswer: true,
    tip: 'True! "Brut" caps residual sugar at 12 g/L, whereas "Extra Dry" sits at 12–17 g/L—a classic sommelier trap when guests ask for the driest fizz on the menu.',
  },
  {
    id: 'wine-extreme-48',
    type: 'true-false',
    category: 'wines',
    level: 'extreme',
    prompt:
      'True or False: All seven of Chablis’s prestigious Grand Cru vineyards sit side-by-side on a single southwest-facing hillside overlooking the town of Chablis.',
    correctAnswer: true,
    tip: 'True! Blanchot, Bougros, Les Clos, Grenouilles, Preuses, Valmur, and Vaudésir form one continuous sun-drenched Kimmeridgian limestone slope on the Right Bank of the Serein.',
  },
  {
    id: 'wine-extreme-49',
    type: 'multi-select',
    category: 'wines',
    level: 'extreme',
    prompt:
      'Select ALL accurate statements about remuage (riddling), lees ageing, and Sobre Lías texture across The Mute Swan wine list:',
    options: [
      'Extended lees ageing breaks down dead yeast cells to build creamy mousse and brioche notes',
      'Remuage (riddling) gradually tilts and rotates bottles neck-down to gather sediment before disgorgement',
      'Liqueur de tirage is added after disgorgement purely to adjust the final sweetness of Brut or Demi-Sec bottles',
      'Still whites labelled Sobre Lías (such as Casal Caeiro Albariño) also gain creamy roundness from fine-lees contact',
    ],
    correctIndices: [0, 1, 3],
    tip: 'Liqueur de tirage (wine, sugar, yeast) starts the second fermentation before lees ageing; it is liqueur d’expédition (dosage) that tops up and sets final sweetness after disgorgement.',
  },
  {
    id: 'wine-extreme-50',
    type: 'match-pairs',
    category: 'wines',
    level: 'extreme',
    prompt: 'Match each specialised cellar technique or vessel to its Mute Swan wine:',
    pairs: [
      {
        left: 'Bamboo arele racks inside a fruttaio loft',
        right: 'Masi Costasera Amarone Classico (35–40% weight loss)',
      },
      {
        left: 'Jesuit concrete vats & Roman limestone caves',
        right: 'Château Ksara Le Prieuré Rouge',
      },
      {
        left: 'Cold Ciron/Garonne mist & Botrytis cinerea',
        right: "La Fleur d'Or Sauternes",
      },
    ],
    tip: 'Connecting physical cellar architecture—bamboo drying lofts, subterranean Roman tunnels, and misty river confluences—turns technical mastery into memorable hospitality.',
  },
];
