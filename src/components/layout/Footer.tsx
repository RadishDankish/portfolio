import { personalInfo } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';

export default function Footer() {
  const { score, coinsCollected } = useGame();

  return (
    <footer className="relative z-10 border-t-[3px] border-ink bg-ink">
      <div className="overflow-hidden border-b-[3px] border-ink/30 py-2">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap font-pixel text-[8px] text-cream/60">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-8">
              <span>© 2026 {personalInfo.name.toUpperCase()}.EXE</span>
              <span>◆ BUILT WITH REACT, TAILWIND & TOO MUCH CAFFEINE</span>
              <span>▶ PSST: TRY THE KONAMI CODE</span>
              <span>◆ NO CONTROLLER REQUIRED</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
        <p className="font-mono text-xs text-cream/60">
          FINAL SCORE <span className="text-coin">{String(score).padStart(6, '0')}</span> · COINS {coinsCollected.length}/7
        </p>
        <button
          onClick={() => {
            sound.play('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="pixel-border-sm bg-cream px-3 py-2 font-pixel text-[8px] text-ink transition-transform hover:-translate-y-0.5"
        >
          ▲ TOP
        </button>
      </div>
    </footer>
  );
}
