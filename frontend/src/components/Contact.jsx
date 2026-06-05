import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import Section from './Section'
import { profile } from '../data/resume'

// Backend URL comes from an env var so we can point at localhost in dev
// and the deployed Render URL in production.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const initial = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState({ state: 'idle', msg: '' }) // idle | sending | ok | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'sending', msg: '' })
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.detail || 'Something went wrong. Please try again.')
      }
      setStatus({ state: 'ok', msg: "Thanks! Your message has been sent — I'll get back to you soon." })
      setForm(initial)
    } catch (err) {
      setStatus({ state: 'error', msg: err.message })
    }
  }

  return (
    <Section id="contact" kicker="06. Contact" title="Let's build something">
      <div className="grid gap-10 md:grid-cols-2">
        {/* Left: intro + direct links */}
        <div>
          <p className="text-lg leading-relaxed text-slate-400">
            I'm open to junior software / full stack developer roles and interesting AI
            automation projects. Drop a message and I'll reply as soon as I can.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-slate-300 transition-colors hover:text-accent-cyan"
            >
              <FiMail className="text-accent-cyan" /> {profile.email}
            </a>
            <p className="flex items-center gap-3 text-slate-300">
              <FiMapPin className="text-accent-cyan" /> {profile.location}
            </p>
            <div className="flex items-center gap-5 pt-2 text-2xl text-slate-400">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent-cyan">
                <FiGithub />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent-cyan">
                <FiLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <form onSubmit={onSubmit} className="card space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={onChange}
              className="w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-2.5 text-white outline-none transition-colors focus:border-accent-cyan"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={onChange}
              className="w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-2.5 text-white outline-none transition-colors focus:border-accent-cyan"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={onChange}
              className="w-full resize-none rounded-lg border border-white/10 bg-ink-900 px-4 py-2.5 text-white outline-none transition-colors focus:border-accent-cyan"
              placeholder="Tell me about the role or project…"
            />
          </div>

          <button
            type="submit"
            disabled={status.state === 'sending'}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status.state === 'sending' ? 'Sending…' : (<>Send message <FiSend /></>)}
          </button>

          {status.state === 'ok' && (
            <p className="text-sm text-emerald-400">{status.msg}</p>
          )}
          {status.state === 'error' && (
            <p className="text-sm text-red-400">{status.msg}</p>
          )}
        </form>
      </div>
    </Section>
  )
}
