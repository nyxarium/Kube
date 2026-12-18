import { Activity, Cpu, Thermometer } from 'lucide-react'

const gauges = [[Cpu, 'CPU usage'], [Activity, 'RAM load'], [Thermometer, 'System temps']] as const

export default function Roadmap() {
  return (
    <section id="roadmap" className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="inline-flex rounded-full border border-accent px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-accent">Future Development</span>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-paper/70">Coming soon / Future roadmap</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Kube Link</h2>
          <p className="mt-5 max-w-lg text-lg text-paper/80">
            Because Kube already runs on a Wi-Fi-capable ESP32 and a full-color circular display, future updates may introduce Kube Link, a plug-and-play Windows companion app that lets Kube double as a real-time PC hardware gauge.
          </p>
          <p className="mt-4 text-sm text-paper/70">Planned only. Kube Link is not part of the current MVP and has no release date yet.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" aria-label="Planned gauge modes">
          {gauges.map(([Icon, label]) => (
            <li key={label} className="rounded-2xl border border-paper/15 bg-paper/5 p-6">
              <Icon className="mb-6 text-accent" aria-hidden />
              <p className="font-mono text-sm">{label}</p>
              <p className="mt-1 text-xs text-paper/70">Planned</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
