import {Language} from '../../types';
import {tLoc} from '../i18n';
import {
  LibraryChapter,
  LibraryClassId,
  LibraryClassMeta,
  LibraryFormula,
  LibraryTerm,
  LibraryTopic,
} from './types';
import {FOUNDATION_CHAPTERS} from './foundation';
import {CLASS1_CHAPTERS} from './class1';
import {CLASS2_CHAPTERS} from './class2';
import {CLASS3_CHAPTERS} from './class3';

export const LIBRARY_CLASSES: LibraryClassMeta[] = [
  {
    id: 'foundation',
    shortLabel: {en: 'Foundation: Zero', hi: 'बुनियाद (शून्य से)', hinglish: 'Foundation: Zero'},
    title: {
      en: 'Foundation: Start from Zero',
      hi: 'बुनियाद: बिल्कुल शून्य से शुरुआत',
      hinglish: 'Foundation: Bilkul Zero se Shuru',
    },
    subtitle: {
      en: 'Counting, Zero, Place Value, and what +, −, ×, ÷ truly mean.',
      hi: 'गिनती, शून्य, स्थानीय मान और +, −, ×, ÷ का असली अर्थ।',
      hinglish: 'Counting, Zero, Place Value aur +, −, ×, ÷ ka asli matlab.',
    },
    hasFullContent: true,
  },
  {
    id: 'class-1',
    shortLabel: {en: 'Class 1', hi: 'कक्षा 1', hinglish: 'Class 1'},
    title: {en: 'Class 1 NCERT Textbook', hi: 'कक्षा 1 NCERT पाठ्यपुस्तक', hinglish: 'Class 1 NCERT Textbook'},
    subtitle: {
      en: 'Shapes, Numbers up to 100, 2-Digit Addition & Subtraction, Time, Money & Patterns.',
      hi: 'आकृतियाँ, 100 तक संख्याएँ, दो अंकों का जोड़-घटाव, समय और रुपये-पैसे।',
      hinglish: 'Shapes, 100 tak numbers, 2-digit add/sub, clock time aur Indian money.',
    },
    hasFullContent: true,
  },
  {
    id: 'class-2',
    shortLabel: {en: 'Class 2', hi: 'कक्षा 2', hinglish: 'Class 2'},
    title: {en: 'Class 2 NCERT Textbook', hi: 'कक्षा 2 NCERT पाठ्यपुस्तक', hinglish: 'Class 2 NCERT Textbook'},
    subtitle: {
      en: 'Numbers up to 1000, Even & Odd, Borrowing in Subtraction & Tables (2–10).',
      hi: '1000 तक की संख्याएँ, सम-विषम, उधार वाला घटाव और 2 से 10 के पहाड़े।',
      hinglish: '1000 tak numbers, Even-Odd, borrowing subtraction aur tables 2–10.',
    },
    hasFullContent: true,
  },
  {
    id: 'class-3',
    shortLabel: {en: 'Class 3', hi: 'कक्षा 3', hinglish: 'Class 3'},
    title: {en: 'Class 3 NCERT Textbook', hi: 'कक्षा 3 NCERT पाठ्यपुस्तक', hinglish: 'Class 3 NCERT Textbook'},
    subtitle: {
      en: '4-Digit Numbers, Long Division, Fractions, Perimeter & Pictographs.',
      hi: 'चार अंकों की संख्याएँ, लंबा भाग, भिन्न, परिमाप और चित्रालेख।',
      hinglish: '4-digit numbers, long division, fractions, perimeter aur pictographs.',
    },
    hasFullContent: true,
  },
  {
    id: 'class-4',
    shortLabel: {en: 'Class 4', hi: 'कक्षा 4', hinglish: 'Class 4'},
    title: {en: 'Class 4 NCERT Textbook', hi: 'कक्षा 4 NCERT पाठ्यपुस्तक', hinglish: 'Class 4 NCERT Textbook'},
    subtitle: {
      en: 'Large Numbers, Factors & Multiples, Equivalent Fractions, Area & Perimeter.',
      hi: 'बड़ी संख्याएँ, गुणनखंड व गुणज, समतुल्य भिन्न, क्षेत्रफल और परिमाप।',
      hinglish: 'Large numbers, factors & multiples, fractions, area & perimeter.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Large Numbers (Lakhs) & All Four Operations', hi: 'बड़ी संख्याएँ (लाख) और चारों संक्रियाएँ', hinglish: 'Large Numbers (Lakhs) & Operations'},
      {en: 'Factors, Multiples & Prime Introduction', hi: 'गुणनखंड, गुणज और अभाज्य संख्याएँ', hinglish: 'Factors, Multiples & Primes'},
      {en: 'Fractions & Decimals Foundations', hi: 'भिन्न और दशमलव की बुनियाद', hinglish: 'Fractions & Decimals Foundations'},
      {en: 'Perimeter, Area & Symmetry', hi: 'परिमाप, क्षेत्रफल और सममिति', hinglish: 'Perimeter, Area & Symmetry'},
    ],
  },
  {
    id: 'class-5',
    shortLabel: {en: 'Class 5', hi: 'कक्षा 5', hinglish: 'Class 5'},
    title: {en: 'Class 5 NCERT Textbook', hi: 'कक्षा 5 NCERT पाठ्यपुस्तक', hinglish: 'Class 5 NCERT Textbook'},
    subtitle: {
      en: 'Decimals in Depth, HCF & LCM, Angles, Area, Volume & Data Handling.',
      hi: 'दशमलव, HCF और LCM, कोण, क्षेत्रफल, आयतन और आँकड़े।',
      hinglish: 'Decimals, HCF & LCM, angles, area, volume & data handling.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Indian & International Number Systems (Crores / Millions)', hi: 'भारतीय व अंतर्राष्ट्रीय संख्या पद्धति', hinglish: 'Crores & Millions Number Systems'},
      {en: 'HCF, LCM & Divisibility Tests', hi: 'HCF, LCM और विभाज्यता नियम', hinglish: 'HCF, LCM & Divisibility Tests'},
      {en: 'Fraction & Decimal Operations', hi: 'भिन्न और दशमलव के सभी संक्रियाएँ', hinglish: 'Fraction & Decimal Operations'},
      {en: 'Angles, Shapes, Area & Volume', hi: 'कोण, क्षेत्रफल और आयतन', hinglish: 'Angles, Area & Volume'},
    ],
  },
  {
    id: 'class-6',
    shortLabel: {en: 'Class 6', hi: 'कक्षा 6', hinglish: 'Class 6'},
    title: {en: 'Class 6 NCERT Textbook', hi: 'कक्षा 6 NCERT पाठ्यपुस्तक', hinglish: 'Class 6 NCERT Textbook'},
    subtitle: {
      en: 'Whole Numbers, Integers, Ratio & Proportion, Basic Algebra & Mensuration.',
      hi: 'पूर्ण संख्याएँ, पूर्णांक, अनुपात-समानुपात, प्रारंभिक बीजगणित और क्षेत्रमिति।',
      hinglish: 'Whole numbers, integers, ratio & proportion, basic algebra & mensuration.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Knowing Our Numbers, Whole Numbers & Integers', hi: 'प्राकृत, पूर्ण संख्याएँ और पूर्णांक', hinglish: 'Whole Numbers & Integers'},
      {en: 'Ratio, Proportion & Unitary Method', hi: 'अनुपात, समानुपात और ऐकिक नियम', hinglish: 'Ratio, Proportion & Unitary Method'},
      {en: 'Introduction to Algebra (Variables & Expressions)', hi: 'बीजगणित की शुरुआत (चर और व्यंजक)', hinglish: 'Algebra Basics (Variables)'},
      {en: 'Basic Geometrical Ideas & Mensuration', hi: 'प्रारंभिक ज्यामिति और क्षेत्रमिति', hinglish: 'Basic Geometry & Mensuration'},
    ],
  },
  {
    id: 'class-7',
    shortLabel: {en: 'Class 7', hi: 'कक्षा 7', hinglish: 'Class 7'},
    title: {en: 'Class 7 NCERT Textbook', hi: 'कक्षा 7 NCERT पाठ्यपुस्तक', hinglish: 'Class 7 NCERT Textbook'},
    subtitle: {
      en: 'Rational Numbers, Percentages, Simple Equations, Lines, Angles & Triangles.',
      hi: 'परिमेय संख्याएँ, प्रतिशत, सरल समीकरण, रेखाएँ, कोण और त्रिभुज।',
      hinglish: 'Rational numbers, percentages, simple equations, lines & triangles.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Integers & Rational Numbers', hi: 'पूर्णांक और परिमेय संख्याएँ', hinglish: 'Integers & Rational Numbers'},
      {en: 'Percentages, Profit–Loss & Simple Interest', hi: 'प्रतिशत, लाभ-हानि और साधारण ब्याज', hinglish: 'Percentages, Profit-Loss & SI'},
      {en: 'Simple Equations & Exponents', hi: 'सरल समीकरण और घातांक', hinglish: 'Simple Equations & Exponents'},
      {en: 'Lines, Angles, Triangles & Congruence', hi: 'रेखाएँ, कोण और त्रिभुज', hinglish: 'Lines, Angles & Triangles'},
    ],
  },
  {
    id: 'class-8',
    shortLabel: {en: 'Class 8', hi: 'कक्षा 8', hinglish: 'Class 8'},
    title: {en: 'Class 8 NCERT Textbook', hi: 'कक्षा 8 NCERT पाठ्यपुस्तक', hinglish: 'Class 8 NCERT Textbook'},
    subtitle: {
      en: 'Linear Equations, Algebraic Identities, Exponents, Mensuration, Statistics & Probability.',
      hi: 'रैखिक समीकरण, बीजीय सर्वसमिकाएँ, घातांक, क्षेत्रमिति, सांख्यिकी और प्रायिकता।',
      hinglish: 'Linear equations, identities, exponents, mensuration & probability.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Rational Numbers, Squares & Cube Roots', hi: 'परिमेय संख्याएँ, वर्ग और घनमूल', hinglish: 'Squares, Cubes & Rational Numbers'},
      {en: 'Linear Equations in One Variable', hi: 'एक चर वाले रैखिक समीकरण', hinglish: 'Linear Equations in One Variable'},
      {en: 'Algebraic Identities, Factorisation & Exponents', hi: 'बीजीय सर्वसमिकाएँ, गुणनखंड और घातांक', hinglish: 'Identities, Factorisation & Exponents'},
      {en: 'Quadrilaterals, Mensuration, Data & Probability', hi: 'चतुर्भुज, क्षेत्रमिति और प्रायिकता', hinglish: 'Mensuration, Graphs & Probability'},
    ],
  },
  {
    id: 'class-9',
    shortLabel: {en: 'Class 9', hi: 'कक्षा 9', hinglish: 'Class 9'},
    title: {en: 'Class 9 NCERT Textbook', hi: 'कक्षा 9 NCERT पाठ्यपुस्तक', hinglish: 'Class 9 NCERT Textbook'},
    subtitle: {
      en: 'Real & Irrational Numbers, Polynomials, Coordinate Geometry, Circles & Heron’s Formula.',
      hi: 'वास्तविक व अपरिमेय संख्याएँ, बहुपद, निर्देशांक ज्यामिति, वृत्त और हीरोन सूत्र।',
      hinglish: 'Real/irrational numbers, polynomials, coordinate geometry & circles.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Number Systems: Real & Irrational Numbers', hi: 'संख्या पद्धति: वास्तविक व अपरिमेय संख्याएँ', hinglish: 'Real & Irrational Numbers'},
      {en: 'Polynomials & Linear Equations in Two Variables', hi: 'बहुपद और दो चरों के रैखिक समीकरण', hinglish: 'Polynomials & 2-Variable Lines'},
      {en: 'Coordinate Geometry, Triangles & Circles', hi: 'निर्देशांक ज्यामिति, त्रिभुज और वृत्त', hinglish: 'Coordinate Geometry, Triangles & Circles'},
      {en: 'Surface Area, Volume & Statistics', hi: 'पृष्ठीय क्षेत्रफल, आयतन और सांख्यिकी', hinglish: 'Surface Area, Volume & Statistics'},
    ],
  },
  {
    id: 'class-10',
    shortLabel: {en: 'Class 10', hi: 'कक्षा 10', hinglish: 'Class 10'},
    title: {en: 'Class 10 NCERT Boards Textbook', hi: 'कक्षा 10 NCERT बोर्ड पाठ्यपुस्तक', hinglish: 'Class 10 NCERT Boards Textbook'},
    subtitle: {
      en: 'Quadratics, Arithmetic Progressions, Trigonometry, Circles, Surface Areas & Probability.',
      hi: 'द्विघात समीकरण, समांतर श्रेणी, त्रिकोणमिति, वृत्त, क्षेत्रफल-आयतन और प्रायिकता।',
      hinglish: 'Quadratics, AP, Trigonometry, Circles, Surface Area & Probability.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Real Numbers, Polynomials & Pair of Linear Equations', hi: 'वास्तविक संख्याएँ, बहुपद व रैखिक समीकरण युग्म', hinglish: 'Real Numbers & Linear Pairs'},
      {en: 'Quadratic Equations & Arithmetic Progressions (AP)', hi: 'द्विघात समीकरण और समांतर श्रेणी', hinglish: 'Quadratic Equations & AP'},
      {en: 'Trigonometry & Heights–Distances', hi: 'त्रिकोणमिति और ऊँचाई-दूरी', hinglish: 'Trigonometry & Applications'},
      {en: 'Triangles, Circles, Mensuration, Statistics & Probability', hi: 'त्रिभुज, वृत्त, क्षेत्रमिति, सांख्यिकी व प्रायिकता', hinglish: 'Geometry, Stats & Probability'},
    ],
  },
  {
    id: 'class-11',
    shortLabel: {en: 'Class 11', hi: 'कक्षा 11', hinglish: 'Class 11'},
    title: {en: 'Class 11 NCERT Textbook', hi: 'कक्षा 11 NCERT पाठ्यपुस्तक', hinglish: 'Class 11 NCERT Textbook'},
    subtitle: {
      en: 'Sets, Functions, Trigonometry, Complex Numbers, P&C, Binomial, Conics & Limits.',
      hi: 'समुच्चय, फलन, त्रिकोणमिति, सम्मिश्र संख्याएँ, क्रमचय-संचय, शांकव और सीमाएँ।',
      hinglish: 'Sets, Functions, Trig, Complex Numbers, P&C, Conic Sections & Limits.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Sets, Relations, Functions & Trigonometric Functions', hi: 'समुच्चय, संबंध-फलन व त्रिकोणमितीय फलन', hinglish: 'Sets, Relations, Functions & Trig'},
      {en: 'Complex Numbers, Permutations–Combinations & Binomial Theorem', hi: 'सम्मिश्र संख्याएँ, क्रमचय-संचय व द्विपद प्रमेय', hinglish: 'Complex Numbers, P&C & Binomial'},
      {en: 'Sequences–Series, Straight Lines & Conic Sections', hi: 'अनुक्रम-श्रेणी, सरल रेखाएँ व शांकव परिच्छेद', hinglish: 'Series, Straight Lines & Conics'},
      {en: '3D Geometry, Limits, Derivatives & Probability', hi: 'त्रिविमीय ज्यामिति, सीमा, अवकलज और प्रायिकता', hinglish: '3D Geometry, Limits & Derivatives'},
    ],
  },
  {
    id: 'class-12',
    shortLabel: {en: 'Class 12', hi: 'कक्षा 12', hinglish: 'Class 12'},
    title: {en: 'Class 12 NCERT Boards Textbook', hi: 'कक्षा 12 NCERT बोर्ड पाठ्यपुस्तक', hinglish: 'Class 12 NCERT Boards Textbook'},
    subtitle: {
      en: 'Matrices, Determinants, Continuity, Derivatives, Integrals, Differential Equations, Vectors & LPP.',
      hi: 'आव्यूह, सारणिक, सांतत्य, अवकलन, समाकलन, अवकल समीकरण, सदिश और रैखिक प्रोग्रामन।',
      hinglish: 'Matrices, Determinants, Calculus, Integrals, Vectors, 3D & LPP.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Relations, Inverse Trig, Matrices & Determinants', hi: 'संबंध-फलन, प्रतिलोम त्रिकोणमिति, आव्यूह व सारणिक', hinglish: 'Inverse Trig, Matrices & Determinants'},
      {en: 'Continuity, Differentiability & Applications of Derivatives', hi: 'सांतत्य, अवकलनीयता व अवकलज के अनुप्रयोग', hinglish: 'Continuity & Applications of Derivatives'},
      {en: 'Integrals, Area Under Curves & Differential Equations', hi: 'समाकलन, वक्रों का क्षेत्रफल व अवकल समीकरण', hinglish: 'Integrals & Differential Equations'},
      {en: 'Vectors, 3D Geometry, Probability & Linear Programming', hi: 'सदिश, 3D ज्यामिति, प्रायिकता और रैखिक प्रोग्रामन', hinglish: 'Vectors, 3D, Probability & LPP'},
    ],
  },
  {
    id: 'jee-advanced',
    shortLabel: {en: 'JEE / Advanced', hi: 'JEE / ओलंपियाड', hinglish: 'JEE / Advanced'},
    title: {
      en: 'JEE / Olympiad Advanced Maths',
      hi: 'JEE Main, Advanced और ओलंपियाड उच्च गणित',
      hinglish: 'JEE / Olympiad Advanced Problem Solving',
    },
    subtitle: {
      en: 'Inequalities, Functional Equations, Definite Integral Properties, Number Theory & PYQ Tricks.',
      hi: 'असमानताएँ, किंग्स प्रॉपर्टी, संख्या सिद्धांत, कॉम्बिनेटरिक्स और पिछले वर्षों की रणनीतियाँ।',
      hinglish: 'AM-GM, King’s Property, Number Theory, Combinatorics & PYQ techniques.',
    },
    hasFullContent: false,
    plannedChapters: [
      {en: 'Advanced Calculus, King’s Property & Functional Equations', hi: 'उच्च कलन, किंग्स गुणधर्म व फलन समीकरण', hinglish: 'Advanced Calculus & Functional Equations'},
      {en: 'Conic Sections, Complex Rotation & Vector 3D Geometry', hi: 'शांकव, सम्मिश्र घूर्णन व सदिश 3D', hinglish: 'Conics, Complex Rotation & 3D Vectors'},
      {en: 'Inequalities (AM–GM, Cauchy–Schwarz) & Olympiad Number Theory', hi: 'असमानताएँ (AM–GM, कॉशी-श्वार्ज़) व संख्या सिद्धांत', hinglish: 'Inequalities & Olympiad Number Theory'},
    ],
  },
];

