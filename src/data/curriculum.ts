import {Chapter, MathLevel, PracticeQuestion, StoryCard} from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/hero_math_sanctuary_1797062396959.jpg';
export const NATURE_MATH_IMAGE_URL = '/src/assets/images/visual_math_nature_1797062397675.jpg';
export const STORY_INSPIRATION_IMAGE_URL = '/src/assets/images/story_ramanujan_inspiration_1797062401056.jpg';

export const CHAPTERS: Chapter[] = [
  // ADULT BEGINNER
  {
    id: 'ab-everyday-numbers',
    level: 'Adult Beginner',
    number: 1,
    title: {en: 'Everyday Numbers & Mental Confidence', hi: 'रोज़मर्रा की संख्याएँ और मानसिक गणना', hinglish: 'Everyday Numbers & Mental Confidence'},
    summary: {
      en: 'Rebuild comfort with place value, bills, discounts, and splitting expenses without feeling rushed.',
      hi: 'दुकान के बिल, छूट और दैनिक हिसाब को बिना झिझक आसानी से समझना।',
      hinglish: 'Bills, discounts aur daily hisaab ko bina jhijhak samajhna.',
    },
    prerequisites: [],
    visualTool: 'number_line',
    formulas: [
      {label: {en: 'Discounted Price', hi: 'छूट के बाद मूल्य', hinglish: 'Discounted Price'}, latex: '\\text{Final} = \\text{Price} - \\frac{\\text{Discount}\\%}{100} \\times \\text{Price}'},
      {label: {en: '10% Quick Rule', hi: '10% का आसान नियम', hinglish: '10% Quick Rule'}, latex: '10\\%\\text{ of }N = \\frac{N}{10}'},
    ],
    memoryTrick: {
      en: 'To find 10% of any bill, just slide the decimal point one step left. For 20%, simply double that 10%!',
      hi: 'किसी भी राशि का 10% निकालने के लिए बस दशमलव एक अंक बाईं ओर खिसकाएं। 20% के लिए उसका दोगुना करें!',
      hinglish: '10% nikalna ho toh bas decimal ek step left le jao. 20% ke liye usko double kar do!',
    },
    realLifeUse: {
      en: 'Checking grocery discounts, splitting a restaurant bill with friends, or estimating monthly EMI.',
      hi: 'किराने की छूट जांचना, दोस्तों में बिल बाँटना या मासिक बचत की योजना बनाना।',
      hinglish: 'Grocery discount check karna, doston mein bill split karna ya budget banana.',
    },
    examples: [
      {
        problem: {en: 'A jacket costs ₹1,200 with a 20% discount. How much do you pay?', hi: '₹1,200 की जैकेट पर 20% छूट है। आपको कितने रुपये देने होंगे?', hinglish: '₹1,200 ki jacket par 20% discount hai. Kitna pay karna hoga?'},
        steps: [
          {en: 'First find 10% of $1200$: slide one digit left $\\rightarrow ₹120$.', hi: 'पहले $1200$ का $10\\%$ निकालें $\\rightarrow ₹120$।', hinglish: 'Pehle $1200$ ka $10\\%$ nikalo $\\rightarrow ₹120$.'},
          {en: 'Double it for 20%: $2 \\times 120 = ₹240$ saved.', hi: '$20\\%$ के लिए दोगुना करें: $2 \\times 120 = ₹240$ की बचत।', hinglish: '$20\\%$ ke liye double karo: $2 \\times 120 = ₹240$ discount.'},
          {en: 'Subtract from original price: $1200 - 240 = ₹960$.', hi: 'मूल मूल्य से घटाएं: $1200 - 240 = ₹960$।', hinglish: 'Original price se ghatao: $1200 - 240 = ₹960$.'},
        ],
        answer: '$₹960$',
      },
    ],
    offlineNote: {
      en: 'Break big numbers into friendly tens and hundreds: 48 + 37 = (48 + 2) + 35 = 50 + 35 = 85.',
      hi: 'बड़ी संख्याओं को दहाई में तोड़कर जोड़ें: 48 + 37 = (48 + 2) + 35 = 50 + 35 = 85।',
      hinglish: 'Bade numbers ko friendly tens mein tod lo: 48 + 37 = 50 + 35 = 85.',
    },
  },
  {
    id: 'ab-fractions-money',
    level: 'Adult Beginner',
    number: 2,
    title: {en: 'Fractions, Percentages & Recipes', hi: 'भिन्न, प्रतिशत और रोज़मर्रा के अनुपात', hinglish: 'Fractions, Percentages & Recipes'},
    summary: {
      en: 'See why 1/2, 0.5, and 50% are three outfits for the exact same idea.',
      hi: 'समझें कि 1/2, 0.5 और 50% एक ही हिस्से को लिखने के तीन तरीके हैं।',
      hinglish: 'Samjho ki 1/2, 0.5 aur 50% ek hi cheez ke teen naam hain.',
    },
    prerequisites: ['ab-everyday-numbers'],
    prerequisiteLabel: {en: 'Everyday Numbers', hi: 'रोज़मर्रा की संख्याएँ', hinglish: 'Everyday Numbers'},
    visualTool: 'fraction_pizza',
    formulas: [
      {label: {en: 'Fraction to Percent', hi: 'भिन्न से प्रतिशत', hinglish: 'Fraction to Percent'}, latex: '\\frac{a}{b} \\times 100\\%'},
    ],
    memoryTrick: {
      en: '“Per-cent” literally means “out of 100” (like 100 paise in 1 rupee!).',
      hi: '“प्रति-शत” का अर्थ ही “सौ में से” होता है — जैसे ₹1 में 100 पैसे!',
      hinglish: '“Per-cent” matlab “100 mein se” — bilkul ₹1 mein 100 paise jaise!',
    },
    realLifeUse: {
      en: 'Scaling chai or dal recipes for 6 guests instead of 4, or understanding bank interest rates.',
      hi: '4 की जगह 6 लोगों के लिए चाय बनाना या बैंक ब्याज दर समझना।',
      hinglish: '4 ki jagah 6 logon ke liye chai banana ya bank interest samajhna.',
    },
    examples: [
      {
        problem: {en: 'Convert $\\frac{3}{4}$ into a percentage.', hi: '$\\frac{3}{4}$ को प्रतिशत में बदलें।', hinglish: '$\\frac{3}{4}$ ko percentage mein badlo.'},
        steps: [
          {en: 'One quarter $\\frac{1}{4}$ of $100$ is $25$.', hi: '$100$ का एक चौथाई ($\\frac{1}{4}$) $= 25$ होता है।', hinglish: '$100$ ka ek quarter ($\\frac{1}{4}$) $= 25$ hota hai.'},
          {en: 'Three quarters is $3 \\times 25 = 75\\%$.', hi: 'तीन चौथाई $= 3 \\times 25 = 75\\%$।', hinglish: 'Teen quarters $= 3 \\times 25 = 75\\%$.'},
        ],
        answer: '$75\\%$',
      },
    ],
    offlineNote: {
      en: 'Common landmarks: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, 1/10 = 10%.',
      hi: 'याद रखें: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, 1/10 = 10%।',
      hinglish: 'Yaad rakho: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, 1/10 = 10%.',
    },
  },

  // CLASS 1–3
  {
    id: 'c1-counting',
    level: 'Class 1',
    number: 1,
    title: {en: 'Shapes, Counting & Friendly Addition', hi: 'आकृतियाँ, गिनती और आसान जोड़', hinglish: 'Shapes, Counting & Addition'},
    summary: {en: 'Count objects, hop forward on a number line, and make friendly pairs that add to 10.', hi: 'चीज़ें गिनना, संख्या रेखा पर कूदना और 10 बनाने वाली जोड़ियाँ सीखना।', hinglish: 'Number line par jump karke aur 10 banane wale pairs se addition seekho.'},
    prerequisites: [],
    visualTool: 'number_line',
    formulas: [{label: {en: 'Make 10 Friends', hi: '10 के मित्र', hinglish: 'Make 10 Friends'}, latex: '7 + 3 = 10,\\quad 6 + 4 = 10,\\quad 8 + 2 = 10'}],
    memoryTrick: {en: 'Addition means walking RIGHT on the number line; subtraction means hopping LEFT!', hi: 'जोड़ मतलब संख्या रेखा पर दाएँ चलना; घटाव मतलब बाएँ कूदना!', hinglish: 'Plus matlab RIGHT jump; Minus matlab LEFT jump!'},
    realLifeUse: {en: 'Counting mangoes in a basket or keeping score in ludo and gully cricket.', hi: 'टोकरी में आम गिनना या लूडो में चालें गिनना।', hinglish: 'Basket mein aam ginna ya ludo mein steps ginna.'},
    examples: [
      {
        problem: {en: 'Add $6 + 5$ using the “Make 10” trick.', hi: '“10 बनाओ” ट्रिक से $6 + 5$ जोड़ें।', hinglish: '“Make 10” trick se $6 + 5$ add karo.'},
        steps: [
          {en: 'Split $5$ into $4 + 1$ so $6$ finds its friend $4$.', hi: '$5$ को $4 + 1$ में तोड़ें ताकि $6$ को उसका मित्र $4$ मिले।', hinglish: '$5$ ko $4 + 1$ mein todo taaki $6 + 4 = 10$ ban jaye.'},
          {en: '$6 + 4 = 10$, then $10 + 1 = 11$.', hi: '$6 + 4 = 10$, फिर $10 + 1 = 11$।', hinglish: '$6 + 4 = 10$, phir $10 + 1 = 11$.'},
        ],
        answer: '$11$',
      },
    ],
    offlineNote: {en: 'Number bonds of 10: (1,9), (2,8), (3,7), (4,6), (5,5).', hi: '10 की जोड़ियाँ: (1,9), (2,8), (3,7), (4,6), (5,5)।', hinglish: '10 ke friends: (1,9), (2,8), (3,7), (4,6), (5,5).'},
  },
  {
    id: 'c2-place-value',
    level: 'Class 2',
    number: 1,
    title: {en: 'Tens, Ones & Grouping', hi: 'दहाई, इकाई और समूह बनाना', hinglish: 'Tens, Ones & Grouping'},
    summary: {en: 'Bundle sticks into groups of 10 to add and subtract two-digit numbers effortlessly.', hi: '10-10 के बंडल बनाकर दो अंकों का जोड़-घटाव आसानी से सीखें।', hinglish: '10-10 ke bundles bana kar 2-digit addition bilkul easy banao.'},
    prerequisites: ['c1-counting'],
    prerequisiteLabel: {en: 'Counting & Addition', hi: 'गिनती और जोड़', hinglish: 'Counting & Addition'},
    visualTool: 'number_line',
    formulas: [{label: {en: 'Expanded Form', hi: 'विस्तारित रूप', hinglish: 'Expanded Form'}, latex: '47 = 4 \\times 10 + 7'}],
    memoryTrick: {en: 'Every 10 ones magically bundle into 1 ten-stick!', hi: 'हर 10 इकाइयाँ मिलकर 1 दहाई का बंडल बनाती हैं!', hinglish: 'Har 10 ones milkar 1 ten ka bundle banta hai!'},
    realLifeUse: {en: 'Counting ₹10 notes and ₹1 coins in your piggy bank.', hi: 'गुल्लक में ₹10 के नोट और ₹1 के सिक्के गिनना।', hinglish: 'Piggy bank mein ₹10 ke notes aur ₹1 ke coins ginna.'},
    examples: [
      {
        problem: {en: 'Add $24 + 35$ using tens and ones.', hi: 'दहाई और इकाई से $24 + 35$ जोड़ें।', hinglish: 'Tens aur ones se $24 + 35$ add karo.'},
        steps: [
          {en: 'Add tens: $20 + 30 = 50$.', hi: 'दहाई जोड़ें: $20 + 30 = 50$।', hinglish: 'Tens add karo: $20 + 30 = 50$.'},
          {en: 'Add ones: $4 + 5 = 9$, total $50 + 9 = 59$.', hi: 'इकाई जोड़ें: $4 + 5 = 9$, कुल $59$।', hinglish: 'Ones add karo: $4 + 5 = 9$, total $59$.'},
        ],
        answer: '$59$',
      },
    ],
    offlineNote: {en: 'Always align tens with tens and ones with ones.', hi: 'दहाई के नीचे दहाई और इकाई के नीचे इकाई रखें।', hinglish: 'Hamesha tens ko tens se aur ones ko ones se jodo.'},
  },
  {
    id: 'c3-multiplication',
    level: 'Class 3',
    number: 1,
    title: {en: 'Multiplication as Equal Jumps', hi: 'गुणा: बराबर कूद की कहानी', hinglish: 'Multiplication as Equal Jumps'},
    summary: {en: 'Understand multiplication as repeated addition and equal groups — never rote-memorised in fear.', hi: 'गुणा को बार-बार जोड़ने के रूप में समझें — बिना रटे।', hinglish: 'Multiplication ko repeated addition samjho — bina ratta maare.'},
    prerequisites: ['c2-place-value'],
    prerequisiteLabel: {en: 'Tens & Ones', hi: 'दहाई और इकाई', hinglish: 'Tens & Ones'},
    visualTool: 'number_line',
    formulas: [{label: {en: 'Repeated Addition', hi: 'बार-बार जोड़', hinglish: 'Repeated Addition'}, latex: '4 \\times 3 = 3 + 3 + 3 + 3 = 12'}],
    memoryTrick: {en: 'Order does not matter: $3 \\times 4$ and $4 \\times 3$ both make the same rectangle of 12 tiles!', hi: 'क्रम बदलने से उत्तर नहीं बदलता: $3 \\times 4$ और $4 \\times 3$ दोनों $12$ हैं!', hinglish: 'Order change karne se answer nahi badalta: $3 \\times 4 = 4 \\times 3 = 12$!'},
    realLifeUse: {en: 'Counting total chairs in 5 rows of 6 chairs in a classroom.', hi: 'कक्षा में 5 कतारों में रखी 6-6 कुर्सियाँ गिनना।', hinglish: 'Classroom mein 5 rows of 6 chairs total count karna.'},
    examples: [
      {
        problem: {en: 'If 1 box has $6$ pencils, how many pencils are in $4$ boxes?', hi: 'यदि 1 डिब्बे में $6$ पेंसिल हैं, तो $4$ डिब्बों में कितनी होंगी?', hinglish: '1 box mein $6$ pencils hain, toh $4$ boxes mein kitni hongi?'},
        steps: [
          {en: 'We have $4$ equal groups of $6$: $6 + 6 + 6 + 6$.', hi: '$6$ के $4$ बराबर समूह: $6 + 6 + 6 + 6$।', hinglish: '$6$ ke $4$ equal groups: $6 + 6 + 6 + 6$.'},
          {en: '$4 \\times 6 = 24$ pencils.', hi: '$4 \\times 6 = 24$ पेंसिल।', hinglish: '$4 \\times 6 = 24$ pencils.'},
        ],
        answer: '$24$',
      },
    ],
    offlineNote: {en: 'Multiplying by 5 always ends in 0 or 5. Multiplying by 9? Digits add up to 9!', hi: '5 के पहाड़े के अंत में हमेशा 0 या 5 आता है।', hinglish: '5 ke table mein last digit hamesha 0 ya 5 hota hai.'},
  },

  // CLASS 4–7
  {
    id: 'c4-fractions',
    level: 'Class 4',
    number: 1,
    title: {en: 'Halves, Quarters & Friendly Fractions', hi: 'आधा, चौथाई और आसान भिन्न', hinglish: 'Halves, Quarters & Fractions'},
    summary: {en: 'Slice a roti or pizza into equal pieces to visually feel numerators and denominators.', hi: 'रोटी या पिज़्ज़ा के बराबर टुकड़ों से अंश और हर को आंखों के सामने समझें।', hinglish: 'Roti ya pizza slices se numerator aur denominator ko visually feel karo.'},
    prerequisites: ['c3-multiplication'],
    prerequisiteLabel: {en: 'Equal Groups', hi: 'बराबर समूह', hinglish: 'Equal Groups'},
    visualTool: 'fraction_pizza',
    formulas: [
      {label: {en: 'Fraction Structure', hi: 'भिन्न की संरचना', hinglish: 'Fraction Structure'}, latex: '\\text{Fraction} = \\frac{\\text{Parts Taken (Numerator)}}{\\text{Total Equal Parts (Denominator)}}'},
    ],
    memoryTrick: {en: 'Denominator is “Down” (total equal slices). Numerator is “Up” (slices on your plate)!', hi: 'हर हमेशा नीचे (कुल टुकड़े) और अंश ऊपर (आपके हिस्से के टुकड़े) रहता है!', hinglish: 'Denominator = Down (total slices). Numerator = Up (aapke slices)!'},
    realLifeUse: {en: 'Sharing 1 paratha among 4 friends or measuring half a cup of milk.', hi: '4 दोस्तों में पराठा बाँटना या आधा कप दूध नापना।', hinglish: '4 doston mein paratha share karna ya half cup doodh naapna.'},
    examples: [
      {
        problem: {en: 'A pizza has $8$ equal slices. You eat $3$ slices. What fraction did you eat?', hi: 'एक पिज़्ज़ा के $8$ बराबर टुकड़े हैं। आपने $3$ खा लिए। कौन सा भिन्न खाया?', hinglish: 'Ek pizza ke $8$ slices hain. Aapne $3$ kha liye. Kaunsa fraction khaya?'},
        steps: [
          {en: 'Total equal slices go at the bottom (denominator) $= 8$.', hi: 'कुल टुकड़े नीचे (हर) $= 8$।', hinglish: 'Total slices neeche $= 8$.'},
          {en: 'Slices eaten go on top (numerator) $= 3 \\rightarrow \\frac{3}{8}$.', hi: 'खाए गए टुकड़े ऊपर (अंश) $= 3 \\rightarrow \\frac{3}{8}$।', hinglish: 'Khaye hue slices upar $= 3 \\rightarrow \\frac{3}{8}$.'},
        ],
        answer: '$\\frac{3}{8}$',
      },
    ],
    offlineNote: {en: 'Bigger denominator means smaller slices! So 1/4 is larger than 1/8.', hi: 'जितना बड़ा हर, उतने छोटे टुकड़े! इसलिए 1/4, 1/8 से बड़ा है।', hinglish: 'Bada denominator matlab chhote slices! Isliye 1/4 > 1/8.'},
  },
  {
    id: 'c5-decimals-area',
    level: 'Class 5',
    number: 1,
    title: {en: 'Decimals, Area & Perimeter', hi: 'दशमलव, क्षेत्रफल और परिमाप', hinglish: 'Decimals, Area & Perimeter'},
    summary: {en: 'Tell perimeter (fence around a field) apart from area (grass inside the field) forever.', hi: 'परिमाप (बाहरी घेरा) और क्षेत्रफल (अंदर की जगह) का अंतर हमेशा के लिए स्पष्ट करें।', hinglish: 'Perimeter (boundary wall) aur Area (andar ki jagah) ka difference clear karo.'},
    prerequisites: ['c4-fractions'],
    prerequisiteLabel: {en: 'Fractions', hi: 'भिन्न', hinglish: 'Fractions'},
    visualTool: 'geometry_angles',
    formulas: [
      {label: {en: 'Rectangle Perimeter', hi: 'आयत का परिमाप', hinglish: 'Rectangle Perimeter'}, latex: 'P = 2(l + b)'},
      {label: {en: 'Rectangle Area', hi: 'आयत का क्षेत्रफल', hinglish: 'Rectangle Area'}, latex: 'A = l \\times b'},
    ],
    memoryTrick: {en: 'Peri-meter = “Rim” (walking around the boundary). Area = “Air/Carpet” covering the inside!', hi: 'परि-माप = चारों ओर की बाड़। क्षेत्र-फल = अंदर बिछा कालीन!', hinglish: 'Perimeter = boundary par chalna. Area = andar carpet bichhana!'},
    realLifeUse: {en: 'Buying fencing wire vs buying floor tiles for a room.', hi: 'कमरे में टाइल लगाने (क्षेत्रफल) और बगीचे में बाड़ लगाने (परिमाप) में।', hinglish: 'Room mein tiles lagana (area) vs garden mein fence lagana (perimeter).'},
    examples: [
      {
        problem: {en: 'Find perimeter and area of a room $5\\text{ m}$ long and $3\\text{ m}$ wide.', hi: '$5\\text{ m}$ लंबे और $3\\text{ m}$ चौड़े कमरे का परिमाप और क्षेत्रफल निकालें।', hinglish: '$5\\text{ m}$ long aur $3\\text{ m}$ wide room ka perimeter aur area nikalo.'},
        steps: [
          {en: 'Perimeter $= 2(5 + 3) = 2 \\times 8 = 16\\text{ m}$.', hi: 'परिमाप $= 2(5 + 3) = 16\\text{ m}$।', hinglish: 'Perimeter $= 2(5 + 3) = 16\\text{ m}$.'},
          {en: 'Area $= 5 \\times 3 = 15\\text{ m}^2$.', hi: 'क्षेत्रफल $= 5 \\times 3 = 15\\text{ m}^2$।', hinglish: 'Area $= 5 \\times 3 = 15\\text{ m}^2$.'},
        ],
        answer: '$P = 16\\text{ m},\\; A = 15\\text{ m}^2$',
      },
    ],
    offlineNote: {en: 'Perimeter uses m/cm; Area always uses square units (m², cm²).', hi: 'परिमाप m/cm में और क्षेत्रफल हमेशा वर्ग इकाई (m²) में होता है।', hinglish: 'Perimeter = m/cm, Area = square units (m², cm²).'},
  },
  {
    id: 'c6-integers-ratios',
    level: 'Class 6',
    number: 1,
    title: {en: 'Integers & The Number Line', hi: 'पूर्णांक और संख्या रेखा', hinglish: 'Integers & Number Line'},
    summary: {en: 'Walk above and below zero like elevator floors or cold hill-station temperatures.', hi: 'लिफ्ट के बेसमेंट या ठंडे पहाड़ों के तापमान की तरह ऋणात्मक संख्याएँ समझें।', hinglish: 'Basement lift floors ya Shimla temperature ki tarah negative numbers samjho.'},
    prerequisites: ['c4-fractions'],
    prerequisiteLabel: {en: 'Fractions', hi: 'भिन्न', hinglish: 'Fractions'},
    visualTool: 'number_line',
    formulas: [
      {label: {en: 'Adding a Negative', hi: 'ऋणात्मक जोड़ना', hinglish: 'Adding a Negative'}, latex: 'a + (-b) = a - b'},
      {label: {en: 'Subtracting a Negative', hi: 'ऋणात्मक घटाना', hinglish: 'Subtracting a Negative'}, latex: 'a - (-b) = a + b'},
    ],
    memoryTrick: {en: 'Think of $+5$ as ₹5 in your pocket and $-3$ as ₹3 owed. Net = $+2$!', hi: '$+5$ मतलब जेब में ₹5 और $-3$ मतलब ₹3 उधार। कुल बचा $= +2$!', hinglish: '$+5$ matlab pocket mein ₹5 aur $-3$ matlab ₹3 udhaar. Net $= +2$!'},
    realLifeUse: {en: 'Temperatures in Ladakh ($-6^\\circ\\text{C}$), basement parking levels, and bank balances.', hi: 'लद्दाख का तापमान ($-6^\\circ\\text{C}$), बेसमेंट पार्किंग और बैंक खाता।', hinglish: 'Ladakh ka temperature ($-6^\\circ\\text{C}$) aur basement parking.'},
    examples: [
      {
        problem: {en: 'Calculate $(-4) + 7$.', hi: '$(-4) + 7$ का मान निकालें।', hinglish: '$(-4) + 7$ solve karo.'},
        steps: [
          {en: 'Start at $-4$ on the number line.', hi: 'संख्या रेखा पर $-4$ पर खड़े हों।', hinglish: 'Number line par $-4$ par khade ho jao.'},
          {en: 'Move $7$ steps to the right: you pass $0$ after $4$ steps and land on $+3$.', hi: '$7$ कदम दाएँ चलें: $4$ कदम में $0$ और अगले $3$ में $+3$ पर पहुँचेंगे।', hinglish: '$7$ steps right chalo: $4$ steps mein $0$, aur $3$ steps mein $+3$.'},
        ],
        answer: '$3$',
      },
    ],
    offlineNote: {en: 'Right on the number line is always greater: so -2 > -7!', hi: 'संख्या रेखा पर दाईं ओर की संख्या हमेशा बड़ी होती है: -2 > -7।', hinglish: 'Number line par right side hamesha bada hota hai: -2 > -7!'},
  },
  {
    id: 'c7-simple-equations',
    level: 'Class 7',
    number: 1,
    title: {en: 'Simple Equations & Triangles', hi: 'सरल समीकरण और त्रिभुज', hinglish: 'Simple Equations & Triangles'},
    summary: {en: 'Treat every equation like a balanced vegetable scale — whatever you do on one pan, do on the other.', hi: 'समीकरण को तराजू समझें — एक पलड़े में जो करें, वही दूसरे पलड़े में भी करें।', hinglish: 'Equation ek taraju (balance scale) hai — dono side same kaam karo.'},
    prerequisites: ['c6-integers-ratios'],
    prerequisiteLabel: {en: 'Integers', hi: 'पूर्णांक', hinglish: 'Integers'},
    visualTool: 'geometry_angles',
    formulas: [
      {label: {en: 'Triangle Angle Sum', hi: 'त्रिभुज के कोणों का योग', hinglish: 'Triangle Angle Sum'}, latex: '\\angle A + \\angle B + \\angle C = 180^\\circ'},
    ],
    memoryTrick: {en: 'Crossing the “$=$” bridge flips the sign: $+$ becomes $-$, and $\\times$ becomes $\\div$!', hi: '“$=$” का पुल पार करते ही चिन्ह पलट जाता है: $+$ बनता है $-$, और $\\times$ बनता है $\\div$!', hinglish: '“$=$” bridge cross karte hi sign flip: $+$ ban gaya $-$, aur $\\times$ ban gaya $\\div$!'},
    realLifeUse: {en: 'Finding unknown unit prices, planning travel time, and designing sturdy triangular roof trusses.', hi: 'अज्ञात कीमत निकालना, यात्रा समय जोड़ना और मजबूत त्रिभुजाकार पुल बनाना।', hinglish: 'Unknown price nikalna ya strong bridges mein triangle geometry.'},
    examples: [
      {
        problem: {en: 'Solve $3x - 4 = 11$.', hi: '$3x - 4 = 11$ हल करें।', hinglish: '$3x - 4 = 11$ solve karo.'},
        steps: [
          {en: 'Add $4$ to both sides to keep the scale balanced: $3x = 15$.', hi: 'दोनों तरफ $4$ जोड़ें: $3x = 15$।', hinglish: 'Dono side $4$ add karo: $3x = 15$.'},
          {en: 'Divide both sides by $3$: $x = 5$.', hi: 'दोनों तरफ $3$ से भाग दें: $x = 5$।', hinglish: 'Dono side $3$ se divide karo: $x = 5$.'},
        ],
        answer: '$x = 5$',
      },
    ],
    offlineNote: {en: 'Always verify by plugging your x back into the original equation!', hi: 'अपना उत्तर हमेशा मूल समीकरण में रखकर जाँच लें।', hinglish: 'Apna x original equation mein wapas daal kar check zaroor karo!'},
  },

  // CLASS 8
  {
    id: 'c8-linear-eq',
    level: 'Class 8',
    number: 1,
    title: {en: 'Linear Equations in One Variable', hi: 'एक चर वाले रैखिक समीकरण', hinglish: 'Linear Equations in One Variable'},
    summary: {en: 'Solve real word problems by turning sentences into clean algebraic balance equations.', hi: 'शब्द समस्याओं को आसान समीकरणों में बदलकर बिना उलझन हल करें।', hinglish: 'Word problems ko aasaan equations mein badal kar solve karo.'},
    prerequisites: ['c4-fractions', 'c7-simple-equations'],
    prerequisiteLabel: {en: 'Fractions & Simple Equations', hi: 'भिन्न और सरल समीकरण', hinglish: 'Fractions & Simple Equations'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: 'Standard Form', hi: 'मानक रूप', hinglish: 'Standard Form'}, latex: 'ax + b = c \\implies x = \\frac{c - b}{a}'},
    ],
    memoryTrick: {en: 'Peel like an onion: undo addition/subtraction FIRST, then undo multiplication/division!', hi: 'प्याज की परत की तरह खोलें: पहले जोड़/घटाव हटाएं, फिर गुणा/भाग!', hinglish: 'Onion peeling rule: pehle +/- hatao, phir ×/÷ hatao!'},
    realLifeUse: {en: 'Comparing mobile data plans, age puzzles, and calculating taxi fare with base + per-km charge.', hi: 'मोबाइल प्लान की तुलना, उम्र की पहेलियाँ और टैक्सी का किराया निकालना।', hinglish: 'Taxi fare (base + per km) ya mobile plans compare karna.'},
    examples: [
      {
        problem: {en: 'Solve $\\frac{x}{2} + 5 = 9$.', hi: '$\\frac{x}{2} + 5 = 9$ को हल करें।', hinglish: '$\\frac{x}{2} + 5 = 9$ solve karo.'},
        steps: [
          {en: 'Subtract $5$ from both sides: $\\frac{x}{2} = 4$.', hi: 'दोनों तरफ से $5$ घटाएं: $\\frac{x}{2} = 4$।', hinglish: 'Dono side se $5$ ghatao: $\\frac{x}{2} = 4$.'},
          {en: 'Multiply both sides by $2$: $x = 8$.', hi: 'दोनों तरफ $2$ से गुणा करें: $x = 8$।', hinglish: 'Dono side $2$ se multiply karo: $x = 8$.'},
        ],
        answer: '$x = 8$',
      },
    ],
    offlineNote: {en: 'When variables appear on both sides, gather all x terms on the left and plain numbers on the right.', hi: 'सभी x वाले पद एक तरफ और संख्याएँ दूसरी तरफ ले आएं।', hinglish: 'Saare x ek side aur plain numbers doosri side le aao.'},
  },
  {
    id: 'c8-algebraic-identities',
    level: 'Class 8',
    number: 2,
    title: {en: 'Algebraic Identities & Mensuration', hi: 'बीजीय सर्वसमिकाएँ और क्षेत्रमिति', hinglish: 'Algebraic Identities & Mensuration'},
    summary: {en: 'Visualize $(a+b)^2$ as a tiled square so you never forget the middle $2ab$ term again.', hi: '$(a+b)^2$ को एक वर्ग के टुकड़ों की तरह देखें ताकि बीच का $2ab$ कभी न भूलें।', hinglish: '$(a+b)^2$ ko visual square se samjho taaki $2ab$ kabhi miss na ho.'},
    prerequisites: ['c8-linear-eq'],
    prerequisiteLabel: {en: 'Linear Equations', hi: 'रैखिक समीकरण', hinglish: 'Linear Equations'},
    visualTool: 'geometry_angles',
    formulas: [
      {label: {en: 'Square of Sum', hi: 'योग का वर्ग', hinglish: 'Square of Sum'}, latex: '(a + b)^2 = a^2 + 2ab + b^2'},
      {label: {en: 'Difference of Squares', hi: 'वर्गों का अंतर', hinglish: 'Difference of Squares'}, latex: 'a^2 - b^2 = (a - b)(a + b)'},
    ],
    memoryTrick: {en: 'Remember $2ab$ as the “two friendship rectangles” connecting the $a^2$ and $b^2$ squares!', hi: '$2ab$ को $a^2$ और $b^2$ को जोड़ने वाले दो बराबर आयतों के रूप में याद रखें!', hinglish: '$2ab$ matlab do friendship rectangles jo $a^2$ aur $b^2$ ko jodte hain!'},
    realLifeUse: {en: 'Fast mental squaring like $103^2 = (100+3)^2 = 10000 + 600 + 9 = 10609$!', hi: 'बिना कैलकुलेटर $103^2 = (100+3)^2 = 10609$ तुरंत निकालना!', hinglish: 'Mental math magic: $103^2 = (100+3)^2 = 10609$ seconds mein!'},
    examples: [
      {
        problem: {en: 'Compute $51^2 - 49^2$ in two seconds.', hi: '$51^2 - 49^2$ को दो सेकंड में हल करें।', hinglish: '$51^2 - 49^2$ do second mein solve karo.'},
        steps: [
          {en: 'Use $a^2 - b^2 = (a - b)(a + b)$ with $a=51, b=49$.', hi: '$a^2 - b^2 = (a - b)(a + b)$ लगाएं।', hinglish: '$a^2 - b^2 = (a - b)(a + b)$ lagao.'},
          {en: '$(51 - 49)(51 + 49) = 2 \\times 100 = 200$.', hi: '$(51 - 49)(51 + 49) = 2 \\times 100 = 200$।', hinglish: '$(51 - 49)(51 + 49) = 2 \\times 100 = 200$.'},
        ],
        answer: '$200$',
      },
    ],
    offlineNote: {en: 'Never write (a+b)² = a² + b² — always include the 2ab bridge!', hi: '(a+b)² में 2ab लिखना कभी न भूलें।', hinglish: '(a+b)² mein 2ab kabhi mat bhoolna!'},
  },

  // CLASS 9 & 10
  {
    id: 'c9-coordinate-lines',
    level: 'Class 9',
    number: 1,
    title: {en: 'Coordinate Geometry & Linear Graphs', hi: 'निर्देशांक ज्यामिति और रैखिक ग्राफ', hinglish: 'Coordinate Geometry & Graphs'},
    summary: {en: 'Read $(x, y)$ coordinates like a city street map and watch equations draw straight lines.', hi: '$(x, y)$ को शहर के नक्शे की तरह पढ़ें और समीकरणों को सीधी रेखा बनते देखें।', hinglish: '$(x, y)$ ko GPS map ki tarah samjho aur equations ko lines bante dekho.'},
    prerequisites: ['c8-linear-eq'],
    prerequisiteLabel: {en: 'Linear Equations', hi: 'रैखिक समीकरण', hinglish: 'Linear Equations'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: 'Slope-Intercept Line', hi: 'रेखा का समीकरण', hinglish: 'Slope-Intercept Line'}, latex: 'y = mx + c'},
      {label: {en: 'Distance Formula', hi: 'दूरी सूत्र', hinglish: 'Distance Formula'}, latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'},
    ],
    memoryTrick: {en: 'Walk across the lobby first ($x$), then take the lift up or down ($y$)!', hi: 'पहले फर्श पर दाएँ-बाएँ चलें ($x$), फिर लिफ्ट से ऊपर-नीचे जाएं ($y$)!', hinglish: 'Pehle hall mein left/right chalo ($x$), phir lift se up/down jao ($y$)!'},
    realLifeUse: {en: 'Google Maps GPS coordinates, video game movement, and charting cricket run-rate graphs.', hi: 'जीपीएस नक्शे, वीडियो गेम ग्राफिक्स और क्रिकेट रन-रेट ग्राफ।', hinglish: 'GPS maps, cricket run-rate graphs aur game graphics.'},
    examples: [
      {
        problem: {en: 'Find where $y = 2x + 1$ crosses the y-axis.', hi: 'रेखा $y = 2x + 1$ y-अक्ष को कहाँ काटती है?', hinglish: '$y = 2x + 1$ y-axis ko kahan cut karti hai?'},
        steps: [
          {en: 'Every point on the y-axis has $x = 0$.', hi: 'y-अक्ष पर हमेशा $x = 0$ होता है।', hinglish: 'y-axis par hamesha $x = 0$ hota hai.'},
          {en: 'Put $x = 0 \\implies y = 2(0) + 1 = 1$, so point is $(0, 1)$.', hi: '$x = 0$ रखने पर $y = 1$, अतः बिंदु $(0, 1)$।', hinglish: '$x = 0$ rakho $\\implies y = 1$, point $(0, 1)$.'},
        ],
        answer: '$(0, 1)$',
      },
    ],
    offlineNote: {en: 'In y = mx + c, m is the steepness (slope) and c is where the line touches the y-axis.', hi: 'y = mx + c में m ढाल (slope) है और c y-अक्ष का कटान बिंदु।', hinglish: 'y = mx + c mein m slope (steepness) hai aur c y-intercept.'},
  },
  {
    id: 'c10-quadratics-trig',
    level: 'Class 10',
    number: 1,
    title: {en: 'Quadratic Equations & Trigonometry', hi: 'द्विघात समीकरण और त्रिकोणमिति', hinglish: 'Quadratic Equations & Trigonometry'},
    summary: {en: 'Master CBSE Class 10 Boards favourites: parabola roots, discriminant, and right-triangle trig ratios.', hi: 'कक्षा 10 बोर्ड के सबसे महत्वपूर्ण विषय: द्विघात सूत्र, विविक्तकर और त्रिकोणमिति अनुपात।', hinglish: 'Class 10 Boards ke favourites: quadratic formula, parabola aur trigonometry ratios.'},
    prerequisites: ['c8-algebraic-identities', 'c9-coordinate-lines'],
    prerequisiteLabel: {en: 'Identities & Graphs', hi: 'सर्वसमिकाएँ और ग्राफ', hinglish: 'Identities & Graphs'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: 'Quadratic Formula', hi: 'द्विघात सूत्र (श्रीधराचार्य)', hinglish: 'Quadratic Formula'}, latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}'},
      {label: {en: 'Pythagorean Identity', hi: 'त्रिकोणमिति सर्वसमिका', hinglish: 'Trig Identity'}, latex: '\\sin^2\\theta + \\cos^2\\theta = 1'},
    ],
    memoryTrick: {en: 'Pandit Badri Prasad / Har Har Bole → $\\sin = \\frac{P}{H},\\; \\cos = \\frac{B}{H},\\; \\tan = \\frac{P}{B}$!', hi: 'लाल / कका (LAL/KKA) या पंडित बद्री प्रसाद / हर हर बोले से sin, cos, tan कभी न भूलें!', hinglish: 'Pandit Badri Prasad / Har Har Bole → sin = P/H, cos = B/H, tan = P/B!'},
    realLifeUse: {en: 'Measuring the height of Qutub Minar from its shadow, or predicting a cricket ball’s parabolic arc.', hi: 'परछाई से मीनार की ऊँचाई नापना या क्रिकेट गेंद के परवलय पथ को समझना।', hinglish: 'Shadow se building ki height nikalna ya cricket six ka parabolic path.'},
    examples: [
      {
        problem: {en: 'Find the roots of $x^2 - 5x + 6 = 0$.', hi: '$x^2 - 5x + 6 = 0$ के मूल ज्ञात करें।', hinglish: '$x^2 - 5x + 6 = 0$ ke roots nikalo.'},
        steps: [
          {en: 'Find two numbers whose sum is $-5$ and product is $+6$: they are $-2$ and $-3$.', hi: 'ऐसी दो संख्याएँ जिनका योग $-5$ और गुणनफल $+6$ हो: $-2$ और $-3$।', hinglish: 'Do numbers jinka sum $-5$ aur product $+6$ ho: $-2$ aur $-3$.'},
          {en: 'Factor as $(x - 2)(x - 3) = 0 \\implies x = 2$ or $x = 3$.', hi: '$(x - 2)(x - 3) = 0 \\implies x = 2$ या $x = 3$।', hinglish: '$(x - 2)(x - 3) = 0 \\implies x = 2$ ya $x = 3$.'},
        ],
        answer: '$x = 2,\\; 3$',
      },
    ],
    offlineNote: {en: 'Discriminant D = b² - 4ac: D > 0 means 2 distinct real roots, D = 0 means equal roots, D < 0 means no real roots.', hi: 'D > 0: दो अलग वास्तविक मूल, D = 0: बराबर मूल, D < 0: कोई वास्तविक मूल नहीं।', hinglish: 'D > 0: 2 real roots, D = 0: equal roots, D < 0: no real roots.'},
  },

  // CLASS 11 & 12
  {
    id: 'c11-limits-derivatives',
    level: 'Class 11',
    number: 1,
    title: {en: 'Functions, Limits & First Derivatives', hi: 'फलन, सीमा (Limits) और अवकलन', hinglish: 'Functions, Limits & Derivatives'},
    summary: {en: 'See derivatives not as scary formulas, but simply as the speedometer reading of a curve at one instant.', hi: 'अवकलन को कठिन सूत्र नहीं, बल्कि किसी क्षण पर ग्राफ की ढाल (स्पीडोमीटर) के रूप में समझें।', hinglish: 'Derivative ko darr nahi, car ke speedometer ki tarah instantaneous slope samjho.'},
    prerequisites: ['c10-quadratics-trig'],
    prerequisiteLabel: {en: 'Quadratics & Trigonometry', hi: 'द्विघात और त्रिकोणमिति', hinglish: 'Quadratics & Trig'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: 'Power Rule', hi: 'घात नियम', hinglish: 'Power Rule'}, latex: '\\frac{d}{dx}(x^n) = n x^{n-1}'},
      {label: {en: 'Standard Limit', hi: 'मानक सीमा', hinglish: 'Standard Limit'}, latex: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1'},
    ],
    memoryTrick: {en: 'Power Rule in 3 words: “Bring power down, subtract 1 from the crown!”', hi: 'घात नियम: “घात को आगे लाओ, ऊपर से 1 घटाओ!”', hinglish: 'Power Rule trick: “Power neeche lao, upar se 1 ghatao!”'},
    realLifeUse: {en: 'Instantaneous vehicle speed, marginal profit in economics, and finding peak height of rockets.', hi: 'वाहन की तात्कालिक गति, लाभ अधिकतम करना और रॉकेट की अधिकतम ऊँचाई।', hinglish: 'Car speed, business profit maximize karna aur physics velocity.'},
    examples: [
      {
        problem: {en: 'Differentiate $f(x) = 3x^2 + 4x - 7$.', hi: '$f(x) = 3x^2 + 4x - 7$ का अवकलन करें।', hinglish: '$f(x) = 3x^2 + 4x - 7$ ka derivative nikalo.'},
        steps: [
          {en: 'Apply power rule term by term: $\\frac{d}{dx}(3x^2) = 6x$, $\\frac{d}{dx}(4x) = 4$.', hi: 'प्रत्येक पद पर घात नियम लगाएं: $3x^2 \\to 6x$, $4x \\to 4$।', hinglish: 'Har term par power rule: $3x^2 \\to 6x$, $4x \\to 4$.'},
          {en: 'Constant $-7$ never changes, so its rate of change is $0$.', hi: 'स्थिरांक $-7$ का अवकलन $0$ होता है।', hinglish: 'Constant $-7$ change nahi hota, so derivative $0$.'},
        ],
        answer: "$f'(x) = 6x + 4$",
      },
    ],
    offlineNote: {en: 'Derivative = slope of tangent = instantaneous rate of change.', hi: 'अवकलन = स्पर्श रेखा की ढाल = तात्कालिक परिवर्तन की दर।', hinglish: 'Derivative = tangent slope = instantaneous rate of change.'},
  },
  {
    id: 'c12-integrals-vectors',
    level: 'Class 12',
    number: 1,
    title: {en: 'Integration, Area Under Curves & Matrices', hi: 'समाकलन, वक्र का क्षेत्रफल और आव्यूह', hinglish: 'Integration & Matrices'},
    summary: {en: 'Integration is simply gluing infinitely thin vertical ribbons together to find exact area.', hi: 'समाकलन को वक्र के नीचे पतली पट्टियों को जोड़कर कुल क्षेत्रफल निकालने की कला समझें।', hinglish: 'Integration matlab curve ke neeche patli strips ko jod kar total area nikalna.'},
    prerequisites: ['c11-limits-derivatives'],
    prerequisiteLabel: {en: 'Derivatives', hi: 'अवकलन', hinglish: 'Derivatives'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: 'Power Integral', hi: 'समाकलन घात नियम', hinglish: 'Power Integral'}, latex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C\\;(n \\ne -1)'},
      {label: {en: 'Definite Integral', hi: 'निश्चित समाकलन', hinglish: 'Definite Integral'}, latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)'},
    ],
    memoryTrick: {en: 'Integration is the reverse gear of differentiation: “Add 1 to power, divide by the new tower — and never forget $+C$!”', hi: 'समाकलन अवकलन का उल्टा है: “घात में 1 जोड़ो, नई घात से भाग दो, और $+C$ ज़रूर जोड़ो!”', hinglish: 'Reverse gear of derivative: “Power + 1, usi se divide, aur +C mat bhoolna!”'},
    realLifeUse: {en: 'Total distance travelled from a varying speed graph, water tank volume, and 3D computer graphics.', hi: 'बदलती गति से कुल दूरी निकालना और 3D ग्राफिक्स।', hinglish: 'Varying speed se total distance aur engineering area calculations.'},
    examples: [
      {
        problem: {en: 'Evaluate $\\int_0^2 3x^2\\,dx$.', hi: '$\\int_0^2 3x^2\\,dx$ का मान ज्ञात करें।', hinglish: '$\\int_0^2 3x^2\\,dx$ evaluate karo.'},
        steps: [
          {en: 'Antiderivative of $3x^2$ is $3 \\cdot \\frac{x^3}{3} = x^3$.', hi: '$3x^2$ का समाकलन $x^3$ है।', hinglish: '$3x^2$ ka integral $x^3$ hai.'},
          {en: 'Plug limits $2$ and $0$: $2^3 - 0^3 = 8$.', hi: 'सीमाएं रखें: $2^3 - 0^3 = 8$।', hinglish: 'Limits lagao: $2^3 - 0^3 = 8$.'},
        ],
        answer: '$8$',
      },
    ],
    offlineNote: {en: 'Use LIATE (Log, Inverse trig, Algebraic, Trig, Exponential) when choosing u in Integration by Parts.', hi: 'खंडशः समाकलन में u चुनने के लिए ILATE नियम याद रखें।', hinglish: 'Integration by parts ke liye ILATE rule yaad rakho.'},
  },

  // JEE / NEET / OLYMPIAD
  {
    id: 'jee-calculus-conics',
    level: 'JEE',
    number: 1,
    title: {en: 'JEE Calculus, Conics & Maxima–Minima', hi: 'JEE कलन, शांकव और उच्चिष्ठ-निम्निष्ठ', hinglish: 'JEE Calculus & Conics'},
    summary: {en: 'Build deep visual intuition for JEE Main & Advanced optimization, definite integral properties, and conic symmetry.', hi: 'JEE Main व Advanced के लिए उच्चिष्ठ-निम्निष्ठ, किंग्स प्रॉपर्टी और परवलय की गहराई समझें।', hinglish: 'JEE Main & Advanced ke King property, maxima-minima aur conic tricks.'},
    prerequisites: ['c11-limits-derivatives', 'c12-integrals-vectors'],
    prerequisiteLabel: {en: 'Class 11–12 Calculus', hi: 'कक्षा 11–12 कलन', hinglish: 'Class 11–12 Calculus'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: "King's Property", hi: 'किंग्स गुणधर्म', hinglish: "King's Property"}, latex: '\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx'},
      {label: {en: 'AM–GM Inequality', hi: 'AM–GM असमानता', hinglish: 'AM–GM Inequality'}, latex: '\\frac{a + b}{2} \\ge \\sqrt{ab}\\quad(a,b > 0)'},
    ],
    memoryTrick: {en: 'When an integral looks intimidating with symmetric limits $[a, b]$, try King’s Property FIRST — half of JEE integrals collapse in 2 lines!', hi: 'कठिन निश्चित समाकलन में सबसे पहले King’s Property $f(a+b-x)$ आज़माएं!', hinglish: 'Tricky definite integral dikhe toh sabse pehle King’s Property lagao!'},
    realLifeUse: {en: 'Satellite dish parabolic reflectors, aerospace trajectory optimization, and signal processing.', hi: 'सैटेलाइट डिश, अंतरिक्ष यान प्रक्षेप पथ और सिग्नल प्रोसेसिंग।', hinglish: 'Satellite dishes (parabola) aur engineering optimization.'},
    examples: [
      {
        problem: {en: 'Find minimum value of $x + \\frac{4}{x}$ for $x > 0$.', hi: '$x > 0$ के लिए $x + \\frac{4}{x}$ का न्यूनतम मान ज्ञात करें।', hinglish: '$x > 0$ ke liye $x + \\frac{4}{x}$ ki minimum value nikalo.'},
        steps: [
          {en: 'Apply AM $\\ge$ GM to $x$ and $\\frac{4}{x}$: $\\frac{x + 4/x}{2} \\ge \\sqrt{x \\cdot \\frac{4}{x}} = 2$.', hi: 'AM $\\ge$ GM लगाएं: $\\frac{x + 4/x}{2} \\ge \\sqrt{4} = 2$।', hinglish: 'AM $\\ge$ GM lagao: $\\frac{x + 4/x}{2} \\ge \\sqrt{4} = 2$.'},
          {en: 'Multiply by $2$: $x + \\frac{4}{x} \\ge 4$ (achieved at $x = 2$).', hi: '$2$ से गुणा करें: न्यूनतम मान $= 4$ ($x = 2$ पर)।', hinglish: '2 se multiply karo: minimum value $= 4$ at $x = 2$.'},
        ],
        answer: '$4$',
      },
    ],
    offlineNote: {en: 'Check symmetry (even/odd function) before integrating from -a to +a!', hi: '-a से +a के समाकलन में सम/विषम फलन ज़रूर जांचें।', hinglish: '-a se +a integral mein even/odd check karna mat bhoolna!'},
  },
  {
    id: 'neet-basic-maths',
    level: 'NEET',
    number: 1,
    title: {en: 'NEET Essential Maths for Physics & Chemistry', hi: 'NEET भौतिकी व रसायन के लिए आवश्यक गणित', hinglish: 'NEET Physics & Chemistry Maths'},
    summary: {en: 'Fear-free toolkit for Biology students: logarithms (pH), small-angle trig, vectors, graphs, and basic calculus.', hi: 'बायोलॉजी छात्रों के लिए बिना डर का गणित टूलकिट: लॉग (pH), वेक्टर, ग्राफ और बुनियादी कलन।', hinglish: 'Bio students ke liye zero-fear maths toolkit: pH logs, vectors, slope & area.'},
    prerequisites: ['c9-coordinate-lines', 'c10-quadratics-trig'],
    prerequisiteLabel: {en: 'Graphs & Trigonometry', hi: 'ग्राफ और त्रिकोणमिति', hinglish: 'Graphs & Trig'},
    visualTool: 'graph_plotter',
    formulas: [
      {label: {en: 'Log Product Rule (pH)', hi: 'लॉग गुणन नियम (pH)', hinglish: 'Log Rule (pH)'}, latex: '\\log(ab) = \\log a + \\log b,\\quad \\text{pH} = -\\log_{10}[H^+]'},
      {label: {en: 'Physics Slope & Area', hi: 'भौतिकी में ढाल व क्षेत्रफल', hinglish: 'Physics Slope & Area'}, latex: 'v = \\frac{dx}{dt},\\quad \\Delta x = \\int v\\,dt'},
    ],
    memoryTrick: {en: 'Memorise just 3 logs for NEET Chemistry: $\\log 2 \\approx 0.30$, $\\log 3 \\approx 0.48$, $\\log 5 \\approx 0.70$ — they unlock almost every pH question!', hi: 'बस 3 मान याद रखें: $\\log 2 \\approx 0.30$, $\\log 3 \\approx 0.48$, $\\log 5 \\approx 0.70$ — लगभग हर pH सवाल हल हो जाएगा!', hinglish: 'Bas 3 logs yaad rakho: log 2 = 0.30, log 3 = 0.48, log 5 = 0.70 — pH questions easy ho jayenge!'},
    realLifeUse: {en: 'Calculating blood pH, radioactive decay half-life, and reading ECG / motion graphs.', hi: 'रक्त का pH, रेडियोधर्मी अर्ध-आयु और गति ग्राफ पढ़ना।', hinglish: 'Blood pH, medicine decay half-life aur physics velocity graphs.'},
    examples: [
      {
        problem: {en: 'Find pH if $[H^+] = 2 \\times 10^{-4}\\text{ M}$ (given $\\log 2 = 0.30$).', hi: 'यदि $[H^+] = 2 \\times 10^{-4}\\text{ M}$ हो तो pH निकालें ($\\log 2 = 0.30$)।', hinglish: '$[H^+] = 2 \\times 10^{-4}\\text{ M}$ ho toh pH nikalo ($\\log 2 = 0.30$).'},
        steps: [
          {en: '$\\text{pH} = -\\log(2 \\times 10^{-4}) = -(\\log 2 - 4) = 4 - \\log 2$.', hi: '$\\text{pH} = 4 - \\log 2$।', hinglish: 'Shortcut: $a \\times 10^{-n}$ ka pH $= n - \\log a = 4 - \\log 2$.'},
          {en: '$4 - 0.30 = 3.70$.', hi: '$4 - 0.30 = 3.70$।', hinglish: '$4 - 0.30 = 3.70$.'},
        ],
        answer: '$\\text{pH} = 3.70$',
      },
    ],
    offlineNote: {en: 'NEET Physics shortcut: Area under v–t graph = Displacement; Slope of v–t graph = Acceleration.', hi: 'v–t ग्राफ का क्षेत्रफल = विस्थापन; v–t ग्राफ की ढाल = त्वरण।', hinglish: 'v–t graph ka area = displacement; slope = acceleration.'},
  },
  {
    id: 'olympiad-patterns-logic',
    level: 'Olympiad',
    number: 1,
    title: {en: 'Number Theory, Parity & Pigeonhole Joy', hi: 'संख्या सिद्धांत, सम-विषम तर्क और पहेलियाँ', hinglish: 'Number Theory & Olympiad Logic'},
    summary: {en: 'Solve clever Olympiad puzzles using clean reasoning, parity, divisibility patterns, and counting elegance.', hi: 'बिना भारी सूत्रों के सम-विषम तर्क, विभाज्यता और पैटर्न से ओलंपियाड पहेलियाँ सुलझाएं।', hinglish: 'Heavy formulas ke bina pure logic aur patterns se Olympiad puzzles solve karo.'},
    prerequisites: ['c6-integers-ratios', 'c8-algebraic-identities'],
    prerequisiteLabel: {en: 'Integers & Identities', hi: 'पूर्णांक और सर्वसमिकाएँ', hinglish: 'Integers & Identities'},
    visualTool: 'number_line',
    formulas: [
      {label: {en: 'Sum of First n Naturals', hi: 'प्रथम n प्राकृत संख्याओं का योग', hinglish: 'Sum of First n Numbers'}, latex: '1 + 2 + \\dots + n = \\frac{n(n+1)}{2}'},
    ],
    memoryTrick: {en: 'Gauss’s pairing trick: pair the first and last number — every pair adds to the exact same sum!', hi: 'गाउस की ट्रिक: पहली और आखिरी संख्या की जोड़ी बनाएं — हर जोड़ी का योग बराबर आता है!', hinglish: 'Gauss trick: first + last pair banao — har pair ka sum same aata hai!'},
    realLifeUse: {en: 'Cryptography, secure digital passwords, tournament scheduling, and computer algorithms.', hi: 'साइबर सुरक्षा, पासवर्ड एन्क्रिप्शन और टूर्नामेंट शेड्यूलिंग।', hinglish: 'Cybersecurity, tournament fixtures aur algorithm design.'},
    examples: [
      {
        problem: {en: 'Find the sum $1 + 2 + 3 + \\dots + 50$ mentally.', hi: '$1 + 2 + 3 + \\dots + 50$ का योग निकालें।', hinglish: '$1 + 2 + 3 + \\dots + 50$ ka sum nikalo.'},
        steps: [
          {en: 'Pair $(1+50), (2+49), \\dots, (25+26)$: each pair sums to $51$.', hi: '$(1+50), (2+49), \\dots$: कुल $25$ जोड़ियाँ, हर एक का योग $51$।', hinglish: '25 pairs bante hain, aur har pair ka sum $51$ hai.'},
          {en: '$25 \\times 51 = 1275$.', hi: '$25 \\times 51 = 1275$।', hinglish: '$25 \\times 51 = 1275$.'},
        ],
        answer: '$1275$',
      },
    ],
    offlineNote: {en: 'Pigeonhole Principle: If 13 people are in a room, at least 2 must share the same birth month!', hi: 'यदि कमरे में 13 लोग हैं, तो कम से कम 2 का जन्म एक ही महीने में होगा!', hinglish: '13 log ek room mein hon toh kam se kam 2 ka birth month same hoga!'},
  },
];

