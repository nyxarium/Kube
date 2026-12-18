import { ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { brand, nav } from '../data/content'

const socials: [string, string][] = [
  ['Facebook', 'https://www.facebook.com/'], // replace with your page
  ['TikTok', 'https://www.tiktok.com/'], // replace with your account
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-muted">{brand.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm font-medium">
          {nav.map(([label, href]) => <a key={href} href={href} className="text-muted hover:text-ink">{label}</a>)}
        </nav>
        <div className="flex flex-col gap-3 text-sm font-medium">
          {socials.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-ink">
              {label}<ArrowUpRight size={14} aria-hidden />
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-line px-5 py-6 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} Kube. All rights reserved.
      </p>
    </footer>
  )
}
