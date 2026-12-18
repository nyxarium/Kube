import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ImageSlot from './ImageSlot'
import { brand, peso, prices } from '../data/content'

export default function Hero({ onPreOrder }: { onPreOrder: () => void }) {
  const reduce = useReducedMotion()
  return (
    <section id="top" className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:pt-24">
      <div>
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted">{brand.sub}</p>
        <h1 className="text-6xl font-extrabold leading-[1.02] tracking-tight lg:text-7xl">
          Flip.<br />Focus.<br /><span className="text-accent">Finish.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted">
          Set a timer without ever touching your phone. Rotate the cube to a preset face and your countdown starts on its own, with no menus and no notifications.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={onPreOrder} className="btn-accent">
            Reserve Early-Bird — {peso(prices.student)}
            <ArrowRight size={16} aria-hidden />
          </button>
          <a href="#demo" className="btn-ghost">Try Interactive Demo</a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-md">
        <motion.div animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <ImageSlot src="/images/kube-render.png" alt="Kube smart Pomodoro cube" note="3D product render. Square, transparent PNG works best." className="aspect-square w-full object-contain" />
        </motion.div>
        <div className="mx-auto mt-2 h-4 w-2/3 rounded-full bg-ink/15 blur-xl" aria-hidden />
      </div>
    </section>
  )
}
