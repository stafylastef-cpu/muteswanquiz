import type { Question } from '../../src/types/quiz';

export const SPIRITS_EASY_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. VODKA & DISTILLATION FOUNDATIONS (6)
  // =========================================================================
  {
    id: 'spirit-easy-01',
    category: 'spirits',
    level: 'easy',
    prompt: 'What is distillation in spirit production?',
    options: [
      'Fermenting sugar and botanicals into a sweet liqueur',
      'Separating alcohol from a fermented liquid using heat and condensation',
      'Ageing wine in oak barrels until it concentrates to 40% ABV',
      'Filtering beer through charcoal to remove colour and hops',
    ],
    correctIndex: 1,
    tip: 'Alcohol boils at a lower temperature than water (about 78.4 °C vs 100 °C), so heating a fermented wash lets distillers capture and concentrate the alcohol vapour.',
  },
  {
    id: 'spirit-easy-02',
    category: 'spirits',
    level: 'easy',
    prompt: 'How is classic unflavoured vodka best described on the bar?',
    options: [
      'A dark, rich spirit aged for at least three years in charred oak',
      'A juniper-led botanical spirit distilled from malted barley',
      'A smoky spirit made exclusively from blue agave in Mexico',
      'A clear, neutral spirit valued for its clean, smooth character',
    ],
    correctIndex: 3,
    tip: 'Vodka is defined by neutrality and smoothness, allowing subtle texture or grain notes without heavy barrel or botanical flavours.',
  },
  {
    id: 'spirit-easy-03',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt:
      'Select ALL common agricultural base ingredients traditionally fermented and distilled to make vodka.',
    options: ['Wheat', 'Juniper berries', 'Potatoes', 'Rye'],
    correctIndices: [0, 2, 3],
    tip: 'Most vodkas are distilled from cereal grains (such as wheat, rye, or corn) or potatoes, whereas juniper berries are a botanical used to flavour gin.',
  },
  {
    id: 'spirit-easy-04',
    category: 'spirits',
    level: 'easy',
    prompt: 'Why is a continuous column still commonly used when making vodka?',
    options: [
      'It adds natural smoky peat aromas to the spirit',
      'It extracts rich caramel and oak tannins during heating',
      'It distils to a very high purity, stripping away heavy aromas for a clean spirit',
      'It keeps the alcohol strength below 40% ABV during distillation',
    ],
    correctIndex: 2,
    tip: 'Column stills can run continuously and rectify alcohol to very high strength (around 95–96% ABV), producing the clean neutrality expected of vodka.',
  },
  {
    id: 'spirit-easy-05',
    category: 'spirits',
    level: 'easy',
    prompt: 'Which European country is the home of the classic wheat vodka Absolut?',
    options: ['Sweden', 'Poland', 'France', 'The Netherlands'],
    correctIndex: 0,
    tip: 'Absolut is distilled in Åhus in southern Sweden using local winter wheat, while Poland and Russia remain iconic homes of traditional Eastern European vodka.',
  },
  {
    id: 'spirit-easy-06',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'In a UK pub that serves 25 ml single measures for vodka, gin, rum, and whisky, a standard double measure is 50 ml.',
    correctAnswer: true,
    tip: 'Under UK Weights and Measures rules, bars choose either 25 ml (50 ml double) or 35 ml (70 ml double) and must apply that single size consistently.',
  },

  // =========================================================================
  // 2. GIN (11)
  // =========================================================================
  {
    id: 'spirit-easy-07',
    category: 'spirits',
    level: 'easy',
    prompt: 'Which botanical must provide the predominant flavour in every true gin?',
    options: [
      'Coriander seed',
      'Angelica root',
      'Juniper berries',
      'Bitter orange peel',
    ],
    correctIndex: 2,
    tip: 'By law in the UK and EU, gin must have a predominant juniper flavour—without juniper upfront, it cannot be sold as gin.',
  },
  {
    id: 'spirit-easy-08',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt:
      'Match each classic gin botanical to the flavour role it brings to the spirit.',
    pairs: [
      {
        left: 'Juniper berries',
        right: 'Predominant piney, crisp signature flavour',
      },
      {
        left: 'Coriander seed',
        right: 'Warm citrus-spice aroma',
      },
      {
        left: 'Angelica root',
        right: 'Earthy base note that binds aromatics together',
      },
    ],
    tip: 'Juniper leads every true gin, while coriander adds warm citrus-spice and earthy angelica root helps lock the lighter botanical aromas together.',
  },
  {
    id: 'spirit-easy-09',
    category: 'spirits',
    level: 'easy',
    prompt:
      'From which country did gin originally evolve in the 17th century, inspired by a juniper spirit called genever?',
    options: ['Scotland', 'Spain', 'France', 'The Netherlands'],
    correctIndex: 3,
    tip: 'English soldiers encountered Dutch genever (jenever) during the Thirty Years’ War and brought the juniper-flavoured spirit tradition back to Britain.',
  },
  {
    id: 'spirit-easy-10',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'A bottle of gin can legally be labelled "London Dry" only if it was distilled inside Greater London.',
    correctAnswer: false,
    tip: 'London Dry Gin can be made anywhere in the world; the name defines a strict production method—crisp, unsweetened, and naturally flavoured during distillation—rather than a place.',
  },
  {
    id: 'spirit-easy-11',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What is the basic difference between a Distilled Gin (such as Dry Gin) and a Compound Gin?',
    options: [
      'Distilled Gin is aged in oak, whereas Compound Gin is bottled unaged',
      'Distilled Gin uses wheat spirit, whereas Compound Gin uses only molasses',
      'Distilled Gin is re-distilled with botanicals, whereas Compound Gin mixes flavourings into neutral spirit without re-distillation',
      'Compound Gin is always over 57% ABV, whereas Distilled Gin is capped at 40% ABV',
    ],
    correctIndex: 2,
    tip: 'Compound gin (cold-compounded) blends essences or extracts directly into neutral spirit, while distilled gin re-distils the spirit with the botanicals.',
  },
  {
    id: 'spirit-easy-12',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What base alcohol do gin distillers start with before adding juniper and other botanicals?',
    options: [
      'A neutral spirit of agricultural origin (typically grain spirit)',
      'Unaged grape brandy from Cognac',
      'Unpeated Scottish malt whisky',
      'Light white rum from the Caribbean',
    ],
    correctIndex: 0,
    tip: 'Gin begins as a clean, high-strength neutral agricultural spirit—usually made from wheat, barley, or rye—which acts as a blank canvas for the botanicals.',
  },
  {
    id: 'spirit-easy-13',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which historic English gin is distilled at Black Friars Distillery in Devon and known for a softer, earthier citrus profile than sharp London Dry?',
    options: [
      'Beefeater Gin',
      'Edinburgh Gin',
      'Hendrick’s Gin',
      'Plymouth Gin',
    ],
    correctIndex: 3,
    tip: 'Plymouth Gin is distilled at the Black Friars Distillery in Plymouth, Devon, and tends to have a slightly richer, earthier citrus profile than crisp London Dry styles.',
  },
  {
    id: 'spirit-easy-14',
    category: 'spirits',
    level: 'easy',
    type: 'odd-one-out',
    prompt:
      'Which of these four is NOT a dry, unsweetened, full-strength gin style (37.5% ABV or above)?',
    options: [
      'London Dry Gin',
      'Sloe Gin',
      'Plymouth Gin',
      'Navy Strength Gin',
    ],
    correctIndex: 1,
    tip: 'Sloe gin is a sweet, ruby-red, lower-strength gin liqueur (typically around 25–30% ABV) made by steeping wild blackthorn sloe berries with sugar in gin.',
  },
  {
    id: 'spirit-easy-15',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which traditional gin style is lightly sweetened and historically bridged the gap between malty Dutch genever and crisp London Dry?',
    options: ['Old Tom Gin', 'London Dry Gin', 'Compound Gin', 'Plymouth Gin'],
    correctIndex: 0,
    tip: 'Old Tom Gin has a gentler, subtly sweeter profile than London Dry and was wildly popular in 18th- and 19th-century England.',
  },
  {
    id: 'spirit-easy-16',
    category: 'spirits',
    level: 'easy',
    prompt: 'What makes a "Navy Strength" gin stand out on the back bar?',
    options: [
      'It is aged at sea in ex-rum barrels for five years',
      'It is distilled exclusively with coastal sea botanicals and kelp',
      'It is bottled at high strength (around 57% ABV), historically strong enough to ignite wet gunpowder',
      'It is lightly sweetened with spiced honey for long sea voyages',
    ],
    correctIndex: 2,
    tip: 'Royal Navy ships famously required gin strong enough (about 57% ABV) that accidental spills in the hold would not ruin the gunpowder.',
  },
  {
    id: 'spirit-easy-17',
    category: 'spirits',
    level: 'easy',
    prompt:
      'In gin production, what are the two main traditional ways distillers extract flavour from botanicals during re-distillation?',
    options: [
      'Fermenting them with malted barley in the wash or ageing them in cedar casks',
      'Blending cold herbal tea into finished vodka or filtering through juniper wood',
      'Roasting the botanicals over peat smoke or pressing them like olives',
      'Steeping them directly in the liquid pot still or passing alcohol vapour through a botanical basket',
    ],
    correctIndex: 3,
    tip: 'Steeping (maceration) typically gives bold, robust extraction, whereas vapour infusion yields lighter, more delicate floral and citrus notes.',
  },

  // =========================================================================
  // 3. SCOTCH WHISKY (12)
  // =========================================================================
  {
    id: 'spirit-easy-18',
    category: 'spirits',
    level: 'easy',
    prompt:
      'For a whisky to legally be called "Scotch", where must it be distilled and matured, and for how long?',
    options: [
      'In Scotland, matured in oak casks for at least 1 year',
      'In Scotland, matured in oak casks for at least 3 years',
      'In Scotland or Ireland, matured in oak casks for at least 3 years',
      'In Scotland, matured in oak casks for at least 5 years',
    ],
    correctIndex: 1,
    tip: 'Scotch Whisky regulations require distillation and at least three years of oak cask maturation inside Scotland.',
  },
  {
    id: 'spirit-easy-19',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      '"Single Malt" on a Scotch whisky label means the whisky was drawn from one single oak barrel.',
    correctAnswer: false,
    tip: '"Single" means one single distillery in Scotland, and "Malt" means 100% malted barley—most Single Malts combine many casks from that distillery (a one-barrel bottling is called "Single Cask").',
  },
  {
    id: 'spirit-easy-20',
    category: 'spirits',
    level: 'easy',
    prompt:
      'How does a Blended Scotch whisky (such as Johnnie Walker or Famous Grouse) differ from a Single Malt?',
    options: [
      'It is made from 100% malted barley at a single distillery',
      'It blends Scottish malt whisky with American bourbon',
      'It blends malt whiskies and grain whiskies from multiple distilleries for a balanced house style',
      'It is bottled straight from one single unblended oak cask',
    ],
    correctIndex: 2,
    tip: 'Blended Scotch accounts for the majority of Scotch sold worldwide, pairing characterful malt whiskies with lighter column-distilled grain whiskies.',
  },
  {
    id: 'spirit-easy-21',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which Scotch whisky region is home to the greatest number of distilleries and is famous for smooth, fruity, honeyed malts like Glenfiddich and The Macallan?',
    options: ['Islay', 'Lowlands', 'Campbeltown', 'Speyside'],
    correctIndex: 3,
    tip: 'Speyside sits around the River Spey in northeast Scotland and is celebrated for approachable, orchard-fruit, honey, and sherry-cask styles.',
  },
  {
    id: 'spirit-easy-22',
    category: 'spirits',
    level: 'easy',
    prompt:
      'A guest asks for a bold, smoky, peaty Scotch with sea-spray character. Which Scottish island region is most famous for heavily peated malts?',
    options: ['Lowlands', 'Islay', 'Speyside', 'Campbeltown'],
    correctIndex: 1,
    tip: 'Islay (pronounced "EYE-luh") is the Hebridean island renowned for smoky, peaty whiskies such as Laphroaig, Ardbeg, and Lagavulin.',
  },
  {
    id: 'spirit-easy-23',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which is Scotland’s largest geographical whisky region, known for huge variety from light and floral to rich, heather-honeyed, or coastal styles?',
    options: ['Highlands', 'Islay', 'Lowlands', 'Campbeltown'],
    correctIndex: 0,
    tip: 'Stretching across northern Scotland and most islands outside Islay, the Highlands include icons such as Glenmorangie, Oban, and Dalmore.',
  },
  {
    id: 'spirit-easy-24',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt: 'Match each official Scotch whisky region to its classic character.',
    pairs: [
      {
        left: 'Lowlands',
        right: 'Lighter, softer, floral and grassy malts',
      },
      {
        left: 'Campbeltown',
        right: 'Small coastal peninsula, slightly salty and robust',
      },
      {
        left: 'Islay',
        right: 'Heavily peated, smoky, coastal island malts',
      },
    ],
    tip: 'Lowland malts (Auchentoshan, Glenkinchie) are gentle and floral, Campbeltown (Springbank, Glen Scotia) brings maritime depth, and Islay leads for bold peat smoke.',
  },
  {
    id: 'spirit-easy-25',
    category: 'spirits',
    level: 'easy',
    type: 'odd-one-out',
    prompt:
      'Which of these four is NOT one of Scotland’s five official Scotch whisky regions?',
    options: ['Highlands', 'Speyside', 'Campbeltown', 'Dublin'],
    correctIndex: 3,
    tip: 'Scotland’s five official Scotch whisky regions are Speyside, Highlands, Lowlands, Islay, and Campbeltown—Dublin is the historic heart of Irish whiskey.',
  },
  {
    id: 'spirit-easy-26',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt:
      'Select ALL flavour notes that ex-bourbon American oak casks typically contribute to maturing Scotch whisky.',
    options: [
      'Medicinal peat smoke',
      'Vanilla',
      'Honey',
      'Toasted coconut',
    ],
    correctIndices: [1, 2, 3],
    tip: 'Because American bourbon barrels can only be used once for bourbon, Scotch distilleries prize them for imparting sweet vanilla, honey, caramel, and toasted coconut warmth.',
  },
  {
    id: 'spirit-easy-27',
    category: 'spirits',
    level: 'easy',
    prompt: 'What impact do ex-sherry oak casks typically have on Scotch whisky?',
    options: [
      'They make the whisky pale, crisp, and floral',
      'They add heavy medicinal peat smoke and sea salt',
      'They give peppery rye spice and fresh green apple notes',
      'They lend deeper amber colour alongside dried fruit, nut, and warming spice notes',
    ],
    correctIndex: 3,
    tip: 'Seasoned Spanish or European oak sherry casks give Scotch classic Christmas-cake richness: raisins, figs, dark chocolate, and warm spice.',
  },
  {
    id: 'spirit-easy-28',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What does an age statement such as "12 Years Old" on a Scotch whisky label guarantee?',
    options: [
      'The average age of all casks in the blend is 12 years',
      'The oldest whisky in the bottle was aged for 12 years',
      'The youngest whisky in the bottle was matured in oak for at least 12 years',
      'The distillery itself has been operating for 12 years',
    ],
    correctIndex: 2,
    tip: 'An age statement always reflects the youngest drop in the bottle—many 12-year whiskies also include older casks in the mix.',
  },
  {
    id: 'spirit-easy-28b',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What does "NAS" stand for when describing a whisky bottle on a bar menu?',
    options: [
      'No Age Statement',
      'Naturally Aged Spirit',
      'New American Standard',
      'Non-Alcoholic Spirit',
    ],
    correctIndex: 0,
    tip: 'NAS whiskies are blended for a consistent flavour profile rather than a set age number—every NAS Scotch is still legally matured for at least 3 years in oak.',
  },

  // =========================================================================
  // 4. BOURBON, RYE WHISKEY & JACK DANIEL'S (10)
  // =========================================================================
  {
    id: 'spirit-easy-29',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which grain must make up at least 51% of the recipe to produce American Bourbon whiskey?',
    options: ['Corn (maize)', 'Malted barley', 'Rye', 'Wheat'],
    correctIndex: 0,
    tip: 'A minimum of 51% corn gives Bourbon its signature sweetness, golden fullness, and approachable vanilla-caramel character.',
  },
  {
    id: 'spirit-easy-30',
    category: 'spirits',
    level: 'easy',
    prompt: 'What kind of cask must Bourbon legally be aged in?',
    options: [
      'Used Scottish ex-sherry barrels',
      'Stainless steel tanks with oak staves',
      'New, charred oak barrels',
      'Used French Cognac casks',
    ],
    correctIndex: 2,
    tip: 'Unlike Scotch, which reuses casks, Bourbon must mature in brand-new charred oak containers—giving bold vanilla, caramel, and toasted wood notes quickly.',
  },
  {
    id: 'spirit-easy-31',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'Under US law, Bourbon whiskey can only legally be distilled inside the state of Kentucky.',
    correctAnswer: false,
    tip: 'While around 95% of Bourbon comes from Kentucky, US law permits Bourbon to be produced anywhere in the United States.',
  },
  {
    id: 'spirit-easy-32',
    category: 'spirits',
    level: 'easy',
    prompt:
      'How does an American Rye whiskey (such as Bulleit Rye) typically taste compared with a sweet, corn-rich Bourbon?',
    options: [
      'Noticeably sweeter with richer vanilla and butterscotch',
      'Lighter and more floral with soft orchard fruit',
      'Heavily smoky with Scottish peat moss',
      'Spicier, drier, and more peppery',
    ],
    correctIndex: 3,
    tip: 'American rye whiskey must use at least 51% rye grain, creating brisk black-pepper, clove, and dry spice notes.',
  },
  {
    id: 'spirit-easy-33',
    category: 'spirits',
    level: 'easy',
    prompt: 'Which US state and town is home to the Jack Daniel’s distillery?',
    options: [
      'Lynchburg, Tennessee',
      'Lexington, Kentucky',
      'Austin, Texas',
      'Louisville, Kentucky',
    ],
    correctIndex: 0,
    tip: 'Jack Daniel’s has been distilled in Lynchburg, Tennessee since 1866—ironically located in Moore County, which is a dry county where alcohol is not sold in regular shops.',
  },
  {
    id: 'spirit-easy-34',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What signature step before barrelling sets Jack Daniel’s Tennessee Whiskey apart for extra smoothness?',
    options: [
      'Distilling it three times with dried peat moss',
      'Finishing it in sweet Spanish sherry casks',
      'Slowly filtering it drop by drop through sugar maple charcoal (charcoal mellowing)',
      'Blending it with aged Caribbean rum',
    ],
    correctIndex: 2,
    tip: 'This traditional Tennessee charcoal-mellowing step (the Lincoln County Process) softens harsh edges before the spirit enters new charred oak barrels.',
  },
  {
    id: 'spirit-easy-35',
    category: 'spirits',
    level: 'easy',
    type: 'odd-one-out',
    prompt: 'Which of these four bottles is NOT an American whiskey?',
    options: [
      'Glenmorangie',
      'Jack Daniel’s Old No. 7',
      'Woodford Reserve',
      'Bulleit Rye',
    ],
    correctIndex: 0,
    tip: 'Jack Daniel’s Old No. 7 (Tennessee whiskey), Woodford Reserve (Kentucky Bourbon), and Bulleit Rye are American whiskeys, whereas Glenmorangie is a Highland Scotch.',
  },
  {
    id: 'spirit-easy-36',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt:
      'Select ALL countries whose distillers traditionally spell the spirit "whisky" (without an "e").',
    options: ['Scotland', 'Japan', 'United States', 'Canada'],
    correctIndices: [0, 1, 3],
    tip: 'A handy bar memory aid: countries with an "E" in their name (United States, Ireland) generally spell it "whiskey", while Scotland, Japan, and Canada drop the "e".',
  },
  {
    id: 'spirit-easy-37',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'On a bottle of "Kentucky Straight Bourbon Whiskey", the word "Straight" guarantees at least 2 years of oak ageing with no added colouring or flavouring.',
    correctAnswer: true,
    tip: '"Straight" Bourbon is pure aged American whiskey (minimum 2 years in new charred oak) with zero artificial colours, caramel, or flavourings permitted.',
  },
  {
    id: 'spirit-easy-38',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which famous Bourbon is easy to spot by its hand-dipped red wax seal and uses soft winter wheat instead of rye for a rounder taste?',
    options: [
      'Jack Daniel’s Old No. 7',
      'Woodford Reserve',
      'Maker’s Mark',
      'Jim Beam White',
    ],
    correctIndex: 2,
    tip: 'Maker’s Mark swaps spicy rye for red winter wheat in its mash bill, producing a gentle, honeyed, crowd-pleasing Bourbon.',
  },

  // =========================================================================
  // 5. JAPANESE WHISKY (6)
  // =========================================================================
  {
    id: 'spirit-easy-39',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which country’s whisky tradition originally inspired the pioneers of Japanese whisky in the 1920s?',
    options: [
      'United States (Bourbon)',
      'Scotland (Scotch whisky)',
      'France (Cognac)',
      'Canada (Rye whisky)',
    ],
    correctIndex: 1,
    tip: 'Japanese whisky founders directly modelled their craft on Scottish malted barley, copper pot stills, and cask maturation.',
  },
  {
    id: 'spirit-easy-40',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Founded by Shinjiro Torii in 1923 near Kyoto, which distillery became Japan’s first commercial malt whisky distillery (Suntory)?',
    options: [
      'Miyagikyo Distillery',
      'Yoichi Distillery',
      'Hakushu Distillery',
      'Yamazaki Distillery',
    ],
    correctIndex: 3,
    tip: 'Yamazaki opened in 1923 in a misty valley near Kyoto and remains Suntory’s flagship single malt.',
  },
  {
    id: 'spirit-easy-41',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Who studied whisky-making in Scotland before helping establish Yamazaki and later founding Nikka Whisky in northern Japan?',
    options: [
      'Masataka Taketsuru',
      'Shinjiro Torii',
      'Keizo Saji',
      'Ichiro Akuto',
    ],
    correctIndex: 0,
    tip: 'Masataka Taketsuru is revered as the father of Japanese whisky; after studying distilling in Scotland, he founded Nikka and its Yoichi distillery in Hokkaido.',
  },
  {
    id: 'spirit-easy-42',
    category: 'spirits',
    level: 'easy',
    prompt: 'On a Japanese whisky menu or bottle label, what is "Mizunara"?',
    options: [
      'A sweet Japanese rice spirit blended into whisky',
      'A smoky peat bog in northern Hokkaido',
      'A rare native Japanese oak used for ageing casks, giving incense, sandalwood, and spice notes',
      'A traditional Japanese pot still made of clay',
    ],
    correctIndex: 2,
    tip: 'Mizunara oak is porous and difficult to cooper, but it rewards mature Japanese whisky with signature sandalwood, coconut, and temple-incense aromas.',
  },
  {
    id: 'spirit-easy-43',
    category: 'spirits',
    level: 'easy',
    type: 'odd-one-out',
    prompt:
      'Which of these four is NOT a Japanese whisky bottle or distillery from Suntory or Nikka?',
    options: ['Yamazaki', 'Hibiki', 'Laphroaig', 'Yoichi'],
    correctIndex: 2,
    tip: 'Suntory (Yamazaki, Hakushu, Hibiki) and Nikka (Yoichi, Miyagikyo, From The Barrel) are Japan’s two pioneering whisky houses, whereas Laphroaig is a smoky Islay Scotch.',
  },
  {
    id: 'spirit-easy-44',
    category: 'spirits',
    level: 'easy',
    prompt:
      'How is classic Japanese whisky style most often described to a curious guest?',
    options: [
      'Heavily peated, tarry, and medicinal like Islay malt',
      'Refined, balanced, and harmonious, blending Scotch-inspired craft with delicate precision',
      'Sweet, corn-rich, and aged exclusively in charred new oak',
      'Fiery, peppery, and distilled from 100% unmalted rye',
    ],
    correctIndex: 1,
    tip: 'Japanese blenders focus on harmony and elegance, crafting layered whiskies that shine neat or with a small splash of chilled water.',
  },

  // =========================================================================
  // 6. RUM (10)
  // =========================================================================
  {
    id: 'spirit-easy-45',
    category: 'spirits',
    level: 'easy',
    prompt: 'What raw agricultural crop is used to make all styles of rum?',
    options: ['Sugarcane', 'Blue agave', 'Malted rye', 'White wine grapes'],
    correctIndex: 0,
    tip: 'Every rum begins with sugarcane—most often as dark molasses, or as fresh-pressed sugarcane juice.',
  },
  {
    id: 'spirit-easy-46',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which syrupy by-product of sugar refining is used to make the vast majority of the world’s rum?',
    options: ['Apple pomace', 'Corn mash', 'Barley malt', 'Molasses'],
    correctIndex: 3,
    tip: 'After sugar crystals are extracted from cane juice, the rich dark molasses left behind is fermented and distilled into rum.',
  },
  {
    id: 'spirit-easy-47',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt: 'Match each rum style to its typical look and flavour profile.',
    pairs: [
      {
        left: 'White (Silver) Rum',
        right: 'Crisp, clear, and light-bodied',
      },
      {
        left: 'Gold (Amber) Rum',
        right: 'Oak-aged warmth with smooth vanilla and honey notes',
      },
      {
        left: 'Dark Rum',
        right: 'Deep-coloured with rich molasses, toffee, and oak depth',
      },
    ],
    tip: 'White rums are filtered for clean lightness, gold rums gain rounded warmth from oak barrels, and dark rums bring full-bodied treacle and toasted richness.',
  },
  {
    id: 'spirit-easy-48',
    category: 'spirits',
    level: 'easy',
    type: 'odd-one-out',
    prompt: 'Which of these four is NOT a style of sugarcane rum?',
    options: ['Spiced Rum', 'Armagnac', 'Navy Rum', 'Rhum Agricole'],
    correctIndex: 1,
    tip: 'Spiced Rum, Navy Rum, and Rhum Agricole are all rum styles made from sugarcane, whereas Armagnac is a historic French grape brandy from Gascony.',
  },
  {
    id: 'spirit-easy-49',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt:
      'Select ALL warming spices and flavourings commonly infused into Spiced Rum (such as Captain Morgan Original Spiced or Sailor Jerry).',
    options: ['Vanilla', 'Cinnamon', 'Nutmeg', 'Peat moss'],
    correctIndices: [0, 1, 2],
    tip: 'Spiced rums pair rum with warming baking spices (like cinnamon, nutmeg, and clove) plus vanilla, making them sweeter and more aromatic than plain aged rums.',
  },
  {
    id: 'spirit-easy-50',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What does "Overproof" mean on a bottle of rum (such as Wray & Nephew White Overproof)?',
    options: [
      'It has been aged for over 15 years in charred oak casks',
      'It was distilled more than five times in a column still',
      'It is blended with dark cane syrup after distillation',
      'It is bottled at a significantly higher strength than standard ~40% ABV rum (commonly 57%–63%+ ABV)',
    ],
    correctIndex: 3,
    tip: 'Overproof rums pack intense aroma and high alcohol strength—always respect their ABV when pouring standard pub measures.',
  },
  {
    id: 'spirit-easy-51',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What style is traditional "Navy Rum" (such as Pusser’s or Lamb’s Navy)?',
    options: [
      'A crisp, light white rum from Cuba',
      'A rich, full-bodied dark rum blend inspired by the historic Royal Navy sailor’s daily tot',
      'A grassy cane-juice rhum agricole from Martinique',
      'A sweet vanilla-and-cinnamon spiced rum',
    ],
    correctIndex: 1,
    tip: 'Traditional British Navy rum blends rich pot- and column-still rums for deep treacle, dried fruit, and warming spice notes.',
  },
  {
    id: 'spirit-easy-52',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'Rhum Agricole from French Caribbean islands such as Martinique is distilled directly from fresh-pressed sugarcane juice rather than molasses.',
    correctAnswer: true,
    tip: 'Because it uses fresh sugarcane juice instead of molasses, Rhum Agricole has a lively, grassy, herbal, and earthy aroma.',
  },
  {
    id: 'spirit-easy-53',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which Caribbean island is home to Mount Gay (1703) and is widely celebrated as the birthplace of rum?',
    options: ['Barbados', 'Jamaica', 'Cuba', 'Martinique'],
    correctIndex: 0,
    tip: 'Barbados boasts the oldest surviving rum distillery deed (Mount Gay, 1703) and is known for balanced, elegant rums.',
  },
  {
    id: 'spirit-easy-54',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which Caribbean island is famous for bold, aromatic, fruit-rich pot-still rums (such as Appleton Estate and Wray & Nephew)?',
    options: ['Cuba', 'Jamaica', 'Barbados', 'Puerto Rico'],
    correctIndex: 1,
    tip: 'Jamaican rum is prized for its expressive pot-still character—bursting with ripe tropical fruit, banana, and savoury funk.',
  },

  // =========================================================================
  // 7. TEQUILA (& MEZCAL CONTRAST) (6)
  // =========================================================================
  {
    id: 'spirit-easy-55',
    category: 'spirits',
    level: 'easy',
    prompt: 'Which specific plant variety must be used to produce Tequila?',
    options: [
      'Red winter wheat',
      'Sugarcane molasses',
      'Espadín agave',
      'Blue Weber agave',
    ],
    correctIndex: 3,
    tip: 'Only Blue Weber agave (Agave tequilana Weber Azul) is permitted for Tequila production.',
  },
  {
    id: 'spirit-easy-56',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which country and primary state is the authentic legal home of Tequila?',
    options: [
      'Mexico — Jalisco',
      'Mexico — Oaxaca',
      'Peru — Ica',
      'Brazil — Minas Gerais',
    ],
    correctIndex: 0,
    tip: 'Tequila is named after the town of Tequila in Jalisco, Mexico (whereas Oaxaca is the historic heartland of Mezcal).',
  },
  {
    id: 'spirit-easy-57',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt: 'Match each Tequila style to its oak ageing requirement.',
    pairs: [
      {
        left: 'Blanco (Silver)',
        right: 'Unaged (or rested under 2 months in neutral vessels)',
      },
      {
        left: 'Reposado',
        right: 'Rested in oak barrels for 2 months to 1 year',
      },
      {
        left: 'Añejo',
        right: 'Aged in oak barrels for at least 1 year (1–3 years)',
      },
    ],
    tip: 'Blanco shows crisp, pure agave; Reposado ("rested") adds pale gold oak softness; Añejo ("aged") develops deep amber caramel, oak, and spice warmth.',
  },
  {
    id: 'spirit-easy-58',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which part of the Blue Weber agave plant is harvested, cooked, and crushed to make Tequila?',
    options: [
      'The spiky green outer leaves',
      'The heavy pineapple-shaped core (piña)',
      'The thin underground roots',
      'The tall yellow flowers',
    ],
    correctIndex: 1,
    tip: 'Skilled jimadores trim away the spiky leaves to harvest the dense, sugar-rich heart of the agave—called the piña—before steaming and pressing it.',
  },
  {
    id: 'spirit-easy-59',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt:
      'Select ALL statements that accurately describe traditional Mezcal compared with Tequila.',
    options: [
      'It can be made from many varieties of agave, not only Blue Weber',
      'It must legally be distilled in southern Spain',
      'Its agave hearts are traditionally roasted in underground earth pits, often giving a smoky taste',
      'It is distilled from fermented sugarcane molasses',
    ],
    correctIndices: [0, 2],
    tip: 'Tequila uses only Blue Weber agave (typically steamed in ovens), whereas Mezcal embraces dozens of agave species and earth-pit roasting for its signature campfire smoke.',
  },
  {
    id: 'spirit-easy-60',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'Just like Tequila, Mezcal can legally only be made from the Blue Weber agave plant.',
    correctAnswer: false,
    tip: 'While Tequila is restricted strictly to Blue Weber agave, Mezcal can be crafted from many different wild and cultivated agave varieties (most commonly Espadín).',
  },

  // =========================================================================
  // 8. BRANDIES & COGNAC (9)
  // =========================================================================
  {
    id: 'spirit-easy-61',
    category: 'spirits',
    level: 'easy',
    prompt: 'What is "brandy" in its broadest definition?',
    options: [
      'A spirit distilled from wine or fermented fruit juice',
      'A bitter herbal liqueur served before dinner',
      'A grain spirit flavoured with juniper berries',
      'A dark rum aged in Spanish sherry casks',
    ],
    correctIndex: 0,
    tip: 'The word brandy comes from the Dutch brandewijn ("burnt wine")—referring to wine distilled over heat.',
  },
  {
    id: 'spirit-easy-62',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What base ingredient is Cognac distilled from, and in which country is it legally made?',
    options: [
      'Apples and pears — France',
      'White wine grapes — France',
      'Grape skins (pomace) — Italy',
      'Red wine grapes — Spain',
    ],
    correctIndex: 1,
    tip: 'All Cognac is brandy, made under strict rules in southwest France north of Bordeaux using white grapes (principally Ugni Blanc) and aged in French oak.',
  },
  {
    id: 'spirit-easy-63',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt:
      'Match each Cognac age classification to the minimum oak ageing required for its youngest brandy.',
    pairs: [
      {
        left: 'VS (Very Special)',
        right: 'Minimum 2 years in oak',
      },
      {
        left: 'VSOP (Very Superior Old Pale)',
        right: 'Minimum 4 years in oak',
      },
      {
        left: 'XO (Extra Old)',
        right: 'Minimum 10 years in oak',
      },
    ],
    tip: 'Cognac age labels guarantee the minimum oak maturation of the youngest eau-de-vie in the blend: 2 years for VS, 4 years for VSOP, and 10 years for XO.',
  },
  {
    id: 'spirit-easy-64',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt: 'Select ALL French grape brandies from this list.',
    options: ['Grappa', 'Cognac', 'Pisco', 'Armagnac'],
    correctIndices: [1, 3],
    tip: 'Cognac and Armagnac are France’s two famous grape brandies, whereas Grappa comes from Italy and Pisco comes from Peru and Chile.',
  },
  {
    id: 'spirit-easy-65',
    category: 'spirits',
    level: 'easy',
    type: 'odd-one-out',
    prompt: 'Which of these four brandies is NOT distilled from grapes?',
    options: ['Cognac', 'Armagnac', 'Calvados', 'Pisco'],
    correctIndex: 2,
    tip: 'Cognac, Armagnac, and Pisco are all grape brandies, whereas Calvados from Normandy is distilled from fermented apple (and sometimes pear) cider.',
  },
  {
    id: 'spirit-easy-66',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which other historic French grape brandy comes from Gascony in southwest France and is generally fuller, earthier, and more rustic than Cognac?',
    options: ['Calvados', 'Armagnac', 'Grappa', 'Pisco'],
    correctIndex: 1,
    tip: 'Armagnac is France’s oldest grape brandy, traditionally distilled once in a continuous column still for rich, robust dried-fruit and earthy depth.',
  },
  {
    id: 'spirit-easy-67',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What fruit is Calvados—the classic brandy from Normandy in northern France—distilled from?',
    options: [
      'Blackcurrants and cherries',
      'White Cognac grapes',
      'Apples (and sometimes a proportion of pears)',
      'Bitter Seville oranges',
    ],
    correctIndex: 2,
    tip: 'Calvados is distilled from fermented cider made with Normandy apples (and often perry pears), then aged in oak casks.',
  },
  {
    id: 'spirit-easy-68',
    category: 'spirits',
    level: 'easy',
    prompt: 'What is traditional Italian Grappa distilled from?',
    options: [
      'Freshly pressed sugarcane juice',
      'Malted barley and rye',
      'Whole sweet lemons from Amalfi',
      'Grape pomace (the leftover skins, seeds, and stems from winemaking)',
    ],
    correctIndex: 3,
    tip: 'Grappa turns winemaking leftovers—pressed grape skins, pips, and stems—into a fragrant, dry Italian digestif.',
  },
  {
    id: 'spirit-easy-69',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which clear, aromatic South American grape brandy comes from Peru and Chile?',
    options: ['Pisco', 'Sambuca', 'Calvados', 'Armagnac'],
    correctIndex: 0,
    tip: 'Pisco is distilled from fermented grape juice and rested in neutral vessels rather than oak, preserving bright floral and Muscat-like grape aromas.',
  },

  // =========================================================================
  // 9. LIQUEURS, APERITIFS & MARTINI VERMOUTHS (11)
  // =========================================================================
  {
    id: 'spirit-easy-70',
    category: 'spirits',
    level: 'easy',
    prompt:
      'What fundamentally separates a liqueur from a dry base spirit like vodka or Scotch whisky?',
    options: [
      'Liqueurs must always be aged in charred oak barrels',
      'Liqueurs are sweetened with sugar and flavoured with ingredients like fruit, herbs, spices, nuts, coffee, or cream',
      'Liqueurs are always bottled above 50% ABV',
      'Liqueurs are fortified wines rather than distilled spirits',
    ],
    correctIndex: 1,
    tip: 'Every liqueur starts with a spirit base infused or compounded with flavourings plus added sweetness—generally making them richer and lower in ABV than straight spirits.',
  },
  {
    id: 'spirit-easy-71',
    category: 'spirits',
    level: 'easy',
    prompt:
      'A guest spots The King’s Ginger on the shelf and asks what it is. How should you describe it?',
    options: [
      'A dry, ginger-infused London Dry gin',
      'A non-alcoholic ginger beer cordial',
      'A warming golden ginger liqueur created in 1903 by Berry Bros. & Rudd for King Edward VII',
      'A spiced Caribbean rum infused with fiery root ginger',
    ],
    correctIndex: 2,
    tip: 'Berry Bros. & Rudd created The King’s Ginger in 1903 to warm King Edward VII during winter drives in his open-top car.',
  },
  {
    id: 'spirit-easy-72',
    category: 'spirits',
    level: 'easy',
    prompt: 'What is the signature flavour and country of origin of Sambuca?',
    options: [
      'Sweet lemon zest from southern Italy',
      'Bitter orange peel from France',
      'Cream and Irish whiskey from Dublin',
      'Sweet anise (star anise) liqueur from Italy',
    ],
    correctIndex: 3,
    tip: 'Sambuca is a sweet Italian liqueur led by star anise essential oils and is available in both classic clear (white) and dark (black) styles.',
  },
  {
    id: 'spirit-easy-73',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which bright yellow, zesty southern Italian liqueur is traditionally made by macerating lemon zest in neutral spirit?',
    options: ['Limoncello', 'Campari', 'Sambuca', 'Disaronno Amaretto'],
    correctIndex: 0,
    tip: 'Limoncello captures aromatic essential oils from yellow lemon peel (avoiding the bitter white pith) and is best served chilled as a refreshing digestif.',
  },
  {
    id: 'spirit-easy-74',
    category: 'spirits',
    level: 'easy',
    prompt:
      'How do the classic Italian bitter aperitifs Campari and Aperol compare at a glance?',
    options: [
      'Both are bright orange and identical in bitterness and ABV',
      'Campari is deep ruby-red and markedly more bitter, while Aperol is bright orange, sweeter, and lower in alcohol',
      'Aperol is deep ruby-red and more bitter, while Campari is bright orange and sweeter',
      'Campari is a fortified red wine, while Aperol is an orange triple sec',
    ],
    correctIndex: 1,
    tip: 'Aperitifs are designed to whet the appetite before a meal; Aperol (11% ABV in the UK) is softer and sweeter, while Campari packs a bolder bitter herbal punch.',
  },
  {
    id: 'spirit-easy-75',
    category: 'spirits',
    level: 'easy',
    prompt:
      'A guest asks for a Martini (such as Martini Rosso, Bianco, or Extra Dry) over ice. What kind of drink is Martini & Rossi?',
    options: [
      'A dry Italian gin infused with Mediterranean botanicals',
      'A bitter herbal digestif liqueur like Campari',
      'A fortified, aromatised wine (vermouth) infused with herbs and botanicals—not a distilled spirit',
      'An aged Italian grape brandy served chilled',
    ],
    correctIndex: 2,
    tip: 'Martini & Rossi produces Italian vermouths—fortified wine flavoured with wormwood and botanicals—typically served in larger measures (such as 50 ml) than straight spirits.',
  },
  {
    id: 'spirit-easy-76',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt:
      'Match each Martini & Rossi vermouth to its colour and flavour profile.',
    pairs: [
      {
        left: 'Martini Rosso',
        right: 'Dark amber-red, sweet and richly herbal',
      },
      {
        left: 'Martini Bianco',
        right: 'Pale golden, sweet with vanilla and floral notes',
      },
      {
        left: 'Martini Extra Dry',
        right: 'Pale, crisp, tart and dry',
      },
    ],
    tip: 'Always check the label and colour before pouring Martini vermouths: Rosso is dark and richly herbal-sweet, Bianco is pale and vanilla-sweet, and Extra Dry is pale and crisp.',
  },
  {
    id: 'spirit-easy-77',
    category: 'spirits',
    level: 'easy',
    type: 'true-false',
    prompt:
      'Once a bottle of Martini vermouth is opened behind the bar, it should be sealed tightly and kept chilled in the fridge.',
    correctAnswer: true,
    tip: 'Because vermouth is fortified wine rather than a 40% ABV distilled spirit, leaving opened bottles warm on the shelf makes them oxidise and turn stale within weeks.',
  },
  {
    id: 'spirit-easy-78',
    category: 'spirits',
    level: 'easy',
    prompt:
      'Which regulated UK allergen must bar staff immediately flag before serving Baileys Original?',
    options: [
      'Tree nuts',
      'Dairy (milk and cream)',
      'Gluten (barley)',
      'Eggs',
    ],
    correctIndex: 1,
    tip: 'Baileys blends Irish whiskey with fresh dairy cream, so it always carries a milk/dairy allergen warning and should never be served to dairy-allergic or vegan guests.',
  },
  {
    id: 'spirit-easy-79',
    category: 'spirits',
    level: 'easy',
    type: 'match-pairs',
    prompt:
      'Match each staple back-bar liqueur to its signature flavour.',
    pairs: [
      {
        left: 'Cointreau',
        right: 'Clear orange (triple sec)',
      },
      {
        left: 'Kahlúa',
        right: 'Mexican coffee',
      },
      {
        left: 'Malibu',
        right: 'Rum-based sweet coconut',
      },
    ],
    tip: 'Knowing these three staple liqueurs by sight—clear orange Cointreau, dark coffee Kahlúa, and white-bottle coconut Malibu—speeds up everyday bar service.',
  },
  {
    id: 'spirit-easy-80',
    category: 'spirits',
    level: 'easy',
    type: 'multi-select',
    prompt: 'Select ALL liqueurs from this list that originate in Italy.',
    options: [
      'Jägermeister',
      'Disaronno Amaretto',
      'Limoncello',
      'The King’s Ginger',
    ],
    correctIndices: [1, 2],
    tip: 'Disaronno Amaretto (sweet almond-flavoured) and Limoncello (lemon zest) are Italian icons, while Jägermeister is a 56-botanical German herbal liqueur and The King’s Ginger is British.',
  },
];