export const LIBRARY_CHAPTERS_BY_CLASS: Partial<Record<LibraryClassId, LibraryChapter[]>> = {
  foundation: FOUNDATION_CHAPTERS,
  'class-1': CLASS1_CHAPTERS,
  'class-2': CLASS2_CHAPTERS,
  'class-3': CLASS3_CHAPTERS,
};

export const ALL_LIBRARY_CHAPTERS: LibraryChapter[] = [
  ...FOUNDATION_CHAPTERS,
  ...CLASS1_CHAPTERS,
  ...CLASS2_CHAPTERS,
  ...CLASS3_CHAPTERS,
];

export const ALL_LIBRARY_TOPICS: LibraryTopic[] = ALL_LIBRARY_CHAPTERS.flatMap((ch) => ch.topics);

export interface IndexedFormula extends LibraryFormula {
  classId: LibraryClassId;
  chapterId: string;
  chapterTitle: LibraryChapter['title'];
  topicId: string;
  topicTitle: LibraryTopic['title'];
}

export interface IndexedGlossaryTerm extends LibraryTerm {
  classId: LibraryClassId;
  topicId: string;
  topicTitle: LibraryTopic['title'];
}

export const ALL_LIBRARY_FORMULAS: IndexedFormula[] = ALL_LIBRARY_CHAPTERS.flatMap((ch) =>
  ch.topics.flatMap((topic) =>
    topic.formulas.map((f) => ({
      ...f,
      classId: ch.classId,
      chapterId: ch.id,
      chapterTitle: ch.title,
      topicId: topic.id,
      topicTitle: topic.title,
    }))
  )
);

