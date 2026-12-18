/* « Votre espace est réservé » : fin du tunnel (Figma 307:12444, refonte) */
import { useLocation } from 'react-router-dom'
import { CalendarPlus, CalendarX, Check, ChevronRight, Clock, Mail, MapPin, Phone, Plus, ShieldCheck, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Button } from '../components/ui'
import type { Contact } from './ReservationPage'
import { type Reservation, BOOKED_SPACE, DEFAULT_RESERVATION, capitalize, deadlines, fmtDate, price } from '../data/reservation'

const card = 'rounded-3xl border border-line bg-default'

function Action({ icon, title, sub, danger }: { icon: ReactNode; title: string; sub?: string; danger?: boolean }) {
  return (
    <button className="group flex w-full items-center gap-3 border-b border-line-subtle py-3.5 text-left last:border-b-0">
      <span className={danger ? 'text-fg-danger' : 'text-fg-secondary'}>{icon}</span>
      <span className="flex flex-1 flex-col">
        <span className={`t-md-medium ${danger ? 'text-fg-danger' : 'text-fg group-hover:text-fg-brand'}`}>{title}</span>
        {sub && <span className="t-xs text-fg-secondary">{sub}</span>}
      </span>
      <ChevronRight size={16} className="text-fg-tertiary transition-transform group-hover:translate-x-0.5" />
    </button>
  )
}

export default function ConfirmationPage() {
  const { state } = useLocation()
  const r: Reservation = state?.reservation ?? DEFAULT_RESERVATION
  const email: string = (state?.contact as Contact | undefined)?.email ?? 'malik.benali@atelier-nova.fr'
  const p = price(r)
  const date = new Date(r.date)
  const d = deadlines(r)
  const short = (x: Date) => fmtDate(x).replace(/ \d{4}$/, '')

  const next = [
    { t: 'Confirmation et facture', d: `Envoyées à ${email}, avec le plan d’accès et le règlement intérieur.` },
    { t: 'Votre interlocuteur vous appelle', d: 'Sous 24 h ouvrées, pour caler l’arrivée, la technique et les services sur-mesure.' },
    { t: 'Le jour J, accueil 30 min avant', d: 'Présentez-vous à l’accueil 30 minutes avant le créneau. Badge visiteur remis sur place.' },
  ]

  return (
    <>
      <Header />
      <section className="bg-surface pb-[120px] pt-16">
        <div className="mx-auto flex w-[720px] flex-col gap-6">
          {/* En-tête */}
          <div className="flex flex-col items-center gap-6 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-accent text-fg-inverted"><Check size={32} /></span>
            <div className="flex flex-col items-center gap-3">
              <h1 className="h2 text-fg-brand">Votre espace est réservé</h1>
              <p className="t-lg text-fg-secondary">{capitalize(fmtDate(date))} · {p.slot.label}, {p.slot.hours} · {r.people} participants</p>
              <p className="t-md flex items-center gap-2 text-fg-secondary">
                <Mail size={20} />Confirmation et facture envoyées à <span className="t-md-medium text-fg">{email}</span>
              </p>
            </div>
          </div>

          {/* Photo de l'espace */}
          <div className="relative h-[380px] overflow-hidden rounded-3xl">
            <img src={BOOKED_SPACE.image} alt="" className="absolute inset-0 size-full object-cover" />
            <span className="t-sm absolute right-6 top-6 flex min-h-7 items-center gap-1.5 rounded-full bg-default px-2 py-1 text-fg-secondary">
              <MapPin size={16} />{BOOKED_SPACE.name} · Gare de Lyon
            </span>
          </div>

          <div className="flex justify-center gap-3">
            <Button size="lg" variant="secondary" icon={<CalendarPlus size={20} />}>Ajouter à mon agenda</Button>
            <Button size="lg" to="/" arrow>Retour à l’accueil</Button>
          </div>

          {/* Et maintenant ? + changements : blocs serrés (gap 16, Figma 307:13443) */}
          <div className="flex flex-col gap-4">
          {/* Et maintenant ? */}
          <div className={`${card} flex flex-col gap-7 p-8`}>
            <h2 className="h3 text-fg-brand">Et maintenant ?</h2>
            <ol className="flex flex-col">
              {next.map((s, i) => (
                <li key={s.t} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < next.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-32px)] w-px bg-line" />}
                  <span className="t-md-medium flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-fg-brand">{i + 1}</span>
                  <span className="flex flex-col gap-1 pt-1">
                    <span className="t-md-medium text-fg">{s.t}</span>
                    <span className="t-sm text-fg-secondary">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-stretch gap-4">
            {/* Ce que vous pouvez encore changer */}
            <div className={`${card} flex flex-1 flex-col gap-5 p-7`}>
              <h2 className="h3 text-fg-brand">Ce que vous pouvez encore changer</h2>
              <div className="flex gap-3 rounded-2xl bg-selected p-4">
                <ShieldCheck size={20} className="shrink-0 text-fg-accent" />
                <div className="flex flex-col gap-1">
                  <p className="t-md-medium text-fg">Annulation sans frais jusqu’au {fmtDate(d.free)}</p>
                  <p className="t-sm text-fg-secondary">Ensuite 50 % du montant jusqu’à J-2, puis la totalité à moins de 48 h.</p>
                </div>
              </div>
              <div className="flex flex-col">
                <Action icon={<Users size={20} />} title="Modifier l’effectif" sub={`En ligne jusqu’au ${short(d.people)}`} />
                <Action icon={<Plus size={20} />} title="Ajouter des prestations" sub="Dans la limite des délais de commande" />
                <Action icon={<CalendarX size={20} />} title="Annuler la réservation" danger />
              </div>
            </div>

            {/* Interlocuteur */}
            <div className="flex w-[240px] shrink-0 flex-col gap-5 rounded-[32px] border border-line bg-default p-5">
              <img src="/images/people/sonia.jpg" alt="" className="aspect-square w-full rounded-2xl object-cover" />
              <div className="flex flex-col gap-4">
                <div>
                  <p className="h3 text-fg-brand">Sonia Aubanel</p>
                  <p className="t-sm text-fg-secondary">Event Maker</p>
                </div>
                <div className="t-sm flex flex-col gap-1.5 text-fg">
                  <span className="flex items-center gap-2"><Phone size={16} className="text-fg-secondary" />+33 1 58 78 20 12</span>
                  <span className="flex items-center gap-2"><Mail size={16} className="text-fg-secondary" />s.aubanel@urbanstation.fr</span>
                  <span className="flex items-center gap-2"><Clock size={16} className="text-fg-secondary" />Réponse sous 2 h ouvrées</span>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