export function getChaptersForLevel(level: MathLevel): Chapter[] {
  const direct = CHAPTERS.filter((c) => c.level === level);
  if (direct.length > 0) return direct;
  return CHAPTERS.slice(0, 3);
}

export function getChapterById(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export const PLACEMENT_QUESTIONS: Array<{
  id: string;
  topic: string;
  targetLevel: MathLevel;
  question: {en: string; hi: string; hinglish: string};
  options: string[];
  correctIndex: number;
}> = [
  {
    id: 'pl-1',
    topic: 'Mental Addition',
    targetLevel: 'Class 3',
    question: {
      en: 'You buy a notebook for ₹35 and a pen for ₹17. What is the total?',
      hi: 'आपने ₹35 की कॉपी और ₹17 का पेन खरीदा। कुल कितने रुपये हुए?',
      hinglish: 'Aapne ₹35 ki copy aur ₹17 ka pen liya. Total kitna hua?',
    },
    options: ['₹42', '₹52', '₹53', '₹62'],
    correctIndex: 1,
  },
  {
    id: 'pl-2',
    topic: 'Fractions',
    targetLevel: 'Class 5',
    question: {
      en: 'Which fraction is larger: $\\frac{1}{3}$ or $\\frac{1}{5}$?',
      hi: 'कौन सा भिन्न बड़ा है: $\\frac{1}{3}$ या $\\frac{1}{5}$?',
      hinglish: 'Kaunsa fraction bada hai: $\\frac{1}{3}$ ya $\\frac{1}{5}$?',
    },
    options: ['$\\frac{1}{3}$', '$\\frac{1}{5}$', 'Both are equal', 'Cannot tell'],
    correctIndex: 0,
  },
  {
    id: 'pl-3',
    topic: 'Integers',
    targetLevel: 'Class 7',
    question: {
      en: 'What is $(-6) + 10$?',
      hi: '$(-6) + 10$ का मान क्या है?',
      hinglish: '$(-6) + 10$ kitna hota hai?',
    },
    options: ['$-16$', '$-4$', '$4$', '$16$'],
    correctIndex: 2,
  },
  {
    id: 'pl-4',
    topic: 'Linear Equations',
    targetLevel: 'Class 8',
    question: {
      en: 'If $2x + 5 = 17$, what is $x$?',
      hi: 'यदि $2x + 5 = 17$ है, तो $x$ का मान क्या होगा?',
      hinglish: 'Agar $2x + 5 = 17$ hai, toh $x$ kya hoga?',
    },
    options: ['$5$', '$6$', '$7$', '$11$'],
    correctIndex: 1,
  },
  {
    id: 'pl-5',
    topic: 'Quadratics & Trigonometry',
    targetLevel: 'Class 10',
    question: {
      en: 'What is the value of $\\sin^2(30^\\circ) + \\cos^2(30^\\circ)$?',
      hi: '$\\sin^2(30^\\circ) + \\cos^2(30^\\circ)$ का मान क्या है?',
      hinglish: '$\\sin^2(30^\\circ) + \\cos^2(30^\\circ)$ ki value kya hoti hai?',
    },
    options: ['$0$', '$\\frac{1}{2}$', '$1$', '$2$'],
    correctIndex: 2,
  },
  {
    id: 'pl-6',
    topic: 'Calculus & JEE',
    targetLevel: 'Class 12',
    question: {
      en: 'What is the derivative $\\frac{d}{dx}(x^3 + 2x)$?',
      hi: '$x^3 + 2x$ का अवकलज $\\frac{d}{dx}(x^3 + 2x)$ क्या है?',
      hinglish: '$x^3 + 2x$ ka derivative $\\frac{d}{dx}(x^3 + 2x)$ kya hoga?',
    },
    options: ['$3x^2 + 2$', '$x^2 + 2$', '$3x^2 + 2x$', '$3x + 2$'],
    correctIndex: 0,
  },
];

export const CURATED_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'q-frac-1',
    level: 'Class 4',
    chapterId: 'c4-fractions',
    topic: 'Fractions',
    difficulty: 'easy',
    examStyle: 'Friendly',
    question: {
      en: 'Rohan cuts a paratha into $4$ equal parts and eats $3$ of them. What fraction is left?',
      hi: 'रोहन एक पराठे को $4$ बराबर भागों में काटता है और $3$ खा लेता है। कितना भाग बचा?',
      hinglish: 'Rohan ne paratha $4$ equal parts mein kaata aur $3$ kha liye. Kitna fraction bacha?',
    },
    options: ['$\\frac{3}{4}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{2}{4}$'],
    correctIndex: 1,
    hint: {
      en: 'Count how many slices remain out of the $4$ total slices.',
      hi: 'गिनें कि कुल $4$ टुकड़ों में से कितने टुकड़े प्लेट में बचे हैं।',
      hinglish: 'Count karo $4$ total slices mein se kitne slices bache hain.',
    },
    explanation: {
      en: 'Out of $4$ equal parts, $3$ were eaten, leaving $4 - 3 = 1$ part. So $\\frac{1}{4}$ of the paratha is left.',
      hi: 'कुल $4$ भागों में से $3$ खाने के बाद $1$ भाग बचा, यानी $\\frac{1}{4}$।',
      hinglish: '$4$ mein se $3$ khaye, toh $1$ slice bacha — yaani $\\frac{1}{4}$.',
    },
  },
  {
    id: 'q-int-1',
    level: 'Class 6',
    chapterId: 'c6-integers-ratios',
    topic: 'Integers',
    difficulty: 'easy',
    examStyle: 'Boards',
    question: {
      en: 'Morning temperature in Manali was $-3^\\circ\\text{C}$. By noon it rose by $8^\\circ\\text{C}$. What is the noon temperature?',
      hi: 'मनाली में सुबह तापमान $-3^\\circ\\text{C}$ था। दोपहर तक यह $8^\\circ\\text{C}$ बढ़ गया। दोपहर का तापमान क्या है?',
      hinglish: 'Manali mein morning temperature $-3^\\circ\\text{C}$ tha. Noon tak $8^\\circ\\text{C}$ badh gaya. Naya temperature kya hai?',
    },
    options: ['$-11^\\circ\\text{C}$', '$5^\\circ\\text{C}$', '$11^\\circ\\text{C}$', '$-5^\\circ\\text{C}$'],
    correctIndex: 1,
    hint: {
      en: 'Start at $-3$ on the number line and walk $8$ steps right.',
      hi: 'संख्या रेखा पर $-3$ से $8$ कदम दाएँ चलें।',
      hinglish: 'Number line par $-3$ se $8$ steps right chalo.',
    },
    explanation: {
      en: '$-3 + 8$: walking $3$ steps reaches $0$, and the remaining $5$ steps take you to $+5^\\circ\\text{C}$.',
      hi: '$-3$ से $3$ कदम बढ़ने पर $0$ और अगले $5$ कदम पर $+5^\\circ\\text{C}$ आता है।',
      hinglish: '$-3 + 3 = 0$, phir $+5$ aur badha — answer $+5^\\circ\\text{C}$.',
    },
  },
  {
    id: 'q-lin-1',
    level: 'Class 8',
    chapterId: 'c8-linear-eq',
    topic: 'Linear Equations',
    difficulty: 'medium',
    examStyle: 'Boards',
    question: {
      en: 'Solve for $x$: $3(x - 2) = 15$.',
      hi: '$x$ का मान निकालें: $3(x - 2) = 15$।',
      hinglish: '$x$ ki value nikalo: $3(x - 2) = 15$.',
    },
    options: ['$x = 5$', '$x = 7$', '$x = 3$', '$x = 9$'],
    correctIndex: 1,
    hint: {
      en: 'Divide both sides by $3$ first to free the bracket!',
      hi: 'पहले दोनों तरफ $3$ से भाग दें ताकि कोष्ठक खुल जाए।',
      hinglish: 'Pehle dono side $3$ se divide karo taaki bracket free ho jaye!',
    },
    explanation: {
      en: 'Dividing both sides by $3$ gives $x - 2 = 5$. Adding $2$ to both sides gives $x = 7$. Check: $3(7 - 2) = 15$.',
      hi: '$3$ से भाग देने पर $x - 2 = 5$ मिलता है। $2$ जोड़ने पर $x = 7$।',
      hinglish: '$3$ se divide karke $x - 2 = 5$ mila. Dono side $+2$ kiya, so $x = 7$.',
    },
  },
  {
    id: 'q-quad-1',
    level: 'Class 10',
    chapterId: 'c10-quadratics-trig',
    topic: 'Quadratic Equations',
    difficulty: 'medium',
    examStyle: 'Boards',
    question: {
      en: 'What is the sum of the roots of $2x^2 - 10x + 7 = 0$?',
      hi: '$2x^2 - 10x + 7 = 0$ के मूलों का योग क्या होगा?',
      hinglish: '$2x^2 - 10x + 7 = 0$ ke roots ka sum kya hoga?',
    },
    options: ['$-5$', '$5$', '$\\frac{7}{2}$', '$10$'],
    correctIndex: 1,
    hint: {
      en: 'Remember Vieta’s friendly shortcut: sum of roots $= -\\frac{b}{a}$.',
      hi: 'मूलों का योग $= -\\frac{b}{a}$ सूत्र का उपयोग करें।',
      hinglish: 'Shortcut yaad karo: sum of roots $= -\\frac{b}{a}$.',
    },
    explanation: {
      en: 'Here $a = 2, b = -10$. So sum of roots $= -\\frac{-10}{2} = 5$.',
      hi: 'यहाँ $a = 2, b = -10$, इसलिए मूलों का योग $= -\\frac{-10}{2} = 5$।',
      hinglish: 'Yahan $a = 2, b = -10$. Toh sum $= -(-10)/2 = 5$.',
    },
  },
  {
    id: 'q-neet-1',
    level: 'NEET',
    chapterId: 'neet-basic-maths',
    topic: 'NEET Basic Maths',
    difficulty: 'medium',
    examStyle: 'NEET',
    question: {
      en: 'A particle moves with velocity $v(t) = 4t\\;\\text{m/s}$. What is its displacement from $t = 0$ to $t = 3\\text{ s}$?',
      hi: 'एक कण का वेग $v(t) = 4t\\;\\text{m/s}$ है। $t = 0$ से $t = 3\\text{ s}$ तक उसका विस्थापन क्या होगा?',
      hinglish: 'Particle ki velocity $v(t) = 4t\\;\\text{m/s}$ hai. $t = 0$ se $t = 3\\text{ s}$ tak displacement kitna hoga?',
    },
    options: ['$12\\text{ m}$', '$18\\text{ m}$', '$24\\text{ m}$', '$36\\text{ m}$'],
    correctIndex: 1,
    hint: {
      en: 'Displacement is the area of the triangle under the $v$–$t$ line, or $\\int_0^3 4t\\,dt$.',
      hi: 'विस्थापन $= \\int_0^3 4t\\,dt$ (या $v$–$t$ त्रिभुज का क्षेत्रफल $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$)।',
      hinglish: 'Displacement = triangle area $\\frac{1}{2} \\times 3 \\times 12$ ya $\\int_0^3 4t\\,dt$.',
    },
    explanation: {
      en: 'At $t = 3$, $v = 12$. Area of triangle $= \\frac{1}{2} \\times 3 \\times 12 = 18\\text{ m}$. Using calculus: $[2t^2]_0^3 = 2(9) = 18\\text{ m}$.',
      hi: '$\\int_0^3 4t\\,dt = [2t^2]_0^3 = 2(9) = 18\\text{ m}$।',
      hinglish: 'Integral $[2t^2]_0^3 = 18\\text{ m}$. Triangle area se bhi bilkul $18\\text{ m}$!',
    },
  },
  {
    id: 'q-jee-1',
    level: 'JEE',
    chapterId: 'jee-calculus-conics',
    topic: 'JEE Calculus',
    difficulty: 'exam',
    examStyle: 'JEE Main',
    question: {
      en: 'Evaluate $I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$.',
      hi: '$I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$ का मान ज्ञात करें।',
      hinglish: '$I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$ ki value nikalo.',
    },
    options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{8}$', '$1$'],
    correctIndex: 1,
    hint: {
      en: 'Use King’s Property: replace $x$ with $\\frac{\\pi}{2} - x$, then add the two integrals!',
      hi: 'किंग्स प्रॉपर्टी लगाएं: $x$ को $\\frac{\\pi}{2} - x$ से बदलें और दोनों को जोड़ें।',
      hinglish: 'King’s Property lagao: $x \\to \\frac{\\pi}{2} - x$ karo aur dono $I$ add kar do!',
    },
    explanation: {
      en: 'Replacing $x$ by $\\frac{\\pi}{2}-x$ turns $\\sin x$ into $\\cos x$. Adding both gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.',
      hi: 'दोनों समाकलनों को जोड़ने पर $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$, अतः $I = \\frac{\\pi}{4}$।',
      hinglish: 'Dono add karne par numerator aur denominator same hokar $1$ ban jate hain: $2I = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.',
    },
  },
  {
    id: 'q-jee-adv-1',
    level: 'JEE',
    chapterId: 'jee-calculus-conics',
    topic: 'JEE Inequalities',
    difficulty: 'hard',
    examStyle: 'JEE Advanced',
    question: {
      en: 'For positive real numbers $a, b$, what is the minimum value of $(a + b)\\left(\\frac{1}{a} + \\frac{1}{b}\\right)$?',
      hi: 'धनात्मक वास्तविक संख्याओं $a, b$ के लिए $(a + b)\\left(\\frac{1}{a} + \\frac{1}{b}\\right)$ का न्यूनतम मान क्या है?',
      hinglish: 'Positive $a, b$ ke liye $(a + b)\\left(\\frac{1}{a} + \\frac{1}{b}\\right)$ ki minimum value kya hogi?',
    },
    options: ['$2$', '$3$', '$4$', '$1$'],
    correctIndex: 2,
    hint: {
      en: 'Expand the product to get $2 + \\frac{a}{b} + \\frac{b}{a}$, then use AM $\\ge$ GM!',
      hi: 'गुणा खोलने पर $2 + \\frac{a}{b} + \\frac{b}{a}$ मिलता है — अब AM $\\ge$ GM लगाएं।',
      hinglish: 'Expand karo: $2 + \\frac{a}{b} + \\frac{b}{a}$. Ab $\\frac{a}{b} + \\frac{b}{a} \\ge 2$!',
    },
    explanation: {
      en: '$(a+b)(\\frac{1}{a}+\\frac{1}{b}) = 2 + \\frac{a}{b} + \\frac{b}{a}$. By AM–GM, $\\frac{a}{b} + \\frac{b}{a} \\ge 2$, so the minimum is $2 + 2 = 4$ (when $a = b$).',
      hi: 'AM–GM से $\\frac{a}{b} + \\frac{b}{a} \\ge 2$, इसलिए न्यूनतम मान $2 + 2 = 4$ है।',
      hinglish: 'AM–GM se $\\frac{a}{b} + \\frac{b}{a} \\ge 2$, toh minimum value $2 + 2 = 4$.',
    },
  },
  {
    id: 'q-oly-1',
    level: 'Olympiad',
    chapterId: 'olympiad-patterns-logic',
    topic: 'Olympiad Logic',
    difficulty: 'hard',
    examStyle: 'Olympiad',
    question: {
      en: 'What is the last (units) digit of $7^{2025}$?',
      hi: '$7^{2025}$ का अंतिम (इकाई) अंक क्या होगा?',
      hinglish: '$7^{2025}$ ka last digit kya hoga?',
    },
    options: ['$1$', '$3$', '$7$', '$9$'],
    correctIndex: 2,
    hint: {
      en: 'Write the units digits of $7^1, 7^2, 7^3, 7^4, 7^5$ — spot the repeating cycle of 4!',
      hi: '$7^1, 7^2, 7^3, 7^4$ के इकाई अंक लिखें — हर 4 घात बाद चक्र दोहराता है!',
      hinglish: '$7^1=7, 7^2=49, 7^3=343, 7^4=2401$ — cycle of 4 dekho!',
    },
    explanation: {
      en: 'Units digits of powers of $7$ cycle every 4: $7, 9, 3, 1$. Since $2025 = 4 \\times 506 + 1$, remainder is $1$, so the units digit is $7$.',
      hi: '$7$ की घातों के इकाई अंक $7, 9, 3, 1$ के चक्र में चलते हैं। $2025 \\div 4$ का शेषफल $1$ है, अतः इकाई अंक $7$।',
      hinglish: 'Cycle hai $7, 9, 3, 1$. $2025$ ko $4$ se divide karne par remainder $1$ aata hai, so last digit $= 7$.',
    },
  },
];

