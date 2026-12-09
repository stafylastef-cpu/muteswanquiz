import type { Question } from '../../src/types/quiz';

export const WINES_MEDIUM_QUESTIONS: Question[] = [
  // ===================== 1. WINE BASICS, SERVICE & BY-THE-GLASS MENU (10) =====================
  {
    id: 'wine-medium-01',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'A guest orders a tomato-rich pasta or wood-fired pizza and wants a vibrant, lower-tannin red by the glass. Which Mute Swan wine fits best?',
    options: [
      'Fresco di Masi (Rosso Verona)',
      'Vistamonte Barbera',
      'Tormaresca Nèprica Primitivo',
      'Finca La Colonia Malbec, Norton',
    ],
    correctIndex: 1,
    tip: 'Vistamonte Barbera from Piedmont has bright natural acidity and juicy cherry fruit with low tannins—ideal for cutting through rich tomato sauces.',
  },
  {
    id: 'wine-medium-02',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which white wine on The Mute Swan’s by-the-glass menu offers plush stone-fruit aromas of apricot and white peach—great with lightly spiced or creamy poultry dishes?',
    options: [
      'Badet Clément Viognier Pays d’Oc',
      'Weinhaus Riesling (Germany)',
      'Buitenverwachting Sauvignon Blanc',
      'Picpoul (Languedoc)',
    ],
    correctIndex: 0,
    tip: 'Viognier is fuller-bodied and fragrant with peach, apricot, and blossom, offering a rounder alternative to zesty Sauvignon Blanc.',
  },
  {
    id: 'wine-medium-03',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: Light-bodied, low-tannin reds such as Duboeuf Fleurie La Madone and Buena Vista North Coast Pinot Noir taste fresher when served lightly chilled (around 12–14°C) rather than at warm room temperature.',
    correctAnswer: true,
    tip: 'True! A brief cellar chill lifts bright red-berry aromatics and keeps light reds crisp instead of jammy or alcoholic.',
  },
  {
    id: 'wine-medium-04',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'A table orders fresh oysters, mussels, or crisp battered fish and chips and asks for a razor-sharp, citrusy white by the glass. Which Mute Swan pour is renowned for seafood?',
    options: [
      'Badet Clément Viognier Pays d’Oc',
      'Joel Gott Chardonnay',
      'Picpoul (Languedoc)',
      'Weinhaus Riesling (Germany)',
    ],
    correctIndex: 2,
    tip: 'Picpoul ("lip-stinger" in Occitan) grows near the Mediterranean coast and is prized for lemon-lime zest and sea-breeze salinity.',
  },
  {
    id: 'wine-medium-05',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'A table orders grilled ribeye steaks and wants a structured, full-bodied red bottle. Which of these four Mute Swan reds is the light-bodied, low-tannin odd one out better suited to roast chicken or charcuterie?',
    options: [
      'Joel Gott 815 Cabernet Sauvignon',
      'Prunotto Barbaresco',
      'Norton Lote Negro Malbec / Cabernet Franc',
      'Duboeuf Fleurie La Madone',
    ],
    correctIndex: 3,
    tip: 'Fleurie (Beaujolais Gamay) is silky, fragrant, and low in tannin; Joel Gott 815, Prunotto Barbaresco, and Norton Lote Negro bring bold structure for steak.',
  },
  {
    id: 'wine-medium-06',
    type: 'multi-select',
    category: 'wines',
    level: 'medium',
    prompt:
      'Select ALL valid reasons a server might decant a bold red such as Joel Gott 815 Cabernet Sauvignon or Prunotto Barbaresco before serving:',
    options: [
      'To soften firm tannins through gentle aeration',
      'To help tightly wound aromas open up in the glass',
      'To separate natural sediment from older or unfiltered bottles',
      'To chill the red wine down to 6°C before pouring',
    ],
    correctIndices: [0, 1, 2],
    tip: 'Decanting aerates young tannic reds and leaves sediment behind in mature bottles—it is never used to chill wine.',
  },
  {
    id: 'wine-medium-07',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'A guest wants a lush, warming, dark-fruited Italian red by the glass to match a grilled ribeye steak or slow-braised beef. Which BTG pour fits best?',
    options: [
      'Vistamonte Barbera',
      'Fresco di Masi',
      'Buitenverwachting Cabernet / Merlot',
      'Tormaresca Nèprica Primitivo',
    ],
    correctIndex: 3,
    tip: 'Primitivo from Puglia delivers generous blackberry, plum, and sweet spice flavours with supple richness for chargrilled steaks.',
  },
  {
    id: 'wine-medium-08',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: Delicate, mature Burgundy Pinot Noirs like Tollot-Beaut Savigny-lès-Beaune should always be vigorously splash-decanted an hour before service.',
    correctAnswer: false,
    tip: 'False! Fragile, aromatic Pinot Noir can lose delicate floral nuances with aggressive aeration; pour gently or decant briefly only for sediment.',
  },
  {
    id: 'wine-medium-09',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'A guest finishes dinner with blue cheese or an apricot tart and asks for our classic sweet Bordeaux wine served in a 375 ml half-bottle. Which wine do you bring?',
    options: [
      'La Fleur d’Or Sauternes Half',
      'Buitenverwachting 1769 Muscat',
      'Mezzacorona Rotari Cuvée 28+',
      'Charmes de Kirwan (Margaux)',
    ],
    correctIndex: 0,
    tip: 'La Fleur d’Or Sauternes comes in a 375 ml half-bottle and pairs classically with blue cheeses (like Stilton) and stone-fruit desserts.',
  },
  {
    id: 'wine-medium-10',
    type: 'match-pairs',
    category: 'wines',
    level: 'medium',
    prompt:
      'Match each Mute Swan white or rosé wine to the pub dish it pairs with best:',
    pairs: [
      {
        left: 'Tormaresca Calafuria Negroamaro Rosato',
        right: 'Grilled prawns and Mediterranean salads',
      },
      {
        left: 'Riesling Weinhaus (Germany)',
        right: 'Spiced Asian dishes or crispy pork belly',
      },
      {
        left: 'Buitenverwachting Sauvignon Blanc',
        right: 'Goat’s cheese tart and green herb salads',
      },
    ],
    tip: 'Crisp rosato shines with seafood, off-dry Riesling tames chilli heat, and zesty Sauvignon Blanc cuts cleanly through goat’s cheese.',
  },

  // ===================== 2. GRAPE VARIETIES & WINE IDENTITY (11) =====================
  {
    id: 'wine-medium-11',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'When a guest orders Hamelin Chablis 1er Cru Vau Ligneau or Saint-Aubin, which single grape variety is in the bottle?',
    options: ['Sauvignon Blanc', 'Aligoté', 'Chardonnay', 'Pinot Blanc'],
    correctIndex: 2,
    tip: 'White Burgundy—from Chablis in the north to Saint-Aubin in the Côte de Beaune—is made from Chardonnay.',
  },
  {
    id: 'wine-medium-12',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Guests sometimes ask if Umani Ronchi Pecorino Vellodoro is flavoured with sheep’s cheese. What does "Pecorino" actually refer to on this wine label?',
    options: [
      'A coastal DOC appellation in southern Marche',
      'A native Italian white grape variety',
      'A traditional blend of Pinot Grigio and Trebbiano',
      'A sweet sparkling wine style made in Tuscany',
    ],
    correctIndex: 1,
    tip: 'Pecorino is an ancient native white grape of Marche and Abruzzo—its name links to shepherding routes, not cheese flavour.',
  },
  {
    id: 'wine-medium-13',
    type: 'match-pairs',
    category: 'wines',
    level: 'medium',
    prompt:
      'Decode each French place-named red on The Mute Swan list to its primary grape variety:',
    pairs: [
      { left: 'Duboeuf Fleurie La Madone', right: 'Gamay' },
      { left: 'Chinon Rouge (Loire)', right: 'Cabernet Franc' },
      {
        left: 'Ferraton Châteauneuf-du-Pape Le Parvis',
        right: 'Grenache (with Syrah & Mourvèdre)',
      },
    ],
    tip: 'Knowing that Fleurie is Gamay, Chinon is Cabernet Franc, and Châteauneuf-du-Pape is Grenache-led unlocks French lists.',
  },
  {
    id: 'wine-medium-14',
    type: 'match-pairs',
    category: 'wines',
    level: 'medium',
    prompt:
      'Decode each Italian place-named red on The Mute Swan list to its primary grape variety:',
    pairs: [
      { left: 'Prunotto Barbaresco', right: 'Nebbiolo' },
      { left: 'Umani Ronchi San Lorenzo Rosso Conero', right: 'Montepulciano' },
      { left: 'Morellino di Scansano', right: 'Sangiovese' },
    ],
    tip: 'Barbaresco is 100% Nebbiolo, Rosso Conero showcases Marche Montepulciano, and "Morellino" is coastal Tuscany’s name for Sangiovese.',
  },
  {
    id: 'wine-medium-15',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'Three of these Mute Swan wines are made predominantly or entirely from Chardonnay—which one is NOT?',
    options: [
      'Conde Valdemar Rioja Blanco',
      'Mezzacorona Rotari Cuvée 28+',
      'Dog Point Chardonnay',
      'Antinori Castello della Sala Bramìto',
    ],
    correctIndex: 0,
    tip: 'Conde Valdemar Rioja Blanco is led by Viura (Macabeo); Rotari Cuvée 28+, Dog Point, and Antinori Bramìto are Chardonnay.',
  },
  {
    id: 'wine-medium-16',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: Conde Valdemar Rioja Blanco is crafted predominantly from Viura (also known as Macabeo), Rioja’s classic white grape variety.',
    correctAnswer: true,
    tip: 'True! Viura forms the backbone of Conde Valdemar Rioja Blanco, bringing orchard fruit, citrus freshness, and lees-aged texture.',
  },
  {
    id: 'wine-medium-17',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which Spanish red grape variety leads both Fincas Valdemacuco Crianza (Ribera del Duero) and Conde Valdemar Rioja Reserva?',
    options: ['Garnacha', 'Monastrell', 'Mencía', 'Tempranillo'],
    correctIndex: 3,
    tip: 'Tempranillo (also known locally as Tinto Fino in Ribera del Duero) is Spain’s flagship noble red grape.',
  },
  {
    id: 'wine-medium-18',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which black grape variety makes up Mánnara from Sicily on The Mute Swan red wine list?',
    options: ['Syrah', 'Nero d’Avola', 'Primitivo', 'Nerello Mascalese'],
    correctIndex: 0,
    tip: 'Mánnara Syrah thrives in sunny western Sicily, offering ripe blackberry, dark plum, and cracked black pepper.',
  },
  {
    id: 'wine-medium-19',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'Three of these reds on our list are 100% Pinot Noir—which one is made from Gamay instead?',
    options: [
      'Tollot-Beaut Savigny-lès-Beaune',
      'Henri de Villamont Bourgogne Prestige',
      'Duboeuf Fleurie La Madone',
      'Buena Vista North Coast Red',
    ],
    correctIndex: 2,
    tip: 'Duboeuf Fleurie La Madone is a Cru Beaujolais made from Gamay; the other three are classic Pinot Noirs from Burgundy and California.',
  },
  {
    id: 'wine-medium-20',
    type: 'multi-select',
    category: 'wines',
    level: 'medium',
    prompt:
      'Select ALL two grape varieties blended together in Norton Lote Negro from Argentina’s Uco Valley:',
    options: ['Malbec', 'Primitivo', 'Cabernet Franc', 'Sangiovese'],
    correctIndices: [0, 2],
    tip: 'Norton Lote Negro pairs lush Uco Valley Malbec (~60%) with aromatic, structured Cabernet Franc (~40%).',
  },
  {
    id: 'wine-medium-21',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Ridge Geyserville from Sonoma County is one of California’s benchmark heritage blends—which grape variety takes the lead role?',
    options: ['Cabernet Sauvignon', 'Zinfandel', 'Pinot Noir', 'Merlot'],
    correctIndex: 1,
    tip: 'Geyserville is a Zinfandel-led field blend supported by Carignane, Petite Sirah, and Alicante Bouschet/Mataro.',
  },

  // ===================== 3. REGIONS, TERROIR & PRODUCER GEOGRAPHY (10) =====================
  {
    id: 'wine-medium-22',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which renowned northern Greek appellation is home to Thymiopoulos Xinomavro?',
    options: ['Santorini', 'Nemea', 'Naoussa', 'Drama'],
    correctIndex: 2,
    tip: 'Naoussa in Macedonia is Xinomavro’s spiritual home, producing structured, aromatic reds often likened to Nebbiolo.',
  },
  {
    id: 'wine-medium-23',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Morandé Gewürztraminer on our white list is grown in which cool coastal Chilean valley?',
    options: [
      'Uco Valley, Argentina',
      'Maipo Valley, Chile',
      'Colchagua Valley, Chile',
      'Casablanca Valley, Chile',
    ],
    correctIndex: 3,
    tip: 'Pacific ocean fog keeps Chile’s Casablanca Valley cool—ideal for aromatic, crisp Gewürztraminer, Sauvignon Blanc, and Pinot Noir.',
  },
  {
    id: 'wine-medium-24',
    type: 'match-pairs',
    category: 'wines',
    level: 'medium',
    prompt:
      'Match each distinctive white wine on our list to its home wine region:',
    pairs: [
      { left: 'Casal Caeiro Albariño Sobre Lías', right: 'Rías Baixas, Spain' },
      { left: 'Muré Riesling Calcaires Jaunes', right: 'Alsace, France' },
      { left: 'Kooyong Pinot Gris', right: 'Mornington Peninsula, Australia' },
    ],
    tip: 'Cool coastal Rías Baixas, dry-climate Alsace, and maritime Mornington Peninsula each produce vivid, terroir-driven whites.',
  },
  {
    id: 'wine-medium-25',
    type: 'match-pairs',
    category: 'wines',
    level: 'medium',
    prompt:
      'Match each Italian producer on The Mute Swan wine list to its home region:',
    pairs: [
      { left: 'Pala Vermentino Soprasole', right: 'Sardinia' },
      { left: 'Tormaresca (Nèprica & Calafuria)', right: 'Puglia' },
      { left: 'Ca’ del Bosco Franciacorta', right: 'Lombardy' },
    ],
    tip: 'Pala is a Sardinian specialist, Tormaresca is Antinori’s estate in Puglia, and Franciacorta lies in Lombardy.',
  },
  {
    id: 'wine-medium-26',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Buitenverwachting—producer of our Cabernet/Merlot, Sauvignon Blanc, and 1769 Muscat—is located in which historic South African wine ward?',
    options: ['Constantia', 'Stellenbosch', 'Franschhoek', 'Swartland'],
    correctIndex: 0,
    tip: 'Constantia, just south of Cape Town, enjoys cool Atlantic ocean breezes ideal for crisp Sauvignon Blanc and historic sweet Muscat.',
  },
  {
    id: 'wine-medium-27',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'Three of these Italian red wines hail from Piedmont in north-west Italy—which one comes from Veneto instead?',
    options: [
      'Prunotto Barbaresco',
      'Brolo Campofiorin Oro',
      'Diego Morra Nebbiolo',
      'Vistamonte Barbera',
    ],
    correctIndex: 1,
    tip: 'Masi Brolo Campofiorin Oro is a Veronese red from Veneto; Barbaresco, Diego Morra Nebbiolo, and Vistamonte Barbera are Piedmontese.',
  },
  {
    id: 'wine-medium-28',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: Dog Point Chardonnay comes from Central Otago in New Zealand, while Morandé Gewürztraminer comes from Mendoza in Argentina.',
    correctAnswer: false,
    tip: 'False! Dog Point is a benchmark Marlborough producer in New Zealand, and Morandé Gewürztraminer hails from Chile’s cool Casablanca Valley.',
  },
  {
    id: 'wine-medium-29',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which Portuguese wine region produces Prunus Branco, a crisp mineral white blend led by the native Encruzado grape?',
    options: ['Alentejo', 'Dão', 'Douro', 'Vinho Verde'],
    correctIndex: 1,
    tip: 'Mountainous and granite-rich, Portugal’s Dão region produces vibrant, mineral white blends alongside Quinta da Lixa from Vinho Verde.',
  },
  {
    id: 'wine-medium-30',
    type: 'multi-select',
    category: 'wines',
    level: 'medium',
    prompt:
      'Select ALL three place-named wines on The Mute Swan list that come from France:',
    options: [
      'Hamelin Chablis 1er Cru Vau Ligneau',
      'Ferraton Châteauneuf-du-Pape Le Parvis',
      'Prunotto Barbaresco',
      'Charmes de Kirwan',
    ],
    correctIndices: [0, 1, 3],
    tip: 'Chablis (Burgundy), Châteauneuf-du-Pape (Rhône), and Charmes de Kirwan (Margaux, Bordeaux) are French; Barbaresco comes from Piedmont, Italy.',
  },
  {
    id: 'wine-medium-31',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which celebrated Left Bank Bordeaux appellation produces Charmes de Kirwan?',
    options: ['Pauillac', 'Saint-Émilion', 'Saint-Julien', 'Margaux'],
    correctIndex: 3,
    tip: 'Charmes de Kirwan is the second wine of Château Kirwan in Margaux, known for perfumed, supple Cabernet-led claret.',
  },

  // ===================== 4. LABEL UNDERSTANDING & CLASSIFICATIONS (10) =====================
  {
    id: 'wine-medium-32',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'On Casal Caeiro Albariño Sobre Lías, what does the Spanish phrase "Sobre Lías" tell you about the wine?',
    options: [
      'It was aged on its fine yeast lees',
      'It was fermented in seasoned oak barrels',
      'It was harvested late for riper fruit',
      'It was fortified with neutral grape spirit',
    ],
    correctIndex: 0,
    tip: 'Ageing "sobre lías" (on the fine dead yeast lees) gives crisp Rías Baixas Albariño extra body, creamier mouthfeel, and savoury depth.',
  },
  {
    id: 'wine-medium-33',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'Why do wines like Badet Clément Viognier and Cap au Sud Chardonnay carry the "IGP Pays d’Oc" label rather than a village AOC?',
    options: [
      'It marks a stricter single-vineyard tier above village AOC',
      'It certifies organic grape growing across southern France',
      'It permits flexible varietal labelling across Languedoc',
      'It indicates the wine is blended from imported bulk grapes',
    ],
    correctIndex: 2,
    tip: 'IGP Pays d’Oc covers the wider Languedoc-Roussillon region, letting producers label wines clearly by grape variety (like Viognier or Chardonnay) with broader blending freedom than village AOCs.',
  },
  {
    id: 'wine-medium-34',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: In Italian wine classification, DOCG (such as Barbaresco, Chianti Classico Riserva, and Franciacorta) sits at a stricter, higher quality tier than DOC and IGT.',
    correctAnswer: true,
    tip: 'True! DOCG (Denominazione di Origine Controllata e Garantita) enforces the tightest production rules and mandatory tasting checks.',
  },
  {
    id: 'wine-medium-35',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'On Villa Antinori Chianti Classico Riserva, what do the terms "Classico" and "Riserva" signify?',
    options: [
      'Classico means old-vine fruit; Riserva means single-estate bottling',
      'Classico means historic core zone; Riserva means extended ageing',
      'Classico means 100% Sangiovese; Riserva means late-harvest grapes',
      'Classico means sweet sparkling wine; Riserva means screwcap seal',
    ],
    correctIndex: 1,
    tip: 'Chianti Classico is the historic core zone between Florence and Siena, and Riserva requires longer cellar ageing (at least 24 months).',
  },
  {
    id: 'wine-medium-36',
    type: 'multi-select',
    category: 'wines',
    level: 'medium',
    prompt:
      'Select ALL true statements comparing Spanish ageing labels Crianza (e.g., Fincas Valdemacuco) and Reserva (e.g., Conde Valdemar Rioja):',
    options: [
      'Reserva requires a longer minimum ageing period than Crianza',
      'Crianza means the wine has never touched oak and is bottled immediately',
      'Both indicate regulated minimum ageing times in oak and bottle before release',
      'Reserva is a classification reserved exclusively for white wines',
    ],
    correctIndices: [0, 2],
    tip: 'Spanish Crianza and Reserva denote legally enforced oak-and-bottle ageing tiers, with Reserva aged longer for extra spice and complexity.',
  },
  {
    id: 'wine-medium-37',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'Three of these Italian red wines hold top DOCG status—which one is bottled as an IGT?',
    options: [
      'Prunotto Barbaresco',
      'Masi Costasera Amarone Classico',
      'Fresco di Masi',
      'Morellino di Scansano',
    ],
    correctIndex: 2,
    tip: 'Fresco di Masi is classified as Rosso Verona IGT; Barbaresco, Amarone della Valpolicella, and Morellino di Scansano are DOCG appellations.',
  },
  {
    id: 'wine-medium-38',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'What does "1er Cru" (Premier Cru) on Hamelin Chablis 1er Cru Vau Ligneau indicate?',
    options: [
      'The highest top-tier vineyard rank in all of Burgundy',
      'A regional wine tier ranked below village Chablis',
      'A sparkling white wine fermented in pressurised tanks',
      'A classified vineyard site ranked above village Chablis',
    ],
    correctIndex: 3,
    tip: 'In Burgundy, Premier Cru (1er Cru) sits between Village and Grand Cru, highlighting superior classified hillside vineyards (climats) like Vau Ligneau.',
  },
  {
    id: 'wine-medium-39',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'What does "28+" stand for on Mezzacorona Rotari Cuvée 28+ (Trentodoc)?',
    options: [
      '28% Pinot Noir blended with local Chardonnay',
      'At least 28 months of bottle ageing on yeast lees',
      'A dosage of 28 grams per litre of added sugar',
      'Grapes sourced from 28 different Italian regions',
    ],
    correctIndex: 1,
    tip: 'Rotari Cuvée 28+ matures on its lees in bottle for a minimum of 28 months, creating fine bubbles and brioche complexity.',
  },
  {
    id: 'wine-medium-40',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'Which of these French wines carries a regional IGP label rather than a stricter AOC appellation?',
    options: [
      'Cap au Sud Chardonnay',
      'Tollot-Beaut Savigny-lès-Beaune',
      'Ferraton Côtes du Rhône White',
      'Charmes de Kirwan',
    ],
    correctIndex: 0,
    tip: 'Cap au Sud Chardonnay is IGP Pays d’Oc; Savigny-lès-Beaune, Côtes du Rhône, and Margaux are all AOC appellations.',
  },
  {
    id: 'wine-medium-41',
    type: 'multi-select',
    category: 'wines',
    level: 'medium',
    prompt:
      'Select ALL accurate label facts about Ca’ del Bosco Franciacorta Cuvée Prestige Ed. 44:',
    options: [
      'It is produced by the Charmat tank method like standard Prosecco',
      '"Ed. 44" denotes the 44th edition blend crafted with reserve wines',
      'Franciacorta holds Italy’s DOCG classification for traditional-method sparkling wine',
      'It is a still sweet dessert wine from Sicily',
    ],
    correctIndices: [1, 2],
    tip: 'Franciacorta is Lombardy’s flagship Metodo Classico DOCG sparkling wine, and Ed. 44 marks the 44th annual assemblage.',
  },

  // ===================== 5. WINEMAKING PROCESSES & STYLES (9) =====================
  {
    id: 'wine-medium-42',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'How does Masi Costasera Amarone Classico achieve its intense concentration, dried-fig richness, and velvety full body?',
    options: [
      'By ageing the wine in charred oak for five full years',
      'By fermenting late-harvest grapes frozen on the vine',
      'By air-drying harvested grapes via Appassimento',
      'By fortifying the red wine with clear Italian grappa',
    ],
    correctIndex: 2,
    tip: 'Appassimento air-dries Corvina, Rondinella, and Molinara grapes on bamboo racks (arele) for months, concentrating sugars and flavours before fermentation.',
  },
  {
    id: 'wine-medium-43',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'What winemaking approach defines Masi Brolo Campofiorin Oro, evolving from Masi’s celebrated Ripasso heritage?',
    options: [
      'Re-fermenting young red wine with semi-dried grapes',
      'Fermenting whole uncrushed bunches under carbon dioxide',
      'Ageing finished Valpolicella in chestnut casks for six years',
      'Pressing black grapes immediately with zero skin contact',
    ],
    correctIndex: 0,
    tip: 'Brolo Campofiorin Oro uses Masi’s double-fermentation method—re-fermenting young Veronese red wine with fresh semi-dried Appassimento grapes for plush richness between Valpolicella and Amarone.',
  },
  {
    id: 'wine-medium-44',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: Both Mezzacorona Rotari Cuvée 28+ and Ca’ del Bosco Franciacorta get their bubbles from secondary fermentation in pressurised stainless-steel tanks (the Charmat method), just like Prosecco.',
    correctAnswer: false,
    tip: 'False! Both Trentodoc and Franciacorta use Metodo Classico (Traditional Method)—secondary fermentation inside each individual bottle.',
  },
  {
    id: 'wine-medium-45',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'What natural vineyard phenomenon in Bordeaux concentrates the sugars and creates honeyed marmalade notes in La Fleur d’Or Sauternes?',
    options: [
      'Deep winter frost freezing grapes on the vine',
      'Late-autumn raisining under dry desert winds',
      'Volcanic ash warming the vineyard overnight',
      'Noble Rot (Botrytis cinerea) on ripe grapes',
    ],
    correctIndex: 3,
    tip: 'Morning river mists and warm afternoons encourage Botrytis cinerea (Noble Rot), which pierces grape skins and evaporates water, leaving intensely sweet juice with honey, saffron, and marmalade aromatics.',
  },
  {
    id: 'wine-medium-46',
    type: 'true-false',
    category: 'wines',
    level: 'medium',
    prompt:
      'True or False: Malolactic fermentation (MLF) softens sharp green-apple acidity into a rounder, creamier texture—common in oaked Chardonnays like Joel Gott.',
    correctAnswer: true,
    tip: 'True! MLF converts tart malic acid into softer lactic acid, lending silky body and subtle buttery warmth to many oaked Chardonnays and nearly all red wines.',
  },
  {
    id: 'wine-medium-47',
    type: 'multiple-choice',
    category: 'wines',
    level: 'medium',
    prompt:
      'A guest prefers crisp, mineral Chardonnay without buttery oak. Comparing Hamelin Chablis 1er Cru Vau Ligneau with Joel Gott Chardonnay, how is Hamelin Chablis vinified and aged?',
    options: [
      'Fermented in used French oak barrels with extended bâtonnage',
      'Split evenly between new French oak barriques and steel tanks',
      'Fermented and aged entirely in stainless-steel tanks',
      'Matured for 24 months in heavily charred American oak casks',
    ],
    correctIndex: 2,
    tip: 'Domaine Hamelin vinifies and ages Vau Ligneau purely in stainless steel with zero oak to preserve razor-sharp citrus and chalky Chablis minerality.',
  },
  {
    id: 'wine-medium-48',
    type: 'odd-one-out',
    category: 'wines',
    level: 'medium',
    prompt:
      'Three of these Mute Swan white wines are fermented and aged entirely without oak to keep them crisp and vibrant—which one uses oak barrel fermentation for a portion of its blend?',
    options: [
      'Quinta da Lixa Vinho Verde Anjos de Portugal',
      'Antinori Bramìto Chardonnay',
      'Picpoul (Languedoc)',
      'Umani Ronchi Pecorino Vellodoro',
    ],
    correctIndex: 1,
    tip: 'Antinori Castello della Sala Bramìto blends barrel-fermented Chardonnay with stainless-steel lots for creamy texture; the other three are strictly unoaked.',
  },
  {
    id: 'wine-medium-49',
    type: 'multi-select',
    category: 'wines',
    level: 'medium',
    prompt:
      'Select ALL accurate winemaking traits of Fresco di Masi (Veneto) on our by-the-glass red list:',
    options: [
      'Crafted from 100% organic grapes harvested during the coolest hours',
      'Aged for 36 months in heavily toasted new oak barriques',
      'Left unfiltered to preserve natural fruit purity',
      'Zero wood ageing and a lighter, juicy, lower-alcohol profile',
    ],
    correctIndices: [0, 2, 3],
    tip: 'Fresco di Masi is Masi’s organic, unfiltered, zero-oak "by subtraction" wine—bright, fresh, and naturally lower in alcohol.',
  },
  {
    id: 'wine-medium-50',
    type: 'match-pairs',
    category: 'wines',
    level: 'medium',
    prompt:
      'Match each Mute Swan wine to the signature winemaking process behind its style:',
    pairs: [
      {
        left: 'Masi Costasera Amarone Classico',
        right: 'Appassimento (air-drying grapes before fermentation)',
      },
      {
        left: 'Mezzacorona Rotari Cuvée 28+',
        right: 'Metodo Classico (bottle fermentation on lees)',
      },
      {
        left: 'La Fleur d’Or Sauternes Half',
        right: 'Noble Rot (Botrytis cinerea concentrating sugars)',
      },
    ],
    tip: 'Connecting key winemaking methods to specific bottles on our list helps you explain why premium wines taste—and cost—what they do.',
  },
];
