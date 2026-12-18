/* Fiche salle · Auteuil (Figma 230:6351) */
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight,
  Accessibility, Check, ChevronDown, Clock, Coffee, Headset, Info, MapPin, Moon, PartyPopper, Projector,
  Sofa, Sun, Sunrise, UserRound, Users, UtensilsCrossed, Wifi,
} from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import RoomCard from '../components/RoomCard'
import { DatePanel } from '../components/SearchBar'
import { Badge, Breadcrumb, Button, MetroLine, Stepper, cx } from '../components/ui'
import { CONFIGS, CUSTOM_SERVICES, SLOTS, SPACES, STANDARD_SERVICES, euro } from '../data/spaces'

const EQUIPEMENTS = [
  [UserRound, 'Accueil'], [Projector, 'Projection'], [PartyPopper, 'Espace de réception'], [Headset, 'Régisseur'], [Wifi, 'Wi-Fi'],
  [Sofa, 'Espace détente'], [Coffee, 'Espace café'], [UtensilsCrossed, 'Tisanerie'], [Accessibility, 'Accès PMR'],
] as const
const SLOT_ICONS = { sunrise: Sunrise, sun: Sun, moon: Moon }

export default function SpacePage() {
  const nav = useNavigate()
  const [date, setDate] = useState(new Date(2027, 0, 13))
  const [people, setPeople] = useState(8)
  const [slot, setSlot] = useState<string>('matinee')
  const [config, setConfig] = useState('cocktail')
  const [services, setServices] = useState<string[]>(['pause'])
  const [custom, setCustom] = useState<string[]>(['Traiteur sur-mesure'])
  const toggle = (list: string[], set: (v: string[]) => void, id: string) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

  const slotObj = SLOTS.find((s) => s.id === slot)!
  const configObj = CONFIGS.find((c) => c.id === config)!
  const servicesTotal = STANDARD_SERVICES.filter((s) => services.includes(s.id)).reduce((t, s) => t + s.price * people, 0)
  const total = slotObj.price + configObj.price + servicesTotal

  return (
    <>
      <Header />
      {/* ---------- Hero galerie ---------- */}
      <section className="pt-10">
        <div className="container-us flex flex-col gap-3">
          <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Réunions et évènements', to: '/reunions' }, { label: 'Auteuil' }]} />
          <div className="flex h-[480px] gap-1.5 overflow-hidden rounded-3xl">
            <img src="/images/photos/centenaire-auditorium.jpg" alt="" className="h-full w-[596px] object-cover" />
            <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-1.5">
              <img src="/images/photos/auteuil-colonnes.jpg" alt="" className="size-full object-cover" />
              <img src="/images/photos/auteuil-evenement.png" alt="" className="size-full object-cover" />
              <img src="/images/photos/auteuil-diner.jpg" alt="" className="size-full object-cover" />
              <div className="relative">
                <img src="/images/photos/auteuil-equipe.jpg" alt="" className="size-full object-cover" />
                <button className="t-sm absolute bottom-4 right-4 rounded-full bg-default px-3 py-1.5 text-fg shadow-raised">Voir tout</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Réservation ---------- */}
      <section>
        <div className="container-us flex items-start justify-between">
          <div className="flex w-[740px] flex-col gap-10 pb-10 pt-10">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h1 className="h1 text-fg-brand">Espace Auteuil</h1>
                <p className="t-md w-[560px] text-fg-secondary">Faites vivre à vos invités une expérience unique, dans un lieu grandiose, au pied du métro et à quelques pas de Roland-Garros et du Parc des Princes !</p>
              </div>
              <div className="t-sm flex gap-6 text-fg-secondary">
                <span className="flex items-center gap-1.5"><MapPin size={16} />75 rue Michel-Ange, 75016 Paris <MetroLine n="9" /><MetroLine n="10" /></span>
                <span className="flex items-center gap-1.5"><Users size={16} />Jusqu’à 300 personnes</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {EQUIPEMENTS.map(([Icon, l]) => <Badge key={l} tone="outline" icon={<Icon size={16} />}>{l}</Badge>)}
              </div>
            </div>

            <hr className="border-line-subtle" />
            <Block title="Jour et participants" sub="Jusqu’à 300 personnes dans cet espace. Les dispositions proposées s’adaptent à votre effectif.">
              <div className="flex gap-6">
                <div className="flex flex-1 flex-col gap-1">
                  <span className="caption pl-4 text-fg-secondary">Date</span>
                  <DateField value={date} onChange={setDate} />
                </div>
                <div className="flex-1"><Stepper label="Nombre de participants" value={people} onChange={setPeople} max={300} /></div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {SLOTS.map((s) => {
                  const Icon = SLOT_ICONS[s.icon]
                  const disabled = 'disabled' in s && s.disabled
                  const sel = slot === s.id
                  return (
                    <button
                      key={s.id}
                      disabled={disabled}
                      onClick={() => setSlot(s.id)}
                      className={cx(
                        'flex flex-col gap-4 rounded-2xl border p-3 text-left',
                        sel && 'border-line-accent shadow-[0_0_0_1px_var(--border-accent)] bg-selected text-fg-accent',
                        !sel && !disabled && 'border-line bg-default text-fg transition-[border-color,box-shadow] duration-200 hover:border-fg-tertiary hover:shadow-raised',
                        disabled && 'border-transparent bg-surface text-fg-tertiary',
                      )}
                    >
                      <Icon size={20} />
                      <span className="flex flex-col gap-1"><span className="t-md-medium">{s.label}</span><span className="t-xs">{s.hours} · {s.status}</span></span>
                    </button>
                  )
                })}
              </div>
            </Block>

            <hr className="border-line-subtle" />
            <Block title="Configuration" sub={`Dispositions pouvant accueillir ${people} personnes.`}>
              <div className="grid grid-cols-3 gap-3">
                {CONFIGS.map((c) => {
                  const sel = config === c.id
                  return (
                    <button key={c.id} onClick={() => setConfig(c.id)} className={cx('overflow-hidden rounded-2xl border text-left transition-[border-color,box-shadow] duration-200', sel ? 'border-line-accent shadow-[0_0_0_1px_var(--border-accent)]' : 'border-line hover:border-fg-tertiary hover:shadow-raised')}>
                      <img src={c.image} alt="" className="h-[150px] w-full object-cover" />
                      <div className={cx('flex items-end justify-between p-3', sel && 'bg-selected')}>
                        <span className="flex flex-col gap-1"><span className={cx('t-md', sel ? 'text-fg-accent' : 'text-fg')}>{c.label}</span><span className={cx('t-xs', sel ? 'text-fg-accent' : 'text-fg-secondary')}>{c.capacity} personnes</span></span>
                        <span className={cx('flex size-4 items-center justify-center rounded-full border', sel ? 'border-line-accent bg-accent' : 'border-line')}>{sel && <span className="size-1.5 rounded-full bg-default" />}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </Block>

            <hr className="border-line-subtle" />
            <Block title="Services standards" sub="Prix par personne, ajoutés au total estimé.">
              <div className="grid grid-cols-3 gap-3">
                {STANDARD_SERVICES.map((s) => (
                  <ServiceCard key={s.id} image={s.image} label={s.label} detail={`${s.price} € HT / couvert`} selected={services.includes(s.id)} onClick={() => toggle(services, setServices, s.id)} />
                ))}
              </div>
            </Block>

            <hr className="border-line-subtle" />
            <Block title="Services sur-mesure" sub="Nos équipes vous envoient une proposition sur mesure.">
              <div className="grid grid-cols-3 gap-3">
                {CUSTOM_SERVICES.map((s) => <ServiceCard key={s} label={s} detail="Sur devis" selected={custom.includes(s)} onClick={() => toggle(custom, setCustom, s)} />)}
              </div>
            </Block>
          </div>

          {/* ---------- Carte de réservation (252:9178), sticky ---------- */}
          <aside className="sticky top-[96px] mt-10 flex w-[380px] flex-col gap-5 rounded-3xl border border-line-subtle bg-brand p-8 shadow-raised">
            <p className="h3 text-fg-inverted">Votre sélection</p>
            <div className="t-md flex flex-col gap-3 text-fg-inverted-secondary">
              <Line l={`${capitalize(fmtDay(date))}, ${slotObj.label}`} d={`${people} participants`} v={euro(slotObj.price)} />
              <hr className="border-white/15" />
              <Line l={configObj.label} v={euro(configObj.price)} />
              {STANDARD_SERVICES.filter((s) => services.includes(s.id)).map((s) => <Line key={s.id} l={s.label} v={euro(s.price * people)} />)}
              {custom.length > 0 && <Line l={`${custom.length} service${custom.length > 1 ? 's' : ''} sur-mesure`} v="Sur devis" />}
              <hr className="border-white/15" />
              <div className="t-lg-medium flex justify-between text-fg-inverted"><span>Total estimé HT</span><span>{euro(total)}</span></div>
            </div>
            <div className="flex flex-col gap-4">
              <Button size="lg" className="w-full" onClick={() => nav('/reservation', { state: { reservation: { date: date.toISOString(), slot, people, config, services, custom } } })}>Réserver</Button>
              <Button size="lg" variant="on-dark" className="w-full">Demander un devis</Button>
            </div>
            <a href="#" className="t-sm flex items-center justify-center gap-1.5 text-fg-inverted-secondary"><Info size={16} />Annulation et modification</a>
          </aside>
        </div>
      </section>

      {/* ---------- Comment s'y rendre ---------- */}
      <section className="py-20">
        <div className="container-us flex flex-col gap-4">
          <h2 className="h2 text-fg-brand">Comment s’y rendre ?</h2>
          <div className="t-md flex gap-6 text-fg-secondary">
            <span className="flex items-center gap-1.5"><MapPin size={20} />75 rue Michel-Ange, 75016 Paris</span>
            <span className="flex items-center gap-1.5"><MetroLine n="9" size={20} /><MetroLine n="10" size={20} />Michel-Ange Auteuil, Michel-Ange Auteuil</span>
          </div>
          <img src="/images/visuals/plan-auteuil.png" alt="Plan d’accès" className="h-[400px] w-full rounded-2xl object-cover" />
        </div>
      </section>

      {/* ---------- L'histoire du lieu (Figma 301:9840) ---------- */}
      <section className="py-16">
        <div className="container-us flex flex-col gap-10 rounded-[32px] bg-[var(--color-orange-200)] p-20">
          <div className="flex items-start justify-between text-fg-brand">
            <div className="flex flex-col gap-2">
              <h2 className="h2">L’histoire du lieu</h2>
              <p className="t-lg w-[563px]">Cet espace est situé dans notre lieu : Auteuil Michel-Ange. En 1912, cette sous-station alimentait le métro parisien, sa nef de briques et de verrières accueille aujourd’hui vos événements.</p>
            </div>
            <Link to="#" className="t-md-medium flex h-10 shrink-0 items-center gap-2 rounded-full bg-default px-4 text-fg transition-shadow hover:shadow-raised">Découvrir le lieu<ArrowRight size={20} /></Link>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="relative col-span-2 overflow-hidden rounded-2xl bg-brand">
              <img src="/images/histoire/auteuil-1912.jpg" alt="" className="absolute inset-0 size-full object-cover" />
              <div className="relative h-full bg-gradient-to-l from-black/0 to-black/40 p-8">
                <p className="h3 w-[300px] text-fg-inverted">En 1912, cette sous-station alimentait le métro</p>
              </div>
            </div>
            <div className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl bg-brand">
              <img src="/images/histoire/auteuil-facade.jpg" alt="" className="absolute inset-0 size-full object-cover" />
              <div className="relative bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--background-brand)_80%,transparent)_50%)] px-8 pb-8 pt-14">
                <p className="h3 text-fg-inverted">Sa façade est classée Monument Historique</p>
              </div>
            </div>
            <img src="/images/histoire/auteuil-nef.jpg" alt="" className="aspect-square size-full rounded-2xl object-cover" />
            <div className="flex aspect-square flex-col justify-between rounded-2xl bg-brand p-8 text-fg-inverted">
              <p className="h1">1986</p>
              <p className="h3">La nef sous les charpentes sont d’inspiration Eiffel</p>
            </div>
            <img src="/images/histoire/symbole-tulipe.svg" alt="" className="aspect-square w-full" />
          </div>
        </div>
      </section>

      {/* ---------- Autres espaces ---------- */}
      <section className="py-16">
        <div className="container-us flex flex-col gap-8">
          <h2 className="h2 text-fg-brand">Autres espaces</h2>
          <div className="grid grid-cols-3 gap-6">
            {[SPACES.cerisaie, SPACES.rapee, SPACES.vanGogh].map((s) => <RoomCard key={s.name} space={s} />)}
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

const fmtDay = (d: Date) => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/* Champ date + modale calendrier (même calendrier que la barre de recherche) */
function DateField({ value, onChange }: { value: Date; onChange: (d: Date) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [])
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} className={cx('flex min-h-11 w-full items-center gap-2 rounded-full border px-4 text-left', open ? 'border-line-accent' : 'border-line hover:border-fg-tertiary')}>
        <Clock size={16} className="text-fg-secondary" />
        <span className="t-md-medium flex-1 text-fg">{fmtDay(value)}</span>
        <ChevronDown size={16} className={cx('transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-30 w-[340px] rounded-3xl border border-line-subtle bg-default p-4 shadow-overlay">
          <DatePanel value={value} onChange={(d) => { onChange(d); setOpen(false) }} />
        </div>
      )}
    </div>
  )
}

function Block({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1"><h2 className="h3 text-fg-brand">{title}</h2><p className="t-sm text-fg-secondary">{sub}</p></div>
      {children}
    </div>
  )
}

function Line({ l, d, v }: { l: string; d?: string; v: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <span className="flex flex-col gap-1"><span>{l}</span>{d && <span>{d}</span>}</span>
      <span className="whitespace-nowrap">{v}</span>
    </div>
  )
}

function ServiceCard({ image, label, detail, selected, onClick }: { image?: string; label: string; detail: string; selected: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={cx('flex flex-col overflow-hidden rounded-2xl border text-left transition-[border-color,box-shadow] duration-200', selected ? 'border-line-accent shadow-[0_0_0_1px_var(--border-accent)] bg-selected' : 'border-line bg-default hover:border-fg-tertiary hover:shadow-raised')}>
      {image && <img src={image} alt="" className="h-[150px] w-full object-cover" />}
      <div className="flex flex-1 items-end justify-between gap-3 p-3">
        <span className="flex flex-col gap-1"><span className={cx('t-md', selected ? 'text-fg-accent' : 'text-fg')}>{label}</span><span className={cx('t-xs', selected ? 'text-fg-accent' : 'text-fg-secondary')}>{detail}</span></span>
        <span className={cx('flex size-5 shrink-0 items-center justify-center rounded border', selected ? 'border-line-accent bg-accent text-fg-inverted' : 'border-line')}>{selected && <Check size={14} />}</span>
      </div>
    </button>
  )
}
