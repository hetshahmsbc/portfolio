import Section from './Section'
import AnimatedCounter from './AnimatedCounter'
import Learning from './Learning'
import { profile, stats } from '../data/resume'

export default function About() {
  return (
    <Section id="about" kicker="01. About" title="Who I am">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            I'm currently a Software Developer Trainee &amp; AI-Enabled Engineer at{' '}
            <span className="font-semibold text-heading">MSBC Group</span>, where I ship
            production .NET Core modules and build the agentic tooling my team relies on.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:col-span-2">
          {stats.map((s) => (
            <div key={s.label} className="card text-center">
              <div className="text-3xl font-extrabold gradient-text">
                <AnimatedCounter value={s.value} />
              </div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <Learning />
    </Section>
  )
}