export const ALL_LIBRARY_GLOSSARY: IndexedGlossaryTerm[] = ALL_LIBRARY_TOPICS.flatMap((topic) =>
  topic.keyTerms.map((term) => ({
    ...term,
    classId: topic.classId,
    topicId: topic.id,
    topicTitle: topic.title,
  }))
);

export function getLibraryClassMeta(classId: LibraryClassId): LibraryClassMeta {
  return LIBRARY_CLASSES.find((c) => c.id === classId) || LIBRARY_CLASSES[0];
}

export function getLibraryChapters(classId: LibraryClassId): LibraryChapter[] {
  return LIBRARY_CHAPTERS_BY_CLASS[classId] || [];
}

export function getLibraryTopicById(topicId: string): LibraryTopic | undefined {
  return ALL_LIBRARY_TOPICS.find((t) => t.id === topicId);
}

export interface LibrarySearchResult {
  type: 'topic' | 'formula' | 'term';
  id: string;
  classId: LibraryClassId;
  topicId: string;
  title: string;
  subtitle: string;
  latex?: string;
}

export function searchLibrary(query: string, lang: Language): LibrarySearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: LibrarySearchResult[] = [];

  for (const topic of ALL_LIBRARY_TOPICS) {
    const haystack = [
      topic.title.en,
      topic.title.hi,
      topic.title.hinglish,
      topic.definition.en,
      topic.definition.hi,
      topic.whyWeLearn.en,
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(q)) {
      results.push({
        type: 'topic',
        id: `t-${topic.id}`,
        classId: topic.classId,
        topicId: topic.id,
        title: tLoc(topic.title, lang),
        subtitle: tLoc(topic.definition, lang),
      });
    }
  }

  for (const f of ALL_LIBRARY_FORMULAS) {
    const haystack = [f.title.en, f.title.hi, f.title.hinglish, f.meaning.en, f.meaning.hi, f.latex]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: 'formula',
        id: `f-${f.id}`,
        classId: f.classId,
        topicId: f.topicId,
        title: tLoc(f.title, lang),
        subtitle: tLoc(f.meaning, lang),
        latex: f.latex,
      });
    }
  }

  for (const g of ALL_LIBRARY_GLOSSARY) {
    const haystack = [g.term.en, g.term.hi, g.term.hinglish, g.definition.en, g.definition.hi]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        type: 'term',
        id: `g-${g.id}`,
        classId: g.classId,
        topicId: g.topicId,
        title: tLoc(g.term, lang),
        subtitle: tLoc(g.definition, lang),
      });
    }
  }

  return results.slice(0, 18);
}
