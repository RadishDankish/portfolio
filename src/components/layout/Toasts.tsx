import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../../game/GameContext';
import { achievements } from '../../data/portfolio';

export default function Toasts() {
  const { toasts } = useGame();

  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-4 sm:translate-x-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const def = achievements.find((a) => a.title === toast.title);
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="pixel-border flex items-center gap-3 bg-coin p-3"
              role="status"
            >
              <span className="pixel-border-sm flex h-10 w-10 shrink-0 items-center justify-center bg-ink font-pixel text-sm text-coin">
                {def?.glyph ?? '★'}
              </span>
              <div className="min-w-0">
                <p className="font-pixel text-[8px] text-ink/70">ACHIEVEMENT UNLOCKED</p>
                <p className="font-pixel truncate text-[10px] text-ink">{toast.title}</p>
                <p className="mt-0.5 text-xs text-ink/80">{toast.description}</p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
