import { useState, useEffect, ChangeEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Mail,
  RotateCw,
  Send,
  Upload,
} from 'lucide-react';
import { WaxSealId } from '../types/greeting';
import { DEFAULT_PHOTO_MEMORIES, MemoryPhotoEntry } from '../data/greetings';
import { WaxSealIcon } from './WaxSealIcon';
import { playSealSnapAndPaperSlide } from '../utils/chimes';

interface ClosedCardSwapProps {
  recipientName: string;
  seal: WaxSealId;
  signature: string;
  isBypassAllowed: boolean;
  allowPhotoMemory: boolean;
  memories?: MemoryPhotoEntry[];
  onReopenLetter: () => void;
  onReturnToEntry: () => void;
}

const CONTACT_EMAIL = 'kentivan63@gmail.com';
const GITHUB_URL = 'https://github.com/kentivan63-art';
const FACEBOOK_URL = 'https://www.facebook.com/kentivan.lubas';

export function ClosedCardSwap({
  recipientName,
  seal,
  signature,
  isBypassAllowed,
  allowPhotoMemory,
  memories: providedMemories,
  onReopenLetter,
  onReturnToEntry,
}: ClosedCardSwapProps) {
  const baseMemories =
    providedMemories && providedMemories.length > 0
      ? providedMemories
      : DEFAULT_PHOTO_MEMORIES;

  const [activeCard, setActiveCard] = useState<'farewell' | 'connect' | 'memory'>('farewell');
  const [noteText, setNoteText] = useState('');
  const [emailTriggered, setEmailTriggered] = useState(false);

  // Interactive Photo Memory Flip Card state
  const [memories, setMemories] = useState<MemoryPhotoEntry[]>(baseMemories);
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [isPhotoFlipped, setIsPhotoFlipped] = useState(false);
  const [customUrl, setCustomUrl] = useState<string | null>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMemories(baseMemories);
    setMemoryIndex(0);
    setIsPhotoFlipped(false);
  }, [baseMemories]);

  useEffect(() => {
    if (!allowPhotoMemory && activeCard === 'memory') {
      setIsPhotoFlipped(false);
      setActiveCard('connect');
    }
  }, [allowPhotoMemory, activeCard]);

  useEffect(() => {
    return () => {
      if (customUrl) {
        URL.revokeObjectURL(customUrl);
      }
    };
  }, [customUrl]);

  const handleSwapCard = (target: 'farewell' | 'connect' | 'memory') => {
    if (target === 'memory' && !allowPhotoMemory) return;
    playSealSnapAndPaperSlide({ paperRustle: true, warmChime: false });
    if (target !== 'memory') {
      setIsPhotoFlipped(false);
    }
    setActiveCard(target);
  };

  const handleFlipPhoto = () => {
    playSealSnapAndPaperSlide({ paperRustle: true, warmChime: false });
    setIsPhotoFlipped((prev) => !prev);
  };

  const handleStepMemory = (delta: number) => {
    playSealSnapAndPaperSlide({ paperRustle: true, warmChime: false });
    setIsPhotoFlipped(false);
    setMemoryIndex((prev) => (prev + delta + memories.length) % memories.length);
  };

  const handleUploadPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customUrl) {
      URL.revokeObjectURL(customUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setCustomUrl(nextUrl);

    const customEntry: MemoryPhotoEntry = {
      id: 'custom-memory',
      src: nextUrl,
      title: 'Your Uploaded Memory',
      dateLabel: `For ${recipientName}`,
      backMessage:
        'A personal snapshot tucked alongside your Christmas letter—tap again to flip back to your photo.',
    };

    setMemories((prev) => {
      const withoutOldCustom = prev.filter((item) => item.id !== 'custom-memory');
      return [customEntry, ...withoutOldCustom];
    });
    setMemoryIndex(0);
    setIsPhotoFlipped(false);
    playSealSnapAndPaperSlide({ paperRustle: true, warmChime: true });
  };

  const mailtoSubject = encodeURIComponent(
    `Christmas Letter Note from ${recipientName}`
  );
  const mailtoBody = encodeURIComponent(
    noteText.trim()
      ? `${noteText.trim()}\n\n— Sent from ${recipientName} after reading your Christmas letter`
      : `Hi Kent,\n\nI just finished reading my Christmas letter!\n\n— ${recipientName}`
  );
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const currentMemory = memories[memoryIndex] ?? memories[0];
  const swapTransition = prefersReducedMotion
    ? { duration: 0.15 }
    : { duration: 0.44, ease: [0.22, 1, 0.36, 1] as const };

  const getStackMotion = (cardId: 'farewell' | 'connect' | 'memory') => {
    if (activeCard === cardId) {
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 };
    }
    const offset = cardId === 'memory' ? 12 : 8;
    return { x: offset, y: 6, scale: 0.975, rotate: 1.5, opacity: 0.92 };
  };

  const getZIndex = (cardId: 'farewell' | 'connect' | 'memory') => {
    if (activeCard === cardId) return 30;
    if (cardId === 'connect') return 20;
    return 10;
  };

  return (
    <div className="relative mt-4 sm:mt-5 w-full max-w-md pr-2.5 sm:pr-3 pb-2 grid">
      {/* CARD 1: Sealed Farewell Card */}
      <motion.div
        initial={false}
        animate={getStackMotion('farewell')}
        transition={swapTransition}
        style={{ zIndex: getZIndex('farewell') }}
        aria-hidden={activeCard !== 'farewell'}
        className={`col-start-1 row-start-1 relative w-full rounded-[22px] sm:rounded-[26px] bg-[#FCE3C8] text-[#231814] p-5 sm:p-6 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] border border-[#E4C29B]/65 flex flex-col items-center justify-center text-center overflow-hidden will-change-transform ${
          activeCard === 'farewell' ? '' : 'pointer-events-none select-none'
        }`}
      >
        {activeCard !== 'farewell' && (
          <div aria-hidden="true" className="absolute inset-0 bg-[#DFB88E]/45 z-30 pointer-events-none" />
        )}

        <CornerPeelArrowButton
          direction="next"
          label="Leave an optional note or view links"
          tabIndex={activeCard === 'farewell' ? 0 : -1}
          onClick={() => handleSwapCard('connect')}
        />

        <div className="mb-3.5">
          <WaxSealIcon seal={seal} size="sm" className="!w-10 !h-10" />
        </div>

        <p className="font-display text-lg sm:text-xl font-semibold text-[#231814] [text-wrap:balance] px-4">
          Your letter has been gently tucked away.
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-[#4E382D]">
          Thank you for taking a quiet moment to read what was written for you. May the peace, warmth, and light of this season stay with your heart long after tonight.
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <button
            type="button"
            tabIndex={activeCard === 'farewell' ? 0 : -1}
            onClick={onReopenLetter}
            className="min-h-[44px] px-3 py-1.5 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#9E2219] hover:text-[#7A1710] underline underline-offset-4 decoration-[#9E2219]/45 hover:decoration-[#7A1710] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go back to your letter</span>
          </button>

          {isBypassAllowed && (
            <button
              type="button"
              tabIndex={activeCard === 'farewell' ? 0 : -1}
              onClick={onReturnToEntry}
              className="min-h-[44px] px-3 py-1.5 inline-flex items-center justify-center text-sm font-medium text-[#63483A] hover:text-[#231814] underline underline-offset-4 decoration-[#63483A]/40 hover:decoration-[#231814] transition-colors whitespace-nowrap cursor-pointer"
            >
              Back to first page
            </button>
          )}
        </div>

        <div className="mt-5 pt-4 w-full border-t border-[#E4C5A3] flex items-center justify-between gap-2 text-xs font-medium text-[#735342]">
          <span className="truncate">
            Opened once in your name · {signature}
          </span>
          <button
            type="button"
            tabIndex={activeCard === 'farewell' ? 0 : -1}
            onClick={() => handleSwapCard('connect')}
            className="shrink-0 text-[#9E2219] hover:text-[#7A1710] font-semibold transition-colors cursor-pointer"
          >
            Leave a note →
          </button>
        </div>
      </motion.div>

      {/* CARD 2: Optional Feedback + Kent's Social Links + Photo Memory Flip Card Option */}
      <motion.div
        initial={false}
        animate={getStackMotion('connect')}
        transition={swapTransition}
        style={{ zIndex: getZIndex('connect') }}
        aria-hidden={activeCard !== 'connect'}
        className={`col-start-1 row-start-1 relative w-full rounded-[22px] sm:rounded-[26px] bg-[#FCE3C8] text-[#231814] p-5 sm:p-6 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] border border-[#E4C29B]/65 flex flex-col items-stretch justify-between text-left overflow-hidden will-change-transform ${
          activeCard === 'connect' ? '' : 'pointer-events-none select-none'
        }`}
      >
        {activeCard !== 'connect' && (
          <div aria-hidden="true" className="absolute inset-0 bg-[#DFB88E]/45 z-30 pointer-events-none" />
        )}

        <CornerPeelArrowButton
          direction="back"
          label="Flip back to sealed farewell card"
          tabIndex={activeCard === 'connect' ? 0 : -1}
          onClick={() => handleSwapCard('farewell')}
        />

        <div>
          <div className="pr-10">
            <p className="text-xs font-semibold text-[#9E2219]">
              Optional Note · Stay Connected
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#231814] mt-0.5 [text-wrap:balance]">
              Share a quick thought or greeting
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#594034]">
              {allowPhotoMemory
                ? 'Leave an optional note about me, explore a holiday photo memory, or reach out anytime.'
                : 'Leave an optional note about me, or reach out anytime using the links below.'}
            </p>
          </div>

          <div className="mt-3">
            <label htmlFor="optional-feedback-note" className="sr-only">
              Optional message or feedback for Kent Ivan
            </label>
            <textarea
              id="optional-feedback-note"
              rows={2}
              maxLength={450}
              tabIndex={activeCard === 'connect' ? 0 : -1}
              value={noteText}
              onChange={(e) => {
                setNoteText(e.target.value);
                if (emailTriggered) setEmailTriggered(false);
              }}
              placeholder="Write an optional note or feedback about me..."
              className="w-full rounded-2xl bg-[#FFF6EB] border border-[#DCBA94] px-3.5 py-2 text-sm text-[#231814] placeholder:text-[#9A7A68] focus:outline-none focus:ring-2 focus:ring-[#9E2219]/30 resize-none transition-shadow"
            />

            <div className="mt-2 flex items-center justify-between gap-3">
              <a
                href={mailtoHref}
                tabIndex={activeCard === 'connect' ? 0 : -1}
                onClick={() => setEmailTriggered(true)}
                className="min-h-[44px] px-4 py-2 rounded-full bg-[#9E2219] hover:bg-[#821B14] text-[#FFFDF9] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send via Email</span>
              </a>

              {emailTriggered && (
                <span className="text-xs font-medium text-[#0F5B37]">
                  Opening email draft…
                </span>
              )}
            </div>
          </div>

          {/* Kent's Social Links + Interactive Photo Memory Flip Card Option */}
          <div className="mt-3.5 pt-3 border-t border-[#E4C5A3] grid grid-cols-1 gap-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              tabIndex={activeCard === 'connect' ? 0 : -1}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFF6EB]/85 hover:bg-[#FFFDF9] border border-[#E4C5A3] flex items-center justify-between gap-2.5 text-xs sm:text-sm text-[#231814] transition-colors group"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#9E2219] shrink-0" />
                <span className="font-medium truncate">{CONTACT_EMAIL}</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8A6957] group-hover:text-[#231814] shrink-0 transition-colors" />
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={activeCard === 'connect' ? 0 : -1}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFF6EB]/85 hover:bg-[#FFFDF9] border border-[#E4C5A3] flex items-center justify-between gap-2 text-xs sm:text-sm text-[#231814] transition-colors group"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="w-4 h-4 text-[#231814] shrink-0"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span className="font-medium truncate">GitHub</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A6957] group-hover:text-[#231814] shrink-0 transition-colors" />
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={activeCard === 'connect' ? 0 : -1}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFF6EB]/85 hover:bg-[#FFFDF9] border border-[#E4C5A3] flex items-center justify-between gap-2 text-xs sm:text-sm text-[#231814] transition-colors group"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="w-4 h-4 text-[#1877F2] shrink-0"
                    fill="currentColor"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span className="font-medium truncate">Facebook</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A6957] group-hover:text-[#231814] shrink-0 transition-colors" />
              </a>
            </div>

            {allowPhotoMemory && (
              <button
                type="button"
                tabIndex={activeCard === 'connect' ? 0 : -1}
                onClick={() => handleSwapCard('memory')}
                className="min-h-[46px] px-3.5 py-2 rounded-xl bg-[#F5D3AE]/75 hover:bg-[#F3C89A] border border-[#DCBA94] text-[#231814] flex items-center justify-between gap-2.5 text-xs sm:text-sm transition-colors group cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Images className="w-4 h-4 text-[#0F5B37] shrink-0" />
                  <span className="font-semibold truncate">Photo Memory Flip Card</span>
                </span>
                <span className="text-xs font-semibold text-[#9E2219] shrink-0 group-hover:translate-x-0.5 transition-transform">
                  Open →
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#E4C5A3] flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            tabIndex={activeCard === 'connect' ? 0 : -1}
            onClick={() => handleSwapCard('farewell')}
            className="inline-flex items-center gap-1 font-semibold text-[#9E2219] hover:text-[#7A1710] cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to farewell card</span>
          </button>

          <button
            type="button"
            tabIndex={activeCard === 'connect' ? 0 : -1}
            onClick={onReopenLetter}
            className="font-medium text-[#63483A] hover:text-[#231814] underline underline-offset-4 decoration-[#63483A]/40 cursor-pointer py-1"
          >
            Read letter again
          </button>
        </div>
      </motion.div>

      {/* CARD 3: Interactive 3D Photo Memory Flip Card (dedicated letters only) */}
      {allowPhotoMemory && (
        <motion.div
          initial={false}
          animate={getStackMotion('memory')}
          transition={swapTransition}
          style={{ zIndex: getZIndex('memory') }}
          aria-hidden={activeCard !== 'memory'}
          className={`col-start-1 row-start-1 relative w-full rounded-[22px] sm:rounded-[26px] bg-[#FCE3C8] text-[#231814] p-5 sm:p-6 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] border border-[#E4C29B]/65 flex flex-col items-stretch justify-between text-left overflow-hidden will-change-transform ${
            activeCard === 'memory' ? '' : 'pointer-events-none select-none'
          }`}
        >
          {activeCard !== 'memory' && (
            <div aria-hidden="true" className="absolute inset-0 bg-[#DFB88E]/45 z-30 pointer-events-none" />
          )}

        <CornerPeelArrowButton
          direction="back"
          label="Return to note and links card"
          tabIndex={activeCard === 'memory' ? 0 : -1}
          onClick={() => handleSwapCard('connect')}
        />

        <div>
          <div className="pr-10 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#0F5B37]">
                Holiday Keepsake · {memoryIndex + 1} of {memories.length}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#231814] mt-0.5">
                Photo Memory Card
              </h3>
            </div>
          </div>

          {/* 3D Interactive Polaroid Flip Container */}
          <div className="mt-3 perspective-[1000px]">
            <button
              type="button"
              tabIndex={activeCard === 'memory' ? 0 : -1}
              onClick={handleFlipPhoto}
              aria-pressed={isPhotoFlipped}
              aria-label={
                isPhotoFlipped
                  ? 'Flip memory card back to photo front'
                  : 'Flip photo memory card to read message on the back'
              }
              className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2219] rounded-2xl"
            >
              <motion.div
                animate={{ rotateY: isPhotoFlipped ? 180 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.15 }
                    : { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
                }
                className="relative w-full h-[228px] sm:h-[240px] transform-3d will-change-transform"
              >
                {/* Polaroid Front (Photo + Caption) */}
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-[#FFFDF9] p-2.5 pb-3 shadow-[0_10px_24px_-8px_rgba(68,39,22,0.28)] border border-[#E4C5A3] flex flex-col">
                  <div className="relative w-full flex-1 min-h-0 rounded-xl overflow-hidden bg-[#271912]">
                    <img
                      src={currentMemory.src}
                      alt={currentMemory.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/45 to-transparent"
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium text-white">
                      <RotateCw className="w-3 h-3" />
                      <span>Tap to flip</span>
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 px-1">
                    <span className="font-display text-sm font-semibold text-[#231814] truncate">
                      {currentMemory.title}
                    </span>
                    <span className="text-[11px] font-medium text-[#735342] shrink-0">
                      {currentMemory.dateLabel}
                    </span>
                  </div>
                </div>

                {/* Polaroid Back (Handwritten Memory Note) */}
                <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] rounded-2xl bg-[#FFF7EC] p-4 sm:p-5 shadow-[0_10px_24px_-8px_rgba(68,39,22,0.28)] border border-[#DCBA94] flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#9E2219]">
                      {currentMemory.dateLabel} · For {recipientName}
                    </span>
                    <WaxSealIcon seal={seal} size="sm" className="!w-7 !h-7" />
                  </div>

                  <p className="font-display text-sm sm:text-base leading-relaxed text-[#2F211B] italic">
                    “{currentMemory.backMessage}”
                  </p>

                  <div className="pt-2.5 border-t border-[#E6C9A8] flex items-center justify-between text-xs text-[#63483A]">
                    <span className="font-medium">— {signature}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#9E2219]">
                      <RotateCw className="w-3 h-3" />
                      <span>Tap to flip</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </button>
          </div>

          {/* Carousel Controls + Optional Local Photo Upload */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                tabIndex={activeCard === 'memory' ? 0 : -1}
                onClick={() => handleStepMemory(-1)}
                aria-label="Previous photo memory"
                className="min-h-[44px] min-w-[44px] rounded-xl bg-[#FFF6EB] hover:bg-[#FFFDF9] border border-[#E4C5A3] inline-flex items-center justify-center text-[#231814] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                tabIndex={activeCard === 'memory' ? 0 : -1}
                onClick={() => handleStepMemory(1)}
                aria-label="Next photo memory"
                className="min-h-[44px] min-w-[44px] rounded-xl bg-[#FFF6EB] hover:bg-[#FFFDF9] border border-[#E4C5A3] inline-flex items-center justify-center text-[#231814] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <label
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFF6EB] hover:bg-[#FFFDF9] border border-[#E4C5A3] text-xs font-semibold text-[#4E382D] hover:text-[#231814] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#9E2219]" />
              <span>Add your photo</span>
              <input
                type="file"
                accept="image/*"
                tabIndex={activeCard === 'memory' ? 0 : -1}
                onChange={handleUploadPhoto}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#E4C5A3] flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            tabIndex={activeCard === 'memory' ? 0 : -1}
            onClick={() => handleSwapCard('connect')}
            className="inline-flex items-center gap-1 font-semibold text-[#9E2219] hover:text-[#7A1710] cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to note & links</span>
          </button>

          <button
            type="button"
            tabIndex={activeCard === 'memory' ? 0 : -1}
            onClick={onReopenLetter}
            className="font-medium text-[#63483A] hover:text-[#231814] underline underline-offset-4 decoration-[#63483A]/40 cursor-pointer py-1"
          >
            Read letter again
          </button>
        </div>
        </motion.div>
      )}

      {/* Clickable right peeking strip to swap forward smoothly */}
      <button
        type="button"
        onClick={() =>
          handleSwapCard(
            activeCard === 'farewell'
              ? 'connect'
              : activeCard === 'connect' && allowPhotoMemory
              ? 'memory'
              : 'farewell'
          )
        }
        aria-label="Swap cards"
        className="absolute top-6 bottom-4 right-0 w-3 z-35 cursor-pointer bg-transparent focus:outline-none"
      />
    </div>
  );
}

function CornerPeelArrowButton({
  direction,
  label,
  tabIndex,
  onClick,
}: {
  direction: 'next' | 'back';
  label: string;
  tabIndex?: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={onClick}
      aria-label={label}
      title={label}
      className="group absolute top-0 right-0 z-20 w-12 h-12 flex items-start justify-end cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2219] rounded-bl-2xl"
    >
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className="w-12 h-12 drop-shadow-[-2px_3px_4px_rgba(68,39,22,0.22)] transition-transform duration-200 origin-top-right group-hover:scale-110"
      >
        <defs>
          <linearGradient id={`peelUnderside-${direction}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D3AE" />
            <stop offset="100%" stopColor="#D7A777" />
          </linearGradient>
        </defs>
        <polygon points="8,0 48,0 48,40" fill="#2A1D17" fillOpacity="0.88" />
        <path
          d="M8 0 L8 28 Q8 40 20 40 L48 40 Z"
          fill={`url(#peelUnderside-${direction})`}
          stroke="#C79667"
          strokeWidth="0.9"
        />
        {direction === 'next' ? (
          <path
            d="M17 26 C18 20 22 17 28 17 M25 14 L29 17 L25 20.5"
            fill="none"
            stroke="#7A1710"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M29 26 C28 20 24 17 18 17 M21 14 L17 17 L21 20.5"
            fill="none"
            stroke="#7A1710"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
