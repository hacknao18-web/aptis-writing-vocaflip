export interface VocabCard {
  id: string;
  deckId: string;
  order: number;
  word: string;
  ipa: string;
  readTip: string;     // Mẹo đọc tiếng Việt cá nhân hóa
  pos: string;         // e.g. 'conj. • B1' or 'phrase • B2'
  category: string;    // Grammatical group for High-Distractor matching
  meaning: string;     // Vietnamese meaning
  example: string;     // Real Aptis Writing sentence
  collocations?: string[];
  spellingTrap?: string; // Nhắc bẫy chính tả hay gặp
}

export interface DeckInfo {
  id: string;
  group: 'function' | 'club';
  title: string;
  subtitle: string;
  icon: string;
}

export type StudyMode = 'flashcards' | 'quiz' | 'match' | 'write' | 'test' | 'srs';
