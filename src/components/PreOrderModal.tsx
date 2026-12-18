import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { peso, prices } from '../data/content'

type Props = { open: boolean; student: boolean; onClose: () => void }
type Errors = Partial<Record<'name' | 'contact' | 'qty', string>>

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const fbRe = /^(https?:\/\/)?(www\.|m\.)?(facebook\.com|fb\.com|fb\.me)\/\S+/i
const input = (err?: string) =>
  `mt-1 block min-h-11 w-full rounded-xl border bg-paper px-4 text-base focus-visible:outline-2 focus-visible:outline-ink ${err ? 'border-red-700' : 'border-line'}`

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}

export default function PreOrderModal({ open, student, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [isStudent, setIsStudent] = useState(student)
  const [qty, setQty] = useState('1')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      setIsStudent(student)
      setErrors({})
      setSent(false)
      d.showModal()
    } else if (!open && d.open) d.close()
  }, [open, student])

  const unit = isStudent ? prices.student : prices.retail
  const q = Math.floor(Number(qty))
  const qtyOk = Number.isInteger(q) && q >= 1 && q <= 10

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e: Errors = {}
    if (name.trim().length < 2) e.name = 'Please enter your name.'
    if (!emailRe.test(contact.trim()) && !fbRe.test(contact.trim())) e.contact = 'Enter a valid email or Facebook profile link.'
    if (!qtyOk) e.qty = 'Choose between 1 and 10 units.'
    setErrors(e)
    // TODO: when you have a backend, form service or Google Form, send { name, contact, isStudent, qty } here.
    if (Object.keys(e).length === 0) setSent(true)
  }

  const handleClose = () => {
    if (sent) { setName(''); setContact(''); setQty('1') }
    onClose()
  }

  return (
    <dialog ref={ref} aria-labelledby="preorder-title" onClose={handleClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-0 text-ink backdrop:bg-ink/60">
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="preorder-title" className="text-2xl font-extrabold tracking-tight">Reserve your Kube</h2>
          <button onClick={() => ref.current?.close()} aria-label="Close" className="-mr-2 -mt-2 grid h-11 w-11 place-items-center rounded-full hover:bg-paper">
            <X aria-hidden />
          </button>
        </div>
        {sent ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-accent" aria-hidden />
            <h3 className="mt-4 text-xl font-bold">You're on the list, {name.trim().split(' ')[0]}!</h3>
            <p className="mt-2 text-muted">
              Your reservation request for {q} Kube{q > 1 ? 's' : ''} ({peso(unit * q)}) is in. We'll reach out at {contact.trim()} with next steps.
            </p>
            <button className="btn-accent mt-6" onClick={() => ref.current?.close()}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <Field id="name" label="Name" error={errors.name}>
              <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className={input(errors.name)} />
            </Field>
            <Field id="contact" label="Email or Facebook link" error={errors.contact}>
              <input id="contact" value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="email"
                aria-invalid={!!errors.contact} aria-describedby={errors.contact ? 'contact-err' : undefined} className={input(errors.contact)} />
            </Field>
            <label className="flex min-h-11 items-center justify-between gap-4 rounded-xl border border-line bg-paper px-4 py-2 text-sm font-semibold">
              <span>
                Student discount
                <span className="block font-normal text-muted">{peso(prices.student)} instead of {peso(prices.retail)}</span>
              </span>
              <input type="checkbox" role="switch" checked={isStudent} onChange={(e) => setIsStudent(e.target.checked)} className="h-5 w-5 accent-accent" />
            </label>
            <Field id="qty" label="Quantity (max 10)" error={errors.qty}>
              <input id="qty" type="number" inputMode="numeric" min={1} max={10} value={qty} onChange={(e) => setQty(e.target.value)}
                aria-invalid={!!errors.qty} aria-describedby={errors.qty ? 'qty-err' : undefined} className={input(errors.qty)} />
            </Field>
            <p className="flex justify-between border-t border-line pt-4 font-mono text-sm">
              <span>Total</span>
              <span className="font-bold">{qtyOk ? peso(unit * q) : '—'}</span>
            </p>
            <button type="submit" className="btn-accent w-full">Reserve my Kube</button>
          </form>
        )}
      </div>
    </dialog>
  )
}
