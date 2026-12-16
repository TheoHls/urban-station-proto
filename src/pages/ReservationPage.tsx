/* Tunnel de réservation (Figma 256:2901 « Réservation · Étape 1 · Créneau »).
   4 états : une étape ouverte à la fois, les précédentes repliées (résumé + Modifier), les suivantes grisées.
   Étapes 2 à 4 : pas encore dans Figma, dessinées sur le modèle de l'étape 1. */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CalendarCheck, Check, ChevronLeft, CreditCard, FileText, Landmark, Lock } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BookingSummary from '../components/BookingSummary'
import { Button, Chip, Stepper, cx } from '../components/ui'
import { CUSTOM_SERVICES, STANDARD_SERVICES } from '../data/spaces'
import { type Reservation, BOOKED_SPACE, DEFAULT_RESERVATION, capitalize, deadlines, eur, fmtDate, price } from '../data/reservation'

const STEPS = [
  { short: 'Créneau', open: 'Vérifiez votre créneau' },
  { short: 'Services', open: 'Ajoutez des services' },
  { short: 'Coordonnées', open: 'Vos coordonnées' },
  { short: 'Paiement', open: 'Paiement' },
]

export type Contact = { firstName: string; lastName: string; email: string; phone: string; company: string; po: string; address: string }
const DEFAULT_CONTACT: Contact = {
  firstName: 'Malik', lastName: 'Benali', email: 'malik.benali@atelier-nova.fr', phone: '06 12 34 56 78',
  company: 'Atelier Nova', po: '', address: '12 rue de la Roquette, 75011 Paris',
}

export default function ReservationPage() {
  const nav = useNavigate()
  const location = useLocation()
  const [r, setR] = useState<Reservation>(location.state?.reservation ?? DEFAULT_RESERVATION)
  const [contact, setContact] = useState<Contact>(DEFAULT_CONTACT)
  const [step, setStep] = useState(0)
  const [pay, setPay] = useState<'card' | 'transfer' | 'po'>('card')
  const [cgv, setCgv] = useState(false)
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const prev = useRef(0)

  // À chaque changement d'étape, ramène l'étape ouverte en haut de l'écran
  useEffect(() => {
    if (prev.current === step) return
    prev.current = step
    const el = refs.current[step]
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72 - 24, behavior: 'smooth' })
  }, [step])

  const p = price(r)
  const set = (patch: Partial<Reservation>) => setR((v) => ({ ...v, ...patch }))
  const toggle = (key: 'services' | 'custom', id: string) => set({ [key]: r[key].includes(id) ? r[key].filter((x) => x !== id) : [...r[key], id] })
  const contactOk = contact.firstName && contact.lastName && /.+@.+\..+/.test(contact.email) && contact.phone && contact.company && contact.address

  const summaries = [
    `${capitalize(fmtDate(new Date(r.date), false))} · ${p.slot.label} · ${r.people} participants`,
    p.services.length || r.custom.length
      ? [...p.services.map((s) => s.label), ...r.custom].join(', ')
      : 'Aucun service ajouté',
    `${contact.firstName} ${contact.lastName} · ${contact.company} · ${contact.email}`,
    '',
  ]

  const content = [
    <StepSlot key="1" r={r} onPeople={(people) => set({ people })} onNext={() => setStep(1)} />,
    <StepServices key="2" r={r} toggle={toggle} onNext={() => setStep(2)} />,
    <StepContact key="3" r={r} c={contact} setC={(patch) => setContact((v) => ({ ...v, ...patch }))} ok={!!contactOk} onNext={() => setStep(3)} />,
    <StepPayment key="4" r={r} c={contact} pay={pay} setPay={setPay} cgv={cgv} setCgv={setCgv}
      onNext={() => nav('/confirmation', { state: { reservation: r, contact, pay } })} />,
  ]

  return (
    <>
      <Header />
      <section className="bg-brand-subtle pb-20 pt-10">
        <div className="container-us">
          <div className="relative flex items-center">
            <button onClick={() => nav(-1)} aria-label="Retour à la fiche" className="absolute -left-14 top-1 flex size-10 items-center justify-center rounded-full bg-default text-fg transition-shadow hover:shadow-raised">
              <ChevronLeft size={20} />
            </button>
            <h1 className="h2 text-fg-brand">Confirmer et réserver</h1>
          </div>
          <div className="flex items-start gap-10">
            <div className="flex min-w-0 flex-1 flex-col gap-4 py-8">
              {STEPS.map((s, i) => (
                <div key={s.short} ref={(el) => { refs.current[i] = el }}>
                  {i === step ? (
                    <div className="flex flex-col gap-6 rounded-3xl border border-line bg-default p-8">{content[i]}</div>
                  ) : i < step ? (
                    <div className="flex items-center gap-4 rounded-3xl border border-line bg-default px-8 py-6">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-fg-inverted"><Check size={16} strokeWidth={2.5} /></span>
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <p className="h3 text-fg-brand">{i + 1}. {s.short}</p>
                        <p className="t-sm truncate text-fg-secondary">{summaries[i]}</p>
                      </div>
                      <button onClick={() => setStep(i)} className="t-sm text-fg underline decoration-line underline-offset-4 hover:text-fg-brand">Modifier</button>
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-line bg-default p-8"><p className="h3 text-fg-tertiary">{i + 1}. {s.short}</p></div>
                  )}
                </div>
              ))}
            </div>
            <aside className="sticky top-[72px] w-[360px] shrink-0 py-8">
              <BookingSummary r={r} />
            </aside>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

/* ---------- Briques communes ---------- */
function StepHead({ n, sub }: { n: number; sub: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="h3 text-fg-brand">{n}. {STEPS[n - 1].open}</h2>
      <p className="t-md text-fg-secondary">{sub}</p>
    </div>
  )
}
const Hr = () => <hr className="border-line-subtle" />

function Action({ r, label, onNext, disabled, note }: { r: Reservation; label: string; onNext: () => void; disabled?: boolean; note?: ReactNode }) {
  const p = price(r)
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col">
        <span className="t-md-medium text-fg">Total ferme {eur(p.ht)} HT</span>
        <span className="t-sm text-fg-secondary">{note ?? `${eur(p.ttc)} TTC`}</span>
      </div>
      <Button size="lg" onClick={onNext} disabled={disabled}>{label}</Button>
    </div>
  )
}

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <span className={cx('flex size-5 shrink-0 items-center justify-center rounded border transition-colors', checked ? 'border-line-accent bg-accent text-fg-inverted' : 'border-line bg-default')}>
      {checked && <Check size={14} />}
    </span>
  )
}

