import { Cpu, GraduationCap, HeartPulse, Recycle } from 'lucide-react'
import Section from './Section'
import { sdgs } from '../data/content'

const icons = [HeartPulse, GraduationCap, Cpu, Recycle]

export default function SDGs() {
  return (
    <Section eyebrow="Impact" title="Built with the UN SDGs in mind.">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {sdgs.map(([num, title, text], i) => {
          const Icon = icons[i]
          return (
            <li key={num} className="rounded-3xl border border-line bg-white p-6">
              <Icon className="mb-6 text-accent" aria-hidden />
              <p className="font-mono text-xs uppercase tracking-widest text-muted">{num}</p>
              <h3 className="mt-1 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
