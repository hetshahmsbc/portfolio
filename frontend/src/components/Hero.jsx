import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data/resume'
import RotatingText from './RotatingText'
import TechMarquee from './TechMarquee'

function Avatar() {
  const [failed, setFailed] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative mx-auto md:mx-0"
    >
      {/* Glowing gradient ring */}
      <div className="absolute -inset-1.5 rounded-full bg-accent-gradient opacity-70 blur-md animate-gradient-x" />
      <div className="relative h-56 w-56 overflow-hidden rounded-full bg-surface ring-2 ring-line/10 sm:h-64 sm:w-64 md:h-72 md:w-72">
        {!failed ? (
          <img
            src={profile.photo}
            alt={profile.name}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          // Fallback shown until you add frontend/public/profile.jpg
          <div className="flex h-full w-full items-center justify-center bg-accent-gradient">
            <span className="text-6xl font-extrabold text-ink-950">
              {profile.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Ambient drifting gradient glow (aurora) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-accent-cyan/15 blur-[120px] animate-drift-a" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent-violet/15 blur-[120px] animate-drift-b" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px] animate-drift-a" />
      </div>

      <div className="section relative z-10 !py-28">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
          {/* Left: text */}
          <div className="order-2 text-center md:order-1 md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 font-mono text-accent-cyan"
            >
              Hi, my name is
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl font-extrabold leading-tight text-heading sm:text-6xl md:text-7xl"
            >
              {profile.name}.
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-2 text-3xl font-bold text-muted sm:text-4xl md:text-5xl"
            >
              I build <RotatingText items={profile.roles} />
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted md:mx-0"
            >
              {profile.tagline}. I'm a full stack developer based in {profile.location},
              turning hours of manual workflow into minutes with agentic automation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start"
            >
              <a href="#projects" className="btn-primary">
                View my work <FiArrowDown />
              </a>
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                <FiDownload /> Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex items-center justify-center gap-5 text-2xl text-muted md:justify-start"
            >
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent-cyan">
                <FiGithub />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent-cyan">
                <FiLinkedin />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-accent-cyan">
                <FiMail />
              </a>
            </motion.div>
          </div>

          {/* Right: photo */}
          <div className="order-1 md:order-2">
            <Avatar />
          </div>
        </div>
      </div>

      {/* Tech stack marquee pinned near the bottom */}
      <div className="absolute inset-x-0 bottom-8 z-10">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-widest text-faint">
          Tech I work with
        </p>
        <TechMarquee />
      </div>
    </section>
  )
}
