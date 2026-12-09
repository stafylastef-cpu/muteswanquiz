import type { Question } from '../../src/types/quiz';

export const BEERS_EXTREME_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. DEEP BEER HISTORY & PUB MYTHS (12 Questions: beer-extreme-01 to 12)
  // =========================================================================
  {
    id: 'beer-extreme-01',
    category: 'beers',
    level: 'extreme',
    prompt:
      "In 1759, Arthur Guinness signed the famous 9,000-year lease at St. James's Gate in Dublin. What was the annual rent?",
    options: ['£15 per year', '£45 per year', '£150 per year', '£450 per year'],
    correctIndex: 1,
    tip: "Arthur Guinness leased the four-acre St. James's Gate site for £45 a year—Guinness later bought the freehold outright, making the 9,000-year lease a famous archival keepsake.",
  },
  {
    id: 'beer-extreme-02',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What lies at the heart of the century-long trademark dispute between Czech Budvar and American Budweiser?',
    options: [
      'Ownership of the original 1842 Pilsner Urquell yeast strain',
      'Rights to use Czech Saaz hops in exported bottled lagers',
      'Geographic name ("from Budweis") versus a registered brand trademark',
      'Exclusive rights to sell beechwood-aged lager in European pubs',
    ],
    correctIndex: 2,
    tip: '"Budweiser" historically meant beer from the Bohemian city of Budweis (České Budějovice)—which is why Budvar sells as Czechvar in North America while US Budweiser sells as "Bud" in much of Europe.',
  },
  {
    id: 'beer-extreme-03',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Why was yeast completely missing from Germany’s original 1516 Reinheitsgebot (Beer Purity Law)?',
    options: [
      'Bavarian guilds taxed yeast separately as a baking ingredient',
      'Wild oak-barrel fermentation did not require brewer’s yeast',
      'Lager yeast was kept a secret by royal Munich monasteries',
      'Yeast’s biological role in fermentation was not discovered until the 1850s',
    ],
    correctIndex: 3,
    tip: 'The 1516 decree listed only water, barley, and hops—brewers reused foam from previous batches, but Louis Pasteur didn’t identify yeast as a living organism until 1857.',
  },
  {
    id: 'beer-extreme-04',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which historic milestone links Clement Chevallier to the year 1728 on The Mute Swan’s draught cider tap?',
    options: [
      'He planted the orchards and began pressing cyder at Aspall Hall, Suffolk',
      'He founded Somerset’s first commercial apple-press in Taunton',
      'He introduced Swedish fruit cider recipes to East Anglia',
      'He patented the first wooden cider press in Herefordshire',
    ],
    correctIndex: 0,
    tip: 'Clement Chevallier planted the orchards at Aspall Hall in Suffolk in 1728—honoured today on Aspall’s "1728" heritage bottlings.',
  },
  {
    id: 'beer-extreme-05',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Who founded St Austell Brewery in Cornwall in 1851, and which classic beer still carries his initials?',
    options: [
      'George Hicks — HSB (Hicks Special Bitter)',
      'Walter Hicks — HSD (Hicks Special Draught)',
      'William Tregenna — WTD (Westcountry Traditional Draught)',
      'John Fuller — JFB (Jubilee Flagship Bitter)',
    ],
    correctIndex: 1,
    tip: 'Cornish maltster and wine merchant Walter Hicks mortgaged his farm for £1,500 in 1851 to start St Austell Brewery, which still brews our House Bitter.',
  },
  {
    id: 'beer-extreme-06',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What does the name "Pacífico" on our Mexican bottled lager refer to, and in which coastal city was it founded in 1900?',
    options: [
      'The Pacific Ocean — Acapulco',
      'The Pacific Ocean — Veracruz',
      'The Pacific Ocean — Mazatlán',
      'The Pacific Ocean — Cancún',
    ],
    correctIndex: 2,
    tip: 'Three German brewers founded Cervecería del Pacífico in the Pacific port of Mazatlán, Sinaloa—its label still shows the local lighthouse (El Faro) inside a life preserver.',
  },
  {
    id: 'beer-extreme-07',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Why does the bottle of Peroni Nastro Azzurro carry a blue ribbon motif?',
    options: [
      'It honours the blue waters of the Bay of Naples',
      'It marks a 1963 Milan brewing gold medal',
      'It represents the Italian national football team’s blue shirts',
      'It commemorates the Italian liner SS Rex winning the 1933 Blue Riband',
    ],
    correctIndex: 3,
    tip: '"Nastro Azzurro" translates literally to "Blue Ribbon"—celebrating the Italian ocean liner SS Rex setting the 1933 transatlantic speed record.',
  },
  {
    id: 'beer-extreme-08',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What does the German word "Löwenbräu" translate to in English?',
    options: [
      'Lion’s Brew',
      'Golden Brew',
      'Royal Brew',
      'Bavarian Brew',
    ],
    correctIndex: 0,
    tip: 'Löwenbräu ("Lion’s Brew") is one of the six historic Munich breweries officially permitted to pour at Oktoberfest.',
  },
  {
    id: 'beer-extreme-09',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What is the origin of the name "Naked Ladies" for Twickenham Fine Ales’ flagship golden ale?',
    options: [
      'A Victorian pub sign on Twickenham riverside',
      'The marble water-nymph statues in Twickenham’s York House gardens',
      'A historic Thames rowing crew from Eel Pie Island',
      'A 19th-century hop variety grown in Middlesex',
    ],
    correctIndex: 1,
    tip: 'Locals nicknamed the sculpted marble Oceanides (water-nymph) fountain in York House gardens "The Naked Ladies"—a great local story to share when pouring a pint.',
  },
  {
    id: 'beer-extreme-10',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which campaign group was founded in 1971 by four British pub-goers to protect traditional cask-conditioned real ale?',
    options: [
      'SIBA (Society of Independent Brewers)',
      'BBPA (British Beer & Pub Association)',
      'CAMRA (Campaign for Real Ale)',
      'Cask Marque',
    ],
    correctIndex: 2,
    tip: 'CAMRA was founded in 1971 to fight the rise of bland, pasteurised keg beers and now runs the Great British Beer Festival and Champion Beer of Britain awards.',
  },
  {
    id: 'beer-extreme-11',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What does the word "Trappist" legally guarantee on a Belgian beer bottle?',
    options: [
      'The beer is at least 8% ABV and bottle-conditioned',
      'The beer is brewed with Belgian candi sugar and coriander',
      'The beer is aged in oak barrels for at least twelve months',
      'The beer is brewed inside a Trappist monastery under monks’ supervision',
    ],
    correctIndex: 3,
    tip: 'Authentic Trappist beers (like Chimay, Orval, or Westmalle) must be brewed within monastery walls, with profits going to the monastery and charity—unlike "Abbey" beers.',
  },
  {
    id: 'beer-extreme-12',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Before "stout" became a dark roasted beer style, what did the word "stout" originally mean on 18th-century British tavern boards?',
    options: [
      'Strong or high-ABV beer of any colour (such as "stout pale ale")',
      'Any dark beer brewed exclusively in Dublin',
      'Unfiltered cask beer served straight from the barrel',
      'Sweet milk-sugar beer prescribed for hospital patients',
    ],
    correctIndex: 0,
    tip: '"Stout" simply meant "strong"—stronger porters were called "stout porters", which eventually shortened to "stout".',
  },

  // =========================================================================
  // 2. CELLAR TROUBLESHOOTING, OFF-FLAVOURS & DISPENSE (14 Questions: beer-extreme-13 to 26)
  // =========================================================================
  {
    id: 'beer-extreme-13',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A guest returns a pint of lager saying it tastes strangely of butterscotch or buttered popcorn. What is the most likely pub-side cause?',
    options: [
      'The glass was rinsed with cold water before pouring',
      'Unclean beer lines harbouring bacteria that produce diacetyl',
      'The keg was chilled too cold at 2°C instead of 4°C',
      'Too much nitrogen gas was blended into the lager line',
    ],
    correctIndex: 1,
    tip: 'A slick, buttery or butterscotch off-flavour (diacetyl) in draught beer is the classic warning sign of overdue or poorly cleaned beer lines.',
  },
  {
    id: 'beer-extreme-14',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A cask ale has been tapped for six days and starts smelling sharply of vinegar. What has happened?',
    options: [
      'The cellar cooled down by two degrees overnight',
      'The cask finings settled too quickly at the bottom',
      'Air let bacteria turn alcohol into acetic acid',
      'The handpump sparkler was screwed on too tightly',
    ],
    correctIndex: 2,
    tip: 'Once a cask is vented to cellar air, oxygen and wild Acetobacter gradually turn alcohol into vinegar—most casks are best served within 3 to 5 days of tapping.',
  },
  {
    id: 'beer-extreme-15',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Why do green or clear glass beer bottles sometimes smell "skunky" after sitting in direct sunlight behind a bright bar?',
    options: [
      'Sunlight boils the alcohol inside the sealed glass neck',
      'Warmth causes the metal crown cap to rust into the beer',
      'UV rays kill the carbonation and turn malt into vinegar',
      'Light reacts with hop compounds to create skunky sulphur aromas',
    ],
    correctIndex: 3,
    tip: 'This is called "lightstruck" beer—brown bottles and cans block UV light far better, so always keep clear/green bottles (like Peroni or Pacífico) out of direct sun.',
  },
  {
    id: 'beer-extreme-16',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A bottled IPA tastes flat, dull, and faintly of wet cardboard. What fault is this?',
    options: [
      'Oxidation (staling from age, heat, or oxygen exposure)',
      'Chill haze from storing the fridge too cold',
      'Over-carbonation during bottling at the brewery',
      'Too many dry hops left in the bottle sediment',
    ],
    correctIndex: 0,
    tip: 'Papery, wet-cardboard notes mean the beer is oxidised and stale—rotate fridge stock strictly (FIFO) and keep hop-forward craft beers cold and fresh.',
  },
  {
    id: 'beer-extreme-17',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A draught lager tap suddenly starts pouring almost pure foam ("fobbing"). Which cellar issue is the most common culprit?',
    options: [
      'The beer glass is too cold and wet',
      'Warm cellar/line temperature or incorrect gas pressure',
      'The brewery used too much wheat malt in the keg',
      'The tap nozzle was cleaned too recently',
    ],
    correctIndex: 1,
    tip: 'Warm beer cannot hold CO₂ in solution, so it breaks out as wild foam—check the cellar cooler, Python cooling loop, and gas regulator before blaming the keg.',
  },
  {
    id: 'beer-extreme-18',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What is the ideal cellar storage temperature range for traditional British cask-conditioned ale?',
    options: [
      '2°C to 4°C',
      '6°C to 8°C',
      '11°C to 13°C',
      '16°C to 18°C',
    ],
    correctIndex: 2,
    tip: 'Cask ale shines at 11–13°C—too cold kills its malt and hop aromas (and causes chill haze), while too warm speeds up spoilage and wild fobbing.',
  },
  {
    id: 'beer-extreme-19',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What does "stillaging" a fresh cask of ale in the cellar mean?',
    options: [
      'Shaking the cask vigorously to mix the yeast before tapping',
      'Chilling the cask to 0°C for 12 hours before venting',
      'Connecting the cask to a high-pressure CO₂ cylinder',
      'Resting the cask undisturbed on a rack so yeast and finings settle',
    ],
    correctIndex: 3,
    tip: 'A fresh cask typically needs 24–48 hours of stillaging so sediment drops to the bottom and the beer pours bright and clean.',
  },
  {
    id: 'beer-extreme-20',
    category: 'beers',
    level: 'extreme',
    prompt:
      'In cask ale cellar management, what is the difference between a "soft spile" and a "hard spile"?',
    options: [
      'Soft spiles vent gas; hard spiles seal the cask',
      'Soft spiles are plastic taps; hard spiles are brass taps',
      'Soft spiles are used for lagers; hard spiles are used for ciders',
      'Soft spiles seal the cask shut; hard spiles let air rush in',
    ],
    correctIndex: 0,
    tip: 'Use a porous soft spile to let excess fermentation gas escape when conditioning, then switch to a hard spile to retain gentle carbonation and protect the beer overnight.',
  },
  {
    id: 'beer-extreme-21',
    category: 'beers',
    level: 'extreme',
    prompt:
      'How does screwing a "sparkler" onto the end of a cask ale handpump nozzle change the pint?',
    options: [
      'It filters out all yeast so the pint becomes vegan',
      'It forces beer through tiny holes for a tighter, creamier head and softer hop bite',
      'It chills the cask ale down to lager temperature',
      'It adds extra CO₂ gas from the cellar cylinder',
    ],
    correctIndex: 1,
    tip: 'Sparklers are beloved in northern England for thick, creamy heads; southern pubs often pour without one for a looser head and punchier hop aroma.',
  },
  {
    id: 'beer-extreme-22',
    category: 'beers',
    level: 'extreme',
    prompt:
      'How often should draught beer lines in a busy UK pub typically be cleaned to prevent yeast and bacteria build-up?',
    options: [
      'Once every 24 hours',
      'Once every month',
      'Every 7 days (weekly)',
      'Only when a keg runs empty',
    ],
    correctIndex: 2,
    tip: 'Weekly line cleaning with proper line-cleaner and a thorough fresh-water flush keeps pours tasting brewery-fresh and prevents buttery off-flavours.',
  },
  {
    id: 'beer-extreme-23',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What does "lacing" on the inside of a pint glass tell a bartender?',
    options: [
      'The glass was washed with too much rinse aid',
      'The beer has gone flat and lost its carbonation',
      'The draught line needs an immediate chemical clean',
      'The glass is properly "beer-clean" and the beer has good head retention',
    ],
    correctIndex: 3,
    tip: 'Neat rings of foam clinging down the glass as the guest drinks ("Belgian lace") are the gold standard of a spotless, grease-free glass.',
  },
  {
    id: 'beer-extreme-24',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Why should you never wash beer glasses in the same dishwasher cycle as greasy food plates or milk-stained coffee cups?',
    options: [
      'Food fats and milk oils coat the glass and destroy beer foam',
      'Dishwasher steam melts the legal pint stamp off the glass',
      'Plate detergent turns pale lager hazy and sour',
      'Hot water cracks thick pint glasses on contact',
    ],
    correctIndex: 0,
    tip: 'Always use a dedicated glasswasher with beer-safe detergent—even invisible traces of cooking fat or milk will kill a pint’s head instantly.',
  },
  {
    id: 'beer-extreme-25',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What is a "cask breather" (aspirator) used for in a pub cellar?',
    options: [
      'It chills a cask ale down to 3°C like a keg lager',
      'It replaces drawn beer with atmospheric CO₂',
      'It pumps high-pressure nitrogen into bitter to mimic Guinness',
      'It filters out isinglass finings before the beer reaches the tap',
    ],
    correctIndex: 1,
    tip: 'A cask breather keeps oxygen out without force-carbonating the beer—typically doubling a tapped cask’s fresh life from 3–4 days to around 6–8 days.',
  },
  {
    id: 'beer-extreme-26',
    category: 'beers',
    level: 'extreme',
    prompt:
      'If a guest complains their draught lager tastes "flat" right after pouring, what is the first quick check at the bar?',
    options: [
      'Add a dash of soda water to restore the fizz',
      'Shake the glass to wake up the dissolved gas',
      'Check the glass for grease/residue and check the cellar gas pressure',
      'Pour the next pint straight down the centre from a height',
    ],
    correctIndex: 2,
    tip: 'A dirty glass kills foam immediately, while a low or empty CO₂ cylinder leaves the whole line flat—always check both before re-pouring.',
  },

  // =========================================================================
  // 3. TRICKY DIETARY, ALLERGEN & SERVICE EDGE CASES (10 Questions: beer-extreme-27 to 36)
  // =========================================================================
  {
    id: 'beer-extreme-27',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A guest with a sulphite allergy asks for Aspall Draught Cyder because it is gluten-free. What must you flag?',
    options: [
      'Cider is completely free of all 14 UK regulated allergens',
      'Only bottled fruit ciders contain sulphites; draught apple cider never does',
      'Sulphites are only present in beers brewed with wheat malt',
      'Ciders commonly contain sulphites (a UK allergen)',
    ],
    correctIndex: 3,
    tip: 'Gluten-free does not mean allergen-free—sulphites are naturally produced in cider fermentation and often added as a preservative, so always check allergen sheets.',
  },
  {
    id: 'beer-extreme-28',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What is the UK and EU legal maximum gluten level for a beer like Peroni Gluten Free to be labelled "gluten-free"?',
    options: [
      'Under 20 parts per million (<20 ppm)',
      'Under 50 parts per million (<50 ppm)',
      'Under 100 parts per million (<100 ppm)',
      'Exactly 0.0 parts per million (zero grain)',
    ],
    correctIndex: 0,
    tip: 'Under 20 ppm is the UK/EU legal threshold for "gluten-free" (safe for most coeliacs). Peroni Gluten Free is enzyme-treated barley (<20 ppm), while ciders are naturally gluten-free.',
  },
  {
    id: 'beer-extreme-29',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A beer is certified vegetarian because it avoids fish isinglass and animal gelatine. Why might it STILL not be vegan?',
    options: [
      'Brewer’s yeast is classified as a dairy product',
      'It may still contain lactose (milk sugar) or honey',
      'All vegetarian beers are filtered through bone char',
      'Barley malt is not suitable for strict vegans',
    ],
    correctIndex: 1,
    tip: 'Always double-check vegetarian vs. vegan—milk stouts (like Siren Broken Dream) contain lactose, and some golden ales use honey.',
  },
  {
    id: 'beer-extreme-30',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Under UK labelling rules, what is the maximum ABV a drink can have and still be called "alcohol-free" versus "low-alcohol"?',
    options: [
      'Alcohol-free: up to 0.5% ABV; Low-alcohol: up to 2.5% ABV',
      'Alcohol-free: strictly 0.0%; Low-alcohol: up to 0.5% ABV',
      'Alcohol-free: up to 0.05% ABV; Low-alcohol: up to 1.2% ABV',
      'Alcohol-free: up to 0.2% ABV; Low-alcohol: up to 3.0% ABV',
    ],
    correctIndex: 2,
    tip: 'That is why Estrella 0% and Guinness 0.0% are classed as alcohol-free, while Adnams Ghost Ship 0.5% is classed as low-alcohol—always clarify for guests avoiding all alcohol.',
  },
  {
    id: 'beer-extreme-31',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A guest with a dairy allergy wants to try Siren’s Broken Dream (6.5% breakfast stout). What should you advise?',
    options: [
      'It is completely dairy-free because all dark stouts are vegan',
      'It is safe in a half pint because fermentation removes all milk proteins',
      'Only the bottled version contains dairy; the draught keg is dairy-free',
      'Advise against it — it contains lactose (milk)',
    ],
    correctIndex: 3,
    tip: 'Milk stouts and "milkshake" IPAs contain unfermentable lactose (milk sugar)—an allergen that must always be flagged for dairy-allergic and vegan guests.',
  },
  {
    id: 'beer-extreme-32',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What are Irish moss and carrageenan used for in brewing, and are they vegan?',
    options: [
      'Red seaweed kettle finings used to clear proteins; 100% vegan',
      'Fish-derived finings used in cask ales; not vegan',
      'Dairy-based foam stabilisers; vegetarian only',
      'Peat-smoked malts used in Irish stouts; 100% vegan',
    ],
    correctIndex: 0,
    tip: 'Irish moss and carrageenan come from red seaweed, so beers clarified solely with them remain completely vegan-friendly.',
  },
  {
    id: 'beer-extreme-33',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A coeliac guest asks if Adnams Ghost Ship 0.5% is gluten-free because the alcohol was removed. What is the right answer?',
    options: [
      'Yes — removing alcohol also removes all barley gluten',
      'No — it is brewed with malted barley and rye, so it still contains gluten',
      'Yes — all beers under 0.5% ABV are legally gluten-free',
      'Only if poured from a bottle rather than a can',
    ],
    correctIndex: 1,
    tip: 'Dealcoholisation removes ethanol, not gluten—direct coeliac guests to Peroni Gluten Free, Aspall Cyder, or Rekorderlig bottles instead.',
  },
  {
    id: 'beer-extreme-34',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Why is "unfiltered" on a guest craft beer tap badge NOT a guarantee that the beer is vegan?',
    options: [
      'Unfiltered beers still require double isinglass in the cellar',
      'Live yeast in unfiltered beer is an animal by-product',
      'The recipe can still include non-vegan ingredients like lactose or honey',
      'Unfiltered kegs are lined with animal gelatine',
    ],
    correctIndex: 2,
    tip: '"Unfiltered" only tells you how the beer was clarified—always check the allergen/ingredient spec for lactose, honey, or gelatine.',
  },
  {
    id: 'beer-extreme-35',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which cereal grain used in hazy IPAs and stouts for silky body is ALSO one of the UK’s 14 regulated gluten-containing cereals?',
    options: [
      'Rice',
      'Maize (corn)',
      'Sorghum',
      'Oats',
    ],
    correctIndex: 3,
    tip: 'Under UK allergen law, cereals containing gluten include wheat, rye, barley, and oats (unless certified gluten-free oats)—always flag oats for coeliac guests.',
  },
  {
    id: 'beer-extreme-36',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A guest asks for a pint of "top" (e.g., lager top or bitter top) in a UK pub. What are you pouring?',
    options: [
      'A pint of beer finished with a small dash of lemonade on top',
      'A pint poured half beer and half lemonade (shandy)',
      'A pint poured with an extra-thick two-inch foam head',
      'A pint topped with a splash of lime cordial',
    ],
    correctIndex: 0,
    tip: 'A "top" is just a quick splash of lemonade to soften bitterness and add a hint of sweetness, whereas a "shandy" is a 50/50 split of beer and lemonade.',
  },

  // =========================================================================
  // 4. HARDCORE MENU, HOPS, ABVs & ROTATING-BREWERY RECALL (14 Questions: beer-extreme-37 to 50)
  // =========================================================================
  {
    id: 'beer-extreme-37',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which famous Czech noble hop variety gives Budějovický Budvar its signature spicy, herbal aroma?',
    options: [
      'Citra',
      'Saaz (Žatec)',
      'Fuggles',
      'Cascade',
    ],
    correctIndex: 1,
    tip: 'Budvar uses whole-cone Czech Saaz hops grown in the Žatec region—one of the four classic European "noble" hops.',
  },
  {
    id: 'beer-extreme-38',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Hogs Back Brewery grows hops right next to its Tongham brewhouse. Which revived historic Surrey hop variety do they grow alongside Fuggles?',
    options: [
      'East Kent Goldings',
      'Nelson Sauvin',
      'Farnham White Bine',
      'Hallertau Mittelfrüh',
    ],
    correctIndex: 2,
    tip: 'Hogs Back revived the historic Farnham White Bine hop in their 8.5-acre hop garden—a brilliant local-heritage detail for cask ale fans.',
  },
  {
    id: 'beer-extreme-39',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which American hop variety—famed for grapefruit, mango, and lychee notes—did Oakham Ales pioneer as a UK single-hop beer in 2009?',
    options: [
      'Fuggles',
      'Saaz',
      'Challenger',
      'Citra',
    ],
    correctIndex: 3,
    tip: 'Oakham Citra (4.2% ABV) helped make Citra one of the signature hops of modern British craft and cask pale ales.',
  },
  {
    id: 'beer-extreme-40',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What is the approximate ABV of our always-on draught hazy IPA, Camden Eazy?',
    options: ['5.0% ABV', '3.8% ABV', '6.5% ABV', '4.0% ABV'],
    correctIndex: 0,
    tip: 'At 5.0% ABV, Camden Eazy sits right in the sweet spot—more body and tropical punch than a 4% session pale, without the heaviness of a 6.5% IPA.',
  },
  {
    id: 'beer-extreme-41',
    category: 'beers',
    level: 'extreme',
    prompt:
      'What is the ABV of DEYA’s flagship hazy pale ale, Steady Rolling Man?',
    options: ['4.2% ABV', '5.2% ABV', '6.2% ABV', '3.8% ABV'],
    correctIndex: 1,
    tip: 'Steady Rolling Man is 5.2% ABV—soft, juicy, and deceptively smooth for a mid-strength pale ale.',
  },
  {
    id: 'beer-extreme-42',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which of these rotating guest beers is the STRONGEST in ABV?',
    options: [
      'Sambrook’s Wandle (3.8%)',
      'Surrey Hills Shere Drop (4.2%)',
      'Siren Broken Dream (6.5%)',
      'Twickenham Naked Ladies (4.4%)',
    ],
    correctIndex: 2,
    tip: 'Siren’s Broken Dream comes in at a rich, warming 6.5% ABV—worth flagging to guests who assume all stouts are ~4.2% like Guinness.',
  },
  {
    id: 'beer-extreme-43',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which rotating guest brewery is based in Penryn, Cornwall, and known for hazy IPAs and its 4.5% extra pale ale Lightbulb?',
    options: [
      'St Austell Brewery',
      'DEYA Brewing Company',
      'Arbor Ales',
      'Verdant Brewing Co',
    ],
    correctIndex: 3,
    tip: 'Verdant Brewing Co (Penryn, near Falmouth) is one of the UK’s most sought-after hazy IPA brewers.',
  },
  {
    id: 'beer-extreme-44',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which rotating East Sussex brewery in Firle is celebrated for oak-aged farmhouse saisons like Saison à la Provision?',
    options: [
      'Burning Sky',
      'Gun Brewery',
      'Hogs Back Brewery',
      'Surrey Hills Brewery',
    ],
    correctIndex: 0,
    tip: 'Burning Sky (Firle, East Sussex) is famed across the UK for Belgian-inspired farmhouse saisons and oak-aged mixed-fermentation ales.',
  },
  {
    id: 'beer-extreme-45',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which brewery makes Scaramanga and brews using spring water on a farm in Chiddingly, East Sussex?',
    options: [
      'Burning Sky',
      'Gun Brewery',
      'Dorking Brewery',
      'Wimbledon Brewery',
    ],
    correctIndex: 1,
    tip: 'Gun Brewery in Chiddingly, East Sussex brews modern, approachable craft beers—many of them vegan and gluten-free.',
  },
  {
    id: 'beer-extreme-46',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which brewery makes Yakima Valley IPA and is a staple of Bristol’s independent craft beer scene?',
    options: [
      'Tiny Rebel',
      'DEYA Brewing Company',
      'Arbor Ales',
      'Verdant Brewing Co',
    ],
    correctIndex: 2,
    tip: 'Bristol’s Arbor Ales is famous for punchy, hop-forward pale ales and IPAs—often poured in distinctive 568 ml pint cans as well as cask and keg.',
  },
  {
    id: 'beer-extreme-47',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which brewery makes Cwtch (a Welsh red ale) alongside Clwb Tropica?',
    options: [
      'Thornbridge Brewery',
      'Siren Craft Brew',
      'Oakham Ales',
      'Tiny Rebel',
    ],
    correctIndex: 3,
    tip: 'Newport’s Tiny Rebel won CAMRA Champion Beer of Britain in 2015 with Cwtch (4.6% Welsh red ale)—"cwtch" is Welsh for a warm cuddle.',
  },
  {
    id: 'beer-extreme-48',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which brewery makes Independence pale ale and Milk Stout in Bristol?',
    options: [
      'Bristol Beer Factory',
      'Arbor Ales',
      'Verdant Brewing Co',
      'St Austell Brewery',
    ],
    correctIndex: 0,
    tip: 'Bristol Beer Factory brews both classic cask staples like Independence and modern craft favourites from its Southville brewhouse.',
  },
  {
    id: 'beer-extreme-49',
    category: 'beers',
    level: 'extreme',
    prompt:
      'Which beer style is the classic, Sommelier-approved pub pairing for fresh oysters or rich chocolate brownie?',
    options: [
      'Crisp rice lager',
      'Dry Irish stout or milk stout',
      'Light Swedish fruit cider',
      'German Kristallweizen',
    ],
    correctIndex: 1,
    tip: 'Dry stout’s roasted, briny-friendly dryness is a legendary match for oysters, while a sweeter milk stout (like Broken Dream) echoes dark chocolate desserts.',
  },
  {
    id: 'beer-extreme-50',
    category: 'beers',
    level: 'extreme',
    prompt:
      'A guest orders a spicy Thai curry or fiery buffalo wings. Why should you steer them toward a crisp lager or wheat beer rather than a very bitter high-ABV IPA?',
    options: [
      'Lagers contain milk sugar that neutralises chilli heat',
      'High-ABV IPAs always taste sour alongside spicy dishes',
      'High bitterness and alcohol amplify chilli heat',
      'Wheat beers have zero carbonation so they never clash with spice',
    ],
    correctIndex: 2,
    tip: 'Hop bitterness and high alcohol intensify chilli burn—point spice lovers to crisp lagers (Asahi, Peroni), Bavarian Weissbier (Erdinger), or off-dry cider (Aspall).',
  },
];
