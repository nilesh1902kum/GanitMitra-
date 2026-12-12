import {Language} from '../types';

function cleanMathForSpeech(raw: string, lang: Language): string {
  return raw
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, lang === 'hi' ? '$1 बटा $2' : '$1 over $2')
    .replace(/\\sqrt\{([^}]+)\}/g, lang === 'hi' ? 'वर्गमूल $1' : 'square root of $1')
    .replace(/\\times/g, lang === 'hi' ? ' गुणा ' : ' times ')
    .replace(/\\div/g, lang === 'hi' ? ' भाग ' : ' divided by ')
    .replace(/\\pi/g, 'pi')
    .replace(/\\theta/g, 'theta')
    .replace(/\\cdot/g, ' times ')
    .replace(/\^2/g, lang === 'hi' ? ' का वर्ग ' : ' squared ')
    .replace(/\^3/g, lang === 'hi' ? ' का घन ' : ' cubed ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakText(text: string, lang: Language, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanMathForSpeech(text, lang));
  utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.rate = 0.94; // Calm, unhurried pace
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const preferredVoice = voices.find((v) =>
    lang === 'hi'
      ? v.lang.toLowerCase().startsWith('hi')
      : v.lang.toLowerCase().includes('en-in') || v.lang.toLowerCase().startsWith('en')
  );
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: {results: ArrayLike<ArrayLike<{transcript: string}>>}) => void) | null;
  onerror: ((event: {error: string}) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function startVoiceRecognition(
  lang: Language,
  onTranscript: (text: string) => void,
  onEnd: () => void,
  onError: (msg: string) => void
): (() => void) | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  const RecCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!RecCtor) {
    onError(
      lang === 'hi'
        ? 'आपके ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया प्रश्न टाइप करें।'
        : 'Voice input is not supported in this browser. Please type your question instead.'
    );
    return null;
  }

  const recognition = new RecCtor();
  recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript;
    if (transcript) {
      onTranscript(transcript);
    }
  };
  recognition.onerror = (event) => {
    onError(
      event.error === 'not-allowed'
        ? lang === 'hi'
          ? 'माइक्रोफ़ोन की अनुमति नहीं मिली।'
          : 'Microphone permission was blocked.'
        : lang === 'hi'
          ? 'आवाज़ स्पष्ट सुनाई नहीं दी, कृपया फिर बोलें।'
          : 'Could not hear clearly. Please try speaking again.'
    );
  };
  recognition.onend = () => onEnd();

  try {
    recognition.start();
  } catch {
    onEnd();
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}
