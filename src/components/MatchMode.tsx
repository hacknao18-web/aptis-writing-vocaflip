import React, { useEffect, useState } from 'react';
import { Timer, Trophy, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { VocabCard } from '../types/vocab';
import { shuffleArray } from '../utils/quizGenerator';
import { EnglishAccent, speakText } from '../utils/speech';

interface Props {
  cards: VocabCard[];
  deckId: string;
  accent: EnglishAccent;
}

interface Tile {
  uid: string;
  cardId: string;
  type: 'en' | 'vi';
  label: string;
  sub?: string;
}

const BEST_TIME_PREFIX = 'vocaflip_match_best_';

export const MatchMode: React.FC<Props> = ({ cards, deckId, accent }) => {
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [selectedTile, setSelectedTile] = useState<Tile | null>(null);
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [elapsedTenths, setElapsedTenths] = useState(0);
  const [running, setRunning] = useState(false);
  const [bestTime, setBestTime] = useState<number | null>(null);

  const startNewGame = () => {
    const picked = shuffleArray(cards).slice(0, 6);
    const rawTiles: Tile[] = [];
    picked.forEach((c) => {
      rawTiles.push({
        uid: `en-${c.id}`,
        cardId: c.id,
        type: 'en',
        label: c.word,
        sub: c.ipa,
      });
      rawTiles.push({
        uid: `vi-${c.id}`,
        cardId: c.id,
        type: 'vi',
        label: c.meaning,
      });
    });
    setTiles(shuffleArray(rawTiles));
    setMatchedIds(new Set());
    setSelectedTile(null);
    setWrongPair([]);
    setElapsedTenths(0);
    setRunning(true);
  };

  useEffect(() => {
    const saved = localStorage.getItem(BEST_TIME_PREFIX + deckId);
    setBestTime(saved ? parseFloat(saved) : null);
    startNewGame();
  }, [cards, deckId]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsedTenths((t) => t + 1);
    }, 100);
    return () => clearInterval(id);
  }, [running]);

  const handleTileClick = (tile: Tile) => {
    if (!running || matchedIds.has(tile.cardId) || wrongPair.length > 0) return;
    if (tile.type === 'en') {
      speakText(tile.label, accent, { rate: 1.0 });
    }

    if (!selectedTile) {
      setSelectedTile(tile);
      return;
    }

    if (selectedTile.uid === tile.uid) {
      setSelectedTile(null);
      return;
    }

    if (selectedTile.cardId === tile.cardId && selectedTile.type !== tile.type) {
      const nextMatched = new Set(matchedIds);
      nextMatched.add(tile.cardId);
      setMatchedIds(nextMatched);
      setSelectedTile(null);

      if (nextMatched.size === tiles.length / 2) {
        setRunning(false);
        const finalSecs = Number((elapsedTenths / 10).toFixed(1));
        if (bestTime === null || finalSecs < bestTime) {
          setBestTime(finalSecs);
          localStorage.setItem(BEST_TIME_PREFIX + deckId, String(finalSecs));
        }
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      }
    } else {
      // Mismatch: +1.0s penalty & red shake
      setElapsedTenths((t) => t + 10);
      setWrongPair([selectedTile.uid, tile.uid]);
      setTimeout(() => {
        setWrongPair([]);
        setSelectedTile(null);
      }, 420);
    }
  };

  const timeSeconds = (elapsedTenths / 10).toFixed(1);
  const allCleared = tiles.length > 0 && matchedIds.size === tiles.length / 2;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#14133b]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-lg font-black text-indigo-600 dark:text-indigo-300">
            <Timer className="h-5 w-5" /> {timeSeconds}s
          </div>
          {bestTime !== null && (
            <div className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">
              <Trophy className="h-3.5 w-3.5" /> Kỷ lục: {bestTime}s
            </div>
          )}
        </div>

        <button
          onClick={startNewGame}
          className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Đổi 6 cặp từ mới
        </button>
      </div>

      {allCleared ? (
        <div className="rounded-2xl border border-emerald-400 bg-white p-8 text-center shadow-md dark:bg-[#14133b]">
          <div className="text-4xl font-black text-emerald-600 dark:text-emerald-300">
            ⚡ Hoàn thành trong {timeSeconds} giây!
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Phản xạ nối nghĩa Anh – Việt cực nhanh! Bấm chơi tiếp để rèn 6 từ khác trong bộ nhé.
          </p>
          <button
            onClick={startNewGame}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <RotateCcw className="h-4 w-4" /> Chơi ván tiếp theo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {tiles.map((tile) => {
            const isMatched = matchedIds.has(tile.cardId);
            const isSelected = selectedTile?.uid === tile.uid;
            const isWrong = wrongPair.includes(tile.uid);

            if (isMatched) {
              return (
                <div
                  key={tile.uid}
                  className="min-h-[108px] rounded-xl border-2 border-dashed border-emerald-300/40 bg-emerald-50/20 opacity-25"
                />
              );
            }

            let cls =
              'border-slate-200 bg-white hover:border-indigo-400 dark:border-slate-700 dark:bg-[#171645]';
            if (isSelected) {
              cls = 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-400 dark:bg-indigo-900/50';
            }
            if (isWrong) {
              cls = 'border-rose-500 bg-rose-50 animate-shake dark:bg-rose-900/40';
            }

            return (
              <button
                key={tile.uid}
                onClick={() => handleTileClick(tile)}
                className={`flex min-h-[108px] flex-col items-center justify-center rounded-xl border-2 p-3 text-center transition-all ${cls}`}
              >
                <span
                  className={`text-sm font-extrabold ${
                    tile.type === 'en'
                      ? 'text-indigo-700 dark:text-indigo-200'
                      : 'text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {tile.label}
                </span>
                {tile.sub && (
                  <span className="mt-1 font-mono text-[11px] text-slate-400">{tile.sub}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
