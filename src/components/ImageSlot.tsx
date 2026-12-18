import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

type Props = { src: string; alt: string; note: string; className?: string }

// Shows the real image from /public, or a placeholder with the filename if it's missing.
export default function ImageSlot({ src, alt, note, className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/30 bg-white/60 p-6 text-center ${className}`}>
        <ImageIcon className="h-8 w-8 text-muted" aria-hidden />
        <p className="font-mono text-xs text-muted">Drop your image at<br /><span className="text-ink">public{src}</span></p>
        <p className="text-xs text-muted">{note}</p>
      </div>
    )
  }
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`rounded-2xl ${className}`} />
}
