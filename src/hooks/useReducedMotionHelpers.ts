import { useEffect, useState } from 'react';
import { sound } from '../game/sounds';

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduce;
}

/** Convenience bundle used by decorative components. */
export function useReducedMotionHelpers() {
  const reduce = usePrefersReducedMotion();
  return { reduce };
}

export function playClick() {
  sound.play('click');
}
