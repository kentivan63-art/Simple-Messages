import { CSSProperties, useMemo } from 'react';

interface SnowfallOverlayProps {
  intensity: 'gentle' | 'flurry' | 'off';
}

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  blur: boolean;
}

export function SnowfallOverlay({ intensity }: SnowfallOverlayProps) {
  const flakes = useMemo<SnowflakeSpec[]>(() => {
    const count = intensity === 'flurry' ? 44 : 24;
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      const size = 3 + (idx % 4) * 1.6;
      return {
        id: idx,
        left: `${(idx * 23.7 + seed * 0.31) % 98}%`,
        size,
        duration: `${10 + (idx % 7) * 2.1}s`,
        delay: `-${(idx * 1.7) % 14}s`,
        sway: `${(idx % 2 === 0 ? 1 : -1) * (18 + (seed % 28))}px`,
        opacity: 0.35 + (idx % 5) * 0.12,
        blur: idx % 3 === 0,
      };
    });
  }, [intensity]);

  if (intensity === 'off') return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {flakes.map((flake) => {
        const style = {
          left: flake.left,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          '--flake-duration': flake.duration,
          '--flake-delay': flake.delay,
          '--flake-sway': flake.sway,
          '--flake-opacity': flake.opacity,
          filter: flake.blur ? 'blur(0.8px)' : undefined,
        } as CSSProperties;

        return (
          <span
            key={flake.id}
            style={style}
            className="animate-snowfall absolute -top-4 rounded-full bg-[#FFFDF9] shadow-[0_0_10px_rgba(255,236,210,0.45)]"
          />
        );
      })}
    </div>
  );
}
