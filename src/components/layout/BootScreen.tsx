import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../game/sounds';
import { siteConfig } from '../../data/portfolio';

const BOOT_LINES = [
  `${siteConfig.exeName} ${siteConfig.version} — PLAYER ONE SYSTEM`,
  'LOADING SPRITES ............ OK',
  'LOADING SOUND CHIP .......... OK',
  'CALIBRATING XP ENGINES ...... OK',
  'HIDDEN COINS PLACED ......... OK',
  'READY.',
];

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const finished = useRef(false);

  // The updater stays pure (React may run it twice); the interval stops once loading completes.
  const loaded = progress >= 100;
  useEffect(() => {
    if (loaded) return;
    const tick = setInterval(() => {
      setProgress((p) => Math.min(100, p + Math.random() * 9 + 2));
    }, 40);
    return () => clearInterval(tick);
  }, [loaded]);

  const skip = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useEffect(() => {
    if (progress < 100) return;
    const ready = setTimeout(() => {
      setDone(true);
      try {
        sound.play('start');
      } catch {
        /* audio is optional */
      }
    }, 450);
    // Auto-continue so nobody has to find the start button; a click or key skips sooner.
    const auto = setTimeout(skip, 1300);
    return () => {
      clearTimeout(ready);
      clearTimeout(auto);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  useEffect(() => {
    const onKey = () => skip();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink px-6"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1] }}
      onClick={skip}
      role="button"
      tabIndex={0}
      onKeyDown={skip}
      aria-label="Skip boot screen"
    >
      <div className="w-full max-w-md">
        <pre className="mb-6 font-mono text-[10px] leading-5 text-lime md:text-xs">
{`  ██████╗  █████╗ ███╗   ██╗██╗███████╗██╗  ██╗
  ██╔══██╗██╔══██╗████╗  ██║██║██╔════╝██║  ██║
  ██║  ██║███████║██╔██╗ ██║██║███████╗███████║
  ██║  ██║██╔══██║██║╚██╗██║██║╚════██║██╔══██║
  ██████╔╝██║  ██║██║ ╚████║██║███████║██║  ██║
  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝╚══════╝╚═╝  ╚═╝`}
        </pre>

        <p className="font-pixel mb-1 text-sm text-cream md:text-base">PLAYER ONE</p>
        <p className="mb-6 font-mono text-xs text-coin">INSERT COIN TO CONTINUE</p>

        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-cream/70">
          <span>LOADING</span>
          <span>{Math.floor(progress)}%</span>
        </div>
        <div className="h-6 w-full border-[3px] border-cream p-1">
          <div
            className="h-full bg-lime transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 h-5">
          <p className="font-mono text-[10px] text-sky">
            {BOOT_LINES[Math.min(BOOT_LINES.length - 1, Math.floor((progress / 100) * BOOT_LINES.length))]}
          </p>
        </div>

        {done && (
          <p className="font-pixel mt-6 text-center text-xs text-coin blink">STARTING…</p>
        )}
        {!done && (
          <p className="font-pixel mt-6 text-center text-[9px] text-coin blink">
            CLICK OR PRESS ANY KEY TO SKIP
          </p>
        )}
      </div>
    </motion.div>
  );
}
