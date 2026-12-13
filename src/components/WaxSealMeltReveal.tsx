import { motion } from 'motion/react';
import { WaxSealId } from '../types/greeting';

interface WaxSealMeltRevealProps {
  recipientName: string;
  seal: WaxSealId;
}

export function WaxSealMeltReveal({ recipientName, seal }: WaxSealMeltRevealProps) {
  return (
    <motion.div
      key="wax-melt-stage"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02, y: -8 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-md mx-auto flex flex-col items-center justify-center text-center py-4 sm:py-8 min-h-[260px] lg:min-h-[410px]"
    >
      {/* Tactile Sealed Envelope Backdrop */}
      <div className="relative w-full rounded-[24px] sm:rounded-[26px] bg-[#FCE3C8] text-[#231814] px-5 py-8 sm:px-6 sm:py-11 shadow-[0_24px_56px_-14px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col items-center justify-center">
        {/* Warm ivory letter glow peeking out as the flap unseals */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 14, scaleY: 0.92 }}
          animate={{ opacity: [0, 0, 0.85, 1], y: [14, 14, 0, -6], scaleY: [0.92, 0.92, 1, 1.04] }}
          transition={{ duration: 2.55, times: [0, 0.62, 0.86, 1], ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-4 top-2 h-16 rounded-t-xl bg-gradient-to-b from-[#FFFDF9] to-[#FCE3C8]/0 will-change-transform"
        />

        {/* Envelope Flap Lines lifting open gently near reveal */}
        <motion.svg
          viewBox="0 0 400 130"
          preserveAspectRatio="none"
          aria-hidden="true"
          initial={{ scaleY: 1, opacity: 0.55 }}
          animate={{ scaleY: [1, 1, 0.25, -0.35], opacity: [0.55, 0.55, 0.4, 0] }}
          transition={{ duration: 2.55, times: [0, 0.6, 0.85, 1], ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-20 sm:h-24 will-change-transform"
        >
          <path
            d="M0 0 L200 105 L400 0"
            fill="#F4D3AF"
            stroke="#D6AF86"
            strokeWidth="1.5"
          />
        </motion.svg>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative z-10 text-xs font-semibold text-[#9E2219] mb-4 sm:mb-5"
        >
          Unsealing letter for {recipientName}…
        </motion.p>

        {/* Wax Seal Melt & Break Centerpiece (GPU-composited only: transform & opacity) */}
        <div className="relative z-10 w-32 h-32 flex items-center justify-center">
          {/* Soft pre-feathered radial amber aura (no expensive CSS blur animation) */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.9, 0.85, 0.2], scale: [0.7, 1.15, 1.32, 1.42] }}
            transition={{ duration: 2.3, times: [0, 0.3, 0.7, 1], ease: 'easeOut' }}
            className="absolute inset-0 rounded-full pointer-events-none will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(245,158,11,0.52) 0%, rgba(201,51,35,0.24) 48%, rgba(201,51,35,0) 74%)',
            }}
          />

          {/* Slow-dripping molten crimson wax droplets */}
          {[
            { left: '34%', delay: 0.55, dropY: 34, width: 7, height: 15 },
            { left: '48%', delay: 0.42, dropY: 46, width: 9, height: 20 },
            { left: '62%', delay: 0.7, dropY: 32, width: 6, height: 13 },
          ].map((drip, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              initial={{ opacity: 0, y: 10, scaleY: 0.45 }}
              animate={{
                opacity: [0, 0.95, 0.92, 0],
                y: [10, 18, drip.dropY, drip.dropY + 12],
                scaleY: [0.45, 1.1, 1.35, 0.85],
              }}
              transition={{
                duration: 1.55,
                delay: drip.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                left: drip.left,
                width: `${drip.width}px`,
                height: `${drip.height}px`,
              }}
              className="absolute top-1/2 rounded-full bg-gradient-to-b from-[#C12832] to-[#740F17] pointer-events-none will-change-transform"
            />
          ))}

          {/* Left half of melting & parting wax seal */}
          <motion.div
            initial={{ x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
            animate={{
              x: [0, 0, -2, -24, -34],
              y: [0, 1, 3, 9, 16],
              rotate: [0, 0, -3, -15, -22],
              scaleX: [1, 1.03, 0.99, 0.94, 0.86],
              scaleY: [1, 0.97, 1.04, 0.96, 0.88],
              opacity: [1, 1, 1, 0.78, 0],
            }}
            transition={{
              duration: 2.35,
              delay: 0.18,
              times: [0, 0.25, 0.55, 0.82, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
          >
            <SealHalfSvg seal={seal} side="left" />
          </motion.div>

          {/* Right half of melting & parting wax seal */}
          <motion.div
            initial={{ x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
            animate={{
              x: [0, 0, 2, 24, 34],
              y: [0, 1, 3, 9, 16],
              rotate: [0, 0, 3, 15, 22],
              scaleX: [1, 1.03, 0.99, 0.94, 0.86],
              scaleY: [1, 0.97, 1.04, 0.96, 0.88],
              opacity: [1, 1, 1, 0.78, 0],
            }}
            transition={{
              duration: 2.35,
              delay: 0.18,
              times: [0, 0.25, 0.55, 0.82, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
          >
            <SealHalfSvg seal={seal} side="right" />
          </motion.div>

          {/* Glowing molten fracture line drawing cleanly down the middle */}
          <svg
            viewBox="0 0 80 80"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-20"
          >
            <motion.path
              d="M41 12 L38 27 L43 40 L37 54 L42 68"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
              transition={{ duration: 1.35, delay: 0.75, times: [0, 0.55, 1], ease: 'easeOut' }}
            />
          </svg>

          {/* Soft golden rising ember sparks */}
          {[
            { x: -24, y: -40, delay: 1.25 },
            { x: 0, y: -50, delay: 1.15 },
            { x: 24, y: -38, delay: 1.3 },
            { x: -12, y: -30, delay: 1.42 },
            { x: 14, y: -32, delay: 1.38 },
          ].map((spark, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 1, 0],
                x: spark.x,
                y: spark.y,
                scale: [0.5, 1.2, 0.6],
              }}
              transition={{ duration: 0.95, delay: spark.delay, ease: 'easeOut' }}
              className="absolute w-2 h-2 rounded-full bg-[#FDE68A] pointer-events-none will-change-transform"
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.55, 1, 0.85, 0.45] }}
          transition={{ duration: 2.3 }}
          className="relative z-10 text-xs text-[#594034] font-medium mt-4"
        >
          Warming & breaking the wax seal…
        </motion.p>
      </div>
    </motion.div>
  );
}

function SealHalfSvg({ seal, side }: { seal: WaxSealId; side: 'left' | 'right' }) {
  const clipId = `waxHalfClip-${side}-${seal}`;
  return (
    <svg viewBox="0 0 64 64" className="w-24 h-24">
      <defs>
        <radialGradient id={`meltWaxGrad-${side}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#D43540" />
          <stop offset="65%" stopColor="#941621" />
          <stop offset="100%" stopColor="#5D0A11" />
        </radialGradient>
        <clipPath id={clipId}>
          {side === 'left' ? (
            <polygon points="0,0 33,0 30,33 34,64 0,64" />
          ) : (
            <polygon points="33,0 64,0 64,64 34,64 30,33" />
          )}
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <path
          d="M32 3 C40 3, 47 6, 53 11 C59 17, 61 25, 60 33 C60 42, 56 50, 49 55 C42 60, 33 61, 25 59 C17 58, 9 52, 6 44 C3 36, 3 26, 7 18 C11 10, 21 3, 32 3 Z"
          fill={`url(#meltWaxGrad-${side})`}
        />
        <circle
          cx="32"
          cy="32"
          r="21"
          fill="none"
          stroke="#F2B8BC"
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        {seal === 'pine' && (
          <g fill="none" stroke="#F8E7CA" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 16 L22 29 H27 L20 40 H44 L37 29 H42 Z" />
            <path d="M32 40 V47" />
          </g>
        )}
        {seal === 'star' && (
          <path
            d="M32 16 L35.8 26.8 L47 27.4 L38.2 34.4 L41.2 45.4 L32 39 L22.8 45.4 L25.8 34.4 L17 27.4 L28.2 26.8 Z"
            fill="none"
            stroke="#F8E7CA"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {seal === 'heart' && (
          <path
            d="M32 45 C32 45 19 36.5 19 26.5 C19 22 22.5 19 26.5 19 C29.3 19 31.2 20.6 32 22.4 C32.8 20.6 34.7 19 37.5 19 C41.5 19 45 22 45 26.5 C45 36.5 32 45 32 45 Z"
            fill="none"
            stroke="#F8E7CA"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        )}
        {seal === 'bell' && (
          <g fill="none" stroke="#F8E7CA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 38 H40 C38.5 35 38 31 38 27 C38 22.8 35.4 20 32 20 C28.6 20 26 22.8 26 27 C26 31 25.5 35 24 38 Z" />
            <path d="M29.5 41.5 A2.8 2.8 0 0 0 34.5 41.5" />
            <path d="M32 17 V20" />
          </g>
        )}
      </g>
    </svg>
  );
}
