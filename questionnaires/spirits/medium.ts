import type { Question } from '../../src/types/quiz';

export const SPIRITS_MEDIUM_QUESTIONS: Question[] = [
  // ===================== 1. VODKA & DISTILLATION FOUNDATIONS (6) =====================
  {
    id: 'spirit-medium-01',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Comparing Chopin Potato Vodka with wheat-based Grey Goose, what palate difference should you describe to a guest?',
    options: [
      'Wheat feels heavier and earthy; potato feels thin and crisp',
      'Both share identical texture because starch never shapes spirit',
      'Potato feels creamier; wheat feels lighter and softer',
      'Potato is sharp and peppery; wheat is thick and syrupy',
    ],
    correctIndex: 2,
    tip: 'Base ingredients subtly shape mouthfeel: potato lends creamy weight and gentle earthiness, while French winter wheat gives a lighter, softer, crisper feel.',
  },
  {
    id: 'spirit-medium-02',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does a rye-based vodka such as Belvedere typically differ on the palate from a wheat-based vodka?',
    options: [
      'Subtle black-pepper spice with a brisk, dry finish',
      'Sweeter creamy weight with soft honey and vanilla notes',
      'Bright orchard-pear fruitiness and delicate floral lift',
      'Heavy charred-oak smoke and rich dark caramel depth',
    ],
    correctIndex: 0,
    tip: 'Polish Dankowskie rye imparts gentle savoury spice and a crisp peppery edge; recommend wheat vodkas to guests who prefer a rounder, softer sip.',
  },
  {
    id: 'spirit-medium-03',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What flavour and mouthfeel characterise a grape-based vodka such as Cîroc compared with classic grain vodkas?',
    options: [
      'Earthy potato starch with crisp cracked black pepper',
      'Dry herbal bitterness with sharp piney juniper notes',
      'Heavy dark toffee, roasted coffee, and charred oak',
      'Silky texture with crisp citrus and orchard fruit',
    ],
    correctIndex: 3,
    tip: 'Distilled from cold-fermented French grapes, Cîroc retains delicate citrus and orchard-fruit sweetness alongside a smooth, silky texture.',
  },
  {
    id: 'spirit-medium-04',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Ketel One blends column-distilled wheat spirit with spirit re-distilled in copper pot stills. Why does that matter?',
    options: [
      'Copper pot stills push the spirit above 99% ABV purity',
      'Pot-still spirit preserves gentle grain character and body',
      'Copper stills strip all aroma for completely tasteless spirit',
      'Pot-still distillation turns the vodka pale amber with sherry',
    ],
    correctIndex: 1,
    tip: 'Multi-plate column stills deliver crisp purity, while blending in copper pot-still spirit preserves gentle grain aromatics and rounded mouthfeel.',
  },
  {
    id: 'spirit-medium-05',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: Passing finished vodka through activated charcoal or quartz filtration adds smoky flavour and pale golden colour.',
    correctAnswer: false,
    tip: 'False! Charcoal and quartz filtration polishes out trace harsh congeners to soften alcohol edges while keeping vodka crystal clear and clean.',
  },
  {
    id: 'spirit-medium-06',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each premium vodka to its country of production and primary base ingredient:',
    pairs: [
      { left: 'Belvedere', right: 'Poland — Dankowskie rye' },
      { left: 'Grey Goose', right: 'France — winter wheat' },
      { left: 'Ketel One', right: 'Netherlands — wheat' },
    ],
    tip: 'Belvedere (Poland, rye), Grey Goose (France, Picardy wheat), and Ketel One (Netherlands, wheat) sit alongside Latvia’s Stolichnaya (wheat and rye) and Poland’s Chopin.',
  },

  // ===================== 2. GIN (11) =====================
  {
    id: 'spirit-medium-07',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: Unlike "Distilled Gin", a "London Dry Gin" cannot have artificial flavourings or colour added after re-distillation.',
    correctAnswer: true,
    tip: 'True! London Dry is a strict production method—all natural botanical flavours must come through re-distillation, with no post-distillation flavouring or colour allowed.',
  },
  {
    id: 'spirit-medium-08',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does a "Compound Gin" (cold-compounded gin) differ in method from a London Dry or Distilled Gin?',
    options: [
      'Botanicals or essences steep in neutral spirit without re-distilling',
      'Botanicals sit in a vapour basket high above boiling neutral spirit',
      'Juniper berries are fermented directly into mash without grain spirit',
      'The finished gin ages for five years in charred Cognac oak barrels',
    ],
    correctIndex: 0,
    tip: 'Cold-compounding steeps botanicals or extracts directly into neutral spirit without a second distillation, often leaving subtle tint and richer oiliness.',
  },
  {
    id: 'spirit-medium-09',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A guest finds standard London Dry gin too sharp and piney. How does Plymouth Gin differ in style?',
    options: [
      'Triple-distilled in Amsterdam and aged in dry sherry casks',
      'Bottled at 57% ABV for heightened pine oil and citrus bite',
      'Sweetened with wild blackthorn berries at around 26% ABV',
      'Softer, earthier citrus balance with gentler juniper',
    ],
    correctIndex: 3,
    tip: 'Made at a single historic distillery in Devon, Plymouth Gin sits between crisp London Dry and richer Old Tom—smooth, earthy, and citrus-rounded.',
  },
  {
    id: 'spirit-medium-10',
    category: 'spirits',
    level: 'medium',
    prompt:
      'When would you recommend an "Old Tom Gin" over a classic London Dry Gin to a guest?',
    options: [
      'When they want a bone-dry, bracing 57% ABV spirit',
      'When they want a heavy malt-wine Dutch grain spirit',
      'When they want a slightly sweeter, fuller-bodied gin',
      'When they want an unflavoured grain vodka with zero herbs',
    ],
    correctIndex: 2,
    tip: 'Old Tom bridges malty Genever and crisp London Dry; its gentle sweetness and rounder palate appeal to guests who find London Dry austere.',
  },
  {
    id: 'spirit-medium-11',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does "Navy Strength" gin (around 57% ABV) taste compared with standard 40% ABV gin?',
    options: [
      'Noticeably sweeter and rounder with softer juniper oil',
      'More intense and oil-rich, carrying extra botanical aroma',
      'Lighter and cleaner because higher proof strips citrus oils',
      'Identical in flavour, differing solely by dark oak colour',
    ],
    correctIndex: 1,
    tip: 'Higher alcohol holds far more volatile citrus and pine oils; politely remind guests that Navy Strength packs ~57% ABV versus standard ~40%.',
  },
  {
    id: 'spirit-medium-12',
    type: 'odd-one-out',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which of these four European botanical spirits is NOT a juniper-led gin?',
    options: [
      'Beefeater London Dry',
      'Plymouth Original',
      'Scandinavian Aquavit',
      'Monkey 47',
    ],
    correctIndex: 2,
    tip: 'Aquavit is a classic Nordic botanical spirit led by caraway or dill rather than juniper—whereas Beefeater, Plymouth, and Monkey 47 are true gins.',
  },
  {
    id: 'spirit-medium-13',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL botanicals below that form the traditional backbone of classic dry gin:',
    options: [
      'Juniper berries',
      'Roasted coffee beans',
      'Coriander seed',
      'Angelica root',
    ],
    correctIndices: [0, 2, 3],
    tip: 'Juniper leads, coriander seed adds warm citrus-pepper spice, and earthy angelica root acts as a dry fixative binding volatile aromas together.',
  },
  {
    id: 'spirit-medium-14',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does vapour infusion (such as in a Carterhead still) change a gin’s flavour compared with pot-steeping botanicals?',
    options: [
      'It extracts heavier, oilier root spice and deep earthy weight',
      'It chars the citrus peel for a toasted, smoky aroma profile',
      'It lowers the legal minimum bottling strength down to 20% ABV',
      'It extracts lighter floral and bright fresh-citrus notes',
    ],
    correctIndex: 3,
    tip: 'Passing gentle alcohol vapour through a suspended botanical basket yields airy, bright aromatics—ideal for delicate florals and fresh citrus zest.',
  },
  {
    id: 'spirit-medium-15',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does traditional Dutch Genever taste different from modern English London Dry Gin?',
    options: [
      'Bready, malty grain depth alongside gentle juniper',
      'Crisper and cleaner with sharper lemon zest and pine needles',
      'Delicately floral with fresh cucumber and rose-petal aroma',
      'Intensely sweet with dark molasses and spiced vanilla warmth',
    ],
    correctIndex: 0,
    tip: 'Genever is the Dutch ancestor of gin: its malted grain base ("malt wine") gives biscuity, grainy depth—especially in rich Oude Genever.',
  },
  {
    id: 'spirit-medium-16',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A guest prefers fresh floral and cucumber flavours over sharp piney juniper. Which gin suits them best?',
    options: [
      'Tanqueray Export Strength',
      'Beefeater London Dry',
      'Hendrick’s Gin',
      'Plymouth Navy Strength',
    ],
    correctIndex: 2,
    tip: 'Every true gin features juniper, yet Hendrick’s infuses rose petal and cucumber essences to soften pine sharpness for a lighter, floral serve.',
  },
  {
    id: 'spirit-medium-17',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which 19th-century innovation enabled gin to evolve from coarse, sweetened styles into crisp London Dry?',
    options: [
      'Switching juniper berries out for bitter Seville orange peel',
      'The continuous column still making clean neutral spirit',
      'Maturing raw grain spirit in toasted American oak casks',
      'A French law requiring all dry gin to use grape wine base',
    ],
    correctIndex: 1,
    tip: 'Before column stills, heavy sugar and aromatics (as in Old Tom) masked rough pot-still spirit; pure neutral spirit made crisp London Dry possible.',
  },

  // ===================== 3. SCOTCH WHISKY (11) =====================
  {
    id: 'spirit-medium-18',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A guest wants a smooth Scotch with honey, orchard pear, vanilla, and little or no smoke. Which region fits best?',
    options: ['Islay', 'Speyside', 'Campbeltown', 'Lowlands'],
    correctIndex: 1,
    tip: 'Speyside malts (such as Glenfiddich, The Glenlivet, and The Macallan) are famed for sweet orchard fruit, honey, and elegant bourbon or sherry oak.',
  },
  {
    id: 'spirit-medium-19',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How should you describe the Highland Scotch whisky region’s flavour character to a curious guest?',
    options: [
      'Uniformly light, grassy, and triple-distilled with zero oak',
      'Exclusively heavy medicinal iodine, tar, and thick bonfire smoke',
      'Always sweet corn-led caramel matching Kentucky straight bourbon',
      'Broad in style, spanning heather honey to coastal smoke',
    ],
    correctIndex: 3,
    tip: 'Covering a vast area (including islands outside Islay), Highland malts range from lush fruitcake (Dalmore, Glenmorangie) to coastal smoke (Oban, Talisker).',
  },
  {
    id: 'spirit-medium-20',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL single malts below from southern Islay famed for intense medicinal peat smoke, seaweed, and coastal brine:',
    options: ['Laphroaig', 'Lagavulin', 'Glenkinchie', 'Ardbeg'],
    correctIndices: [0, 1, 3],
    tip: 'Laphroaig, Lagavulin, and Ardbeg are southern Islay’s smoky powerhouses—always check if a guest likes peat before pouring. Glenkinchie is a light, unpeated Lowland malt.',
  },
  {
    id: 'spirit-medium-21',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does triple-distilled Lowland malt Auchentoshan contrast with double-distilled Glenkinchie or richer Speysides?',
    options: [
      'Extra-light, floral, and lemon-citrus with silky body',
      'Heavier oily body with rich dried-fig sherry and dark spice',
      'Concentrated phenolic peat smoke with maritime seaweed and ash',
      'Bold sweet corn caramel matured strictly in new charred barrels',
    ],
    correctIndex: 0,
    tip: 'Lowland malts sit at the gentle, unpeated end of Scotch—Auchentoshan’s triple distillation makes it especially crisp and airy, while Glenkinchie shows fuller honeyed orchard fruit.',
  },
  {
    id: 'spirit-medium-22',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What signature style do Campbeltown single malts (such as Springbank and Glen Scotia) bring to the Scotch map?',
    options: [
      'Delicate triple-distilled blossom with minimal body or oil',
      'Intense medicinal iodine with zero fruit or sweet toffee',
      'Oily, salty coastal body with toffee and light smoke',
      'Sweet vanilla-corn richness aged solely in brand-new charred oak',
    ],
    correctIndex: 2,
    tip: 'Once home to dozens of distilleries, Campbeltown’s surviving malts are prized for balanced maritime oiliness, orchard fruit, toffee, and gentle earthy peat.',
  },
  {
    id: 'spirit-medium-23',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do ex-Bourbon casks and ex-Oloroso Sherry casks shape a Scotch whisky’s flavour differently?',
    options: [
      'Bourbon adds dried figs and spice; Sherry adds light vanilla',
      'Bourbon adds vanilla and honey; Sherry adds raisins and spice',
      'Bourbon adds heavy peat smoke; Sherry removes all oak notes',
      'Both impart identical flavour since all oak casks toast alike',
    ],
    correctIndex: 1,
    tip: 'Cask type is the fastest cue to Scotch flavour: ex-Bourbon American oak brings bright vanilla, coconut, and golden honey; ex-Oloroso Sherry brings dried fruit, dark chocolate, and warm spice.',
  },
  {
    id: 'spirit-medium-24',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What flavour twist does a Port cask finish typically give Scotch compared with a Caribbean Rum cask finish?',
    options: [
      'Port adds smoky sea salt; Rum adds medicinal coastal iodine',
      'Port adds crisp grassy herbs; Rum adds dry cracked black pepper',
      'Port strips away sweetness; Rum turns the spirit colourless',
      'Port adds red berries and plum; Rum adds tropical fruit',
    ],
    correctIndex: 3,
    tip: 'Secondary cask finishing layers extra personality onto whisky: Port pipes bring jammy red berry and plum depth, whereas Caribbean rum casks bring banana, pineapple, and brown sugar.',
  },
  {
    id: 'spirit-medium-25',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each Scotch whisky category on the label to its exact composition:',
    pairs: [
      { left: 'Single Malt', right: '100% malted barley, one distillery' },
      { left: 'Blended Malt', right: '100% malted barley, multiple distilleries' },
      { left: 'Single Grain', right: 'Column-distilled wheat or corn, one distillery' },
    ],
    tip: 'Bottles like Monkey Shoulder are Blended Malts (formerly Vatted Malts) with no grain whisky, whereas Single Grain Scotch uses column stills for a lighter, vanilla-sweet style.',
  },
  {
    id: 'spirit-medium-26',
    type: 'odd-one-out',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which of these four Scotch whisky styles does NOT consist of 100% malted barley?',
    options: [
      'Single Malt Scotch',
      'Blended Malt Scotch',
      'Cask Strength Malt',
      'Single Grain Scotch',
    ],
    correctIndex: 3,
    tip: 'Single Grain Scotch is column-distilled at one distillery using mostly wheat or corn (plus a small portion of malted barley), yielding a softer, gently sweet vanilla-toffee dram.',
  },
  {
    id: 'spirit-medium-27',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A Scotch is labelled "Cask Strength". What does that tell you about its strength and how to serve it?',
    options: [
      'Bottled undiluted at ~55–62% ABV; offer still water on the side',
      'Diluted carefully to 40% ABV after ageing in extra-thick oak',
      'Guaranteed heavily peated so it must always be served over ice',
      'Matured in stainless-steel tanks to preserve raw 65% ABV heat',
    ],
    correctIndex: 0,
    tip: 'Cask Strength whiskies are bottled straight from the cask without water reduction, packing concentrated aromas and alcohol heat that open beautifully with a few drops of still water.',
  },
  {
    id: 'spirit-medium-28',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: A light misty haze in a Non-Chill Filtered Scotch when chilled with ice or cold water is natural and shows retained flavour oils, not spoilage.',
    correctAnswer: true,
    tip: 'True! Skipping chill filtration preserves fatty esters that boost mouthfeel and aroma; reassure guests that gentle "Scotch mist" when chilled is a mark of craft.',
  },

  // ===================== 4. BOURBON, RYE WHISKEY & JACK DANIEL'S (10) =====================
  {
    id: 'spirit-medium-29',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do classic American Bourbon and American Rye Whiskey contrast when a guest is choosing between them?',
    options: [
      'Bourbon is drier and peppery; Rye is softer with vanilla and honey',
      'Both taste nearly identical since both use at least 51% malted corn',
      'Bourbon is rounder and caramel-sweet; Rye is drier and pepper-spicy',
      'Bourbon is always peat-smoked; Rye is unaged and crystal clear',
    ],
    correctIndex: 2,
    tip: 'Corn-led Bourbon brings round vanilla, caramel, and oak sweetness, whereas rye-led Rye Whiskey delivers a drier, zestier palate with cracked black pepper and baking spice.',
  },
  {
    id: 'spirit-medium-30',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does Maker’s Mark achieve a noticeably softer, rounder palate than traditional rye-recipe Bourbons?',
    options: [
      'Double filtration through sugar maple charcoal before barrelling',
      'Using soft winter wheat instead of rye as the secondary grain',
      'Ageing the finished whiskey exclusively in used ex-Sherry casks',
      'Distilling three times in copper pot stills like Irish whiskey',
    ],
    correctIndex: 1,
    tip: 'Swapping peppery rye for gentle winter wheat removes sharp spice, leaving warm honey, caramel, and biscuity smoothness—great for guests wanting easy-drinking oak.',
  },
  {
    id: 'spirit-medium-31',
    category: 'spirits',
    level: 'medium',
    prompt:
      'If a Bourbon highlights a "High-Rye Mashbill", what flavour shift should the guest expect in the glass?',
    options: [
      'Softer butterscotch sweetness with almost zero spicy grip',
      'Delicate floral apple notes with light coastal peat smoke',
      'Syrupy dark maple sweetness and bright candied banana',
      'Cracked pepper and dry spice balancing corn sweetness',
    ],
    correctIndex: 3,
    tip: 'High-Rye Bourbons remain at least 51% corn, yet raise rye to ~20–35% for lively pepper, cinnamon, and herbal grip balancing rich caramel.',
  },
  {
    id: 'spirit-medium-32',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Why do Bourbons develop rich vanilla, toffee, and toasted coconut flavours so reliably compared with many Scotches?',
    options: [
      'Maturation in brand-new charred American oak barrels',
      'Mandatory ageing for at least twelve years in ex-Port casks',
      'Adding natural vanilla pods directly into each maturing barrel',
      'Roasting raw corn kernels over smoky peat fires before mashing',
    ],
    correctIndex: 0,
    tip: 'Freshly charred virgin American oak releases abundant vanillin and caramelised wood sugars quickly, whereas Scotch predominantly uses refill/used casks.',
  },
  {
    id: 'spirit-medium-33',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL legal requirements for a bottle labelled "Straight Bourbon Whiskey":',
    options: [
      'Must be distilled strictly in Kentucky',
      'Aged at least 2 years in new charred oak',
      'Contains zero added colouring or flavouring',
      'Mashbill contains at least 51% corn',
    ],
    correctIndices: [1, 2, 3],
    tip: '"Straight Bourbon" guarantees ≥51% corn, ≥2 years in new charred oak, and zero added colour or flavour—and despite popular myth, it can be made anywhere in the US.',
  },
  {
    id: 'spirit-medium-34',
    category: 'spirits',
    level: 'medium',
    prompt:
      'When you see "Bottled-in-Bond" on a Bourbon or Rye label, what style and strength can you promise the guest?',
    options: [
      'A gentle 35% ABV honeyed whiskey blended across distilleries',
      'A cask-strength 62% ABV single barrel aged at least ten years',
      'A structured 50% ABV single-distillery whiskey aged ≥4 years',
      'An unaged clear grain spirit bottled straight off a pot still',
    ],
    correctIndex: 2,
    tip: 'Bottled-in-Bond is a US quality standard: 50% ABV (100 proof), at least 4 years old, made by one distiller in one season at a single distillery.',
  },
  {
    id: 'spirit-medium-35',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: Jack Daniel’s meets the federal grain and new-charred-oak rules for Bourbon, yet defines itself as Tennessee Whiskey due to pre-barrel charcoal mellowing.',
    correctAnswer: true,
    tip: 'True! Jack Daniel’s satisfies Bourbon’s federal criteria (≥51% corn, new charred oak), then drips raw spirit through sugar-maple charcoal (the Lincoln County Process) before ageing.',
  },
  {
    id: 'spirit-medium-36',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does filtering raw spirit through sugar maple charcoal actually change Jack Daniel’s taste?',
    options: [
      'It infuses heavy medicinal campfire smoke like Islay Scotch',
      'It strips harsh edges for softer, cleaner caramel notes',
      'It boosts bottling strength above 55% ABV with fiery pepper heat',
      'It colours the fresh spirit dark amber before it enters any barrel',
    ],
    correctIndex: 1,
    tip: 'Charcoal mellowing purifies rather than smokes—activated sugar-maple charcoal adsorbs rough oily congeners, leaving a smoother, subtly sweet whiskey.',
  },
  {
    id: 'spirit-medium-37',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does Gentleman Jack differ in production and mouthfeel from classic Jack Daniel’s Old No. 7?',
    options: [
      'It replaces corn with 100% malted rye for bold pepper spice',
      'It is bottled unfiltered at 50% ABV from top-rack barrels',
      'It finishes in smoky Islay peat barrels for extra wood ash',
      'It is charcoal-mellowed twice—before and after oak ageing',
    ],
    correctIndex: 3,
    tip: 'A second pass through sugar-maple charcoal after maturation makes Gentleman Jack noticeably lighter, cleaner, and silkier than Old No. 7.',
  },
  {
    id: 'spirit-medium-38',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What sets Jack Daniel’s Single Barrel Select apart from Old No. 7 in the glass?',
    options: [
      'Higher strength (45% UK) from one upper-rack barrel with richer oak',
      'Lower strength (35% UK) blended with natural Tennessee honey notes',
      'Double charcoal mellowing after ageing for an ultra-light finish',
      'Unaged clear corn whiskey matured briefly in neutral glass vats',
    ],
    correctIndex: 0,
    tip: 'Upper-warehouse racks experience bigger temperature swings, giving Single Barrel Select deeper toasted oak, dark caramel, and bolder spice at 45% ABV in the UK.',
  },

  // ===================== 5. JAPANESE WHISKY (6) =====================
  {
    id: 'spirit-medium-39',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What flavour philosophy generally distinguishes classic Japanese whisky from bolder Bourbons or heavy Islay Scotches?',
    options: [
      'Maximum phenolic peat smoke and fiery cask-strength alcohol heat',
      'Thick virgin-oak sweetness dominated by dark treacle and corn',
      'Silky texture, precision, and harmonious subtle balance',
      'Raw unaged grain sharpness bottled directly off copper stills',
    ],
    correctIndex: 2,
    tip: 'Japanese blenders prize elegance and seamless harmony—layering delicate orchard fruit, floral lift, and nuanced oak so no single note overwhelms.',
  },
  {
    id: 'spirit-medium-40',
    category: 'spirits',
    level: 'medium',
    prompt:
      'When Japanese whisky matures in rare Mizunara (Japanese oak) casks, which signature tasting notes emerge?',
    options: [
      'Fresh lime zest, crushed mint, and crisp green bell pepper',
      'Exotic sandalwood, temple incense, coconut, and warm spice',
      'Heavy medicinal iodine, seaweed, and dark coal tar smoke',
      'Jammy blackcurrant cordial with bright sweet marzipan notes',
    ],
    correctIndex: 1,
    tip: 'Porous and tricky to cooper, rare Mizunara oak rewards long maturation with unmistakable incense, sandalwood, coconut, and warm oriental spice.',
  },
  {
    id: 'spirit-medium-41',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do Suntory’s two flagship single malts—Yamazaki and Hakushu—contrast in the glass?',
    options: [
      'Yamazaki is lush and fruity; Hakushu is crisp and lightly smoky',
      'Yamazaki is heavily peated and briny; Hakushu is syrupy and corn-sweet',
      'Yamazaki is light and grassy-floral; Hakushu is dark and sherry-heavy',
      'Both taste identical because they share one distillery site and stillhouse',
    ],
    correctIndex: 0,
    tip: 'Pour Yamazaki for rich peach, honey, and sherry/Mizunara spice; pour Hakushu ("forest distillery") for crisp green apple, mint, and a mountain-air wisp of smoke.',
  },
  {
    id: 'spirit-medium-42',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each Japanese whisky distillery to its signature house style:',
    pairs: [
      { left: 'Nikka Yoichi', right: 'Coastal, oily & coal-fired peat' },
      { left: 'Nikka Miyagikyo', right: 'Soft, floral & orchard-fruity' },
      { left: 'Suntory Chita', right: 'Light, silky single grain whisky' },
    ],
    tip: 'Yoichi (Hokkaido) is Nikka’s muscular, smoky coastal malt; Miyagikyo (Honshu) is its delicate pear-and-floral counterpart; Chita supplies Suntory’s refined grain whisky.',
  },
  {
    id: 'spirit-medium-43',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL Suntory distilleries whose whiskies are blended together to create Hibiki Japanese Harmony:',
    options: [
      'Yamazaki (malt)',
      'Hakushu (malt)',
      'Chita (grain)',
      'Yoichi (malt)',
    ],
    correctIndices: [0, 1, 2],
    tip: 'Hibiki Harmony unites Suntory’s Yamazaki and Hakushu malts with Chita grain whisky for honey, orange blossom, and candied peel. Yoichi belongs to rival house Nikka.',
  },
  {
    id: 'spirit-medium-44',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: Under stricter Japanese industry standards, a whisky must be distilled, matured, and bottled in Japan to qualify as true Japanese whisky rather than a "world blend".',
    correctAnswer: true,
    tip: 'True! Historically some bottles blended imported Scotch or Canadian whisky in Japan. World blends (like Nikka From The Barrel) are great drams, just distinct from 100% Japanese whisky.',
  },

  // ===================== 6. RUM (10) =====================
  {
    id: 'spirit-medium-45',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does a Spanish/Cuban-heritage column-still rum (such as Bacardí) compare with a Jamaican pot-still rum?',
    options: [
      'Spanish-style is heavy and funky; Jamaican is ultra-clean and neutral',
      'Spanish-style uses fresh cane juice; Jamaican uses malted barley grain',
      'Both share identical ester weight because all rum uses copper pot stills',
      'Spanish-style is light and crisp; Jamaican is full-bodied and ester-rich',
    ],
    correctIndex: 3,
    tip: 'Column stills yield clean, smooth citrus-vanilla rum (Spanish tradition); copper pot stills preserve hefty tropical-fruit congeners (British/Jamaican tradition).',
  },
  {
    id: 'spirit-medium-46',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What signature aroma and taste set Jamaican pot-still rums (such as Appleton Estate or Wray & Nephew) apart?',
    options: [
      'Neutral mineral crispness with light citrus zest',
      'Dry green-pepper brightness and earthy agave smoke',
      'Overripe banana, pineapple, and tropical "funk"',
      'Minty herbal bitterness with bright alpine saffron',
    ],
    correctIndex: 2,
    tip: 'Longer fermentation and copper pot stills create vibrant tropical esters ("hogo" or funk)—overripe banana, pineapple, molasses, and baking spice.',
  },
  {
    id: 'spirit-medium-47',
    type: 'odd-one-out',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which of these four rum styles is the odd one out because it is distilled from fresh sugarcane juice rather than molasses?',
    options: [
      'Jamaican Pot-Still Rum',
      'Martinique Rhum Agricole',
      'Guyanese Demerara Rum',
      'Barbados Aged Rum',
    ],
    correctIndex: 1,
    tip: 'French Caribbean Rhum Agricole ferments fresh-pressed sugarcane juice instead of cooked molasses, giving lively grassy, herbaceous, floral, and white-pepper character.',
  },
  {
    id: 'spirit-medium-48',
    category: 'spirits',
    level: 'medium',
    prompt:
      'In general, what flavour shift takes a guest from a White (Silver) rum to a Gold (Amber) rum?',
    options: [
      'White is bright and cane-forward; Gold adds soft vanilla and oak warmth',
      'White is aged ten years in sherry; Gold is bottled completely unaged',
      'White is always 57% ABV overproof; Gold is a 20% ABV spiced liqueur',
      'Gold is distilled strictly from grapes; White uses dark burnt treacle',
    ],
    correctIndex: 0,
    tip: 'Some white rums are lightly aged and charcoal-filtered clear, yet overall White delivers crisp brightness while Gold brings rounded oak, caramel, and vanilla.',
  },
  {
    id: 'spirit-medium-49',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A guest asks for a "Dark Rum" versus a "Spiced Rum". How do their flavours typically differ?',
    options: [
      'Dark rum is crisp and herbal; Spiced rum is dry and smoky',
      'Dark rum leans into molasses and treacle; Spiced rum infuses sweet spice',
      'Dark rum is bottled under 21% ABV; Spiced rum must exceed 55% ABV',
      'Spiced rum uses neutral potato spirit; Dark rum uses roasted blue agave',
    ],
    correctIndex: 1,
    tip: 'Check whether a guest wants rich dark-molasses and burnt-caramel depth (Dark rum) or sweet dessert aromatics like vanilla, cinnamon, clove, and nutmeg (Spiced rum).',
  },
  {
    id: 'spirit-medium-50',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL characteristics that accurately define traditional "Navy Rum" or Navy-Strength rum:',
    options: [
      'Light 21% ABV coconut-flavoured liqueur',
      'High bottling strength (~54.5–57% ABV)',
      'Unaged crystal-clear white rum with sea salt',
      'Rich blend of heavy Demerara and pot-still rums',
    ],
    correctIndices: [1, 3],
    tip: 'Traditional Royal Navy blends united Guyana, Barbados, and Jamaican rums at high strength for hefty dark-fruit, treacle, and warming spice.',
  },
  {
    id: 'spirit-medium-51',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each Caribbean rum heritage to its hallmark tasting profile:',
    pairs: [
      { left: 'Guyanese Demerara', right: 'Burnt brown sugar, treacle & roasted coffee' },
      { left: 'Barbados Aged Rum', right: 'Dry, balanced toasted coconut & vanilla oak' },
      { left: 'Jamaican Pot-Still', right: 'Overripe banana, pineapple & ester funk' },
    ],
    tip: 'Guyana’s historic wooden stills (e.g. El Dorado) build dark caramel and coffee richness, Barbados (Mount Gay, Foursquare) offers polished dry balance, and Jamaica brings bold tropical funk.',
  },
  {
    id: 'spirit-medium-52',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Why is classic aged Barbados rum (such as Mount Gay or Foursquare) an easy bridge for whisky or Cognac drinkers?',
    options: [
      'It is heavily sweetened with dark treacle and added vanilla',
      'It is unaged and intensely grassy like French Rhum Agricole',
      'It is smoked over Scottish peat fires for medicinal brine',
      'It is dry, structured, and balanced from ex-Bourbon oak',
    ],
    correctIndex: 3,
    tip: 'Barbados blends column and pot stills in ex-Bourbon casks without heavy dosing, yielding refined toasted coconut, vanilla, subtle banana, and crisp oak.',
  },
  {
    id: 'spirit-medium-53',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: A rum’s deep mahogany colour is reliable proof that it has been aged for many years in oak casks.',
    correctAnswer: false,
    tip: 'False! Producers may add caramel colouring (E150a) or molasses to darken young rum without adding genuine oak maturity—always check age statements and distillery origin.',
  },
  {
    id: 'spirit-medium-54',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: Hot, humid tropical warehouses cause Caribbean rum to extract oak richness and evaporate several times faster than whisky ageing in cool Scotland.',
    correctAnswer: true,
    tip: 'True! Tropical heat drives rapid spirit-to-wood interaction and a steep Angel’s Share (~6–8% a year), packing deep maturity into an 8-year Caribbean rum.',
  },

  // ===================== 7. TEQUILA (& MEZCAL CONTRAST) (6) =====================
  {
    id: 'spirit-medium-55',
    category: 'spirits',
    level: 'medium',
    prompt:
      'When reading a Tequila bottle for a guest, what flavour difference separates "100% de Agave" from a "Mixto"?',
    options: [
      'Mixto tastes richer because it must age five years in oak',
      'Both taste identical; Mixto simply means organic farming',
      '100% Agave is clean and crisp; Mixto is thinner and harsher',
      'Mixto uses wild Oaxaca agave; 100% Agave uses Blue Weber',
    ],
    correctIndex: 2,
    tip: 'Mixto Tequila can use up to 49% non-agave sugars (often cane sugar), yielding a thinner, harsher finish; always look for "100% de Agave" for neat sipping.',
  },
  {
    id: 'spirit-medium-56',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each Mexican agave spirit term to what it represents:',
    pairs: [
      { left: 'Blue Weber agave', right: 'The sole legal agave for Tequila' },
      { left: 'Espadín agave', right: 'The most common agave used for Mezcal' },
      { left: 'Extra Añejo', right: 'Tequila aged 3+ years in oak casks' },
    ],
    tip: 'Tequila relies strictly on Blue Weber agave (reaching Extra Añejo at 3+ years), whereas Mezcal draws on dozens of agaves led by Espadín.',
  },
  {
    id: 'spirit-medium-57',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What happens to Tequila’s flavour as it moves from Añejo (1–3 years) to Extra Añejo (3+ years in oak)?',
    options: [
      'Green agave recedes behind butterscotch, dark cocoa, and oak',
      'Fresh herbal agave grows sharper, greener, and more peppery',
      'Extended barrel contact mellows oak so it tastes like Blanco',
      'Agave fruit grows brighter while the amber colour fades out',
    ],
    correctIndex: 0,
    tip: 'Extra Añejo develops silky butterscotch, dried fruit, dark chocolate, and toasted-oak depth—a brilliant pour for Bourbon, Cognac, or aged rum lovers.',
  },
  {
    id: 'spirit-medium-58',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do Highland (Los Altos) Tequilas generally contrast in taste with Lowland (El Valle) Tequilas?',
    options: [
      'Highland is earthier and peppery; Lowland is sweeter and floral',
      'Highland is sweeter and floral; Lowland is earthy and peppery',
      'Lowland is always a sweet liqueur; Highland is strictly Mixto',
      'Highland is heavily peated; Lowland tastes of toasted coconut',
    ],
    correctIndex: 1,
    tip: 'Red volcanic soils at high altitude produce larger, sweeter agaves with floral citrus fruit; darker valley soils yield savoury earth, herbs, and black pepper.',
  },
  {
    id: 'spirit-medium-59',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Why does Mezcal usually have a noticeable smoky character that most Tequilas lack?',
    options: [
      'Mezcal must mature exclusively in peated Islay Scotch casks',
      'Mezcal ages for ten years in heavy-char bourbon barrels',
      'Mezcal distils agave leaves alongside charred oak chips',
      'Mezcal roasts agave in wood-fired underground earthen pits',
    ],
    correctIndex: 3,
    tip: 'Tequila typically steams Blue Weber agave in above-ground ovens or autoclaves, whereas traditional Mezcal pit-roasts agave over wood and hot stones.',
  },
  {
    id: 'spirit-medium-60',
    type: 'odd-one-out',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A Bourbon fan wants a smooth, oak-mellowed neat agave spirit without harsh bite. Which option does NOT suit them?',
    options: [
      'Unaged Mixto Blanco',
      '100% Agave Reposado',
      '100% Agave Añejo',
      'Extra Añejo Tequila',
    ],
    correctIndex: 0,
    tip: 'Unaged Mixto Blanco lacks oak softness and pure-agave clarity; recommend a 100% de Agave Reposado, Añejo, or Extra Añejo matured in ex-Bourbon American oak.',
  },

  // ===================== 8. BRANDIES & COGNAC (9) =====================
  {
    id: 'spirit-medium-61',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do France’s two great grape brandies—Cognac and Armagnac—typically differ in distillation and style?',
    options: [
      'Cognac uses single column stills; Armagnac uses double pot stills',
      'Cognac is made from apples; Armagnac uses leftover grape pomace',
      'Cognac is pot-distilled and floral; Armagnac is column-distilled',
      'Armagnac is bottled unaged and clear; Cognac must be 65% ABV',
    ],
    correctIndex: 2,
    tip: 'Cognac’s double distillation in copper Charentais pot stills builds floral, orchard-fruit elegance; Armagnac’s single continuous alembic column gives rustic dried-plum and earthy spice.',
  },
  {
    id: 'spirit-medium-62',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What makes Spanish Brandy de Jerez taste noticeably richer, nuttier, and sweeter-fruited than many Cognacs?',
    options: [
      'Ageing in ex-Sherry oak casks using the traditional Solera system',
      'Distilling the wine from roasted sugarcane molasses and ginger',
      'Steeping fresh Mediterranean lemon peel after oak maturation',
      'Triple-distilling grape spirit with juniper berries and coriander',
    ],
    correctIndex: 0,
    tip: 'Look for Solera, Solera Reserva, and Solera Gran Reserva on Brandy de Jerez labels—ex-Sherry casks impart walnuts, raisins, figs, and dark caramel.',
  },
  {
    id: 'spirit-medium-63',
    type: 'odd-one-out',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which of these four classic brandies is typically bottled clear and unaged rather than matured in oak?',
    options: [
      'Cognac VSOP',
      'Peruvian Pisco',
      'Brandy de Jerez Solera',
      'Bas-Armagnac',
    ],
    correctIndex: 1,
    tip: 'Peruvian Pisco is rested in inert vessels rather than oak so its floral Muscat/grape aromatics stay crisp and crystal-clear.',
  },
  {
    id: 'spirit-medium-64',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does Italian Grappa differ fundamentally from Cognac in raw material and typical style?',
    options: [
      'Distilled from fermented pears and aged ten years in oak',
      'Distilled from solid grape pomace for a punchy, clear digestif',
      'Sweetened with apricot kernels to make a 28% ABV almond liqueur',
      'Distilled from fermented white grapes and aged ten years in oak',
    ],
    correctIndex: 1,
    tip: 'Distilling solid grape skins, seeds, and stems (pomace) rather than clear wine gives Grappa an aromatic, herbaceous, grapier punch—most often bottled unaged and clear.',
  },
  {
    id: 'spirit-medium-65',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How does South American Pisco (from Peru or Chile) compare in taste with aged French Cognac?',
    options: [
      'Dark mahogany and nutty from twelve years in ex-Sherry casks',
      'Grassy and vegetal from fresh-pressed Brazilian sugarcane juice',
      'Flavoured with star anise so it turns cloudy with chilled water',
      'Unaged or neutrally rested, showcasing bright floral muscat grapes',
    ],
    correctIndex: 3,
    tip: 'Pisco lets aromatic grape varieties (such as Muscat/Italia) shine crystal-clear and vibrant without heavy oak vanilla or tannin.',
  },
  {
    id: 'spirit-medium-66',
    type: 'true-false',
    category: 'spirits',
    level: 'medium',
    prompt:
      'True or False: A Cognac labelled "Fine Champagne" contains a blend of sparkling Champagne wine alongside aged grape brandy.',
    correctAnswer: false,
    tip: 'False! "Champagne" here refers to Cognac’s top two chalky vineyard crus—Grande Champagne and Petite Champagne (with at least 50% Grande Champagne), not sparkling wine.',
  },
  {
    id: 'spirit-medium-67',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What flavour profile should a guest expect from a Cognac labelled "VS" (Very Special)?',
    options: [
      'Lively fresh grape, pear, citrus blossom, and light vanilla oak',
      'Deep dark chocolate, old leather, cigar box, and nutty rancio',
      'Dry, fiery grape-pomace heat bottled unaged and clear',
      'Nutty walnut and dark raisin from Solera sherry casks',
    ],
    correctIndex: 0,
    tip: 'VS (minimum 2 years in oak) is Cognac’s youngest tier—vibrant, crisp, and fruit-driven rather than deeply nutty or leathery.',
  },
  {
    id: 'spirit-medium-68',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each European brandy to its historic home region:',
    pairs: [
      { left: 'Cognac', right: 'Charente, southwest France' },
      { left: 'Armagnac', right: 'Gascony, southwest France' },
      { left: 'Calvados', right: 'Normandy, northern France' },
    ],
    tip: 'France’s three great AOC brandies each hail from a distinct home: Cognac (Charente), Armagnac (Gascony), and apple-based Calvados (Normandy).',
  },
  {
    id: 'spirit-medium-69',
    category: 'spirits',
    level: 'medium',
    prompt:
      'What tasting profile does "XO" (Extra Old) signal on a Cognac label when recommending an after-dinner pour?',
    options: [
      'Crisp, unaged green apple meant to be poured straight from the freezer',
      'Bright lemon peel and neutral spirit with zero oak tannin',
      'Dried fig, candied orange, dark chocolate, rancio, and cedar',
      'Fresh green-grape snap with light two-year vanilla warmth',
    ],
    correctIndex: 2,
    tip: 'With at least 10 years of oak maturation, XO Cognac rewards slow sipping with velvety spice, nutty rancio, dried fruit, and a long silky finish.',
  },

  // ===================== 9. LIQUEURS, APERITIFS & MARTINI VERMOUTHS (11) =====================
  {
    id: 'spirit-medium-70',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How would you describe the flavour profile of The King’s Ginger liqueur to a curious guest?',
    options: [
      'Creamy spiced ginger blended with Irish whiskey and dairy cream',
      'Fiery fresh root ginger balanced with bright zesty lemon oil',
      'Dry smoky ginger spirit aged ten years in Islay whisky casks',
      'Sweet dark-molasses rum liqueur spiced with ginger and nutmeg',
    ],
    correctIndex: 1,
    tip: 'Created by Berry Bros. & Rudd (~29.9% ABV), The King’s Ginger brings genuine spicy ginger warmth lifted by crisp lemon zest rather than cloying syrup.',
  },
  {
    id: 'spirit-medium-71',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which core botanicals give Italian Sambuca its sweet liquorice profile and traditional heritage?',
    options: [
      'Fresh Sorrento lemon zest and sweet Mediterranean basil',
      'Roasted Piedmont hazelnuts paired with dark cocoa nibs',
      'Alpine saffron, heather honey, and aged Scotch whisky',
      'Star anise oils paired with elderberry or elderflower',
    ],
    correctIndex: 3,
    tip: 'High anise-oil (anethole) content gives Sambuca its punchy aniseed flavour and causes it to turn milky white ("louche") when ice or cold water is added.',
  },
  {
    id: 'spirit-medium-72',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How is authentic Italian Limoncello made, and how is it traditionally served after a meal?',
    options: [
      'Lemon zest steeped in alcohol with sugar, served well chilled',
      'Whole lemon pulp aged in oak barrels, served warm in a snifter',
      'Bitter orange peel blended with Cognac, served at room temperature',
      'Distilled lime leaves blended with dark rum, served over crushed ice',
    ],
    correctIndex: 0,
    tip: 'Steeping only aromatic yellow zest avoids bitter white pith; serving Limoncello cold straight from the fridge or freezer keeps its sweet-tart burst crisp.',
  },
  {
    id: 'spirit-medium-73',
    category: 'spirits',
    level: 'medium',
    prompt:
      'A guest is choosing between Campari and Aperol as an Italian aperitif. How do they compare in the UK?',
    options: [
      'Aperol (25%) is bold and bitter; Campari (11%) is lighter and sweeter',
      'Both are 15% ABV fortified wines flavoured with wormwood',
      'Campari (25%) is bold and bitter; Aperol (11%) is lighter and sweeter',
      'Campari is a dry orange triple sec; Aperol is a sweet red vermouth',
    ],
    correctIndex: 2,
    tip: 'In the UK, ruby-red Campari packs more than double Aperol’s ABV with serious herbal bitterness, while bright-orange Aperol is gentler, zesty, and sweeter.',
  },
  {
    id: 'spirit-medium-74',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL statements below that are TRUE about Martini Rosso and Martini Bianco vermouths:',
    options: [
      'Both are fortified, wormwood-aromatised wines',
      'Both are distilled from grain spirit like gin',
      'Opened bottles should be kept refrigerated',
      'Both must age ten years in charred oak casks',
    ],
    correctIndices: [0, 2],
    tip: 'Because Martini vermouths are wine-based, refrigerate opened bottles to prevent oxidation. Rosso is bittersweet and caramel-herbal; Bianco is pale with soft vanilla-floral notes.',
  },
  {
    id: 'spirit-medium-75',
    type: 'match-pairs',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Match each Martini vermouth expression to its signature flavour profile:',
    pairs: [
      { left: 'Martini Extra Dry', right: 'Crisp, tart citrus & dry herbs' },
      { left: 'Martini Rosato', right: 'Red berries, cinnamon & clove' },
      { left: 'Martini Fiero', right: 'Bright, zesty blood orange' },
    ],
    tip: 'Remember the Martini range cues: Extra Dry = crisp dry citrus; Rosato = red-and-white wine blend with warm clove spice; Fiero = bold blood-orange citrus.',
  },
  {
    id: 'spirit-medium-76',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do the two iconic French orange liqueurs Cointreau and Grand Marnier contrast in base spirit and taste?',
    options: [
      'Grand Marnier is clear and vodka-based; Cointreau is aged dark rum',
      'Both are identical triple secs distinguished purely by bottle colour',
      'Cointreau uses aged Cognac; Grand Marnier uses neutral spirit',
      'Cointreau is crisp neutral triple sec; Grand Marnier adds aged Cognac',
    ],
    correctIndex: 3,
    tip: 'Recommend crystal-clear Cointreau for bright, crisp orange peel, and Grand Marnier when a guest wants richer bitter-orange depth backed by vanilla-oak Cognac.',
  },
  {
    id: 'spirit-medium-77',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do Disaronno Amaretto and Frangelico compare when a guest asks for a nutty-tasting liqueur?',
    options: [
      'Disaronno tastes of roasted hazelnut; Frangelico of sweet almond',
      'Disaronno tastes of sweet almond-marzipan; Frangelico of hazelnut',
      'Both are sweet hazelnut liqueurs from Piedmont, northern Italy',
      'Disaronno is aged walnut liqueur; Frangelico is bitter pistachio',
    ],
    correctIndex: 1,
    tip: 'Disaronno derives its almond-marzipan flavour from apricot kernels, while Frangelico uses roasted Piedmont hazelnuts with cocoa and vanilla—always check your allergen matrix for nut-allergic guests.',
  },
  {
    id: 'spirit-medium-78',
    category: 'spirits',
    level: 'medium',
    prompt:
      'How do Green Chartreuse and Yellow Chartreuse differ in strength and flavour profile?',
    options: [
      'Yellow is 55% ABV and peppery; Green is 20% ABV and melon-sweet',
      'Both share identical strength and taste, differing only by colour',
      'Green (55%) is bold and herbal; Yellow (40%) is softer and honeyed',
      'Green is aged in sherry oak; Yellow is an unaged lemon liqueur',
    ],
    correctIndex: 2,
    tip: 'Crafted by Carthusian monks with 130 alpine botanicals, Green Chartreuse is piney and intense at 55% ABV, whereas Yellow is gentler with saffron and honey.',
  },
  {
    id: 'spirit-medium-79',
    type: 'multi-select',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Select ALL statements below that are TRUE when comparing Tia Maria and Kahlúa:',
    options: [
      'Tia Maria contains fresh dairy cream like Baileys',
      'Both are 20% ABV rum-based coffee liqueurs',
      'Kahlúa tastes thicker and darker than vanilla-led Tia Maria',
      'Kahlúa is a bone-dry 50% ABV overproof spirit',
    ],
    correctIndices: [1, 2],
    tip: 'Both are 20% ABV rum-based coffee liqueurs: Tia Maria (cold-brew coffee, Jamaican rum) feels lighter with clear vanilla, while Kahlúa (Mexican Veracruz rum) is thicker and darker-roast.',
  },
  {
    id: 'spirit-medium-80',
    type: 'odd-one-out',
    category: 'spirits',
    level: 'medium',
    prompt:
      'Which of these four famous back-bar liqueurs is the odd one out because it is crystal-clear and dry rather than brightly coloured and sweet?',
    options: [
      'Chambord',
      'Midori',
      'Luxardo Maraschino',
      'Licor 43',
    ],
    correctIndex: 2,
    tip: 'Luxardo Maraschino is a clear, dry cherry and bitter-almond-pit liqueur; Chambord (raspberry), Midori (melon), Licor 43 (vanilla-citrus), and St-Germain (elderflower) are sweet and vibrant.',
  },
];
