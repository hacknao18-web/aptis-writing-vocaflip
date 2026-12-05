export type EnglishAccent = 'en-US' | 'en-GB';
export type SpeechLang = 'en-US' | 'en-GB' | 'vi-VN';
export type FlipAudioMode = 'both-en-vi' | 'both-en-repeat' | 'front-only' | 'off';

type SpeechListener = (speaking: boolean, activeTag?: string) => void;

let currentAudio: HTMLAudioElement | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
const listeners = new Set<SpeechListener>();

export function subscribeSpeechState(listener: SpeechListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify(speaking: boolean, tag?: string) {
  listeners.forEach((fn) => fn(speaking, tag));
}

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) cachedVoices = list;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => loadVoices();
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.src = '';
    currentAudio = null;
  }
  notify(false);
}

function pickBestVoice(lang: SpeechLang): SpeechSynthesisVoice | undefined {
  const voices = loadVoices();
  if (!voices.length) return undefined;
  const lower = lang.toLowerCase();
  const prefix = lower.split('-')[0];

  return (
    voices.find(
      (v) =>
        v.lang.toLowerCase() === lower &&
        (v.name.includes('Natural') ||
          v.name.includes('Aria') ||
          v.name.includes('Jenny') ||
          v.name.includes('Ryan') ||
          v.name.includes('Sonia') ||
          v.name.includes('Google') ||
          v.name.includes('Samantha') ||
          v.name.includes('Daniel') ||
          v.name.includes('HoaiMy'))
    ) ||
    voices.find((v) => v.lang.toLowerCase() === lower) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix))
  );
}

function playEnglishDictFallback(
  text: string,
  accent: EnglishAccent,
  rate: number,
  tag?: string
) {
  try {
    const typeCode = accent === 'en-GB' ? 1 : 2;
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=${typeCode}`;
    const audio = new Audio(url);
    audio.playbackRate = Math.max(0.55, Math.min(1.25, rate));
    currentAudio = audio;
    notify(true, tag);
    audio.onended = () => notify(false);
    audio.onerror = () => notify(false);
    audio.play().catch(() => notify(false));
  } catch {
    notify(false);
  }
}

export function speakText(
  text: string,
  lang: SpeechLang = 'en-GB',
  options?: { rate?: number; tag?: string }
) {
  if (typeof window === 'undefined' || !text.trim()) return;
  stopSpeaking();

  const rate = options?.rate ?? (lang === 'vi-VN' ? 1.04 : 0.94);
  const tag = options?.tag ?? 'normal';

  if ('speechSynthesis' in window) {
    const voice = pickBestVoice(lang);
    if (voice || cachedVoices.length === 0 || lang === 'vi-VN') {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      if (voice) u.voice = voice;
      u.onstart = () => notify(true, tag);
      u.onend = () => notify(false);
      u.onerror = () => {
        if (lang !== 'vi-VN') playEnglishDictFallback(text, lang, rate, tag);
        else notify(false);
      };
      window.speechSynthesis.speak(u);
      return;
    }
  }

  if (lang !== 'vi-VN') {
    playEnglishDictFallback(text, lang, rate, tag);
  }
}
