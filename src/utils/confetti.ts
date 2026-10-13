const COLORS = ['#FF3E6C', '#2E5BFF', '#FFD23F', '#3DDC97', '#7B2FFF', '#4CC9F0'];

export function burstConfetti(x: number, y: number, count = 24) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'pointer-events-none fixed inset-0 z-[90] overflow-hidden';
  document.body.appendChild(layer);

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const size = 4 + Math.floor(Math.random() * 6);
    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 90;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 40;
    el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${COLORS[i % COLORS.length]};border:1px solid #1A1035;`;
    layer.appendChild(el);
    el.animate(
      [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy + 120}px) rotate(${Math.random() * 540 - 270}deg)`, opacity: 0 },
      ],
      { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' },
    );
  }
  setTimeout(() => layer.remove(), 1400);
}
