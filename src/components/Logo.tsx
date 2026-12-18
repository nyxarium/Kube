import { useState } from 'react'

export default function Logo() {
  const [failed, setFailed] = useState(false)
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Kube home">
      {failed ? (
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-sm font-bold text-paper" aria-hidden>K</span>
      ) : (
        <img src="/images/kube-logo.svg" alt="" className="h-8 w-8" onError={() => setFailed(true)} />
      )}
      <span className="text-lg font-extrabold tracking-tight">Kube</span>
    </a>
  )
}