/* ---------- Étape 1 : créneau (Figma 256:2939) ---------- */
function StepSlot({ r, onPeople, onNext }: { r: Reservation; onPeople: (n: number) => void; onNext: () => void }) {
  const p = price(r)
  const d = deadlines(r)
  const rows = [
    ['Espace', BOOKED_SPACE.name],
    ['Date', capitalize(fmtDate(new Date(r.date)))],
    ['Horaires', `${p.slot.label} · ${p.slot.hours}`],
    ['Disposition', p.config.label],
    ['Prix de l’espace', `${eur(p.space)} HT`],
  ]
  return (
    <>
      <StepHead n={1} sub="Ce créneau est conservé à votre nom le temps de finaliser. Rien n’est engagé tant que vous n’avez pas validé le paiement." />
      <div className="flex flex-col">
        {rows.map(([l, v], i) => (
          <div key={l}>
            {i > 0 && <Hr />}
            <div className="t-md flex items-center justify-between py-3"><span className="text-fg-secondary">{l}</span><span className="t-md-medium text-fg">{v}</span></div>
          </div>
        ))}
      </div>
      <div className="t-sm flex gap-6">
        <Link to="/espaces/auteuil" className="text-fg hover:text-fg-brand">Voir la fiche de l’espace</Link>
        <Link to="/espaces/auteuil" className="text-fg hover:text-fg-brand">Changer de créneau</Link>
      </div>
      <Hr />
      <div className="flex items-end gap-3">
        <div className="flex flex-1 flex-col gap-3">
          <p className="t-lg-medium text-fg">Nombre de participants</p>
          <p className="t-sm max-w-[446px] text-fg-secondary">De 1 à {BOOKED_SPACE.capacity} pour l’{BOOKED_SPACE.name}. Au-delà de J-3, la modification passe par votre interlocuteur : l’espace et le traiteur sont alors déjà engagés.</p>
        </div>
        <div className="w-40"><Stepper value={r.people} onChange={onPeople} max={BOOKED_SPACE.capacity} /></div>
      </div>
      <Hr />
      <ChangeBox d={d} />
      <Action r={r} label="Continuer vers les services" onNext={onNext} />
    </>
  )
}

export function ChangeBox({ d, className }: { d: ReturnType<typeof deadlines>; className?: string }) {
  const items = [
    `Annulation sans frais jusqu’à 7 jours avant, soit le ${fmtDate(d.free)}.`,
    'Entre 7 et 2 jours : 50 % du montant. Moins de 48 h : montant dû en totalité.',
    `Modification de l’effectif en ligne jusqu’à J-3 (${fmtDate(d.people, false)}), dans la limite de la capacité.`,
    'Ajout de prestations possible après réservation, dans la limite des délais de commande.',
  ]
  return (
    <div className={cx('flex flex-col gap-2 rounded-xl bg-brand-subtle p-4', className)}>
      <p className="t-md-medium flex items-center gap-2 text-fg"><CalendarCheck size={20} className="text-fg-brand" />Ce que vous pourrez encore changer</p>
      {items.map((t) => (
        <p key={t} className="t-sm flex items-center gap-2 text-fg-secondary"><Check size={16} className="shrink-0 text-fg-accent" />{t}</p>
      ))}
    </div>
  )
}

