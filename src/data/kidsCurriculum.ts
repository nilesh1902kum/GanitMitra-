import {KidsClassLevel, KidsCostumeId, KidsMiniGameId, LocalizedText} from '../types';

export type IslandTheme =
  | 'number_island'
  | 'addition_jungle'
  | 'shapes_park'
  | 'pattern_castle'
  | 'time_town'
  | 'coin_bazaar'
  | 'frog_river'
  | 'sweets_villa'
  | 'blocks_tower'
  | 'rocket_hill';

export interface KidsStation {
  id: string;
  classLevel: KidsClassLevel;
  order: number;
  placeName: LocalizedText;
  topicTitle: LocalizedText;
  storyBlurb: LocalizedText;
  topicTag: string;
  theme: IslandTheme;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  gameId: KidsMiniGameId;
  secondaryGameId?: KidsMiniGameId;
  rewardStickerId: string;
  hasFullLesson?: boolean;
}

export interface KidsGameMeta {
  id: KidsMiniGameId;
  title: LocalizedText;
  shortDesc: LocalizedText;
  topicTag: string;
  colorBg: string;
  colorBorder: string;
  iconKey:
    | 'apple'
    | 'balloon'
    | 'mango'
    | 'frog'
    | 'laddoo'
    | 'plate'
    | 'shape'
    | 'clock'
    | 'coin'
    | 'pattern'
    | 'rocket'
    | 'blocks';
}

export interface KidsSticker {
  id: string;
  title: LocalizedText;
  color: string;
  kind:
    | 'owl'
    | 'mango'
    | 'banana'
    | 'frog'
    | 'balloon'
    | 'laddoo'
    | 'clock'
    | 'coin'
    | 'star'
    | 'rocket'
    | 'shape'
    | 'crown';
}

export interface KidsCostumeMeta {
  id: KidsCostumeId;
  title: LocalizedText;
  starsNeeded: number;
  desc: LocalizedText;
}

export const KIDS_COSTUMES: KidsCostumeMeta[] = [
  {
    id: 'starter',
    title: {en: 'Cozy Ganu', hi: 'प्यारा गणु', hinglish: 'Cozy Ganu'},
    starsNeeded: 0,
    desc: {en: 'Ready to learn with you!', hi: 'तुम्हारे साथ सीखने को तैयार!', hinglish: 'Tumhare saath seekhne ko ready!'},
  },
  {
    id: 'explorer_hat',
    title: {en: 'Jungle Explorer', hi: 'जंगल खोजी टोपी', hinglish: 'Jungle Explorer'},
    starsNeeded: 40,
    desc: {en: 'Unlocked at 40 stars', hi: '40 सितारों पर खुलेगा', hinglish: '40 stars par khulega'},
  },
  {
    id: 'super_cape',
    title: {en: 'Super Maths Cape', hi: 'सुपर गणित केप', hinglish: 'Super Maths Cape'},
    starsNeeded: 80,
    desc: {en: 'Unlocked at 80 stars', hi: '80 सितारों पर खुलेगा', hinglish: '80 stars par khulega'},
  },
  {
    id: 'wizard_hat',
    title: {en: 'Number Wizard', hi: 'संख्या जादूगर', hinglish: 'Number Wizard'},
    starsNeeded: 130,
    desc: {en: 'Unlocked at 130 stars', hi: '130 सितारों पर खुलेगा', hinglish: '130 stars par khulega'},
  },
  {
    id: 'astronaut',
    title: {en: 'Space Owl', hi: 'अंतरिक्ष उल्लू', hinglish: 'Space Owl'},
    starsNeeded: 190,
    desc: {en: 'Unlocked at 190 stars', hi: '190 सितारों पर खुलेगा', hinglish: '190 stars par khulega'},
  },
  {
    id: 'crown',
    title: {en: 'Golden Crown', hi: 'सुनहरा मुकुट', hinglish: 'Golden Crown'},
    starsNeeded: 260,
    desc: {en: 'Unlocked at 260 stars', hi: '260 सितारों पर खुलेगा', hinglish: '260 stars par khulega'},
  },
];

