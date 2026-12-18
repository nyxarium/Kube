import { Check, X } from 'lucide-react'
import Section from './Section'
import { compareCols, compareRows } from '../data/content'

export default function Compare() {
  return (
    <Section id="compare" eyebrow="Compare" title="Kube vs. the usual suspects.">
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="p-4 font-mono text-xs font-medium uppercase tracking-wider text-muted">Feature</th>
              {compareCols.map((c, i) => (
                <th key={c} scope="col" className={`p-4 text-center font-bold ${i === 0 ? 'bg-ink text-paper' : ''}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compareRows.map(([label, ...vals]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="p-4 font-medium">{label}</th>
                {vals.map((v, i) => (
                  <td key={i} className={`p-4 text-center ${i === 0 ? 'bg-paper' : ''}`}>
                    {v ? <Check className="mx-auto text-accent" aria-hidden /> : <X className="mx-auto text-muted" aria-hidden />}
                    <span className="sr-only">{v ? 'Yes' : 'No'}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
