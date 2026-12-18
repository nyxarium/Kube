import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import Section from './Section'
import { faces } from '../data/content'

const R = 96
const C = 2 * Math.PI * R
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function FlipDemo() {
  const reduce = useReducedMotion()
  const [faceId, setFaceId] = useState('focus')
  const face = faces.find((f) => f.id === faceId) ?? faces[0]
  const total = face.mins * 60
  const [left, setLeft] = useState(total)
  const [running, setRunning] = useState(false)
  const standby = face.mins === 0
  const done = !standby && left === 0
  const progress = total ? left / total : 0

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    return () => clearInterval(t)
  }, [running])

  useEffect(() => {
    if (running && left === 0) setRunning(false)
  }, [running, left])

  // Flipping a face resets the countdown and starts it automatically, like the real cube.
  const flip = (id: string) => {
    const f = faces.find((x) => x.id === id)
    if (!f) return
    setFaceId(id)
    setLeft(f.mins * 60)
    setRunning(f.mins > 0)
  }
  const toggle = () => {
    if (done) { setLeft(total); setRunning(true); return }
    setRunning((r) => !r)
  }
  const reset = () => { setLeft(total); setRunning(false) }

  const status = standby ? 'Standby: Kube sleeps to save battery.' : done ? 'Chime! Session complete.' : running ? 'Counting down...' : 'Paused.'

  return (
    <Section id="demo" eyebrow="Interactive demo" title="Flip Kube. Watch it start.">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="mx-auto w-full max-w-sm rounded-[2.5rem] border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(30,36,43,0.35)]">
          <div className="grid aspect-square place-items-center rounded-[1.75rem] bg-paper">
            <div className="relative grid h-64 w-64 place-items-center rounded-full bg-ink" style={{ perspective: 600 }}>
              <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
                <circle cx="110" cy="110" r={R} fill="none" stroke="#2F3840" strokeWidth="8" />
                <circle cx="110" cy="110" r={R} fill="none" stroke="#F05A28" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={C} strokeDashoffset={C * (1 - progress)}
                  style={{ transition: reduce ? 'none' : 'stroke-dashoffset 1s linear' }} />
              </svg>
              <AnimatePresence mode="wait">
                <motion.div key={faceId} className="relative text-center text-paper"
                  initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { rotateX: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}>
                  {standby ? (
                    <>
                      <p className="font-mono text-4xl font-bold">K</p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-paper/70">Sleep</p>
                    </>
                  ) : (
                    <>
                      <p className="font-mono text-5xl font-bold tabular-nums">{fmt(left)}</p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-paper/70">{done ? 'Time to rest' : face.desc}</p>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-5 max-w-md text-muted">Pick a face to simulate flipping the cube. Just like the real thing, the countdown starts automatically.</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Kube faces">
            {faces.map((f) => (
              <button key={f.id} onClick={() => flip(f.id)} aria-pressed={f.id === faceId}
                className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${f.id === faceId ? 'border-ink bg-ink text-paper' : 'border-line bg-white hover:border-ink'}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button className="btn-accent" onClick={toggle} disabled={standby}>
              {running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button className="btn-ghost" onClick={reset} disabled={standby}>
              <RotateCcw size={16} aria-hidden />
              Reset
            </button>
          </div>
          <p className="mt-6 font-mono text-xs text-muted" role="status">{status}</p>
        </div>
      </div>
    </Section>
  )
}
