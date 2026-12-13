import { useState } from 'react';
import { motion } from 'motion/react';

interface HangingGarlandOrnamentsProps {
  onOrnamentTap?: () => void;
}

export function HangingGarlandOrnaments({ onOrnamentTap }: HangingGarlandOrnamentsProps) {
  const [swayBoostId, setSwayBoostId] = useState<number | null>(null);

  const handleTapOrnament = (id: number) => {
    setSwayBoostId(id);
    onOrnamentTap?.();
    setTimeout(() => {
      setSwayBoostId((curr) => (curr === id ? null : curr));
    }, 1000);
  };

  const fairyBulbs = [
    { cx: 65, cy: 20, color: '#FCE3C8', delay: '0s' },
    { cx: 145, cy: 29, color: '#F5C451', delay: '0.4s' },
    { cx: 245, cy: 22, color: '#E85A4F', delay: '0.8s' },
    { cx: 345, cy: 31, color: '#FCE3C8', delay: '1.2s' },
    { cx: 455, cy: 21, color: '#F5C451', delay: '1.6s' },
    { cx: 560, cy: 30, color: '#E85A4F', delay: '0.5s' },
    { cx: 660, cy: 22, color: '#FCE3C8', delay: '1.0s' },
    { cx: 755, cy: 28, color: '#F5C451', delay: '1.4s' },
    { cx: 845, cy: 20, color: '#FCE3C8', delay: '0.2s' },
  ];

  return (
    <div className="relative w-full h-14 sm:h-18 md:h-20 -mt-1 sm:-mt-2 mb-2 sm:mb-4 select-none">
      {/* Continuous evergreen pine garland & twinkling fairy bulbs */}
      <svg
        viewBox="0 0 900 72"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="w-full h-10 sm:h-14 overflow-visible pointer-events-none"
      >
        <defs>
          <linearGradient id="pineBoughGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D4B2E" />
            <stop offset="50%" stopColor="#176A42" />
            <stop offset="100%" stopColor="#0D4B2E" />
          </linearGradient>
        </defs>

        <path
          d="M-10 10 Q150 38 300 16 T600 18 T910 10"
          fill="none"
          stroke="#0A331F"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M-10 10 Q150 38 300 16 T600 18 T910 10"
          fill="none"
          stroke="url(#pineBoughGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="10 6"
        />
        <path
          d="M-10 13 Q150 41 300 19 T600 21 T910 13"
          fill="none"
          stroke="#C89B42"
          strokeOpacity="0.48"
          strokeWidth="1.4"
        />

        {[110, 290, 505, 705].map((x, idx) => (
          <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 25 : 19})`}>
            <circle cx="-3" cy="0" r="2.8" fill="#C93323" />
            <circle cx="2" cy="2" r="2.5" fill="#DF4838" />
            <circle cx="1" cy="-3" r="2.3" fill="#A82417" />
          </g>
        ))}

        {fairyBulbs.map((b, idx) => (
          <g key={idx}>
            <circle
              cx={b.cx}
              cy={b.cy}
              r="7.5"
              fill={b.color}
              fillOpacity="0.24"
              className="animate-garland"
              style={{ animationDelay: b.delay }}
            />
            <circle
              cx={b.cx}
              cy={b.cy}
              r="2.8"
              fill={b.color}
              className="animate-garland"
              style={{ animationDelay: b.delay }}
            />
          </g>
        ))}
      </svg>

      {/* Three interactive swaying brushed-brass ornaments */}
      <div className="absolute inset-x-0 top-2 sm:top-4 flex items-start justify-between px-4 sm:px-14 pointer-events-none">
        {/* 1. Round Fluted Brass Bauble */}
        <motion.button
          type="button"
          onClick={() => handleTapOrnament(1)}
          animate={swayBoostId === 1 ? { rotate: [0, 14, -12, 8, -4, 0] } : undefined}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          aria-label="Tap brass bauble ornament"
          className="pointer-events-auto animate-ornament min-w-[44px] min-h-[44px] flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCE3C8] rounded-full p-0.5"
          style={{ animationDelay: '0s' }}
        >
          <span className="w-[1.5px] h-3 sm:h-5 bg-gradient-to-b from-[#D7B267] to-[#8F6924]" />
          <svg viewBox="0 0 36 42" className="w-6 h-7 sm:w-8 sm:h-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
            <defs>
              <radialGradient id="brassSphere" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFF0C2" />
                <stop offset="45%" stopColor="#D6A84E" />
                <stop offset="100%" stopColor="#6D4A13" />
              </radialGradient>
            </defs>
            <rect x="14" y="2" width="8" height="5" rx="1.5" fill="#B68D40" />
            <circle cx="18" cy="23" r="14" fill="url(#brassSphere)" />
            <path d="M11 16 Q18 23 11 31" fill="none" stroke="#FFF4D2" strokeOpacity="0.35" strokeWidth="1.5" />
          </svg>
        </motion.button>

        {/* 2. Brass North Star Ornament (Center) */}
        <motion.button
          type="button"
          onClick={() => handleTapOrnament(2)}
          animate={swayBoostId === 2 ? { rotate: [0, -14, 12, -8, 4, 0] } : undefined}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          aria-label="Tap brass star ornament"
          className="pointer-events-auto animate-ornament min-w-[44px] min-h-[44px] flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCE3C8] rounded-full p-0.5"
          style={{ animationDelay: '1.4s' }}
        >
          <span className="w-[1.5px] h-2.5 sm:h-4 bg-gradient-to-b from-[#D7B267] to-[#8F6924]" />
          <svg viewBox="0 0 40 42" className="w-6 h-7 sm:w-9 sm:h-9 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
            <defs>
              <linearGradient id="brassStar" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF0C2" />
                <stop offset="50%" stopColor="#D8AA50" />
                <stop offset="100%" stopColor="#7C5618" />
              </linearGradient>
            </defs>
            <path
              d="M20 2 L24 15 L37 19 L24 23 L20 38 L16 23 L3 19 L16 15 Z"
              fill="url(#brassStar)"
            />
            <circle cx="20" cy="19" r="3" fill="#FFF7DF" fillOpacity="0.7" />
          </svg>
        </motion.button>

        {/* 3. Brass Teardrop Finial Ornament */}
        <motion.button
          type="button"
          onClick={() => handleTapOrnament(3)}
          animate={swayBoostId === 3 ? { rotate: [0, 14, -12, 8, -4, 0] } : undefined}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          aria-label="Tap brass teardrop ornament"
          className="pointer-events-auto animate-ornament min-w-[44px] min-h-[44px] flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FCE3C8] rounded-full p-0.5"
          style={{ animationDelay: '2.6s' }}
        >
          <span className="w-[1.5px] h-3 sm:h-5 bg-gradient-to-b from-[#D7B267] to-[#8F6924]" />
          <svg viewBox="0 0 36 46" className="w-6 h-7 sm:w-8 sm:h-10 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
            <defs>
              <radialGradient id="brassDrop" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#FFF0C2" />
                <stop offset="50%" stopColor="#CFA048" />
                <stop offset="100%" stopColor="#694711" />
              </radialGradient>
            </defs>
            <rect x="14" y="2" width="8" height="4.5" rx="1.5" fill="#B68D40" />
            <path
              d="M18 7 C25 14 29 22 28 29 C27 35 22 39 18 43 C14 39 9 35 8 29 C7 22 11 14 18 7 Z"
              fill="url(#brassDrop)"
            />
            <ellipse cx="15" cy="24" rx="2.2" ry="5" fill="#FFF7DF" fillOpacity="0.32" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
