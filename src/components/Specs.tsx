import Section from './Section'
import ImageSlot from './ImageSlot'
import { cubeFaces, specs } from '../data/content'

export default function Specs() {
  return (
    <Section id="specs" eyebrow="Hardware" title="Engineered like an instrument.">
      <div className="grid gap-10 lg:grid-cols-2">
        <dl className="divide-y divide-line border-y border-line">
          {specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-3 gap-4 py-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted">{k}</dt>
              <dd className="col-span-2 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <ImageSlot src="/images/kube-blueprint.svg" alt="Technical blueprint of Kube" note="Technical blueprint, SVG or PNG." className="aspect-[4/3] w-full object-contain" />
      </div>
      <h3 className="mb-4 mt-16 font-mono text-xs uppercase tracking-widest text-muted">Cube faces</h3>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {cubeFaces.map(([face, desc]) => (
          <li key={face} className="rounded-2xl border border-line bg-white p-5">
            <p className="font-mono text-2xl font-bold">{face}</p>
            <p className="mt-1 text-sm text-muted">{desc}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
