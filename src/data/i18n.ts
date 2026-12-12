import {Language, LocalizedText} from '../types';

export function tLoc(text: LocalizedText | string | undefined, lang: Language): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text[lang] || text.en;
}

export const UI_COPY = {
  brand: {
    en: 'GanitMitra',
    hi: 'गणितमित्र',
    hinglish: 'GanitMitra',
  },
  tagline: {
    en: 'End the Fear of Maths',
    hi: 'गणित का डर खत्म करें',
    hinglish: 'Maths ka Dar Khatam Karein',
  },
  nav: {
    home: {en: 'Home', hi: 'होम', hinglish: 'Home'},
    library: {en: 'Library', hi: 'पुस्तकालय', hinglish: 'Maths Library'},
    tutor: {en: 'AI Tutor', hi: 'AI गुरु', hinglish: 'AI Tutor'},
    learn: {en: 'Chapters', hi: 'अध्याय', hinglish: 'Chapters'},
    visuals: {en: 'Visual Lab', hi: 'दृश्य लैब', hinglish: 'Visual Lab'},
    practice: {en: 'Practice', hi: 'अभ्यास', hinglish: 'Practice'},
    progress: {en: 'Progress', hi: 'प्रगति', hinglish: 'Progress'},
  },
  hero: {
    title: {
      en: 'Learn maths calmly, one clear step at a time.',
      hi: 'गणित को शांत मन से सीखें — हर कदम के “क्यों” के साथ।',
      hinglish: 'Maths seekho bina dar ke — har step ke “kyun” ke saath.',
    },
    subtitle: {
      en: 'Class 1 to 12 NCERT, JEE, NEET, Olympiads, and Adult Beginners. Ask by text, photo, or voice in Hindi, English, or Hinglish.',
      hi: 'कक्षा 1 से 12 (NCERT), JEE, NEET, ओलंपियाड और शुरुआती बड़ों के लिए। लिखकर, फोटो खींचकर या बोलकर पूछें।',
      hinglish: 'Class 1 se 12 NCERT, JEE, NEET, Olympiad aur Adult Beginners ke liye. Type karo, photo lo ya bolkar poocho.',
    },
    ctaTutor: {
      en: 'Ask AI Tutor',
      hi: 'AI गुरु से पूछें',
      hinglish: 'AI Tutor se Poocho',
    },
    ctaPlacement: {
      en: 'Take 2-Min Level Check',
      hi: '2 मिनट स्तर जाँचें',
      hinglish: '2-Min Level Test Lo',
    },
    ctaLearn: {
      en: 'Explore Chapters',
      hi: 'अध्याय देखें',
      hinglish: 'Chapters Dekho',
    },
  },
  fearMeter: {
    title: {
      en: 'How are you feeling about maths today?',
      hi: 'आज गणित को लेकर आप कैसा महसूस कर रहे हैं?',
      hinglish: 'Aaj maths ko lekar kaisa feel ho raha hai?',
    },
    subtitle: {
      en: 'GanitMitra automatically softens its pace, tone, and step size to match your comfort.',
      hi: 'गणितमित्र आपकी सहजता के अनुसार अपनी गति, भाषा और चरणों को सरल बना लेता है।',
      hinglish: 'GanitMitra aapke comfort ke hisaab se pace aur tone adjust kar leta hai.',
    },
    levels: [
      {
        value: 1,
        label: {en: 'Confident', hi: 'आत्मविश्वास', hinglish: 'Confident'},
        note: {
          en: 'Crisp step-by-step reasoning with challenge extensions.',
          hi: 'स्पष्ट चरणों के साथ गहराई और चुनौतीपूर्ण प्रश्न।',
          hinglish: 'Clear steps ke saath thode challenging sawal bhi.',
        },
      },
      {
        value: 2,
        label: {en: 'Curious', hi: 'जिज्ञासु', hinglish: 'Curious'},
        note: {
          en: 'Steady pace with clear “why” explanations.',
          hi: 'संतुलित गति और हर चरण के कारण के साथ।',
          hinglish: 'Smooth pace aur har step ke peeche ka logic.',
        },
      },
      {
        value: 3,
        label: {en: 'A Bit Unsure', hi: 'थोड़ा संकोच', hinglish: 'Thoda Unsure'},
        note: {
          en: 'Patient explanations, everyday examples, and gentle hints.',
          hi: 'धैर्यपूर्वक समझाना, रोज़मर्रा के उदाहरण और सरल संकेत।',
          hinglish: 'Aaram se samjhayenge, daily life examples ke saath.',
        },
      },
      {
        value: 4,
        label: {en: 'Nervous', hi: 'घबराहट', hinglish: 'Nervous'},
        note: {
          en: 'Slow micro-steps, zero jargon, and extra reassurance.',
          hi: 'धीमे छोटे चरण, सरल शब्द और भरपूर प्रोत्साहन।',
          hinglish: 'Slow chhote steps, bina heavy words ke, poora support.',
        },
      },
      {
        value: 5,
        label: {en: 'Really Scared', hi: 'बहुत डर लग रहा है', hinglish: 'Bahut Dar Lag Raha Hai'},
        note: {
          en: 'Ultra-gentle mode: starts from friendly basics, celebrates every small win.',
          hi: 'अति-सरल मोड: बिल्कुल बुनियाद से शुरुआत, हर छोटे प्रयास की सराहना।',
          hinglish: 'Ultra-gentle mode: bilkul basic se shuru, har chhoti jeet ka celebration.',
        },
      },
    ],
  },
  encouragements: {
    wrongAttempt: [
      {
        en: 'No worries, try again! Every mistake shows us exactly what to clarify next.',
        hi: 'कोई बात नहीं, फिर कोशिश करें! हर गलती हमें सीखने का सही रास्ता दिखाती है।',
        hinglish: 'Koi baat nahi, fir se try karo! Galti hona seekhne ka sabse normal hissa hai.',
      },
      {
        en: 'You are closer than you think — take a quick look at the hint and give it another shot.',
        hi: 'आप सही उत्तर के बहुत करीब हैं — संकेत देखकर एक बार फिर कोशिश करें।',
        hinglish: 'Aap bilkul kareeb ho — hint dekho aur ek baar aur try karo!',
      },
      {
        en: 'Great courage for trying! Even top mathematicians rework steps all the time.',
        hi: 'कोशिश करने का साहस शानदार है! बड़े गणितज्ञ भी बार-बार अभ्यास करते हैं।',
        hinglish: 'Try karne ke liye shabaash! Bade mathematicians bhi dubara solve karte hain.',
      },
    ],
    rightAttempt: [
      {
        en: 'Wonderful work! You understood the logic clearly.',
        hi: 'बहुत बढ़िया! आपने तर्क को बिल्कुल सही समझा।',
        hinglish: 'Shabaash! Aapne bilkul sahi logic pakda.',
      },
      {
        en: 'Spot on! Your confidence is growing with every step.',
        hi: 'बिल्कुल सटीक! हर सवाल के साथ आपका आत्मविश्वास बढ़ रहा है।',
        hinglish: 'Bilkul sahi! Har question ke saath aapka confidence badh raha hai.',
      },
    ],
  },
  tutor: {
    placeholder: {
      en: 'Type any maths question (e.g. Solve 2x + 5 = 15, or explain 3/4 + 1/2)...',
      hi: 'कोई भी गणित का सवाल लिखें (जैसे: 2x + 5 = 15 हल करें, या 3/4 + 1/2 समझाएं)...',
      hinglish: 'Koi bhi maths sawal likho (jaise: 2x + 5 = 15 solve karo, ya 3/4 + 1/2 samjhao)...',
    },
    uploadPhoto: {en: 'Photo OCR', hi: 'फोटो अपलोड', hinglish: 'Photo OCR'},
    voiceInput: {en: 'Speak', hi: 'बोलकर पूछें', hinglish: 'Bolkar Poocho'},
    listening: {en: 'Listening...', hi: 'सुन रहे हैं...', hinglish: 'Sun rahe hain...'},
    send: {en: 'Ask Gently', hi: 'पूछें', hinglish: 'Poocho'},
    hintFirstNote: {
      en: 'Hints appear first so you can think calmly — reveal steps or the final answer whenever you are ready.',
      hi: 'पहले हल्का संकेत दिखेगा ताकि आप शांत मन से सोच सकें — जब चाहें पूरे चरण और उत्तर देखें।',
      hinglish: 'Pehle hint milega taaki aap khud soch sako — jab ready ho tab steps aur answer dekho.',
    },
    eli7: {en: "Explain Like I'm 7", hi: '7 साल के बच्चे की तरह समझाएं', hinglish: '7 Saal ke Bacche Jaise Samjhao'},
    simpler: {en: 'Make It Simpler', hi: 'और सरल बनाएं', hinglish: 'Aur Simple Karo'},
    moreDetail: {en: 'Explain in More Detail', hi: 'विस्तार से समझाएं', hinglish: 'Detail mein Samjhao'},
    showSteps: {en: 'Show Step-by-Step', hi: 'चरण-दर-चरण देखें', hinglish: 'Step-by-Step Dekho'},
    showAnswer: {en: 'Reveal Final Answer', hi: 'अंतिम उत्तर देखें', hinglish: 'Final Answer Dekho'},
    tryYourself: {en: 'Try your answer first', hi: 'पहले अपना उत्तर जांचें', hinglish: 'Pehle apna answer try karo'},
    checkAnswer: {en: 'Check Gently', hi: 'जाँचें', hinglish: 'Check Karo'},
    listenAloud: {en: 'Read Aloud', hi: 'सुनें', hinglish: 'Suno'},
    stopAudio: {en: 'Stop', hi: 'रोकें', hinglish: 'Roko'},
  },
  accessibility: {
    darkMode: {en: 'Dark Mode', hi: 'डार्क मोड', hinglish: 'Dark Mode'},
    lightMode: {en: 'Light Mode', hi: 'लाइट मोड', hinglish: 'Light Mode'},
    largeText: {en: 'Large Text', hi: 'बड़ा फ़ॉन्ट', hinglish: 'Large Text'},
    offlineReady: {en: 'Saved for Offline', hi: 'ऑफ़लाइन सहेजा गया', hinglish: 'Offline Saved'},
    saveOffline: {en: 'Save Offline Note', hi: 'ऑफ़लाइन सहेजें', hinglish: 'Offline Save Karo'},
  },
} as const;
