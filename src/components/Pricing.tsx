import { Package } from 'lucide-react'
import Section from './Section'
import { boxItems, peso, prices } from '../data/content'

export default function Pricing({ onPreOrder }: { onPreOrder: (student: boolean) => void }) {
  return (
    <Section id="pricing" eyebrow="Pricing" title="Pre-order your Kube.">
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border-2 border-ink bg-white p-8">
          <p className="inline-flex rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">Student Early-Bird</p>
          <p className="mt-5 font-mono text-5xl font-bold">{peso(prices.student)}</p>
          <p className="mt-2 text-muted">Introductory student pre-order price. Limited launch batch.</p>
          <button className="btn-accent mt-8 w-full" onClick={() => onPreOrder(true)}>Pre-Order</button>
        </article>
        <article className="rounded-3xl border border-line bg-white p-8">
          <p className="inline-flex rounded-full border border-line px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-muted">Standard Retail</p>
          <p className="mt-5 font-mono text-5xl font-bold">{peso(prices.retail)}</p>
          <p className="mt-2 text-muted">Regular price for everyone else.</p>
          <button className="btn-ghost mt-8 w-full" onClick={() => onPreOrder(false)}>Pre-Order</button>
        </article>
      </div>
      <div className="mt-6 rounded-3xl border border-line bg-white p-8">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">What's in the box</h3>
        <ul className="grid gap-3 sm:grid-cols-3">
          {boxItems.map((item) => (
            <li key={item} className="flex items-center gap-3 font-medium">
              <Package className="text-accent" size={20} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
