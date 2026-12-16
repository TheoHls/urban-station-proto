/* Liste des espaces · « Réserver une salle » (Figma 223:3488) */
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
      <Header />
      <section className="py-10">
        <div className="container-us flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Réunions et évènements' }]} />
            <div className="flex items-end gap-4">
              <h1 className="h1 w-[780px] text-fg-brand">Réservez un espace pour votre réunion ou évènement</h1>
              <p className="t-md flex-1 text-right text-fg-secondary">
                Trouvez votre espace pour une réunion, une formation ou un évènement. Choisissez vos services sur sa fiche : paiement en ligne avec les packages standards, ou devis commercial pour une demande sur-mesure.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <SearchBar key={location.key} initial={search} />
            <div className="flex flex-wrap justify-center gap-2">
              {(Object.keys(AMENITIES) as AmenityKey[]).map((k) => {
                const { label, icon: Icon } = AMENITIES[k]
                return <Chip key={k} icon={<Icon size={16} />} selected={filters.includes(k)} onClick={() => toggle(k)}>{label}</Chip>
              })}
            </div>
          </div>
        </div>
      </section>

      <Results title="Trouvez le lieu idéal" subtitle="Choisissez une date et un créneau pour voir la disponibilité réelle." spaces={MAIN} />
      <Results title="Autres espaces" subtitle="Ces espaces restent consultables pour découvrir leurs autres disponibilités ou préciser votre besoin." spaces={OTHERS} />

      <CallbackSection variant="contact" />
      <Footer />
    </>
  )
}

function Results({ title, subtitle, spaces }: { title: string; subtitle: string; spaces: typeof MAIN }) {
  return (
    <section className="py-16">
      <div className="container-us flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="h3 text-fg-brand">{title}</h2>
          <p className="t-lg text-fg-secondary">{subtitle}</p>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {spaces.map((s, i) => <RoomCard key={i} space={s} />)}
        </div>
      </div>
    </section>
  )
}
