import React, { useState } from 'react';
import { AlertOctagon, Clock, Layers, Volume2, Flame } from 'lucide-react';
import { VocabCard } from '../types/vocab';
import { SrsStoreMap } from '../utils/srsEngine';
import { EnglishAccent, speakText } from '../utils/speech';

interface Props {
  allCards: VocabCard[];
  srsStore: SrsStoreMap;
  accent: EnglishAccent;
  onStartTargetedPractice: (subset: VocabCard[], targetMode: 'quiz' | 'write') => void;
}

export const SmartReviewMode: React.FC<Props> = ({
  allCards,
  srsStore,
  accent,
  onStartTargetedPractice,
}) => {
  const [subTab, setSubTab] = useState<'mistakes' | 'due' | 'pyramid'>('mistakes');
  const now = Date.now();

  const cardMap = new Map(allCards.map((c) => [c.id, c]));

  const mistakeCards = allCards
    .filter((c) => (srsStore[c.id]?.wrongCount ?? 0) > 0)
    .sort((a, b) => (srsStore[b.id]?.wrongCount ?? 0) - (srsStore[a.id]?.wrongCount ?? 0));

  const dueCards = allCards.filter((c) => {
    const rec = srsStore[c.id];
    if (!rec) return false;
    return rec.dueAt <= now || rec.box === 0;
  });

  const boxCounts = [0, 1, 2, 3, 4, 5].map(
    (b) => allCards.filter((c) => srsStore[c.id]?.box === b).length
  );
  const untouchedCount = allCards.filter((c) => !srsStore[c.id]).length;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Sub-tabs */}
      <div className="mb-5 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#14133b]">
        <button
          onClick={() => setSubTab('mistakes')}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold ${
            subTab === 'mistakes'
              ? 'bg-rose-600 text-white'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <AlertOctagon className="h-4 w-4" /> Sổ tay Từ hay nhầm ({mistakeCards.length})
        </button>

        <button
          onClick={() => setSubTab('due')}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold ${
            subTab === 'due'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Clock className="h-4 w-4" /> Đến hạn ôn hôm nay ({dueCards.length})
        </button>

        <button
          onClick={() => setSubTab('pyramid')}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold ${
            subTab === 'pyramid'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Layers className="h-4 w-4" /> Tháp 5 Hộp Trí Nhớ SRS
        </button>
      </div>

      {/* TAB 1: MISTAKE BANK */}
      {subTab === 'mistakes' && (
        <div>
          {mistakeCards.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#161542]">
              <p className="text-base font-bold">
                🎉 Hiện chưa có từ nào bị sai! Khi bạn làm Trắc nghiệm hoặc Gõ từ mà nhầm lẫn, hệ thống sẽ tự gom vào đây để đối chiếu 1-1.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-rose-50 p-4 dark:bg-rose-500/15">
                <div className="text-sm font-bold text-rose-900 dark:text-rose-200">
                  🎯 Phát hiện {mistakeCards.length} từ bạn từng gõ sai hoặc chọn nhầm bẫy nhiễu:
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onStartTargetedPractice(mistakeCards, 'quiz')}
                    className="flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-rose-700"
                  >
                    <Flame className="h-3.5 w-3.5" /> Diệt gọn bằng Trắc nghiệm
                  </button>
                  <button
                    onClick={() => onStartTargetedPractice(mistakeCards, 'write')}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-700"
                  >
                    ✍️ Luyện gõ Spelling các từ này
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {mistakeCards.map((card) => {
                  const rec = srsStore[card.id];
                  const topRivalId = Object.entries(rec?.confusedWith ?? {}).sort(
                    (a, b) => b[1] - a[1]
                  )[0]?.[0];
                  const rival = topRivalId ? cardMap.get(topRivalId) : undefined;

                  return (
                    <div
                      key={card.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#161542]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-extrabold text-indigo-600 dark:text-indigo-300">
                            {card.word}
                          </span>
                          <span className="font-mono text-xs text-slate-400">{card.ipa}</span>
                          <button
                            onClick={() => speakText(card.word, accent)}
                            className="rounded-md bg-slate-100 p-1 hover:bg-slate-200 dark:bg-slate-800"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                          Sai {rec?.wrongCount} lần
                        </span>
                      </div>

                      <div className="mt-1 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                        🇻🇳 {card.meaning} • <span className="text-amber-600 dark:text-amber-300">🗣️ {card.readTip}</span>
                      </div>

                      {rival && (
                        <div className="mt-2.5 rounded-lg border border-amber-300/60 bg-amber-50 p-2.5 text-xs dark:bg-amber-500/10">
                          ⚠️ <strong>Bạn hay nhầm lẫn sang:</strong>{' '}
                          <span className="font-mono font-bold text-rose-600 dark:text-rose-300">
                            {rival.word} ({rival.ipa})
                          </span>{' '}
                          = “{rival.meaning}”
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: DUE TODAY */}
      {subTab === 'due' && (
        <div>
          {dueCards.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#161542]">
              <p className="font-bold">
                ✅ Tuyệt vời! Không có thẻ nào quá hạn ôn tập ngay lúc này. Hãy học thêm bộ mới nhé!
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#161542]">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-extrabold">
                  Có {dueCards.length} từ cần ôn lại hôm nay theo chu kỳ trí nhớ:
                </span>
                <button
                  onClick={() => onStartTargetedPractice(dueCards, 'write')}
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Ôn ngay bằng Gõ chính tả
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {dueCards.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-700"
                  >
                    <div>
                      <div className="font-extrabold text-indigo-600 dark:text-indigo-300">{c.word}</div>
                      <div className="text-slate-500">{c.meaning}</div>
                    </div>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-bold dark:bg-slate-800">
                      Hộp {srsStore[c.id]?.box ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: MEMORY PYRAMID */}
      {subTab === 'pyramid' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#161542]">
          <h3 className="text-lg font-extrabold">Biểu đồ 5 Hộp Trí Nhớ Dài Hạn (Leitner / SM-2)</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Chưa chạm tới: {untouchedCount} từ / Tổng {allCards.length} từ thực chiến Aptis Writing
          </p>

          <div className="mt-5 space-y-3">
            {[
              { box: 0, label: 'Hộp 0 — Cần học lại ngay (10 phút)', color: 'bg-rose-500' },
              { box: 1, label: 'Hộp 1 — Mới nhớ sơ (Ôn sau 1 ngày)', color: 'bg-amber-500' },
              { box: 2, label: 'Hộp 2 — Khá quen (Ôn sau 3 ngày)', color: 'bg-sky-500' },
              { box: 3, label: 'Hộp 3 — Nhớ vững (Ôn sau 7 ngày)', color: 'bg-indigo-500' },
              { box: 4, label: 'Hộp 4 — Sẵn sàng thi (14 ngày)', color: 'bg-violet-500' },
              { box: 5, label: 'Hộp 5 — Thuộc nằm lòng vĩnh viễn (30 ngày)', color: 'bg-emerald-500' },
            ].map((row) => {
              const count = boxCounts[row.box];
              const pct = Math.round((count / allCards.length) * 100);
              return (
                <div key={row.box}>
                  <div className="mb-1 flex justify-between text-xs font-bold">
                    <span>{row.label}</span>
                    <span>
                      {count} từ ({pct}%)
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full ${row.color} transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
