import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, Heart, Bell, Flame, Sparkles, Check } from 'lucide-react';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { BokehTreePanel } from './components/BokehTreePanel';
import { HangingGarlandOrnaments } from './components/HangingGarlandOrnaments';
import { GiftRibbonUnwrap } from './components/GiftRibbonUnwrap';
import { WaxSealMeltReveal } from './components/WaxSealMeltReveal';
import { WaxSealIcon } from './components/WaxSealIcon';
import { ClosedCardSwap } from './components/ClosedCardSwap';
import { CracklingFireplace } from './components/CracklingFireplace';
import {
  formatVisitorName,
  resolveGreetingForVisitor,
  DedicatedMessageEntry,
} from './data/greetings';
import {
  startGentleLullaby,
  stopGentleLullaby,
  startFireplaceSound,
  stopFireplaceSound,
  playUnwrapChime,
  playSealSnapAndPaperSlide,
  playBrassBell,
  playWarmSparkle,
} from './utils/chimes';

interface FloatingSpark {
  id: number;
  x: number;
  delay: number;
}

type RevealStage = 'entry' | 'ribbon' | 'melting' | 'opened' | 'closed';

interface OpenedGreeting {
  name: string;
  message: DedicatedMessageEntry;
  isDedicated: boolean;
}

const VISIT_STORAGE_KEY = 'christmas_dedicated_visit_v2';
const BYPASS_RECIPIENT_NAMES = new Set([
  'kent ivan',
  'kent ivan b lubas',
  'kent ivan lubas',
]);

function isBypassRecipient(rawName: string): boolean {
  const normalized = rawName
    .replace(/\./g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
  return BYPASS_RECIPIENT_NAMES.has(normalized);
}

function getInitialVisitState(): { stage: RevealStage; greeting: OpenedGreeting | null } {
  if (typeof window === 'undefined') {
    return { stage: 'entry', greeting: null };
  }
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === 'kent') {
      window.localStorage.removeItem(VISIT_STORAGE_KEY);
      window.localStorage.removeItem('christmas_dedicated_visit_v1');
      params.delete('reset');
      const cleanedSearch = params.toString();
      const nextUrl = `${window.location.pathname}${cleanedSearch ? `?${cleanedSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
      return { stage: 'entry', greeting: null };
    }

    const raw = window.localStorage.getItem(VISIT_STORAGE_KEY);
    if (!raw) return { stage: 'entry', greeting: null };
    const parsed = JSON.parse(raw) as { name?: string; status?: string };
    if (
      typeof parsed?.name === 'string' &&
      parsed.name.trim() &&
      !isBypassRecipient(parsed.name) &&
      (parsed.status === 'opened' || parsed.status === 'closed')
    ) {
      const resolved = resolveGreetingForVisitor(parsed.name);
      return {
        stage: parsed.status,
        greeting: {
          name: formatVisitorName(parsed.name),
          message: resolved.message,
          isDedicated: resolved.isDedicated,
        },
      };
    }
  } catch {
    // Ignore storage read errors and fall back to entry view
  }
  return { stage: 'entry', greeting: null };
}

