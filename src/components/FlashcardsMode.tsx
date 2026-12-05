import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  Turtle,
  Search,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  AlertTriangle,
} from 'lucide-react';
import { VocabCard } from '../types/vocab';
import { EnglishAccent, FlipAudioMode, speakText } from '../utils/speech';
import { SrsGrade, SrsStoreMap } from '../utils/srsEngine';
import { shuffleArray } from '../utils/quizGenerator';

interface Props {
  cards: VocabCard[];
  accent: EnglishAccent;
  srsStore: SrsStoreMap;
  onGrade: (cardId: string, grade: SrsGrade) => void;
  onExplore: (card: VocabCard) => void;
}

export const FlashcardsMode: React.FC<Props> = ({
  cards,
  accent,
  srsStore,
  onGrade,
  onExplore,
}) => {
  const [deck, setDeck] = useState<VocabCard[]>(cards);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showIpaAndTip, setShowIpaAndTip] = useState(true);
  const [flipAudio, setFlipAudio] = useState<FlipAudioMode>('both-en-vi');
  const [fourBtnMode, setFourBtnMode] = useState(false);

  useEffect(() => {
    setDeck(cards);
    setIdx(0);
    setFlipped(false);
  }, [cards]);

  const current = deck[idx];

  // Auto audio on card change / flip
  useEffect(() => {
    if (!current || flipAudio === 'off') return;
    if (!flipped) {
      speakText(current.word, accent, { rate: 0.94 });
    } else if (flipAudio === 'both-en-vi') {
      speakText(current.meaning.replace(/\[.*?\]/g, ''), 'vi-VN', { rate: 1.05 });
    } else if (flipAudio === 'both-en-repeat') {
      speakText(current.word, accent, { rate: 0.94 });
    }
  }, [idx, flipped, current, accent, flipAudio]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setFlipped(false);
        setIdx((i) => (i + 1) % deck.length);
      } else if (e.code === 'ArrowLeft') {
        setFlipped(false);
        setIdx((i) => (i - 1 + deck.length) % deck.length);
      } else if (e.key.toLowerCase() === 'w' && current) {
        onExplore(current);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [deck.length, current, onExplore]);

  if (!current) {
    return <div className="p-8 text-center text-slate-500">Không có thẻ nào trong bộ này.</div>;
  }

  const record = srsStore[current.id];

  const handleGradeClick = (grade: SrsGrade) => {
    onGrade(current.id, grade);
    setFlipped(false);
    setIdx((i) => (i + 1) % deck.length);
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Top Toolbar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs dark:border-slate-800 dark:bg-[#14133b]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowIpaAndTip((s) => !s)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {showIpaAndTip ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {showIpaAndTip ? 'Đang hiện IPA & Mẹo đọc' : 'Đã ẩn IPA (Tự đọc)'}
          </button>

          <button
            onClick={() => {
              setDeck(shuffleArray(deck));
              setIdx(0);
              setFlipped(false);
            }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Shuffle className="h-3.5 w-3.5" /> Trộn thẻ
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500 dark:text-slate-400">Âm thanh lật:</span>
          <select
            value={flipAudio}
            onChange={(e) => setFlipAudio(e.target.value as FlipAudioMode)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="both-en-vi">Mặt trước Anh • Lật đọc Việt</option>
            <option value="both-en-repeat">Mặt trước Anh • Lật lặp lại Anh</option>
            <option value="front-only">Chỉ đọc Tiếng Anh mặt trước</option>
            <option value="off">Tắt tự động đọc</option>
          </select>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <div
          onClick={() => setFlipped((f) => !f)}
          className={`transform-style-3d relative min-h-[340px] w-full cursor-pointer transition-transform duration-500 ${
            flipped ? 'rotate-x-180' : ''
          }`}
        >
          {/* FRONT FACE */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-indigo-200 bg-white p-7 shadow-lg dark:border-indigo-500/40 dark:bg-[#171645]">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-700 dark:bg-indigo-500/25 dark:text-indigo-200">
                {current.pos}
              </span>
              <div className="flex items-center gap-2">
                {record && (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                    Hộp nhớ {record.box}/5
                  </span>
                )}
                <span className="text-xs font-bold text-slate-400">
                  {idx + 1} / {deck.length}
                </span>
              </div>
            </div>

            <div className="my-auto text-center">
              <div className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {current.word}
              </div>

              {showIpaAndTip && (
                <div className="mt-3 space-y-2">
                  <div className="font-mono text-lg font-bold text-indigo-600 dark:text-indigo-300">
                    {current.ipa}
                  </div>
                  <div className="mx-auto inline-block max-w-lg rounded-xl border border-amber-300/60 bg-amber-50 px-4 py-1.5 text-sm font-bold text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-200">
                    🗣️ Mẹo đọc: {current.readTip}
                  </div>
                </div>
              )}
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-2">
                <button
                  onClick={() => speakText(current.word, accent, { rate: 0.94 })}
                  className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  <Volume2 className="h-4 w-4" /> 🔊 Chuẩn
                </button>
                <button
                  onClick={() => speakText(current.word, accent, { rate: 0.62 })}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
                >
                  <Turtle className="h-4 w-4" /> 🐢 Chậm
                </button>
              </div>

              <button
                onClick={() => onExplore(current)}
                className="flex items-center gap-1.5 rounded-lg bg-violet-100 px-3 py-1.5 text-xs font-bold text-violet-700 hover:bg-violet-200 dark:bg-violet-500/20 dark:text-violet-200"
              >
                <Search className="h-3.5 w-3.5" /> 🔍 Từ gia đình & Ví dụ (W)
              </button>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="backface-hidden rotate-x-180 absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-emerald-400 bg-emerald-50/40 p-7 shadow-lg dark:border-emerald-500/50 dark:bg-[#13293d]">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200">
                NGHĨA TIẾNG VIỆT & CÂU APTIS WRITING
              </span>
              <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-300">
                {current.word} {current.ipa}
              </span>
            </div>

            <div className="my-auto text-center">
              <div className="text-2xl font-extrabold text-emerald-700 sm:text-3xl dark:text-emerald-300">
                {current.meaning}
              </div>

              <div className="mx-auto mt-4 max-w-xl rounded-xl border border-slate-200 bg-white/90 p-3.5 text-left shadow-xs dark:border-slate-700 dark:bg-slate-900/70">
                <div className="text-xs font-bold uppercase text-slate-400">
                  Ví dụ lắp vào bài Writing:
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  “{current.example}”
                </p>
              </div>

              {current.spellingTrap && (
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-500/20 dark:text-rose-200">
                  <AlertTriangle className="h-3.5 w-3.5" /> Lưu ý viết: {current.spellingTrap}
                </div>
              )}
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-200/60 pt-3 dark:border-slate-700"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => speakText(current.example, accent, { rate: 0.9 })}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe câu ví dụ
              </button>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Nhấn phím Space hoặc click để lật lại
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grading & Navigation Controls */}
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#14133b]">
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              setFlipped(false);
              setIdx((i) => (i - 1 + deck.length) % deck.length);
            }}
            className="flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" /> Trước
          </button>

          <button
            onClick={() => setFourBtnMode((m) => !m)}
            className="text-xs font-bold text-indigo-600 underline dark:text-indigo-300"
          >
            {fourBtnMode ? 'Đổi về 2 nút Quizlet đơn giản' : 'Bật 4 nút chấm trí nhớ SRS'}
          </button>

          <button
            onClick={() => {
              setFlipped(false);
              setIdx((i) => (i + 1) % deck.length);
            }}
            className="flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Tiếp <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {!fourBtnMode ? (
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleGradeClick('again')}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-amber-400 bg-amber-50 py-2.5 text-sm font-extrabold text-amber-800 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-200"
            >
              <RotateCcw className="h-4 w-4" /> Chưa thuộc (Ôn lại sau)
            </button>
            <button
              onClick={() => handleGradeClick('good')}
              className="flex items-center justify-center gap-2 rounded-xl border-2 border-emerald-500 bg-emerald-500 py-2.5 text-sm font-extrabold text-white hover:bg-emerald-600"
            >
              <CheckCircle2 className="h-4 w-4" /> Đã thuộc lòng!
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => handleGradeClick('again')}
              className="rounded-xl bg-rose-600 py-2 text-xs font-extrabold text-white hover:bg-rose-700"
            >
              Quên (10p)
            </button>
            <button
              onClick={() => handleGradeClick('hard')}
              className="rounded-xl bg-amber-500 py-2 text-xs font-extrabold text-white hover:bg-amber-600"
            >
              Hơi khó (12h)
            </button>
            <button
              onClick={() => handleGradeClick('good')}
              className="rounded-xl bg-emerald-600 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
            >
              Nhớ (1–3 ngày)
            </button>
            <button
              onClick={() => handleGradeClick('easy')}
              className="rounded-xl bg-indigo-600 py-2 text-xs font-extrabold text-white hover:bg-indigo-700"
            >
              Rất thuộc (7d+)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
