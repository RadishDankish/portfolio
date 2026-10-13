import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { navLinks, personalInfo, socialLinks, coins } from '../../data/portfolio';
import { useGame } from '../../game/GameContext';
import { sound } from '../../game/sounds';
import { scrollToSection } from '../../utils/helpers';
import { burstConfetti } from '../../utils/confetti';
import SectionHeader from '../ui/SectionHeader';

const ICONS: Record<string, typeof FaGithub> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
  instagram: FaInstagram,
  email: FaEnvelope,
};

function useCountdown(active: boolean) {
  const [n, setN] = useState(9);
  useEffect(() => {
    if (!active) return;
    if (n < 0) {
      setN(9);
      return;
    }
    const t = setTimeout(() => setN((v) => v - 1), 900);
    return () => clearTimeout(t);
  }, [n, active]);
  return n;
}

export default function ContinueScreen() {
  const { coinsCollected, pushToast } = useGame();
  const [copied, setCopied] = useState(false);
  const countdown = useCountdown(true);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email[0]).then(() => {
      setCopied(true);
      sound.play('coin');
      burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 40);
      pushToast('@', 'CONTACT SAVED', 'Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="socials" className="relative flex min-h-screen flex-col items-center justify-center px-4 py-24" aria-label="Continue screen">
      <SectionHeader
        id="socials"
        level={navLinks[7].level}
        codename={navLinks[7].codename}
        title="CONTINUE?"
        subtitle="The adventure continues. Insert coin — or just send a message."
        accent="var(--color-coin)"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="pixel-border scanlines relative w-full max-w-xl bg-ink p-8 pt-12 text-center"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-ink px-2 font-pixel text-[8px] text-coin">
          1 PLAYER ONLY
        </div>

        <p className="font-pixel text-2xl text-cream blink md:text-4xl">CONTINUE?</p>
        <p className="font-pixel mt-4 text-5xl text-coin md:text-7xl" aria-hidden="true">
          {countdown < 0 ? 9 : countdown}
        </p>

        <div className="mt-8 border-t-2 border-dashed border-cream/25 pt-6">
          <p className="font-pixel text-[8px] text-sky">INSERT COIN TO CONTACT</p>
          <div className="mt-3 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${personalInfo.email[0]}`}
              className="font-mono text-xs text-lime underline decoration-dotted underline-offset-4 md:text-sm"
            >
              {personalInfo.email[0]}
            </a>
            <button
              onClick={copyEmail}
              className="pixel-border bg-coin px-3 py-2 font-pixel text-[8px] text-ink transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              {copied ? 'COPIED!' : 'COPY'}
            </button>
          </div>
          <a
            href={`https://${personalInfo.website}`}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => sound.play('hover')}
            className="mt-3 inline-block font-mono text-[11px] text-sky underline decoration-dotted underline-offset-4"
          >
            {personalInfo.website}
          </a>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {socialLinks.map((link) => {
              const Icon = ICONS[link.icon];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => sound.play('hover')}
                  onClick={() => sound.play('coin')}
                  className="pixel-border-sm flex flex-col items-center gap-2 bg-cream px-3 py-3 transition-transform hover:-translate-y-1"
                >
                  <span
                    className="pixel-border-sm flex h-9 w-9 items-center justify-center"
                    style={{ background: link.color }}
                  >
                    {Icon && <Icon size={16} color="#FFF9F0" />}
                  </span>
                  <span className="font-pixel text-[7px] text-ink">{link.name.toUpperCase()}</span>
                </a>
              );
            })}
          </div>

          {coinsCollected.length >= coins.length && (
            <p className="pixel-border mt-6 bg-lime px-3 py-2 font-pixel text-[9px] text-ink">
              ★ SECRET: ALL {coins.length} COINS COLLECTED — YOU ARE A TRUE PLAYER ★
            </p>
          )}
        </div>
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <button
          onClick={() => { sound.play('click'); scrollToSection('devverse'); }}
          className="pixel-border bg-grape px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
        >
          ▶ RESUME EXPLORATION
        </button>
        <button
          onClick={() => { sound.play('start'); scrollToSection('hero'); }}
          className="pixel-border bg-hot px-6 py-3 font-pixel text-[10px] text-cream transition-transform hover:-translate-y-1 active:translate-y-0.5"
        >
          <FaArrowUp className="mr-2 inline" /> GAME OVER? START AGAIN
        </button>
      </div>
    </section>
  );
}