export const KIDS_STICKERS: KidsSticker[] = [
  {id: 'welcome_owl', title: {en: 'Friendly Ganu', hi: 'प्यारा गणु', hinglish: 'Friendly Ganu'}, color: '#F59E0B', kind: 'owl'},
  {id: 'chintu_banana', title: {en: 'Chintu’s Bananas', hi: 'चिंटू के केले', hinglish: 'Chintu ke Bananas'}, color: '#EAB308', kind: 'banana'},
  {id: 'golden_mango', title: {en: 'Juicy Mango', hi: 'रसीला आम', hinglish: 'Juicy Mango'}, color: '#F97316', kind: 'mango'},
  {id: 'happy_balloon', title: {en: 'Sky Balloon', hi: 'रंगीन गुब्बारा', hinglish: 'Sky Balloon'}, color: '#EC4899', kind: 'balloon'},
  {id: 'jumpy_frog', title: {en: 'Jumpy Frog', hi: 'उछलता मेंढक', hinglish: 'Jumpy Frog'}, color: '#10B981', kind: 'frog'},
  {id: 'sweet_laddoo', title: {en: 'Meena’s Laddoo', hi: 'मीना का लड्डू', hinglish: 'Meena ka Laddoo'}, color: '#F59E0B', kind: 'laddoo'},
  {id: 'shape_spark', title: {en: 'Shape Champ', hi: 'आकार चैंपियन', hinglish: 'Shape Champ'}, color: '#6366F1', kind: 'shape'},
  {id: 'tick_tock', title: {en: 'Clock Master', hi: 'घड़ी दोस्त', hinglish: 'Clock Master'}, color: '#0EA5E9', kind: 'clock'},
  {id: 'bazaar_coin', title: {en: 'Smart Shopper', hi: 'समझदार दुकानदार', hinglish: 'Smart Shopper'}, color: '#D97706', kind: 'coin'},
  {id: 'space_rocket', title: {en: 'Maths Rocket', hi: 'गणित रॉकेट', hinglish: 'Maths Rocket'}, color: '#EF4444', kind: 'rocket'},
  {id: 'bright_star', title: {en: 'Super Star', hi: 'सुपर स्टार', hinglish: 'Super Star'}, color: '#14B8A6', kind: 'star'},
  {id: 'royal_crown', title: {en: 'Number Hero', hi: 'संख्या हीरो', hinglish: 'Number Hero'}, color: '#8B5CF6', kind: 'crown'},
];

