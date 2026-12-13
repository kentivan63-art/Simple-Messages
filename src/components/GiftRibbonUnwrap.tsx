import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { WaxSealId } from '../types/greeting';
import { WaxSealIcon } from './WaxSealIcon';

interface GiftRibbonUnwrapProps {
  recipientName: string;
  seal: WaxSealId;
  onUnwrapStart: () => void;
}

export function GiftRibbonUnwrap({
  recipientName,
  seal,
  onUnwrapStart,
}: GiftRibbonUnwrapProps) {
  const [unwrapping, setUnwrapping] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleTriggerUnwrap = () => {
    if (unwrapping) return;
    setUnwrapping(true);
    onUnwrapStart();
  };

  return (
    <motion.div
      key="gift-ribbon-stage"
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02, y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto flex flex-col items-center justify-center text-center py-2 sm:py-6 min-h-[320px] md:min-h-[460px]"
    >
      <div className="mb-3 sm:mb-4">
        <p className="text-xs font-medium text-[#F5DEC6]/80 mb-1">
          A Keepsake Parcel for {recipientName}
        </p>
        <h2 className="font-display text-xl sm:text-2xl font-medium text-[#FFFDF9] [text-wrap:balance]">
          {unwrapping ? 'Unwrapping your gift…' : 'Untie the ribbon to reveal your seal'}
        </h2>
      </div>

      {/* 3D Perspective Wrapped Gift Parcel */}
      <div className="w-full max-w-[340px] sm:max-w-[370px] perspective-[1100px]">
        <motion.button
          type="button"
          onClick={handleTriggerUnwrap}
          disabled={unwrapping}
          aria-label={`Unwrap Christmas ribbon for ${recipientName}`}
          whileHover={
            unwrapping || prefersReducedMotion
              ? undefined
              : { scale: 1.025, rotateX: -4, rotateY: 4 }
          }
          whileTap={unwrapping || prefersReducedMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group relative w-full h-[230px] sm:h-[250px] rounded-[24px] bg-[#FCE3C8] shadow-[0_26px_60px_-14px_rgba(0,0,0,0.62)] border border-[#E6C39E] overflow-hidden transform-3d cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FCE3C8]/45 will-change-transform"
        >
          {/* Underlying Sealed Envelope & Wax Seal peeking from underneath as flaps open */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#FCE3C8] via-[#F7D7B4] to-[#EECCA6] px-5">
            <svg
              viewBox="0 0 400 130"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 w-full h-24 opacity-50"
            >
              <path
                d="M0 0 L200 105 L400 0"
                fill="#F1CBA3"
                stroke="#D6AF86"
                strokeWidth="1.5"
              />
            </svg>

            <motion.div
              animate={
                unwrapping
                  ? { scale: [0.85, 1.06, 1], opacity: [0.4, 1, 1] }
                  : { scale: 0.88, opacity: 0.55 }
              }
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center"
            >
              <WaxSealIcon seal={seal} size="md" />
              <span className="mt-2.5 text-xs font-semibold text-[#9E2219]">
                For {recipientName}
              </span>
            </motion.div>
          </div>

          {/* Left 3D Wrapping Paper Flap swinging open */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              unwrapping
                ? { rotateY: prefersReducedMotion ? 0 : -110, opacity: 0 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.82,
              delay: unwrapping ? 0.32 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'left center' }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#164A33] via-[#0E3825] to-[#0A281A] border-r border-[#F5D3AE]/35 shadow-inner backface-hidden will-change-transform"
          >
            {/* Subtle warm gold pinstripe shimmer on wrapping paper */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(252,227,200,0.45) 0px, rgba(252,227,200,0.45) 1px, transparent 1px, transparent 18px)',
              }}
            />
          </motion.div>

          {/* Right 3D Wrapping Paper Flap swinging open */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              unwrapping
                ? { rotateY: prefersReducedMotion ? 0 : 110, opacity: 0 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.82,
              delay: unwrapping ? 0.32 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'right center' }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#164A33] via-[#0E3825] to-[#0A281A] border-l border-[#F5D3AE]/35 shadow-inner backface-hidden will-change-transform"
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(-45deg, rgba(252,227,200,0.45) 0px, rgba(252,227,200,0.45) 1px, transparent 1px, transparent 18px)',
              }}
            />
          </motion.div>

          {/* Vertical Satin Ribbon Band sliding off */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              unwrapping
                ? {
                    y: prefersReducedMotion ? 0 : -150,
                    scaleX: 0.7,
                    rotateX: prefersReducedMotion ? 0 : 35,
                    opacity: 0,
                  }
                : { y: 0, scaleX: 1, rotateX: 0, opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.65,
              delay: unwrapping ? 0.12 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-9 sm:w-10 bg-gradient-to-r from-[#8D1815] via-[#CE362A] to-[#8D1815] shadow-[0_0_18px_rgba(0,0,0,0.45)] border-x border-[#F5C689]/50 will-change-transform"
          >
            <div className="absolute inset-y-0 left-1.5 w-[1px] bg-[#FCE3C8]/45" />
            <div className="absolute inset-y-0 right-1.5 w-[1px] bg-[#FCE3C8]/45" />
          </motion.div>

          {/* Horizontal Satin Ribbon Band sliding off */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              unwrapping
                ? {
                    x: prefersReducedMotion ? 0 : 210,
                    scaleY: 0.7,
                    rotateY: prefersReducedMotion ? 0 : -35,
                    opacity: 0,
                  }
                : { x: 0, scaleY: 1, rotateY: 0, opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.65,
              delay: unwrapping ? 0.14 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-9 sm:h-10 bg-gradient-to-b from-[#8D1815] via-[#CE362A] to-[#8D1815] shadow-[0_6px_18px_rgba(0,0,0,0.42)] border-y border-[#F5C689]/50 will-change-transform"
          >
            <div className="absolute inset-x-0 top-1.5 h-[1px] bg-[#FCE3C8]/45" />
            <div className="absolute inset-x-0 bottom-1.5 h-[1px] bg-[#FCE3C8]/45" />
          </motion.div>

          {/* 3D Layered Satin Bow Centerpiece */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={
              unwrapping
                ? {
                    scale: prefersReducedMotion ? 0.9 : [1, 1.18, 0.55],
                    rotateZ: prefersReducedMotion ? 0 : [0, -10, 22],
                    rotateX: prefersReducedMotion ? 0 : [0, 25, 55],
                    y: prefersReducedMotion ? 0 : [0, -14, -46],
                    opacity: [1, 1, 0],
                  }
                : { scale: 1, rotateZ: 0, rotateX: 0, y: 0, opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 0.62,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-20 will-change-transform"
          >
            <svg
              viewBox="0 0 160 140"
              className="w-32 h-28 sm:w-36 sm:h-32 drop-shadow-[0_12px_20px_rgba(0,0,0,0.52)] transition-transform duration-300 group-hover:scale-105"
            >
              <defs>
                <linearGradient id="bowCrimsonLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E14637" />
                  <stop offset="55%" stopColor="#B4251E" />
                  <stop offset="100%" stopColor="#72110E" />
                </linearGradient>
                <linearGradient id="bowCrimsonRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E14637" />
                  <stop offset="55%" stopColor="#B4251E" />
                  <stop offset="100%" stopColor="#72110E" />
                </linearGradient>
                <radialGradient id="bowKnotGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#EE5A49" />
                  <stop offset="65%" stopColor="#B7251E" />
                  <stop offset="100%" stopColor="#6D100D" />
                </radialGradient>
              </defs>

              {/* Ribbon Tails */}
              <path
                d="M74 68 L44 126 L60 118 L68 130 L80 76 Z"
                fill="url(#bowCrimsonLeft)"
                stroke="#F5C689"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                d="M86 68 L116 126 L100 118 L92 130 L80 76 Z"
                fill="url(#bowCrimsonRight)"
                stroke="#F5C689"
                strokeOpacity="0.45"
                strokeWidth="1"
              />

              {/* Left 3D Loop */}
              <path
                d="M78 60 C56 26, 16 24, 18 54 C20 82, 56 78, 78 66 Z"
                fill="url(#bowCrimsonLeft)"
                stroke="#F5C689"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <path
                d="M72 60 C54 44, 34 45, 30 56 C36 66, 56 66, 72 62 Z"
                fill="#5A0B09"
                fillOpacity="0.38"
              />

              {/* Right 3D Loop */}
              <path
                d="M82 60 C104 26, 144 24, 142 54 C140 82, 104 78, 82 66 Z"
                fill="url(#bowCrimsonRight)"
                stroke="#F5C689"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <path
                d="M88 60 C106 44, 126 45, 130 56 C124 66, 104 66, 88 62 Z"
                fill="#5A0B09"
                fillOpacity="0.38"
              />

              {/* Center Silk Knot */}
              <rect
                x="68"
                y="49"
                width="24"
                height="24"
                rx="9"
                fill="url(#bowKnotGrad)"
                stroke="#F8D59B"
                strokeOpacity="0.65"
                strokeWidth="1.3"
              />
            </svg>
          </motion.div>
        </motion.button>
      </div>

      {/* Explicit Accessible Tap Action */}
      <button
        type="button"
        onClick={handleTriggerUnwrap}
        disabled={unwrapping}
        className="mt-5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#FCE3C8] hover:bg-[#FFF5EA] disabled:opacity-65 text-[#231814] text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.5)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
      >
        <span>{unwrapping ? 'Opening Keepsake…' : 'Unwrap Ribbon'}</span>
      </button>
    </motion.div>
  );
}
