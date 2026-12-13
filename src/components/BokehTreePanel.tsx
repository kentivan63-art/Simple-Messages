import { useState, CSSProperties } from 'react';
import { Sparkles } from 'lucide-react';

const BOKEH_ORBS = [
  { top: '14%', left: '48%', size: 22, gold: 'rgba(255, 224, 130, 0.78)', festive: 'rgba(255, 215, 110, 0.85)', delay: '0s', duration: '3.2s' },
  { top: '24%', left: '36%', size: 18, gold: 'rgba(255, 236, 179, 0.68)', festive: 'rgba(235, 86, 86, 0.72)', delay: '0.6s', duration: '3.9s' },
  { top: '30%', left: '62%', size: 24, gold: 'rgba(255, 213, 107, 0.7)', festive: 'rgba(245, 196, 81, 0.82)', delay: '1.1s', duration: '3.6s' },
  { top: '42%', left: '32%', size: 28, gold: 'rgba(255, 226, 145, 0.72)', festive: 'rgba(104, 196, 140, 0.68)', delay: '0.3s', duration: '4.2s' },
  { top: '47%', left: '56%', size: 20, gold: 'rgba(255, 241, 194, 0.8)', festive: 'rgba(232, 82, 82, 0.74)', delay: '1.5s', duration: '3.1s' },
  { top: '57%', left: '70%', size: 24, gold: 'rgba(255, 219, 128, 0.66)', festive: 'rgba(255, 234, 165, 0.8)', delay: '0.8s', duration: '3.8s' },
  { top: '65%', left: '26%', size: 30, gold: 'rgba(255, 214, 112, 0.7)', festive: 'rgba(229, 98, 92, 0.72)', delay: '1.8s', duration: '3.5s' },
  { top: '74%', left: '50%', size: 26, gold: 'rgba(255, 235, 165, 0.68)', festive: 'rgba(116, 206, 152, 0.65)', delay: '0.2s', duration: '4.3s' },
  { top: '82%', left: '72%', size: 20, gold: 'rgba(255, 224, 130, 0.64)', festive: 'rgba(245, 196, 81, 0.8)', delay: '1.3s', duration: '3.4s' },
];

interface BokehTreePanelProps {
  flurryBoost?: boolean;
  onTreeSparkle?: () => void;
}

export function BokehTreePanel({ flurryBoost = false, onTreeSparkle }: BokehTreePanelProps) {
  const [imgError, setImgError] = useState(false);
  const [festiveLights, setFestiveLights] = useState(false);

  const localFlakes = Array.from({ length: flurryBoost ? 20 : 10 }, (_, idx) => ({
    id: idx,
    left: `${(idx * 19 + 8) % 92}%`,
    size: 3 + (idx % 3) * 1.4,
    duration: `${6 + (idx % 4) * 1.3}s`,
    delay: `-${(idx * 1.1) % 6}s`,
    sway: `${(idx % 2 === 0 ? 1 : -1) * 12}px`,
  }));

  const handleToggleLights = () => {
    setFestiveLights((prev) => !prev);
    onTreeSparkle?.();
  };

  return (
    <button
      type="button"
      onClick={handleToggleLights}
      aria-label="Tap Christmas tree to toggle warm gold and festive colored lights"
      className="group relative w-full h-44 sm:h-64 md:h-[605px] lg:h-[618px] rounded-[22px] sm:rounded-[26px] overflow-hidden bg-gradient-to-b from-[#1A332A] via-[#223E33] to-[#12241D] shadow-[inset_0_0_24px_rgba(0,0,0,0.28)] ring-1 ring-black/15 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBE082]"
    >
      {!imgError && (
        <img
          src="/src/assets/images/hero_christmas_hearth_1797093676910.jpg"
          alt="Warm glowing Christmas tree with golden fairy lights"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-[42%_50%] scale-110 brightness-95 saturate-110 transition-transform duration-700 group-hover:scale-[1.13]"
        />
      )}

      {/* Soft dreamy vignette to match the bokeh tree portrait */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D1E17]/80 via-[#132920]/15 to-[#0D1E17]/30"
      />

      {/* Animated warm golden or festive ruby-emerald bokeh lights */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {BOKEH_ORBS.map((orb, idx) => (
          <span
            key={idx}
            className="animate-bokeh absolute rounded-full blur-[3px] transition-colors duration-500"
            style={{
              top: orb.top,
              left: orb.left,
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              backgroundColor: festiveLights ? orb.festive : orb.gold,
              animationDelay: orb.delay,
              animationDuration: orb.duration,
            }}
          />
        ))}
      </div>

      {/* Gentle interior snowfall shimmer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {localFlakes.map((flake) => (
          <span
            key={flake.id}
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                '--flake-duration': flake.duration,
                '--flake-delay': flake.delay,
                '--flake-sway': flake.sway,
                '--flake-opacity': 0.72,
              } as CSSProperties
            }
            className="animate-snowfall absolute -top-3 rounded-full bg-white/90"
          />
        ))}
      </div>

      {/* Subtle interactive hint on hover/mobile */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-white/85 opacity-80 group-hover:opacity-100 transition-opacity">
        <span className="inline-flex items-center gap-1.5 drop-shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#FBE082]" />
          <span>{festiveLights ? 'Festive Lights' : 'Warm Gold Lights'}</span>
        </span>
        <span className="text-white/70">Tap tree</span>
      </div>
    </button>
  );
}
