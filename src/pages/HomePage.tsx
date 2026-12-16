/* Home (Figma 145:583) */
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, ChevronUp, MapPin } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchBar from '../components/SearchBar'
import CallbackSection from '../components/CallbackSection'
import HeroDeco from '../components/HeroDeco'
import { Badge, Button, InfoRow, MetroLine, Stepper, SymbolIcon, TagMetro, cx, type SymbolName } from '../components/ui'

const pin = <MapPin size={18} className="shrink-0 text-fg-secondary" />

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Testimonials />
      <WhatToDo />
      <Places />
      <Events />
      <MapSection />
      <CallbackSection variant="visual" />
      <Team />
      <Footer />
    </>
  )
}

/* ---------------- Hero ---------------- */
function Hero() {
  const figures = [
    ['350 000', 'm²', 'exploités chaque jour à Paris et en Île-de-France'],
    ['12 000', 'clients', 'accompagnés par nos équipes d’hospitality'],
    ['30', 'ans', 'd’exploitation du patrimoine immobilier de la RATP'],
    ['9', 'lieux · 21 espaces', 'à Paris, dans 4 arrondissements'],
  ]
  return (
    <section className="relative overflow-x-clip pb-16 pt-12">

      <div className="container-us flex flex-col gap-8">
        <div className="mx-auto flex w-[800px] flex-col items-center gap-4 text-center">
          <TagMetro>Filiale de RATP Real Estate</TagMetro>
          <h1 className="h1 text-fg-brand">Le patrimoine du métro parisien, réservable en ligne</h1>
          <p className="t-lg w-[634px] text-fg-secondary">
            Espaces de réunion, plateaux événementiels et bureaux opérés dans neuf anciens sites RATP à Paris. Prix affiché, disponibilité réelle, confirmation immédiate.
          </p>
        </div>

        <div className="relative h-[566px]">
          <HeroDeco />
          <div className="absolute inset-0 overflow-hidden rounded-[64px]">
            <img src="/images/photos/hero-bastille-terrasse.png" alt="" className="size-full object-cover" />
          </div>
          <div className="absolute inset-x-6 top-6">
            <SearchBar initial={{ peoplePlaceholder: 50 }} />
          </div>
        </div>

        <div className="flex px-16">
          {figures.map(([n, u, d], i) => (
            <div key={n} className={cx('flex flex-1 flex-col gap-2', i > 0 && 'border-l border-line pl-10', i < 3 && 'pr-10')}>
              <p className="flex items-baseline gap-2 text-fg-brand"><span className="h3">{n}</span><span className="t-md-medium">{u}</span></p>
              <p className="t-md text-fg-secondary">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Témoignages ---------------- */
function Testimonials() {
  const items = [
    { logo: 'dior', bg: 'bg-inverted text-fg-inverted', quote: '« La rame de métro de 1910 au milieu de l’espace a fait le travail toute seule : nos invités en parlaient encore le lendemain. »', name: 'Camille R.', role: 'Responsable événements, Dior', avatar: 'camille' },
    { logo: 'coca-cola', bg: 'bg-accent text-fg-inverted', quote: '« Convention nationale, 240 personnes, un auditorium et trois espaces d’atelier au même étage. Le devis annoncé est celui que nous avons payé, à l’euro près, régie et traiteur compris. »', name: 'Marc D.', role: 'Dir. communication, Coca-Cola', avatar: 'marc' },
    { logo: 'totalenergies', bg: 'bg-surface text-fg', quote: '« Douze comités de direction dans l’année, réservés en ligne la veille pour le lendemain. Aucun appel, aucun devis à relancer, une facture par trimestre. »', name: 'Sophie B.', role: 'Office manager, TotalEnergies', avatar: 'sophie' },
  ]
  return (
    <section className="py-20">
      <div className="container-us flex gap-4">
        <div className="relative flex h-[576px] w-[288px] flex-col gap-2 overflow-hidden rounded-2xl border border-line bg-default p-8">
          <h2 className="h2 text-fg-brand">Ils ont réuni leurs équipes</h2>
          <p className="t-sm text-fg-secondary">Trois sessions, trois formats, trois façons de se servir des lieux.</p>
          <img src="/images/deco/testimonials.svg" alt="" className="absolute left-0 top-[430px] h-[118px] w-[288px]" />
        </div>
        {items.map((t) => {
          const dark = !t.bg.includes('surface')
          return (
            <div key={t.name} className={cx('flex h-[576px] flex-1 flex-col justify-between rounded-2xl p-8', t.bg)}>
              <div className="flex flex-col gap-4">
                <div className="flex h-12 items-center"><img src={`/images/logos-clients/${t.logo}.svg`} alt={t.logo} className="max-h-11" /></div>
                <hr className={dark ? 'border-white/15' : 'border-line'} />
                <span className="text-[12px] tracking-[2px] text-[var(--metro-ligne-1)]">★★★★★</span>
                <p className="t-xl !font-normal">{t.quote}</p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <img src={`/images/people/${t.avatar}.png`} alt="" className="size-10 rounded-full object-cover" />
                  <div><p className="t-md">{t.name}</p><p className={cx('t-xs', dark ? 'opacity-75' : 'text-fg-secondary')}>{t.role}</p></div>
                </div>
                <hr className={dark ? 'border-white/15' : 'border-line'} />
                <p className={cx('t-xs flex items-center gap-1.5', !dark && 'text-fg-secondary')}>12 juin 2026 • <span className={dark ? '' : 'text-fg-brand'}>Espace Rapée</span></p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------------- Que voulez-vous faire ? (fond sombre) ---------------- */
function WhatToDo() {
  // Variantes du composant Figma « Que voulez-vous faire » (203:2871) : propriété Choix
  const options: { label: string; icon: SymbolName; image: string; field: string; placeholder: string; pin?: boolean; counter: string; count: number; cta: string; to: string }[] = [
    { label: 'Réserver un espace de réunion', icon: 'reunion', image: 'qvvf-reunion.png', field: 'Quand', placeholder: 'Choisir un jour', counter: 'Personnes', count: 10, cta: 'Chercher un créneau', to: '/reunions' },
    { label: 'Organiser un événement', icon: 'evenement', image: 'qvvf-evenement.png', field: 'Quand', placeholder: 'Choisir une date', counter: 'Invités', count: 50, cta: 'Organiser un événement', to: '/reunions' },
    { label: 'Installer mes équipes', icon: 'equipes', image: 'qvvf-equipes.png', field: 'Emménagement', placeholder: 'Choisir une date', counter: 'Postes', count: 10, cta: 'Trouver des bureaux', to: '#' },
    { label: 'Confier la gestion d’un lieu', icon: 'gestion', image: 'qvvf-gestion.png', field: 'Adresse du lieu', placeholder: 'Saisir une adresse', pin: true, counter: 'Surface en m²', count: 500, cta: 'Être rappelé', to: '#' },
  ]
  const [active, setActive] = useState(0)
  const [counts, setCounts] = useState(options.map((o) => o.count))
  const o = options[active]
  return (
    <section className="bg-inverted py-20">
      <div className="container-us flex flex-col gap-10">
        <div className="flex items-end justify-between">
          <h2 className="h2 text-fg-brand-on-dark">Que voulez-vous faire ?</h2>
          <p className="t-lg w-[400px] text-right text-separator">Quatre besoins, quatre promesses différentes. Chacun commence ici, pas après un formulaire.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-1 flex-col">
            {options.map((opt, i) => (
              <button
                key={opt.label}
                onClick={() => setActive(i)}
                className={cx(
                  // bordure toujours présente (1 px) : seule sa couleur change, la hauteur reste fixe
                  'flex items-center gap-4 rounded-2xl border-t p-8 text-left transition-colors',
                  i === active ? 'bg-brand' : 'hover:bg-white/5',
                  i > 0 && i !== active && i - 1 !== active ? 'border-brand' : 'border-transparent',
                )}
              >
                <SymbolIcon name={opt.icon} size={32} />
                <span className={cx('h3', i === active ? 'text-fg-brand-on-dark' : 'text-fg-tertiary')}>{opt.label}</span>
              </button>
            ))}
          </div>
          <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl py-6">
            {options.map((opt, i) => (
              <img key={opt.image} src={`/images/photos/${opt.image}`} alt="" className={cx('absolute inset-0 size-full object-cover transition-opacity duration-300', i === active ? 'opacity-100' : 'opacity-0')} />
            ))}
            <div className="absolute left-[-69px] top-[274px] flex h-[60px] w-[698px] items-center justify-center">
              <img src="/images/deco/qvvf-ligne.svg" alt="" className="h-[698px] w-[60px] max-w-none -rotate-90 -scale-y-100" />
            </div>
            <img src="/images/deco/qvvf-courbe.svg" alt="" className="absolute left-[518px] top-[calc(50%-82px)] size-[78px] -translate-y-1/2 rotate-180" />
            <img src="/images/deco/qvvf-trait.svg" alt="" className="absolute left-[561px] top-[calc(50%-47px)] h-4 w-[119.5px] -translate-y-1/2" />
            <img src="/images/deco/qvvf-symbole.svg" alt="" className="absolute left-[489px] top-[calc(50%-149px)] size-16 -translate-y-1/2" />
            <div className="relative flex w-[320px] flex-col gap-4 rounded-3xl bg-default p-6 shadow-raised">
              <p className="t-xl text-fg">{o.label}</p>
              <div className="flex flex-col gap-1">
                <span className="caption pl-4 text-fg-secondary">{o.field}</span>
                <div className="flex min-h-11 items-center justify-between gap-2 rounded-full border border-line px-4">
                  <span className="t-md-medium text-fg-tertiary">{o.placeholder}</span>
                  {o.pin ? <MapPin size={16} className="text-fg-secondary" /> : <Calendar size={16} className="text-fg-secondary" />}
                </div>
              </div>
              <Stepper label={o.counter} value={counts[active]} onChange={(v) => setCounts((c) => c.map((x, j) => (j === active ? v : x)))} max={o.pin ? 99999 : 999} />
              <Button size="lg" arrow to={o.to} className="w-full">{o.cta}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Neuf lieux, un seul patrimoine ---------------- */
type MediaCard = { title: string; place: string; symbol: SymbolName; area: [string, string]; metro: [string, string, string]; image: string }

function PlaceMeta({ c }: { c: MediaCard }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5"><SymbolIcon name={c.symbol} /><span className="t-md-medium text-fg">{c.place}</span></div>
      <InfoRow icon={pin} parts={c.area} />
      <InfoRow icon={<MetroLine n={c.metro[0]} />} parts={[c.metro[1], c.metro[2]]} />
    </div>
  )
}

function Places() {
  const bus: MediaCard = { title: 'Un autobus RATP dans le hall d’accueil', place: 'Business Center Gare de Lyon', symbol: 'business-center', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '2 min à pied'], image: '' }
  const auteuil: MediaCard = { title: 'Colonnes rivetées et baies cintrées de 1912', place: 'Auteuil — Michel-Ange', symbol: 'reunion', area: ['Auteuil', 'Paris 16e'], metro: ['9', 'Michel-Ange — Molitor', '2 min à pied'], image: '' }
  const cards: MediaCard[] = [
    { title: 'Une rame de métro de 1910 dans l’espace', place: 'Espace Rapée', symbol: 'reunion', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '1 min à pied'], image: '/images/photos/rapee-rame.jpg' },
    { title: 'Auditorium historique de 258 places', place: 'Espace Centenaire', symbol: 'equipes', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '2 min à pied'], image: '/images/photos/centenaire-public.jpg' },
    { title: 'Verrière et brique, en surplomb de la rue', place: 'La terrasse d’Auteuil', symbol: 'evenement', area: ['Auteuil', 'Paris 16e'], metro: ['9', 'Michel-Ange — Molitor', '2 min à pied'], image: '/images/photos/bastille-terrasse.jpg' },
    { title: 'Bouchées apéritives, comptoir de zinc', place: 'Notre offre traiteur', symbol: 'gestion', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '2 min à pied'], image: '/images/services/bouchees-zinc.jpg' },
  ]
  const Media = ({ c, className }: { c: MediaCard; className?: string }) => (
    <article className={cx('flex flex-col overflow-hidden rounded-3xl border border-line bg-default', className)}>
      <img src={c.image} alt="" className="h-[260px] w-full object-cover" />
      <div className="flex flex-col gap-4 p-6">
        <h3 className="h3 text-fg-brand">{c.title}</h3>
        <PlaceMeta c={c} />
      </div>
    </article>
  )
  const Overlay = ({ c }: { c: MediaCard }) => (
    <div className="flex w-[320px] flex-col gap-4 rounded-2xl bg-default p-6 shadow-raised">
      <h3 className="h3 text-fg-brand">{c.title}</h3>
      <PlaceMeta c={c} />
    </div>
  )

  return (
    <section className="py-20">
      <div className="container-us flex flex-col gap-8">
        <div className="mx-auto flex w-[800px] flex-col gap-2 text-center">
          <h2 className="h2 text-fg-brand">Neuf lieux, un seul patrimoine</h2>
          <p className="t-lg text-fg-secondary">Une sous-station électrique de 1912, une rame de métro de 1910, un ancien dépôt d’autobus : Urban Station réhabilite le patrimoine de la RATP et le rouvre à Paris.</p>
        </div>
        <div className="flex flex-col gap-4">
          {/* Carte éditoriale L */}
          <div className="relative flex h-[675px] items-end justify-end overflow-hidden rounded-[40px] p-6 shadow-raised">
            <img src="/images/photos/business-center-hall.jpg" alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute left-[1062px] top-[-81px] flex h-[594px] w-[138px] flex-col items-center gap-2">
              <img src="/images/deco/bus-ligne-haut.svg" alt="" className="min-h-0 w-full flex-1 -scale-y-100" />
              <img src="/images/deco/bus-symbole-1.svg" alt="" className="size-[72px] -rotate-90 -scale-y-100" />
              <img src="/images/deco/bus-symbole-2.svg" alt="" className="size-[72px]" />
              <img src="/images/deco/bus-ligne-bas.svg" alt="" className="min-h-0 w-full flex-1" />
            </div>
            <div className="relative"><Overlay c={bus} /></div>
          </div>
          <div className="flex gap-4">
            <div className="relative h-[471px] w-[800px] overflow-hidden rounded-[40px] p-6">
              <img src="/images/photos/auteuil-colonnes.jpg" alt="" className="absolute inset-0 size-full object-cover" />
              <div className="relative"><Overlay c={auteuil} /></div>
            </div>
            <Media c={cards[0]} className="flex-1" />
          </div>
          <div className="flex gap-4">
            {cards.slice(1).map((c) => <Media key={c.title} c={c} className="flex-1" />)}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Événementiel ---------------- */
function Events() {
  const points: [SymbolName, string][] = [['gestion', 'Prix d’appel affiché'], ['equipes', 'Devis sous 48 h'], ['evenement', 'Un interlocuteur nommé']]
  return (
    <section className="py-20">
      <div className="container-us flex items-center gap-20">
        <div className="flex w-[560px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="h2 text-fg-brand">Organisez votre événement dans lieu qui a une histoire</h2>
            <p className="t-lg text-fg-secondary">Séminaire, convention, assemblée générale, lancement, dîner : huit typologies, de 10 à 258 personnes, dans des lieux que vos invités n’ont jamais vus.</p>
            <div className="flex gap-6">
              {points.map(([s, l]) => <span key={l} className="t-md-medium flex items-center gap-1.5 text-fg"><SymbolIcon name={s} size={22} />{l}</span>)}
            </div>
          </div>
          <div><Button size="lg" arrow to="/reunions">Organiser un événement</Button></div>
        </div>
        <img src="/images/visuals/evenement.png" alt="" className="h-[373px] flex-1 rounded-2xl object-cover" />
      </div>
    </section>
  )
}

/* ---------------- Plan des lieux (fond jaune, carrousel) ---------------- */
function MapSection() {
  const places = [
    { name: 'Bureaux Daumesnil', tags: ['Bureaux'], image: '/images/photos/daumesnil-reunion.jpg', area: ['Daumesnil', 'Paris 12e'], metro: ['6', 'Daumesnil', '2 min à pied'] },
    { name: 'Espace Centenaire', tags: ['Événementiel'], image: '/images/photos/centenaire-auditorium.jpg', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '2 min à pied'] },
    { name: 'Urban Station Bastille', tags: ['Espaces', 'Événementiel'], image: '/images/photos/bastille-terrasse.jpg', area: ['Port de l’Arsenal', 'Paris 4e'], metro: ['1', 'Bel-Air', '3 min à pied'] },
    { name: 'Business Center Gare de Lyon', tags: ['Espaces'], image: '/images/photos/grande-tisanerie.jpg', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '2 min à pied'] },
    { name: 'Espace Van Gogh', tags: ['Événementiel'], image: '/images/photos/van-gogh.jpg', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '2 min à pied'] },
    { name: 'Espace Rapée', tags: ['Événementiel'], image: '/images/photos/rapee-rame.jpg', area: ['Gare de Lyon', 'Paris 12e'], metro: ['5', 'Quai de la Rapée', '1 min à pied'] },
    { name: 'Auteuil, Michel-Ange', tags: ['Espaces', 'Événementiel'], image: '/images/photos/auteuil-colonnes.jpg', area: ['Auteuil', 'Paris 16e'], metro: ['9', 'Michel-Ange Auteuil', '2 min à pied'] },
    { name: 'Bureaux Nation, Philidor', tags: ['Bureaux'], image: '/images/photos/station-d.jpg', area: ['Nation', 'Paris 20e'], metro: ['1', 'Nation', '4 min à pied'] },
    { name: 'Cité, Île de la Cité', tags: ['Ouverture mars 2027'], image: '/images/photos/opera-bastille.jpg', area: ['Île de la Cité', 'Paris 4e'], metro: ['4', 'Cité', '1 min à pied'] },
  ]
  const CARD = 389
  const STEP = CARD + 16
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)
  // Scroll infini : la liste est rendue 3 fois ; on reste dans la copie du milieu
  // en sautant d'une copie (sans animation) quand le défilement s'arrête.
  const N = places.length
  const loop = [...places, ...places, ...places]
  const settle = useRef<number | undefined>(undefined)
  const recenter = () => {
    const el = track.current
    if (!el || drag.current) return
    const idx = Math.round(el.scrollLeft / STEP)
    if (idx >= N && idx < 2 * N) return
    el.style.scrollSnapType = 'none'
    el.scrollLeft += (idx < N ? N : -N) * STEP
    requestAnimationFrame(() => (el.style.scrollSnapType = ''))
  }
  const onScroll = () => {
    clearTimeout(settle.current)
    settle.current = window.setTimeout(recenter, 120)
  }
  useEffect(() => {
    // Au chargement, on centre « Urban Station Bastille » (3e carte, comme dans Figma)
    if (track.current) track.current.scrollLeft = STEP * (N + 2)
  }, [N, STEP])
  const go = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollTo({ left: (Math.round(el.scrollLeft / STEP) + dir) * STEP, behavior: 'smooth' })
  }

  // Glisser à la souris (le trackpad et le tactile défilent nativement)
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !track.current) return
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
    track.current.style.scrollSnapType = 'none'
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !track.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 3) drag.current.moved = true
    track.current.scrollLeft = drag.current.left - dx
  }
  const onUp = () => {
    const el = track.current
    if (!drag.current || !el) return
    drag.current = null
    const target = Math.round(el.scrollLeft / STEP) * STEP
    el.scrollTo({ left: target, behavior: 'smooth' })
    setTimeout(() => (el.style.scrollSnapType = ''), 400)
  }

  return (
    <section className="overflow-hidden bg-highlight py-20">
      <div className="flex flex-col gap-8">
        <div className="mx-auto flex w-[800px] flex-col gap-2 text-center">
          <h2 className="h2 text-fg-brand">Quatre arrondissements,<br />neuf lignes de métro, quatre RER</h2>
          <p className="t-lg text-fg-secondary">Une sous-station électrique de 1912, une rame de métro de 1910, un ancien dépôt d’autobus : Urban Station réhabilite le patrimoine de la RATP et le rouvre à Paris.</p>
        </div>
        <div className="relative">
          {/* Ligne de métro (fixe, pleine largeur) */}
          <div className="absolute inset-x-0 top-[429px] h-3 bg-[var(--illustration-orange)]" />
          <div
            ref={track}
            onScroll={onScroll}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={onUp}
            onClickCapture={(e) => drag.current?.moved && e.preventDefault()}
            className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-194.5px)] pb-1 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
          >
            {loop.map((p, i) => (
              <div key={i} className="flex shrink-0 snap-center flex-col items-center gap-4 pt-1 select-none" style={{ width: CARD }}>
                <article className="flex h-[403px] w-full flex-col overflow-hidden rounded-3xl bg-default shadow-raised">
                  <div className="relative h-[260px]">
                    <img src={p.image} alt="" draggable={false} className="size-full object-cover" />
                    <div className="absolute right-3 top-3 flex gap-1">{p.tags.map((t) => <Badge key={t} tone="outline">{t}</Badge>)}</div>
                  </div>
                  <div className="flex flex-col gap-4 p-5">
                    <h3 className="h3 text-fg-brand">{p.name}</h3>
                    <div className="flex flex-col gap-1.5">
                      <InfoRow icon={pin} parts={p.area} />
                      <InfoRow icon={<MetroLine n={p.metro[0]} />} parts={[p.metro[1], p.metro[2]]} />
                    </div>
                  </div>
                </article>
                <span className="relative z-10 size-6 rounded-full border-[3px] border-[var(--illustration-orange)] bg-default" />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-2">
          <button onClick={() => go(-1)} aria-label="Précédent" className="flex size-10 items-center justify-center rounded-full bg-default text-fg-brand shadow-raised disabled:opacity-40"><ArrowLeft size={18} /></button>
          <button onClick={() => go(1)} aria-label="Suivant" className="flex size-10 items-center justify-center rounded-full bg-default text-fg-brand shadow-raised disabled:opacity-40"><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Notre équipe ---------------- */
function Team() {
  const roles = [
    ['Chargé(e) d’affaires', 'Votre premier contact : conseil, offre sur mesure, coordination des équipes et des partenaires.'],
    ['Event Maker', 'Conçoit et pilote votre événement, du brief au jour J.'],
    ['Facility Manager', 'Veille au bon fonctionnement technique des lieux.'],
    ['Welcome Manager', 'Vous accueille et accompagne vos invités sur site.'],
    ['Responsable de site', 'Garant de la qualité de service au quotidien.'],
  ]
  const [open, setOpen] = useState(0)
  return (
    <section className="py-20">
      <div className="container-us flex flex-col gap-10">
        <div className="flex items-end justify-between">
          <h2 className="h2 w-[410px] text-fg-brand">Notre équipe à vos côtés, à chaque instant</h2>
          <p className="t-lg w-[573px] text-right text-fg-secondary">Derrière chacun de nos espaces événementiels, espaces de réunion et bureaux, il y a une équipe engagée, chaleureuse et experte. De la première visite au jour de votre événement, en passant par la vie quotidienne sur site.</p>
        </div>
        <div className="flex gap-20">
          <div className="flex w-[560px] flex-col gap-6">
            <div className="flex gap-3"><Button arrow>Être rappelé</Button><Button variant="secondary">Nous contacter</Button></div>
            <div className="flex flex-col">
              {roles.map(([t, d], i) => (
                <button key={t} onClick={() => setOpen(open === i ? -1 : i)} className="flex flex-col gap-2 border-b border-line py-4 text-left">
                  <span className="flex w-full items-center justify-between t-lg text-fg">{t}{open === i ? <ChevronUp size={18} className="text-fg-secondary" /> : <ChevronDown size={18} className="text-fg-secondary" />}</span>
                  {open === i && <span className="t-sm w-[290px] text-fg-secondary">{d}</span>}
                </button>
              ))}
            </div>
          </div>
          <img src="/images/visuals/equipe.png" alt="" className="h-[373px] flex-1 rounded-2xl object-cover" />
        </div>
      </div>
    </section>
  )
}
