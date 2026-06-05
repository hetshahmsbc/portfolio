import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data/resume'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 text-center">
        <div className="flex items-center gap-5 text-xl text-slate-400">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent-cyan">
            <FiGithub />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent-cyan">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-accent-cyan">
            <FiMail />
          </a>
        </div>
        <p className="text-sm text-slate-500">
          Designed &amp; built by {profile.name} · Built with React, Tailwind &amp; FastAPI
        </p>
      </div>
    </footer>
  )
}
