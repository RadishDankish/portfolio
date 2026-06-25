import Background from './components/layout/Background';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import SkillGalaxy from './components/sections/SkillGalaxy';
import ProjectConstellation from './components/sections/ProjectConstellation';
import Resume from './components/sections/Resume';
import Terminal from './components/sections/Terminal';
import SocialOrb from './components/sections/SocialOrb';

export default function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <SkillGalaxy />
        <ProjectConstellation />
        {/* <Resume /> */}
        <Terminal />
        <SocialOrb />
      </main>
      <Footer />
    </>
  );
}
