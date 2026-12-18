/* Liste des espaces · « Réserver une salle » (Figma 301:9601) */
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchBar, { type SearchValues } from '../components/SearchBar'
import RoomCard from '../components/RoomCard'
import CallbackSection from '../components/CallbackSection'
import { Breadcrumb, Chip } from '../components/ui'
import { AMENITIES, SPACES, type AmenityKey } from '../data/spaces'

const MAIN = [SPACES.centenaire, SPACES.tisanerie, SPACES.cheminVert, SPACES.cite, SPACES.stationB, SPACES.cerisaie]
const OTHERS = [SPACES.opera, SPACES.vanGogh, SPACES.rapee]

export default function ListPage() {
  const [filters, setFilters] = useState<AmenityKey[]>([])
  // Recherche lancée depuis une autre barre (Home) : on reprend les mêmes valeurs.
  // Accès direct à la page : valeurs de la maquette Figma.
  const location = useLocation()
  const search: SearchValues = (location.state as { search?: SearchValues } | null)?.search ?? { date: new Date(2027, 0, 13), slot: null, people: 15, place: null }
  const toggle = (k: AmenityKey) => setFilters((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k]))

  return (
    <>
      <Header tone="transparent" />
      {/* Intro sur photo (Figma 301:9602) : le header transparent est posé dessus.
          Symboles remontés de 3 px : leur forme (40 px dans un cadre de 56) est posée sur la ligne de base
          et occupe la hauteur des minuscules, comme les lettres voisines. */}
      <section className="relative flex h-[560px] flex-col pb-6 pt-[120px]">
        <img src="/images/photos/liste-hero-urban-station.jpg" alt="" className="absolute inset-0 size-full object-cover" />
        <img src="/images/visuals/liste-hero-voile.png" alt="" className="absolute inset-0 size-full" />
        <div className="container-us relative flex flex-1 flex-col justify-between">
          <div className="flex flex-col gap-4">
            <Breadcrumb dark items={[{ label: 'Accueil', to: '/' }, { label: 'Réunions et évènements' }]} />
            <div className="flex items-end justify-between">
              <h1 className="h1 flex w-[734px] flex-wrap items-center gap-x-2 gap-y-1 text-fg-inverted">
                Réservez un espace pour votre
                <img src="/images/brand/symbole-illu-tulipe.svg" alt="" width={56} height={56} className="relative -top-[3px] size-14" />
                réunion ou
                <img src="/images/brand/symbole-illu-arche.svg" alt="" width={56} height={56} className="relative -top-[3px] size-14" />
                évènement
              </h1>
              <p className="t-md-medium w-[411px] text-right text-fg-inverted">
                Trouvez votre espace pour une réunion, une formation ou un évènement. Choisissez vos services sur sa fiche : paiement en ligne avec les packages standards, ou devis commercial pour une demande sur-mesure.
              </p>
            </div>
          </div>
          <SearchBar key={location.key} initial={search} />
        </div>
      </section>

      {/* Filtres (Figma 301:9623) */}
      <div className="container-us flex flex-wrap gap-2 py-4">
        {(Object.keys(AMENITIES) as AmenityKey[]).map((k) => {
          const { label, icon: Icon } = AMENITIES[k]
          return <Chip key={k} icon={<Icon size={16} />} selected={filters.includes(k)} onClick={() => toggle(k)}>{label}</Chip>
        })}
      </div>

      <Results spaces={MAIN} />
      <Results title="Autres espaces" subtitle="Ces espaces restent consultables pour découvrir leurs autres disponibilités ou préciser votre besoin." spaces={OTHERS} />

      <CallbackSection variant="contact" />
      <Footer />
    </>
  )
}

function Results({ title, subtitle, spaces }: { title?: string; subtitle?: string; spaces: typeof MAIN }) {
  return (
    <section className="py-16">
      <div className="container-us flex flex-col gap-8">
        {title && (
          <div className="flex flex-col gap-2">
            <h2 className="h3 text-fg-brand">{title}</h2>
            <p className="t-lg text-fg-secondary">{subtitle}</p>
          </div>
        )}
        <div className="grid grid-cols-3 gap-6">
          {spaces.map((s, i) => <RoomCard key={i} space={s} />)}
        </div>
      </div>
    </section>
  )
}