/* ---------- Étape 2 : services ---------- */
function StepServices({ r, toggle, onNext }: { r: Reservation; toggle: (k: 'services' | 'custom', id: string) => void; onNext: () => void }) {
  return (
    <>
      <StepHead n={2} sub={`Prix par personne, calculés pour ${r.people} participants. Vous pourrez en ajouter jusqu’à J-3.`} />
      <div className="flex flex-col overflow-hidden rounded-2xl border border-line">
        {STANDARD_SERVICES.map((s, i) => {
          const on = r.services.includes(s.id)
          return (
            <button key={s.id} onClick={() => toggle('services', s.id)}
              className={cx('flex items-center gap-4 p-3 pr-5 text-left transition-colors', i > 0 && 'border-t border-line-subtle', on ? 'bg-selected' : 'hover:bg-surface')}>
              <img src={s.image} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" />
              <span className="flex flex-1 flex-col gap-0.5">
                <span className={cx('t-md-medium', on ? 'text-fg-accent' : 'text-fg')}>{s.label}</span>
                <span className="t-sm text-fg-secondary">{eur(s.price, false)} HT / couvert</span>
              </span>
              <span className={cx('t-md-medium whitespace-nowrap transition-opacity', on ? 'text-fg-accent' : 'opacity-0')}>{eur(s.price * r.people)}</span>
              <Checkbox checked={on} />
            </button>
          )
        })}
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <p className="t-lg-medium text-fg">Services sur-mesure</p>
          <p className="t-sm text-fg-secondary">Sur devis, hors total : votre interlocuteur vous rappelle sous 24 h ouvrées.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CUSTOM_SERVICES.map((s) => <Chip key={s} selected={r.custom.includes(s)} onClick={() => toggle('custom', s)}>{s}</Chip>)}
        </div>
        {r.custom.length > 0 && (
          <textarea rows={3} placeholder="Précisez votre besoin (facultatif) : menu, horaires de service, matériel…"
            className="t-md w-full resize-none rounded-2xl border border-line bg-default px-4 py-3 text-fg outline-none placeholder:text-fg-tertiary focus:border-line-accent" />
        )}
      </div>
      <Hr />
      <Action r={r} label="Continuer vers vos coordonnées" onNext={onNext} />
    </>
  )
}

/* ---------- Étape 3 : coordonnées ---------- */
function Field({ label, value, onChange, onFocus, type = 'text', placeholder, optional, className }: { label: string; value: string; onChange: (v: string) => void; onFocus?: () => void; type?: string; placeholder?: string; optional?: boolean; className?: string }) {
  return (
    <label className={cx('flex flex-col gap-1', className)}>
      <span className="caption pl-4 text-fg-secondary">{label}{optional && <span className="normal-case"> (facultatif)</span>}</span>
      <input type={type} value={value} placeholder={placeholder} onFocus={onFocus} onChange={(e) => onChange(e.target.value)}
        className="t-md h-11 rounded-full border border-line bg-default px-4 text-fg outline-none transition-colors placeholder:text-fg-tertiary hover:border-fg-tertiary focus:border-line-accent" />
    </label>
  )
}

function StepContact({ r, c, setC, ok, onNext }: { r: Reservation; c: Contact; setC: (p: Partial<Contact>) => void; ok: boolean; onNext: () => void }) {
  return (
    <>
      <StepHead n={3} sub="Pré-remplies depuis votre compte. Elles figureront sur la confirmation et sur la facture." />
      <div className="grid grid-cols-2 gap-x-4 gap-y-5">
        <Field label="Prénom" value={c.firstName} onChange={(v) => setC({ firstName: v })} />
        <Field label="Nom" value={c.lastName} onChange={(v) => setC({ lastName: v })} />
        <Field label="E-mail professionnel" type="email" value={c.email} onChange={(v) => setC({ email: v })} />
        <Field label="Téléphone" type="tel" value={c.phone} onChange={(v) => setC({ phone: v })} />
        <Field label="Société" value={c.company} onChange={(v) => setC({ company: v })} />
        <Field label="N° de bon de commande" optional placeholder="Ex. PO-2027-0142" value={c.po} onChange={(v) => setC({ po: v })} />
        <Field label="Adresse de facturation" className="col-span-2" value={c.address} onChange={(v) => setC({ address: v })} />
      </div>
      <Hr />
      <Action r={r} label="Continuer vers le paiement" onNext={onNext} disabled={!ok} />
    </>
  )
}

