/* « Votre espace est réservé » : fin du tunnel. Pas encore dans Figma, dessiné sur le modèle du tunnel (256:2901). */
import { useLocation } from 'react-router-dom'
import { CalendarPlus, Check, Mail, MapPin, Phone } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BookingSummary from '../components/BookingSummary'
import { Button, MetroLine, Point, TagMetro } from '../components/ui'
import { ChangeBox, type Contact } from './ReservationPage'
import { type Reservation, BOOKED_SPACE, DEFAULT_RESERVATION, capitalize, deadlines, fmtDate, price } from '../data/reservation'

export default function ConfirmationPage() {
  const { state } = useLocation()
  const r: Reservation = state?.reservation ?? DEFAULT_RESERVATION
  const email: string = (state?.contact as Contact | undefined)?.email ?? 'malik.benali@atelier-nova.fr'
  const p = price(r)
  const date = new Date(r.date)
  const ref = `US-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}-4812`

  const next = [
    { t: 'Confirmation et facture', d: `Envoyées à ${email}, avec le plan d’accès et le règlement intérieur.` },
    { t: 'Votre interlocuteur vous appelle', d: 'Sous 24 h ouvrées, pour caler l’arrivée, la technique et les services sur-mesure.' },
    { t: 'Le jour J', d: `Accueil sur place 30 minutes avant le début du créneau (${p.slot.hours}). Badge visiteur remis à l’arrivée.` },
  ]

  return (
    <>
      <Header />
      <section className="bg-brand-subtle pb-20 pt-10">
        <div className="container-us flex items-start gap-10">
          <div className="flex min-w-0 flex-1 flex-col gap-8">
            {/* En-tête */}
            <div className="flex flex-col gap-4">
              <span className="flex size-14 items-center justify-center rounded-full bg-accent text-fg-inverted shadow-raised"><Check size={28} strokeWidth={2.5} /></span>
              <TagMetro>Réservation confirmée</TagMetro>
              <h1 className="h2 text-fg-brand">Votre espace est réservé</h1>
              <p className="t-lg text-fg-secondary">
                {capitalize(fmtDate(date))}, {p.slot.label.toLowerCase()} · {r.people} participants.<br />
                Référence <span className="t-lg-medium text-fg">{ref}</span>, à rappeler à votre interlocuteur.
              </p>
            </div>

            {/* Carte principale */}
            <div className="flex flex-col gap-6 rounded-3xl border border-line bg-default p-8">
              <div className="flex flex-col gap-2">
                <p className="h3 text-fg-brand">Et maintenant ?</p>
              </div>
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
              <hr className="border-line-subtle" />
              {/* Accès + interlocuteur */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2 rounded-2xl border border-line-subtle p-4">
                  <p className="caption text-fg-secondary">Accès</p>
                  <p className="t-md-medium flex items-center gap-2 text-fg"><MapPin size={18} className="text-fg-brand" />{BOOKED_SPACE.address}</p>
                  <p className="t-sm flex items-center gap-1.5 text-fg-secondary">
                    {BOOKED_SPACE.metro.lines.map((l) => <MetroLine key={l} n={l} size={18} />)}
                    {BOOKED_SPACE.metro.station}<Point />{BOOKED_SPACE.metro.walk}
                  </p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-line-subtle p-4">
                  <img src="/images/people/camille.png" alt="" className="size-12 shrink-0 rounded-full object-cover" />
                  <div className="flex min-w-0 flex-col gap-1">
                    <p className="caption text-fg-secondary">Votre interlocuteur</p>
                    <p className="t-md-medium text-fg">Camille Laurent</p>
                    <p className="t-sm flex items-center gap-3 text-fg-secondary">
                      <span className="flex items-center gap-1"><Phone size={14} />01 58 78 20 00</span>
                      <span className="flex items-center gap-1"><Mail size={14} />E-mail</span>
                    </p>
                  </div>
                </div>
              </div>
              <ChangeBox d={deadlines(r)} />
              <div className="flex gap-3">
                <Button size="lg" variant="secondary" icon={<CalendarPlus size={20} />}>Ajouter à mon agenda</Button>
                <Button size="lg" to="/" arrow>Retour à l’accueil</Button>
              </div>
            </div>
          </div>
          <aside className="sticky top-[72px] w-[360px] shrink-0 pt-[38px]">
            <BookingSummary r={r} paid={state?.pay !== 'transfer' && state?.pay !== 'po'} />
          </aside>
        </div>
      </section>
      <Footer />
    </>
  )
}
