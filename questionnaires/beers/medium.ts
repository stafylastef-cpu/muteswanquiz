import type { Question } from '../../src/types/quiz';

export const BEERS_MEDIUM_QUESTIONS: Question[] = [
  // ===================== 1. ROTATING GUEST BREWERY LOCATIONS & FLAGSHIPS (19) =====================
  {
    id: 'beer-medium-01',
    category: 'beers',
    level: 'medium',
    prompt: 'Which Twickenham Fine Ales brew is their famous flagship golden ale?',
    options: [
      'Twickenham Pale',
      'Naked Ladies',
      'Red Sky',
      'Winter Star',
    ],
    correctIndex: 1,
    tip: 'Naked Ladies (4.4% ABV) is an easy sell for fans of bright, citrusy golden ales—and sharing that it’s named after the water-nymph statues in Twickenham’s York House gardens always gets a smile at the bar.',
  },
  {
    id: 'beer-medium-02',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which South West London area is home to Sambrook’s Brewery, and what is its 3.8% flagship best bitter?',
    options: [
      'Battersea — Wandle',
      'Wandsworth — Junction',
      'Wandsworth — Wandle',
      'Battersea — Pumphouse',
    ],
    correctIndex: 2,
    tip: 'Pitch Wandle (3.8% ABV) to lager drinkers curious about cask ale—named after the river running through Wandsworth, it’s golden, zesty, and light enough to be an easy crossover pint.',
  },
  {
    id: 'beer-medium-03',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which South West London town is The Park Brewery based in, known for hop-forward pales inspired by nearby Richmond Park?',
    options: [
      'Kingston upon Thames, SW London',
      'Richmond upon Thames, SW London',
      'Wimbledon Village, SW London',
      'Twickenham, SW London',
    ],
    correctIndex: 0,
    tip: 'The Park Brewery is based in Kingston upon Thames (SW London) and draws beer names and inspiration from neighbouring Richmond Park.',
  },
  {
    id: 'beer-medium-04',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which South West London brewery produces Quartermaine IPA, Copper Leaf red ale, and The Common?',
    options: [
      'Sambrook’s Brewery',
      'The Park Brewery',
      'Twickenham Fine Ales',
      'Wimbledon Brewery',
    ],
    correctIndex: 3,
    tip: 'Use Wimbledon’s core range to guide indecisive guests: point hop fans to Quartermaine IPA, malty bitter drinkers to Copper Leaf, and anyone wanting a lighter, crisp pint to The Common.',
  },
  {
    id: 'beer-medium-05',
    category: 'beers',
    level: 'medium',
    prompt: 'Where is Hogs Back Brewery located?',
    options: [
      'Guildford, Surrey',
      'Tongham, Surrey',
      'Farnham, Surrey',
      'Dorking, Surrey',
    ],
    correctIndex: 1,
    tip: 'Mention that Tongham sits right in Surrey’s historic Farnham hop-growing belt—Hogs Back even harvests its own Fuggles hops on-site next to the brewery, making it a great local-heritage pitch for cask ale fans.',
  },
  {
    id: 'beer-medium-05b',
    category: 'beers',
    level: 'medium',
    prompt: 'What does Hogs Back Brewery’s flagship bitter "TEA" stand for?',
    options: [
      'Tongham Export Ale',
      'Toasted English Amber',
      'Traditional English Ale',
      'Traditional Extra Ale',
    ],
    correctIndex: 2,
    tip: 'Recommend TEA (4.2% ABV) when a guest asks for a classic, reliable British pint—it hits the sweet spot between malty richness and gentle hop bitterness without feeling heavy.',
  },
  {
    id: 'beer-medium-06',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which award-winning bitter is the flagship beer of Surrey Hills Brewery, based at Denbies Wine Estate in Dorking?',
    options: [
      'DB One Bitter',
      'Wandle Bitter',
      'Shere Drop',
      'TEA',
    ],
    correctIndex: 2,
    tip: 'Pitch Shere Drop (4.2% ABV) as a former CAMRA Champion Beer of Britain—it’s a pale, refreshing best bitter with a crisp citrus hop finish, and mentioning it’s brewed right inside Denbies Wine Estate in Dorking is an instant conversation starter at the bar.',
  },
  {
    id: 'beer-medium-07',
    category: 'beers',
    level: 'medium',
    prompt: 'Which Surrey village, just outside Dorking, is home to Dorking Brewery?',
    options: [
      'Shere, Surrey',
      'Tongham, Surrey',
      'Bramley, Surrey',
      'Capel, Surrey',
    ],
    correctIndex: 3,
    tip: 'Dorking Brewery is based at Aldhurst Farm in Capel, just south of Dorking—a handy detail so you don’t confuse them with Surrey Hills Brewery, which is brewed inside Dorking at Denbies Wine Estate.',
  },
  {
    id: 'beer-medium-07b',
    category: 'beers',
    level: 'medium',
    prompt: 'What style of beer is Dorking Brewery’s core beer Pilcrow?',
    options: [
      'Traditional best bitter',
      'Modern pale ale',
      'Dark English porter',
      'Dry Czech pilsner',
    ],
    correctIndex: 1,
    tip: 'Recommend Pilcrow (4.2% ABV) to guests who usually drink lager or light golden ales and want a fresh step up—its crisp, modern hop profile brings bright citrus notes without heavy bitterness.',
  },
  {
    id: 'beer-medium-08',
    category: 'beers',
    level: 'medium',
    prompt: 'Where is DEYA Brewing Company based?',
    options: [
      'Cheltenham, Gloucestershire',
      'Bristol',
      'Stroud, Gloucestershire',
      'Bath, Somerset',
    ],
    correctIndex: 0,
    tip: 'DEYA is one of the UK’s most respected independent craft breweries—mentioning they brew in Cheltenham is a great talking point for guests who enjoy modern British craft beer.',
  },
  {
    id: 'beer-medium-08b',
    category: 'beers',
    level: 'medium',
    prompt: 'What style of beer is DEYA’s flagship brew, Steady Rolling Man?',
    options: [
      'West Coast IPA',
      'Traditional English bitter',
      'Hazy pale ale',
      'Crisp German pilsner',
    ],
    correctIndex: 2,
    tip: 'Pitch Steady Rolling Man (5.2% ABV) to guests who want big, juicy tropical hop flavours without harsh bitterness—its soft, hazy body makes it smooth and easy-drinking.',
  },
  {
    id: 'beer-medium-09',
    category: 'beers',
    level: 'medium',
    prompt:
      'Where is Verdant Brewing Co based, and which beer serves as its flagship 4.5% extra pale ale?',
    options: [
      'St Austell, Cornwall — Tribute',
      'Falmouth, Cornwall — Headband',
      'Penryn, Cornwall — Lightbulb',
      'Newquay, Cornwall — Atlantic',
    ],
    correctIndex: 2,
    tip: 'Verdant is based in Penryn near Falmouth, Cornwall; Lightbulb is its approachable 4.5% extra pale ale alongside bigger hazy IPAs.',
  },
  {
    id: 'beer-medium-10',
    category: 'beers',
    level: 'medium',
    prompt:
      'What style of beer is Broken Dream, the award-winning flagship from Berkshire’s Siren Craft Brew?',
    options: [
      'Barrel-aged imperial porter',
      'Coffee breakfast milk stout',
      'Traditional ruby best bitter',
      'West Coast double IPA',
    ],
    correctIndex: 1,
    tip: 'Siren Craft Brew (Finchampstead, Berkshire) won CAMRA Supreme Champion Beer of Britain with Broken Dream, a 6.5% breakfast stout with lactose and coffee.',
  },
  {
    id: 'beer-medium-11',
    category: 'beers',
    level: 'medium',
    prompt:
      'Arbor Ales (maker of Yakima Valley IPA) is a staple of which UK city’s independent craft and cask brewing scene?',
    options: [
      'Cardiff',
      'Exeter',
      'Bath',
      'Bristol',
    ],
    correctIndex: 3,
    tip: 'Both Arbor Ales and Bristol Beer Factory are staples of Bristol’s independent craft and cask brewing scene.',
  },
  {
    id: 'beer-medium-12',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which citrus pale ale is the modern flagship of Southwold’s Adnams Brewery—also stocked at The Mute Swan in a 0.5% bottle?',
    options: [
      'Ghost Ship',
      'Broadside',
      'Southwold Bitter',
      'Mosaic Pale Ale',
    ],
    correctIndex: 0,
    tip: 'Adnams brews in coastal Southwold, Suffolk; Ghost Ship is its citrusy pale ale, and the 0.5% bottle is an always-on low-alcohol favourite.',
  },
  {
    id: 'beer-medium-13',
    category: 'beers',
    level: 'medium',
    prompt:
      'Both Timothy Taylor’s (Keighley, maker of Landlord) and Ilkley Brewery (Ilkley, maker of Mary Jane) are based in which Yorkshire county?',
    options: [
      'North Yorkshire',
      'South Yorkshire',
      'West Yorkshire',
      'East Riding of Yorkshire',
    ],
    correctIndex: 2,
    tip: 'Keighley and Ilkley sit close together in West Yorkshire, giving us both classic Landlord pale ale and Ilkley’s citrusy Mary Jane session pale.',
  },
  {
    id: 'beer-medium-14',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which Welsh city is Tiny Rebel based in, famed for its colourful tropical IPA Clwb Tropica?',
    options: [
      'Cardiff',
      'Newport',
      'Swansea',
      'Wrexham',
    ],
    correctIndex: 1,
    tip: 'Tiny Rebel hails from Newport, South Wales, and is best known for bold, approachable beers like Clwb Tropica and Cwtch.',
  },
  {
    id: 'beer-medium-15',
    category: 'beers',
    level: 'medium',
    prompt:
      'Thornbridge (Jaipur IPA) is based in Bakewell, Derbyshire; where is Oakham Ales (famous for Citra) based?',
    options: [
      'Oakham, Rutland',
      'Nottingham, Nottinghamshire',
      'Norwich, Norfolk',
      'Peterborough, Cambridgeshire',
    ],
    correctIndex: 3,
    tip: 'Thornbridge calls Bakewell (Derbyshire) home, while Oakham Ales brews in Peterborough, Cambridgeshire, and pioneered single-hop Citra in the UK.',
  },
  {
    id: 'beer-medium-16',
    category: 'beers',
    level: 'medium',
    prompt:
      'Both Burning Sky (Firle, famed for saisons) and Gun Brewery (Chiddingly, maker of Scaramanga) are based in which county?',
    options: [
      'East Sussex',
      'West Sussex',
      'Hampshire',
      'Kent',
    ],
    correctIndex: 0,
    tip: 'Both Burning Sky (Firle) and Gun Brewery (Chiddingly) brew in rural East Sussex.',
  },

  // ===================== 2. STYLE COMPARISONS & TASTING PROFILES (14) =====================
  {
    id: 'beer-medium-17',
    category: 'beers',
    level: 'medium',
    prompt:
      'In modern brewing, what is the classic grain distinction between a stout and a porter?',
    options: [
      'Porters use roasted unmalted barley; stouts use pale crystal malts',
      'Stouts use high wheat ratios; porters rely on oat husks',
      'Stouts use roasted unmalted barley; porters use dark malted barley',
      'Porters are bottom-fermented lagers; stouts are top-fermented ales',
    ],
    correctIndex: 2,
    tip: 'While both are dark ales, roasted unmalted barley gives stouts their signature espresso-like dryness, whereas chocolate/brown malts give porters softer toffee and cocoa.',
  },
  {
    id: 'beer-medium-18',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest asks how German Weissbier (like Erdinger) differs in flavour from Belgian Witbier. What is the key difference?',
    options: [
      'Weissbier gives banana and clove; Witbier adds orange peel and coriander',
      'Weissbier adds orange peel and coriander; Witbier gives banana and clove',
      'Weissbier relies on crisp noble hops; Witbier uses sour wild fermentation',
      'Weissbier is crystal clear and filtered; Witbier is dark and roasted',
    ],
    correctIndex: 0,
    tip: 'Bavarian Weissbier showcases yeast-driven banana and clove flavours; Belgian Witbier uses spiced orange peel and coriander for a zesty citrus profile.',
  },
  {
    id: 'beer-medium-19',
    category: 'beers',
    level: 'medium',
    prompt:
      'How does a Czech Pilsner (such as Budvar) compare to a Munich Helles lager (such as Löwenbräu)?',
    options: [
      'Helles is noticeably more hop-bitter, while Pilsner is malt-led',
      'Pilsner has firmer noble-hop bite; Helles is softer and malt-led',
      'Pilsner is brewed with wheat malt; Helles uses rice for dryness',
      'Pilsner is amber and caramel-sweet; Helles is dark and roasted',
    ],
    correctIndex: 1,
    tip: 'Both are pale lagers, but Pilsners dial up crisp noble-hop bitterness and aroma, whereas Munich Helles showcases smooth, lightly sweet pale malt.',
  },
  {
    id: 'beer-medium-20',
    category: 'beers',
    level: 'medium',
    prompt:
      'How does a Milk Stout (like Siren’s Broken Dream) taste compared to an Irish Dry Stout (like Guinness)?',
    options: [
      'Milk Stout is drier and more roasted with a bitter finish',
      'Milk Stout uses nitrogen gas for smoothness without sweetness',
      'Milk Stout is brewed with wheat for a lighter, tart finish',
      'Milk Stout contains lactose, making it sweeter and fuller-bodied',
    ],
    correctIndex: 3,
    tip: 'Brewer’s yeast cannot ferment lactose (milk sugar), so Milk Stouts retain residual sweetness and creamy body compared to dry, roasty Guinness.',
  },
  {
    id: 'beer-medium-21',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest wants a juicy, low-bitterness IPA like Camden Eazy rather than a West Coast IPA. How do the two styles contrast?',
    options: [
      'Hazy IPAs are soft and fruity; West Coast IPAs are clear, dry, and bitter',
      'Hazy IPAs are clear, dry, and piney; West Coast IPAs are soft and cloudy',
      'Hazy IPAs are always darker and maltier; West Coast IPAs are wheat beers',
      'Hazy IPAs are higher in ABV; West Coast IPAs are always session-strength',
    ],
    correctIndex: 0,
    tip: 'Hazy/New England IPAs like Camden Eazy keep bitterness gentle and spotlight juicy fruit aromas, whereas West Coast IPAs finish crisp, resinous, and bitter.',
  },
  {
    id: 'beer-medium-22',
    category: 'beers',
    level: 'medium',
    prompt:
      'What gives sour beers (such as Berliner Weisse, Gose, or modern fruited sours) their signature refreshing tartness?',
    options: [
      'Late dry-hopping with acidic citrus-forward hop oils',
      'High-temperature ale yeast stressed during fermentation',
      'Lactic acid produced by bacteria or wild yeast cultures',
      'Citric acid powder stirred in right before kegging',
    ],
    correctIndex: 2,
    tip: 'Friendly brewing bacteria or wild cultures convert sugars into lactic acid, creating clean, mouth-watering tartness akin to citrus or yoghurt.',
  },
  {
    id: 'beer-medium-23',
    category: 'beers',
    level: 'medium',
    prompt:
      'How does a traditional British Bitter (like our St Austell House Bitter) differ from a Golden Ale (like Twickenham’s Naked Ladies)?',
    options: [
      'Bitter is paler and more citrus-led; Golden Ale is darker amber',
      'Bitter is amber with toasted malt; Golden Ale is paler and brisker',
      'Bitter is always kegged cold; Golden Ale is only served on cask',
      'Bitter is fermented cold like lager; Golden Ale is fermented warm',
    ],
    correctIndex: 1,
    tip: 'British Bitters highlight amber malts (biscuit, light caramel) balanced by traditional hops, while Golden Ales use pale malt for a lighter, brisker hop character.',
  },
  {
    id: 'beer-medium-24',
    category: 'beers',
    level: 'medium',
    prompt:
      'Why does Japanese rice lager Asahi Super Dry taste noticeably crisper and drier than maltier European lagers like Mahou or Löwenbräu?',
    options: [
      'It is brewed with extra bittering hops and dark Munich malt',
      'It is fermented with wild champagne yeast for zero malt body',
      'It is aged in oak barrels to strip out residual sweetness',
      'Rice and maize adjuncts ferment cleanly with minimal sweetness',
    ],
    correctIndex: 3,
    tip: 'Adjuncts like rice and maize lighten the body and ferment very cleanly, giving Asahi its hallmark sharp, dry "karakuchi" finish.',
  },
  {
    id: 'beer-medium-25',
    category: 'beers',
    level: 'medium',
    prompt:
      'What gives Czech lager Budvar (Budějovický Budvar) its richer malt depth and herbal hop character compared to lighter Mediterranean lagers like Peroni?',
    options: [
      'All-barley Moravian malt and Czech Saaz noble hops',
      'Maize and rice adjuncts with American Cascade hops',
      'Dark roasted chocolate malt and English Fuggle hops',
      'Malted wheat and Belgian coriander spice',
    ],
    correctIndex: 0,
    tip: 'Budvar relies on Moravian malt and aromatic Saaz hops rather than maize/rice adjuncts, giving a rounder golden malt palate and delicate herbal spice.',
  },
  {
    id: 'beer-medium-26',
    category: 'beers',
    level: 'medium',
    prompt:
      'When describing draught Erdinger Weissbier to a guest, which two classic flavour notes come naturally from its yeast rather than added fruit or spice?',
    options: [
      'Orange peel and coriander',
      'Banana and clove',
      'Grapefruit and pine',
      'Espresso and dark chocolate',
    ],
    correctIndex: 1,
    tip: 'Traditional Bavarian wheat beer yeast produces esters (banana) and phenols (clove) without any actual fruit or spices in the recipe.',
  },
  {
    id: 'beer-medium-27',
    category: 'beers',
    level: 'medium',
    prompt:
      'When a guest brewery like Burning Sky pours a farmhouse Saison, what tasting profile should you describe?',
    options: [
      'Cloudy, sweet, and creamy with banana and clove notes',
      'Rich, malty, and amber with caramel and toffee notes',
      'Jet-black, syrupy, and thick with dark coffee notes',
      'Dry, briskly carbonated, and peppery with fruity yeast esters',
    ],
    correctIndex: 3,
    tip: 'Saisons are Belgian-rooted farmhouse ales famed for high attenuation (very dry finish), lively carbonation, and peppery, citrusy yeast complexity.',
  },
  {
    id: 'beer-medium-28',
    category: 'beers',
    level: 'medium',
    prompt:
      'How does a "session" pale ale (typically 3.5%–4.2% ABV) compare to a standard IPA (around 5.5%–7.0% ABV)?',
    options: [
      'Session pales use dark roasted malts, while IPAs use only pale malt',
      'Session pales are always cask ales, while IPAs are only kegged',
      'Session pales keep ABV lower while preserving bright hop aroma',
      'Session pales are unfiltered and hazy, while IPAs are always clear',
    ],
    correctIndex: 2,
    tip: 'A session beer keeps ABV modest so guests can enjoy more than one comfortably without sacrificing hop character.',
  },
  {
    id: 'beer-medium-29',
    category: 'beers',
    level: 'medium',
    prompt:
      'Both Guinness Draught and a dark lager look nearly black in the glass. How does Guinness feel different on the palate?',
    options: [
      'Mixed nitrogen gas makes it creamy; dark lagers are briskly fizzy',
      'Higher carbonation gives extra bite; dark lagers feel smooth and flat',
      'Added lactose softens the body; dark lagers rely on tart wheat malt',
      'Guinness is served warm on handpump; dark lagers are served ice-cold',
    ],
    correctIndex: 0,
    tip: 'Mixed-gas (nitrogen + CO2) dispense creates tiny, stable bubbles for Guinness’s signature creamy foam and smooth, gentle mouthfeel.',
  },
  {
    id: 'beer-medium-30',
    category: 'beers',
    level: 'medium',
    prompt:
      'A cider drinker is choosing between draught Aspall and bottled Rekorderlig. How do their flavour profiles compare?',
    options: [
      'Aspall is sweet fruit cider; Rekorderlig is dry Suffolk apple cider',
      'Both are dry, cloudy farmhouse ciders pressed from bitter apples',
      'Aspall is sparkling pear perry; Rekorderlig is dry vintage apple cider',
      'Aspall is crisp Suffolk apple cider; Rekorderlig is sweet fruit cider',
    ],
    correctIndex: 3,
    tip: 'Match the guest’s sweet tooth: Aspall delivers crisp, classic apple refreshment; Rekorderlig offers sweet fruit profiles (Strawberry-Lime, Mango-Raspberry, Passionfruit).',
  },

  // ===================== 3. FILTERING, UNFILTERED & VEGAN ESSENTIALS (10) =====================
  {
    id: 'beer-medium-31',
    category: 'beers',
    level: 'medium',
    prompt:
      'When a beer such as Camden Eazy or Erdinger is described as "unfiltered", what remains suspended in the glass?',
    options: [
      'Unfermented maltose sugars and caramel colouring',
      'Microscopic yeast, proteins, and hop polyphenols',
      'Fine isinglass finings that keep the beer hazy',
      'Tiny shavings of toasted oak cask wood',
    ],
    correctIndex: 1,
    tip: 'Skipping fine filtration leaves natural yeast, proteins, and hop compounds in suspension, preserving soft mouthfeel and fresh aroma.',
  },
  {
    id: 'beer-medium-32',
    category: 'beers',
    level: 'medium',
    prompt:
      'Why do hazy beers like Erdinger Weissbier and New England IPAs stay cloudy instead of clearing quickly in the glass?',
    options: [
      'Low cellar temperatures freeze the hops into fine cloudy crystals',
      'High nitrogen gas pressure holds large yeast clumps at the top',
      'Extra lactose milk sugar creates a permanent white cloud',
      'Wheat or oat proteins bind with hop polyphenols and yeast',
    ],
    correctIndex: 3,
    tip: 'Wheat and oat proteins stay suspended alongside yeast and dry-hop polyphenols, creating a permanent, silky haze.',
  },
  {
    id: 'beer-medium-33',
    category: 'beers',
    level: 'medium',
    prompt:
      'Why are mainstream draught lagers like Peroni, Mahou, and Asahi consistently bright and crystal clear?',
    options: [
      'Cold lagering settles solids, then fine filtration clears haze',
      'Isinglass fish finings are added to every keg right at the bar',
      'Warm ale fermentation dissolves proteins before cold packaging',
      'High carbonation breaks down all yeast particles in the line',
    ],
    correctIndex: 0,
    tip: 'Extended cold lagering followed by sheet, centrifuge, or sterile filtration strips out yeast and proteins for brilliant clarity and shelf stability.',
  },
  {
    id: 'beer-medium-34',
    category: 'beers',
    level: 'medium',
    prompt:
      'What is isinglass, and why does it prevent many traditional cask ales from being vegan?',
    options: [
      'A dairy casein powder used to build a thick creamy head',
      'A bone-char filter used to strip dark colour from pales',
      'A fish swim-bladder fining used to settle suspended yeast',
      'A gelatine glaze applied to the inside of wooden casks',
    ],
    correctIndex: 2,
    tip: 'Isinglass collagen comes from fish swim bladders; it clumps positively and negatively charged yeast together so cask beer drops bright, making it non-vegan.',
  },
  {
    id: 'beer-medium-35',
    category: 'beers',
    level: 'medium',
    prompt:
      'Even when a beer uses zero fish finings, which set of ingredients can still make it non-vegan?',
    options: [
      'Brewing yeast, wheat, and oats',
      'Lactose, honey, or gelatine',
      'Irish moss, barley, and gypsum',
      'Water, Saaz hops, and CO2 gas',
    ],
    correctIndex: 1,
    tip: 'Always check beyond isinglass: milk stouts often contain lactose, honey beers contain honey, and some ciders/beers historically used gelatine.',
  },
  {
    id: 'beer-medium-36',
    category: 'beers',
    level: 'medium',
    prompt:
      'A vegan guest spots a guest milk stout brewed with lactose. Why must you advise them against ordering it?',
    options: [
      'Lactose is milk sugar, so it is neither vegan nor dairy-free',
      'Lactose is a fish-derived fining added to sweeten cask stout',
      'Lactose contains barley gluten, making all milk stouts unsafe',
      'Lactose is derived from beeswax and honey',
    ],
    correctIndex: 0,
    tip: 'Lactose is an allergen (milk) as well as a non-vegan animal product — always flag it clearly to both vegan and dairy-intolerant guests.',
  },
  {
    id: 'beer-medium-37',
    category: 'beers',
    level: 'medium',
    prompt:
      'A vegan guest asks if Guinness Draught or Guinness 0.0% is suitable to order. What is the accurate answer?',
    options: [
      'No — Guinness still fines its draught stout with isinglass',
      'Only Guinness 0.0% is vegan; draught Guinness is still fined',
      'Yes — Guinness removed isinglass in 2017–18, so both are vegan',
      'Only draught Guinness is vegan; Guinness 0.0% uses gelatine',
    ],
    correctIndex: 2,
    tip: 'Guinness invested in modern filtration and eliminated isinglass finings in 2017–2018, making both draught Guinness and Guinness 0.0% vegan-friendly.',
  },
  {
    id: 'beer-medium-38',
    category: 'beers',
    level: 'medium',
    prompt:
      'Why are all three Rekorderlig flavours stocked at The Mute Swan (Strawberry-Lime, Mango-Raspberry, Passionfruit) suitable for vegan guests?',
    options: [
      'They switched from isinglass to honey finings in recent years',
      'Swedish fruit ciders have never used any animal-based finings',
      'They are unfiltered ciders that skip clarification completely',
      'Rekorderlig removed gelatine in 2019, so all three are vegan',
    ],
    correctIndex: 3,
    tip: 'Rekorderlig reformulated its clarification process in 2019 to eliminate gelatine, so all stocked fruit flavours are both vegan and naturally gluten-free.',
  },
  {
    id: 'beer-medium-39',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest assumes "unfiltered" automatically guarantees a beer is vegan. Why should a confident server still check?',
    options: [
      'Unfiltered beers still use double isinglass in the cellar keg',
      'Unfiltered beers can still contain lactose, honey, or gelatine',
      'Unfiltered beers contain live yeast, which is an animal product',
      'Unfiltered beers are always aged in beeswax-lined casks',
    ],
    correctIndex: 1,
    tip: '"Unfiltered" or "unfined" tells you how the beer was clarified, not what went into the kettle — hazy milk IPAs and honey ales are often unfiltered yet non-vegan.',
  },
  {
    id: 'beer-medium-40',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest needs an always-on drink at The Mute Swan that is BOTH vegan and gluten-free. Which combination of menu items meets both needs?',
    options: [
      'Adnams Ghost Ship 0.5%, Aspall cider, and Peroni Gluten Free',
      'Estrella 0%, Rekorderlig bottles, and Peroni Gluten Free',
      'Aspall cider, Rekorderlig bottles, and Peroni Gluten Free',
      'House Bitter, Erdinger Weissbier, and Guinness Draught',
    ],
    correctIndex: 2,
    tip: 'Aspall and Rekorderlig are naturally gluten-free and vegan ciders, while Peroni Gluten Free is brewed to remove gluten and is also vegan-friendly (unlike Ghost Ship 0.5%, which contains barley and rye).',
  },

  // ===================== 4. BREWING BASICS & SERVER RECOMMENDATIONS (10) =====================
  {
    id: 'beer-medium-41',
    category: 'beers',
    level: 'medium',
    prompt:
      'What are the four foundational ingredients used to brew traditional beer?',
    options: [
      'Water, malted grain, hops, and yeast',
      'Water, malted barley, hops, and cane sugar',
      'Water, raw barley, wheat, and ethanol',
      'Water, malted grain, coriander, and yeast',
    ],
    correctIndex: 0,
    tip: 'Every classic beer starts with water, malted grain (for sugars and colour), hops (for bitterness and aroma), and yeast (for fermentation).',
  },
  {
    id: 'beer-medium-42',
    category: 'beers',
    level: 'medium',
    prompt: 'How does yeast fermentation differ between ales and lagers?',
    options: [
      'Ale yeast ferments cold at the bottom; lager yeast ferments warm',
      'Both use the same yeast, but lagers add carbonation during mashing',
      'Ale yeast ferments under pressure; lager yeast ferments in open vats',
      'Ale yeast ferments warm on top; lager yeast works cooler below',
    ],
    correctIndex: 3,
    tip: 'Top-fermenting ale yeast (Saccharomyces cerevisiae) thrives warmer (~15–22°C) creating fruity complexity; bottom-fermenting lager yeast (S. pastorianus) works cooler for clean crispness.',
  },
  {
    id: 'beer-medium-43',
    category: 'beers',
    level: 'medium',
    prompt: 'Why is barley "malted" before it reaches the mash tun?',
    options: [
      'To sterilise raw grain and remove all bitter hop tannins',
      'To unlock enzymes that convert grain starch into fermentable sugar',
      'To break down barley gluten so the finished beer is gluten-free',
      'To naturally carbonate dry grain before it reaches the boil',
    ],
    correctIndex: 1,
    tip: 'Steeping, sprouting, and kilning barley unlocks enzymes needed to turn starch into sugar — and the kilning temperature shapes flavours from pale biscuit to dark roast.',
  },
  {
    id: 'beer-medium-44',
    category: 'beers',
    level: 'medium',
    prompt:
      'During primary fermentation, what does brewing yeast convert fermentable sugars into?',
    options: [
      'Ethanol, dissolved nitrogen, and hop bitterness',
      'Lactic acid, malt proteins, and natural starches',
      'Alcohol, carbon dioxide, and flavour compounds',
      'Unfermentable lactose, tannins, and malt colour',
    ],
    correctIndex: 2,
    tip: 'Yeast consumes wort sugars and outputs roughly equal parts ethanol and CO2 alongside aromatic esters and other flavour compounds.',
  },
  {
    id: 'beer-medium-45',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest who usually drinks craft IPAs wants an always-on draught beer with juicy stone-fruit character and gentle bitterness. Which should you recommend?',
    options: [
      'Camden Eazy',
      'Erdinger Weissbier',
      'House Bitter',
      'Guinness Draught',
    ],
    correctIndex: 0,
    tip: 'Camden Eazy is The Mute Swan’s always-on 5.0% unfiltered hazy IPA, ideal for craft fans seeking approachable citrus and stone-fruit aroma.',
  },
  {
    id: 'beer-medium-46',
    category: 'beers',
    level: 'medium',
    prompt:
      'A designated driver loves hoppy pale ales and wants citrus hop aroma rather than a standard 0.0% lager. Which always-on bottle is the best match?',
    options: [
      'Guinness 0.0% Stout',
      'Peroni Gluten Free',
      'Estrella 0%',
      'Adnams Ghost Ship 0.5%',
    ],
    correctIndex: 3,
    tip: 'Adnams Ghost Ship 0.5% keeps full citrusy pale-ale hop aroma at low alcohol (note: remind guests avoiding 100% alcohol-free or gluten that it is 0.5% ABV and contains barley/rye).',
  },
  {
    id: 'beer-medium-47',
    category: 'beers',
    level: 'medium',
    prompt:
      'If a guest insists on strictly 0.0% ABV (rather than 0.5%), which two always-on Mute Swan options cover lager and stout drinkers respectively?',
    options: [
      'Adnams Ghost Ship 0.5% and Guinness 0.0%',
      'Estrella 0% (draught) and Guinness 0.0%',
      'Peroni Gluten Free and Guinness 0.0%',
      'Estrella 0% (draught) and Adnams Ghost Ship 0.5%',
    ],
    correctIndex: 1,
    tip: 'For strict 0.0% seekers, offer Estrella 0% on draught (Spanish 0.0% alcohol-free lager) or Guinness 0.0% in bottle for dark stout lovers.',
  },
  {
    id: 'beer-medium-48',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest orders a rich steak and ale pie and asks for an always-on traditional British draught ale to match its gravy and pastry. Which is the strongest pairing?',
    options: [
      'Camden Eazy Hazy IPA',
      'Guinness Draught Stout',
      'St Austell House Bitter',
      'Erdinger Weissbier',
    ],
    correctIndex: 2,
    tip: 'House Bitter from St Austell brings toasted caramel malt that echoes browned beef pastry while gentle bitterness cleanses the palate.',
  },
  {
    id: 'beer-medium-49',
    category: 'beers',
    level: 'medium',
    prompt:
      'Which always-on Mute Swan draught beer pairs effortlessly with crispy katsu, sushi, or spicy starters thanks to its ultra-clean, dry finish?',
    options: [
      'Asahi Super Dry',
      'Löwenbräu Helles',
      'Budvar Czech Lager',
      'Guinness Draught',
    ],
    correctIndex: 0,
    tip: 'Asahi Super Dry’s brisk carbonation and dry rice-lager finish cut cleanly through crispy fried batters and refresh the palate between spicy bites.',
  },
  {
    id: 'beer-medium-50',
    category: 'beers',
    level: 'medium',
    prompt:
      'A guest having beer-battered fish and chips asks for a crisp, bright draught lager to cut through the rich batter without overpowering delicate white fish. Which is the best always-on match?',
    options: [
      'Aspall Draught Cyder',
      'Peroni Nastro Azzurro',
      'Erdinger Weissbier',
      'Camden Eazy',
    ],
    correctIndex: 1,
    tip: 'Crisp carbonation and light bitterness in Peroni (or Budvar / dry-to-medium Aspall cider) slice cleanly through rich batter and tartare sauce.',
  },
];
