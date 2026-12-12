import {LibraryChapter} from './types';

export const FOUNDATION_CHAPTERS: LibraryChapter[] = [
  {
    id: 'fnd-ch1',
    classId: 'foundation',
    number: 1,
    title: {
      en: 'Numbers, Zero & Place Value from Scratch',
      hi: 'शून्य से संख्याएँ, गिनती और स्थानीय मान',
      hinglish: 'Zero se Numbers, Counting aur Place Value',
    },
    summary: {
      en: 'Start from absolute zero: how counting works, why zero is a superhero, and how just 10 digits build every number in the universe.',
      hi: 'बिल्कुल शुरुआत से समझें: गिनती कैसे काम करती है, शून्य (0) क्यों ज़रूरी है और केवल 10 अंकों से दुनिया की हर संख्या कैसे बनती है।',
      hinglish: 'Bilkul zero se samjho: counting kaise hoti hai, zero kyun hero hai aur sirf 10 digits se saare numbers kaise bante hain.',
    },
    topics: [
      {
        id: 'fnd-counting-zero',
        classId: 'foundation',
        chapterId: 'fnd-ch1',
        number: 1,
        title: {
          en: 'Counting, Comparing & The Meaning of Zero',
          hi: 'गिनती, तुलना और शून्य (0) का अर्थ',
          hinglish: 'Counting, Comparing aur Zero (0) ka Matlab',
        },
        prerequisiteTopicIds: [],
        definition: {
          en: 'Counting is matching one number name ($1, 2, 3, \\dots$) to each object so we know “how many” there are. Zero ($0$) is the number that means “none” or an empty plate.',
          hi: 'गिनती का अर्थ है हर वस्तु को एक क्रम-संख्या ($1, 2, 3, \\dots$) से मिलाना ताकि पता चले कि कुल कितनी चीज़ें हैं। शून्य ($0$) वह संख्या है जिसका अर्थ है “कुछ भी नहीं” या खाली थाली।',
          hinglish: 'Counting ka matlab hai har cheez ko $1, 2, 3, \\dots$ se match karna taaki pata chale “kitne” hain. Zero ($0$) ka matlab hota hai “bilkul kuch nahi” ya khaali plate.',
        },
        whyWeLearn: {
          en: 'We count every single day — checking how many rotis to make for dinner, counting rupees at a shop, tracking runs in cricket, or counting steps to a friend’s house.',
          hi: 'हम रोज़ गिनती का उपयोग करते हैं — रात के खाने के लिए कितनी रोटियाँ बनानी हैं, दुकान पर कितने रुपये देने हैं, या क्रिकेट में कितने रन बने।',
          hinglish: 'Hum roz counting use karte hain — ghar mein kitni roti banani hai, dukaan par kitne paise dene hain, ya cricket mein kitne runs bane.',
        },
        explanationFromScratch: [
          {
            en: 'Imagine a plate with laddoos. Touch each laddoo once with your finger and say one number aloud: $1, 2, 3, 4$. The last number you say ($4$) tells you the total laddoos on the plate!',
            hi: 'मान लीजिए थाली में लड्डू रखे हैं। अपनी उँगली से हर लड्डू को एक बार छूकर बोलें: $1, 2, 3, 4$। आखिरी संख्या ($4$) बताती है कि थाली में कुल कितने लड्डू हैं।',
            hinglish: 'Socho ek plate mein laddoo rakhe hain. Har laddoo ko ek baar touch karke bolo: $1, 2, 3, 4$. Jo last number bola ($4$), wahi total laddoo hain!',
          },
          {
            en: 'Now suppose your friends eat all $4$ laddoos. How many laddoos are left on the plate? None! In maths, we do not leave the answer blank — we write $0$ (zero). Ancient Indian mathematicians like Brahmagupta gave the world the symbol $0$!',
            hi: 'अब मान लीजिए दोस्तों ने चारों लड्डू खा लिए। थाली में कितने लड्डू बचे? एक भी नहीं! गणित में हम इसे खाली नहीं छोड़ते — हम $0$ (शून्य) लिखते हैं। भारत के महान गणितज्ञ ब्रह्मगुप्त ने दुनिया को शून्य के नियम सिखाए।',
            hinglish: 'Ab agar doston ne saare $4$ laddoo kha liye, toh plate mein kitne bache? Kuch nahi! Maths mein ise $0$ (zero) likhte hain.',
          },
          {
            en: 'To compare two groups — say $6$ marbles and $4$ marbles — line them up side by side. The group with extras left over is greater: $6 > 4$. Remember the hungry crocodile mouth ($>$ or $<$) always opens toward the BIGGER number!',
            hi: 'दो समूहों की तुलना करने के लिए — जैसे $6$ कंचे और $4$ कंचे — उन्हें आमने-सामने रखें। जिसमें ज़्यादा कंचे बचें वह बड़ा है: $6 > 4$। याद रखें, मगरमच्छ का खुला मुँह ($>$ या $<$) हमेशा बड़ी संख्या की ओर खुलता है।',
            hinglish: 'Do groups compare karne ke liye — jaise $6$ marbles aur $4$ marbles — aamne-saamne rakho. Jisme zyada hon woh bada hai: $6 > 4$. Crocodile ka munh hamesha bade number ki taraf khulta hai!',
          },
        ],
        keyTerms: [
          {
            id: 'term-digit',
            term: {en: 'Digit', hi: 'अंक (Digit)', hinglish: 'Digit (Ank)'},
            definition: {
              en: 'One of the ten basic symbols ($0, 1, 2, 3, 4, 5, 6, 7, 8, 9$) used to write any number.',
              hi: 'वे दस मूल चिह्न ($0, 1, 2, 3, 4, 5, 6, 7, 8, 9$) जिनसे दुनिया की कोई भी संख्या लिखी जाती है।',
              hinglish: 'Woh $10$ basic symbols ($0$ se $9$) jinse koi bhi number likha jata hai.',
            },
            example: '$5$ is a 1-digit number; $27$ uses digits $2$ and $7$.',
          },
          {
            id: 'term-zero',
            term: {en: 'Zero ($0$)', hi: 'शून्य (Zero)', hinglish: 'Zero ($0$)'},
            definition: {
              en: 'The number representing nothing or an empty count.',
              hi: 'वह संख्या जो “कुछ भी नहीं” या खाली मात्रा को दर्शाती है।',
              hinglish: 'Woh number jo “kuch bhi nahi” ya empty group dikhata hai.',
            },
            example: '$3 - 3 = 0$',
          },
          {
            id: 'term-compare',
            term: {en: 'Greater Than ($>$) / Less Than ($<$)', hi: 'से बड़ा ($>$) / से छोटा ($<$)', hinglish: 'Greater ($>$) / Less ($<$)'},
            definition: {
              en: 'Symbols that show which of two numbers has more value.',
              hi: 'वे चिह्न जो बताते हैं कि दो संख्याओं में कौन बड़ी और कौन छोटी है।',
              hinglish: 'Symbols jo batate hain kaunsa number bada hai aur kaunsa chhota.',
            },
            example: '$9 > 4$ and $2 < 7$',
          },
        ],
        formulas: [
          {
            id: 'fnd-f1',
            title: {en: 'Comparison Symbols', hi: 'तुलना के चिह्न', hinglish: 'Comparison Symbols'},
            latex: 'a > b \\;(\\text{greater}),\\quad a < b \\;(\\text{smaller}),\\quad a = b \\;(\\text{equal})',
            meaning: {
              en: 'The wide open side always faces the bigger number; the pointed tip points to the smaller number.',
              hi: 'चिह्न का खुला मुँह हमेशा बड़ी संख्या की ओर और नुकीला सिरा छोटी संख्या की ओर रहता है।',
              hinglish: 'Open mouth hamesha bade number ki taraf aur pointed corner chhote number ki taraf hota hai.',
            },
            rememberTrick: {
              en: 'Think of a hungry crocodile — it ALWAYS turns its open mouth to eat the larger pile of sweets!',
              hi: 'भूखा मगरमच्छ हमेशा ज़्यादा मिठाइयों वाले ढेर की तरफ मुँह खोलता है!',
              hinglish: 'Bhookha crocodile hamesha bade sweet pile ki taraf munh kholta hai!',
            },
            whenToUse: {
              en: 'Use when checking which price is cheaper, which score is higher, or arranging numbers in order.',
              hi: 'कीमतों की तुलना, क्रिकेट स्कोर जाँचने या संख्याओं को क्रम में लगाने के लिए।',
              hinglish: 'Prices compare karne, cricket score dekhne ya numbers order karne ke liye.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {
              en: 'Meera has $5$ apples and gives away all $5$ apples to her cousins. How many apples does Meera have now?',
              hi: 'मीरा के पास $5$ सेब हैं और वह पाँचों सेब अपने भाइयों को दे देती है। अब मीरा के पास कितने सेब बचे?',
              hinglish: 'Meera ke paas $5$ apples hain aur woh saare $5$ de deti hai. Ab kitne bache?',
            },
            steps: [
              {
                math: '\\text{Start} = 5\\text{ apples}',
                why: {en: 'We first note how many apples Meera had at the start.', hi: 'पहले लिखते हैं कि शुरुआत में कितने सेब थे।', hinglish: 'Pehle likha start mein kitne apples the.'},
              },
              {
                math: '5 - 5 = 0',
                why: {en: 'Taking away all $5$ leaves an empty basket, which is represented by $0$.', hi: 'सभी $5$ सेब देने पर टोकरी खाली हो गई, जिसे $0$ कहते हैं।', hinglish: 'Saare $5$ de diye toh basket khaali ho gayi, jise $0$ likhte hain.'},
              },
            ],
            answer: '$0\\text{ apples}$',
          },
          {
            level: 'medium',
            problem: {
              en: 'Put the correct sign ($>, <, =$) between $14$ and $19$.',
              hi: '$14$ और $19$ के बीच सही चिह्न ($>, <, =$) लगाएं।',
              hinglish: '$14$ aur $19$ ke beech sahi sign ($>, <, =$) lagao.',
            },
            steps: [
              {
                math: '14, 15, 16, 17, 18, 19',
                why: {en: 'In counting order, $19$ comes later than $14$, so $19$ is larger.', hi: 'गिनती में $19$, $14$ के बाद आता है, इसलिए $19$ बड़ा है।', hinglish: 'Counting mein $19$, $14$ ke baad aata hai, isliye $19$ bada hai.'},
              },
              {
                math: '14 < 19',
                why: {en: 'We point the open mouth toward the bigger number $19$.', hi: 'खुला मुँह बड़ी संख्या $19$ की तरफ रखा।', hinglish: 'Open mouth bade number $19$ ki taraf rakha.'},
              },
            ],
            answer: '$14 < 19$',
          },
          {
            level: 'hard',
            problem: {
              en: 'Arrange these cricket scores from smallest to biggest: $28, 9, 41, 0, 17$.',
              hi: 'इन क्रिकेट स्कोरों को सबसे छोटे से सबसे बड़े क्रम में लगाएं: $28, 9, 41, 0, 17$।',
              hinglish: 'In cricket scores ko smallest se biggest order mein lagao: $28, 9, 41, 0, 17$.',
            },
            steps: [
              {
                math: '\\text{1-digit scores: } 0 < 9',
                why: {en: 'A 1-digit number is always smaller than any 2-digit number, and $0$ is the smallest of all.', hi: 'एक अंक की संख्या हमेशा दो अंकों की संख्या से छोटी होती है, और $0$ सबसे छोटा है।', hinglish: '1-digit numbers hamesha 2-digit numbers se chhote hote hain, aur $0$ sabse chhota hai.'},
              },
              {
                math: '\\text{2-digit scores: } 17 < 28 < 41',
                why: {en: 'Compare the tens digit: $1$ ten ($17$) $<$ $2$ tens ($28$) $<$ $4$ tens ($41$).', hi: 'दहाई के अंक की तुलना करें: $1$ दहाई $<$ $2$ दहाई $<$ $4$ दहाई।', hinglish: 'Tens digit compare karo: $1 < 2 < 4$.'},
              },
              {
                math: '0 < 9 < 17 < 28 < 41',
                why: {en: 'Combine both lists in rising (ascending) order.', hi: 'दोनों को बढ़ते क्रम (आरोही क्रम) में जोड़ दिया।', hinglish: 'Dono ko ascending order mein jod diya.'},
              },
            ],
            answer: '$0, 9, 17, 28, 41$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Counting the same toy twice or skipping one when pointing fast.', hi: 'जल्दी गिनते समय एक ही खिलौने को दो बार गिन लेना या कोई छोड़ देना।', hinglish: 'Jaldi ginne mein ek hi toy ko do baar count kar lena.'},
            right: {en: 'Move each counted object slightly to one side so every object is counted exactly once.', hi: 'हर गिनी हुई चीज़ को हल्का सा एक तरफ सरकाते जाएं ताकि हर चीज़ ठीक एक बार गिनी जाए।', hinglish: 'Har count ki hui cheez ko side mein khiska do taaki koi double count na ho.'},
            reason: {en: 'One-to-one matching guarantees an accurate count.', hi: 'एक वस्तु = एक संख्या नियम से गलती नहीं होती।', hinglish: 'Ek object = ek number rule se counting 100% accurate hoti hai.'},
          },
          {
            wrong: {en: 'Writing $12 > 21$ by confusing the direction of $>$ and $<$.', hi: '$>$ और $<$ की दिशा उलटी लगाकर $12 > 21$ लिख देना।', hinglish: '$>$ aur $<$ ulta laga kar $12 > 21$ likh dena.'},
            right: {en: 'Write $12 < 21$ because the open side must face $21$.', hi: '$12 < 21$ लिखें क्योंकि खुला मुँह बड़ी संख्या $21$ की तरफ होना चाहिए।', hinglish: '$12 < 21$ likho kyunki open mouth hamesha bade number $21$ ki taraf hota hai.'},
            reason: {en: 'Always check which number is bigger before drawing the open mouth.', hi: 'चिह्न बनाने से पहले हमेशा बड़ी संख्या पहचान लें।', hinglish: 'Sign banane se pehle bada number pehchan lo.'},
          },
        ],
        practiceQuestions: [
          {
            id: 'fnd-q1-1',
            difficulty: 'easy',
            question: {en: 'A jar has $7$ toffees. You eat all $7$. Which number shows how many toffees remain?', hi: 'डिब्बे में $7$ टॉफी थीं। आपने सभी $7$ खा लीं। अब कितनी टॉफी बचीं?', hinglish: 'Jar mein $7$ toffees thin. Saari $7$ kha li. Kitni bachi?'},
            options: ['$1$', '$0$', '$7$', '$14$'],
            correctIndex: 1,
            hint: {en: 'When a jar is completely empty, what number represents “none”?', hi: 'जब डिब्बा बिल्कुल खाली हो तो कौन सी संख्या लिखते हैं?', hinglish: 'Jab jar bilkul khaali ho toh kaunsa number likhte hain?'},
            solution: {en: '$7 - 7 = 0$. Zero means none are left in the jar.', hi: '$7 - 7 = 0$। शून्य का अर्थ है एक भी टॉफी नहीं बची।', hinglish: '$7 - 7 = 0$. Zero ka matlab koi toffee nahi bachi.'},
          },
          {
            id: 'fnd-q1-2',
            difficulty: 'medium',
            question: {en: 'Which statement is TRUE?', hi: 'इनमें से कौन सा कथन सही है?', hinglish: 'Inme se kaunsa statement TRUE hai?'},
            options: ['$25 < 19$', '$31 > 29$', '$18 = 81$', '$40 < 4$'],
            correctIndex: 1,
            hint: {en: 'Check which statement has the open mouth facing the larger number.', hi: 'देखें कि किस विकल्प में खुला मुँह बड़ी संख्या की ओर है।', hinglish: 'Dekho kis option mein open mouth bade number ki taraf hai.'},
            solution: {en: '$31$ comes after $29$, so $31$ is greater than $29$: $31 > 29$.', hi: '$31$, $29$ से बड़ा है, इसलिए $31 > 29$ बिल्कुल सही है।', hinglish: '$31$, $29$ se bada hai, isliye $31 > 29$ bilkul sahi hai.'},
          },
          {
            id: 'fnd-q1-3',
            difficulty: 'hard',
            question: {en: 'Which list is arranged from SMALLEST to BIGGEST?', hi: 'कौन सी सूची सबसे छोटे से सबसे बड़े क्रम में है?', hinglish: 'Kaunsi list SMALLEST se BIGGEST order mein hai?'},
            options: ['$12, 8, 20, 35$', '$0, 11, 24, 19$', '$5, 16, 29, 42$', '$50, 40, 30, 20$'],
            correctIndex: 2,
            hint: {en: 'Check that EVERY next number is bigger than the one before it.', hi: 'जाँचें कि हर अगली संख्या पिछली संख्या से बड़ी हो।', hinglish: 'Check karo ki har agla number pichhle se bada ho.'},
            solution: {en: 'In $5, 16, 29, 42$, each number increases cleanly: $5 < 16 < 29 < 42$.', hi: '$5 < 16 < 29 < 42$ बिल्कुल सही बढ़ते क्रम में है।', hinglish: '$5 < 16 < 29 < 42$ bilkul sahi ascending order hai.'},
          },
        ],
        revisionLines: [
          {en: '1. Counting matches each object to one number ($1, 2, 3, \\dots$); the last number is the total.', hi: '1. गिनती में हर वस्तु को एक संख्या से मिलाते हैं; आखिरी संख्या कुल मात्रा होती है।', hinglish: '1. Har cheez ko ek number se match karo; last number total hota hai.'},
          {en: '2. Zero ($0$) means none or an empty group.', hi: '2. शून्य ($0$) का अर्थ है कुछ भी नहीं।', hinglish: '2. Zero ($0$) ka matlab kuch nahi.'},
          {en: '3. Only ten digits ($0$–$9$) build every number in mathematics.', hi: '3. केवल दस अंक ($0$–$9$) दुनिया की हर संख्या बनाते हैं।', hinglish: '3. Sirf $10$ digits ($0$–$9$) saare numbers banate hain.'},
          {en: '4. The open mouth of $>$ or $<$ always faces the bigger number.', hi: '4. $>$ या $<$ का खुला मुँह हमेशा बड़ी संख्या की ओर खुलता है।', hinglish: '4. $>$ aur $<$ ka open mouth hamesha bade number ki taraf khulta hai.'},
          {en: '5. Ascending order goes small $\\to$ big; descending goes big $\\to$ small.', hi: '5. आरोही क्रम छोटे से बड़ा और अवरोही क्रम बड़े से छोटा होता है।', hinglish: '5. Ascending = small se big; Descending = big se small.'},
        ],
      },
      {
        id: 'fnd-place-value',
        classId: 'foundation',
        chapterId: 'fnd-ch1',
        number: 2,
        title: {
          en: 'Place Value: Ones, Tens & Hundreds',
          hi: 'स्थानीय मान: इकाई, दहाई और सैकड़ा',
          hinglish: 'Place Value: Ones, Tens aur Hundreds',
        },
        prerequisiteTopicIds: ['fnd-counting-zero'],
        definition: {
          en: 'Place value tells us how much a digit is worth based on WHERE it sits inside a number. In $35$, the digit $3$ sits in the tens seat, so its value is $30$, not $3$.',
          hi: 'स्थानीय मान बताता है कि किसी संख्या में एक अंक अपने स्थान के कारण कितना मूल्य रखता है। जैसे $35$ में $3$ दहाई के स्थान पर है, इसलिए उसका मान $30$ है, केवल $3$ नहीं।',
          hinglish: 'Place value batata hai ki kisi digit ki value uski SEAT (position) ke hisaab se kitni hai. Jaise $35$ mein $3$ tens ki seat par hai, toh uski value $30$ hai.',
        },
        whyWeLearn: {
          en: 'Our money uses place value! Paying ₹245 means $2$ notes of ₹100, $4$ notes of ₹10, and $5$ coins of ₹1. Understanding place value makes addition, subtraction, and big numbers effortless.',
          hi: 'हमारे रुपये-पैसे भी स्थानीय मान पर चलते हैं! ₹245 देने का मतलब है ₹100 के $2$ नोट, ₹10 के $4$ नोट और ₹1 के $5$ सिक्के।',
          hinglish: 'Indian currency bhi place value par chalti hai! ₹245 = ₹100 ke $2$ notes + ₹10 ke $4$ notes + ₹1 ke $5$ coins.',
        },
        explanationFromScratch: [
          {
            en: 'Imagine you have $14$ wooden matchsticks. Carrying $14$ loose sticks is messy! So every time you collect $10$ sticks, tie them with a rubber band into $1$ neat bundle called a “Ten”.',
            hi: 'कल्पना करें आपके पास $14$ तीलियाँ हैं। खुली तीलियाँ गिनना मुश्किल है, इसलिए हर $10$ तीलियों को रबर बैंड से बाँधकर $1$ “दहाई” (बंडल) बना दें।',
            hinglish: 'Socho aapke paas $14$ sticks hain. Har $10$ sticks ko rubber band se bandh kar $1$ bundle (Ten) bana lo!',
          },
          {
            en: 'Now $14$ sticks become $1$ bundle of ten + $4$ loose sticks (ones). That is why we write $1$ on the left (Tens seat) and $4$ on the right (Ones seat): $14 = 10 + 4$.',
            hi: 'अब $14$ तीलियाँ बन गईं $1$ बंडल (दहाई) और $4$ खुली तीलियाँ (इकाई)। इसलिए बाईं ओर $1$ और दाईं ओर $4$ लिखते हैं: $14 = 10 + 4$।',
            hinglish: 'Ab $14$ bana $1$ ten-bundle + $4$ loose ones: $14 = 10 + 4$.',
          },
          {
            en: 'When you collect $10$ bundles of ten, tie them into $1$ big box called a “Hundred” ($100$). Look at $205$: $2$ big hundred-boxes, $0$ ten-bundles (that is why $0$ holds the middle seat!), and $5$ loose ones.',
            hi: 'जब $10$ दहाई के बंडल इकट्ठे हो जाएं, तो उन्हें मिलाकर $1$ “सैकड़ा” ($100$) का बड़ा डिब्बा बनता है। $205$ में $2$ सैकड़े, $0$ दहाई (बीच की कुर्सी $0$ ने संभाली है!) और $5$ इकाई हैं।',
            hinglish: 'Jab $10$ ten-bundles ban jayein toh $1$ Hundred ($100$) box banta hai. $205$ mein $2$ hundreds, $0$ tens aur $5$ ones hain.',
          },
        ],
        keyTerms: [
          {
            id: 'term-place-value',
            term: {en: 'Place Value', hi: 'स्थानीय मान (Place Value)', hinglish: 'Place Value'},
            definition: {
              en: 'The true value of a digit depending on whether it is in the Ones, Tens, or Hundreds position.',
              hi: 'इकाई, दहाई या सैकड़ा स्थान के अनुसार अंक का वास्तविक मान।',
              hinglish: 'Ones, Tens ya Hundreds position ke hisaab se digit ki asli value.',
            },
            example: 'In $482$, place value of $8$ is $80$.',
          },
          {
            id: 'term-face-value',
            term: {en: 'Face Value', hi: 'अंकित मान (Face Value)', hinglish: 'Face Value'},
            definition: {
              en: 'The digit itself as it looks, no matter where it sits.',
              hi: 'अंक स्वयं जैसा दिखता है, चाहे वह किसी भी स्थान पर हो।',
              hinglish: 'Digit khud jaisa dikhta hai, chahe kahin bhi baitha ho.',
            },
            example: 'In $482$, face value of $8$ is simply $8$.',
          },
          {
            id: 'term-expanded-form',
            term: {en: 'Expanded Form', hi: 'विस्तारित रूप (Expanded Form)', hinglish: 'Expanded Form'},
            definition: {
              en: 'Writing a number as the sum of the place values of all its digits.',
              hi: 'किसी संख्या को उसके सभी अंकों के स्थानीय मानों के योग के रूप में लिखना।',
              hinglish: 'Kisi number ko uske saare digits ki place values ke sum mein likhna.',
            },
            example: '$364 = 300 + 60 + 4$',
          },
        ],
        formulas: [
          {
            id: 'fnd-f2',
            title: {en: '3-Digit Expanded Form', hi: 'तीन अंकों का विस्तारित रूप', hinglish: '3-Digit Expanded Form'},
            latex: '\\overline{H\\,T\\,O} = H \\times 100 + T \\times 10 + O \\times 1',
            meaning: {
              en: 'Multiply the Hundreds digit by $100$, the Tens digit by $10$, and the Ones digit by $1$, then add them together.',
              hi: 'सैकड़ा अंक को $100$ से, दहाई को $10$ से और इकाई को $1$ से गुणा करके जोड़ दें।',
              hinglish: 'Hundreds digit $\\times 100$ + Tens digit $\\times 10$ + Ones digit $\\times 1$.',
            },
            rememberTrick: {
              en: 'Count digits to the right — put that many zeros behind the digit! ($4$ in $472$ has 2 digits to its right $\\to 400$).',
              hi: 'अंक के दाईं ओर जितने अंक हों, उतने शून्य पीछे लगा दें! ($472$ में $4$ के दाएँ 2 अंक $\\to 400$)।',
              hinglish: 'Digit ke right mein jitne digits hain, utne zeros laga do! ($472 \\to 400$).',
            },
            whenToUse: {
              en: 'Use whenever breaking apart numbers for mental maths, column addition, or writing cheques.',
              hi: 'मानसिक जोड़-घटाव करने, संख्याओं की तुलना करने या चेक लिखने में।',
              hinglish: 'Mental math karne, numbers compare karne ya column addition mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'Write $58$ in expanded form.', hi: '$58$ को विस्तारित रूप में लिखें।', hinglish: '$58$ ko expanded form mein likho.'},
            steps: [
              {math: '5\\text{ tens} = 5 \\times 10 = 50', why: {en: '$5$ sits in the Tens place.', hi: '$5$ दहाई के स्थान पर है।', hinglish: '$5$ tens place par hai.'}},
              {math: '8\\text{ ones} = 8 \\times 1 = 8', why: {en: '$8$ sits in the Ones place.', hi: '$8$ इकाई के स्थान पर है।', hinglish: '$8$ ones place par hai.'}},
              {math: '58 = 50 + 8', why: {en: 'Add the place values together.', hi: 'दोनों स्थानीय मानों को जोड़ दिया।', hinglish: 'Dono place values ko add kar diya.'}},
            ],
            answer: '$50 + 8$',
          },
          {
            level: 'medium',
            problem: {en: 'Find the place value of $6$ in $609$.', hi: '$609$ में $6$ का स्थानीय मान बताएं।', hinglish: '$609$ mein $6$ ki place value nikalo.'},
            steps: [
              {math: '\\text{H} = 6,\\; \\text{T} = 0,\\; \\text{O} = 9', why: {en: 'Label seats from right to left: Ones ($9$), Tens ($0$), Hundreds ($6$).', hi: 'दाएँ से बाएँ स्थान पहचानें: इकाई ($9$), दहाई ($0$), सैकड़ा ($6$)।', hinglish: 'Right se left seats dekho: Ones ($9$), Tens ($0$), Hundreds ($6$).'}},
              {math: '6 \\times 100 = 600', why: {en: 'Because $6$ is in the Hundreds seat, its value is $600$.', hi: '$6$ सैकड़े के स्थान पर है, अतः मान $600$ है।', hinglish: '$6$ hundreds seat par hai, toh value $600$ hui.'}},
            ],
            answer: '$600$',
          },
          {
            level: 'hard',
            problem: {
              en: 'What is the difference between the place value and face value of $7$ in $473$?',
              hi: '$473$ में $7$ के स्थानीय मान और अंकित मान का अंतर क्या है?',
              hinglish: '$473$ mein $7$ ki place value aur face value ka difference kya hai?',
            },
            steps: [
              {math: '\\text{Place value of } 7 = 70', why: {en: '$7$ sits in the Tens place in $473$.', hi: '$473$ में $7$ दहाई के स्थान पर है।', hinglish: '$473$ mein $7$ tens place par hai.'}},
              {math: '\\text{Face value of } 7 = 7', why: {en: 'Face value is always the digit itself.', hi: 'अंकित मान हमेशा वही अंक होता है।', hinglish: 'Face value hamesha digit khud hota hai.'}},
              {math: '70 - 7 = 63', why: {en: 'Subtract face value from place value to get the difference.', hi: 'स्थानीय मान में से अंकित मान घटाया।', hinglish: 'Place value se face value minus kiya.'}},
            ],
            answer: '$63$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Writing “two hundred five” as $2005$ instead of $205$.', hi: '“दो सौ पाँच” को $205$ की जगह $2005$ लिख देना।', hinglish: '“Two hundred five” ko $205$ ki jagah $2005$ likh dena.'},
            right: {en: 'Use $3$ seats for a hundreds number: $H=2, T=0, O=5 \\to 205$.', hi: 'सैकड़े की संख्या में केवल $3$ स्थान होते हैं: $H=2, T=0, O=5 \\to 205$।', hinglish: 'Hundreds number mein sirf $3$ seats hoti hain: $205$.'},
            reason: {en: 'Putting $00$ after $2$ accidentally pushes $2$ into the Thousands seat!', hi: '$2$ के बाद दो शून्य लगाने से $2$ हज़ार के स्थान पर चला जाता है।', hinglish: '$2$ ke baad $00$ lagane se woh $2000$ ban jata hai!'},
          },
        ],
        practiceQuestions: [
          {
            id: 'fnd-q2-1',
            difficulty: 'easy',
            question: {en: 'How many tens and ones make $46$?', hi: '$46$ में कितनी दहाई और कितनी इकाई होती हैं?', hinglish: '$46$ mein kitne tens aur kitne ones hain?'},
            options: ['$6$ tens and $4$ ones', '$4$ tens and $6$ ones', '$40$ tens and $6$ ones', '$4$ tens and $60$ ones'],
            correctIndex: 1,
            hint: {en: 'Left digit is tens, right digit is ones.', hi: 'बायाँ अंक दहाई और दायाँ अंक इकाई है।', hinglish: 'Left digit tens aur right digit ones hota hai.'},
            solution: {en: '$46 = 40 + 6 = 4$ tens and $6$ ones.', hi: '$46 = 40 + 6 = 4$ दहाई और $6$ इकाई।', hinglish: '$46 = 40 + 6 = 4$ tens aur $6$ ones.'},
          },
          {
            id: 'fnd-q2-2',
            difficulty: 'medium',
            question: {en: 'Which number equals $300 + 0 + 8$?', hi: '$300 + 0 + 8$ किस संख्या के बराबर है?', hinglish: '$300 + 0 + 8$ kaunsa number hai?'},
            options: ['$38$', '$380$', '$308$', '$3008$'],
            correctIndex: 2,
            hint: {en: 'Keep $0$ in the middle Tens seat so $3$ stays in the Hundreds seat.', hi: 'दहाई के खाली स्थान पर $0$ रखें।', hinglish: 'Middle Tens seat par $0$ rakho.'},
            solution: {en: '$3$ hundreds, $0$ tens, $8$ ones gives $308$.', hi: '$3$ सैकड़े, $0$ दहाई और $8$ इकाई $= 308$।', hinglish: '$3$ hundreds, $0$ tens, $8$ ones $= 308$.'},
          },
          {
            id: 'fnd-q2-3',
            difficulty: 'hard',
            question: {en: 'In $757$, how many times bigger is the left $7$ than the right $7$?', hi: '$757$ में बाईं ओर का $7$, दाईं ओर के $7$ से कितना गुना बड़ा है?', hinglish: '$757$ mein left wala $7$, right wale $7$ se kitne guna bada hai?'},
            options: ['$10$ times', '$100$ times', '$70$ times', 'Same value'],
            correctIndex: 1,
            hint: {en: 'Left $7$ is worth $700$; right $7$ is worth $7$.', hi: 'बायाँ $7 = 700$ और दायाँ $7 = 7$ है।', hinglish: 'Left $7 = 700$ aur right $7 = 7$.'},
            solution: {en: '$700 \\div 7 = 100$. Moving two seats left multiplies a digit’s value by $100$.', hi: '$700 \\div 7 = 100$ गुना बड़ा है।', hinglish: '$700 \\div 7 = 100$ times bada hai.'},
          },
        ],
        revisionLines: [
          {en: '1. Place value depends on a digit’s seat (Ones, Tens, Hundreds).', hi: '1. स्थानीय मान अंक के स्थान (इकाई, दहाई, सैकड़ा) पर निर्भर करता है।', hinglish: '1. Place value digit ki seat par depend karti hai.'},
          {en: '2. $10$ ones make $1$ ten; $10$ tens make $1$ hundred.', hi: '2. $10$ इकाई = $1$ दहाई; $10$ दहाई = $1$ सैकड़ा।', hinglish: '2. $10$ ones = $1$ ten; $10$ tens = $1$ hundred.'},
          {en: '3. Face value never changes — it is always the digit itself.', hi: '3. अंकित मान कभी नहीं बदलता — वह स्वयं वही अंक है।', hinglish: '3. Face value kabhi nahi badalti.'},
          {en: '4. Zero holds empty seats so other digits keep their true value (like $205$).', hi: '4. शून्य खाली स्थान संभालता है (जैसे $205$ में)।', hinglish: '4. Zero khaali seats ko hold karta hai (jaise $205$).'},
          {en: '5. Expanded form splits a number into its seat values: $342 = 300 + 40 + 2$.', hi: '5. विस्तारित रूप संख्या को टुकड़ों में दिखाता है: $342 = 300 + 40 + 2$।', hinglish: '5. Expanded form: $342 = 300 + 40 + 2$.'},
        ],
      },
    ],
  },
  {
    id: 'fnd-ch2',
    classId: 'foundation',
    number: 2,
    title: {
      en: 'What +, −, ×, ÷ Truly Mean & How They Work',
      hi: '+, −, ×, ÷ का असली अर्थ और कार्यप्रणाली',
      hinglish: '+, −, ×, ÷ ka Asli Matlab aur Kaise Kaam Karte Hain',
    },
    summary: {
      en: 'Discover the four core actions of all mathematics using chapatis, sweets, and equal sharing.',
      hi: 'रोटी, मिठाई और बराबर बाँटने के उदाहरणों से गणित की चारों मूल संक्रियाओं को जड़ से समझें।',
      hinglish: 'Roti, sweets aur equal sharing se maths ke chaaron operations ko root se samjho.',
    },
    topics: [
      {
        id: 'fnd-add-sub',
        classId: 'foundation',
        chapterId: 'fnd-ch2',
        number: 1,
        title: {
          en: 'Addition (+) & Subtraction (−) from Scratch',
          hi: 'जोड़ (+) और घटाव (−) बिल्कुल शुरुआत से',
          hinglish: 'Addition (+) aur Subtraction (−) Zero se',
        },
        prerequisiteTopicIds: ['fnd-counting-zero', 'fnd-place-value'],
        definition: {
          en: 'Addition ($+$) means putting two or more groups together to find the total (sum). Subtraction ($-$) means taking away part of a group, or finding the gap (difference) between two numbers.',
          hi: 'जोड़ ($+$) का अर्थ है दो या अधिक समूहों को मिलाकर कुल योग निकालना। घटाव ($-$) का अर्थ है किसी समूह से कुछ हिस्सा निकालना या दो संख्याओं के बीच का अंतर जानना।',
          hinglish: 'Addition ($+$) matlab groups ko milakar total (sum) nikalna. Subtraction ($-$) matlab kuch hata dena ya do numbers ka gap (difference) nikalna.',
        },
        whyWeLearn: {
          en: 'You use addition to total a grocery bill or cricket score, and subtraction to check the change a shopkeeper returns to you!',
          hi: 'किराने का कुल बिल जोड़ने में जोड़ और दुकानदार से बचे हुए रुपये (छुट्टे) गिनने में घटाव काम आता है।',
          hinglish: 'Grocery bill total karne mein addition aur dukaan par change (baaki paise) check karne mein subtraction use hota hai.',
        },
        explanationFromScratch: [
          {
            en: 'Suppose Grandma makes $4$ hot chapatis and then makes $3$ more. Put them in one casserole and count together: $4 + 3 = 7$ chapatis. Notice that $3 + 4$ also gives $7$ — order does not change the total!',
            hi: 'मान लीजिए दादी ने पहले $4$ गरम रोटियाँ बनाईं और फिर $3$ और बनाईं। सबको मिलाकर गिनें: $4 + 3 = 7$ रोटियाँ। ध्यान दें, $3 + 4$ भी $7$ ही होता है!',
            hinglish: 'Socho pehle $4$ chapati bani aur phir $3$ aur. Total hui $4 + 3 = 7$. Order badlo tab bhi $3 + 4 = 7$ hi rehta hai!',
          },
          {
            en: 'Now you eat $2$ chapatis from the $7$ in the casserole. How many are left? Hop $2$ steps backward from $7$: $7 \\to 6 \\to 5$. So $7 - 2 = 5$.',
            hi: 'अब आपने $7$ में से $2$ रोटियाँ खा लीं। कितनी बचीं? $7$ से $2$ कदम पीछे गिनें: $7 \\to 6 \\to 5$। यानी $7 - 2 = 5$।',
            hinglish: 'Ab $7$ mein se $2$ kha li. $7$ se $2$ steps peeche gino: $7 \\to 6 \\to 5$. Toh $7 - 2 = 5$.',
          },
          {
            en: 'Addition and subtraction are best friends (opposites)! If $4 + 3 = 7$, then immediately $7 - 3 = 4$ and $7 - 4 = 3$. You can ALWAYS check a subtraction answer by adding back!',
            hi: 'जोड़ और घटाव एक-दूसरे के उल्टे मित्र हैं! यदि $4 + 3 = 7$, तो $7 - 3 = 4$ और $7 - 4 = 3$। आप अपने घटाव का उत्तर हमेशा जोड़कर जाँच सकते हैं।',
            hinglish: 'Plus aur minus ek-doosre ke opposite dost hain! $7 - 2 = 5$ check karna ho toh $5 + 2 = 7$ jod kar dekh lo!',
          },
        ],
        keyTerms: [
          {
            id: 'term-sum',
            term: {en: 'Sum', hi: 'योगफल (Sum)', hinglish: 'Sum (Total)'},
            definition: {en: 'The final total obtained after adding numbers.', hi: 'संख्याओं को जोड़ने पर मिलने वाला कुल परिणाम।', hinglish: 'Numbers ko add karne ke baad milne wala total.'},
            example: 'In $8 + 5 = 13$, the sum is $13$.',
          },
          {
            id: 'term-difference',
            term: {en: 'Difference', hi: 'अंतर (Difference)', hinglish: 'Difference (Antar)'},
            definition: {en: 'The result obtained after subtracting one number from another.', hi: 'एक संख्या में से दूसरी घटाने पर मिलने वाला परिणाम।', hinglish: 'Ek number se doosra minus karne par jo milta hai.'},
            example: 'In $15 - 6 = 9$, the difference is $9$.',
          },
        ],
        formulas: [
          {
            id: 'fnd-f3',
            title: {en: 'Zero & Opposite Check Rules', hi: 'शून्य और जाँच के नियम', hinglish: 'Zero & Check Rules'},
            latex: 'a + 0 = a,\\quad a - 0 = a,\\quad a + b = c \\iff c - b = a',
            meaning: {
              en: 'Adding or subtracting $0$ changes nothing. And you can verify any subtraction $c - b = a$ by checking if $a + b = c$.',
              hi: '$0$ जोड़ने या घटाने से संख्या नहीं बदलती। हर घटाव $c - b = a$ की जाँच $a + b = c$ से की जा सकती है।',
              hinglish: '$0$ add/minus karne se number wahi rehta hai. Subtraction check karne ke liye answer mein wapas jod do!',
            },
            rememberTrick: {
              en: 'Plus = Walk Right on the number line. Minus = Walk Left!',
              hi: 'जोड़ (+) = आगे बढ़ना। घटाव (−) = पीछे लौटना!',
              hinglish: 'Plus (+) = Aage badho. Minus (−) = Peeche jao!',
            },
            whenToUse: {
              en: 'Use whenever combining totals, finding what remains, or checking change at a shop.',
              hi: 'कुल जोड़, शेष राशि या तुलना करने के हर सवाल में।',
              hinglish: 'Total nikalne, bacha hua calculate karne ya answer verify karne mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'A boy has $8$ marbles and wins $5$ more. How many marbles does he have now?', hi: 'एक लड़के के पास $8$ कंचे हैं और वह $5$ और जीत लेता है। अब कुल कितने कंचे हुए?', hinglish: 'Ek ladke ke paas $8$ marbles hain aur $5$ aur jeet liye. Total kitne hue?'},
            steps: [
              {math: '8 + 5', why: {en: '“More” tells us to combine both groups using addition.', hi: '“और मिलना” मतलब दोनों समूहों को जोड़ना है।', hinglish: '“Aur mile” matlab dono ko add karna hai.'}},
              {math: '8 + 2 + 3 = 10 + 3 = 13', why: {en: 'Split $5$ into $2 + 3$ so $8 + 2$ neatly makes $10$!', hi: '$5$ को $2 + 3$ में तोड़ा ताकि $8 + 2 = 10$ बन जाए।', hinglish: '$5$ ko $2 + 3$ mein toda taaki $8 + 2 = 10$ ban jaye!'}},
            ],
            answer: '$13\\text{ marbles}$',
          },
          {
            level: 'medium',
            problem: {en: 'You give a ₹50 note for a ₹32 notebook. How much change should you get back?', hi: 'आपने ₹32 की कॉपी के लिए ₹50 का नोट दिया। दुकानदार कितने रुपये वापस करेगा?', hinglish: '₹32 ki copy ke liye ₹50 diye. Kitna change wapas milega?'},
            steps: [
              {math: '50 - 32', why: {en: 'Subtract the cost from the money you paid.', hi: 'दिए गए पैसों में से कॉपी की कीमत घटाएंगे।', hinglish: 'Diye gaye paise se cost minus karenge.'}},
              {math: '32 \\xrightarrow{+8} 40 \\xrightarrow{+10} 50', why: {en: 'Count up from $32$ to $50$: $8$ takes you to $40$, and $10$ more takes you to $50$.', hi: '$32$ से $50$ तक गिनें: $+8$ से $40$, और $+10$ से $50$।', hinglish: '$32$ se $40$ tak $+8$, phir $40$ se $50$ tak $+10$.'}},
              {math: '8 + 10 = 18 \\quad (\\text{Check: } 32 + 18 = 50)', why: {en: 'Total jump is $18$, verified by adding back!', hi: 'कुल अंतर $18$ है; जाँच: $32 + 18 = 50$।', hinglish: 'Total $18$ rupees, aur check bhi ho gaya: $32 + 18 = 50$!'}},
            ],
            answer: '$₹18$',
          },
          {
            level: 'hard',
            problem: {en: 'A bus starts with $26$ passengers. At the first stop, $9$ get off and $14$ get on. How many are on the bus now?', hi: 'एक बस में $26$ यात्री हैं। पहले स्टॉप पर $9$ उतर गए और $14$ चढ़ गए। अब बस में कितने यात्री हैं?', hinglish: 'Bus mein $26$ log hain. Pehle stop par $9$ utar gaye aur $14$ chadh gaye. Ab kitne log hain?'},
            steps: [
              {math: '26 - 9 = 17', why: {en: 'First subtract the $9$ passengers who got off.', hi: 'पहले उतरे हुए $9$ यात्रियों को घटाया।', hinglish: 'Pehle jo $9$ log utre unhe minus kiya.'}},
              {math: '17 + 14 = 17 + 10 + 4 = 31', why: {en: 'Next add the $14$ new passengers who boarded.', hi: 'फिर चढ़े हुए $14$ यात्रियों को जोड़ दिया।', hinglish: 'Phir jo $14$ naye log chadhe unhe add kar diya.'}},
            ],
            answer: '$31\\text{ passengers}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Thinking $5 - 9$ is the same as $9 - 5$.', hi: 'यह मान लेना कि $5 - 9$ और $9 - 5$ बराबर हैं।', hinglish: 'Yeh sochna ki $5 - 9$ aur $9 - 5$ same hain.'},
            right: {en: 'Order matters in subtraction! Always keep the starting total first.', hi: 'घटाव में क्रम बदल नहीं सकते — मूल संख्या हमेशा पहले रहती है।', hinglish: 'Subtraction mein order matter karta hai — starting number hamesha pehle rehta hai.'},
            reason: {en: 'You cannot physically take $9$ rotis off a plate that only has $5$.', hi: '$5$ रोटियों वाली थाली से $9$ रोटियाँ नहीं निकाली जा सकतीं।', hinglish: 'Agar plate mein $5$ roti hain toh $9$ nahi nikal sakte.'},
          },
        ],
        practiceQuestions: [
          {
            id: 'fnd-q3-1',
            difficulty: 'easy',
            question: {en: 'What is $9 + 6$?', hi: '$9 + 6$ कितना होता है?', hinglish: '$9 + 6$ kitna hota hai?'},
            options: ['$14$', '$15$', '$16$', '$13$'],
            correctIndex: 1,
            hint: {en: 'Give $1$ from $6$ to $9$ to make $10 + 5$!', hi: '$6$ में से $1$ लेकर $9$ को $10$ बना दें: $10 + 5$।', hinglish: '$6$ se $1$ lekar $9$ ko $10$ bana do: $10 + 5$!'},
            solution: {en: '$9 + 6 = (9 + 1) + 5 = 10 + 5 = 15$.', hi: '$9 + 6 = 10 + 5 = 15$।', hinglish: '$9 + 6 = 10 + 5 = 15$.'},
          },
          {
            id: 'fnd-q3-2',
            difficulty: 'medium',
            question: {en: 'A basket has $42$ mangoes. $15$ are eaten. How many remain?', hi: 'टोकरी में $42$ आम हैं। $15$ खा लिए गए। कितने बचे?', hinglish: 'Basket mein $42$ aam hain. $15$ kha liye. Kitne bache?'},
            options: ['$27$', '$33$', '$37$', '$25$'],
            correctIndex: 0,
            hint: {en: 'First subtract $10$ from $42$ ($32$), then subtract $5$.', hi: 'पहले $42$ में से $10$ घटाएं ($32$), फिर $5$ घटाएं।', hinglish: 'Pehle $42 - 10 = 32$, phir $32 - 5$ karo.'},
            solution: {en: '$42 - 10 = 32$, then $32 - 5 = 27$. Check: $27 + 15 = 42$.', hi: '$42 - 15 = 27$। जाँच: $27 + 15 = 42$।', hinglish: '$42 - 15 = 27$. Check: $27 + 15 = 42$.'},
          },
          {
            id: 'fnd-q3-3',
            difficulty: 'hard',
            question: {en: 'What number fills the blank: $\\underline{\\quad} + 18 = 45$?', hi: 'खाली स्थान में कौन सी संख्या आएगी: $\\underline{\\quad} + 18 = 45$?', hinglish: 'Blank mein kya aayega: $\\underline{\\quad} + 18 = 45$?'},
            options: ['$63$', '$27$', '$33$', '$23$'],
            correctIndex: 1,
            hint: {en: 'Use the opposite rule: subtract $18$ from $45$!', hi: 'उल्टा नियम लगाएं: $45 - 18$ निकालें।', hinglish: 'Opposite rule: $45 - 18$ nikalo!'},
            solution: {en: '$45 - 18 = 27$. Check: $27 + 18 = 45$.', hi: '$45 - 18 = 27$। जाँच: $27 + 18 = 45$।', hinglish: '$45 - 18 = 27$. Check: $27 + 18 = 45$.'},
          },
        ],
        revisionLines: [
          {en: '1. Addition ($+$) joins groups together; order does not change the sum.', hi: '1. जोड़ ($+$) समूहों को मिलाता है; क्रम बदलने से योग नहीं बदलता।', hinglish: '1. Addition groups ko milata hai; order se sum nahi badalta.'},
          {en: '2. Subtraction ($-$) removes part of a group or finds the difference.', hi: '2. घटाव ($-$) शेष या अंतर बताता है।', hinglish: '2. Subtraction bacha hua ya difference batata hai.'},
          {en: '3. Order DOES matter in subtraction ($9 - 5 \\ne 5 - 9$).', hi: '3. घटाव में क्रम महत्वपूर्ण होता है।', hinglish: '3. Subtraction mein order important hota hai.'},
          {en: '4. “Make 10” makes mental addition super fast ($8 + 5 = 10 + 3 = 13$).', hi: '4. “10 बनाओ” ट्रिक से मानसिक जोड़ झटपट होता है।', hinglish: '4. “Make 10” trick mental addition ko fast banati hai.'},
          {en: '5. Always verify subtraction by adding your answer back!', hi: '5. घटाव की जाँच हमेशा उत्तर को वापस जोड़कर करें।', hinglish: '5. Subtraction ko hamesha wapas add karke check karo!'},
        ],
      },
      {
        id: 'fnd-mul-div',
        classId: 'foundation',
        chapterId: 'fnd-ch2',
        number: 2,
        title: {
          en: 'Multiplication (×) & Division (÷) from Scratch',
          hi: 'गुणा (×) और भाग (÷) बिल्कुल शुरुआत से',
          hinglish: 'Multiplication (×) aur Division (÷) Zero se',
        },
        prerequisiteTopicIds: ['fnd-add-sub'],
        definition: {
          en: 'Multiplication ($\\times$) is fast repeated addition of equal groups. Division ($\\div$) is sharing a total fairly into equal groups, or finding how many equal groups fit inside.',
          hi: 'गुणा ($\\times$) बराबर समूहों को बार-बार जोड़ने का तेज़ तरीका है। भाग ($\\div$) किसी कुल मात्रा को बराबर हिस्सों में बाँटने का तरीका है।',
          hinglish: 'Multiplication ($\\times$) equal groups ko jaldi add karne ka shortcut hai. Division ($\\div$) kisi total ko barabar-barabar share karna hai.',
        },
        whyWeLearn: {
          en: 'Buying $6$ packets of ₹10 biscuits uses multiplication ($6 \\times 10 = ₹60$). Splitting $20$ gulab jamuns fairly among $5$ cousins uses division ($20 \\div 5 = 4$ each)!',
          hi: '₹10 वाले $6$ बिस्कुट पैकेट की कीमत गुणा ($6 \\times 10 = ₹60$) से निकलती है। $20$ गुलाब जामुन $5$ बच्चों में बराबर बाँटना भाग ($20 \\div 5 = 4$) है।',
          hinglish: '₹10 ke $6$ biscuit packets ka bill multiplication hai ($6 \\times 10 = ₹60$), aur $20$ gulab jamun $5$ doston mein share karna division ($20 \\div 5 = 4$)!',
        },
        explanationFromScratch: [
          {
            en: 'Suppose $4$ friends each bring $3$ samosas to a picnic. Instead of writing $3 + 3 + 3 + 3 = 12$, maths gives us a neat shortcut: $4 \\times 3 = 12$ (“$4$ groups of $3$ make $12$”).',
            hi: 'मान लीजिए $4$ दोस्त पिकनिक पर $3$-$3$ समोसे लाए। $3 + 3 + 3 + 3$ लिखने के बजाय हम संक्षिप्त रूप में $4 \\times 3 = 12$ लिखते हैं (“$3$ के $4$ समूह = $12$”)।',
            hinglish: '$4$ dost $3$-$3$ samosas laaye. $3+3+3+3$ ki jagah shortcut likhte hain: $4 \\times 3 = 12$ (“$4$ groups of $3$”).',
          },
          {
            en: 'Now imagine sharing $12$ sweets equally among $4$ children. Give one sweet to each child round by round: Round 1 uses $4$, Round 2 uses $8$, Round 3 uses all $12$. Every child gets $3$ sweets! We write $12 \\div 4 = 3$.',
            hi: 'अब $12$ मिठाइयाँ $4$ बच्चों में बराबर बाँटें। बारी-बारी से एक-एक मिठाई देने पर हर बच्चे को $3$ मिठाइयाँ मिलेंगी। इसे $12 \\div 4 = 3$ लिखते हैं।',
            hinglish: 'Ab $12$ sweets ko $4$ bachhon mein equal share karo. Har ek ko $3$ milengi! Ise $12 \\div 4 = 3$ likhte hain.',
          },
          {
            en: 'Just like $+$ and $-$, multiplication and division are opposites! Because $4 \\times 3 = 12$, we immediately know $12 \\div 4 = 3$ and $12 \\div 3 = 4$.',
            hi: 'जोड़-घटाव की तरह गुणा और भाग भी एक-दूसरे के उल्टे हैं! यदि $4 \\times 3 = 12$, तो $12 \\div 4 = 3$ और $12 \\div 3 = 4$।',
            hinglish: 'Multiplication aur division opposite hain! Agar $4 \\times 3 = 12$, toh $12 \\div 4 = 3$ aur $12 \\div 3 = 4$.',
          },
        ],
        keyTerms: [
          {
            id: 'term-product',
            term: {en: 'Product', hi: 'गुणनफल (Product)', hinglish: 'Product'},
            definition: {en: 'The answer obtained by multiplying numbers.', hi: 'दो संख्याओं के गुणा से प्राप्त उत्तर।', hinglish: 'Multiply karne ke baad aane wala answer.'},
            example: 'In $5 \\times 4 = 20$, the product is $20$.',
          },
          {
            id: 'term-quotient-remainder',
            term: {en: 'Quotient & Remainder', hi: 'भागफल और शेषफल', hinglish: 'Quotient & Remainder'},
            definition: {
              en: 'Quotient is how much each equal group gets; Remainder is the leftover piece that cannot be shared equally.',
              hi: 'भागफल हर हिस्से का मान है और शेषफल वह बचा हुआ हिस्सा है जो बराबर नहीं बँट पाता।',
              hinglish: 'Quotient = har group ka share; Remainder = jo extra bach gaya.',
            },
            example: '$14 \\div 4 = 3\\text{ remainder }2$',
          },
        ],
        formulas: [
          {
            id: 'fnd-f4',
            title: {en: 'Special Rules of 0 and 1', hi: '0 और 1 के विशेष नियम', hinglish: 'Special Rules of 0 & 1'},
            latex: 'a \\times 1 = a,\\quad a \\times 0 = 0,\\quad \\frac{a}{1} = a,\\quad \\text{Never divide by } 0!',
            meaning: {
              en: 'Multiplying by $1$ keeps the number unchanged. Multiplying by $0$ always gives $0$. Sharing among $0$ people makes no sense, so division by $0$ is undefined.',
              hi: '$1$ से गुणा करने पर संख्या वही रहती है। $0$ से गुणा करने पर हमेशा $0$ मिलता है। $0$ से भाग देना संभव नहीं है।',
              hinglish: '$1$ se multiply = same number. $0$ se multiply = hamesha $0$. Aur $0$ se divide kabhi nahi kar sakte!',
            },
            rememberTrick: {
              en: 'Zero is a “black hole” in multiplication — anything times $0$ disappears into $0$!',
              hi: 'गुणा में $0$ जादूगर की तरह हर संख्या को $0$ बना देता है!',
              hinglish: 'Multiplication mein $0$ hero hai — jo bhi $0$ se multiply hoga, $0$ ban jayega!',
            },
            whenToUse: {
              en: 'Use to avoid silly mistakes in tables, word problems, and algebra later on.',
              hi: 'पहाड़ों, इबारती सवालों और आगे बीजगणित में गलतियों से बचने के लिए।',
              hinglish: 'Tables, word problems aur aage algebra mein silly mistakes rokne ke liye.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'A rickshaw has $3$ wheels. How many wheels do $5$ rickshaws have?', hi: 'एक रिक्शा में $3$ पहिये होते हैं। $5$ रिक्शों में कुल कितने पहिये होंगे?', hinglish: 'Ek auto mein $3$ wheels hote hain. $5$ autos mein kitne wheels honge?'},
            steps: [
              {math: '3 + 3 + 3 + 3 + 3 = 5 \\times 3', why: {en: 'We have $5$ equal groups of $3$ wheels.', hi: '$3$ पहियों के $5$ बराबर समूह हैं।', hinglish: '$3$ wheels ke $5$ equal groups hain.'}},
              {math: '5 \\times 3 = 15', why: {en: 'Skip-count by $3$ five times: $3, 6, 9, 12, 15$.', hi: '$3$ का पहाड़ा $5$ बार पढ़ने पर $15$ आता है।', hinglish: '$3$ ka table $5$ times: $3, 6, 9, 12, 15$.'}},
            ],
            answer: '$15\\text{ wheels}$',
          },
          {
            level: 'medium',
            problem: {en: 'Share $24$ pencils equally among $6$ students. How many pencils does each student get?', hi: '$24$ पेंसिल $6$ छात्रों में बराबर बाँटनी हैं। प्रत्येक छात्र को कितनी पेंसिल मिलेंगी?', hinglish: '$24$ pencils ko $6$ students mein barabar baantna hai. Har student ko kitni milengi?'},
            steps: [
              {math: '24 \\div 6', why: {en: 'Equal sharing means division.', hi: 'बराबर बाँटने के लिए भाग करते हैं।', hinglish: 'Equal sharing matlab division.'}},
              {math: '6 \\times 4 = 24 \\implies 24 \\div 6 = 4', why: {en: 'Ask “$6$ times what gives $24$?” — $6 \\times 4 = 24$, so each gets $4$.', hi: 'सोचें $6$ में किसका गुणा करने पर $24$ आता है? $6 \\times 4 = 24$।', hinglish: 'Socho $6 \\times ? = 24$. Answer $4$!'}},
            ],
            answer: '$4\\text{ pencils each}$',
          },
          {
            level: 'hard',
            problem: {en: 'You have $17$ laddoos and put $5$ laddoos in each gift box. How many full boxes can you make, and how many laddoos are left over?', hi: 'आपके पास $17$ लड्डू हैं। हर डिब्बे में $5$ लड्डू रखने हैं। कितने पूरे डिब्बे बनेंगे और कितने लड्डू बचेंगे?', hinglish: '$17$ laddoos mein se har box mein $5$ rakhne hain. Kitne full boxes banenge aur kitne bachenge?'},
            steps: [
              {math: '5 \\times 3 = 15 \\le 17', why: {en: '$3$ full boxes use $15$ laddoos ($4$ boxes would need $20$, which is too many).', hi: '$3$ डिब्बों में $15$ लड्डू आते हैं ($4$ डिब्बों के लिए $20$ चाहिए)।', hinglish: '$3$ full boxes mein $15$ laddoo aate hain.'}},
              {math: '17 - 15 = 2', why: {en: 'Subtract $15$ used laddoos from $17$ to find the leftover remainder.', hi: '$17$ में से $15$ घटाने पर $2$ लड्डू शेष बचे।', hinglish: '$17 - 15 = 2$ laddoo bache.'}},
            ],
            answer: '$3\\text{ boxes, remainder } 2\\text{ laddoos}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Writing $7 \\times 0 = 7$.', hi: '$7 \\times 0 = 7$ लिख देना।', hinglish: '$7 \\times 0 = 7$ likh dena.'},
            right: {en: '$7 \\times 0 = 0$ because $7$ empty plates still contain $0$ laddoos!', hi: '$7 \\times 0 = 0$ होता है, क्योंकि $7$ खाली थालियों में कुल $0$ लड्डू होते हैं।', hinglish: '$7 \\times 0 = 0$ kyunki $7$ khaali plates mein $0$ laddoo hote hain!'},
            reason: {en: 'Students mix up $7 + 0 = 7$ with $7 \\times 0 = 0$.', hi: 'छात्र जोड़ ($7+0=7$) और गुणा ($7 \\times 0 = 0$) में भ्रमित हो जाते हैं।', hinglish: 'Log $+0$ aur $\\times 0$ ko mix kar dete hain.'},
          },
        ],
        practiceQuestions: [
          {
            id: 'fnd-q4-1',
            difficulty: 'easy',
            question: {en: 'Which repeated addition equals $4 \\times 6$?', hi: 'कौन सा जोड़ $4 \\times 6$ के बराबर है?', hinglish: 'Kaunsa addition $4 \\times 6$ ke barabar hai?'},
            options: ['$4 + 6$', '$6 + 6 + 6 + 6$', '$4 + 4 + 4$', '$6 + 6$'],
            correctIndex: 1,
            hint: {en: '$4 \\times 6$ means $4$ groups of $6$.', hi: '$4 \\times 6$ का अर्थ है $6$ के $4$ समूह।', hinglish: '$4 \\times 6$ matlab $6$ ko $4$ baar jodna.'},
            solution: {en: '$6 + 6 + 6 + 6 = 24 = 4 \\times 6$.', hi: '$6 + 6 + 6 + 6 = 24 = 4 \\times 6$।', hinglish: '$6 + 6 + 6 + 6 = 24 = 4 \\times 6$.'},
          },
          {
            id: 'fnd-q4-2',
            difficulty: 'medium',
            question: {en: 'What is $35 \\div 5$?', hi: '$35 \\div 5$ का मान क्या है?', hinglish: '$35 \\div 5$ kitna hoga?'},
            options: ['$5$', '$6$', '$7$', '$8$'],
            correctIndex: 2,
            hint: {en: 'Recall the $5$ times table: $5 \\times ? = 35$.', hi: '$5$ का पहाड़ा पढ़ें: $5 \\times ? = 35$।', hinglish: '$5$ ka table padho: $5 \\times ? = 35$.'},
            solution: {en: 'Since $5 \\times 7 = 35$, we get $35 \\div 5 = 7$.', hi: '$5 \\times 7 = 35$, इसलिए $35 \\div 5 = 7$।', hinglish: '$5 \\times 7 = 35$, isliye answer $7$.'},
          },
          {
            id: 'fnd-q4-3',
            difficulty: 'hard',
            question: {en: 'What is $9 \\times 0 + 8 \\times 1$?', hi: '$9 \\times 0 + 8 \\times 1$ का मान क्या है?', hinglish: '$9 \\times 0 + 8 \\times 1$ kitna hoga?'},
            options: ['$17$', '$8$', '$0$', '$9$'],
            correctIndex: 1,
            hint: {en: 'Compute each multiplication first: $9 \\times 0 = 0$ and $8 \\times 1 = 8$.', hi: 'पहले दोनों गुणा हल करें: $9 \\times 0 = 0$ और $8 \\times 1 = 8$।', hinglish: 'Pehle multiply karo: $9 \\times 0 = 0$ aur $8 \\times 1 = 8$.'},
            solution: {en: '$0 + 8 = 8$.', hi: '$0 + 8 = 8$।', hinglish: '$0 + 8 = 8$.'},
          },
        ],
        revisionLines: [
          {en: '1. Multiplication ($\\times$) is repeated addition of equal groups.', hi: '1. गुणा ($\\times$) बराबर समूहों का बार-बार जोड़ है।', hinglish: '1. Multiplication = equal groups ka repeated addition.'},
          {en: '2. Division ($\\div$) shares a total into equal parts.', hi: '2. भाग ($\\div$) बराबर हिस्सों में बाँटना है।', hinglish: '2. Division = equal sharing.'},
          {en: '3. Multiplication and division undo each other ($a \\times b = c \\iff c \\div b = a$).', hi: '3. गुणा और भाग एक-दूसरे के उल्टे हैं।', hinglish: '3. Multiplication aur division opposites hain.'},
          {en: '4. Any number $\\times 0 = 0$, and any number $\\times 1 =$ itself.', hi: '4. किसी भी संख्या $\\times 0 = 0$ और $\\times 1 =$ वही संख्या।', hinglish: '4. Koi bhi number $\\times 0 = 0$, aur $\\times 1 =$ wahi number.'},
          {en: '5. Remainder is always smaller than the divisor.', hi: '5. शेषफल हमेशा भाजक से छोटा होता है।', hinglish: '5. Remainder hamesha divisor se chhota hota hai.'},
        ],
      },
    ],
  },
];
