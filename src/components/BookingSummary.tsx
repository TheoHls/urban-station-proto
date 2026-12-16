/* Carte de réservation du tunnel (Figma 262:10670) : photo, espace, détail du prix. */
import { type Reservation, BOOKED_SPACE, eur, fmtDate, price } from '../data/reservation'

function Row({ l, d, v, strike }: { l: string; d?: string; v: string; strike?: boolean }) {
  return (
    <div className="t-sm flex items-end gap-4 text-fg-inverted-secondary">
      <span className="flex flex-1 flex-col">{l}{d && <span>{d}</span>}</span>
      <span className={strike ? 'whitespace-nowrap line-through' : 'whitespace-nowrap'}>{v}</span>
    </div>
  )
}
const Sep = () => <hr className="border-white/15" />

export default function BookingSummary({ r, paid }: { r: Reservation; paid?: boolean }) {
  const p = price(r)
  return (
    <div className="overflow-hidden rounded-3xl border border-line-subtle bg-brand shadow-raised">
      <img src={BOOKED_SPACE.image} alt="" className="h-[200px] w-full object-cover" />
      <div className="flex flex-col gap-4 px-8 pb-8 pt-6">
        <div className="flex flex-col gap-1">
          <p className="h3 text-fg-inverted">{BOOKED_SPACE.name}</p>
          <p className="t-md flex flex-col gap-0.5 text-fg-inverted-secondary"><span>{BOOKED_SPACE.area}</span><span>{BOOKED_SPACE.address}</span></p>
        </div>
        <div className="flex flex-col gap-3">
          <Sep />
          <Row l="Date" v={fmtDate(new Date(r.date))} />
          <Row l="Créneau" v={`${p.slot.label} · ${p.slot.hours}`} />
          <Row l="Participants" v={String(r.people)} />
          <Sep />
          <Row l={`${p.slot.label}, ${p.slot.hours}`} v={eur(p.slot.price)} />
          {p.config.price > 0 && <Row l={`Disposition ${p.config.label.toLowerCase()}`} v={eur(p.config.price)} />}
          {p.services.map((s) => <Row key={s.id} l={s.label} d={`${r.people} × ${eur(s.price)} HT`} v={eur(s.total)} />)}
          {r.custom.length > 0 && <Row l={`${r.custom.length} service${r.custom.length > 1 ? 's' : ''} sur-mesure`} v="Sur devis" />}
          <Row l="Conditions négociées de votre compte" v={`−${eur(p.discount)}`} />
          <Sep />
          <Row l="Tarif catalogue" v={eur(p.catalogue, false)} strike />
          <Row l="Total hors taxes" v={eur(p.ht)} />
          <Row l="TVA" v={eur(p.tva)} />
          <Sep />
          <div className="flex items-center justify-between text-fg-inverted">
            <span className="t-lg-medium">{paid ? 'Total payé TTC' : 'Total TTC'}</span>
            <span className="h3">{eur(p.ttc)}</span>
          </div>
        </div>
        <p className="t-xs text-fg-inverted-secondary">
          {paid
            ? 'La facture acquittée est jointe à l’e-mail de confirmation.'
            : 'Prix ferme, calculé par notre système de réservation sur le créneau choisi. C’est ce montant qui figurera sur la facture.'}
        </p>
      </div>
    </div>
  )
}

