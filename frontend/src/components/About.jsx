import Section from './Section'
import { profile, stats } from '../data/resume'

export default function About() {
  return (
    <Section id="about" kicker="01. About" title="Who I am">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="text-lg leading-relaxed text-slate-400">{profile.summary}</p>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">
            I'm currently a Software Developer Trainee &amp; AI-Enabled Engineer at{' '}
            <span className="font-semibold text-white">MSBC Group</span>, where I ship
            production .NET Core modules and build the agentic tooling my team relies on.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:col-span-2">
          {stats.map((s) => (
            <div key={s.label} className="card text-center">
              <div className="text-3xl font-extrabold gradient-text">{s.value}</div>
              <div className="mt-1 text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
