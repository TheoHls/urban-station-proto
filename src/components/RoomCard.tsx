/* Room Card (Figma 10:1726) : carte d'un espace à réserver */
import { MapPin, Ruler, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AMENITIES, type Space } from '../data/spaces'
import { Badge, InfoRow, MetroLine } from './ui'

const ico = { size: 16, className: 'text-fg-secondary shrink-0' }

export default function RoomCard({ space }: { space: Space }) {
  return (
    <Link to={`/espaces/${space.slug}`} className="group flex flex-col overflow-hidden rounded-[24px] border border-line bg-default transition-shadow duration-200 hover:shadow-raised">
      <img src={space.image} alt="" className="aspect-[3/2] w-full object-cover" />
      <div className="flex flex-1 flex-col items-end gap-3 p-5">
        <div className="flex w-full flex-col gap-3">
          <h3 className="h3 text-fg-brand">{space.name}</h3>
          <InfoRow icon={<MapPin {...ico} />} parts={[space.area, space.district]} />
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            <InfoRow icon={<Users {...ico} />} parts={[`${space.capacity} pers. max.`]} />
            {space.surface && <InfoRow icon={<Ruler {...ico} />} parts={[`${space.surface} m²`]} />}
          </div>
          <InfoRow icon={<span className="flex gap-1">{space.metro.lines.map((l) => <MetroLine key={l} n={l} />)}</span>} parts={[space.metro.station, space.metro.walk]} />
          <div className="flex flex-wrap gap-1.5">
            {space.amenities.map((a) => {
              const { label, icon: Icon } = AMENITIES[a]
              return <Badge key={a} icon={<Icon size={16} />}>{label}</Badge>
            })}
          </div>
        </div>
        <span className="t-md-medium mt-auto inline-flex h-[47px] w-full items-center justify-center rounded-full border border-line bg-default text-fg transition-colors group-hover:border-fg-tertiary">Réserver cet espace</span>
      </div>
    </Link>
  )
}