function saveVisitState(name: string, status: 'opened' | 'closed'): void {
  if (typeof window === 'undefined' || isBypassRecipient(name)) return;
  try {
    window.localStorage.setItem(VISIT_STORAGE_KEY, JSON.stringify({ name, status }));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function clearVisitState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(VISIT_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export default function App() {
  const [initialVisit] = useState(getInitialVisitState);
  const [nameInput, setNameInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [revealStage, setRevealStage] = useState<RevealStage>(initialVisit.stage);
  const [openedGreeting, setOpenedGreeting] = useState<OpenedGreeting | null>(initialVisit.greeting);

  const [snowIntensity, setSnowIntensity] = useState<'gentle' | 'flurry'>('gentle');
  const [flurryBoost, setFlurryBoost] = useState(false);

  // Mini interactive animations inside the opened greeting
  const [loveCount, setLoveCount] = useState(0);
  const [floatingSparks, setFloatingSparks] = useState<FloatingSpark[]>([]);
  const [bellRinging, setBellRinging] = useState(false);
  const [candleLit, setCandleLit] = useState(true);
  const [fireplaceOn, setFireplaceOn] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const ribbonTimerRef = useRef<number | null>(null);
  const meltTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const clearRevealTimers = () => {
    if (ribbonTimerRef.current !== null) {
      window.clearTimeout(ribbonTimerRef.current);
      ribbonTimerRef.current = null;
    }
    if (meltTimerRef.current !== null) {
      window.clearTimeout(meltTimerRef.current);
      meltTimerRef.current = null;
    }
  };

  // Gently fade in Brahms' Lullaby on first tap, click, or keystroke
  useEffect(() => {
    const handleFirstInteraction = () => {
      startGentleLullaby();
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      stopGentleLullaby();
      stopFireplaceSound();
      clearRevealTimers();
    };
  }, []);

  const triggerFlurry = () => {
    setFlurryBoost(true);
    setSnowIntensity('flurry');
    setTimeout(() => {
      setFlurryBoost(false);
      setSnowIntensity('gentle');
    }, 4800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    startGentleLullaby();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setErrorMsg('Please enter your name to open your Christmas message.');
      inputRef.current?.focus();
      return;
    }

    const resolved = resolveGreetingForVisitor(trimmed);

    setErrorMsg('');
    const formatted = formatVisitorName(trimmed);
    setOpenedGreeting({
      name: formatted,
      message: resolved.message,
      isDedicated: resolved.isDedicated,
    });
    if (isBypassRecipient(trimmed)) {
      clearVisitState();
    } else {
      saveVisitState(formatted, 'opened');
    }
    setLoveCount(0);
    setCandleLit(true);
    clearRevealTimers();
    playUnwrapChime();
    triggerFlurry();
    setRevealStage('ribbon');
  };

  const handleStartRibbonUnwrap = () => {
    clearRevealTimers();
    playSealSnapAndPaperSlide({ paperRustle: true, warmChime: false });
    triggerFlurry();

    if (prefersReducedMotion) {
      ribbonTimerRef.current = window.setTimeout(() => {
        playSealSnapAndPaperSlide({ paperRustle: true, warmChime: true });
        setRevealStage('opened');
        ribbonTimerRef.current = null;
      }, 280);
      return;
    }

    ribbonTimerRef.current = window.setTimeout(() => {
      setRevealStage('melting');
      ribbonTimerRef.current = null;
      meltTimerRef.current = window.setTimeout(() => {
        playSealSnapAndPaperSlide({ paperRustle: true, warmChime: true });
        setRevealStage('opened');
        meltTimerRef.current = null;
      }, 2650);
    }, 1180);
  };

  const handleExitLetter = () => {
    clearRevealTimers();
    stopFireplaceSound();
    setFireplaceOn(false);
    playWarmSparkle();
    if (openedGreeting) {
      if (isBypassRecipient(openedGreeting.name)) {
        clearVisitState();
      } else {
        saveVisitState(openedGreeting.name, 'closed');
      }
    }
    setRevealStage('closed');
  };

  const handleReopenLetter = () => {
    if (!openedGreeting) return;
    if (isBypassRecipient(openedGreeting.name)) {
      clearVisitState();
    } else {
      saveVisitState(openedGreeting.name, 'opened');
    }
    playSealSnapAndPaperSlide({ paperRustle: true, warmChime: false });
    setRevealStage('opened');
  };

  const handleReturnToEntry = () => {
    if (!openedGreeting || !isBypassRecipient(openedGreeting.name)) return;
    clearVisitState();
    stopFireplaceSound();
    setFireplaceOn(false);
    setOpenedGreeting(null);
    setNameInput('');
    setErrorMsg('');
    setRevealStage('entry');
  };

  const handleSendLove = () => {
    setLoveCount((prev) => prev + 1);
    playWarmSparkle();
    triggerFlurry();
    const batch = Array.from({ length: 7 }, (_, idx) => ({
      id: Date.now() + idx,
      x: (idx - 3) * 26 + ((idx % 2) * 8 - 4),
      delay: idx * 0.05,
    }));
    setFloatingSparks(batch);
    setTimeout(() => setFloatingSparks([]), 1500);
  };

  const handleRingBell = () => {
    setBellRinging(false);
    requestAnimationFrame(() => setBellRinging(true));
    playBrassBell();
    setTimeout(() => setBellRinging(false), 1100);
  };

  const handleToggleCandle = () => {
    setCandleLit((prev) => {
      const next = !prev;
      if (next) playWarmSparkle();
      return next;
    });
  };

  const handleToggleFireplace = () => {
    setFireplaceOn((prev) => {
      const next = !prev;
      if (next) {
        startFireplaceSound();
      } else {
        stopFireplaceSound();
      }
      return next;
    });
  };

  const handleTreeSparkle = () => {
    playWarmSparkle();
    triggerFlurry();
  };

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(ellipse_at_top,_#5C3518_0%,_#271912_52%,_#150D09_100%)] text-[#FFFDF9] relative flex flex-col items-center px-3 py-4 sm:p-6 lg:p-10 overflow-x-clip">
      {/* Global peaceful snowfall layer (always gentle, zero toggles) */}
      <SnowfallOverlay intensity={snowIntensity} />

      <main className="relative z-20 w-full max-w-5xl my-auto">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[26px] sm:rounded-[32px] bg-[#211814] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.72)] ring-1 ring-white/12 px-4 pb-5 pt-2 sm:px-8 sm:pb-8 sm:pt-4 lg:px-10 lg:pb-10 lg:pt-4 overflow-hidden"
        >
          {/* Luminous Emerald Pine & Warm Berry Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_42%,_rgba(14,118,68,0.46),_transparent_56%),radial-gradient(circle_at_88%_14%,_rgba(196,50,34,0.32),_transparent_48%)]"
          />

          {/* 3rd Visual Element: Hanging Brass Ornaments & Glowing Pine Garland */}
          <div className="relative z-20">
            <HangingGarlandOrnaments onOrnamentTap={() => playWarmSparkle()} />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-start">
            {/* Left Vertical Rounded Bokeh Christmas Tree Frame */}
            <div className="md:col-span-5">
              <BokehTreePanel flurryBoost={flurryBoost} onTreeSparkle={handleTreeSparkle} />
            </div>

            {/* Right Side: Centered Name Gate -> Wax Melt -> Dedicated Vanilla-Peach Letter */}
            <div className="md:col-span-7 flex flex-col justify-center py-0 md:min-h-[605px] lg:min-h-[618px]">
              <AnimatePresence mode="wait">
                {revealStage === 'entry' || !openedGreeting ? (
                  <motion.div
                    key="name-entry-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-lg mx-auto flex flex-col items-center text-center justify-center md:min-h-[460px]"
                  >
                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#F5DEC6]/80 mb-2 sm:mb-3">
                      <span>Merry Christmas 2026</span>
                      <span aria-hidden="true">·</span>
                      <span>From My Heart to Yours</span>
                    </div>

                    <h1 className="font-display text-[clamp(1.5rem,3.3vw,2.6rem)] font-medium leading-[1.18] tracking-tight text-[#FFFDF9] [text-wrap:balance]">
                      May the quiet <em className="italic font-normal text-[#FCE3C8]">warmth of Christmas</em> bring peace, love, and bright memories to your home.
                    </h1>

                    {/* Warm Vanilla-Peach Accent Container */}
                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-5 sm:mt-8 w-full max-w-md rounded-[22px] sm:rounded-[26px] bg-[#FCE3C8] text-[#231814] p-4 sm:p-6 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] flex flex-col items-center text-center"
                    >
                      <label
                        htmlFor="full-name-input"
                        className="text-sm font-semibold text-[#231814] mb-2.5 sm:mb-3"
                      >
                        Input your name here
                      </label>

                      {/* Responsive Pill Bar: stacked full-width on narrow phones, unified pill on sm+ */}
                      <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:rounded-full sm:bg-[#241A15] sm:p-1.5 sm:shadow-inner sm:focus-within:ring-4 sm:focus-within:ring-[#C93323]/25 transition-shadow">
                        <input
                          ref={inputRef}
                          id="full-name-input"
                          type="text"
                          autoComplete="name"
                          maxLength={60}
                          value={nameInput}
                          onChange={(e) => {
                            setNameInput(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          placeholder="Your full name..."
                          aria-invalid={Boolean(errorMsg)}
                          className="w-full sm:flex-1 min-w-0 min-h-[48px] sm:min-h-[44px] rounded-full sm:rounded-none bg-[#241A15] sm:bg-transparent px-4 sm:pl-3.5 sm:pr-2 py-2.5 sm:py-2 text-center sm:text-left text-base font-medium text-[#FFFDF9] placeholder:text-[#B99E8B] focus:outline-none focus:ring-2 focus:ring-[#C93323]/30 sm:focus:ring-0"
                        />
                        <button
                          type="submit"
                          aria-label="Open your Christmas message"
                          className="w-full sm:w-auto min-h-[46px] sm:min-h-[44px] px-5 py-2 rounded-full bg-[#241A15] hover:bg-[#35261F] text-[#FFFDF9] sm:bg-white sm:hover:bg-[#FFF5EA] sm:text-[#1E1510] active:scale-[0.98] text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                        >
                          <span>Open</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                      {errorMsg ? (
                        <p role="alert" className="mt-3 text-xs font-semibold text-[#8C1B16] bg-[#FFF5EB] border border-[#E6B8A8] px-3.5 py-2 rounded-xl leading-relaxed">
                          {errorMsg}
                        </p>
                      ) : (
                        <p className="mt-3 sm:mt-3.5 text-xs sm:text-[13px] leading-relaxed text-[#4E382D] font-medium">
                          Whether we have shared years of memories or only crossed paths briefly, enter your name to open a warm Christmas wish.
                        </p>
                      )}
                    </form>
                  </motion.div>
                ) : revealStage === 'ribbon' ? (
                  <GiftRibbonUnwrap
                    key="gift-ribbon-unwrap"
                    recipientName={openedGreeting.name}
                    seal={openedGreeting.message.seal}
                    onUnwrapStart={handleStartRibbonUnwrap}
                  />
                ) : revealStage === 'melting' ? (
                  <WaxSealMeltReveal
                    key="wax-melt-reveal"
                    recipientName={openedGreeting.name}
                    seal={openedGreeting.message.seal}
                  />
                ) : revealStage === 'closed' ? (
                  <motion.div
                    key="closed-farewell-view"
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-lg mx-auto flex flex-col items-center text-center justify-between md:min-h-[605px] lg:min-h-[618px]"
                  >
                    <div className="pt-0.5">
                      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#F5DEC6]/80 mb-2 sm:mb-2.5">
                        <span>Christmas 2026</span>
                        <span aria-hidden="true">·</span>
                        <span>Message Sealed</span>
                      </div>

                      <h2 className="font-display text-[clamp(1.5rem,3.1vw,2.35rem)] font-medium leading-[1.18] tracking-tight text-[#FFFDF9] [text-wrap:balance]">
                        Until next Christmas,{' '}
                        <em className="italic font-normal text-[#FCE3C8]">{openedGreeting.name}</em>.
                      </h2>
                    </div>

                    <ClosedCardSwap
                      recipientName={openedGreeting.name}
                      seal={openedGreeting.message.seal}
                      signature={openedGreeting.message.signature}
                      isBypassAllowed={isBypassRecipient(openedGreeting.name)}
                      allowPhotoMemory={openedGreeting.isDedicated}
                      memories={openedGreeting.message.memories}
                      onReopenLetter={handleReopenLetter}
                      onReturnToEntry={handleReturnToEntry}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="opened-greeting-view"
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col justify-center h-full"
                  >
                    {/* Warm Vanilla-Peach Dedicated Letter Card */}
                    <div className="bg-[#FCE3C8] text-[#231814] rounded-[22px] sm:rounded-[26px] p-5 sm:p-8 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.5)] relative overflow-hidden">
                      {/* Flickering mini beeswax candle */}
                      {candleLit && (
                        <div aria-hidden="true" className="pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-5 flex flex-col items-center">
                          <div className="animate-candle relative">
                            <div className="absolute -inset-2.5 rounded-full bg-amber-400/45 blur-sm" />
                            <svg width="12" height="17" viewBox="0 0 12 17">
                              <path
                                d="M6 1 C8.5 5 10 8.5 10 11.4 C10 14 8.2 15.8 6 15.8 C3.8 15.8 2 14 2 11.4 C2 8.5 3.5 5 6 1 Z"
                                fill="#E67E22"
                              />
                              <path
                                d="M6 6.5 C7.2 9 7.8 10.6 7.8 12 C7.8 13.3 7 14.2 6 14.2 C5 14.2 4.2 13.3 4.2 12 C4.2 10.6 4.8 9 6 6.5 Z"
                                fill="#FEF3C7"
                              />
                            </svg>
                          </div>
                          <div className="w-2.5 h-5 rounded-t-xs bg-[#D8B994]" />
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-3 pr-8">
                        <motion.div
                          initial={{ scale: 0.72, rotate: -10 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ duration: 0.4, delay: 0.12 }}
                          className="shrink-0"
                        >
                          <WaxSealIcon seal={openedGreeting.message.seal} size="sm" className="!w-8 !h-8" />
                        </motion.div>
                        <p className="text-xs font-semibold text-[#9E2219]">
                          {openedGreeting.isDedicated
                            ? `Dedicated for ${openedGreeting.name}`
                            : `Christmas Wishes for ${openedGreeting.name}`}{' '}
                          · Christmas 2026
                        </p>
                      </div>

                      <h2 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-[#231814] pr-8 [text-wrap:balance]">
                        {openedGreeting.message.salutation}
                      </h2>

                      <p className="font-display text-sm sm:text-lg italic text-[#0F5B37] mt-1">
                        {openedGreeting.message.headline}
                      </p>

                      <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#3B2A22]">
                        {openedGreeting.message.paragraphs.map((p, idx) => (
                          <motion.p
                            key={idx}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + idx * 0.12, duration: 0.35 }}
                          >
                            {p}
                          </motion.p>
                        ))}
                      </div>

                      <div className="mt-5 sm:mt-6 pt-4 border-t border-[#E4C5A3] flex flex-wrap items-end justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#63483A]">{openedGreeting.message.closing}</p>
                          <p className="font-display text-lg font-medium text-[#231814]">
                            {openedGreeting.message.signature}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={handleExitLetter}
                          aria-label="Close letter"
                          className="min-h-[44px] px-4 py-2 rounded-full bg-[#F5D3AE]/75 hover:bg-[#ECC499] border border-[#DCBA94] text-[#4E382D] hover:text-[#231814] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5 text-[#7A4A31]" />
                          <span>Close Letter</span>
                        </button>
                      </div>
                    </div>

                    {/* Mini Christmas Animations Toolbar Below Letter */}
                    <div className="mt-4 w-full max-w-[308px] mx-auto grid grid-cols-2 gap-2.5 sm:max-w-none sm:mx-0 sm:flex sm:flex-wrap sm:items-center sm:justify-center lg:justify-start relative">
                      <button
                        type="button"
                        onClick={handleSendLove}
                        className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full bg-[#C93323] hover:bg-[#AE281A] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                        <span>Send Love</span>
                        {loveCount > 0 && (
                          <span className="tabular-nums text-white/90">({loveCount})</span>
                        )}
                      </button>

                      <div aria-hidden="true" className="pointer-events-none absolute left-1/4 -translate-x-1/2 sm:translate-x-0 sm:left-14 -top-2">
                        {floatingSparks.map((spark) => (
                          <motion.span
                            key={spark.id}
                            initial={{ opacity: 1, y: 0, x: 0, scale: 0.7 }}
                            animate={{ opacity: 0, y: -76, x: spark.x, scale: 1.25 }}
                            transition={{ duration: 1.2, delay: spark.delay, ease: 'easeOut' }}
                            className="absolute text-[#FCE3C8]"
                          >
                            <Sparkles className="w-4 h-4" />
                          </motion.span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleRingBell}
                        className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-[#FFF7EE] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Bell className={`w-4 h-4 text-[#FCE3C8] ${bellRinging ? 'animate-bell-ring' : ''}`} />
                        <span>Ring Bell</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleCandle}
                        className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-[#FFF7EE] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Flame className={`w-4 h-4 ${candleLit ? 'text-amber-400' : 'text-[#A69283]'}`} />
                        <span>{candleLit ? 'Candle Lit' : 'Light Candle'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleFireplace}
                        aria-pressed={fireplaceOn}
                        className={`w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-full backdrop-blur-md border text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                          fireplaceOn
                            ? 'bg-[#D97724]/25 border-[#F59E0B]/45 text-[#FCE3C8]'
                            : 'bg-white/10 hover:bg-white/18 border-white/15 text-[#FFF7EE]'
                        }`}
                      >
                        <svg
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          className={`w-4 h-4 ${fireplaceOn ? 'text-[#FBBF24]' : 'text-[#A69283]'}`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M10 3 C12.5 5.8 14 8.2 14 10.6 C14 12.8 12.2 14.5 10 14.5 C7.8 14.5 6 12.8 6 10.6 C6 8.2 7.5 5.8 10 3 Z" />
                          <path d="M4 17 L16 14.5" />
                          <path d="M4 14.5 L16 17" />
                        </svg>
                        <span>{fireplaceOn ? 'Fireplace On' : 'Fireplace'}</span>
                      </button>
                    </div>

                    {/* Animated Crackling Fireplace Visual Below Letter */}
                    <AnimatePresence>
                      {fireplaceOn && <CracklingFireplace />}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
