import { ChevronDown } from 'lucide-react'
import Section from './Section'
import { faq, quickStart } from '../data/content'

export default function FAQ() {
  return (
    <Section id="faq" eyebrow="Quick-Start Manual & FAQ" title="Set up in three steps.">
      <div className="grid gap-12 lg:grid-cols-5">
        <ol className="space-y-4 lg:col-span-2">
          {quickStart.map((text, i) => (
            <li key={text} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
              <span className="font-mono font-bold">0{i + 1}</span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <div className="divide-y divide-line border-y border-line lg:col-span-3">
          {faq.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-2 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
