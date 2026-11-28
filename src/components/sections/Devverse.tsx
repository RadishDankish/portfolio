import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { sectionMeta, worldZones, secretDoc } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotionHelpers';
import { WorldEngine } from '../../game/world/engine';
import { SPAWN, zoneEntrances, zoneMeta, type Interactable } from '../../game/world/worldData';
import SectionHeader from '../ui/SectionHeader';
import DossierModal from '../ui/DossierModal';
import { docViewFor, type DocView } from '../ui/dossierViews';

const KEY_MAP: Record<string, 'up' | 'down' | 'left' | 'right'> = {
  KeyW: 'up',
  ArrowUp: 'up',
  KeyS: 'down',
  ArrowDown: 'down',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
};

export default function Devverse() {
  const { zonesDiscovered, discoverZone, openQuest, totalZones } = useGame();
  const reduce = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const engineRef = useRef<WorldEngine | null>(null);

  const [target, setTarget] = useState<Interactable | null>(null);
  const [zoneId, setZoneId] = useState<string | null>(null);
  const [tile, setTile] = useState({ x: 30, y: 26 });
  const [doc, setDoc] = useState<DocView | null>(null);
  const [fading, setFading] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);
  const [isTouch, setIsTouch] = useState(false);
  const discoveredRef = useRef<string[]>(zonesDiscovered);

  const allZones = zonesDiscovered.length >= totalZones;

  useEffect(() => {
    discoveredRef.current = zonesDiscovered;
  }, [zonesDiscovered]);

  /* ---------- engine ---------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new WorldEngine(canvas, {
      onTarget: (t) => setTarget(t),
      onZone: (id) => {
        setZoneId(id);
        if (id && !discoveredRef.current.includes(id)) {
          const meta = zoneMeta(id);
          setBanner(meta ? meta.name.toUpperCase() : id);
          sound.play('levelup');
          discoverZone(id);
          setTimeout(() => setBanner(null), 1900);
        }
      },
      onTile: (x, y) => setTile({ x, y }),
    });
    engine.reduced = reduce;
    engineRef.current = engine;
    engine.start();

    return () => {
      engine.stop();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (engineRef.current) engineRef.current.allZones = allZones;
  }, [allZones]);

  useEffect(() => {
    if (engineRef.current) engineRef.current.reduced = reduce;
  }, [reduce]);

  useEffect(() => {
    const engine = engineRef.current;
    const section = sectionRef.current;
    if (!engine || !section || doc) return;
    const rect = section.getBoundingClientRect();
    const visible = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
    if (visible && !document.hidden) engine.start();
  }, [doc]);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (doc) return; // modal owns the keyboard
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const action = KEY_MAP[e.code];
      if (action) {
        e.preventDefault();
        engineRef.current?.setKey(action, true);
      }
      if (e.code === 'KeyE') {
        e.preventDefault();
        interact();
      }
    };
    const up = (e: KeyboardEvent) => {
      const action = KEY_MAP[e.code];
      if (action) engineRef.current?.setKey(action, false);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc]);

  /* ---------- visibility: pause when off-screen / tab hidden ---------- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const engine = engineRef.current;
        if (!engine) return;
        if (entry.isIntersecting && !doc) engine.start();
        else engine.stop();
      },
      { threshold: 0.15 },
    );
    io.observe(section);
    const onVisibility = () => {
      const engine = engineRef.current;
      if (!engine) return;
      if (document.hidden) engine.stop();
      else if (!doc) engine.start();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [doc]);

  /* ---------- touch detection ---------- */
  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  /* ---------- interaction ---------- */
  const interact = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const it = engine.interact();
    if (!it) return;
    if (it.doc.kind === 'travel') {
      setFading(true);
      sound.play('select');
      setTimeout(() => {
        const dest =
          it.doc.kind === 'travel' && it.doc.to === 'rooftop'
            ? zoneEntrances.rooftop
            : it.doc.kind === 'travel' && it.doc.to === 'plaza'
              ? { x: SPAWN.x, y: SPAWN.y }
              : zoneEntrances['build-district'];
        engine.teleport(dest.x / 16, dest.y / 16);
        setFading(false);
      }, 260);
      return;
    }
    sound.play('click');
    const view = docViewFor(it);
    if (view.kind === 'quest') openQuest(view.id);
    setDoc(view);
  }, [openQuest]);

  const fastTravel = (id: string) => {
    const engine = engineRef.current;
    if (!engine) return;
    const dest = zoneEntrances[id];
    if (!dest) return;
    setFading(true);
    sound.play('select');
    discoverZone(id);
    setTimeout(() => {
      engine.teleport(dest.x / 16, dest.y / 16);
      setFading(false);
    }, 260);
  };

  const press = (action: 'up' | 'down' | 'left' | 'right', down: boolean) => {
    engineRef.current?.setKey(action, down);
  };

  const zone = zoneId ? zoneMeta(zoneId) : null;

  return (
    <section id="devverse" ref={sectionRef} className="relative flex min-h-screen flex-col items-center px-4 py-24" aria-label="The Devverse — explorable world">
      <SectionHeader
        level={sectionMeta('devverse').level}
        codename={sectionMeta('devverse').codename}
        title="THE DEVVERSE"
        subtitle="An optional explorable world. Every project, research log and contact link here also exists as a dossier above — the city is just a more fun way in."
        accent="var(--color-grape)"
      />

      {/* Game frame */}
      <div className="pixel-border relative w-full max-w-3xl bg-ink">
        <canvas
          ref={canvasRef}
          aria-label="Pixel world map. Use WASD or arrow keys to move, E to interact."
          aria-describedby="devverse-help"
          role="img"
          className="block w-full cursor-pointer"
          style={{ imageRendering: 'pixelated', aspectRatio: '480 / 272' }}
          onPointerDown={(e) => {
            const engine = engineRef.current;
            const canvas = canvasRef.current;
            if (!engine || !canvas) return;
            const r = canvas.getBoundingClientRect();
            const wx = (e.clientX - r.left) * (480 / r.width) + engine.cam.x;
            const wy = (e.clientY - r.top) * (272 / r.height) + engine.cam.y;
            engine.setMoveTarget(wx, wy);
          }}
        />

        {/* Zone chip */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-2">
          <span className="pixel-border-sm bg-cream px-2 py-1 font-pixel text-[8px] text-ink">
            {zone ? zone.name.toUpperCase() : 'THE PLAZA'}
          </span>
          <span className="pixel-border-sm bg-coin px-2 py-1 font-pixel text-[8px] text-ink">
            ZONES {zonesDiscovered.length}/{totalZones}
          </span>
        </div>

        {/* Minimap */}
        <div className="absolute right-3 top-3">
          <div className="pixel-border-sm relative h-16 w-28 bg-cream p-1">
            {worldZones.map((z) => {
              const zr = zoneEntrances[z.id];
              return (
                <span
                  key={z.id}
                  title={z.name}
                  className="absolute block h-1.5 w-2.5"
                  style={{
                    left: `${(zr.x / 16 / 64) * 100}%`,
                    top: `${(zr.y / 16 / 46) * 100}%`,
                    background: zonesDiscovered.includes(z.id) ? z.color : 'rgba(26,16,53,0.15)',
                  }}
                />
              );
            })}
            <span
              className="absolute block h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-ink"
              style={{ left: `${(tile.x / 64) * 100}%`, top: `${(tile.y / 46) * 100}%` }}
            />
          </div>
        </div>

        {/* Interaction prompt */}
        <AnimatePresence>
          {target && !doc && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center px-4"
            >
              <span className="pixel-border-sm flex items-center gap-2 bg-coin px-3 py-2 font-pixel text-[8px] text-ink">
                <span className="bg-ink px-1.5 py-0.5 text-cream">E</span>
                {target.label}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Touch controls */}
        {isTouch && (
          <>
            <div className="absolute bottom-3 left-3 grid grid-cols-3 grid-rows-3 gap-1">
              <span />
              <ControlBtn label="▲" onPress={(d) => press('up', d)} action="up" />
              <span />
              <ControlBtn label="◀" onPress={(d) => press('left', d)} action="left" />
              <span />
              <ControlBtn label="▶" onPress={(d) => press('right', d)} action="right" />
              <span />
              <ControlBtn label="▼" onPress={(d) => press('down', d)} action="down" />
              <span />
            </div>
            <button
              onClick={interact}
              className="pixel-border-sm absolute right-3 bottom-3 h-16 w-16 bg-hot font-pixel text-sm text-cream active:translate-y-1"
              aria-label="Interact"
            >
              E
            </button>
          </>
        )}

        {/* Zone banner */}
        <AnimatePresence>
          {banner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="pixel-border bg-grape px-6 py-4 text-center">
                <span className="font-pixel block text-[8px] text-coin">ZONE DISCOVERED</span>
                <span className="font-pixel mt-2 block text-sm text-cream">{banner}</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Travel fade */}
        <AnimatePresence>
          {fading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Controls legend */}
      <div id="devverse-help" className="mt-5 flex w-full max-w-3xl flex-wrap items-center justify-center gap-2">
        {[
          ['WASD / ARROWS', 'MOVE'],
          ['E', 'INTERACT'],
          ['TAP / CLICK MAP', 'WALK THERE'],
          ['MINIMAP', 'TOP RIGHT'],
        ].map(([k, v]) => (
          <span key={k} className="pixel-border-sm bg-paper px-2.5 py-1.5 font-pixel text-[8px] text-ink">
            {k} · <span className="text-ink-soft">{v}</span>
          </span>
        ))}
      </div>

      {/* Fast travel */}
      <div className="mt-6 w-full max-w-3xl">
        <p className="font-pixel mb-3 text-[8px] text-ink-soft">WORLD MAP — FAST TRAVEL (NO WALKING REQUIRED)</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {worldZones.map((z) => (
            <button
              key={z.id}
              onClick={() => fastTravel(z.id)}
              onMouseEnter={() => sound.play('hover')}
              className={`pixel-border-sm p-3 text-left transition-transform hover:-translate-y-1 active:translate-y-0.5 ${
                zonesDiscovered.includes(z.id) ? 'bg-cream' : 'bg-paper'
              }`}
            >
              <span className="font-pixel block text-[8px]" style={{ color: z.color }}>
                {z.name.toUpperCase()}
              </span>
              <span className="mt-1.5 block font-mono text-[11px] text-ink-soft">{z.blurb}</span>
              <span className="font-pixel mt-1.5 block text-[7px] text-ink-soft">
                {zonesDiscovered.includes(z.id) ? '◉ DISCOVERED' : '○ UNDISCOVERED'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Hints */}
      <div className="mt-8 w-full max-w-3xl">
        <div className="pixel-border bg-paper p-4">
          <p className="font-pixel text-[8px] text-grape">SIMULATION NOTES</p>
          <ul className="mt-2 flex flex-col gap-1.5 text-sm text-ink-soft">
            <li>◆ The plaza wall behind the fountain is glitching. It stabilizes once all 5 zones are discovered.</li>
            <li>◆ The Rooftop elevator sits in the district — or use fast travel above.</li>
            <li>◆ <span className="text-hot">{secretDoc.title}</span> hides behind that wall. No puzzles, no locks on real content.</li>
          </ul>
        </div>
      </div>

      <button
        onClick={() => { sound.play('click'); scrollToSection('terminal'); }}
        className="pixel-border mt-10 bg-blue px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
      >
        NEXT LEVEL: DEBUG CONSOLE ▶
      </button>

      <DossierModal doc={doc} onClose={() => setDoc(null)} />
    </section>
  );
}

function ControlBtn({
  label,
  onPress,
  action,
}: {
  label: string;
  onPress: (down: boolean) => void;
  action: 'up' | 'down' | 'left' | 'right';
}) {
  return (
    <button
      aria-label={`Move ${action}`}
      onPointerDown={() => onPress(true)}
      onPointerUp={() => onPress(false)}
      onPointerLeave={() => onPress(false)}
      onPointerCancel={() => onPress(false)}
      className="pixel-border-sm flex h-11 w-11 items-center justify-center bg-cream font-pixel text-[10px] text-ink active:translate-y-0.5 active:bg-coin"
    >
      {label}
    </button>
  );
}
