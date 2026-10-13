import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import { useTypewriter } from '../../hooks/useScrollSpy';

export function PixelHeart({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 8 7" className={className} aria-hidden="true" shapeRendering="crispEdges">
      <path
        fill="#FF3E6C"
        stroke="#1A1035"
        strokeWidth="0.5"
        d="M1 1h2v1h1V1h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V2h1z"
      />
    </svg>
  );
}

const HIGH_SCORES = [
  { rank: '1ST', name: 'DANISH', score: '999900' },
  { rank: '2ND', name: 'CPU', score: '001250' },
  { rank: '3RD', name: 'BUG', score: '000010' },
];

export default function Hero() {
  const typewriterText = useTypewriter(personalInfo.taglines);
  const { coinsCollected } = useGame();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-20"
      aria-label="Attract mode — hero"
    >
      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: high score cabinet */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="hidden lg:block"
        >
          <div className="pixel-card rotate-[-2deg] bg-paper p-5">
            <p className="font-pixel mb-3 text-[10px] text-hot">HIGH SCORES</p>
            <table className="font-mono text-xs">
              <tbody>
                {HIGH_SCORES.map((row) => (
                  <tr key={row.rank} className="border-b-2 border-ink/10 last:border-0">
                    <td className="py-1.5 pr-4 text-ink-soft">{row.rank}</td>
                    <td className="py-1.5 pr-4 font-bold text-ink">{row.name}</td>
                    <td className="py-1.5 text-ink tabular-nums">{row.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Center: attract screen */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl"
        >
          <div className="pixel-border scanlines relative bg-cream p-8 md:p-10">
            {/* corner HUD */}
            <div className="absolute -top-3 left-4 bg-cream px-2 font-pixel text-[8px] text-ink-soft">
              ATTRACT MODE — 2026
            </div>
            <div className="absolute -top-3 right-4 bg-cream px-2">
              <div className="flex gap-1">
                <PixelHeart className="h-4 w-4" />
                <PixelHeart className="h-4 w-4" />
                <PixelHeart className="h-4 w-4" />
              </div>
            </div>

            <div className="text-center">
              <p className="font-pixel mb-4 text-[10px] text-hot blink">PLAYER ONE</p>
              <h1 className="font-pixel text-xl leading-relaxed text-ink md:text-3xl" style={{ textShadow: '4px 4px 0 var(--color-coin)' }}>
                {personalInfo.name.toUpperCase()}
              </h1>
              <p className="font-pixel mt-2 text-[10px] text-ink-soft md:text-xs">
                {personalInfo.fullName.toUpperCase()}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="pixel-border-sm bg-grape px-2 py-1 font-pixel text-[8px] text-cream">
                  CLASS: {personalInfo.class}
                </span>
                <span className="pixel-border-sm bg-paper px-2 py-1 font-pixel text-[8px] text-ink">
                  DIFFICULTY {'★'.repeat(personalInfo.difficulty)}
                  {'☆'.repeat(5 - personalInfo.difficulty)}
                </span>
              </div>

              <div className="pixel-border-sm mt-6 bg-ink px-4 py-3">
                <div className="flex h-6 items-center justify-center gap-1.5 font-mono text-sm text-lime md:text-base">
                  <span aria-hidden="true">&gt;</span>
                  <span className="min-w-0 truncate">{typewriterText}</span>
                  <span className="inline-block h-4 w-2 bg-lime blink" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  onClick={() => { sound.play('start'); scrollToSection('about'); }}
                  className="pixel-border bg-hot px-5 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
                >
                  PRESS START ▼
                </button>
                <button
                  onClick={() => { sound.play('click'); scrollToSection('projects'); }}
                  className="pixel-border bg-coin px-5 py-3 font-pixel text-[10px] text-ink transition-transform hover:-translate-y-1 active:translate-y-0.5"
                >
                  VIEW QUESTS
                </button>
              </div>

              <p className="mt-6 font-mono text-[11px] text-ink-soft">
                {coinsCollected.length} COIN(S) FOUND · {personalInfo.location.toUpperCase()}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: floating sprite decorations */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="hidden items-center gap-6 lg:flex"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="float-sprite pixel-border-sm flex h-16 w-16 items-center justify-center bg-blue font-pixel text-lg text-cream">
              AI
            </div>
            <div className="float-sprite pixel-border-sm flex h-14 w-14 items-center justify-center bg-lime font-pixel text-sm text-ink" style={{ animationDelay: '1s' }}>
              JS
            </div>
            <div className="float-sprite pixel-border-sm flex h-16 w-16 items-center justify-center bg-grape font-pixel text-[11px] text-cream" style={{ animationDelay: '2s' }}>
              ML
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-y-[3px] border-ink bg-ink py-2">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap font-pixel text-[9px] text-coin">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-8">
              <span>★ HIGH SCORE 999900 — DANISH.EXE</span>
              <span>◆ FULL STACK + AI ENGINEER</span>
              <span>▶ INSERT COIN TO CONTINUE</span>
              <span>✦ NASHIK, MAHARASHTRA</span>
              <span>◆ POWERED BY CAFFEINE</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
