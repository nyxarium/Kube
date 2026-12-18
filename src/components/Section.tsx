import type { ReactNode } from 'react'

type Props = { id?: string; eyebrow?: string; title?: string; children: ReactNode }

export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      {(eyebrow || title) && (
        <header className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              {eyebrow}
            </p>
          )}
          {title && <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>}
        </header>
      )}
      {children}
    </section>
  )
}
