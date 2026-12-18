import { RotateCw, Smartphone } from 'lucide-react'
import Section from './Section'

export default function ProblemSolution() {
  return (
    <Section eyebrow="The problem & the solution" title="Your phone is the wrong tool for focus.">
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-line bg-white p-8">
          <Smartphone className="mb-6 text-muted" aria-hidden />
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Without Kube</p>
          <p className="mt-3 text-2xl font-bold leading-snug">Picking up your phone just to set a timer — and losing 40 minutes scrolling.</p>
        </article>
        <article className="rounded-3xl bg-ink p-8 text-paper">
          <RotateCw className="mb-6 text-accent" aria-hidden />
          <p className="font-mono text-xs uppercase tracking-widest text-paper/70">With Kube</p>
          <p className="mt-3 text-2xl font-bold leading-snug">One physical flip. Zero notifications. Pure flow.</p>
        </article>
      </div>
    </Section>
  )
}
