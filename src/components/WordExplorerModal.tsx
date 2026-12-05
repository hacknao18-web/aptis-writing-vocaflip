import React, { useEffect, useState } from 'react';
import { X, Volume2, Turtle, Sparkles, AlertTriangle, BookOpen } from 'lucide-react';
import { VocabCard } from '../types/vocab';
import { speakText } from '../utils/speech';

interface Props {
  card: VocabCard | null;
  onClose: () => void;
}

interface DictEntry {
  partOfSpeech: string;
  definitions: { definition: string; synonym?: string }[];
  synonyms?: string[];
  antonyms?: string[];
}

export const WordExplorerModal: React.FC<Props> = ({ card, onClose }) => {
  const [dictMeanings, setDictMeanings] = useState<DictEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!card) return;
    setDictMeanings([]);
    const headWord = card.word.split(' ')[0].replace(/[^a-zA-Z-]/g, '');
    if (!headWord) return;

    setLoading(true);
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(headWord)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data[0]?.meanings) {
          setDictMeanings(data[0].meanings.slice(0, 3));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [card]);

  if (!card) return null;

  // Highlight stressed syllable from IPA
  const cleanIpa = card.ipa.replace(/^\/|\/$/g, '');
  const ipaParts = cleanIpa.split('.');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-[#13123a] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-700">
          <div>
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              {card.pos}
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-indigo-600 dark:text-indigo-300">
              {card.word}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-sm font-semibold">
              <span className="text-slate-500 dark:text-slate-400">Trọng âm IPA:</span>
              {ipaParts.map((seg, idx) => {
                const isPrimary = seg.includes('ˈ');
                return (
                  <span
                    key={idx}
                    className={`rounded px-2 py-0.5 font-mono ${
                      isPrimary
                        ? 'bg-amber-200 font-extrabold text-amber-900 dark:bg-amber-400/25 dark:text-amber-200'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {seg}
                  </span>
                );
              })}
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dual Accent Comparison */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">🇬🇧 Giọng Anh-Anh (Chuẩn Aptis BC)</div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => speakText(card.word, 'en-GB', { rate: 0.94 })}
                className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Volume2 className="h-3.5 w-3.5" /> Chuẩn
              </button>
              <button
                onClick={() => speakText(card.word, 'en-GB', { rate: 0.62 })}
                className="flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold hover:bg-slate-200 dark:border-slate-600 dark:hover:bg-slate-700"
              >
                <Turtle className="h-3.5 w-3.5" /> Chậm 0.62x
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">🇺🇸 Giọng Anh-Mỹ (US Accent)</div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => speakText(card.word, 'en-US', { rate: 0.94 })}
                className="flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
              >
                <Volume2 className="h-3.5 w-3.5" /> Chuẩn
              </button>
              <button
                onClick={() => speakText(card.word, 'en-US', { rate: 0.62 })}
                className="flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold hover:bg-slate-200 dark:border-slate-600 dark:hover:bg-slate-700"
              >
                <Turtle className="h-3.5 w-3.5" /> Chậm 0.62x
              </button>
            </div>
          </div>
        </div>

        {/* Meaning & Read Tip */}
        <div className="mt-4 rounded-xl bg-emerald-50 p-3.5 dark:bg-emerald-500/15">
          <div className="text-base font-extrabold text-emerald-800 dark:text-emerald-300">
            🇻🇳 {card.meaning}
          </div>
          <div className="mt-1 text-sm font-semibold text-amber-700 dark:text-amber-300">
            🗣️ Mẹo đọc: {card.readTip}
          </div>
          {card.spellingTrap && (
            <div className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {card.spellingTrap}
            </div>
          )}
        </div>

        {/* Real Aptis Example */}
        <div className="mt-4 rounded-xl border border-slate-200 p-3.5 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
              <BookOpen className="h-3.5 w-3.5" /> Câu thực chiến trong bài Aptis Writing
            </span>
            <button
              onClick={() => speakText(card.example, 'en-GB', { rate: 0.9 })}
              className="flex items-center gap-1 rounded-md bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-300"
            >
              <Volume2 className="h-3.5 w-3.5" /> Đọc cả câu
            </button>
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed">{card.example}</p>
        </div>

        {/* Collocations & Word Family */}
        {(card.collocations?.length || dictMeanings.length > 0) && (
          <div className="mt-4 rounded-xl border border-slate-200 p-3.5 dark:border-slate-700">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-indigo-600 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" /> Cụm từ đi kèm (Collocations) & Gia đình từ
            </div>
            {card.collocations && card.collocations.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {card.collocations.map((col, i) => (
                  <span
                    key={i}
                    className="rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200"
                  >
                    {col}
                  </span>
                ))}
              </div>
            )}
            {loading && <p className="mt-2 text-xs text-slate-400">Đang tra cứu từ điển mở rộng...</p>}
            {dictMeanings.length > 0 && (
              <div className="mt-2.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {dictMeanings.map((m, i) => (
                  <div key={i}>
                    <span className="font-bold text-indigo-500">[{m.partOfSpeech}]</span>{' '}
                    {m.definitions[0]?.definition}
                    {m.synonyms && m.synonyms.length > 0 && (
                      <span className="ml-1 text-emerald-600 dark:text-emerald-400">
                        (Đồng nghĩa: {m.synonyms.slice(0, 3).join(', ')})
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