export const DAILY_CHALLENGE: PracticeQuestion = {
  id: 'daily-challenge-today',
  level: 'Class 8',
  topic: 'Everyday Patterns',
  difficulty: 'medium',
  examStyle: 'Friendly',
  question: {
    en: 'A snail climbs $3\\text{ m}$ up a $10\\text{ m}$ well during the day and slips $2\\text{ m}$ down each night. On which day does it reach the top?',
    hi: 'एक घोंघा $10\\text{ m}$ गहरे कुएं में दिन में $3\\text{ m}$ चढ़ता है और रात में $2\\text{ m}$ फिसल जाता है। वह किस दिन ऊपर पहुँचेगा?',
    hinglish: 'Ek snail $10\\text{ m}$ well mein din mein $3\\text{ m}$ chadhta hai aur raat mein $2\\text{ m}$ phisal jata hai. Kis din woh top par pahuchega?',
  },
  options: ['Day 7', 'Day 8', 'Day 9', 'Day 10'],
  correctIndex: 1,
  hint: {
    en: 'Check where the snail is at the end of Day 7 — once it reaches the top on Day 8, it does not slip back!',
    hi: '7वें दिन के अंत में घोंघा $7\\text{ m}$ पर होगा। 8वें दिन सुबह $3\\text{ m}$ चढ़ते ही वह बाहर आ जाएगा!',
    hinglish: 'Day 7 ke end par snail $7\\text{ m}$ par hoga — Day 8 ko $+3\\text{ m}$ chadh kar bahar!',
  },
  explanation: {
    en: 'Each full day-night cycle nets $+1\\text{ m}$. After 7 days, the snail is at $7\\text{ m}$. On Day 8 morning, it climbs $3\\text{ m}$ to reach $10\\text{ m}$ and escapes!',
    hi: 'हर दिन-रात में कुल $1\\text{ m}$ प्रगति होती है। 7 दिन में $7\\text{ m}$, और 8वें दिन $3\\text{ m}$ चढ़कर $10\\text{ m}$ पूरा!',
    hinglish: 'Har din net $+1\\text{ m}$. 7 din mein $7\\text{ m}$, aur Day 8 ko $+3\\text{ m}$ karke $10\\text{ m}$ top par!',
  },
};

