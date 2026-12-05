import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  Zap,
  PenTool,
  ClipboardCheck,
  Repeat,
  Sun,
  Moon,
  Volume2,
  Search,
} from 'lucide-react';
import { DECKS, VOCAB_CARDS } from './data/aptisWritingVocab';
import { StudyMode, VocabCard } from './types/vocab';
import { EnglishAccent, speakText } from './utils/speech';
import { gradeCardSrs, loadSrsStore, SrsGrade, SrsStoreMap } from './utils/srsEngine';
import { FlashcardsMode } from './components/FlashcardsMode';
import { QuizMode } from './components/QuizMode';
import { MatchMode } from './components/MatchMode';
import { WriteMode } from './components/WriteMode';
import { TestMode } from './components/TestMode';
import { SmartReviewMode } from './components/SmartReviewMode';
import { WordExplorerModal } from './components/WordExplorerModal';

export const App: React.FC = () => {
  const [dark, setDark] = useState<boolean>(() => {
    return localStorage.getItem('vocaflip_theme') === 'dark';
  });
  const [accent, setAccent] = useState<EnglishAccent>('en-GB');
  const [selectedDeckId, setSelectedDeckId] = useState<string>('fn-connectors');
  const [mode, setMode] = useState<StudyMode>('flashcards');
  const [srsStore, setSrsStore] = useState<SrsStoreMap>(() => loadSrsStore());
  const [explorerCard, setExplorerCard] = useState<VocabCard | null>(null);
  const [customSubset, setCustomSubset] = useState<VocabCard[] | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('vocaflip_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const activeCards = useMemo(() => {
    if (customSubset && customSubset.length > 0) return customSubset;
    if (selectedDeckId === 'all-function') {
      const fnIds = new Set(DECKS.filter((d) => d.group === 'function').map((d) => d.id));
      return VOCAB_CARDS.filter((c) => fnIds.has(c.deckId));
    }
    if (selectedDeckId === 'all-clubs') {
      const clubIds = new Set(DECKS.filter((d) => d.group === 'club').map((d) => d.id));
      return VOCAB_CARDS.filter((c) => clubIds.has(c.deckId));
    }
    if (selectedDeckId === 'all') return VOCAB_CARDS;
    return VOCAB_CARDS.filter((c) => c.deckId === selectedDeckId);
  }, [selectedDeckId, customSubset]);

  const handleGrade = (cardId: string, grade: SrsGrade, confusedWithId?: string) => {
    setSrsStore((prev) => gradeCardSrs(prev, cardId, grade, confusedWithId));
  };

  const handleDeckChange = (id: string) => {
    setCustomSubset(null);
    setSelectedDeckId(id);
  };

  const mistakeCount = useMemo(
    () => VOCAB_CARDS.filter((c) => (srsStore[c.id]?.wrongCount ?? 0) > 0).length,
    [srsStore]
  );

  const functionDecks = DECKS.filter((d) => d.group === 'function');
  const clubDecks = DECKS.filter((d) => d.group === 'club');

  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-900 transition-colors dark:bg-[#0a092d] dark:text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-[#0f0e38]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 px-3 py-1.5 text-sm font-black text-white shadow-xs">
              VocaFlip B2
            </span>
            <div>
              <h1 className="text-base font-extrabold leading-tight sm:text-lg">
                Từ Vựng Thực Chiến Aptis Writing
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                114 từ & cụm từ cốt lõi (Đơn giản ➡️ B2) • Có IPA + Mẹo đọc riêng
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Dual Accent Switch */}
            <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              <button
                onClick={() => setAccent('en-GB')}
                className={`rounded-lg px-2.5 py-1.5 ${
                  accent === 'en-GB' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                🇬🇧 UK (Aptis)
              </button>
              <button
                onClick={() => setAccent('en-US')}
                className={`rounded-lg px-2.5 py-1.5 ${
                  accent === 'en-US' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                🇺🇸 US
              </button>
            </div>

            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-xl border border-slate-200 p-2 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
              title="Đổi chế độ Sáng / Tối Quizlet Navy"
            >
              {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Deck Selector: Function Decks vs Club Topic Decks */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#14133b]">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-300">
                📐 Nhóm 1: Chọn Bộ Từ Theo Chức Năng Bài Viết (Part 2 • 3 • 4)
              </label>
              <select
                value={selectedDeckId.startsWith('fn-') || selectedDeckId === 'all-function' ? selectedDeckId : ''}
                onChange={(e) => e.target.value && handleDeckChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="" disabled>
                  -- Chọn bộ từ chức năng --
                </option>
                {functionDecks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.icon} {d.title}
                  </option>
                ))}
                <option value="all-function">🌟 Tổng hợp cả 6 Bộ Chức Năng Bài Viết</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-300">
                🏛️ Nhóm 2: Chọn Bộ Từ Thực Chiến Theo Chủ Đề Câu Lạc Bộ
              </label>
              <select
                value={selectedDeckId.startsWith('club-') || selectedDeckId === 'all-clubs' || selectedDeckId === 'all' ? selectedDeckId : ''}
                onChange={(e) => e.target.value && handleDeckChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="" disabled>
                  -- Chọn Câu lạc bộ để thực chiến --
                </option>
                {clubDecks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.icon} {d.title}
                  </option>
                ))}
                <option value="all-clubs">🔥 Tổng hợp cả 6 Câu Lạc Bộ Trọng Tâm</option>
                <option value="all">💎 Tất cả 114 Từ Vựng Toàn Diện</option>
              </select>
            </div>
          </div>

          {customSubset && (
            <div className="mt-3 flex items-center justify-between rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800 dark:bg-rose-500/20 dark:text-rose-200">
              <span>🎯 Đang luyện chế độ Diệt gọn {customSubset.length} từ hay sai / đến hạn</span>
              <button
                onClick={() => setCustomSubset(null)}
                className="underline hover:opacity-80"
              >
                Quay lại bộ từ bình thường
              </button>
            </div>
          )}
        </section>

        {/* 6 Mandatory Study Mode Tabs */}
        <nav className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { id: 'flashcards', label: '1. Thẻ ghi nhớ 3D', icon: BookOpen },
            { id: 'quiz', label: '2. Trắc nghiệm bẫy', icon: Brain },
            { id: 'match', label: '3. Ghép tốc độ', icon: Zap },
            { id: 'write', label: '4. Gõ & Chính tả', icon: PenTool },
            { id: 'test', label: '5. Thi tổng hợp', icon: ClipboardCheck },
            {
              id: 'srs',
              label: mistakeCount > 0 ? `6. Từ hay sai (${mistakeCount})` : '6. Ôn tập SRS',
              icon: Repeat,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMode(tab.id as StudyMode)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-extrabold transition-all ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-md'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-800 dark:bg-[#14133b] dark:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Study Mode Render */}
        <section>
          {mode === 'flashcards' && (
            <FlashcardsMode
              cards={activeCards}
              accent={accent}
              srsStore={srsStore}
              onGrade={(id, g) => handleGrade(id, g)}
              onExplore={(card) => setExplorerCard(card)}
            />
          )}

          {mode === 'quiz' && (
            <QuizMode
              cards={activeCards}
              allPool={VOCAB_CARDS}
              accent={accent}
              onGrade={handleGrade}
            />
          )}

          {mode === 'match' && (
            <MatchMode cards={activeCards} deckId={selectedDeckId} accent={accent} />
          )}

          {mode === 'write' && (
            <WriteMode
              cards={activeCards}
              accent={accent}
              onGrade={(id, g) => handleGrade(id, g)}
            />
          )}

          {mode === 'test' && (
            <TestMode cards={activeCards} allPool={VOCAB_CARDS} onGrade={handleGrade} />
          )}

          {mode === 'srs' && (
            <SmartReviewMode
              allCards={VOCAB_CARDS}
              srsStore={srsStore}
              accent={accent}
              onStartTargetedPractice={(subset, targetMode) => {
                setCustomSubset(subset);
                setMode(targetMode);
              }}
            />
          )}
        </section>

        {/* Quick Term List of Current Deck */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#14133b]">
          <h3 className="mb-3 text-sm font-extrabold uppercase text-slate-500 dark:text-slate-400">
            📋 Danh sách {activeCards.length} thuật ngữ trong bộ đang mở (Bấm kính lúp để xem chi tiết)
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {activeCards.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="min-w-[210px]">
                  <span className="font-extrabold text-indigo-600 dark:text-indigo-300">
                    {c.word}
                  </span>{' '}
                  <span className="font-mono text-xs text-slate-400">{c.ipa}</span>
                  <div className="text-xs font-semibold text-amber-600 dark:text-amber-300">
                    🗣️ {c.readTip}
                  </div>
                </div>

                <div className="flex-1 font-semibold text-slate-700 dark:text-slate-200">
                  {c.meaning}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakText(c.word, accent, { rate: 0.94 })}
                    className="rounded-lg bg-slate-100 p-2 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-slate-700"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setExplorerCard(c)}
                    className="rounded-lg bg-violet-100 p-2 text-violet-700 hover:bg-violet-200 dark:bg-violet-500/20 dark:text-violet-200"
                    title="Từ gia đình & Ví dụ"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <WordExplorerModal card={explorerCard} onClose={() => setExplorerCard(null)} />
    </div>
  );
};
