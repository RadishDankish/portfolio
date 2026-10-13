import { useReducedMotionHelpers } from '../../hooks/useReducedMotionHelpers';

const SPRITES = [
  { left: '8%', top: '18%', size: 14, color: 'var(--color-coin)', delay: '0s', dur: '4s' },
  { left: '85%', top: '30%', size: 10, color: 'var(--color-hot)', delay: '1.2s', dur: '5s' },
  { left: '15%', top: '65%', size: 12, color: 'var(--color-blue)', delay: '0.6s', dur: '4.5s' },
  { left: '78%', top: '72%', size: 16, color: 'var(--color-lime)', delay: '2s', dur: '3.5s' },
  { left: '45%', top: '12%', size: 9, color: 'var(--color-grape)', delay: '1.5s', dur: '5.5s' },
  { left: '60%', top: '85%', size: 12, color: 'var(--color-coin)', delay: '0.9s', dur: '4.2s' },
  { left: '30%', top: '40%', size: 8, color: 'var(--color-sky)', delay: '2.4s', dur: '5s' },
  { left: '92%', top: '55%', size: 11, color: 'var(--color-hot)', delay: '0.3s', dur: '4.8s' },
];

export default function Background() {
  const { reduce } = useReducedMotionHelpers();

  return (
    <>
      <div className="fixed inset-0 z-0 bg-cream" aria-hidden="true" />
      <div className="halftone fixed inset-0 z-0" aria-hidden="true" />
      {/* Horizon grid floor */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(rgba(26,16,53,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(26,16,53,0.07) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 90% 60% at 50% 100%, black 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 60% at 50% 100%, black 0%, transparent 75%)',
        }}
      />
      {/* Floating pixel sprites */}
      {SPRITES.map((s, i) => (
        <div
          key={i}
          className="pointer-events-none fixed z-0"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            background: s.color,
            border: '2px solid var(--color-ink)',
            animation: reduce ? undefined : `float-sprite ${s.dur} ease-in-out ${s.delay} infinite`,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
