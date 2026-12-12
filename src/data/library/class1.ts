import {LibraryChapter} from './types';

export const CLASS1_CHAPTERS: LibraryChapter[] = [
  {
    id: 'c1-ch1',
    classId: 'class-1',
    number: 1,
    title: {
      en: 'Shapes, Space & Numbers up to 100',
      hi: 'आकृतियाँ, स्थान और 100 तक की संख्याएँ',
      hinglish: 'Shapes, Space aur 100 tak Numbers',
    },
    summary: {
      en: 'Recognize everyday 2D and 3D shapes, build numbers from 1 to 100 using bundles of ten, and spot joyful patterns.',
      hi: 'आसपास की 2D व 3D आकृतियाँ पहचानें, दहाई के बंडलों से 1 से 100 तक संख्याएँ बनाएं और पैटर्न खोजें।',
      hinglish: 'Roz ki 2D/3D shapes pehchano, tens bundles se 1–100 numbers banao aur patterns dekho.',
    },
    topics: [
      {
        id: 'c1-shapes-space',
        classId: 'class-1',
        chapterId: 'c1-ch1',
        number: 1,
        title: {
          en: 'Everyday Shapes (Flat & Solid) & Rolling vs Sliding',
          hi: 'आसपास की आकृतियाँ (समतल व ठोस) और लुढ़कना-खिसकना',
          hinglish: 'Everyday Shapes (Flat & Solid) & Rolling vs Sliding',
        },
        prerequisiteTopicIds: ['fnd-counting-zero'],
        definition: {
          en: 'Flat (2D) shapes like circles, triangles, squares, and rectangles lie completely flat on paper. Solid (3D) shapes like balls (spheres), dice (cubes), and cans (cylinders) take up real space and can be held in your hand.',
          hi: 'समतल (2D) आकृतियाँ जैसे वृत्त, त्रिभुज, वर्ग और आयत कागज़ पर चपटी होती हैं। ठोस (3D) आकृतियाँ जैसे गेंद (गोला), पासा (घन) और डिब्बा (बेलन) हाथ में पकड़ी जा सकती हैं।',
          hinglish: 'Flat (2D) shapes paper par bichi hoti hain (circle, triangle, square). Solid (3D) shapes ko hum haath mein pakad sakte hain (ball, box, bottle).',
        },
        whyWeLearn: {
          en: 'Knowing shapes helps us pack bags neatly, build strong houses, draw rangoli patterns, and understand why wheels are round so bicycles roll smoothly!',
          hi: 'आकृतियाँ जानने से हम समझते हैं कि साइकिल के पहिये गोल क्यों होते हैं, ईंटें चौकोर क्यों होती हैं और रंगोली कैसे बनती है।',
          hinglish: 'Shapes se samajh aata hai ki cycle ke wheels round kyun hote hain aur bricks rectangular kyun hoti hain.',
        },
        explanationFromScratch: [
          {
            en: 'Look around your kitchen! A round chapati looks like a Circle ($0$ corners). A crisp triangular samosa has $3$ straight sides and $3$ corners (Triangle). A carrom board has $4$ equal sides (Square), and a ₹100 note has $2$ long sides and $2$ short sides (Rectangle).',
            hi: 'रसोई में देखें! गोल रोटी एक वृत्त ($0$ कोने) जैसी है। समोसे में $3$ सीधी भुजाएँ और $3$ कोने हैं (त्रिभुज)। कैरम बोर्ड के चारों किनारे बराबर हैं (वर्ग), और ₹100 के नोट में $2$ लंबे व $2$ छोटे किनारे हैं (आयत)।',
            hinglish: 'Kitchen dekho! Roti = Circle ($0$ corners). Samosa = Triangle ($3$ sides). Carrom board = Square ($4$ equal sides). ₹100 note = Rectangle!',
          },
          {
            en: 'Now place a cricket ball and a lunchbox on a tilted slide. The ball has a curved surface, so it ROLLS down! The lunchbox has flat faces, so it SLIDES down!',
            hi: 'अब फिसलपट्टी पर एक क्रिकेट बॉल और एक टिफिन रखें। बॉल की सतह गोल है, इसलिए वह लुढ़कती (rolls) है। टिफिन की सतह समतल है, इसलिए वह खिसकता (slides) है।',
            hinglish: 'Slide par cricket ball aur tiffin rakho. Ball curved hai toh ROLL karegi; tiffin flat hai toh SLIDE karega!',
          },
          {
            en: 'What about a steel glass or a battery cell (Cylinder)? It has flat circles on top/bottom AND a curved side — so it can BOTH roll on its side and slide on its flat bottom!',
            hi: 'बेलनाकार वस्तु (जैसे पेंसिल या बैटरी) की साइड गोल और तल समतल होता है — इसलिए वह लुढ़क भी सकती है और खिसक भी सकती है!',
            hinglish: 'Bottle ya pencil (Cylinder) flat base par slide karti hai aur curved side par roll bhi karti hai!',
          },
        ],
        keyTerms: [
          {
            id: 'term-corner',
            term: {en: 'Corner (Vertex)', hi: 'कोना (शीर्ष)', hinglish: 'Corner (Vertex)'},
            definition: {en: 'A sharp point where two straight sides meet.', hi: 'वह बिंदु जहाँ दो सीधी भुजाएँ मिलती हैं।', hinglish: 'Woh point jahan do straight sides milti hain.'},
            example: 'A triangle has $3$ corners; a circle has $0$.',
          },
          {
            id: 'term-2d-3d',
            term: {en: '2D vs 3D Shapes', hi: '2D बनाम 3D आकृतियाँ', hinglish: '2D vs 3D Shapes'},
            definition: {en: '2D shapes have only length and width (flat); 3D shapes also have height/thickness.', hi: '2D आकृतियाँ चपटी होती हैं; 3D आकृतियों में लंबाई, चौड़ाई और ऊँचाई तीनों होती हैं।', hinglish: '2D flat hoti hain; 3D mein thickness/height bhi hoti hai.'},
            example: 'Square (2D) $\\to$ Cube/Dice (3D)',
          },
        ],
        formulas: [
          {
            id: 'c1-f1',
            title: {en: 'Sides & Corners Count Rule', hi: 'भुजाओं और कोनों की गिनती', hinglish: 'Sides & Corners Count'},
            latex: '\\text{Triangle: } 3,\\quad \\text{Square/Rectangle: } 4,\\quad \\text{Circle: } 0\\text{ corners}',
            meaning: {
              en: 'For any closed straight-sided flat shape, the number of sides always equals the number of corners.',
              hi: 'किसी भी बंद सीधी भुजाओं वाली आकृति में भुजाओं और कोनों की संख्या बराबर होती है।',
              hinglish: 'Straight-sided shape mein jitni sides, utne hi corners hote hain.',
            },
            rememberTrick: {
              en: '“Tri” means $3$ (like a tricycle with $3$ wheels $\\to$ Triangle has $3$ sides!).',
              hi: '“त्रि” मतलब $3$ (त्रिभुज = $3$ भुजाएँ, $3$ कोने)!',
              hinglish: '“Tri” = $3$ (Tricycle ke $3$ wheels $\\to$ Triangle ki $3$ sides)!',
            },
            whenToUse: {
              en: 'Use to quickly identify and classify flat shapes in geometry and patterns.',
              hi: 'समतल आकृतियों की पहचान और वर्गीकरण करने के लिए।',
              hinglish: 'Flat shapes ko turant pehchanne ke liye.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'How many corners do $2$ separate squares have in total?', hi: '$2$ अलग-अलग वर्गों में कुल कितने कोने होते हैं?', hinglish: '$2$ alag squares mein total kitne corners hote hain?'},
            steps: [
              {math: '1\\text{ square} = 4\\text{ corners}', why: {en: 'Every square has $4$ straight sides and $4$ corners.', hi: 'हर वर्ग में $4$ कोने होते हैं।', hinglish: 'Har square mein $4$ corners hote hain.'}},
              {math: '4 + 4 = 8\\text{ corners}', why: {en: 'Add the corners of both squares together.', hi: 'दोनों वर्गों के कोनों को जोड़ दिया।', hinglish: 'Dono squares ke corners add kar diye.'}},
            ],
            answer: '$8\\text{ corners}$',
          },
          {
            level: 'medium',
            problem: {en: 'Which of these objects will ONLY slide and NOT roll: football, matchbox, pencil?', hi: 'इनमें से कौन सी वस्तु केवल खिसकेगी और लुढ़केगी नहीं: फुटबॉल, माचिस की डिब्बी, पेंसिल?', hinglish: 'Inme se kaun sirf SLIDE karega, roll nahi: football, matchbox, pencil?'},
            steps: [
              {math: '\\text{Football} \\to \\text{curved} \\to \\text{rolls}', why: {en: 'A football is a sphere with no flat faces.', hi: 'फुटबॉल गोल है इसलिए लुढ़केगी।', hinglish: 'Football round hai, roll karegi.'}},
              {math: '\\text{Matchbox} \\to \\text{all flat faces} \\to \\text{only slides}', why: {en: 'A matchbox (cuboid) has $6$ flat faces and zero curved surfaces.', hi: 'माचिस की सभी सतहें समतल हैं, अतः वह केवल खिसकेगी।', hinglish: 'Matchbox ki saari faces flat hain, so sirf slide karegi.'}},
            ],
            answer: '$\\text{Matchbox}$',
          },
          {
            level: 'hard',
            problem: {en: 'Complete the pattern: Circle, Triangle, Square, Circle, Triangle, $\\underline{\\quad}$, Circle.', hi: 'पैटर्न पूरा करें: वृत्त, त्रिभुज, वर्ग, वृत्त, त्रिभुज, $\\underline{\\quad}$, वृत्त।', hinglish: 'Pattern complete karo: Circle, Triangle, Square, Circle, Triangle, $\\underline{\\quad}$, Circle.'},
            steps: [
              {math: '[\\text{Circle, Triangle, Square}]', why: {en: 'Spot the repeating 3-shape block.', hi: '3 आकृतियों का दोहराया जाने वाला समूह पहचानें।', hinglish: '3-shape repeating block pehchano.'}},
              {math: '\\text{After Triangle comes Square}', why: {en: 'In the block, Square always follows Triangle.', hi: 'त्रिभुज के तुरंत बाद हमेशा वर्ग आता है।', hinglish: 'Triangle ke baad hamesha Square aata hai.'}},
            ],
            answer: '$\\text{Square}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Calling a tilted square (standing on one corner) a “diamond” instead of a square.', hi: 'कोने पर खड़े वर्ग को वर्ग न मानकर अलग आकृति समझ लेना।', hinglish: 'Tilted square ko square na manna.'},
            right: {en: 'Rotating a shape does NOT change what it is! It still has $4$ equal sides and $4$ square corners.', hi: 'आकृति को घुमाने से उसका प्रकार नहीं बदलता — वह अभी भी वर्ग ही है।', hinglish: 'Shape ghumane se uska type nahi badalta — woh abhi bhi square hai!'},
            reason: {en: 'A shape’s identity depends on its sides and corners, not how it is turned.', hi: 'आकृति की पहचान भुजाओं व कोनों से होती है, दिशा से नहीं।', hinglish: 'Shape ki pehchan sides aur corners se hoti hai, tilt se nahi.'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c1-q1-1',
            difficulty: 'easy',
            question: {en: 'How many corners does a circle (like a ₹5 coin) have?', hi: 'एक वृत्त (जैसे ₹5 के सिक्के) में कितने कोने होते हैं?', hinglish: 'Ek circle (jaise ₹5 coin) mein kitne corners hote hain?'},
            options: ['$0$', '$1$', '$3$', '$4$'],
            correctIndex: 0,
            hint: {en: 'Run your finger around a coin — is there any sharp point?', hi: 'सिक्के के किनारे उँगली घुमाएं — क्या कोई नुकीला कोना है?', hinglish: 'Coin ke edge par finger ghumao — koi sharp corner hai?'},
            solution: {en: 'A circle is smoothly curved all the way around, so it has $0$ corners.', hi: 'वृत्त पूरी तरह गोल होता है, इसमें $0$ कोने होते हैं।', hinglish: 'Circle smooth curved hota hai, so $0$ corners.'},
          },
          {
            id: 'c1-q1-2',
            difficulty: 'medium',
            question: {en: 'Which solid shape can BOTH roll AND slide?', hi: 'कौन सी ठोस आकृति लुढ़क भी सकती है और खिसक भी सकती है?', hinglish: 'Kaunsi solid shape roll aur slide DONO kar sakti hai?'},
            options: ['Dice (Cube)', 'Brick (Cuboid)', 'Steel Glass / Can (Cylinder)', 'Football (Sphere)'],
            correctIndex: 2,
            hint: {en: 'Look for an object with BOTH a flat circular base and a curved wall.', hi: 'ऐसी वस्तु चुनें जिसमें समतल तल और गोल दीवार दोनों हों।', hinglish: 'Jisme flat bottom aur curved side dono hon.'},
            solution: {en: 'A cylinder has flat circular ends (slides) and a curved middle surface (rolls).', hi: 'बेलन (Cylinder) में समतल और वक्र दोनों सतहें होती हैं।', hinglish: 'Cylinder mein flat base aur curved wall dono hote hain.'},
          },
          {
            id: 'c1-q1-3',
            difficulty: 'hard',
            question: {en: 'How many total sides do $1$ triangle and $2$ rectangles have together?', hi: '$1$ त्रिभुज और $2$ आयतों में कुल कितनी भुजाएँ होती हैं?', hinglish: '$1$ triangle aur $2$ rectangles mein total kitni sides hoti hain?'},
            options: ['$7$', '$10$', '$11$', '$12$'],
            correctIndex: 2,
            hint: {en: 'Triangle = $3$ sides; each rectangle = $4$ sides.', hi: 'त्रिभुज = $3$ भुजाएँ; हर आयत = $4$ भुजाएँ।', hinglish: 'Triangle = $3$, aur har rectangle = $4$ sides.'},
            solution: {en: '$3 + 4 + 4 = 11$ sides in total.', hi: '$3 + 4 + 4 = 11$ भुजाएँ।', hinglish: '$3 + 4 + 4 = 11$ sides.'},
          },
        ],
        revisionLines: [
          {en: '1. Flat (2D) shapes lie on paper: Circle ($0$ corners), Triangle ($3$), Square/Rectangle ($4$).', hi: '1. समतल (2D) आकृतियाँ: वृत्त ($0$), त्रिभुज ($3$), वर्ग/आयत ($4$ कोने)।', hinglish: '1. Flat 2D: Circle ($0$), Triangle ($3$), Square/Rectangle ($4$).'},
          {en: '2. Solid (3D) shapes can be held: Sphere (ball), Cube (dice), Cuboid (brick), Cylinder (can).', hi: '2. ठोस (3D) आकृतियाँ: गोला, घन, घनाभ, बेलन।', hinglish: '2. Solid 3D: Sphere, Cube, Cuboid, Cylinder.'},
          {en: '3. Curved surfaces roll; flat faces slide.', hi: '3. गोल सतह लुढ़कती है; समतल सतह खिसकती है।', hinglish: '3. Curved surfaces roll; flat faces slide.'},
          {en: '4. Turning or tilting a shape never changes its name.', hi: '4. घुमाने से आकृति का नाम नहीं बदलता।', hinglish: '4. Rotate karne se shape ka naam nahi badalta.'},
          {en: '5. Patterns repeat a rule cleanly in order.', hi: '5. पैटर्न एक निश्चित नियम को दोहराते हैं।', hinglish: '5. Patterns ek fixed rule ko repeat karte hain.'},
        ],
      },
    ],
  },
  {
    id: 'c1-ch2',
    classId: 'class-1',
    number: 2,
    title: {
      en: '2-Digit Addition, Subtraction, Time & Money',
      hi: 'दो अंकों का जोड़-घटाव, समय और रुपये-पैसे',
      hinglish: '2-Digit Addition, Subtraction, Time & Money',
    },
    summary: {
      en: 'Add and subtract numbers up to 99 with neat Tens–Ones columns, tell exact hours on a clock, and count Indian coins and notes.',
      hi: 'इकाई-दहाई के स्तंभों से 99 तक जोड़-घटाव सीखें, घड़ी में समय पढ़ना और भारतीय नोट-सिक्के गिनना समझें।',
      hinglish: 'Tens-Ones columns se 99 tak add/subtract karo, ghadi padho aur notes-coins gino.',
    },
    topics: [
      {
        id: 'c1-add-sub-99',
        classId: 'class-1',
        chapterId: 'c1-ch2',
        number: 1,
        title: {
          en: 'Adding & Subtracting Two-Digit Numbers (up to 99)',
          hi: '99 तक की दो अंकों वाली संख्याओं का जोड़ और घटाव',
          hinglish: '99 tak Two-Digit Addition & Subtraction',
        },
        prerequisiteTopicIds: ['fnd-place-value', 'fnd-add-sub'],
        definition: {
          en: 'Two-digit addition and subtraction line up Ones under Ones and Tens under Tens so we always combine or subtract matching place values.',
          hi: 'दो अंकों के जोड़-घटाव में इकाई के नीचे इकाई और दहाई के नीचे दहाई रखकर क्रमशः हल करते हैं।',
          hinglish: '2-digit addition/subtraction mein Ones ke neeche Ones aur Tens ke neeche Tens rakh kar solve karte hain.',
        },
        whyWeLearn: {
          en: 'Whether adding marks from two class tests ($34 + 45$) or counting how many pages are left in a $68$-page storybook, two-digit arithmetic is used daily.',
          hi: 'दो परीक्षाओं के अंक जोड़ने ($34 + 45$) या $68$ पन्नों की कहानी की किताब में बचे पन्ने गिनने के लिए।',
          hinglish: 'Test marks add karne ($34 + 45$) ya book ke bache pages ginne ke liye.',
        },
        explanationFromScratch: [
          {
            en: 'Suppose you have $23$ crayons and your sister gives you $15$ more. Break them into bundles of ten and loose ones: $23 = 2\\text{ tens} + 3\\text{ ones}$, and $15 = 1\\text{ ten} + 5\\text{ ones}$.',
            hi: 'मान लीजिए आपके पास $23$ रंगीन पेंसिल हैं और बहन ने $15$ और दीं। इन्हें दहाई और इकाई में बाँटें: $23 = 2\\text{ दहाई} + 3\\text{ इकाई}$, $15 = 1\\text{ दहाई} + 5\\text{ इकाई}$।',
            hinglish: '$23$ crayons + $15$ crayons: $23 = 2\\text{ tens} + 3\\text{ ones}$ aur $15 = 1\\text{ ten} + 5\\text{ ones}$.',
          },
          {
            en: 'Always start from the RIGHT (Ones column)! Loose ones: $3 + 5 = 8$. Now Tens column: $2 + 1 = 3$ tens ($30$). Put them together: $30 + 8 = 38$ crayons!',
            hi: 'हमेशा दाईं ओर (इकाई) से शुरू करें! इकाई: $3 + 5 = 8$। दहाई: $2 + 1 = 3$। कुल उत्तर $= 38$।',
            hinglish: 'Hamesha RIGHT (Ones) se shuru karo! Ones: $3 + 5 = 8$. Tens: $2 + 1 = 3$. Total $= 38$!',
          },
          {
            en: 'What if the Ones add up to $10$ or more, like $27 + 15$? Ones give $7 + 5 = 12 = 1\\text{ ten} + 2\\text{ ones}$. Keep $2$ in the Ones column and carry that $1$ new bundle to the Tens column: $2 + 1 + 1 = 4$ tens $\\to 42$!',
            hi: 'यदि इकाई का जोड़ $10$ या अधिक हो, जैसे $27 + 15$: $7 + 5 = 12$ ($1$ दहाई $+ 2$ इकाई)। $2$ इकाई में रखें और $1$ हासिल दहाई में जोड़ें: $2 + 1 + 1 = 4 \\to 42$।',
            hinglish: 'Agar Ones $10$ ya zyada ho, jaise $27 + 15$: $7 + 5 = 12$. $2$ neeche likho aur $1$ ten-bundle Tens mein carry kar do: $2 + 1 + 1 = 4 \\to 42$!',
          },
        ],
        keyTerms: [
          {
            id: 'term-carry',
            term: {en: 'Carry Over (Regrouping)', hi: 'हासिल (Carry Over)', hinglish: 'Carry Over (Haasil)'},
            definition: {en: 'Bundling $10$ ones into $1$ ten and moving it to the Tens column.', hi: '$10$ इकाइयों को मिलाकर $1$ दहाई बनाकर दहाई स्तंभ में ले जाना।', hinglish: '$10$ ones ko $1$ ten bundle banakar Tens column mein bhejna.'},
            example: '$18 + 6$: $8 + 6 = 14$ (keep $4$, carry $1$ ten) $\\to 24$.',
          },
        ],
        formulas: [
          {
            id: 'c1-f2',
            title: {en: 'Column Alignment Rule', hi: 'स्तंभ मिलान नियम', hinglish: 'Column Alignment Rule'},
            latex: '(10a + b) + (10c + d) = 10(a+c) + (b+d)',
            meaning: {
              en: 'Add Ones with Ones ($b + d$) and Tens with Tens ($a + c$). If $b + d \\ge 10$, carry $1$ to Tens.',
              hi: 'इकाई को इकाई से और दहाई को दहाई से जोड़ें। यदि इकाई $\\ge 10$ हो, तो $1$ दहाई हासिल भेजें।',
              hinglish: 'Ones ko Ones se aur Tens ko Tens se add karo. Ones $\\ge 10$ ho toh $1$ carry bhejo.',
            },
            rememberTrick: {
              en: '“Start from the RIGHT (Ones) so your carry has a seat to jump into on the left!”',
              hi: '“हमेशा दाईं ओर (इकाई) से शुरू करें ताकि हासिल बाईं तरफ जा सके!”',
              hinglish: '“Right (Ones) se shuru karo taaki carry left mein jump kar sake!”',
            },
            whenToUse: {
              en: 'Use for all vertical 2-digit addition and subtraction problems.',
              hi: 'सभी दो अंकों वाले जोड़ व घटाव प्रश्नों में।',
              hinglish: 'Har 2-digit vertical addition aur subtraction mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'Add $42 + 35$.', hi: '$42 + 35$ जोड़ें।', hinglish: '$42 + 35$ add karo.'},
            steps: [
              {math: '\\text{Ones: } 2 + 5 = 7', why: {en: 'Add the right-side Ones digits first.', hi: 'पहले दाईं ओर के इकाई अंक जोड़े।', hinglish: 'Pehle right side Ones add kiye.'}},
              {math: '\\text{Tens: } 4 + 3 = 7 \\implies 77', why: {en: 'Then add the Tens digits: $7$ tens and $7$ ones $= 77$.', hi: 'फिर दहाई जोड़ी: $7$ दहाई और $7$ इकाई $= 77$।', hinglish: 'Phir Tens add kiye: $77$.'}},
            ],
            answer: '$77$',
          },
          {
            level: 'medium',
            problem: {en: 'Subtract $69 - 24$.', hi: '$69 - 24$ घटाएं।', hinglish: '$69 - 24$ subtract karo.'},
            steps: [
              {math: '\\text{Ones: } 9 - 4 = 5', why: {en: 'Subtract Ones from Ones.', hi: 'इकाई से इकाई घटाई।', hinglish: 'Ones se Ones minus kiya.'}},
              {math: '\\text{Tens: } 6 - 2 = 4 \\implies 45', why: {en: 'Subtract Tens from Tens; check: $45 + 24 = 69$.', hi: 'दहाई से दहाई घटाई; जाँच: $45 + 24 = 69$।', hinglish: 'Tens se Tens minus kiya; check: $45 + 24 = 69$.'}},
            ],
            answer: '$45$',
          },
          {
            level: 'hard',
            problem: {en: 'Riya scored $38$ runs in Match 1 and $27$ runs in Match 2. Find her total runs.', hi: 'रिया ने पहले मैच में $38$ रन और दूसरे में $27$ रन बनाए। कुल कितने रन बने?', hinglish: 'Riya ne Match 1 mein $38$ aur Match 2 mein $27$ runs banaye. Total kitne hue?'},
            steps: [
              {math: '\\text{Ones: } 8 + 7 = 15', why: {en: 'Write $5$ in Ones and carry $1$ ten to the Tens column.', hi: '$15$ में से $5$ इकाई में लिखें और $1$ दहाई हासिल रखें।', hinglish: '$15$ ka $5$ Ones mein rakha, $1$ ten carry kiya.'}},
              {math: '\\text{Tens: } 3 + 2 + 1 = 6 \\implies 65', why: {en: 'Don’t forget the carried $1$ ten! Total $= 65$ runs.', hi: 'हासिल $1$ जोड़ना न भूलें! कुल $= 65$ रन।', hinglish: 'Carried $1$ add kiya: $3+2+1 = 6$, total $= 65$ runs.'}},
            ],
            answer: '$65\\text{ runs}$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Writing $38 + 27 = 515$ by writing $15$ directly without carrying $1$.', hi: '$38 + 27$ में हासिल न जोड़कर सीधे $515$ लिख देना।', hinglish: '$38 + 27$ mein carry na bhej kar $515$ likh dena.'},
            right: {en: 'Only ONE digit fits in the Ones box! Keep $5$ and carry $1$ ten into Tens $\\to 65$.', hi: 'इकाई के स्थान पर केवल एक अंक आता है; $1$ को दहाई में हासिल जोड़ें $\\to 65$।', hinglish: 'Ones box mein sirf ek digit fit hota hai — $1$ ko Tens mein carry karo $\\to 65$!'},
            reason: {en: '$38$ is less than $40$ and $27$ is less than $30$, so their sum MUST be under $70$, never $515$!', hi: '$40 + 30 = 70$, इसलिए उत्तर $70$ से कम ही होना चाहिए, $515$ कभी नहीं।', hinglish: 'Quick sanity check: $40 + 30 = 70$, toh answer $70$ ke aas-paas hoga, $515$ nahi!'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c1-q2-1',
            difficulty: 'easy',
            question: {en: 'What is $53 + 24$?', hi: '$53 + 24$ कितना होता है?', hinglish: '$53 + 24$ kitna hota hai?'},
            options: ['$75$', '$77$', '$87$', '$67$'],
            correctIndex: 1,
            hint: {en: 'Ones: $3 + 4 = 7$; Tens: $5 + 2 = 7$.', hi: 'इकाई: $3 + 4$; दहाई: $5 + 2$।', hinglish: 'Ones $3+4=7$, Tens $5+2=7$.'},
            solution: {en: '$53 + 24 = 77$.', hi: '$53 + 24 = 77$।', hinglish: '$53 + 24 = 77$.'},
          },
          {
            id: 'c1-q2-2',
            difficulty: 'medium',
            question: {en: 'What is $86 - 32$?', hi: '$86 - 32$ कितना होगा?', hinglish: '$86 - 32$ kitna hoga?'},
            options: ['$54$', '$58$', '$44$', '$64$'],
            correctIndex: 0,
            hint: {en: 'Subtract Ones ($6 - 2 = 4$) and Tens ($8 - 3 = 5$).', hi: 'इकाई: $6 - 2 = 4$, दहाई: $8 - 3 = 5$।', hinglish: 'Ones $6-2=4$, Tens $8-3=5$.'},
            solution: {en: '$86 - 32 = 54$. Check: $54 + 32 = 86$.', hi: '$86 - 32 = 54$।', hinglish: '$86 - 32 = 54$.'},
          },
          {
            id: 'c1-q2-3',
            difficulty: 'hard',
            question: {en: 'A shop sold $49$ kites in the morning and $36$ kites in the evening. How many kites were sold in all?', hi: 'एक दुकान ने सुबह $49$ पतंगें और शाम को $36$ पतंगें बेचीं। कुल कितनी पतंगें बिकीं?', hinglish: 'Subah $49$ kites aur shaam ko $36$ kites biki. Total kitni biki?'},
            options: ['$75$', '$85$', '$715$', '$84$'],
            correctIndex: 1,
            hint: {en: 'Ones: $9 + 6 = 15$ (keep $5$, carry $1$ to Tens).', hi: 'इकाई: $9 + 6 = 15$ ($5$ लिखें, $1$ हासिल)।', hinglish: 'Ones $9+6=15$ ($5$ rakho, $1$ carry).'},
            solution: {en: 'Ones $= 5$ with carry $1$; Tens $= 4 + 3 + 1 = 8 \\implies 85$ kites.', hi: '$49 + 36 = 85$ पतंगें।', hinglish: '$49 + 36 = 85$ kites.'},
          },
        ],
        revisionLines: [
          {en: '1. Line up Ones under Ones and Tens under Tens.', hi: '1. इकाई के नीचे इकाई और दहाई के नीचे दहाई लिखें।', hinglish: '1. Ones ke neeche Ones, Tens ke neeche Tens.'},
          {en: '2. Always begin adding or subtracting from the right (Ones).', hi: '2. हमेशा दाईं ओर (इकाई) से शुरुआत करें।', hinglish: '2. Hamesha right (Ones) se shuru karo.'},
          {en: '3. When Ones reach $10$ or more, carry $1$ ten to the Tens column.', hi: '3. इकाई $\\ge 10$ होने पर $1$ दहाई हासिल ले जाएं।', hinglish: '3. Ones $\\ge 10$ hone par $1$ ten carry karo.'},
          {en: '4. Estimate your answer roughly to catch big slip-ups.', hi: '4. उत्तर का मोटा अंदाज़ा लगाकर बड़ी गलती रोकें।', hinglish: '4. Rough estimate lagakar silly mistakes pakdo.'},
          {en: '5. Verify subtraction by adding the answer back to the smaller number.', hi: '5. घटाव की जाँच वापस जोड़कर करें।', hinglish: '5. Subtraction ko wapas add karke verify karo.'},
        ],
      },
      {
        id: 'c1-time-money',
        classId: 'class-1',
        chapterId: 'c1-ch2',
        number: 2,
        title: {
          en: 'Reading the Clock, Measurement & Indian Money',
          hi: 'घड़ी में समय, मापन और भारतीय रुपये-पैसे',
          hinglish: 'Clock Time, Measurement aur Indian Money',
        },
        prerequisiteTopicIds: ['c1-add-sub-99'],
        definition: {
          en: 'A clock measures time using a short Hour hand and a long Minute hand. Money uses Rupees (₹) and Paise (p) to measure the price of goods, where $₹1 = 100\\text{ paise}$.',
          hi: 'घड़ी छोटी (घंटे की) और बड़ी (मिनट की) सुई से समय बताती है। भारतीय मुद्रा में रुपये (₹) और पैसे (p) होते हैं, जहाँ $₹1 = 100\\text{ पैसे}$।',
          hinglish: 'Clock mein short hand Hour aur long hand Minute batata hai. Indian money mein $₹1 = 100\\text{ paise}$ hote hain.',
        },
        whyWeLearn: {
          en: 'So you know when school starts, how long your favourite match lasts, and how to pay and check bills confidently at a bakery or stationery shop!',
          hi: 'स्कूल का समय जानने, खेलने का समय तय करने और दुकान पर आत्मविश्वास से हिसाब करने के लिए।',
          hinglish: 'School time samajhne aur dukaan par confidently bill pay karne ke liye.',
        },
        explanationFromScratch: [
          {
            en: 'Look at a round wall clock: it has numbers $1$ to $12$. The SHORT hand moves slowly and points to the HOUR. When the LONG minute hand points straight up at $12$, we say “o’clock” — for example, short hand on $7$ and long hand on $12$ means $7:00$ (7 o’clock)!',
            hi: 'दीवार घड़ी पर $1$ से $12$ तक अंक होते हैं। छोटी सुई घंटा बताती है। जब लंबी सुई ठीक $12$ पर हो और छोटी सुई $7$ पर, तो ठीक $7$ बजे ($7:00$) हैं।',
            hinglish: 'Short hand Hour batata hai. Jab long hand seedha $12$ par ho aur short hand $7$ par, toh exact $7:00$ (7 o’clock) baje hain!',
          },
          {
            en: 'To measure length without a ruler, people used handspans (bitta) or footsteps — but an adult’s hand is bigger than a child’s! That is why we use standard rulers (cm) so everyone gets the exact same measurement.',
            hi: 'बित्ते या कदम से नापने पर बड़े और छोटे हाथ का नाप अलग आता है, इसलिए हम स्केल (सेंटीमीटर) का उपयोग करते हैं ताकि सबका नाप एक समान हो।',
            hinglish: 'Haath ya kadam sabke alag size ke hote hain, isliye ruler (cm) use karte hain taaki sabka naap exact same aaye.',
          },
          {
            en: 'With Indian money, you can build the same amount in many ways! ₹20 can be one ₹20 note, OR two ₹10 notes, OR four ₹5 coins — all equal ₹20!',
            hi: '₹20 को कई तरह से बना सकते हैं: एक ₹20 का नोट, या दो ₹10 के नोट, या चार ₹5 के सिक्के — सबका मान ₹20 ही है!',
            hinglish: '₹20 banane ke kai tarike hain: ek ₹20 note, ya do ₹10 notes, ya chaar ₹5 coins!',
          },
        ],
        keyTerms: [
          {
            id: 'term-hour-minute',
            term: {en: 'Hour Hand & Minute Hand', hi: 'घंटे और मिनट की सुई', hinglish: 'Hour & Minute Hand'},
            definition: {en: 'The short clock hand shows hours; the long clock hand shows minutes.', hi: 'छोटी सुई घंटे और बड़ी सुई मिनट दर्शाती है।', hinglish: 'Chhoti sui hour aur badi sui minute dikhati hai.'},
            example: '$1\\text{ hour} = 60\\text{ minutes}$',
          },
          {
            id: 'term-rupee-paise',
            term: {en: 'Rupee (₹) & Paise', hi: 'रुपया (₹) और पैसे', hinglish: 'Rupee (₹) & Paise'},
            definition: {en: 'Standard currency of India where $100$ paise make $1$ rupee.', hi: 'भारत की मुद्रा, जिसमें $100$ पैसे मिलकर $1$ रुपया बनाते हैं।', hinglish: 'India ki currency jahan $100$ paise = $₹1$.'},
            example: '$₹1 = 100\\text{ p}$',
          },
        ],
        formulas: [
          {
            id: 'c1-f3',
            title: {en: 'Time & Money Conversions', hi: 'समय और मुद्रा के मूल संबंध', hinglish: 'Time & Money Basics'},
            latex: '1\\text{ day} = 24\\text{ hours},\\quad 1\\text{ hour} = 60\\text{ min},\\quad ₹1 = 100\\text{ paise}',
            meaning: {
              en: 'There are $7$ days in a week, $24$ hours in a day, $60$ minutes in an hour, and $100$ paise in ₹1.',
              hi: 'एक दिन में $24$ घंटे, एक घंटे में $60$ मिनट और $1$ रुपये में $100$ पैसे होते हैं।',
              hinglish: '1 day = 24 hours, 1 hour = 60 minutes, aur ₹1 = 100 paise.',
            },
            rememberTrick: {
              en: 'Short word “Hour” = Short hand! Long word “Minute” = Long hand!',
              hi: 'छोटा शब्द “घंटा” = छोटी सुई; बड़ा काम “मिनट” = बड़ी सुई!',
              hinglish: 'Short word “Hour” = Short hand; Long word “Minute” = Long hand!',
            },
            whenToUse: {
              en: 'Use whenever reading clocks, planning daily routines, or counting coins.',
              hi: 'घड़ी पढ़ने, समय सारणी बनाने या सिक्के गिनने में।',
              hinglish: 'Clock dekhne, schedule banane aur money count karne mein.',
            },
          },
        ],
        solvedExamples: [
          {
            level: 'easy',
            problem: {en: 'The short hand is on $9$ and the long hand is on $12$. What time is it?', hi: 'छोटी सुई $9$ पर और लंबी सुई $12$ पर है। घड़ी में क्या समय हुआ है?', hinglish: 'Short hand $9$ par aur long hand $12$ par hai. Kya time hua hai?'},
            steps: [
              {math: '\\text{Long hand on } 12 \\implies \\text{exact hour (o’clock)}', why: {en: 'Whenever the minute hand points to $12$, zero minutes have passed.', hi: 'मिनट की सुई $12$ पर होने का अर्थ है पूरा घंटा।', hinglish: 'Long hand $12$ par matlab exact hour.'}},
              {math: '\\text{Short hand on } 9 \\implies 9:00', why: {en: 'The short hand reads the hour as $9$.', hi: 'छोटी सुई $9$ बजे दिखा रही है।', hinglish: 'Short hand $9$ dikha raha hai.'}},
            ],
            answer: '$9:00\\text{ (9 o’clock)}$',
          },
          {
            level: 'medium',
            problem: {en: 'Aman has one ₹20 note, one ₹10 note, and two ₹5 coins. How much money does he have?', hi: 'अमन के पास एक ₹20 का नोट, एक ₹10 का नोट और दो ₹5 के सिक्के हैं। कुल कितने रुपये हुए?', hinglish: 'Aman ke paas ek ₹20 note, ek ₹10 note aur do ₹5 coins hain. Total kitna hua?'},
            steps: [
              {math: '₹20 + ₹10 = ₹30', why: {en: 'First add the paper notes together.', hi: 'पहले नोटों को जोड़ा।', hinglish: 'Pehle notes add kiye.'}},
              {math: '₹5 + ₹5 = ₹10 \\implies ₹30 + ₹10 = ₹40', why: {en: 'Add the two ₹5 coins ($₹10$) to $₹30$.', hi: 'दो ₹5 के सिक्के ($₹10$) जोड़ने पर कुल ₹40 हुए।', hinglish: 'Do ₹5 coins = ₹10, total $30 + 10 = ₹40$.'}},
            ],
            answer: '$₹40$',
          },
          {
            level: 'hard',
            problem: {en: 'You buy an eraser for ₹6 and a sharpener for ₹8. You pay with a ₹20 note. How much money comes back?', hi: 'आपने ₹6 का रबर और ₹8 का शार्पनर खरीदा और ₹20 का नोट दिया। कितने रुपये वापस मिलेंगे?', hinglish: '₹6 ka eraser aur ₹8 ka sharpener liya, ₹20 diye. Kitna change milega?'},
            steps: [
              {math: '\\text{Total bill} = ₹6 + ₹8 = ₹14', why: {en: 'First find the combined cost of both items.', hi: 'पहले दोनों चीज़ों का कुल दाम निकाला।', hinglish: 'Pehle dono items ka total bill nikala.'}},
              {math: '\\text{Change} = ₹20 - ₹14 = ₹6', why: {en: 'Subtract the bill from the ₹20 note paid.', hi: '₹20 में से ₹14 का बिल घटाया।', hinglish: '₹20 se ₹14 minus kiya.'}},
            ],
            answer: '$₹6$',
          },
        ],
        commonMistakes: [
          {
            wrong: {en: 'Swapping the hour hand and minute hand when reading the clock.', hi: 'छोटी और बड़ी सुई में उलझकर गलत समय पढ़ लेना।', hinglish: 'Short aur long hand mix kar dena.'},
            right: {en: 'Always check hand LENGTH first: short = hour, long = minute.', hi: 'हमेशा सुई की लंबाई देखें: छोटी = घंटा, बड़ी = मिनट।', hinglish: 'Hamesha length dekho: short = hour, long = minute.'},
            reason: {en: 'Checking length first takes one second and eliminates clock confusion.', hi: 'लंबाई देखकर पढ़ने से कभी गलती नहीं होती।', hinglish: 'Length check karne se kabhi confusion nahi hota.'},
          },
        ],
        practiceQuestions: [
          {
            id: 'c1-q3-1',
            difficulty: 'easy',
            question: {en: 'How many ₹5 coins equal one ₹20 note?', hi: '₹5 के कितने सिक्के मिलकर ₹20 का नोट बनाते हैं?', hinglish: '₹5 ke kitne coins milkar ₹20 banate hain?'},
            options: ['$2$', '$3$', '$4$', '$5$'],
            correctIndex: 2,
            hint: {en: 'Count by $5$s until you reach $20$: $5, 10, 15, 20$.', hi: '$5$ का पहाड़ा $20$ तक गिनें: $5, 10, 15, 20$।', hinglish: '$5, 10, 15, 20$ — kitne coins hue?'},
            solution: {en: '$5 + 5 + 5 + 5 = 20$, so $4$ coins of ₹5 make ₹20.', hi: '$4$ सिक्के मिलकर ₹20 बनाते हैं।', hinglish: '$4$ coins of ₹5 make ₹20.'},
          },
          {
            id: 'c1-q3-2',
            difficulty: 'medium',
            question: {en: 'School starts at $8:00$ and lunch is $4$ hours later. What time is lunch?', hi: 'स्कूल $8:00$ बजे शुरू होता है और लंच $4$ घंटे बाद होता है। लंच कितने बजे है?', hinglish: 'School $8:00$ par start hota hai aur lunch $4$ hours baad. Lunch kitne baje hai?'},
            options: ['$11:00$', '$12:00$', '$1:00$', '$10:00$'],
            correctIndex: 1,
            hint: {en: 'Add $4$ hours to $8$: $8 + 4$.', hi: '$8$ में $4$ जोड़ें।', hinglish: '$8 + 4$ karo.'},
            solution: {en: '$8 + 4 = 12$, so lunch is at $12:00$ (12 o’clock).', hi: '$8 + 4 = 12$, यानी दोपहर $12:00$ बजे।', hinglish: '$8 + 4 = 12:00$.'},
          },
          {
            id: 'c1-q3-3',
            difficulty: 'hard',
            question: {en: 'Which is heavier: $1\\text{ kg}$ of cotton or $1\\text{ kg}$ of iron?', hi: 'क्या ज़्यादा भारी है: $1\\text{ kg}$ रुई या $1\\text{ kg}$ लोहा?', hinglish: 'Zyada heavy kya hai: $1\\text{ kg}$ cotton ya $1\\text{ kg}$ iron?'},
            options: ['$1\\text{ kg}$ of iron', '$1\\text{ kg}$ of cotton', 'Both weigh the exact same!', 'Cannot tell'],
            correctIndex: 2,
            hint: {en: 'Read the weight printed on both carefully — both say $1\\text{ kg}$!', hi: 'दोनों का लिखा हुआ वज़न ध्यान से पढ़ें — दोनों $1\\text{ kg}$ हैं!', hinglish: 'Dono ka weight $1\\text{ kg}$ hi likha hai!'},
            solution: {en: 'Both weigh $1\\text{ kg}$! Cotton just takes up more space (volume), not more weight.', hi: 'दोनों का वज़न ठीक $1\\text{ kg}$ है — दोनों बराबर भारी हैं!', hinglish: 'Dono exact $1\\text{ kg}$ hain — equal weight!'},
          },
        ],
        revisionLines: [
          {en: '1. Short clock hand = Hours; Long clock hand = Minutes.', hi: '1. छोटी सुई = घंटे; बड़ी सुई = मिनट।', hinglish: '1. Short hand = Hours; Long hand = Minutes.'},
          {en: '2. Long hand on $12$ means exact o’clock time.', hi: '2. बड़ी सुई $12$ पर होने का मतलब पूरा घंटा।', hinglish: '2. Long hand $12$ par = exact o’clock.'},
          {en: '3. $1\\text{ hour} = 60\\text{ minutes}$ and $1\\text{ day} = 24\\text{ hours}$.', hi: '3. $1\\text{ घंटा} = 60\\text{ मिनट}$ और $1\\text{ दिन} = 24\\text{ घंटे}$।', hinglish: '3. $1\\text{ hr} = 60\\text{ min}$, $1\\text{ day} = 24\\text{ hrs}$.'},
          {en: '4. $₹1 = 100\\text{ paise}$; combine notes and coins to match any bill.', hi: '4. $₹1 = 100\\text{ पैसे}$।', hinglish: '4. $₹1 = 100\\text{ paise}$.'},
          {en: '5. Standard units (cm, kg, L) ensure everyone measures the same way.', hi: '5. मानक इकाइयों (cm, kg, L) से सबका माप एक जैसा आता है।', hinglish: '5. Standard units (cm, kg, L) sabke liye same naap deti hain.'},
        ],
      },
    ],
  },
];
