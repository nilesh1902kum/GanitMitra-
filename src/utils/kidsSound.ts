/**
 * Gentle, kid-friendly synthesized sound effects using Web Audio API
 * (no external audio files, never harsh buzzers) + spoken number parser.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playKidsSound(
  kind: 'tap' | 'pop' | 'correct' | 'gentle_try' | 'celebrate' | 'jump',
  enabled: boolean
): void {
  if (!enabled) return;
  try {
    if (kind === 'tap') {
      playTone(520, 0.08, 'sine', 0, 0.1);
    } else if (kind === 'pop') {
      playTone(640, 0.07, 'triangle', 0, 0.14);
      playTone(880, 0.09, 'sine', 0.05, 0.12);
    } else if (kind === 'jump') {
      playTone(420, 0.08, 'sine', 0, 0.12);
      playTone(620, 0.11, 'sine', 0.06, 0.12);
    } else if (kind === 'correct') {
      playTone(523.25, 0.12, 'triangle', 0, 0.15); // C5
      playTone(659.25, 0.12, 'triangle', 0.09, 0.15); // E5
      playTone(783.99, 0.22, 'sine', 0.18, 0.16); // G5
    } else if (kind === 'gentle_try') {
      // Soft wooden marimba boop — warm & encouraging, never a red buzzer
      playTone(349.23, 0.13, 'sine', 0, 0.11); // F4
      playTone(392.0, 0.16, 'sine', 0.1, 0.1); // G4 (rising gently!)
    } else if (kind === 'celebrate') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => playTone(n, 0.24, 'triangle', idx * 0.1, 0.15));
    }
  } catch {
    // Gracefully ignore audio errors on locked browsers
  }
}

const NUMBER_WORDS: Record<string, number> = {
  zero: 0,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  // Hindi & Hinglish words
  शून्य: 0,
  एक: 1,
  ek: 1,
  दो: 2,
  do: 2,
  तीन: 3,
  teen: 3,
  चार: 4,
  char: 4,
  पाँच: 5,
  पांच: 5,
  paanch: 5,
  panch: 5,
  छह: 6,
  छः: 6,
  chhah: 6,
  che: 6,
  सात: 7,
  saat: 7,
  आठ: 8,
  aath: 8,
  नौ: 9,
  nau: 9,
  दस: 10,
  das: 10,
  ग्यारह: 11,
  gyarah: 11,
  बारह: 12,
  barah: 12,
  तेरह: 13,
  terah: 13,
  चौदह: 14,
  chaudah: 14,
  पंद्रह: 15,
  pandrah: 15,
  सोलह: 16,
  solah: 16,
  सत्रह: 17,
  satrah: 17,
  अठारह: 18,
  atharah: 18,
  उन्नीस: 19,
  unnees: 19,
  बीस: 20,
  bees: 20,
};

export function parseSpokenNumber(transcript: string): number | null {
  const cleaned = transcript.trim().toLowerCase();
  const digits = cleaned.match(/\d+/);
  if (digits) {
    const parsed = parseInt(digits[0], 10);
    if (!Number.isNaN(parsed)) return parsed;
  }
  const tokens = cleaned.split(/[\s,।.!?]+/);
  for (const tok of tokens) {
    if (tok in NUMBER_WORDS) {
      return NUMBER_WORDS[tok];
    }
  }
  return null;
}
