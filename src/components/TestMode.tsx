import React, { useMemo, useState } from 'react';
import { CheckCircle, RotateCcw, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { VocabCard } from '../types/vocab';
import { pickHighDistractors, shuffleArray } from '../utils/quizGenerator';
import { SrsGrade } from '../utils/srsEngine';

interface Props {
  cards: VocabCard[];
  allPool: VocabCard[];
  onGrade: (cardId: string, grade: SrsGrade, confusedWithId?: string) => void;
}

interface TestQuestion {
  uid: string;
  type: 'tf' | 'mcq' | 'write';
  target: VocabCard;
  shownMeaning?: string;
  rivalCard?: VocabCard;
  isTruePair?: boolean;
  options?: VocabCard[];
}

export const TestMode: React.FC<Props> = ({ cards, allPool, onGrade }) => {
  const [questionLimit, setQuestionLimit] = useState<number>(12);
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = useMemo<TestQuestion[]>(() => {
    const picked = shuffleArray(cards).slice(0, Math.min(questionLimit, cards.length));
    return picked.map((card, i) => {
      const mod = i % 3;
      if (mod === 0) {
        const isTrue = Math.random() >= 0.5;
        const rival = pickHighDistractors(card, allPool, 1)[0] ?? card;
        return {
          uid: `q-${seed}-${i}`,
          type: 'tf',
          target: card,
          isTruePair: isTrue,
          rivalCard: isTrue ? undefined : rival,
          shownMeaning: isTrue ? card.meaning : rival.meaning,
        };
      }
      if (mod === 1) {
        const distractors = pickHighDistractors(card, allPool, 3);
        return {
          uid: `q-${seed}-${i}`,
          type: 'mcq',
          target: card,
          options: shuffleArray([card, ...distractors]),
        };
      }
      return {
        uid: `q-${seed}-${i}`,
        type: 'write',
        target: card,
      };
    });
  }, [cards, allPool, questionLimit, seed]);

  const handleSubmit = () => {
    setSubmitted(true);
    let correct = 0;
    questions.forEach((q) => {
      const ans = (answers[q.uid] ?? '').trim();
      let ok = false;
      if (q.type === 'tf') {
        ok = ans === String(q.isTruePair);
        onGrade(q.target.id, ok ? 'good' : 'again', !ok ? q.rivalCard?.id : undefined);
      } else if (q.type === 'mcq') {
        ok = ans === q.target.id;
        onGrade(q.target.id, ok ? 'good' : 'again', !ok && ans ? ans : undefined);
      } else {
        ok = ans.toLowerCase().replace(/\s+/g, ' ') === q.target.word.toLowerCase().replace(/\s+/g, ' ');
        onGrade(q.target.id, ok ? 'good' : 'again');
      }
      if (ok) correct++;
    });

    if (questions.length > 0 && correct / questions.length >= 0.8) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetTest = (newLimit?: number) => {
    if (newLimit) setQuestionLimit(newLimit);
    setAnswers({});
    setSubmitted(false);
    setSeed((s) => s + 1);
  };

  let correctTotal = 0;
  if (submitted) {
    questions.forEach((q) => {
      const ans = (answers[q.uid] ?? '').trim();
      if (q.type === 'tf' && ans === String(q.isTruePair)) correctTotal++;
      if (q.type === 'mcq' && ans === q.target.id) correctTotal++;
      if (
        q.type === 'write' &&
        ans.toLowerCase().replace(/\s+/g, ' ') === q.target.word.toLowerCase().replace(/\s+/g, ' ')
      ) {
        correctTotal++;
      }
    });
  }

  const score100 = questions.length > 0 ? Math.round((correctTotal / questions.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#14133b]">
        <div className="flex items-center gap-2 text-xs font-bold">
          <span>Số câu kiểm tra:</span>
          {[12, 20, 999].map((lim) => (
            <button
              key={lim}
              onClick={() => resetTest(lim)}
              className={`rounded-lg px-3 py-1.5 ${
                questionLimit === lim
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lim === 999 ? `Tất cả (${cards.length})` : `${lim} câu`}
            </button>
          ))}
        </div>

        <button
          onClick={() => resetTest()}
          className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Tạo đề mới
        </button>
      </div>

      {submitted && (
        <div className="mb-6 rounded-2xl border-2 border-indigo-500 bg-white p-6 text-center shadow-lg dark:bg-[#161542]">
          <Award className="mx-auto h-10 w-10 text-amber-500" />
          <div className="mt-1 text-4xl font-black text-indigo-600 dark:text-indigo-300">
            {score100} / 100 điểm
          </div>
          <p className="mt-1 text-sm font-bold">
            Đúng {correctTotal} / {questions.length} câu (Đúng/Sai + Trắc nghiệm + Chính tả)
          </p>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const userAns = (answers[q.uid] ?? '').trim();
          const isCorrect =
            q.type === 'tf'
              ? userAns === String(q.isTruePair)
              : q.type === 'mcq'
              ? userAns === q.target.id
              : userAns.toLowerCase().replace(/\s+/g, ' ') ===
                q.target.word.toLowerCase().replace(/\s+/g, ' ');

          return (
            <div
              key={q.uid}
              className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-[#161542] ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-500'
                    : 'border-rose-500'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="text-xs font-extrabold uppercase text-indigo-500">
                Câu {idx + 1} •{' '}
                {q.type === 'tf'
                  ? 'Đúng hay Sai'
                  : q.type === 'mcq'
                  ? 'Trắc nghiệm 4 lựa chọn'
                  : 'Tự gõ chính tả Writing'}
              </div>

              {q.type === 'tf' && (
                <div className="mt-2">
                  <div className="text-lg font-extrabold">
                    {q.target.word}{' '}
                    <span className="font-mono text-sm text-slate-400">{q.target.ipa}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    Nghĩa là: “{q.shownMeaning}” — Đúng hay Sai?
                  </div>
                  <div className="mt-3 flex gap-3">
                    {['true', 'false'].map((val) => (
                      <button
                        key={val}
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [q.uid]: val }))}
                        className={`rounded-xl border-2 px-5 py-2 text-xs font-extrabold ${
                          userAns === val
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {val === 'true' ? '✅ ĐÚNG' : '❌ SAI'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.type === 'mcq' && (
                <div className="mt-2">
                  <div className="text-lg font-extrabold">
                    {q.target.word}{' '}
                    <span className="font-mono text-sm text-slate-400">{q.target.ipa}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options?.map((opt) => (
                      <button
                        key={opt.id}
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [q.uid]: opt.id }))}
                        className={`rounded-xl border-2 p-3 text-left text-xs font-bold ${
                          userAns === opt.id
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-900 dark:bg-indigo-500/25 dark:text-white'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {opt.meaning}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.type === 'write' && (
                <div className="mt-2">
                  <div className="text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                    🇻🇳 {q.target.meaning}
                  </div>
                  <input
                    type="text"
                    disabled={submitted}
                    value={answers[q.uid] ?? ''}
                    onChange={(e) => setAnswers((a) => ({ ...a, [q.uid]: e.target.value }))}
                    spellCheck={false}
                    placeholder="Gõ từ/cụm tiếng Anh..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
              )}

              {submitted && !isCorrect && (
                <div className="mt-3 rounded-lg bg-rose-50 p-2.5 text-xs font-bold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
                  👉 Đáp án chuẩn: <span className="font-mono">{q.target.word}</span> ({q.target.ipa}) —{' '}
                  {q.target.meaning} | 🗣️ {q.target.readTip}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && questions.length > 0 && (
        <div className="mt-6 text-center">
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-8 py-3.5 text-base font-extrabold text-white shadow-lg hover:bg-emerald-700"
          >
            <CheckCircle className="h-5 w-5" /> Nộp Bài Chấm Thang 100 Điểm
          </button>
        </div>
      )}
    </div>
  );
};
