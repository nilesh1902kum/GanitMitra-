import {LibraryChapter} from './types';

export const CLASS3_CHAPTERS: LibraryChapter[] = [
  {
    id: 'c3-ch1',
    classId: 'class-3',
    number: 1,
    title: {
      en: '4-Digit Numbers, Multiplication & Long Division',
      hi: 'चार अंकों की संख्याएँ, गुणा और लंबा भाग',
      hinglish: '4-Digit Numbers, Multiplication & Division',
    },
    summary: {
      en: 'Step confidently into Thousands (up to 9,999), multiply multi-digit numbers cleanly, and master step-by-step division.',
      hi: 'हज़ार (9,999 तक) की दुनिया समझें, बड़ी संख्याओं का गुणा और चरण-दर-चरण लंबा भाग सीखें।',
      hinglish: 'Thousands (9,999 tak) samjho, multi-digit multiplication aur long division step-by-step seekho.',
    },
    topics: [
      {
        id: 'c3-4digit-division',
        classId: 'class-3',
        chapterId: 'c3-ch1',
        number: 1,
        title: {
          en: '4-Digit Numbers & Long Division Step by Step',
          hi: 'चार अंकों की संख्याएँ और चरण-दर-चरण भाग',
          hinglish: '4-Digit Numbers aur Step-by-Step Division',
        },
        prerequisiteTopicIds: ['c2-numbers-1000-even-odd', 'c2-tables-regrouping'],
        definition: {
          en: '4-digit numbers include the Thousands place ($1,000$ to $9,999$). Long division splits a big number piece-by-piece from left to right using the cycle: Divide, Multiply, Subtract, Bring Down.',
          hi: 'चार अंकों की संख्याओं में हज़ार का स्थान ($1,000$ से $9,999$) होता है। लंबा भाग बड़ी संख्या को बाएँ से दाएँ चार सरल चरणों (भाग, गुणा, घटाव, नीचे उतारना) में हल करता है।',
          hinglish: '4-digit numbers mein Thousands place ($1,000$–$9,999$) hoti hai. Long division bade numbers ko 4 easy steps mein solve karta hai: Divide, Multiply, Subtract, Bring Down.',
        },
        whyWeLearn: {
          en: 'Pin codes, years (like $2026$), distances between cities ($1,450\\text{ km}$), and splitting a ₹486 picnic bill among $3$ families all use 4-digit numbers and long division.',
          hi: 'साल ($2026$), शहरों के बीच की दूरी ($1,450\\text{ km}$) और ₹486 का पिकनिक खर्च $3$ परिवारों में बाँटना इसी से होता है।',
          hinglish: 'Years ($2026$), city distance ($1,450\\text{ km}$) aur ₹486 bill ko $3$ logon mein split karna isi se hota hai!',
        },
        explanationFromScratch: [
          {
            en: 'Just like $10$ tens made $1$ hundred, $10$ hundreds bundle together to form $1$ THOUSAND ($1,000$). So $3,425 = 3,000 + 400 + 20 + 5$. Notice the comma after the Thousands digit makes big numbers super easy to read!',
            hi: 'जैसे $10$ दहाई से $1$ सैकड़ा बना, वैसे ही $10$ सैकड़े मिलकर $1$ हज़ार ($1,000$) बनाते हैं। इसलिए $3,425 = 3,000 + 400 + 20 + 5$।',
            hinglish: '$10$ hundreds milkar $1$ Thousand ($1,000$) banta hai. $3,425 = 3,000 + 400 + 20 + 5$.',
          },
          {
            en: 'Now suppose $3$ friends want to share ₹75 equally. Instead of handing out $75$ coins one by one, share the BIG notes first! $7$ ten-notes shared among $3$ friends gives $2$ ten-notes each ($3 \\times 2 = 6$), leaving $1$ ten-note.',
            hi: 'अब मान लें ₹75 को $3$ दोस्तों में बराबर बाँटना है। पहले बड़े नोट बाँटें! $7$ दस के नोट $3$ दोस्तों में बाँटने पर हर एक को $2$ नोट ($6$ नोट उपयोग हुए) मिले और $1$ नोट बचा।',
            hinglish: '₹75 ko $3$ doston mein share karna hai. Pehle ₹10 ke $7$ notes baanto: sabko $2$-$2$ notes mile ($6$ use hue), $1$ note bacha.',
          },
          {
            en: 'Change that leftover $1$ ten-note into $10$ coins and bring down the $5$ coins $\\to 15$ coins! Share $15$ coins among $3$ friends: $15 \\div 3 = 5$ coins each! Total per friend $= 2$ notes $+ 5$ coins $= ₹25$!',
            hi: 'बचे हुए $1$ दस के नोट को $10$ सिक्कों में बदलें और $5$ सिक्के जोड़ें $\\to 15$ सिक्के! $15 \\div 3 = 5$ सिक्के प्रति मित्र। कुल $= ₹25$ प्रत्येक को!',
            hinglish: 'Us bache $1$ ten-note ko $10$ coins banao + $5$ coins = $15$ coins! $15 \\div 3 = 5$ coins. Total per friend $= ₹25$!',
          },
        ],
        keyTerms: [
          {
            id: 'term-dividend-divisor',
            term: {en: 'Dividend & Divisor', hi: 'भाज्य और भाजक', hinglish: 'Dividend & Divisor'},
            definition: {en: 'Dividend is the total number being shared; Divisor is the number of equal groups you divide by.', hi: 'भाज्य वह कुल संख्या है जिसे बाँटना है; भाजक वह संख्या है जिससे भाग देते हैं।', hinglish: 'Dividend = jo share ho raha hai; Divisor = jis number se divide kar rahe hain.'},
            example: 'In $75 \\div 3 = 25$, Dividend $= 75$, Divisor $= 3$, Quotient $= 25$.',
          },
        ],
        formulas: [
          {
            id: 'c3-f1',
            title: {en: 'Division Verification Formula', hi: 'भाग की जाँच का सूत्र', hinglish: 'Division Check Formula'},
            latex: '\\text{Dividend} = (\\text{Divisor} \\times \\text{Quotient}) + \\text{Remainder}',
            meaning: {
              en: 'Multiply your answer (Quotient) by the Divisor and add any Remainder — you MUST get back the exact Dividend!',
              hi: 'भाजक और भागफल का गुणा करके उसमें शेषफल जोड़ दें — यदि भाज्य वापस मिले तो आपका भाग 100% सही है।',
              hinglish: 'Divisor $\\times$ Quotient $+$ Remainder karo — agar original Dividend wapas mila toh answer 100% right!',
            },
            rememberTrick: {
              en: 'Long Division steps: “Does McDonald’s Sell Burgers?” $\\to$ Divide, Multiply, Subtract, Bring down!',
              hi: '4 आसान चरण: भाग करो $\\to$ गुणा करो $\\to$ घटाओ $\\to$ अगला अंक उतारो!',
              hinglish: 'D-M-S-B: Divide $\\to$ Multiply $\\to$ Subtract $\\to$ Bring down!',
            },
            whenToUse: {
              en: 'Use to check EVERY division problem in school tests so you never lose marks.',
              hi: 'परीक्षा में हर भाग के सवाल की 100% सटीक जाँच करने के लिए।',
              hinglish: 'Exam mein har division answer ko 100% verify karne ke liye.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'Write $4,072$ in expanded form.', hi: '$4,072$ को विस्तारित रूप में लिखें।', hinglish: '$4,072$ ko expanded form mein likho.'},
            steps: [
              {math: '\\text{Th}=4,\\; \\text{H}=0,\\; \\text{T}=7,\\; \\text{O}=2', why: {en: 'Identify each place from right to left.', hi: 'दाएँ से बाएँ हर अंक का स्थान पहचानें।', hinglish: 'Right se left har place dekho.'}},
              {math: '4000 + 0 + 70 + 2 = 4000 + 70 + 2', why: {en: 'Write each non-zero place value and sum them.', hi: 'प्रत्येक स्थानीय मान को जोड़ रूप में लिखा।', hinglish: 'Har place value ko sum form mein likh diya.'}},
            ],
            answer: '$4000 + 70 + 2$',
          },
          {
            level: 'medium',
            problem: {en: 'Divide $84 \\div 4$.', hi: '$84 \\div 4$ हल करें।', hinglish: '$84 \\div 4$ solve karo.'},
            steps: [
              {math: '\\text{Tens: } 8 \\div 4 = 2 \\quad (4 \\times 2 = 8,\\; 8 - 8 = 0)', why: {en: 'Divide the Tens digit $8$ by $4$ first.', hi: 'पहले दहाई के अंक $8$ को $4$ से भाग दिया।', hinglish: 'Pehle Tens digit $8$ ko $4$ se divide kiya.'}},
              {math: '\\text{Bring down } 4: 4 \\div 4 = 1 \\implies 21', why: {en: 'Bring down $4$ and divide by $4$. Check: $4 \\times 21 = 84$.', hi: 'अब $4$ नीचे उतारा और $4$ से भाग दिया। जाँच: $4 \\times 21 = 84$।', hinglish: 'Ab $4$ bring down karke divide kiya. Check: $4 \\times 21 = 84$.'}},
            ],
            answer: '$21$',
          },
          {
            level: 'hard',
            problem: {en: 'Divide $95 \\div 4$ and verify using the division formula.', hi: '$95 \\div 4$ हल करें और सूत्र से जाँच करें।', hinglish: '$95 \\div 4$ divide karo aur formula se verify karo.'},
            steps: [
              {math: '9 \\div 4 = 2\\; (\\text{rem } 1)', why: {en: '$4 \\times 2 = 8$; subtract $9 - 8 = 1$.', hi: '$4 \\times 2 = 8$; $9 - 8 = 1$ बचा।', hinglish: '$4 \\times 2 = 8$; $9 - 8 = 1$ bacha.'}},
              {math: '\\text{Bring down } 5 \\to 15;\\quad 15 \\div 4 = 3\\; (\\text{rem } 3)', why: {en: '$4 \\times 3 = 12$; subtract $15 - 12 = 3$.', hi: '$5$ उतारा तो $15$ बना; $4 \\times 3 = 12$, शेष $3$।', hinglish: '$5$ bring down kiya $\\to 15$; $4 \\times 3 = 12$, remainder $3$.'}},
              {math: '\\text{Check: } (4 \\times 23) + 3 = 92 + 3 = 95', why: {en: 'We get $95$ back, proving our quotient $23$ and remainder $3$ are exact!', hi: '$92 + 3 = 95$ वापस मिला — उत्तर बिल्कुल सही है!', hinglish: '$92 + 3 = 95$ wapas aa gaya — 100% verified!'}},
            ],
            answer: '$\\text{Quotient } = 23,\\; \\text{Remainder } = 3$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Stopping division while the remainder is still bigger than the divisor (e.g. writing $15 \\div 4 = 2$ remainder $7$).', hi: 'भाजक से बड़ा शेषफल छोड़ देना (जैसे $15 \\div 4 = 2$ शेष $7$)।', hinglish: 'Divisor se bada remainder chhod dena.'},
            right: {en: 'Remainder MUST always be smaller than the divisor! $7$ can fit one more $4$, so $15 \\div 4 = 3$ remainder $3$.', hi: 'शेषफल हमेशा भाजक से छोटा होना चाहिए! $7$ में एक बार और $4$ का भाग जाएगा।', hinglish: 'Remainder hamesha divisor se chhota hona chahiye!'},
            reason: {en: 'If $7$ sweets are left for $4$ kids, every kid can still get $1$ more sweet!', hi: 'यदि $4$ बच्चों के लिए $7$ मिठाइयाँ बची हैं तो सबको $1$-$1$ और मिल सकती है।', hinglish: '$7$ sweets $4$ kids mein $1$-$1$ aur baant sakte ho!'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c3-q1-1',
            difficulty: 'easy',
            question: {en: 'What is the place value of $5$ in $5,219$?', hi: '$5,219$ में $5$ का स्थानीय मान क्या है?', hinglish: '$5,219$ mein $5$ ki place value kya hai?'},
            options: ['$50$', '$500$', '$5,000$', '$5$'],
            correctIndex: 2,
            hint: {en: 'Count how many digits sit to the right of $5$ — there are $3$ digits.', hi: '$5$ के दाईं ओर $3$ अंक हैं।', hinglish: '$5$ ke right mein $3$ digits hain.'},
            solution: {en: '$5$ is in the Thousands place, so its place value is $5,000$.', hi: '$5$ हज़ार के स्थान पर है, अतः मान $5,000$ है।', hinglish: '$5$ Thousands seat par hai, so $5,000$.'},
          },
          {
            id: 'c3-q1-2',
            difficulty: 'medium',
            question: {en: 'Divide $96 \\div 3$.', hi: '$96 \\div 3$ का मान क्या होगा?', hinglish: '$96 \\div 3$ kitna hoga?'},
            options: ['$31$', '$32$', '$33$', '$23$'],
            correctIndex: 1,
            hint: {en: 'Divide $9 \\div 3 = 3$ and $6 \\div 3 = 2$.', hi: '$9 \\div 3 = 3$ और $6 \\div 3 = 2$।', hinglish: '$9 \\div 3 = 3$ aur $6 \\div 3 = 2$.'},
            solution: {en: '$96 \\div 3 = 32$. Check: $3 \\times 32 = 96$.', hi: '$96 \\div 3 = 32$।', hinglish: '$96 \\div 3 = 32$.'},
          },
          {
            id: 'c3-q1-3',
            difficulty: 'hard',
            question: {en: 'If Divisor $= 6$, Quotient $= 14$, and Remainder $= 2$, what is the Dividend?', hi: 'यदि भाजक $= 6$, भागफल $= 14$ और शेषफल $= 2$ है, तो भाज्य क्या होगा?', hinglish: 'Agar Divisor $= 6$, Quotient $= 14$ aur Remainder $= 2$ ho, toh Dividend kya hoga?'},
            options: ['$84$', '$86$', '$82$', '$96$'],
            correctIndex: 1,
            hint: {en: 'Use $\\text{Dividend} = (\\text{Divisor} \\times \\text{Quotient}) + \\text{Remainder}$.', hi: 'सूत्र लगाएं: $(6 \\times 14) + 2$।', hinglish: 'Formula: $(6 \\times 14) + 2$.'},
            solution: {en: '$6 \\times 14 = 84$, and $84 + 2 = 86$.', hi: '$6 \\times 14 = 84$, फिर $84 + 2 = 86$।', hinglish: '$6 \\times 14 = 84$, aur $84 + 2 = 86$.'},
          },
        ],
        revisionLines: [
          {en: '1. $10$ hundreds make $1$ thousand ($1,000$); 4-digit numbers go up to $9,999$.', hi: '1. $10$ सैकड़े = $1$ हज़ार ($1,000$)।', hinglish: '1. $10$ hundreds = $1,000$.'},
          {en: '2. Long division starts from the LEFT (biggest place value first).', hi: '2. लंबा भाग हमेशा बाईं ओर (बड़े स्थान) से शुरू होता है।', hinglish: '2. Long division hamesha left se shuru hota hai.'},
          {en: '3. Repeat the 4-step cycle: Divide, Multiply, Subtract, Bring Down.', hi: '3. चार चरण दोहराएं: भाग, गुणा, घटाव, नीचे उतारना।', hinglish: '3. D-M-S-B cycle repeat karo.'},
          {en: '4. Remainder is ALWAYS strictly less than the divisor.', hi: '4. शेषफल हमेशा भाजक से छोटा होता है।', hinglish: '4. Remainder hamesha divisor se chhota hota hai.'},
          {en: '5. Check every answer: $\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}$.', hi: '5. जाँच सूत्र: भाज्य = भाजक × भागफल + शेषफल।', hinglish: '5. Verify: Dividend = Divisor × Quotient + Remainder.'},
        ],
      },
    ],
  },
  {
    id: 'c3-ch2',
    classId: 'class-3',
    number: 2,
    title: {
      en: 'Introduction to Fractions, Perimeter & Data Handling',
      hi: 'भिन्न की शुरुआत, परिमाप और आँकड़ों का प्रबंधन',
      hinglish: 'Fractions, Perimeter & Data Handling',
    },
    summary: {
      en: 'Build rock-solid intuition for fractions (halves, quarters, thirds), measure boundary perimeters, and read picture graphs (pictographs).',
      hi: 'रोटी के बराबर टुकड़ों से भिन्न (आधा, चौथाई, तिहाई), आकृतियों का परिमाप और चित्रालेख (Pictograph) को मज़े से सीखें।',
      hinglish: 'Roti slices se fractions (half, quarter, third), boundary perimeter aur pictographs easily samjho.',
    },
    topics: [
      {
        id: 'c3-fractions-intro',
        classId: 'class-3',
        chapterId: 'c3-ch2',
        number: 1,
        title: {
          en: 'Fractions: Equal Parts, Numerator & Denominator',
          hi: 'भिन्न: बराबर हिस्से, अंश और हर',
          hinglish: 'Fractions: Equal Parts, Numerator & Denominator',
        },
        prerequisiteTopicIds: ['fnd-mul-div', 'c3-4digit-division'],
        definition: {
          en: 'A fraction represents one or more EQUAL parts of a whole object or collection. It is written as $\\frac{\\text{Numerator}}{\\text{Denominator}}$, where the bottom number counts total equal parts and the top number counts the chosen parts.',
          hi: 'भिन्न किसी पूरी वस्तु या समूह के एक या अधिक बराबर हिस्सों को दर्शाता है। इसे $\\frac{\\text{अंश}}{\\text{हर}}$ के रूप में लिखते हैं, जहाँ हर कुल बराबर हिस्से और अंश चुने गए हिस्से बताता है।',
          hinglish: 'Fraction kisi poori cheez ke EQUAL parts ko dikhata hai. Neeche (Denominator) total equal slices aur upar (Numerator) liye hue slices hote hain.',
        },
        whyWeLearn: {
          en: 'Whole numbers ($1, 2, 3$) cannot describe half a chapati, a quarter glass of milk, or three-quarters of an hour! Fractions let us measure and share parts accurately in cooking, carpentry, and science.',
          hi: 'केवल $1, 2, 3$ से आधी रोटी, चौथाई कप दूध या पौन घंटा नहीं लिख सकते! रसोई, समय और विज्ञान में हर जगह भिन्न काम आते हैं।',
          hinglish: 'Half chapati, quarter cup milk ya 3/4 hour ko sirf whole numbers se nahi likh sakte — isliye fractions zaroori hain!',
        },
        explanationFromScratch: [
          {
            en: 'Take $1$ round chapati and fold it neatly in the middle so both halves match exactly. Tear along the fold: each piece is ONE-HALF, written $\\frac{1}{2}$. Notice both pieces MUST be equal — an uneven torn crumb is NOT a true half!',
            hi: 'एक गोल रोटी को बीच से बिल्कुल बराबर मोड़ें और दो हिस्से करें। हर हिस्सा आधा ($\\frac{1}{2}$) है। याद रखें, दोनों टुकड़े बिल्कुल बराबर होने चाहिए!',
            hinglish: 'Ek chapati ko exact beech se fold karke $2$ equal pieces karo — har piece $\\frac{1}{2}$ (half) hai. Equal hona zaroori hai!',
          },
          {
            en: 'Now fold that chapati once more into $4$ equal triangles. Each single piece is ONE-QUARTER ($\\frac{1}{4}$). If you eat $3$ of those $4$ pieces, you ate $\\frac{3}{4}$ and left $\\frac{1}{4}$ on the plate!',
            hi: 'अब उसी रोटी के $4$ बराबर टुकड़े करें। हर टुकड़ा एक-चौथाई ($\\frac{1}{4}$) है। यदि आपने $3$ टुकड़े खा लिए, तो आपने $\\frac{3}{4}$ खाया और $\\frac{1}{4}$ बचा!',
            hinglish: 'Ab $4$ equal slices karo — har slice $\\frac{1}{4}$ (quarter) hai. $3$ kha liye toh $\\frac{3}{4}$ khaya aur $\\frac{1}{4}$ bacha!',
          },
          {
            en: 'Fractions also work on a collection! Suppose you have $12$ sweets and want $\\frac{1}{4}$ of them: simply divide $12$ into $4$ equal piles ($12 \\div 4 = 3$). So $\\frac{1}{4}$ of $12$ sweets $= 3$ sweets!',
            hi: 'भिन्न समूह पर भी लागू होते हैं! $12$ मिठाइयों का $\\frac{1}{4}$ निकालने के लिए $12$ को $4$ बराबर ढेरों में बाँटें: $12 \\div 4 = 3$ मिठाइयाँ!',
            hinglish: '$12$ sweets ka $\\frac{1}{4}$ nikalna ho toh $12$ ko $4$ equal piles mein divide karo: $12 \\div 4 = 3$ sweets!',
          },
        ],
        keyTerms: [
          {
            id: 'term-numerator',
            term: {en: 'Numerator', hi: 'अंश (Numerator)', hinglish: 'Numerator (Ansh)'},
            definition: {en: 'The top number of a fraction showing how many equal parts are taken or shaded.', hi: 'भिन्न के ऊपर लिखी संख्या जो लिए गए या रंगे हुए हिस्से बताती है।', hinglish: 'Fraction ka top number jo batata hai kitne slices liye gaye.'},
            example: 'In $\\frac{3}{5}$, the numerator is $3$.',
          },
          {
            id: 'term-denominator',
            term: {en: 'Denominator', hi: 'हर (Denominator)', hinglish: 'Denominator (Har)'},
            definition: {en: 'The bottom number of a fraction showing the total number of equal parts the whole is cut into (never $0$).', hi: 'भिन्न के नीचे लिखी संख्या जो कुल बराबर हिस्सों की संख्या बताती है (कभी $0$ नहीं)।', hinglish: 'Fraction ka bottom number jo total equal parts batata hai.'},
            example: 'In $\\frac{3}{5}$, the denominator is $5$.',
          },
          {
            id: 'term-like-fractions',
            term: {en: 'Like Fractions', hi: 'समान हर वाले भिन्न (Like Fractions)', hinglish: 'Like Fractions'},
            definition: {en: 'Fractions that share the exact same denominator (same slice size).', hi: 'वे भिन्न जिनका हर (नीचे की संख्या) बराबर हो।', hinglish: 'Fractions jinka bottom number (denominator) same ho.'},
            example: '$\\frac{1}{7}, \\frac{3}{7}, \\frac{5}{7}$',
          },
        ],
        formulas: [
          {
            id: 'c3-f2',
            title: {en: 'Adding Like Fractions & Whole Rule', hi: 'समान हर वाले भिन्नों का जोड़ और पूर्ण नियम', hinglish: 'Like Fraction Addition & Whole'},
            latex: '\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d},\\qquad \\frac{d}{d} = 1',
            meaning: {
              en: 'When two fractions have the same denominator (same slice size), add ONLY the top numerators and keep the denominator unchanged! When numerator equals denominator, you have $1$ full whole.',
              hi: 'समान हर होने पर केवल ऊपर के अंशों को जोड़ें और हर वैसा ही रहने दें। जब अंश और हर बराबर हों, तो वह $1$ पूरा (Whole) बनता है।',
              hinglish: 'Same denominator ho toh sirf upar wale numbers add karo, neeche ka number wahi rahega! Aur $\\frac{4}{4} = 1$ poora whole.',
            },
            rememberTrick: {
              en: '“Denominator is DOWN (slice size) — adding $2$ slices + $1$ slice of an $8$-slice pizza gives $3$ slices out of $8$, NOT out of $16$!”',
              hi: '“हर हमेशा नीचे (टुकड़े का आकार) — $8$ टुकड़ों वाले पिज़्ज़ा में $2$ और $1$ टुकड़े जोड़कर $\\frac{3}{8}$ बनते हैं, $\\frac{3}{16}$ नहीं!”',
              hinglish: '“D = Down!” 8-slice pizza ke $2$ slices + $1$ slice = $\\frac{3}{8}$, kabhi $\\frac{3}{16}$ nahi!',
            },
            whenToUse: {
              en: 'Use whenever adding/subtracting fractions with matching denominators or checking what makes $1$ whole.',
              hi: 'समान हर वाले भिन्नों को जोड़ने-घटाने और पूरा हिस्सा जाँचने में।',
              hinglish: 'Like fractions add/subtract karne aur remaining whole nikalne mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'A chocolate bar has $6$ equal squares. Kabir eats $2$ squares and his sister eats $3$ squares. What fraction did they eat together?', hi: 'एक चॉकलेट के $6$ बराबर टुकड़े हैं। कबीर $2$ और बहन $3$ टुकड़े खाती है। कुल कितना भिन्न खाया?', hinglish: 'Chocolate ke $6$ equal pieces hain. Kabir ne $2$ aur sister ne $3$ khaye. Total kitna fraction khaya?'},
            steps: [
              {math: '\\frac{2}{6} + \\frac{3}{6}', why: {en: 'Both parts come from the same $6$-piece chocolate bar (like fractions).', hi: 'दोनों एक ही $6$ टुकड़ों वाली चॉकलेट के हिस्से हैं।', hinglish: 'Dono same $6$-piece bar se hain.'}},
              {math: '\\frac{2 + 3}{6} = \\frac{5}{6}', why: {en: 'Add the numerators ($2 + 3 = 5$) and keep denominator $6$.', hi: 'अंशों को जोड़ा ($2+3=5$) और हर $6$ वैसा ही रखा।', hinglish: 'Numerators add kiye ($5$) aur denominator $6$ same rakha.'}},
            ],
            answer: '$\\frac{5}{6}$',
          },
          {
            level: 'medium',
            problem: {en: 'Find $\\frac{1}{3}$ of $18$ marbles.', hi: '$18$ कंचों का $\\frac{1}{3}$ कितना होगा?', hinglish: '$18$ marbles ka $\\frac{1}{3}$ kitna hoga?'},
            steps: [
              {math: '18 \\div 3 = 6', why: {en: 'Denominator $3$ tells us to divide the $18$ marbles into $3$ equal groups.', hi: 'हर $3$ बताता है कि $18$ को $3$ बराबर समूहों में बाँटना है।', hinglish: 'Denominator $3$ matlab $18$ ko $3$ equal groups mein baanto.'}},
              {math: '1 \\times 6 = 6\\text{ marbles}', why: {en: 'Numerator $1$ tells us to take $1$ of those groups.', hi: 'अंश $1$ बताता है कि $1$ समूह लेना है।', hinglish: 'Numerator $1$ matlab $1$ group le lo.'}},
            ],
            answer: '$6\\text{ marbles}$',
          },
          {
            level: 'hard',
            problem: {en: 'Which fraction is bigger: $\\frac{1}{4}$ or $\\frac{1}{6}$? Explain why.', hi: 'कौन सा भिन्न बड़ा है: $\\frac{1}{4}$ या $\\frac{1}{6}$? कारण बताएं।', hinglish: 'Kaunsa bada hai: $\\frac{1}{4}$ ya $\\frac{1}{6}$? Kyun?'},
            steps: [
              {math: '\\frac{1}{4}\\text{ = 1 pizza shared by 4 friends}', why: {en: 'Cutting a pizza into $4$ parts makes big quarter slices.', hi: 'पिज़्ज़ा को $4$ लोगों में बाँटने पर बड़े टुकड़े मिलते हैं।', hinglish: '$4$ logon mein baanto toh slices bade milenge.'}},
              {math: '\\frac{1}{6}\\text{ = 1 pizza shared by 6 friends} \\implies \\frac{1}{4} > \\frac{1}{6}', why: {en: 'Sharing the exact same pizza among MORE friends ($6$) makes each slice SMALLER!', hi: 'वही पिज़्ज़ा $6$ लोगों में बाँटने पर हर टुकड़ा छोटा हो जाता है, अतः $\\frac{1}{4} > \\frac{1}{6}$।', hinglish: 'Zyada logon ($6$) mein share karoge toh slice chhota hoga, isliye $\\frac{1}{4} > \\frac{1}{6}$!'}},
            ],
            answer: '$\\frac{1}{4} > \\frac{1}{6}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Adding denominators too: writing $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{8}$.', hi: 'हर को भी जोड़कर $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{8}$ लिख देना।', hinglish: 'Denominators ko bhi add karke $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{8}$ likh dena.'},
            right: {en: 'Keep the denominator $4$: $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$.', hi: 'हर $4$ ही रहेगा: $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$।', hinglish: 'Denominator $4$ same rakho: $\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}$.'},
            reason: {en: 'Denominator only names the SIZE of each slice — $1$ quarter + $2$ quarters = $3$ quarters!', hi: 'हर टुकड़े का नाम है: $1$ चौथाई $+ 2$ चौथाई $= 3$ चौथाई।', hinglish: '$1$ quarter + $2$ quarters = $3$ quarters, eighths nahi!'},
          },
          {
            wrong: {en: 'Thinking $\\frac{1}{8} > \\frac{1}{3}$ just because $8 > 3$.', hi: '$8 > 3$ देखकर $\\frac{1}{8}$ को $\\frac{1}{3}$ से बड़ा समझ लेना।', hinglish: '$8 > 3$ dekh kar $\\frac{1}{8}$ ko bada maan lena.'},
            right: {en: 'When numerators are the same ($1$), a SMALLER denominator gives a BIGGER slice: $\\frac{1}{3} > \\frac{1}{8}$.', hi: 'समान अंश होने पर छोटा हर बड़ा टुकड़ा देता है: $\\frac{1}{3} > \\frac{1}{8}$।', hinglish: 'Chhota denominator = bada slice: $\\frac{1}{3} > \\frac{1}{8}$!'},
            reason: {en: 'Cutting a cake for $3$ people gives much bigger slices than cutting it for $8$ people.', hi: '$3$ लोगों में केक बाँटने पर $8$ लोगों की तुलना में बहुत बड़ा टुकड़ा मिलता है।', hinglish: '$3$ logon mein cake baanto toh bade pieces milenge.'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c3-q2-1',
            difficulty: 'easy',
            question: {en: 'In the fraction $\\frac{5}{8}$, which number is the denominator?', hi: 'भिन्न $\\frac{5}{8}$ में हर (Denominator) कौन सी संख्या है?', hinglish: '$\\frac{5}{8}$ mein denominator kaunsa number hai?'},
            options: ['$5$', '$8$', '$13$', '$3$'],
            correctIndex: 1,
            hint: {en: 'Remember D for Down!', hi: 'हर हमेशा नीचे होता है।', hinglish: 'D = Down!'},
            solution: {en: 'The bottom number is $8$, so the denominator is $8$.', hi: 'नीचे की संख्या $8$ हर है।', hinglish: 'Bottom number $8$ denominator hai.'},
          },
          {
            id: 'c3-q2-2',
            difficulty: 'medium',
            question: {en: 'What is $\\frac{2}{7} + \\frac{4}{7}$?', hi: '$\\frac{2}{7} + \\frac{4}{7}$ का मान क्या है?', hinglish: '$\\frac{2}{7} + \\frac{4}{7}$ kitna hoga?'},
            options: ['$\\frac{6}{14}$', '$\\frac{6}{7}$', '$\\frac{8}{7}$', '$\\frac{2}{7}$'],
            correctIndex: 1,
            hint: {en: 'Add only the numerators ($2 + 4$) and keep denominator $7$.', hi: 'केवल अंश ($2 + 4$) जोड़ें, हर $7$ ही रखें।', hinglish: 'Sirf upar $2+4$ add karo, neeche $7$ wahi rahega.'},
            solution: {en: '$\\frac{2 + 4}{7} = \\frac{6}{7}$.', hi: '$\\frac{2 + 4}{7} = \\frac{6}{7}$।', hinglish: '$\\frac{2 + 4}{7} = \\frac{6}{7}$.'},
          },
          {
            id: 'c3-q2-3',
            difficulty: 'hard',
            question: {en: 'A box has $20$ crayons. What is $\\frac{3}{4}$ of the crayons?', hi: 'एक डिब्बे में $20$ क्रेयॉन हैं। उनका $\\frac{3}{4}$ कितना होगा?', hinglish: '$20$ crayons ka $\\frac{3}{4}$ kitna hoga?'},
            options: ['$5$', '$10$', '$15$', '$16$'],
            correctIndex: 2,
            hint: {en: 'First find $\\frac{1}{4}$ of $20$ ($20 \\div 4 = 5$), then multiply by $3$!', hi: 'पहले $20 \\div 4 = 5$ निकालें, फिर $3$ से गुणा करें।', hinglish: 'Pehle $20 \\div 4 = 5$ nikalo, phir $5 \\times 3$ karo!'},
            solution: {en: '$\\frac{1}{4}$ of $20 = 5$, so $\\frac{3}{4}$ of $20 = 3 \\times 5 = 15$ crayons.', hi: '$20 \\div 4 = 5$, फिर $3 \\times 5 = 15$ क्रेयॉन।', hinglish: '$20 \\div 4 = 5$, aur $3 \\times 5 = 15$ crayons.'},
          },
        ],
        revisionLines: [
          {en: '1. A fraction shows EQUAL parts of a whole or collection.', hi: '1. भिन्न किसी पूर्ण के बराबर हिस्सों को दर्शाता है।', hinglish: '1. Fraction hamesha EQUAL parts dikhata hai.'},
          {en: '2. Numerator (top) = parts taken; Denominator (bottom) = total equal parts.', hi: '2. अंश (ऊपर) = लिए गए हिस्से; हर (नीचे) = कुल हिस्से।', hinglish: '2. Numerator = upar, Denominator = neeche.'},
          {en: '3. To add like fractions, add ONLY numerators and keep the denominator.', hi: '3. समान हर होने पर केवल अंश जोड़ें, हर न बदलें।', hinglish: '3. Like fractions mein sirf numerator add hota hai.'},
          {en: '4. Bigger denominator with same numerator means SMALLER slice ($\\frac{1}{6} < \\frac{1}{4}$).', hi: '4. समान अंश में बड़ा हर छोटा टुकड़ा देता है।', hinglish: '4. Bada denominator = chhota slice.'},
          {en: '5. When numerator equals denominator ($\\frac{4}{4}$), it equals $1$ whole.', hi: '5. अंश = हर होने पर मान $1$ पूर्ण होता है।', hinglish: '5. Numerator = Denominator matlab $1$ whole.'},
        ],
      },
      {
        id: 'c3-perimeter-pictograph',
        classId: 'class-3',
        chapterId: 'c3-ch2',
        number: 2,
        title: {
          en: 'Perimeter of Shapes & Reading Pictographs',
          hi: 'आकृतियों का परिमाप और चित्रालेख (Pictograph)',
          hinglish: 'Perimeter of Shapes & Pictographs',
        },
        prerequisiteTopicIds: ['c1-shapes-space', 'c2-tables-regrouping'],
        definition: {
          en: 'Perimeter is the total length of the outer boundary of any closed flat shape. A Pictograph is a chart that uses small pictures or symbols (with a key) to display data clearly.',
          hi: 'परिमाप किसी बंद समतल आकृति की बाहरी सीमा की कुल लंबाई है। चित्रालेख (Pictograph) आँकड़ों को छोटे चित्रों और पैमाने (Key) द्वारा दिखाने का सरल तरीका है।',
          hinglish: 'Perimeter kisi closed shape ki outer boundary ki total length hoti hai. Pictograph mein data ko chhote icons aur ek Key se dikhaya jata hai.',
        },
        whyWeLearn: {
          en: 'Perimeter tells a farmer how much fencing wire to buy for a field or how much lace to stitch around a dupatta! Pictographs help us read survey results and rainfall charts at a glance.',
          hi: 'खेत की बाड़ लगाने या दुपट्टे पर गोटा लगाने के लिए परिमाप चाहिए, और चित्रालेख से बड़े आँकड़े एक नज़र में समझ आते हैं।',
          hinglish: 'Garden fence ya dupatta lace ki length perimeter se milti hai, aur pictographs se data turant samajh aata hai!',
        },
        explanationFromScratch: [
          {
            en: 'Imagine a tiny ant walking once all the way around the outer edge of your notebook cover. The total distance the ant walks to return to its starting corner is the PERIMETER!',
            hi: 'कल्पना करें एक छोटी चींटी आपकी कॉपी के बाहरी किनारों पर पूरा एक चक्कर लगाती है। चींटी ने कुल जितनी दूरी चली, वही परिमाप है!',
            hinglish: 'Socho ek chhoti ant aapki copy ke border par poora ek round chalti hai — jitni total distance chali, wahi PERIMETER hai!',
          },
          {
            en: 'For a triangle with sides $4\\text{ cm}, 5\\text{ cm}, 6\\text{ cm}$, simply add all edges: $4 + 5 + 6 = 15\\text{ cm}$. For a square of side $5\\text{ cm}$, all $4$ sides are equal, so $4 \\times 5 = 20\\text{ cm}$!',
            hi: 'यदि त्रिभुज की भुजाएँ $4, 5, 6\\text{ cm}$ हैं, तो परिमाप $= 4 + 5 + 6 = 15\\text{ cm}$। $5\\text{ cm}$ भुजा वाले वर्ग का परिमाप $= 4 \\times 5 = 20\\text{ cm}$।',
            hinglish: 'Triangle ka perimeter = teeno sides ka sum ($4+5+6=15\\text{ cm}$). Square ka perimeter = $4 \\times \\text{side}$.',
          },
          {
            en: 'In a Pictograph, ALWAYS check the Key at the bottom first! If $1$ apple icon $= 5$ apples, then $4$ apple icons do NOT mean $4$ apples — they mean $4 \\times 5 = 20$ apples!',
            hi: 'चित्रालेख में हमेशा पहले पैमाना (Key) पढ़ें! यदि $1$ सेब चित्र $= 5$ सेब है, तो $4$ चित्रों का अर्थ $4 \\times 5 = 20$ सेब है!',
            hinglish: 'Pictograph mein hamesha pehle KEY dekho! Agar $1$ icon $= 5$ items, toh $4$ icons $= 4 \\times 5 = 20$ items!',
          },
        ],
        keyTerms: [
          {
            id: 'term-perimeter',
            term: {en: 'Perimeter', hi: 'परिमाप (Perimeter)', hinglish: 'Perimeter'},
            definition: {en: 'Total distance around the outside boundary of a closed shape.', hi: 'किसी बंद आकृति की सभी बाहरी भुजाओं की लंबाई का योग।', hinglish: 'Closed shape ke saare outer edges ki total length.'},
            example: 'Square of side $6\\text{ cm} \\implies P = 24\\text{ cm}$',
          },
          {
            id: 'term-pictograph',
            term: {en: 'Pictograph & Key', hi: 'चित्रालेख और पैमाना (Key)', hinglish: 'Pictograph & Key'},
            definition: {en: 'A visual chart using symbols to represent counts; the Key tells how many real items each symbol stands for.', hi: 'चित्रों द्वारा आँकड़ों का प्रदर्शन; पैमाना (Key) बताता है कि एक चित्र कितनी संख्या दर्शाता है।', hinglish: 'Symbols wala chart jisme Key batati hai $1$ symbol ki value kitni hai.'},
            example: 'Key: $1$ star $= 10$ books $\\implies 3$ stars $= 30$ books.',
          },
        ],
        formulas: [
          {
            id: 'c3-f3',
            title: {en: 'Perimeter Formulas', hi: 'परिमाप के मुख्य सूत्र', hinglish: 'Perimeter Formulas'},
            latex: 'P_{\\text{any shape}} = \\text{Sum of all sides},\\quad P_{\\text{square}} = 4 \\times s,\\quad P_{\\text{rectangle}} = 2(l + b)',
            meaning: {
              en: 'Add every outer side. Squares have $4$ equal sides ($4s$); rectangles have two equal lengths and two equal breadths ($2l + 2b$).',
              hi: 'सभी बाहरी भुजाओं को जोड़ें। वर्ग में $4 \\times \\text{भुजा}$ और आयत में $2(\\text{लंबाई} + \\text{चौड़ाई})$।',
              hinglish: 'Saari sides add karo. Square = $4s$, Rectangle = $2(l + b)$.',
            },
            rememberTrick: {
              en: 'Notice the word “RIM” hiding inside pe-RIM-eter — the outer rim!',
              hi: '“परि” मतलब चारों ओर, “माप” मतलब नाप — चारों ओर की नाप!',
              hinglish: 'Pe-RIM-eter mein “RIM” chhupa hai — matlab sirf outer border!',
            },
            whenToUse: {
              en: 'Use for fencing, framing a photo, borders, and running laps around a park.',
              hi: 'बाड़ लगाने, फोटो फ्रेम बनाने और पार्क के चक्कर की दूरी निकालने में।',
              hinglish: 'Fencing, photo frame border aur park jogging track ki length nikalne mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'Find the perimeter of a square carrom board with each side $75\\text{ cm}$.', hi: '$75\\text{ cm}$ भुजा वाले वर्गाकार कैरम बोर्ड का परिमाप ज्ञात करें।', hinglish: '$75\\text{ cm}$ side wale square carrom board ka perimeter nikalo.'},
            steps: [
              {math: 'P = 4 \\times 75', why: {en: 'A square has $4$ equal sides.', hi: 'वर्ग की चारों भुजाएँ बराबर होती हैं।', hinglish: 'Square ki $4$ equal sides hoti hain.'}},
              {math: '75 + 75 = 150,\\; 150 + 150 = 300\\text{ cm}', why: {en: 'Double $75$ twice to multiply by $4$ easily!', hi: '$75$ को दो बार दोगुना करने पर $300\\text{ cm}$ मिला।', hinglish: '$75$ ko do baar double karo $\\to 300\\text{ cm}$!'}},
            ],
            answer: '$300\\text{ cm}$',
          },
          {
            level: 'medium',
            problem: {en: 'A rectangular park is $12\\text{ m}$ long and $8\\text{ m}$ wide. How far do you walk in $1$ full lap around its edge?', hi: 'एक आयताकार पार्क $12\\text{ m}$ लंबा और $8\\text{ m}$ चौड़ा है। उसके चारों ओर $1$ चक्कर की दूरी क्या है?', hinglish: 'Park $12\\text{ m}$ long aur $8\\text{ m}$ wide hai. $1$ full round ki distance kitni hogi?'},
            steps: [
              {math: 'P = 2(l + b) = 2(12 + 8)', why: {en: 'A rectangle has two lengths ($12\\text{ m}$) and two breadths ($8\\text{ m}$).', hi: 'आयत के परिमाप का सूत्र $2(l + b)$ लगाया।', hinglish: 'Rectangle perimeter $= 2(l + b)$ lagaya.'}},
              {math: '2 \\times 20 = 40\\text{ m}', why: {en: 'Add inside the bracket first ($12 + 8 = 20$), then double it.', hi: 'पहले कोष्ठक जोड़ा ($20$), फिर $2$ से गुणा किया।', hinglish: 'Pehle $12 + 8 = 20$, phir double kiya $= 40\\text{ m}$.'}},
            ],
            answer: '$40\\text{ m}$',
          },
          {
            level: 'hard',
            problem: {en: 'In a pictograph, $1$ book symbol $= 4$ books read. Class 3A shows $6$ symbols and Class 3B shows $4$ symbols. How many MORE books did Class 3A read?', hi: 'चित्रालेख में $1$ किताब चिह्न $= 4$ किताबें हैं। कक्षा 3A में $6$ चिह्न और 3B में $4$ चिह्न हैं। 3A ने कितनी अधिक किताबें पढ़ीं?', hinglish: 'Pictograph mein $1$ book icon $= 4$ books. Class 3A ke $6$ icons aur 3B ke $4$ icons hain. 3A ne kitni zyada books padhi?'},
            steps: [
              {math: '\\text{3A} = 6 \\times 4 = 24,\\quad \\text{3B} = 4 \\times 4 = 16', why: {en: 'Multiply each class’s symbols by the Key value ($4$).', hi: 'दोनों कक्षाओं के चिह्नों को पैमाने ($4$) से गुणा किया।', hinglish: 'Dono ke icons ko Key ($4$) se multiply kiya.'}},
              {math: '24 - 16 = 8\\text{ more books}', why: {en: 'Subtract to find the difference (shortcut: $(6 - 4) \\times 4 = 8$!).', hi: 'अंतर $= 24 - 16 = 8$ किताबें।', hinglish: 'Difference $= 24 - 16 = 8$ books.'}},
            ],
            answer: '$8\\text{ more books}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Finding rectangle perimeter by adding only $l + b$ once ($12 + 8 = 20\\text{ m}$) and forgetting the other two sides!', hi: 'आयत के परिमाप में केवल $l + b$ जोड़कर बाकी दो भुजाएँ भूल जाना।', hinglish: 'Rectangle perimeter mein sirf $l + b$ add karke baaki 2 sides bhool jana.'},
            right: {en: 'A rectangle has FOUR sides! Always double $(l + b)$: $2(12 + 8) = 40\\text{ m}$.', hi: 'आयत में चार भुजाएँ होती हैं, इसलिए $(l + b)$ का दोगुना ज़रूर करें।', hinglish: 'Rectangle ki $4$ sides hoti hain — $2(l + b)$ zaroor karo!'},
            reason: {en: 'Walking only $l + b$ takes the ant halfway around the park, not back to the start!', hi: '$l + b$ से केवल आधा चक्कर पूरा होता है।', hinglish: '$l + b$ sirf aadha chakkar hota hai!'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c3-q3-1',
            difficulty: 'easy',
            question: {en: 'Find the perimeter of a triangle with sides $5\\text{ cm}, 7\\text{ cm},$ and $8\\text{ cm}$.', hi: '$5\\text{ cm}, 7\\text{ cm}$ और $8\\text{ cm}$ भुजाओं वाले त्रिभुज का परिमाप क्या है?', hinglish: '$5\\text{ cm}, 7\\text{ cm}, 8\\text{ cm}$ sides wale triangle ka perimeter kya hai?'},
            options: ['$15\\text{ cm}$', '$20\\text{ cm}$', '$25\\text{ cm}$', '$12\\text{ cm}$'],
            correctIndex: 1,
            hint: {en: 'Add all three side lengths: $5 + 7 + 8$.', hi: 'तीनों भुजाएँ जोड़ें: $5 + 7 + 8$।', hinglish: 'Teeno sides add karo: $5 + 7 + 8$.'},
            solution: {en: '$5 + 7 + 8 = 20\\text{ cm}$.', hi: '$5 + 7 + 8 = 20\\text{ cm}$।', hinglish: '$5 + 7 + 8 = 20\\text{ cm}$.'},
          },
          {
            id: 'c3-q3-2',
            difficulty: 'medium',
            question: {en: 'A square garden has a perimeter of $36\\text{ m}$. What is the length of ONE side?', hi: 'एक वर्गाकार बगीचे का परिमाप $36\\text{ m}$ है। उसकी एक भुजा की लंबाई क्या है?', hinglish: 'Square garden ka perimeter $36\\text{ m}$ hai. Ek side ki length kya hogi?'},
            options: ['$6\\text{ m}$', '$9\\text{ m}$', '$12\\text{ m}$', '$18\\text{ m}$'],
            correctIndex: 1,
            hint: {en: 'All $4$ sides are equal, so divide $36$ equally by $4$!', hi: 'वर्ग की चारों भुजाएँ बराबर होती हैं, अतः $36 \\div 4$ करें।', hinglish: '$4$ equal sides hain, toh $36 \\div 4$ karo!'},
            solution: {en: '$36 \\div 4 = 9\\text{ m}$. Check: $9 + 9 + 9 + 9 = 36\\text{ m}$.', hi: '$36 \\div 4 = 9\\text{ m}$।', hinglish: '$36 \\div 4 = 9\\text{ m}$.'},
          },
          {
            id: 'c3-q3-3',
            difficulty: 'hard',
            question: {en: 'In a pictograph, $1$ tree icon $= 10$ trees planted. How many icons represent $45$ trees?', hi: 'यदि $1$ पेड़ चिह्न $= 10$ पेड़ है, तो $45$ पेड़ों को कैसे दिखाएंगे?', hinglish: 'Agar $1$ tree icon $= 10$ trees, toh $45$ trees kitne icons se dikhenge?'},
            options: ['$4$ full icons', '$5$ full icons', '$4$ full icons and $1$ half icon', '$45$ full icons'],
            correctIndex: 2,
            hint: {en: 'Half of $10$ trees is $5$ trees!', hi: '$10$ का आधा $= 5$ पेड़ होता है!', hinglish: '$10$ ka half $= 5$ trees!'},
            solution: {en: '$4$ full icons ($40$) + $1$ half icon ($5$) $= 45$ trees.', hi: '$4$ पूरे चिह्न ($40$) + $1$ आधा चिह्न ($5$) $= 45$ पेड़।', hinglish: '$4$ full icons ($40$) + $1$ half icon ($5$) $= 45$ trees.'},
          },
        ],
        revisionLines: [
          {en: '1. Perimeter is the total outer boundary length of a closed shape.', hi: '1. परिमाप किसी बंद आकृति के बाहरी घेरे की कुल लंबाई है।', hinglish: '1. Perimeter = outer boundary ki total length.'},
          {en: '2. Square perimeter $= 4 \\times \\text{side}$; Rectangle perimeter $= 2(l + b)$.', hi: '2. वर्ग $= 4 \\times s$; आयत $= 2(l + b)$।', hinglish: '2. Square $= 4s$; Rectangle $= 2(l + b)$.'},
          {en: '3. Always include the unit ($\\text{cm}$ or $\\text{m}$) in your perimeter answer.', hi: '3. उत्तर में इकाई ($\\text{cm}, \\text{m}$) ज़रूर लिखें।', hinglish: '3. Answer mein unit ($\\text{cm}, \\text{m}$) zaroor likho.'},
          {en: '4. In a pictograph, ALWAYS read the Key before counting!', hi: '4. चित्रालेख में गिनने से पहले हमेशा पैमाना (Key) पढ़ें।', hinglish: '4. Pictograph mein hamesha pehle Key padho!'},
          {en: '5. A half symbol stands for half the Key value.', hi: '5. आधा चित्र पैमाने के आधे मान को दर्शाता है।', hinglish: '5. Half icon = Key ki aadhi value.'},
        ],
      },
    ],
  },
];
