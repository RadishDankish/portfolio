import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotionHelpers';

export default function CursorCompanion() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [frame, setFrame] = useState(0);
  const raf = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.18;
      current.current.y += (target.current.y - current.current.y) * 0.18;
      setPos({ x: current.current.x, y: current.current.y });
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [reduce]);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setFrame((f) => (f + 1) % 2), 180);
    return () => clearInterval(t);
  }, [visible]);

  if (!visible || reduce) return null;

  return (
    <div
      className="pointer-events-none fixed z-[70]"
      style={{ left: pos.x + 14, top: pos.y + 10 }}
      aria-hidden="true"
    >
      <svg width="22" height="22" viewBox="0 0 7 7" shapeRendering="crispEdges">
        {/* tiny pixel slime */}
        <rect x={frame === 0 ? 1 : 2} y={2} width="5" height="4" fill="#3DDC97" />
        <rect x={0} y={3} width="7" height="3" fill="#3DDC97" />
        <rect x={0} y={3} width="7" height="1" fill="#1A1035" opacity="0.15" />
        <rect x={2} y={3} width="1" height="1" fill="#1A1035" />
        <rect x={4} y={3} width="1" height="1" fill="#1A1035" />
        <rect x={2} y={5} width="3" height="1" fill="#1A1035" opacity="0.35" />
      </svg>
    </div>
  );
}
