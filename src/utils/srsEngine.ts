export interface SrsRecord {
  cardId: string;
  box: number; // 0..5
  dueAt: number;
  correctCount: number;
  wrongCount: number;
  lastReviewedAt: number;
  confusedWith: Record<string, number>;
}

export type SrsStoreMap = Record<string, SrsRecord>;

const SRS_STORAGE_KEY = 'vocaflip_en_srs_v1';

const BOX_INTERVALS_MS = [
  10 * 60 * 1000,            // Box 0: 10 minutes
  24 * 60 * 60 * 1000,       // Box 1: 1 day
  3 * 24 * 60 * 60 * 1000,   // Box 2: 3 days
  7 * 24 * 60 * 60 * 1000,   // Box 3: 7 days
  14 * 24 * 60 * 60 * 1000,  // Box 4: 14 days
  30 * 24 * 60 * 60 * 1000,  // Box 5: 30 days
];

export function loadSrsStore(): SrsStoreMap {
  try {
    const raw = localStorage.getItem(SRS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveSrsStore(store: SrsStoreMap) {
  try {
    localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota error
  }
}

export type SrsGrade = 'again' | 'hard' | 'good' | 'easy';

export function gradeCardSrs(
  store: SrsStoreMap,
  cardId: string,
  grade: SrsGrade,
  confusedWithCardId?: string
): SrsStoreMap {
  const now = Date.now();
  const prev: SrsRecord = store[cardId] ?? {
    cardId,
    box: 0,
    dueAt: now,
    correctCount: 0,
    wrongCount: 0,
    lastReviewedAt: now,
    confusedWith: {},
  };

  let nextBox = prev.box;
  let dueOffset = BOX_INTERVALS_MS[0];
  let correctCount = prev.correctCount;
  let wrongCount = prev.wrongCount;
  const confusedWith = { ...prev.confusedWith };

  if (grade === 'again') {
    nextBox = 0;
    dueOffset = 10 * 60 * 1000;
    wrongCount += 1;
    if (confusedWithCardId && confusedWithCardId !== cardId) {
      confusedWith[confusedWithCardId] = (confusedWith[confusedWithCardId] ?? 0) + 1;
    }
  } else if (grade === 'hard') {
    nextBox = Math.max(0, prev.box);
    dueOffset = 12 * 60 * 60 * 1000;
    correctCount += 1;
  } else if (grade === 'good') {
    nextBox = Math.min(5, prev.box + 1);
    dueOffset = BOX_INTERVALS_MS[nextBox];
    correctCount += 1;
  } else {
    nextBox = Math.min(5, prev.box + 2);
    dueOffset = BOX_INTERVALS_MS[nextBox];
    correctCount += 1;
  }

  const nextStore: SrsStoreMap = {
    ...store,
    [cardId]: {
      cardId,
      box: nextBox,
      dueAt: now + dueOffset,
      correctCount,
      wrongCount,
      lastReviewedAt: now,
      confusedWith,
    },
  };

  saveSrsStore(nextStore);
  return nextStore;
}
