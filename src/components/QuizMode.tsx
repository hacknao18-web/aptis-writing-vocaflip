import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, ArrowRight, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { VocabCard } from '../types/vocab';
import { pickHighDistractors, shuffleArray } from '../utils/quizGenerator';
import { EnglishAccent, speakText } from '../utils/speech';
import { SrsGrade } from '../utils/srsEngine';

interface Props {
  cards: VocabCard[];
  allPool: VocabCard[];
  accent: EnglishAccent;
  onGrade: (cardId: string, grade: SrsGrade, confusedWithId?: string) => void;
}

type Direction = 'en-to-vi' | 'vi-to-en';

export const QuizMode: React.FC<Props> = ({ cards, allPool, accent, onGrade }) => {
  const [direction, setDirection] = useState<Direction>('en-to-vi');
  const [queue, setQueue] = useState<VocabCard[]>(() => shuffleArray(cards));
  const [qIdx, setQIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setQueue(shuffleArray(cards));
    setQIdx(0);
    setSelectedId(null);
    setScore(0);
    setFinished(false);
  }, [cards, direction]);

  const target = queue[qIdx];

  const options = useMemo(() => {
    if (!target) return [];
    const distractors = pickHighDistractors(target, allPool, 3);
    return shuffleArray([target, ...distractors]);
  }, [target, allPool]);

  const handleChoose = (chosen: VocabCard) => {
    if (selectedId || !target) return;
    setSelectedId(chosen.id);
    speakText(target.word, accent, { rate: 0.94 });

    if (chosen.id === target.id) {
      setScore((s) => s + 1);
      onGrade(target.id, 'good');
    } else {
      onGrade(target.id, 'again', chosen.id);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 >= queue.length) {
      setFinished(true);
      if (score >= Math.ceil(queue.length * 0.8)) {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
      }
      return;
    }
    setSelectedId(null);
    setQIdx((i) => i + 1);
  };

  if (!target) {
    return <div className="p-8 text-center text-slate-500">Chưa có từ vựng trong bộ này.</div>;
  }

  if (finished) {
    const pct = Math.round((score / queue.length) * 100);
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-md dark:border-slate-800 dark:bg-[#14133b]">
        <div className="text-5xl font-black text-indigo-600 dark:text-indigo-300">{pct}%</div>
        <h3 className="mt-2 text-xl font-extrabold">
          Bạn trả lời đúng {score} / {queue.length} câu!
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Những từ bạn chọn nhầm đã được tự động lưu vào Sổ tay Từ hay nhầm để ôn kỹ hơn.
        </p>
        <button
          onClick={() => {
            setQueue(shuffleArray(cards));
            setQIdx(0);
            setSelectedId(null);
            setScore(0);
            setFinished(false);
          }}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
        >
          <RotateCcw className="h-4 w-4" /> Luyện vòng mới
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Mode Switch */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-[#14133b]">
        <div className="flex gap-2">
          <button
            onClick={() => setDirection('en-to-vi')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              direction === 'en-to-vi'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            🇬🇧 Nhìn Tiếng Anh → Chọn Nghĩa Việt
          </button>
          <button
            onClick={() => setDirection('vi-to-en')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              direction === 'vi-to-en'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            🇻🇳 Nhìn Nghĩa Việt → Chọn Từ Anh
          </button>
        </div>

        <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-300">
          Câu {qIdx + 1} / {queue.length} • Đúng: {score}
        </span>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-[#161542]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              {target.pos}
            </span>
            {direction === 'en-to-vi' ? (
              <div className="mt-2">
                <h2 className="text-2xl font-extrabold sm:text-3xl">{target.word}</h2>
                <div className="mt-1 font-mono text-sm font-bold text-indigo-500 dark:text-indigo-300">
                  {target.ipa} • <span className="font-sans text-amber-600 dark:text-amber-300">🗣️ {target.readTip}</span>
                </div>
              </div>
            ) : (
              <h2 className="mt-2 text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                🇻🇳 {target.meaning}
              </h2>
            )}
          </div>

          <button
            onClick={() => speakText(target.word, accent, { rate: 0.92 })}
            className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-500/20 dark:text-indigo-300"
            title="Nghe phát âm"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        </div>

        {/* 4 High-Distractor Options */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {options.map((opt, idx) => {
            const isTarget = opt.id === target.id;
            const isChosen = opt.id === selectedId;
            let borderCls =
              'border-slate-200 bg-slate-50 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60';

            if (selectedId) {
              if (isTarget) {
                borderCls =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-100';
              } else if (isChosen) {
                borderCls =
                  'border-rose-500 bg-rose-50 text-rose-950 animate-shake dark:bg-rose-500/20 dark:text-rose-100';
              } else {
                borderCls = 'border-slate-200 opacity-75 dark:border-slate-700';
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleChoose(opt)}
                disabled={Boolean(selectedId)}
                className={`flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all ${borderCls}`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">
                    {idx + 1}. {direction === 'en-to-vi' ? opt.meaning : opt.word}
                  </span>
                  {selectedId && isTarget && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {selectedId && isChosen && !isTarget && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                </div>

                {/* Post-Answer Trap Breakdown under ALL 4 options */}
                {selectedId && (
                  <div className="mt-2 w-full border-t border-slate-200/70 pt-1.5 text-xs dark:border-slate-700">
                    {direction === 'en-to-vi' ? (
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">
                        👉 {opt.word} {opt.ipa}
                      </span>
                    ) : (
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        👉 {opt.ipa} — {opt.meaning}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {selectedId && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-100 p-3.5 dark:bg-slate-800/80">
            <div className="text-xs font-medium">
              <strong className="text-indigo-600 dark:text-indigo-300">Câu mẫu Writing:</strong>{' '}
              “{target.example}”
            </div>
            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white hover:bg-indigo-700"
            >
              Câu tiếp theo <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
