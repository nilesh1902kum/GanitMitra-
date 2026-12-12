import {LibraryChapter} from './types';

export const CLASS2_CHAPTERS: LibraryChapter[] = [
  {
    id: 'c2-ch1',
    classId: 'class-2',
    number: 1,
    title: {
      en: 'Numbers up to 1000, Even–Odd & Regrouping',
      hi: '1000 तक की संख्याएँ, सम-विषम और हासिल-उधार',
      hinglish: '1000 tak Numbers, Even–Odd & Regrouping',
    },
    summary: {
      en: 'Master 3-digit numbers up to 1000, spot even and odd pairs instantly, and add/subtract with carry and borrow calmly.',
      hi: '1000 तक तीन अंकों की संख्याएँ, सम-विषम की पहचान तथा हासिल व उधार वाले जोड़-घटाव को सहजता से सीखें।',
      hinglish: '1000 tak 3-digit numbers, even-odd pairs aur carry/borrow wale sums easily seekho.',
    },
    topics: [
      {
        id: 'c2-numbers-1000-even-odd',
        classId: 'class-2',
        chapterId: 'c2-ch1',
        number: 1,
        title: {
          en: 'Numbers up to 1000 & Even vs Odd Numbers',
          hi: '1000 तक की संख्याएँ और सम-विषम (Even & Odd)',
          hinglish: '1000 tak Numbers aur Even vs Odd',
        },
        prerequisiteTopicIds: ['fnd-place-value'],
        definition: {
          en: '3-digit numbers go from $100$ to $999$, and adding $1$ to $999$ makes $1000$ (one thousand). Even numbers can be paired into $2$s with none left over; Odd numbers always leave $1$ single partner left over.',
          hi: '$100$ से $999$ तक तीन अंकों की संख्याएँ होती हैं और $999 + 1 = 1000$। सम (Even) संख्याओं के पूरे जोड़े बन जाते हैं, जबकि विषम (Odd) संख्याओं में हमेशा $1$ अकेला बच जाता है।',
          hinglish: '$100$ se $999$ tak 3-digit numbers hote hain ($999 + 1 = 1000$). Even numbers ke exact pairs (jodiyan) ban jate hain; Odd mein hamesha $1$ extra bachta hai.',
        },
        whyWeLearn: {
          en: 'You see 3-digit numbers on train coach numbers, cricket match totals ($287$ runs), and book pages — and Even/Odd helps divide kids into two equal sports teams!',
          hi: 'रेल के डिब्बों, क्रिकेट स्कोर ($287$ रन) और किताब के पन्नों पर 3 अंकों की संख्याएँ मिलती हैं; सम-विषम से दो बराबर टीमें बनाना आसान होता है।',
          hinglish: 'Cricket score ($287$), book pages aur do equal teams banane mein yeh kaam aata hai!',
        },
        explanationFromScratch: [
          {
            en: 'Take $6$ shoes. Can every shoe find a pair? Yes! $3$ neat pairs, $0$ left alone — so $6$ is EVEN. Now try $7$ shoes: $3$ pairs plus $1$ lonely shoe — so $7$ is ODD!',
            hi: '$6$ जूते लें। सभी की $3$ जोड़ियाँ बन गईं, कोई अकेला नहीं बचा — अतः $6$ सम (Even) है। $7$ जूतों में $1$ जूता अकेला बचेगा — अतः $7$ विषम (Odd) है!',
            hinglish: '$6$ shoes = $3$ complete pairs (EVEN). $7$ shoes = $3$ pairs + $1$ lonely shoe (ODD)!',
          },
          {
            en: 'For big numbers like $486$ or $973$, you do NOT have to pair $486$ shoes! Just peek at the LAST digit (the Ones place): if it ends in $0, 2, 4, 6,$ or $8$, it is EVEN. If it ends in $1, 3, 5, 7,$ or $9$, it is ODD!',
            hi: '$486$ या $973$ जैसी बड़ी संख्याओं के लिए बस आखिरी अंक (इकाई) देखें: यदि अंत में $0, 2, 4, 6, 8$ हो तो सम (Even), और यदि $1, 3, 5, 7, 9$ हो तो विषम (Odd)!',
            hinglish: 'Bade numbers ke liye sirf LAST digit dekho: $0, 2, 4, 6, 8$ = EVEN; $1, 3, 5, 7, 9$ = ODD!',
          },
          {
            en: 'To compare two 3-digit numbers like $548$ and $562$, always start comparing from the LEFT (Hundreds first, then Tens, then Ones). Both have $5$ hundreds, so check Tens: $6 > 4$, hence $562 > 548$.',
            hi: 'दो तीन-अंकीय संख्याओं ($548$ और $562$) की तुलना हमेशा बाईं ओर (सैकड़े) से करें। दोनों में $5$ सैकड़े हैं, इसलिए दहाई देखें: $6 > 4$, अतः $562 > 548$।',
            hinglish: 'Compare hamesha LEFT (Hundreds) se karo: dono mein $5$ hundreds, phir Tens dekho: $6 > 4 \\implies 562 > 548$.',
          },
        ],
        keyTerms: [
          {
            id: 'term-even-number',
            term: {en: 'Even Number', hi: 'सम संख्या (Even)', hinglish: 'Even Number'},
            definition: {en: 'A whole number divisible by $2$ with remainder $0$; ends in $0, 2, 4, 6,$ or $8$.', hi: 'वह संख्या जो $2$ से पूरी तरह विभाजित हो; इकाई अंक $0, 2, 4, 6, 8$।', hinglish: 'Woh number jo $2$ se poora divide ho (ends in $0, 2, 4, 6, 8$).'},
            example: '$14, 100, 748$',
          },
          {
            id: 'term-odd-number',
            term: {en: 'Odd Number', hi: 'विषम संख्या (Odd)', hinglish: 'Odd Number'},
            definition: {en: 'A whole number that leaves remainder $1$ when divided by $2$; ends in $1, 3, 5, 7,$ or $9$.', hi: 'वह संख्या जिसे $2$ से भाग देने पर $1$ शेष बचे; इकाई अंक $1, 3, 5, 7, 9$।', hinglish: '$2$ se divide karne par $1$ bachta hai (ends in $1, 3, 5, 7, 9$).'},
            example: '$9, 135, 999$',
          },
        ],
        formulas: [
          {
            id: 'c2-f1',
            title: {en: 'Even & Odd Ending Rule', hi: 'सम और विषम पहचान नियम', hinglish: 'Even & Odd Last-Digit Rule'},
            latex: '\\text{Even ends in } \\{0,2,4,6,8\\},\\quad \\text{Odd ends in } \\{1,3,5,7,9\\}',
            meaning: {
              en: 'Only the Ones digit decides whether any whole number — even a huge one — is even or odd.',
              hi: 'चाहे संख्या कितनी भी बड़ी हो, केवल उसका इकाई अंक तय करता है कि वह सम है या विषम।',
              hinglish: 'Number kitna bhi bada ho, sirf last digit decide karti hai ki woh Even hai ya Odd.',
            },
            rememberTrick: {
              en: '“$2, 4, 6, 8, 0$ — Even numbers are pair-heroes!”',
              hi: '“$0, 2, 4, 6, 8$ — सम संख्या के सच्चे साथ!”',
              hinglish: '“$0, 2, 4, 6, 8$ — Even numbers ke exact pairs!”',
            },
            whenToUse: {
              en: 'Use whenever checking divisibility by $2$, forming equal teams, or spotting number patterns.',
              hi: '$2$ से विभाज्यता जाँचने, बराबर जोड़े बनाने और पैटर्न पहचानने में।',
              hinglish: '$2$ se divisibility check karne aur number patterns mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'Is $354$ even or odd?', hi: 'क्या $354$ सम है या विषम?', hinglish: '$354$ even hai ya odd?'},
            steps: [
              {math: '\\text{Ones digit of } 354 = 4', why: {en: 'Check only the last digit on the right.', hi: 'केवल अंतिम (इकाई) अंक देखें।', hinglish: 'Sirf last digit dekho.'}},
              {math: '4 \\in \\{0,2,4,6,8\\} \\implies \\text{Even}', why: {en: 'Because $4$ makes $2$ clean pairs, the entire number $354$ is even.', hi: '$4$ सम अंक है, अतः $354$ सम संख्या है।', hinglish: '$4$ even digit hai, isliye $354$ even hai.'}},
            ],
            answer: '$\\text{Even}$',
          },
          {
            level: 'medium',
            problem: {en: 'Write the largest and smallest 3-digit numbers using the digits $3, 8, 1$ once each.', hi: 'अंकों $3, 8, 1$ का एक-एक बार प्रयोग करके सबसे बड़ी और सबसे छोटी 3-अंकीय संख्या बनाएं।', hinglish: '$3, 8, 1$ digits ko ek baar use karke biggest aur smallest 3-digit number banao.'},
            steps: [
              {math: '\\text{Largest: } 8 > 3 > 1 \\implies 831', why: {en: 'Put the biggest digit in the Hundreds place to maximize value.', hi: 'सबसे बड़ा अंक ($8$) सैकड़े के स्थान पर रखें।', hinglish: 'Biggest digit $8$ ko Hundreds mein rakho.'}},
              {math: '\\text{Smallest: } 1 < 3 < 8 \\implies 138', why: {en: 'Put the smallest non-zero digit in the Hundreds place.', hi: 'सबसे छोटा अंक ($1$) सैकड़े के स्थान पर रखें।', hinglish: 'Smallest digit $1$ ko Hundreds mein rakho.'}},
            ],
            answer: '$\\text{Largest: } 831,\\; \\text{Smallest: } 138$',
          },
          {
            level: 'hard',
            problem: {en: 'What is the largest 3-digit ODD number less than $500$?', hi: '$500$ से छोटी सबसे बड़ी 3-अंकीय विषम (Odd) संख्या क्या है?', hinglish: '$500$ se chhota sabse bada 3-digit ODD number kaunsa hai?'},
            steps: [
              {math: '500 - 1 = 499', why: {en: 'The biggest whole number smaller than $500$ is $499$.', hi: '$500$ से ठीक पहले $499$ आता है।', hinglish: '$500$ se theek pehle $499$ aata hai.'}},
              {math: '\\text{Last digit is } 9 \\implies \\text{Odd}', why: {en: '$499$ ends in $9$, so it is already odd!', hi: '$499$ के अंत में $9$ है, जो विषम है।', hinglish: '$499$ ka last digit $9$ hai, jo odd hai!'}},
            ],
            answer: '$499$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Thinking $312$ is odd because $3$ and $1$ are odd digits.', hi: '$312$ को विषम मान लेना क्योंकि $3$ और $1$ विषम हैं।', hinglish: '$312$ ko odd bol dena kyunki shuru mein $3$ aur $1$ hain.'},
            right: {en: '$312$ is EVEN because its LAST digit is $2$!', hi: '$312$ सम है क्योंकि इसका आखिरी अंक $2$ है।', hinglish: '$312$ EVEN hai kyunki last digit $2$ hai!'},
            reason: {en: 'Hundreds ($100$) and Tens ($10$) are already even, so ONLY the Ones digit decides!', hi: 'सैकड़ा ($100$) और दहाई ($10$) पहले से सम हैं, इसलिए केवल इकाई अंक मायने रखता है।', hinglish: '$100$ aur $10$ already even hain, toh sirf Ones digit decide karti hai!'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c2-q1-1',
            difficulty: 'easy',
            question: {en: 'Which of these numbers is ODD?', hi: 'इनमें से कौन सी संख्या विषम (Odd) है?', hinglish: 'Inme se kaunsa number ODD hai?'},
            options: ['$240$', '$618$', '$475$', '$902$'],
            correctIndex: 2,
            hint: {en: 'Look at the very last digit of each number.', hi: 'हर संख्या का आखिरी अंक देखें।', hinglish: 'Har number ka last digit dekho.'},
            solution: {en: '$475$ ends in $5$, which is odd. The others end in $0, 8, 2$ (even).', hi: '$475$ का इकाई अंक $5$ है, अतः यह विषम है।', hinglish: '$475$ ka last digit $5$ hai, isliye odd hai.'},
          },
          {
            id: 'c2-q1-2',
            difficulty: 'medium',
            question: {en: 'What comes right after $699$?', hi: '$699$ के ठीक बाद कौन सी संख्या आती है?', hinglish: '$699$ ke theek baad kya aata hai?'},
            options: ['$600$', '$700$', '$690$', '$701$'],
            correctIndex: 1,
            hint: {en: 'Add $1$ to $99$ to make a brand-new hundred!', hi: '$99 + 1 = 100$, तो $600 + 100$ कितना होगा?', hinglish: '$99 + 1 = 100$, toh $600 + 100 = ?$'},
            solution: {en: '$699 + 1 = 700$.', hi: '$699 + 1 = 700$।', hinglish: '$699 + 1 = 700$.'},
          },
          {
            id: 'c2-q1-3',
            difficulty: 'hard',
            question: {en: 'If you add ANY two odd numbers (like $5 + 7$ or $13 + 9$), what kind of number do you ALWAYS get?', hi: 'दो विषम (Odd) संख्याओं को जोड़ने पर हमेशा कैसी संख्या मिलती है?', hinglish: 'Do ODD numbers add karne par hamesha kaisa number milta hai?'},
            options: ['Always Odd', 'Always Even', 'Sometimes Odd, Sometimes Even', 'Always ends in 5'],
            correctIndex: 1,
            hint: {en: 'Each odd number has $1$ lonely partner — when two odd numbers meet, the two lonely partners pair up!', hi: 'दोनों विषम संख्याओं के $1$-$1$ अकेले साथी मिलकर एक नई जोड़ी बना लेते हैं!', hinglish: 'Dono ke $1$-$1$ extra partners milkar ek pair bana lete hain!'},
            solution: {en: 'Odd + Odd = ALWAYS Even! Example: $3 + 5 = 8$, $7 + 9 = 16$.', hi: 'विषम + विषम = हमेशा सम संख्या!', hinglish: 'Odd + Odd = Hamesha Even!'},
          },
        ],
        revisionLines: [
          {en: '1. 3-digit numbers run from $100$ to $999$; $999 + 1 = 1000$.', hi: '1. तीन अंकों की संख्याएँ $100$ से $999$ तक होती हैं।', hinglish: '1. 3-digit numbers $100$ se $999$ tak hote hain.'},
          {en: '2. Compare 3-digit numbers from LEFT to RIGHT (H $\\to$ T $\\to$ O).', hi: '2. तुलना हमेशा बाएँ (सैकड़े) से दाएँ करें।', hinglish: '2. Compare hamesha left (Hundreds) se karo.'},
          {en: '3. Even numbers end in $0, 2, 4, 6, 8$; Odd numbers end in $1, 3, 5, 7, 9$.', hi: '3. सम अंक: $0,2,4,6,8$; विषम अंक: $1,3,5,7,9$।', hinglish: '3. Even ends in $0,2,4,6,8$; Odd ends in $1,3,5,7,9$.'},
          {en: '4. Even + Even = Even, and Odd + Odd = Even too!', hi: '4. सम + सम = सम, और विषम + विषम = सम!', hinglish: '4. Even + Even = Even; Odd + Odd = Even!'},
          {en: '5. Even + Odd = Odd.', hi: '5. सम + विषम = विषम।', hinglish: '5. Even + Odd = Odd.'},
        ],
      },
      {
        id: 'c2-tables-regrouping',
        classId: 'class-2',
        chapterId: 'c2-ch1',
        number: 2,
        title: {
          en: 'Borrowing in Subtraction & Multiplication Tables (2 to 10)',
          hi: 'उधार (Borrow) वाला घटाव और 2 से 10 तक के पहाड़े',
          hinglish: 'Borrowing Subtraction aur 2 se 10 tak Tables',
        },
        prerequisiteTopicIds: ['fnd-mul-div', 'c1-add-sub-99'],
        definition: {
          en: 'Borrowing (regrouping) in subtraction means opening $1$ ten-bundle into $10$ loose ones when the top Ones digit is smaller than the bottom one. Multiplication tables are quick skip-counting charts for equal groups.',
          hi: 'घटाव में उधार (Borrow) का अर्थ है ज़रूरत पड़ने पर $1$ दहाई का बंडल खोलकर $10$ इकाई बना लेना। पहाड़े बराबर समूहों की तेज़ गिनती की तालिका हैं।',
          hinglish: 'Subtraction mein Borrow ka matlab hai $1$ ten-bundle khol kar $10$ loose ones bana lena. Tables skip-counting shortcuts hain.',
        },
        whyWeLearn: {
          en: 'Borrowing lets you subtract ANY two numbers (like ₹500 − ₹237). Knowing tables $2$ to $10$ turns multiplication, division, and fractions into effortless mental maths!',
          hi: 'उधार से आप कोई भी घटाव (जैसे ₹500 − ₹237) कर सकते हैं, और $2$–$10$ के पहाड़े गुणा, भाग और भिन्न को बेहद आसान बना देते हैं।',
          hinglish: 'Borrowing se koi bhi bill minus kar sakte ho (₹500 − ₹237), aur tables $2$–$10$ se poori maths fast ho jati hai!',
        },
        explanationFromScratch: [
          {
            en: 'Suppose you have ₹42 ($4$ notes of ₹10 and $2$ coins of ₹1) and need to pay ₹17. You cannot pay $7$ coins when you only hold $2$ coins! So exchange ONE ₹10 note for $10$ coins of ₹1. Now you hold $3$ notes of ₹10 and $12$ coins of ₹1! Pay $7$ coins ($12 - 7 = 5$) and $1$ note ($3 - 1 = 2$) $\\to$ ₹25 left!',
            hi: 'मान लीजिए आपके पास ₹42 ($4$ दस के नोट + $2$ सिक्के) हैं और ₹17 देने हैं। $2$ सिक्कों से $7$ नहीं दे सकते, इसलिए एक ₹10 का नोट खुल्ला करके $10$ सिक्के बना लें! अब आपके पास $3$ नोट और $12$ सिक्के हैं। $12 - 7 = 5$ और $3 - 1 = 2 \\to ₹25$ बचे!',
            hinglish: '₹42 mein $4$ ten-notes aur $2$ coins hain. ₹17 dene ke liye ek ₹10 note ko $10$ coins mein change kara lo! Ab $3$ notes aur $12$ coins hain: $12 - 7 = 5$ aur $3 - 1 = 2 \\to ₹25$!',
          },
          {
            en: 'Now look at multiplication tables without fear: you do NOT have to memorise $100$ facts! Notice that $3 \\times 7 = 7 \\times 3 = 21$ (that cuts the work in HALF!), $2\\times$ is just doubling, $5\\times$ always ends in $0$ or $5$, and $10\\times$ just adds a $0$!',
            hi: 'पहाड़ों से डरने की ज़रूरत नहीं: $3 \\times 7$ और $7 \\times 3$ दोनों $21$ हैं (आधा काम कम!), $2$ का पहाड़ा बस दोगुना है, $5$ के पहाड़े में अंत में $0$ या $5$ आता है, और $10$ में बस एक $0$ लगता है!',
            hinglish: 'Tables se mat daro! $3 \\times 7 = 7 \\times 3$ (aadha kaam khatam!), $2\\times$ = double, $5\\times$ ends in $0/5$, $10\\times$ = add a $0$!',
          },
          {
            en: 'Bonus trick for the $9$ times table: for $9 \\times 4$, lower your 4th finger from the left — you see $3$ fingers on the left and $6$ fingers on the right $\\to 36$! And notice $3 + 6 = 9$!',
            hi: '$9$ के पहाड़े का जादू: $9 \\times 4 = 36$ ($3 + 6 = 9$), $9 \\times 7 = 63$ ($6 + 3 = 9$) — $9$ के पहाड़े के अंकों का योग हमेशा $9$ होता है!',
            hinglish: '$9$ ke table ka magic: $9 \\times 4 = 36$ ($3+6=9$), $9 \\times 7 = 63$ ($6+3=9$) — digits ka sum hamesha $9$ hota hai!',
          },
        ],
        keyTerms: [
          {
            id: 'term-borrow',
            term: {en: 'Borrowing (Regrouping)', hi: 'उधार लेना (Borrowing)', hinglish: 'Borrowing (Udhaar)'},
            definition: {en: 'Trading $1$ ten for $10$ ones (or $1$ hundred for $10$ tens) during subtraction.', hi: 'घटाव के समय $1$ दहाई को $10$ इकाई (या $1$ सैकड़े को $10$ दहाई) में बदलना।', hinglish: 'Subtraction mein $1$ ten ko $10$ ones mein todna.'},
            example: '$42 - 17 = (30 + 12) - (10 + 7) = 25$',
          },
          {
            id: 'term-commutative',
            term: {en: 'Order Property of Multiplication', hi: 'गुणा का क्रम-विनिमेय नियम', hinglish: 'Order Property'},
            definition: {en: 'Swapping the two numbers being multiplied gives the exact same product.', hi: 'गुणा की जाने वाली संख्याओं का क्रम बदलने से गुणनफल नहीं बदलता।', hinglish: 'Numbers swap karne se multiplication ka answer same rehta hai.'},
            example: '$6 \\times 8 = 8 \\times 6 = 48$',
          },
        ],
        formulas: [
          {
            id: 'c2-f2',
            title: {en: 'Commutative & Table Shortcuts', hi: 'गुणा क्रम नियम और आसान ट्रिक', hinglish: 'Multiplication Order & Shortcuts'},
            latex: 'a \\times b = b \\times a,\\qquad 9 \\times n = 10n - n',
            meaning: {
              en: 'You can multiply in whichever order is easier! To multiply by $9$, multiply by $10$ and subtract the number once.',
              hi: 'किसी भी क्रम में गुणा करें उत्तर समान रहेगा। $9$ से गुणा करने के लिए $10$ से गुणा करके वही संख्या एक बार घटा दें।',
              hinglish: 'Kisi bhi order mein multiply karo! $9$ se multiply karna ho toh $10$ se multiply karke ek baar minus kar do.',
            },
            rememberTrick: {
              en: 'Stuck on $7 \\times 8$? Remember the sequence $5, 6, 7, 8 \\implies 56 = 7 \\times 8$!',
              hi: '$7 \\times 8$ भूल गए? गिनती याद रखें: $5, 6, 7, 8 \\implies 56 = 7 \\times 8$!',
              hinglish: '$7 \\times 8$ yaad rakhne ki best trick: $5, 6, 7, 8 \\implies 56 = 7 \\times 8$!',
            },
            whenToUse: {
              en: 'Use whenever doing quick mental multiplication, bills, or division checks.',
              hi: 'तेज़ मानसिक गुणा, बिल बनाने और भाग की जाँच में।',
              hinglish: 'Fast mental multiplication, shopping bills aur division check mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'Find $7 \\times 4$.', hi: '$7 \\times 4$ निकालें।', hinglish: '$7 \\times 4$ nikalo.'},
            steps: [
              {math: '7 \\times 4 = 4 \\times 7 = 7 + 7 + 7 + 7', why: {en: 'Double $7$ to get $14$, then double $14$ again!', hi: '$7$ का दोगुना $14$, और $14$ का दोगुना $28$।', hinglish: '$7$ ka double $14$, aur $14$ ka double $28$!'}},
              {math: '14 + 14 = 28', why: {en: 'Multiplying by $4$ is simply doubling twice.', hi: '$4$ से गुणा करना मतलब दो बार दोगुना करना।', hinglish: '$4$ se multiply = do baar double karna.'}},
            ],
            answer: '$28$',
          },
          {
            level: 'medium',
            problem: {en: 'Subtract $63 - 28$ using borrowing.', hi: 'उधार लेकर $63 - 28$ हल करें।', hinglish: 'Borrow karke $63 - 28$ solve karo.'},
            steps: [
              {math: '63 = 5\\text{ tens} + 13\\text{ ones}', why: {en: 'Since $3 < 8$, trade $1$ ten from $6$ tens into $10$ ones ($10 + 3 = 13$).', hi: '$3 < 8$, इसलिए $6$ दहाई से $1$ उधार लेकर $13$ इकाई बनाई।', hinglish: '$3 < 8$ hai, toh $1$ ten borrow karke $13$ ones bana liye.'}},
              {math: '\\text{Ones: } 13 - 8 = 5,\\quad \\text{Tens: } 5 - 2 = 3', why: {en: 'Now subtract cleanly column by column.', hi: 'अब इकाई और दहाई अलग-अलग घटा दीं।', hinglish: 'Ab aram se column by column minus kar diya.'}},
            ],
            answer: '$35$',
          },
          {
            level: 'hard',
            problem: {en: 'A packet has $8$ biscuits. Meena buys $9$ packets and eats $5$ biscuits. How many biscuits are left?', hi: 'एक पैकेट में $8$ बिस्कुट हैं। मीना $9$ पैकेट खरीदती है और $5$ बिस्कुट खा लेती है। कितने बिस्कुट बचे?', hinglish: 'Ek packet mein $8$ biscuits hain. Meena ne $9$ packets kharide aur $5$ kha liye. Kitne bache?'},
            steps: [
              {math: '\\text{Total biscuits} = 9 \\times 8 = 80 - 8 = 72', why: {en: 'Multiply $9$ packets by $8$ biscuits each (using $10 \\times 8 - 8 = 72$).', hi: 'कुल बिस्कुट $= 9 \\times 8 = 72$।', hinglish: 'Total biscuits $= 9 \\times 8 = 72$.'}},
              {math: '72 - 5 = 67', why: {en: 'Subtract the $5$ biscuits eaten.', hi: 'खाए गए $5$ बिस्कुट घटा दिए।', hinglish: 'Khaye hue $5$ biscuits minus kiye.'}},
            ],
            answer: '$67\\text{ biscuits}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'In $63 - 28$, subtracting the smaller top digit from the bigger bottom digit ($8 - 3 = 5$) without borrowing, getting $45$.', hi: '$63 - 28$ में उधार लिए बिना उल्टा $8 - 3 = 5$ करके $45$ लिख देना।', hinglish: '$63 - 28$ mein borrow kiye bina ulta $8 - 3 = 5$ karke $45$ likh dena.'},
            right: {en: 'ALWAYS subtract bottom from top! When top is smaller, borrow $1$ ten $\\to 35$.', hi: 'हमेशा ऊपर से नीचे घटाएं — ऊपर छोटा हो तो उधार लें $\\to 35$।', hinglish: 'Hamesha upar se neeche minus karo — borrow karke answer $35$ aayega.'},
            reason: {en: 'Quick check: $45 + 28 = 73 \\ne 63$, whereas $35 + 28 = 63$!', hi: 'जाँच: $35 + 28 = 63$ सही बैठता है।', hinglish: 'Check karo: $35 + 28 = 63$!'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c2-q2-1',
            difficulty: 'easy',
            question: {en: 'What is $6 \\times 7$?', hi: '$6 \\times 7$ कितना होता है?', hinglish: '$6 \\times 7$ kitna hota hai?'},
            options: ['$36$', '$42$', '$48$', '$49$'],
            correctIndex: 1,
            hint: {en: 'Try $6 \\times 5 = 30$, plus $6 \\times 2 = 12$.', hi: '$6 \\times 5 = 30$ और $6 \\times 2 = 12$ जोड़ें।', hinglish: '$6 \\times 5 = 30$ + $6 \\times 2 = 12$.'},
            solution: {en: '$6 \\times 7 = 42$.', hi: '$6 \\times 7 = 42$।', hinglish: '$6 \\times 7 = 42$.'},
          },
          {
            id: 'c2-q2-2',
            difficulty: 'medium',
            question: {en: 'Subtract: $51 - 26 = ?$', hi: 'घटाएं: $51 - 26 = ?$', hinglish: '$51 - 26$ kitna hoga?'},
            options: ['$35$', '$25$', '$37$', '$27$'],
            correctIndex: 1,
            hint: {en: 'Borrow $1$ ten from $5$ tens so $1$ becomes $11$ ($11 - 6 = 5$, then $4 - 2 = 2$).', hi: '$5$ दहाई से $1$ उधार लें: $11 - 6 = 5$ और $4 - 2 = 2$।', hinglish: '$1$ ten borrow karo: $11 - 6 = 5$, aur $4 - 2 = 2$.'},
            solution: {en: '$51 - 26 = 25$. Check: $25 + 26 = 51$.', hi: '$51 - 26 = 25$।', hinglish: '$51 - 26 = 25$.'},
          },
          {
            id: 'c2-q2-3',
            difficulty: 'hard',
            question: {en: 'What is $9 \\times 8$?', hi: '$9 \\times 8$ का मान क्या है?', hinglish: '$9 \\times 8$ kitna hota hai?'},
            options: ['$64$', '$72$', '$81$', '$63$'],
            correctIndex: 1,
            hint: {en: 'Use the $9\\times$ shortcut: $10 \\times 8 - 8$.', hi: 'ट्रिक: $10 \\times 8 - 8$।', hinglish: 'Shortcut: $10 \\times 8 - 8$.'},
            solution: {en: '$80 - 8 = 72$ (and notice $7 + 2 = 9$!).', hi: '$80 - 8 = 72$।', hinglish: '$80 - 8 = 72$.'},
          },
        ],
        revisionLines: [
          {en: '1. In subtraction, if top digit $<$ bottom digit, borrow $1$ bundle from the left.', hi: '1. ऊपर का अंक छोटा हो तो बाईं ओर से $1$ उधार लें।', hinglish: '1. Upar digit chhota ho toh left se $1$ borrow karo.'},
          {en: '2. Never subtract upwards (bottom minus top).', hi: '2. कभी उल्टा (नीचे से ऊपर) न घटाएं।', hinglish: '2. Kabhi ulta (bottom minus top) mat karo.'},
          {en: '3. $a \\times b = b \\times a$, so learning tables up to $10$ has half as many facts.', hi: '3. $a \\times b = b \\times a$ से पहाड़े आधे हो जाते हैं।', hinglish: '3. $a \\times b = b \\times a$ se tables aadhe easy ho jate hain.'},
          {en: '4. Multiply by $4$ by doubling twice; multiply by $9$ using $10n - n$.', hi: '4. $9n = 10n - n$ से $9$ का पहाड़ा तुरंत निकलता है।', hinglish: '4. $9n = 10n - n$ super easy trick hai.'},
          {en: '5. Check every subtraction by adding your answer back.', hi: '5. हर घटाव की जाँच जोड़कर करें।', hinglish: '5. Har subtraction ko add karke check karo.'},
        ],
      },
    ],
  },
];
