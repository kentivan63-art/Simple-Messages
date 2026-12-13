import { WaxSealId } from '../types/greeting';

interface WaxSealIconProps {
  seal: WaxSealId;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function WaxSealIcon({ seal, size = 'md', className = '' }: WaxSealIconProps) {
  const dimension = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shadow-md ${dimension} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm">
        <defs>
          <radialGradient id="waxGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#C12A34" />
            <stop offset="65%" stopColor="#8F1620" />
            <stop offset="100%" stopColor="#650D14" />
          </radialGradient>
        </defs>
        {/* Organic wax edge */}
        <path
          d="M32 3 C40 3, 47 6, 53 11 C59 17, 61 25, 60 33 C60 42, 56 50, 49 55 C42 60, 33 61, 25 59 C17 58, 9 52, 6 44 C3 36, 3 26, 7 18 C11 10, 21 3, 32 3 Z"
          fill="url(#waxGrad)"
        />
        <circle
          cx="32"
          cy="32"
          r="21"
          fill="none"
          stroke="#E7A7AB"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        {seal === 'pine' && (
          <g fill="none" stroke="#F7E5C8" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 16 L22 29 H27 L20 40 H44 L37 29 H42 Z" />
            <path d="M32 40 V47" />
          </g>
        )}
        {seal === 'star' && (
          <path
            d="M32 16 L35.8 26.8 L47 27.4 L38.2 34.4 L41.2 45.4 L32 39 L22.8 45.4 L25.8 34.4 L17 27.4 L28.2 26.8 Z"
            fill="none"
            stroke="#F7E5C8"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {seal === 'heart' && (
          <path
            d="M32 45 C32 45 19 36.5 19 26.5 C19 22 22.5 19 26.5 19 C29.3 19 31.2 20.6 32 22.4 C32.8 20.6 34.7 19 37.5 19 C41.5 19 45 22 45 26.5 C45 36.5 32 45 32 45 Z"
            fill="none"
            stroke="#F7E5C8"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        )}
        {seal === 'bell' && (
          <g fill="none" stroke="#F7E5C8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 38 H40 C38.5 35 38 31 38 27 C38 22.8 35.4 20 32 20 C28.6 20 26 22.8 26 27 C26 31 25.5 35 24 38 Z" />
            <path d="M29.5 41.5 A2.8 2.8 0 0 0 34.5 41.5" />
            <path d="M32 17 V20" />
          </g>
        )}
      </svg>
    </div>
  );
}