export const KIDS_MINI_GAMES: KidsGameMeta[] = [
  {
    id: 'count_tap',
    title: {en: 'Count & Tap', hi: 'गिनो और छुओ', hinglish: 'Count & Tap'},
    shortDesc: {en: 'Tap each fruit to count!', hi: 'हर फल को छूकर गिनो!', hinglish: 'Har fruit ko tap karke gino!'},
    topicTag: 'Counting 1-20',
    colorBg: 'bg-amber-50',
    colorBorder: 'border-amber-300',
    iconKey: 'apple',
  },
  {
    id: 'balloon_pop',
    title: {en: 'Balloon Pop', hi: 'गुब्बारा फोड़ो', hinglish: 'Balloon Pop'},
    shortDesc: {en: 'Pop the matching number!', hi: 'सही नंबर का गुब्बारा फोड़ो!', hinglish: 'Sahi number ka balloon pop karo!'},
    topicTag: 'Number Recognition',
    colorBg: 'bg-pink-50',
    colorBorder: 'border-pink-300',
    iconKey: 'balloon',
  },
  {
    id: 'catch_fruits',
    title: {en: 'Catch Fruits (+)', hi: 'फल पकड़ो (+)', hinglish: 'Catch Fruits (+)'},
    shortDesc: {en: 'Put fruits together to add!', hi: 'फल मिलाकर जोड़ सीखो!', hinglish: 'Fruits mila kar add karo!'},
    topicTag: 'Addition',
    colorBg: 'bg-orange-50',
    colorBorder: 'border-orange-300',
    iconKey: 'mango',
  },
  {
    id: 'frog_jump',
    title: {en: 'Frog Jump (+ / -)', hi: 'मेंढक कूद (+ / -)', hinglish: 'Frog Jump (+ / -)'},
    shortDesc: {en: 'Hop forward or back!', hi: 'आगे या पीछे कूदो!', hinglish: 'Aage ya peeche hop karo!'},
    topicTag: 'Number Line',
    colorBg: 'bg-emerald-50',
    colorBorder: 'border-emerald-300',
    iconKey: 'frog',
  },
  {
    id: 'object_tables',
    title: {en: 'Fruit Rows (Tables)', hi: 'पहाड़े की कतार', hinglish: 'Fruit Rows (Tables)'},
    shortDesc: {en: 'Count neat groups of sweets!', hi: 'लड्डुओं के समूह गिनो!', hinglish: 'Laddoos ke groups gino!'},
    topicTag: 'Multiplication Tables',
    colorBg: 'bg-yellow-50',
    colorBorder: 'border-yellow-300',
    iconKey: 'laddoo',
  },
  {
    id: 'share_sweets',
    title: {en: 'Share Laddoos (÷)', hi: 'लड्डू बाँटो (÷)', hinglish: 'Share Laddoos (÷)'},
    shortDesc: {en: 'Share equally on plates!', hi: 'सब प्लेट में बराबर बाँटो!', hinglish: 'Sab plates mein equal baanto!'},
    topicTag: 'Division & Sharing',
    colorBg: 'bg-rose-50',
    colorBorder: 'border-rose-300',
    iconKey: 'plate',
  },
  {
    id: 'match_shape',
    title: {en: 'Match the Shape', hi: 'आकार मिलाओ', hinglish: 'Match the Shape'},
    shortDesc: {en: 'Find circles, stars & more!', hi: 'गोला, त्रिकोण पहचानो!', hinglish: 'Circle, triangle pehchano!'},
    topicTag: 'Shapes',
    colorBg: 'bg-indigo-50',
    colorBorder: 'border-indigo-300',
    iconKey: 'shape',
  },
  {
    id: 'build_clock',
    title: {en: 'Build the Clock', hi: 'घड़ी बनाओ', hinglish: 'Build the Clock'},
    shortDesc: {en: 'Set the clock hands right!', hi: 'घड़ी की सुइयाँ सही लगाओ!', hinglish: 'Clock ke hands set karo!'},
    topicTag: 'Time & Clocks',
    colorBg: 'bg-sky-50',
    colorBorder: 'border-sky-300',
    iconKey: 'clock',
  },
  {
    id: 'coin_shop',
    title: {en: 'Coin Bazaar', hi: 'सिक्कों की दुकान', hinglish: 'Coin Bazaar'},
    shortDesc: {en: 'Pay with ₹ coins & change!', hi: 'सिक्कों से खिलौना खरीदो!', hinglish: '₹ coins se toy kharido!'},
    topicTag: 'Money & Coins',
    colorBg: 'bg-amber-50',
    colorBorder: 'border-amber-300',
    iconKey: 'coin',
  },
  {
    id: 'fix_pattern',
    title: {en: 'Fix the Pattern', hi: 'पैटर्न पूरा करो', hinglish: 'Fix the Pattern'},
    shortDesc: {en: 'What comes next in line?', hi: 'कतार में आगे क्या आएगा?', hinglish: 'Train mein aage kya aayega?'},
    topicTag: 'Patterns',
    colorBg: 'bg-violet-50',
    colorBorder: 'border-violet-300',
    iconKey: 'pattern',
  },
  {
    id: 'true_false_rocket',
    title: {en: 'True / False Rocket', hi: 'सच या झूठ रॉकेट', hinglish: 'True / False Rocket'},
    shortDesc: {en: 'Fuel Ganu’s space rocket!', hi: 'सही चुनकर रॉकेट उड़ाओ!', hinglish: 'Sahi chuno aur rocket udao!'},
    topicTag: 'Quick Maths Facts',
    colorBg: 'bg-cyan-50',
    colorBorder: 'border-cyan-300',
    iconKey: 'rocket',
  },
  {
    id: 'place_value_drag',
    title: {en: 'H - T - O House', hi: 'सैकड़ा-दहाई-इकाई घर', hinglish: 'H - T - O House'},
    shortDesc: {en: 'Put digits in the right room!', hi: 'अंकों को सही कमरे में रखो!', hinglish: 'Digits ko sahi room mein rakho!'},
    topicTag: 'Place Value',
    colorBg: 'bg-teal-50',
    colorBorder: 'border-teal-300',
    iconKey: 'blocks',
  },
];

