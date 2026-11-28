import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { sound } from './sounds';
import { achievements, coins, navLinks, projects, skills, worldZones } from '../data/portfolio';

export interface Toast {
  id: string;
  glyph: string;
  title: string;
  description: string;
}

interface GameState {
  scrollProgress: number;
  activeSection: string;
  level: number;
  levelName: string;
  levelCodename: string;
  score: number;
  coinsCollected: string[];
  totalCoins: number;
  skillsUnlocked: string[];
  totalSkills: number;
  questsOpened: string[];
  totalQuests: number;
  zonesDiscovered: string[];
  totalZones: number;
  unlockedAchievements: string[];
  soundOn: boolean;
  godMode: boolean;
  toasts: Toast[];
  addXp: (n: number) => void;
  collectCoin: (id: string) => void;
  unlockSkill: (id: string) => void;
  unlockAchievement: (id: string) => void;
  openQuest: (id: string) => void;
  discoverZone: (id: string) => void;
  toggleSound: () => void;
  toggleGodMode: () => void;
  pushToast: (glyph: string, title: string, description: string) => void;
}

const GameContext = createContext<GameState | null>(null);

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
];

export function GameProvider({ children }: { children: ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(navLinks[0].id);
  const [xp, setXp] = useState(0);
  const [coinsCollected, setCoinsCollected] = useState<string[]>([]);
  const [skillsUnlocked, setSkillsUnlocked] = useState<string[]>([]);
  const [questsOpened, setQuestsOpened] = useState<string[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [soundOn, setSoundOn] = useState(false);
  const [godMode, setGodMode] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [zonesDiscovered, setZonesDiscovered] = useState<string[]>([]);
  const konamiIndex = useRef(0);
  const audioUnlocked = useRef(false);

  useEffect(() => {
    sound.setEnabled(soundOn);
  }, [soundOn]);

  // Unlock audio on first interaction (browser autoplay policy)
  useEffect(() => {
    const unlock = () => {
      audioUnlocked.current = true;
      sound.play('click');
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Scroll progress + active section
  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      const pos = window.scrollY + window.innerHeight * 0.35;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const toastSeq = useRef(0);
  const pushToast = useCallback((glyph: string, title: string, description: string) => {
    const id = `${title}-${Date.now()}-${toastSeq.current++}`;
    setToasts((t) => [...t.slice(-2), { id, glyph, title, description }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  // Refs mirror discovery state so side effects (sound/XP/toasts) run exactly
  // once per discovery — setState updaters must stay pure (StrictMode double-invokes them).
  const coinsRef = useRef<string[]>([]);
  const skillsRef = useRef<string[]>([]);
  const questsRef = useRef<string[]>([]);
  const zonesRef = useRef<string[]>([]);
  const achievementsRef = useRef<string[]>([]);

  const unlockAchievement = useCallback(
    (id: string) => {
      if (achievementsRef.current.includes(id)) return;
      achievementsRef.current = [...achievementsRef.current, id];
      const def = achievements.find((a) => a.id === id);
      if (def) {
        pushToast(def.glyph, def.title, def.description);
        sound.play('achievement');
      }
      setUnlockedAchievements(achievementsRef.current);
    },
    [pushToast],
  );

  const addXp = useCallback((n: number) => {
    setXp((p) => p + n);
  }, []);

  const collectCoin = useCallback(
    (id: string) => {
      if (coinsRef.current.includes(id)) return;
      coinsRef.current = [...coinsRef.current, id];
      sound.play('coin');
      addXp(100);
      setCoinsCollected(coinsRef.current);
    },
    [addXp],
  );

  const unlockSkill = useCallback(
    (id: string) => {
      if (skillsRef.current.includes(id)) return;
      const node = skills.find((s) => s.id === id);
      // Enforce the prerequisite wiring at the source of truth.
      const missing = node?.requires?.filter((req) => !skillsRef.current.includes(req)) ?? [];
      if (!node || missing.length > 0) return;
      skillsRef.current = [...skillsRef.current, id];
      sound.play('powerup');
      addXp(50);
      setSkillsUnlocked(skillsRef.current);
    },
    [addXp],
  );

  const openQuest = useCallback(
    (id: string) => {
      if (questsRef.current.includes(id)) return;
      questsRef.current = [...questsRef.current, id];
      sound.play('select');
      addXp(75);
      setQuestsOpened(questsRef.current);
    },
    [addXp],
  );

  const discoverZone = useCallback(
    (id: string) => {
      if (zonesRef.current.includes(id)) return;
      zonesRef.current = [...zonesRef.current, id];
      const zone = worldZones.find((z) => z.id === id);
      sound.play('levelup');
      addXp(200);
      if (zone) pushToast('⌂', 'ZONE DISCOVERED', zone.name.toUpperCase());
      setZonesDiscovered(zonesRef.current);
    },
    [addXp, pushToast],
  );

  const toggleSound = useCallback(() => {
    setSoundOn((s) => {
      if (!s) sound.setEnabled(true);
      return !s;
    });
  }, []);

  const toggleGodMode = useCallback(() => {
    setGodMode((g) => {
      sound.play('powerup');
      return !g;
    });
  }, []);

  // Konami code → GOD MODE
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI[konamiIndex.current]) {
        konamiIndex.current += 1;
        if (konamiIndex.current === KONAMI.length) {
          konamiIndex.current = 0;
          toggleGodMode();
          pushToast('∞', 'GOD MODE', 'Unlimited power. Rainbow theme activated!');
          sound.play('levelup');
        }
      } else {
        konamiIndex.current = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleGodMode, pushToast]);

  // Achievement watchers
  useEffect(() => unlockAchievement('boot'), [unlockAchievement]);

  useEffect(() => {
    const visited = navLinks.filter((l) => {
      const el = document.getElementById(l.id);
      return el && el.getBoundingClientRect().top < window.innerHeight * 0.6;
    }).length;
    if (visited >= navLinks.length) unlockAchievement('explorer');
  }, [activeSection, scrollProgress, unlockAchievement]);

  useEffect(() => {
    if (skillsUnlocked.length >= skills.length) unlockAchievement('skillmaster');
  }, [skillsUnlocked, unlockAchievement]);

  useEffect(() => {
    if (questsOpened.length >= projects.length) unlockAchievement('curious');
  }, [questsOpened, unlockAchievement]);

  useEffect(() => {
    if (coinsCollected.length >= coins.length) unlockAchievement('hoarder');
  }, [coinsCollected, unlockAchievement]);

  useEffect(() => {
    if (zonesDiscovered.length >= worldZones.length) unlockAchievement('worldwalker');
  }, [zonesDiscovered, unlockAchievement]);

  useEffect(() => {
    if (activeSection === 'socials') unlockAchievement('social');
  }, [activeSection, unlockAchievement]);

  const levelIndex = Math.max(0, navLinks.findIndex((l) => l.id === activeSection));
  const level = navLinks[levelIndex] ?? navLinks[0];

  const value = useMemo<GameState>(
    () => ({
      scrollProgress,
      activeSection,
      level: level?.level ?? 1,
      levelName: level?.short ?? 'Start',
      levelCodename: level?.codename ?? 'ATTRACT MODE',
      score: xp + coinsCollected.length * 100,
      coinsCollected,
      totalCoins: coins.length,
      skillsUnlocked,
      totalSkills: skills.length,
      questsOpened,
      totalQuests: projects.length,
      zonesDiscovered,
      totalZones: worldZones.length,
      unlockedAchievements,
      soundOn,
      godMode,
      toasts,
      addXp,
      collectCoin,
      unlockSkill,
      unlockAchievement,
      openQuest,
      discoverZone,
      toggleSound,
      toggleGodMode,
      pushToast,
    }),
    [
      scrollProgress, activeSection, xp, coinsCollected, skillsUnlocked, questsOpened,
      zonesDiscovered, unlockedAchievements, soundOn, godMode, toasts, addXp, collectCoin,
      unlockSkill, unlockAchievement, openQuest, discoverZone, toggleSound, toggleGodMode,
      pushToast, level,
    ],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