export const STORIES: StoryCard[] = [
  {
    id: 'story-ramanujan',
    category: 'inspiration',
    title: {
      en: 'Srinivasa Ramanujan: Curiosity Over Perfection',
      hi: 'श्रीनिवास रामानुजन: रटने से बड़ी जिज्ञासा',
      hinglish: 'Srinivasa Ramanujan: Curiosity Over Marks',
    },
    subtitle: {
      en: 'He failed non-maths college exams — yet changed world mathematics forever.',
      hi: 'कॉलेज परीक्षा में असफल होने के बाद भी विश्व गणित को नई दिशा दी।',
      hinglish: 'College exams mein fail hue, phir bhi duniya ka maths badal diya.',
    },
    body: {
      en: 'Growing up in Kumbakonam, Ramanujan did not have expensive tutors. He wrote on a slate with chalk, wiped it with his elbow, and asked playful “what if?” questions about numbers. Remember 1729 — the smallest number expressible as the sum of two cubes in two ways ($1^3 + 12^3 = 9^3 + 10^3$)!',
      hi: 'कुंभकोणम में पले-बढ़े रामानुजन के पास महंगी कोचिंग नहीं थी। वे स्लेट पर चॉक से संख्याओं के साथ खेलते और “अगर ऐसा हो तो क्या होगा?” पूछते थे। संख्या 1729 आज भी उनकी जिज्ञासा का प्रतीक है ($1^3 + 12^3 = 9^3 + 10^3$)।',
      hinglish: 'Ramanujan ke paas koi fancy coaching nahi thi. Woh slate par numbers ke saath khelte the aur “what if?” poochte the. 1729 ($1^3+12^3 = 9^3+10^3$) unki curiosity ka proof hai!',
    },
    takeaway: {
      en: 'You do not need to be “fast” at school tests to fall in love with patterns.',
      hi: 'गणित से दोस्ती करने के लिए तेज़ रफ्तार नहीं, बस शांत जिज्ञासा चाहिए।',
      hinglish: 'Maths seekhne ke liye speed nahi, bas shant curiosity chahiye.',
    },
    image: STORY_INSPIRATION_IMAGE_URL,
  },
  {
    id: 'story-nature-everyday',
    category: 'real_life',
    title: {
      en: 'Where Maths Lives Outside Textbooks',
      hi: 'किताबों से बाहर — हमारे चारों ओर गणित',
      hinglish: 'Textbooks ke Bahar — Real Life Maths',
    },
    subtitle: {
      en: 'From festival rangoli symmetry to golden spirals in seashells and cricket trajectories.',
      hi: 'दिवाली की रंगोली की सममिति से लेकर शंख के सर्पिल और क्रिकेट के छक्के तक।',
      hinglish: 'Diwali rangoli symmetry se lekar seashell spirals aur cricket sixes tak.',
    },
    body: {
      en: 'Every time someone draws a symmetrical kolam or rangoli, they use rotational geometry. When your mother doubles a chai recipe, she applies proportional ratios. Even sunflower seeds pack themselves along Fibonacci spirals so every seed gets maximum sunlight.',
      hi: 'जब कोई सुंदर रंगोली या कोलम बनाता है, तो वह घूर्णन सममिति (geometry) का उपयोग करता है। रसोई में मसालों का अंदाज़ा अनुपात (ratio) है, और सूरजमुखी के बीज फिबोनाची सर्पिल में सजते हैं।',
      hinglish: 'Jab koi rangoli banata hai toh geometry use hoti hai. Kitchen mein chai-masala ka andaza ratio hai, aur sunflower seeds Fibonacci spiral mein grow hote hain.',
    },
    takeaway: {
      en: 'You already use maths every single day — textbooks only give names to what you already sense.',
      hi: 'आप हर दिन गणित का उपयोग करते हैं — किताबें बस उन चीज़ों के नाम सिखाती हैं।',
      hinglish: 'Aap roz maths use karte ho — books sirf un cheezon ke naam batati hain.',
    },
    image: NATURE_MATH_IMAGE_URL,
  },
];