export const KIDS_LEARNING_MAP: Record<KidsClassLevel, KidsStation[]> = {
  'Class 1': [
    {
      id: 'c1-numbers-addition',
      classLevel: 'Class 1',
      order: 1,
      placeName: {en: 'Number Island & Banana Tree', hi: 'संख्या द्वीप व केले का पेड़', hinglish: 'Number Island & Banana Tree'},
      topicTitle: {
        en: 'Numbers 1 to 20 & Addition',
        hi: '1 से 20 गिनती और जोड़',
        hinglish: 'Numbers 1 to 20 aur Addition',
      },
      storyBlurb: {
        en: 'Help Chintu the monkey count and put bananas together!',
        hi: 'चिंटू बंदर के साथ केले गिनो और मिलाकर जोड़ सीखो!',
        hinglish: 'Chintu monkey ke saath bananas gino aur mila kar add karo!',
      },
      topicTag: 'Numbers 1-20 & Addition',
      theme: 'number_island',
      accentBg: 'bg-amber-100',
      accentBorder: 'border-amber-400',
      accentText: 'text-amber-950',
      gameId: 'catch_fruits',
      secondaryGameId: 'count_tap',
      rewardStickerId: 'chintu_banana',
      hasFullLesson: true,
    },
    {
      id: 'c1-numbers-100',
      classLevel: 'Class 1',
      order: 2,
      placeName: {en: 'Balloon Hill', hi: 'गुब्बारा पहाड़ी', hinglish: 'Balloon Hill'},
      topicTitle: {
        en: 'Numbers 1–100 & Comparing',
        hi: '1 से 100 गिनती व तुलना',
        hinglish: 'Numbers 1–100 & Comparing',
      },
      storyBlurb: {
        en: 'Pop colourful balloons to learn before, after, and bigger numbers.',
        hi: 'गुब्बारे फोड़ो और पहले, बाद और बड़ी संख्या पहचानो।',
        hinglish: 'Balloons pop karo aur before, after, bigger numbers seekho.',
      },
      topicTag: 'Numbers 1-100',
      theme: 'addition_jungle',
      accentBg: 'bg-pink-100',
      accentBorder: 'border-pink-400',
      accentText: 'text-pink-950',
      gameId: 'balloon_pop',
      rewardStickerId: 'happy_balloon',
    },
    {
      id: 'c1-take-away',
      classLevel: 'Class 1',
      order: 3,
      placeName: {en: 'Frog Jump River', hi: 'मेंढक कूद नदी', hinglish: 'Frog Jump River'},
      topicTitle: {
        en: 'Adding & Taking Away',
        hi: 'जोड़ना और घटाना',
        hinglish: 'Adding aur Taking Away',
      },
      storyBlurb: {
        en: 'Hop forward and backward on lily pads with Raju the frog.',
        hi: 'राजू मेंढक के साथ आगे-पीछे कूदकर जोड़-घटाव करो।',
        hinglish: 'Raju frog ke saath lily pads par hop karke + aur - seekho.',
      },
      topicTag: 'Subtraction & Number Line',
      theme: 'frog_river',
      accentBg: 'bg-emerald-100',
      accentBorder: 'border-emerald-400',
      accentText: 'text-emerald-950',
      gameId: 'frog_jump',
      rewardStickerId: 'jumpy_frog',
    },
    {
      id: 'c1-shapes-park',
      classLevel: 'Class 1',
      order: 4,
      placeName: {en: 'Shapes Park', hi: 'आकार उद्यान', hinglish: 'Shapes Park'},
      topicTitle: {
        en: 'Fun Shapes Around Us',
        hi: 'हमारे आसपास के आकार',
        hinglish: 'Fun Shapes Around Us',
      },
      storyBlurb: {
        en: 'Spot circles, triangles, squares, and rectangles in the park.',
        hi: 'पार्क में गोला, त्रिकोण और चौकोर खोजो।',
        hinglish: 'Park mein circles, triangles aur squares dhoondho.',
      },
      topicTag: 'Shapes',
      theme: 'shapes_park',
      accentBg: 'bg-indigo-100',
      accentBorder: 'border-indigo-400',
      accentText: 'text-indigo-950',
      gameId: 'match_shape',
      rewardStickerId: 'shape_spark',
    },
    {
      id: 'c1-pattern-castle',
      classLevel: 'Class 1',
      order: 5,
      placeName: {en: 'Pattern Castle', hi: 'पैटर्न महल', hinglish: 'Pattern Castle'},
      topicTitle: {
        en: 'Magic Patterns',
        hi: 'जादुई पैटर्न',
        hinglish: 'Magic Patterns',
      },
      storyBlurb: {
        en: 'Fix the colourful train patterns to open the castle gate.',
        hi: 'रंगीन ट्रेन का पैटर्न पूरा करके महल का दरवाज़ा खोलो।',
        hinglish: 'Colourful train pattern poora karke castle gate kholo.',
      },
      topicTag: 'Patterns',
      theme: 'pattern_castle',
      accentBg: 'bg-violet-100',
      accentBorder: 'border-violet-400',
      accentText: 'text-violet-950',
      gameId: 'fix_pattern',
      rewardStickerId: 'bright_star',
    },
    {
      id: 'c1-time-town',
      classLevel: 'Class 1',
      order: 6,
      placeName: {en: 'Time Town', hi: 'समय नगर', hinglish: 'Time Town'},
      topicTitle: {
        en: 'Telling Time & Day',
        hi: 'घड़ी और समय देखना',
        hinglish: 'Telling Time & Clock',
      },
      storyBlurb: {
        en: 'Help Ganu set the town clock for play time and snack time.',
        hi: 'खेल और नाश्ते के समय के लिए घड़ी सही करो।',
        hinglish: 'Play time aur snack time ke liye clock set karo.',
      },
      topicTag: 'Time & Clocks',
      theme: 'time_town',
      accentBg: 'bg-sky-100',
      accentBorder: 'border-sky-400',
      accentText: 'text-sky-950',
      gameId: 'build_clock',
      rewardStickerId: 'tick_tock',
    },
    {
      id: 'c1-coin-bazaar',
      classLevel: 'Class 1',
      order: 7,
      placeName: {en: 'Coin Bazaar', hi: 'सिक्का बाज़ार', hinglish: 'Coin Bazaar'},
      topicTitle: {
        en: 'Money & Measurement',
        hi: 'पैसे, सिक्के और माप',
        hinglish: 'Money & Coins',
      },
      storyBlurb: {
        en: 'Buy kites, mangoes, and toys with Indian ₹ coins.',
        hi: 'रुपये के सिक्कों से पतंग, आम और खिलौने खरीदो।',
        hinglish: '₹ coins se kites, mangoes aur toys kharido.',
      },
      topicTag: 'Money & Coins',
      theme: 'coin_bazaar',
      accentBg: 'bg-orange-100',
      accentBorder: 'border-orange-400',
      accentText: 'text-orange-950',
      gameId: 'coin_shop',
      rewardStickerId: 'bazaar_coin',
    },
  ],
  'Class 2': [
    {
      id: 'c2-place-value',
      classLevel: 'Class 2',
      order: 1,
      placeName: {en: 'H-T-O Treehouse', hi: 'सैकड़ा-दहाई-इकाई घर', hinglish: 'H-T-O Treehouse'},
      topicTitle: {en: 'Numbers to 1000 & Place Value', hi: '1000 तक संख्याएँ व स्थानीय मान', hinglish: 'Numbers to 1000 & Place Value'},
      storyBlurb: {en: 'Sort digits into Hundreds, Tens, and Ones rooms!', hi: 'अंकों को सही कमरों में सजाओ!', hinglish: 'Digits ko Hundreds, Tens, Ones rooms mein rakho!'},
      topicTag: 'Place Value',
      theme: 'blocks_tower',
      accentBg: 'bg-teal-100',
      accentBorder: 'border-teal-400',
      accentText: 'text-teal-950',
      gameId: 'place_value_drag',
      rewardStickerId: 'golden_mango',
    },
    {
      id: 'c2-carry-add',
      classLevel: 'Class 2',
      order: 2,
      placeName: {en: 'Addition Jungle', hi: 'जोड़ जंगल', hinglish: 'Addition Jungle'},
      topicTitle: {en: 'Adding & Subtracting', hi: 'हासिल के साथ जोड़-घटाव', hinglish: 'Adding & Subtracting'},
      storyBlurb: {en: 'Hop along the river and catch fruits to master sums!', hi: 'नदी पर कूदो और फल पकड़कर जोड़ सीखो!', hinglish: 'River par hop karo aur fruits pakad kar sums solve karo!'},
      topicTag: 'Addition & Subtraction',
      theme: 'addition_jungle',
      accentBg: 'bg-emerald-100',
      accentBorder: 'border-emerald-400',
      accentText: 'text-emerald-950',
      gameId: 'frog_jump',
      rewardStickerId: 'jumpy_frog',
    },
    {
      id: 'c2-tables-safari',
      classLevel: 'Class 2',
      order: 3,
      placeName: {en: 'Tables Safari', hi: 'पहाड़ा सफारी', hinglish: 'Tables Safari'},
      topicTitle: {en: 'Tables of 2, 3, 4, 5 & 10', hi: '2, 3, 4, 5 और 10 के पहाड़े', hinglish: 'Tables of 2, 3, 4, 5 & 10'},
      storyBlurb: {en: 'See multiplication as neat rows of sweet laddoos.', hi: 'लड्डुओं की कतारों से पहाड़े आसान बनाओ।', hinglish: 'Laddoos ki rows se tables easy banao.'},
      topicTag: 'Multiplication Tables',
      theme: 'sweets_villa',
      accentBg: 'bg-amber-100',
      accentBorder: 'border-amber-400',
      accentText: 'text-amber-950',
      gameId: 'object_tables',
      rewardStickerId: 'sweet_laddoo',
    },
    {
      id: 'c2-clock-money',
      classLevel: 'Class 2',
      order: 4,
      placeName: {en: 'Clock & Coin Town', hi: 'घड़ी और बाज़ार नगर', hinglish: 'Clock & Coin Town'},
      topicTitle: {en: 'Clocks, Halves & Coins', hi: 'घड़ी, आधा-चौथाई और सिक्के', hinglish: 'Clocks, Halves & Coins'},
      storyBlurb: {en: 'Read half-past times and shop with coins.', hi: 'आधा घंटा पढ़ो और सिक्कों से खरीदारी करो।', hinglish: 'Clock set karo aur coins se shopping karo.'},
      topicTag: 'Time & Money',
      theme: 'time_town',
      accentBg: 'bg-sky-100',
      accentBorder: 'border-sky-400',
      accentText: 'text-sky-950',
      gameId: 'build_clock',
      rewardStickerId: 'tick_tock',
    },
  ],
  'Class 3': [
    {
      id: 'c3-big-numbers',
      classLevel: 'Class 3',
      order: 1,
      placeName: {en: 'Number Fort', hi: 'संख्या किला', hinglish: 'Number Fort'},
      topicTitle: {en: 'Numbers to 10,000', hi: '10,000 तक संख्याएँ', hinglish: 'Numbers to 10,000'},
      storyBlurb: {en: 'Build big 3-digit and 4-digit numbers block by block!', hi: 'ब्लॉक से बड़ी संख्याएँ बनाओ!', hinglish: 'Blocks se big numbers banao!'},
      topicTag: 'Place Value',
      theme: 'blocks_tower',
      accentBg: 'bg-teal-100',
      accentBorder: 'border-teal-400',
      accentText: 'text-teal-950',
      gameId: 'place_value_drag',
      rewardStickerId: 'bright_star',
    },
    {
      id: 'c3-share-sweets',
      classLevel: 'Class 3',
      order: 2,
      placeName: {en: 'Meena’s Sweet Villa', hi: 'मीना की मिठाई हवेली', hinglish: 'Meena’s Sweet Villa'},
      topicTitle: {en: 'Sharing Equally (Division)', hi: 'बराबर बाँटना (भाग)', hinglish: 'Sharing Equally (Division)'},
      storyBlurb: {en: 'Help Meena share laddoos fairly with all her friends!', hi: 'मीना को दोस्तों में लड्डू बराबर बाँटने में मदद करो!', hinglish: 'Meena ko friends mein laddoo equal baantne mein help karo!'},
      topicTag: 'Division & Sharing',
      theme: 'sweets_villa',
      accentBg: 'bg-rose-100',
      accentBorder: 'border-rose-400',
      accentText: 'text-rose-950',
      gameId: 'share_sweets',
      rewardStickerId: 'sweet_laddoo',
    },
    {
      id: 'c3-tables-10',
      classLevel: 'Class 3',
      order: 3,
      placeName: {en: 'Tables Orchard', hi: 'पहाड़ा बाग़', hinglish: 'Tables Orchard'},
      topicTitle: {en: 'Tables up to 10', hi: '10 तक के पहाड़े', hinglish: 'Tables up to 10'},
      storyBlurb: {en: 'Spot fruit rows to master multiplication fast!', hi: 'फलों की कतारों से पहाड़े पक्के करो!', hinglish: 'Fruit rows se tables pakke karo!'},
      topicTag: 'Multiplication Tables',
      theme: 'addition_jungle',
      accentBg: 'bg-amber-100',
      accentBorder: 'border-amber-400',
      accentText: 'text-amber-950',
      gameId: 'object_tables',
      rewardStickerId: 'golden_mango',
    },
    {
      id: 'c3-rocket-facts',
      classLevel: 'Class 3',
      order: 4,
      placeName: {en: 'Perimeter & Rocket Hill', hi: 'परिमाप और रॉकेट पहाड़ी', hinglish: 'Perimeter & Rocket Hill'},
      topicTitle: {en: 'Fractions, Perimeter & Data', hi: 'भिन्न, परिमाप व चित्रालेख', hinglish: 'Fractions, Perimeter & Data'},
      storyBlurb: {en: 'Launch Ganu’s rocket by checking fun maths facts!', hi: 'सही-गलत पहचानकर गणु का रॉकेट उड़ाओ!', hinglish: 'True/False check karke Ganu ka rocket udao!'},
      topicTag: 'Quick Maths Facts',
      theme: 'rocket_hill',
      accentBg: 'bg-cyan-100',
      accentBorder: 'border-cyan-400',
      accentText: 'text-cyan-950',
      gameId: 'true_false_rocket',
      rewardStickerId: 'space_rocket',
    },
  ],
  'Class 4': [
    {
      id: 'c4-factors-multiples',
      classLevel: 'Class 4',
      order: 1,
      placeName: {en: 'Factors Island', hi: 'गुणनखंड द्वीप', hinglish: 'Factors Island'},
      topicTitle: {en: 'Factors, Multiples & Rows', hi: 'गुणनखंड और गुणज', hinglish: 'Factors & Multiples'},
      storyBlurb: {en: 'Arrange laddoos into neat equal rows to find factors!', hi: 'बराबर कतारों से गुणनखंड खोजो!', hinglish: 'Equal rows banakar factors dhoondho!'},
      topicTag: 'Factors & Multiples',
      theme: 'sweets_villa',
      accentBg: 'bg-amber-100',
      accentBorder: 'border-amber-400',
      accentText: 'text-amber-950',
      gameId: 'object_tables',
      rewardStickerId: 'sweet_laddoo',
    },
    {
      id: 'c4-coin-change',
      classLevel: 'Class 4',
      order: 2,
      placeName: {en: 'Grand Coin Bazaar', hi: 'बड़ा सिक्का बाज़ार', hinglish: 'Grand Coin Bazaar'},
      topicTitle: {en: 'Money, Bills & Change', hi: 'पैसे, बिल और छुट्टे', hinglish: 'Money & Change'},
      storyBlurb: {en: 'Be the bazaar cashier and make exact coin totals!', hi: 'दुकानदार बनो और सही सिक्के गिनो!', hinglish: 'Shopkeeper bano aur exact ₹ coins count karo!'},
      topicTag: 'Money & Coins',
      theme: 'coin_bazaar',
      accentBg: 'bg-orange-100',
      accentBorder: 'border-orange-400',
      accentText: 'text-orange-950',
      gameId: 'coin_shop',
      rewardStickerId: 'bazaar_coin',
    },
    {
      id: 'c4-angles-shapes',
      classLevel: 'Class 4',
      order: 3,
      placeName: {en: 'Symmetry Park', hi: 'सममिति उद्यान', hinglish: 'Symmetry Park'},
      topicTitle: {en: 'Shapes, Symmetry & Patterns', hi: 'आकार, सममिति व पैटर्न', hinglish: 'Shapes, Symmetry & Patterns'},
      storyBlurb: {en: 'Spot symmetrical shapes and tricky growing patterns!', hi: 'आकार और बढ़ते पैटर्न सुलझाओ!', hinglish: 'Symmetrical shapes aur patterns solve karo!'},
      topicTag: 'Shapes & Patterns',
      theme: 'shapes_park',
      accentBg: 'bg-indigo-100',
      accentBorder: 'border-indigo-400',
      accentText: 'text-indigo-950',
      gameId: 'fix_pattern',
      rewardStickerId: 'shape_spark',
    },
  ],
  'Class 5': [
    {
      id: 'c5-big-place',
      classLevel: 'Class 5',
      order: 1,
      placeName: {en: 'Giant Number Tower', hi: 'बड़ी संख्या मीनार', hinglish: 'Giant Number Tower'},
      topicTitle: {en: 'Place Value & Big Numbers', hi: 'बड़ी संख्याएँ व स्थानीय मान', hinglish: 'Place Value & Big Numbers'},
      storyBlurb: {en: 'Build multi-digit numbers accurately in the tower!', hi: 'सही स्थान पर अंक रखकर मीनार बनाओ!', hinglish: 'Sahi place par digits rakh kar tower banao!'},
      topicTag: 'Place Value',
      theme: 'blocks_tower',
      accentBg: 'bg-teal-100',
      accentBorder: 'border-teal-400',
      accentText: 'text-teal-950',
      gameId: 'place_value_drag',
      rewardStickerId: 'royal_crown',
    },
    {
      id: 'c5-share-fractions',
      classLevel: 'Class 5',
      order: 2,
      placeName: {en: 'Fraction & Sharing Harbor', hi: 'भिन्न और बाँट बंदरगाह', hinglish: 'Fraction & Sharing Harbor'},
      topicTitle: {en: 'Division, Fractions & Decimals', hi: 'भाग, भिन्न और दशमलव', hinglish: 'Division, Fractions & Decimals'},
      storyBlurb: {en: 'Share sweets evenly to see fractions and division together!', hi: 'बराबर बाँटकर भाग और भिन्न समझो!', hinglish: 'Equal share karke division aur fractions samjho!'},
      topicTag: 'Division & Fractions',
      theme: 'sweets_villa',
      accentBg: 'bg-rose-100',
      accentBorder: 'border-rose-400',
      accentText: 'text-rose-950',
      gameId: 'share_sweets',
      rewardStickerId: 'sweet_laddoo',
    },
    {
      id: 'c5-rocket-challenge',
      classLevel: 'Class 5',
      order: 3,
      placeName: {en: 'Star Rocket Launchpad', hi: 'स्टार रॉकेट पैड', hinglish: 'Star Rocket Launchpad'},
      topicTitle: {en: 'Area, Angles & Data Quest', hi: 'क्षेत्रफल, कोण व आँकड़े', hinglish: 'Area, Angles & Data Quest'},
      storyBlurb: {en: 'Blast off with quick true/false maths checks!', hi: 'तेज़ सच-झूठ सवालों से रॉकेट लॉन्च करो!', hinglish: 'Fast True/False checks se rocket launch karo!'},
      topicTag: 'Quick Maths Facts',
      theme: 'rocket_hill',
      accentBg: 'bg-cyan-100',
      accentBorder: 'border-cyan-400',
      accentText: 'text-cyan-950',
      gameId: 'true_false_rocket',
      rewardStickerId: 'space_rocket',
    },
  ],
};

export const ALL_KIDS_STATIONS: KidsStation[] = Object.values(KIDS_LEARNING_MAP).flat();

export function getStationById(id: string): KidsStation | undefined {
  return ALL_KIDS_STATIONS.find((s) => s.id === id);
}

export function getGameMeta(id: KidsMiniGameId): KidsGameMeta {
  return KIDS_MINI_GAMES.find((g) => g.id === id) || KIDS_MINI_GAMES[0];
}
