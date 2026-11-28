import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, coins } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotionHelpers';

export default function Navbar() {
  const { level, levelCodename, scrollProgress, activeSection, coinsCollected, score, soundOn, toggleSound, godMode } = useGame();
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevLevel, setPrevLevel] = useState(level);
  const [levelFlash, setLevelFlash] = useState(false);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (level > prevLevel) {
      setLevelFlash(true);
      sound.play('levelup');
      const t = setTimeout(() => setLevelFlash(false), 1300);
      setPrevLevel(level);
      return () => clearTimeout(t);
    }
    setPrevLevel(level);
  }, [level, prevLevel]);

  const go = (id: string) => {
    sound.play('click');
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b-[3px] border-ink bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
          {/* Player badge */}
          <button onClick={() => go('hero')} className="group flex items-center gap-2.5" aria-label="Go to top">
            <span className="pixel-border-sm flex h-10 w-10 items-center justify-center bg-hot font-pixel text-xs text-cream transition-transform group-hover:-translate-y-0.5">
              P1
            </span>
            <span className="text-left leading-none">
              <span className="font-pixel block text-[10px] text-ink">DANISH</span>
              <span className={`font-pixel mt-1 block text-[8px] ${godMode ? 'text-grape' : 'text-ink-soft'}`}>
                {godMode ? 'GOD MODE' : `LVL ${level}`}
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Levels">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  onMouseEnter={() => sound.play('hover')}
                  className={`pixel-border-sm flex items-center gap-1 px-1.5 py-1.5 font-pixel text-[8px] transition-transform xl:px-2 hover:-translate-y-0.5 ${
                    isActive ? 'bg-coin text-ink' : 'bg-paper text-ink hover:bg-white'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className={`hidden xl:inline ${isActive ? 'text-ink/60' : 'text-hot'}`}>{String(link.level).padStart(2, '0')}</span>
                  {link.short.toUpperCase()}
                </button>
              );
            })}
          </nav>

          {/* HUD stats */}
          <div className="flex items-center gap-2">
            <div className="pixel-border-sm hidden items-center gap-2 bg-paper px-2.5 py-1.5 sm:flex">
              <span className="coin-spin block h-3.5 w-3.5 rounded-full border-2 border-ink bg-coin" aria-hidden="true" />
              <span className="font-pixel text-[9px] text-ink">
                {coinsCollected.length}/{coins.length}
              </span>
              <span className="hidden h-3.5 w-px bg-ink/20 md:block lg:hidden xl:block" />
              <span className="font-pixel hidden text-[9px] text-ink md:block lg:hidden xl:block">{String(score).padStart(6, '0')}</span>
            </div>
            <button
              onClick={toggleSound}
              className="pixel-border-sm bg-paper px-2 py-1.5 font-pixel text-[8px] text-ink transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
              aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
            >
              {soundOn ? 'SOUND ON' : 'SOUND OFF'}
            </button>
            <button
              onClick={() => { setMenuOpen((m) => !m); sound.play('click'); }}
              className="pixel-border-sm bg-ink px-3 py-1.5 font-pixel text-[9px] text-cream lg:hidden"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              {menuOpen ? 'X' : '≡'}
            </button>
          </div>
        </div>

        {/* XP bar + level ticker */}
        <div className="flex items-center gap-3 border-t-[3px] border-ink bg-paper px-4 py-1.5">
          <span className="font-pixel hidden text-[8px] text-ink-soft sm:block">XP</span>
          <div className="h-3 flex-1 border-2 border-ink bg-cream p-[2px]">
            <div className="xp-fill h-full" style={{ width: `${scrollProgress}%` }} />
          </div>
          <motion.span
            key={level}
            initial={reduce ? false : { scale: 1.4 }}
            animate={{ scale: 1 }}
            className={`font-pixel shrink-0 text-[8px] ${levelFlash ? 'text-hot' : 'text-ink-soft'}`}
          >
            LVL {level} — {levelCodename}
          </motion.span>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b-[3px] border-ink bg-cream lg:hidden"
            aria-label="Levels"
          >
            <ul className="mx-auto max-w-7xl px-4 py-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => go(link.id)}
                    className="pixel-border-sm mb-2 flex w-full items-center gap-3 bg-paper px-3 py-2 text-left"
                  >
                    <span className="font-pixel text-[9px] text-hot">LVL {link.level}</span>
                    <span className="font-pixel text-[10px] text-ink">{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
