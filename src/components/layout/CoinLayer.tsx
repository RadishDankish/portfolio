import { useEffect, useState } from 'react';
import { coins } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import { burstConfetti } from '../../utils/confetti';

interface Placed {
  id: string;
  x: number;
  y: number;
  label: string;
  collected: boolean;
}

export default function CoinLayer() {
  const { coinsCollected, collectCoin, pushToast } = useGame();
  const [placed, setPlaced] = useState<Placed[]>([]);

  useEffect(() => {
    const measure = () => {
      const next: Placed[] = coins.map((c) => {
        const section = document.getElementById(c.section);
        const top = section ? section.offsetTop + (c.y / 100) * section.offsetHeight : c.y * 8;
        return { id: c.id, x: c.x, y: top, label: c.label, collected: false };
      });
      setPlaced(next);
    };
    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-40" aria-hidden="false">
      {placed.map((coin) => {
        const collected = coinsCollected.includes(coin.id);
        if (collected) return null;
        return (
          <button
            key={coin.id}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
              collectCoin(coin.id);
              pushToast('◆', 'COIN FOUND', coin.label);
            }}
            onMouseEnter={() => sound.play('hover')}
            className="coin-spin pointer-events-auto absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-coin shadow-[3px_3px_0_var(--color-ink)] transition-transform hover:scale-110"
            style={{ left: `${coin.x}%`, top: coin.y }}
            aria-label={`Collect hidden coin: ${coin.label}`}
            title="Hidden coin!"
          />
        );
      })}
    </div>
  );
}
