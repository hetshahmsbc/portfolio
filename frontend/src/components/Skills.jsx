import Section from './Section'
import { skills } from '../data/resume'

export default function Skills() {
  return (
    <Section id="skills" kicker="04. Skills" title="My toolkit">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category} className="card">
            <h3 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-accent-cyan">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
