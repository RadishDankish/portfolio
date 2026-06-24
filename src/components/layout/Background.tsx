import ParticleField from './ParticleField';

export default function Background() {
  return (
    <>
      <div className="fixed inset-0 z-0 bg-black" aria-hidden="true" />
      <div className="grid-bg fixed inset-0 z-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0, 212, 255, 0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(168, 85, 247, 0.06) 0%, transparent 50%)',
        }}
      />
      <ParticleField />
    </>
  );
}
