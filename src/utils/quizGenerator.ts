import { VocabCard } from '../types/vocab';

function levenshteinSimilarity(a: string, b: string): number {
  const s1 = a.toLowerCase().trim();
  const s2 = b.toLowerCase().trim();
  const maxLen = Math.max(s1.length, s2.length);
  if (maxLen === 0) return 1;
  const dp = Array.from({ length: s1.length + 1 }, (_, i) => i);
  for (let j = 1; j <= s2.length; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= s1.length; i++) {
      const temp = dp[i];
      dp[i] =
        s1[i - 1] === s2[j - 1]
          ? prev
          : 1 + Math.min(prev, dp[i], dp[i - 1]);
      prev = temp;
    }
  }
  return 1 - dp[s1.length] / maxLen;
}

const SEMANTIC_CLUSTERS: string[][] = [
  ['moreover', 'however', 'therefore', 'in addition', 'personally', 'honestly', 'firstly', 'secondly'],
  ['relieve stress', 'refresh my mind', 'recharge my batteries', 'stay healthy', 'save time', 'save money'],
  ['memorable', 'important', 'essential', 'expensive', 'harmful', 'relaxed', 'worried', 'excited', 'convenient'],
  ['keen on', 'prefer', 'partly agree', 'completely agree', 'consider', 'recommend', 'suggest', 'encourage'],
  ['friends', 'neighbors', 'members', 'tourists', 'audience', 'author', 'chef', 'organizer']
];

export function scoreEnglishDistractor(target: VocabCard, candidate: VocabCard): number {
  if (
    target.id === candidate.id ||
    target.word.toLowerCase() === candidate.word.toLowerCase() ||
    target.meaning.trim().toLowerCase() === candidate.meaning.trim().toLowerCase()
  ) {
    return -9999;
  }

  let score = 0;
  const w1 = target.word.toLowerCase().trim();
  const w2 = candidate.word.toLowerCase().trim();

  // 1. Same grammatical category / POS
  if (target.category === candidate.category) score += 45;

  // 2. Multi-word / Phrasal verb trap
  const parts1 = w1.split(/\s+/);
  const parts2 = w2.split(/\s+/);
  if (parts1.length === parts2.length) score += 20;
  else score -= Math.abs(parts1.length - parts2.length) * 12;

  if (parts1.length > 1 && parts2.length > 1) {
    if (parts1[0] === parts2[0]) score += 55;
    if (parts1[parts1.length - 1] === parts2[parts2.length - 1]) score += 30;
  }

  // 3. Look-alike spelling
  if (w1.length >= 4 && w2.length >= 4) {
    if (w1.slice(0, 3) === w2.slice(0, 3)) score += 22;
    if (w1.slice(-3) === w2.slice(-3)) score += 18;
  }
  const sim = levenshteinSimilarity(w1, w2);
  if (sim >= 0.5) score += Math.round(sim * 40);

  // 4. Length closeness
  const lenDiff = Math.abs(w1.length - w2.length);
  if (lenDiff <= 2) score += 16;
  else if (lenDiff > 6) score -= lenDiff * 2;

  // 5. Semantic cluster match
  for (const group of SEMANTIC_CLUSTERS) {
    if (group.includes(w1) && group.includes(w2)) {
      score += 40;
      break;
    }
  }

  // 6. Same deck bonus
  if (target.deckId === candidate.deckId) score += 14;

  return score;
}

export function pickHighDistractors(
  target: VocabCard,
  pool: VocabCard[],
  count = 3
): VocabCard[] {
  const scored = pool
    .map((c) => ({ card: c, score: scoreEnglishDistractor(target, c) }))
    .filter((x) => x.score > -9000)
    .sort((a, b) => b.score - a.score);

  const topBucket = scored.slice(0, Math.max(count * 2, 6));
  const shuffledTop = [...topBucket].sort(() => Math.random() - 0.5);
  return shuffledTop.slice(0, count).map((x) => x.card);
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
