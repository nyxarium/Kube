import { BellRing, RotateCw, Target, Timer } from 'lucide-react'
import Section from './Section'
import { steps } from '../data/content'

const icons = [RotateCw, Timer, Target, BellRing]

export default function HowItWorks() {
  return (
    <Section id="how" eyebrow="How it works" title="Four steps. No menus.">
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([title, text], i) => {
          const Icon = icons[i]
          return (
            <li key={title} className="rounded-3xl border border-line bg-white p-6">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <Icon className="text-accent" aria-hidden />
              </div>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
