import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { nav } from '../data/content'

export default function Navbar({ onPreOrder }: { onPreOrder: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Primary">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="text-muted transition-colors hover:text-ink">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button onClick={onPreOrder} className="btn-accent">Pre-Order</button>
          <button className="grid h-11 w-11 place-items-center md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper px-5 py-2 md:hidden" aria-label="Mobile">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 font-medium">{label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