/* ---------- Étape 4 : paiement ---------- */
const METHODS = [
  { id: 'card', label: 'Carte bancaire', detail: 'Débit à la validation', icon: CreditCard },
  { id: 'transfer', label: 'Virement', detail: 'À 30 jours, sur facture', icon: Landmark },
  { id: 'po', label: 'Bon de commande', detail: 'Comptes entreprise', icon: FileText },
] as const

function StepPayment({ r, c, pay, setPay, cgv, setCgv, onNext }: {
  r: Reservation; c: Contact; pay: 'card' | 'transfer' | 'po'; setPay: (v: 'card' | 'transfer' | 'po') => void; cgv: boolean; setCgv: (v: boolean) => void; onNext: () => void
}) {
  const p = price(r)
  const [card, setCard] = useState({ number: '', exp: '', cvc: '', holder: `${c.firstName} ${c.lastName}` })
  const [po, setPo] = useState(c.po)
  // Proto : au clic sur un champ carte, on remplit une carte de test pour aller vite
  const fillCard = () => { if (!card.number) setCard((v) => ({ ...v, number: '4242 4242 4242 4242', exp: '12 / 29', cvc: '123' })) }
  return (
    <>
      <StepHead n={4} sub="Le créneau vous est confirmé dès la validation. Vous recevez la confirmation et la facture par e-mail." />
      <div className="grid grid-cols-3 gap-3">
        {METHODS.map((m) => {
          const on = pay === m.id
          return (
            <button key={m.id} onClick={() => setPay(m.id)}
              className={cx('flex flex-col gap-3 rounded-2xl border p-4 text-left transition-[border-color,box-shadow] duration-200',
                on ? 'border-line-accent bg-selected shadow-[0_0_0_1px_var(--border-accent)]' : 'border-line bg-default hover:border-fg-tertiary hover:shadow-raised')}>
              <span className="flex items-center justify-between">
                <m.icon size={22} className={on ? 'text-fg-accent' : 'text-fg-brand'} />
                <span className={cx('flex size-5 items-center justify-center rounded-full border', on ? 'border-line-accent bg-accent' : 'border-line')}>{on && <span className="size-2 rounded-full bg-default" />}</span>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className={cx('t-md-medium', on ? 'text-fg-accent' : 'text-fg')}>{m.label}</span>
                <span className={cx('t-sm', on ? 'text-fg-accent' : 'text-fg-secondary')}>{m.detail}</span>
              </span>
            </button>
          )
        })}
      </div>

      {pay === 'card' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-4 gap-x-4 gap-y-5">
            <Field label="Numéro de carte" className="col-span-2" placeholder="1234 1234 1234 1234" onFocus={fillCard} value={card.number} onChange={(v) => setCard({ ...card, number: v })} />
            <Field label="Expiration" placeholder="MM / AA" onFocus={fillCard} value={card.exp} onChange={(v) => setCard({ ...card, exp: v })} />
            <Field label="Cryptogramme" placeholder="123" onFocus={fillCard} value={card.cvc} onChange={(v) => setCard({ ...card, cvc: v })} />
            <Field label="Titulaire de la carte" className="col-span-4" value={card.holder} onChange={(v) => setCard({ ...card, holder: v })} />
          </div>
          <p className="t-xs flex items-center gap-1.5 text-fg-secondary"><Lock size={14} />Paiement sécurisé (3-D Secure). Urban Station ne conserve pas vos données bancaires.</p>
        </div>
      )}
      {pay === 'transfer' && (
        <div className="t-sm flex flex-col gap-1 rounded-xl bg-brand-subtle p-4 text-fg-secondary">
          <p className="t-md-medium text-fg">Facture envoyée à {c.email}</p>
          <p>Le RIB figure sur la facture. Règlement à 30 jours, au plus tard la veille de l’évènement. Le créneau est confirmé dès maintenant.</p>
        </div>
      )}
      {pay === 'po' && (
        <Field label="N° de bon de commande" placeholder="Ex. PO-2027-0142" onFocus={() => !po && setPo('PO-2027-0142')} value={po} onChange={setPo} />
      )}

      <button onClick={() => setCgv(!cgv)} className="t-sm flex items-center gap-3 text-left text-fg">
        <Checkbox checked={cgv} />
        <span>J’accepte les <a href="#" onClick={(e) => e.stopPropagation()} className="underline underline-offset-4">conditions générales de vente</a> et les conditions d’annulation (étape 1).</span>
      </button>
      <Hr />
      <Action r={r} onNext={onNext} disabled={!cgv || (pay === 'po' && !po)}
        label={pay === 'card' ? `Payer ${eur(p.ttc)}` : 'Confirmer la réservation'}
        note={pay === 'card' ? `${eur(p.ttc)} TTC, débités maintenant` : `${eur(p.ttc)} TTC, à régler sur facture`} />
    </>
  )
}
