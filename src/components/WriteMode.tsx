import React, { useEffect, useState } from 'react';
import { Volume2, Turtle, Lightbulb, Check, ArrowRight, AlertTriangle } from 'lucide-react';
import { VocabCard } from '../types/vocab';
import { shuffleArray } from '../utils/quizGenerator';
import { EnglishAccent, speakText } from '../utils/speech';
import { SrsGrade } from '../utils/srsEngine';

interface Props {
  cards: VocabCard[];
  accent: EnglishAccent;
  onGrade: (cardId: string, grade: SrsGrade) => void;
}

type WriteSubMode = 'vi-to-en' | 'cloze' | 'dictation';

export const WriteMode: React.FC<Props> = ({ cards, accent, onGrade }) => {
  const [subMode, setSubMode] = useState<WriteSubMode>('vi-to-en');
  const [queue, setQueue] = useState<VocabCard[]>(() => shuffleArray(cards));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  useEffect(() => {
    setQueue(shuffleArray(cards));
    setIdx(0);
    setInput('');
    setHintLevel(0);
    setStatus('idle');
  }, [cards, subMode]);

  const card = queue[idx];

  useEffect(() => {
    if (card && subMode === 'dictation') {
      speakText(card.word, accent, { rate: 0.9 });
    }
  }, [card, subMode, accent]);

  if (!card) {
    return <div className="p-8 text-center text-slate-500">Chưa có thẻ từ vựng.</div>;
  }

  const buildProgressiveHint = (word: string, level: number) => {
    return word
      .split(' ')
      .map((part) => {
        const reveal = Math.min(part.length, level);
        return part.slice(0, reveal) + '_'.repeat(Math.max(0, part.length - reveal));
      })
      .join(' ');
  };

  const clozeSentence = card.example.replace(
    new RegExp(card.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'),
    '________'
  );

  const checkSpelling = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const cleanUser = input.trim().toLowerCase().replace(/\s+/g, ' ');
    const cleanTarget = card.word.trim().toLowerCase().replace(/\s+/g, ' ');

    if (cleanUser === cleanTarget) {
      setStatus('correct');
      speakText(card.word, accent, { rate: 0.94 });
      onGrade(card.id, hintLevel > 1 ? 'hard' : 'good');
    } else {
      setStatus('wrong');
      onGrade(card.id, 'again');
    }
  };

  const nextCard = () => {
    setIdx((i) => (i + 1) % queue.length);
    setInput('');
    setHintLevel(0);
    setStatus('idle');
  };

  return (
    <div className="mx-auto max-w-2xl">
      {/* 3 Sub-modes */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#14133b]">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSubMode('vi-to-en')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              subMode === 'vi-to-en'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            ✍️ Viết từ Tiếng Anh
          </button>
          <button
            onClick={() => setSubMode('cloze')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              subMode === 'cloze'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            🧩 Điền khuyết trong câu Writing
          </button>
          <button
            onClick={() => setSubMode('dictation')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              subMode === 'dictation'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            🎧 Nghe chép chính tả
          </button>
        </div>
        <span className="px-2 text-xs font-bold text-slate-500">
          {idx + 1} / {queue.length}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-[#161542]">
        <span className="rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
          {card.pos}
        </span>

        {subMode === 'vi-to-en' && (
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-400">Nghĩa Tiếng Việt:</p>
            <h2 className="mt-1 text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
              🇻🇳 {card.meaning}
            </h2>
          </div>
        )}

        {subMode === 'cloze' && (
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-400">
              Điền từ/cụm thích hợp vào câu Aptis Writing ({card.meaning}):
            </p>
            <h2 className="mt-2 rounded-xl bg-slate-100 p-4 text-lg font-bold dark:bg-slate-800">
              “{clozeSentence}”
            </h2>
          </div>
        )}

        {subMode === 'dictation' && (
          <div className="mt-4 flex flex-col items-center rounded-xl bg-indigo-50/70 p-5 dark:bg-indigo-950/40">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-300">
              Bấm nghe kỹ phát âm rồi gõ chính xác mặt chữ:
            </p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                onClick={() => speakText(card.word, accent, { rate: 0.94 })}
                className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <Volume2 className="h-4 w-4" /> Nghe 1.0x
              </button>
              <button
                type="button"
                onClick={() => speakText(card.word, accent, { rate: 0.62 })}
                className="flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-4 py-2 text-sm font-bold text-indigo-700 dark:border-indigo-700 dark:bg-slate-800 dark:text-indigo-200"
              >
                <Turtle className="h-4 w-4" /> Nghe chậm 0.62x
              </button>
            </div>
          </div>
        )}

        {/* Progressive Hint */}
        {hintLevel > 0 && (
          <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 dark:border-amber-500/40 dark:bg-amber-500/10">
            <div className="font-mono text-base font-extrabold tracking-wider text-amber-900 dark:text-amber-200">
              Gợi ý chữ cái: {buildProgressiveHint(card.word, hintLevel)}
            </div>
            <div className="mt-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
              🗣️ Mẹo đọc: {card.readTip}
            </div>
          </div>
        )}

        <form onSubmit={checkSpelling} className="mt-5">
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            spellCheck={false}
            autoComplete="off"
            placeholder="Gõ chính xác từ/cụm tiếng Anh (không tự sửa lỗi)..."
            className="w-full rounded-xl border-2 border-slate-300 bg-slate-50 px-4 py-3 text-lg font-bold focus:border-indigo-500 focus:bg-white focus:outline-hidden dark:border-slate-700 dark:bg-slate-900"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setHintLevel((h) => h + 1)}
              className="flex items-center gap-1.5 rounded-xl border border-amber-400 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-200"
            >
              <Lightbulb className="h-4 w-4" /> Mở thêm 1 chữ cái gợi ý
            </button>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <Check className="h-4 w-4" /> Kiểm tra
              </button>
              <button
                type="button"
                onClick={nextCard}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Tiếp <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>

        {status === 'correct' && (
          <div className="mt-4 rounded-xl border border-emerald-400 bg-emerald-50 p-4 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100">
            <div className="font-extrabold">
              🎉 Chính xác 100%! <span className="font-mono">{card.word}</span> ({card.ipa})
            </div>
            <div className="mt-1 text-xs">🗣️ Mẹo đọc: {card.readTip}</div>
            <div className="mt-1 text-xs italic">Ví dụ: “{card.example}”</div>
          </div>
        )}

        {status === 'wrong' && (
          <div className="mt-4 rounded-xl border border-rose-400 bg-rose-50 p-4 text-rose-900 dark:bg-rose-500/20 dark:text-rose-100">
            <div className="font-extrabold">
              ❌ Sai chính tả nhẹ! Đáp án chuẩn là:{' '}
              <span className="rounded bg-white px-2 py-0.5 font-mono text-base text-rose-700 dark:bg-slate-900 dark:text-rose-300">
                {card.word}
              </span>
            </div>
            <div className="mt-1 text-xs font-semibold">🗣️ Mẹo đọc: {card.readTip}</div>
            {card.spellingTrap && (
              <div className="mt-1 flex items-center gap-1 text-xs font-bold">
                <AlertTriangle className="h-3.5 w-3.5" /> {card.spellingTrap}
              </div>
            )}
            <div className="mt-2 text-xs">👉 Hãy sửa lại ngay trên ô nhập rồi bấm Kiểm tra lần nữa cho nhớ tay!</div>
          </div>
        )}
      </div>
    </div>
  );
};
