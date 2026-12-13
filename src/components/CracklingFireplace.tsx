import { motion } from 'motion/react';

export function CracklingFireplace() {
  const embers = [
    { left: '26%', delay: 0, duration: 2.2, x: -8 },
    { left: '38%', delay: 0.5, duration: 2.5, x: 6 },
    { left: '49%', delay: 0.2, duration: 2.0, x: -5 },
    { left: '58%', delay: 0.9, duration: 2.4, x: 9 },
    { left: '68%', delay: 0.4, duration: 2.1, x: -6 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="mt-4 w-full rounded-2xl bg-[#1A120E] border border-[#3B281E] px-4 py-4 sm:px-6 sm:py-5 relative overflow-hidden shadow-inner"
    >
      {/* Pre-softened warm radial hearth glow (GPU opacity only) */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.65, 0.95, 0.72, 0.9] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 85%, rgba(245, 130, 32, 0.34) 0%, rgba(196, 58, 22, 0.16) 45%, rgba(26, 18, 14, 0) 75%)',
        }}
      />

      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Compact Fireplace Hearth SVG with Dancing Layered Flames & Rising Embers */}
        <div className="relative w-44 h-24 flex items-end justify-center shrink-0">
          {/* Rising glowing embers */}
          {embers.map((ember, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              animate={{
                y: [0, -52],
                x: [0, ember.x],
                opacity: [0, 0.95, 0],
                scale: [0.7, 1.1, 0.5],
              }}
              transition={{
                duration: ember.duration,
                delay: ember.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              style={{ left: ember.left }}
              className="absolute bottom-7 w-1.5 h-1.5 rounded-full bg-[#FDE047] pointer-events-none will-change-transform"
            />
          ))}

          <svg viewBox="0 0 180 96" className="w-full h-full overflow-visible" aria-hidden="true">
            {/* Stone hearth floor */}
            <rect x="14" y="82" width="152" height="8" rx="4" fill="#2E2019" />

            {/* Crossed oak logs */}
            <g>
              <rect
                x="36"
                y="68"
                width="82"
                height="13"
                rx="6"
                transform="rotate(-8 77 74)"
                fill="#4B2B1B"
              />
              <rect
                x="62"
                y="69"
                width="82"
                height="13"
                rx="6"
                transform="rotate(9 103 75)"
                fill="#3D2215"
              />
              {/* Glowing ember bed */}
              <ellipse cx="90" cy="77" rx="42" ry="6" fill="#B93815" fillOpacity="0.7" />
              <ellipse cx="90" cy="77" rx="28" ry="3.5" fill="#F59E0B" fillOpacity="0.85" />
            </g>

            {/* Outer warm orange flames (GPU transform animated) */}
            <motion.path
              d="M66 74 C56 54 66 36 74 24 C78 38 86 42 84 62 C84 70 76 76 66 74 Z"
              fill="#EA580C"
              style={{ transformOrigin: '74px 74px' }}
              animate={{ scaleY: [0.92, 1.08, 0.95, 1.04], rotate: [-2, 2, -1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M114 74 C124 54 114 36 106 25 C102 39 94 43 96 62 C96 70 104 76 114 74 Z"
              fill="#DC2626"
              fillOpacity="0.9"
              style={{ transformOrigin: '106px 74px' }}
              animate={{ scaleY: [1.05, 0.9, 1.08, 0.94], rotate: [2, -2, 1, -1] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Main center amber flame */}
            <motion.path
              d="M74 75 C70 48 82 24 90 10 C98 24 110 48 106 75 Z"
              fill="#F59E0B"
              style={{ transformOrigin: '90px 75px' }}
              animate={{ scaleY: [0.95, 1.1, 0.92, 1.06], scaleX: [1, 0.94, 1.03, 0.98] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Inner bright yellow core */}
            <motion.path
              d="M81 74 C79 56 85 40 90 30 C95 40 101 56 99 74 Z"
              fill="#FEF08A"
              style={{ transformOrigin: '90px 74px' }}
              animate={{ scaleY: [1.04, 0.88, 1.08, 0.95] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        {/* Warm Caption */}
        <div className="text-center sm:text-left">
          <p className="font-display text-base sm:text-lg font-medium text-[#FCE3C8]">
            Fireside Hearth Crackling
          </p>
          <p className="text-xs sm:text-sm text-[#D6BDA7] mt-1 leading-relaxed max-w-sm">
            Sit back and warm up by the flickering embers while the soft winter lullaby plays.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
