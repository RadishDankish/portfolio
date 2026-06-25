import { useState, useRef, useEffect, useCallback, KeyboardEvent } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  personalInfo,
  skills,
  projects,
  socialLinks,
  terminalCommands,
} from '../../data/portfolio';
import { scrollToSection } from '../../utils/helpers';

interface TerminalLine {
  type: 'input' | 'output' | 'error';
  content: string;
}

export default function Terminal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'output', content: 'Welcome to Danish\'s AI Terminal v2.0' },
    { type: 'output', content: 'Type "help" to see available commands.' },
    { type: 'output', content: '' },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(['help']);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const processCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: TerminalLine[] = [{ type: 'input', content: `> ${cmd}` }];

    switch (trimmed) {
      case 'help':
        newLines.push({
          type: 'output',
          content: [
            'Available commands:',
            '  help      — Show this help message',
            '  whoami    — Personal introduction',
            '  skills    — List technologies & expertise',
            '  projects  — List project names',
            '  resume    — Open resume section',
            '  socials   — Show social links',
            '  contact   — Display contact info',
            '  clear     — Clear terminal output',
          ].join('\n'),
        });
        break;

      case 'whoami':
        newLines.push({
          type: 'output',
          content: [
            personalInfo.fullName,
            personalInfo.role,
            '',
            personalInfo.about.story,
          ].join('\n'),
        });
        break;

      case 'skills':
        newLines.push({
          type: 'output',
          content: skills
            .map((s) => `  ${s.name.padEnd(16)} ${s.proficiency}%  (${s.years} yrs)`)
            .join('\n'),
        });
        break;

      case 'projects':
        newLines.push({
          type: 'output',
          content: projects.map((p, i) => `  ${i + 1}. ${p.title} — ${p.summary}`).join('\n'),
        });
        break;

      case 'resume':
        newLines.push({ type: 'output', content: 'Navigating to resume section...' });
        setTimeout(() => scrollToSection('resume'), 500);
        break;

      case 'socials':
        newLines.push({
          type: 'output',
          content: socialLinks.map((s) => `  ${s.name.padEnd(12)} ${s.url}`).join('\n'),
        });
        break;

      case 'contact':
        newLines.push({
          type: 'output',
          content: [
            `  Email:    ${personalInfo.email}`,
            `  Location: ${personalInfo.location}`,
            '',
            '  Feel free to reach out!',
          ].join('\n'),
        });
        break;

      case 'clear':
        setLines([]);
        return;

      case '':
        break;

      default:
        newLines.push({
          type: 'error',
          content: `Command not found: "${cmd}". Type "help" for available commands.`,
        });
    }

    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const handleSubmit = () => {
    if (!input.trim()) return;
    setHistory((prev) => [...prev, input]);
    setHistoryIndex(-1);
    processCommand(input);
    setInput('');
    setSuggestions(['help']);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
        setSuggestions([]);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= history.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(history[newIndex]);
        }
      }
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    if (value.trim()) {
      const matches = terminalCommands.filter((c) => c.startsWith(value.toLowerCase()));
      setSuggestions(matches);
    } else {
      setSuggestions(['help']);
    }
  };

  return (
    <section id="terminal" className="relative px-4 py-24 md:py-32" aria-label="AI Terminal">
      <div className="mx-auto max-w-3xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          {/* <span className="mb-2 inline-block text-sm font-medium tracking-[0.2em] text-neon-purple uppercase">
            05 — Terminal
          </span> */}
          <h2 className="text-3xl font-bold md:text-5xl">
            <span className="text-gradient">AI Terminal</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            Interact with my portfolio through a futuristic command-line interface.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-black/80 shadow-[0_0_60px_rgba(0,212,255,0.1)]"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center gap-2 border-b border-white/5 bg-white/3 px-4 py-3">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="ml-2 font-mono text-xs text-gray-500">danish@portfolio ~ </span>
          </div>

          <div
            ref={outputRef}
            className="h-72 overflow-y-auto p-4 font-mono text-sm md:h-80"
            role="log"
            aria-live="polite"
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={`mb-1 whitespace-pre-wrap ${
                  line.type === 'input'
                    ? 'text-neon-blue'
                    : line.type === 'error'
                      ? 'text-red-400'
                      : 'text-gray-300'
                }`}
              >
                {line.content}
              </div>
            ))}

            <div className="flex items-center gap-2 relative">
              <span className="text-neon-blue">&gt;</span>
              
              <div className="relative flex-1 flex items-center">
                {(!input || (suggestions.length > 0 && suggestions[0].startsWith(input.toLowerCase()))) && (
                  <div className="absolute left-0 right-0 flex items-center pointer-events-none text-gray-600 z-0">
                    {input ? (
                      <>
                        <span className="invisible whitespace-pre">{input}</span>
                        <span>{suggestions[0].slice(input.length)}</span>
                      </>
                    ) : (
                      <span>help <span className="text-gray-700 text-xs ml-1">(Press Tab to auto-fill)</span></span>
                    )}
                  </div>
                )}
                
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-white outline-none relative z-10"
                  aria-label="Terminal input"
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>

              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block h-4 w-2 bg-neon-blue"
                aria-hidden="true"
              />
            </div>

            {input && suggestions.length > 0 && (
              <div className="mt-2 text-xs text-gray-500">
                Suggestions: {suggestions.join(', ')} (Tab to autocomplete)
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
