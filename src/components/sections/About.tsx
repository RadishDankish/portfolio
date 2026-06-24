import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo } from '../../data/portfolio';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [videoMode, setVideoMode] = useState<'youtube' | 'mp4'>(personalInfo.video.type);
  const [mp4Url, setMp4Url] = useState(personalInfo.video.mp4);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      setMp4Url(url);
      setVideoMode('mp4');
    }
  };

  return (
    <section id="about" className="relative px-4 py-24 md:py-32" aria-label="About me">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-2 inline-block text-sm font-medium tracking-[0.2em] text-neon-blue uppercase">
            01 — About
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            <span className="text-gradient">About Me</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="mb-3 text-lg font-semibold text-white">My Story</h3>
              <p className="leading-relaxed text-gray-400">{personalInfo.about.story}</p>
            </div>

            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="mb-3 text-lg font-semibold text-white">Experience</h3>
              <p className="leading-relaxed text-gray-400">{personalInfo.about.experience}</p>
            </div>

            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="mb-3 text-lg font-semibold text-white">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {personalInfo.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-neon-blue/20 bg-neon-blue/5 px-3 py-1 text-sm text-gray-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="mb-3 text-lg font-semibold text-white">Goals</h3>
              <p className="leading-relaxed text-gray-400">{personalInfo.about.goals}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <VideoShowcase
              videoMode={videoMode}
              mp4Url={mp4Url}
              onFileUpload={handleFileUpload}
              onModeChange={setVideoMode}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface VideoShowcaseProps {
  videoMode: 'youtube' | 'mp4';
  mp4Url: string;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onModeChange: (mode: 'youtube' | 'mp4') => void;
}

function VideoShowcase({ videoMode, mp4Url, onFileUpload, onModeChange }: VideoShowcaseProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="space-y-4">
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{
          scale: isHovered ? 1.02 : 1,
          boxShadow: isHovered
            ? '0 0 40px rgba(0, 212, 255, 0.2), 0 0 80px rgba(168, 85, 247, 0.1)'
            : '0 0 0px transparent',
        }}
        transition={{ duration: 0.4 }}
        className="glass relative aspect-video overflow-hidden rounded-2xl"
      >
        {videoMode === 'youtube' ? (
          <iframe
            src={personalInfo.video.url}
            title="About me video"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : mp4Url ? (
          <video
            src={mp4Url}
            controls
            className="h-full w-full object-cover"
            preload="metadata"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">
            Upload an MP4 to preview
          </div>
        )}

        <motion.div
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neon-blue/10 to-transparent"
        />
      </motion.div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg border border-white/10 p-0.5">
          <button
            onClick={() => onModeChange('youtube')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              videoMode === 'youtube'
                ? 'bg-neon-blue/20 text-neon-blue'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            YouTube
          </button>
          <button
            onClick={() => onModeChange('mp4')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              videoMode === 'mp4'
                ? 'bg-neon-blue/20 text-neon-blue'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            MP4
          </button>
        </div>

        {videoMode === 'mp4' && (
          <label className="glass cursor-pointer rounded-lg px-4 py-2 text-xs font-medium text-gray-300 transition-colors hover:text-neon-blue">
            Upload MP4
            <input
              type="file"
              accept="video/mp4,video/*"
              onChange={onFileUpload}
              className="hidden"
              aria-label="Upload MP4 video"
            />
          </label>
        )}
      </div>
    </div>
  );
}
