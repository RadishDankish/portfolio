import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Background from './components/layout/Background';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BootScreen from './components/layout/BootScreen';
import Toasts from './components/layout/Toasts';
import CoinLayer from './components/layout/CoinLayer';
import CursorCompanion from './components/layout/CursorCompanion';
import Hero from './components/sections/Hero';
import CharacterSelect from './components/sections/CharacterSelect';
import SkillTreeSection from './components/sections/SkillTree';
import QuestLog from './components/sections/QuestLog';
import ResearchLab from './components/sections/ResearchLab';
import CampaignMap from './components/sections/CampaignMap';
import Devverse from './components/sections/Devverse';
import DebugConsole from './components/sections/DebugConsole';
import ContinueScreen from './components/sections/ContinueScreen';
import { useGame } from './game/GameContext';

export default function App() {
  const [booted, setBooted] = useState(false);
  const finishBoot = () => setBooted(true);
  const { godMode } = useGame();

  return (
    <div className={godMode ? 'god-mode' : undefined}>
      <AnimatePresence>
        {!booted && <BootScreen onDone={finishBoot} />}
      </AnimatePresence>
      <AnimatePresence>
        {booted && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Background />
            <Navbar />
            <main className="relative z-10">
              <Hero />
              <CharacterSelect />
              <SkillTreeSection />
              <QuestLog />
              <ResearchLab />
              <CampaignMap />
              <Devverse />
              <DebugConsole />
              <ContinueScreen />
            </main>
            <Footer />
            <CoinLayer />
            <Toasts />
            <CursorCompanion />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
