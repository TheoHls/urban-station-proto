/* Footer (Figma 203:2484) : identique sur toutes les pages */
import { Mail, Phone } from 'lucide-react'
import { Point, TagMetro } from './ui'
import { FooterDeco } from './HeroDeco'

const GUIDES = ['Espaces de réunion', 'Lieux événementiels', 'Bureaux opérés', 'Hospitality management']
const RESERVER = [...GUIDES, 'Espace client', 'Espace partenaires']
const ADRESSES: [string, string, string][] = [
  ['Urban Station Bastille', 'Paris 4e', 'Bastille'],
  ['Auteuil, Michel-Ange', 'Paris 16e', 'Michel-Ange Auteuil'],
  ['Business Center Gare de Lyon', 'Paris 12e', 'Gare de Lyon'],
  ['Espace Centenaire', 'Paris 12e', 'Gare de Lyon'],
  ['Espace Van Gogh', 'Paris 12e', 'Gare de Lyon'],
  ['Espace Rapée', 'Paris 12e', 'Quai de la Rapée'],
  ['Bureaux Nation, Philidor', 'Paris 20e', 'Nation'],
  ['Bureaux Daumesnil', 'Paris 12e', 'Daumesnil'],
  ['Cité, Île de la Cité', 'Paris 4e', 'ouverture mars 2027'],
]
const US = ['Qui sommes-nous', 'Nous contacter', 'Assistant de recherche', 'Annulation et modification', 'Guides et ressources', 'Plan du site']

const L = ({ children }: { children: string }) => <a href="#" className="t-md-medium text-fg-inverted hover:text-fg-inverted-secondary">{children}</a>

export default function Footer() {
  return (
    <footer className="relative flex flex-col items-center gap-10 overflow-hidden bg-inverted">
      {/* Texture de briques (Figma 203:2371) : PNG exporté, masque dégradé et opacité 50 % déjà appliqués */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[325px] bg-[url(/images/deco/footer-briques.png)] bg-[length:1440px_325px] bg-bottom bg-repeat-x" />
      <div className="container-us relative flex items-start gap-8 pb-10 pt-20">
        <div className="flex w-[400px] shrink-0 flex-col gap-8">
          <img src="/images/brand/logo-reversed.svg" alt="Urban Station" className="h-[104px] w-[237px]" />
          <div className="flex flex-col gap-4 text-fg-inverted">
            <p className="t-sm">Urban Station est la marque de bureaux opérés et de lieux événementiels de RATP Real Estate. Marque lancée en 2019.</p>
            <p className="t-md flex items-center gap-3"><Phone size={18} /> 01 58 78 20 00</p>
            <p className="t-md flex items-center gap-3"><Mail size={18} /> contact@urbanstation.fr</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-10">
          <Col title="Nos guides" items={GUIDES} />
          <Col title="Réserver" items={RESERVER} />
        </div>
        <div className="flex flex-1 flex-col gap-6">
          <TagMetro>Nos adresses</TagMetro>
          <div className="flex flex-col gap-3">
            {ADRESSES.map(([n, a, b]) => (
              <div key={n} className="flex flex-col">
                <L>{n}</L>
                <span className="t-sm flex items-center gap-1.5 text-fg-inverted-secondary">{a}<Point className="bg-fg-inverted-secondary" />{b}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1"><Col title="Urban Station" items={US} /></div>
      </div>

      <FooterDeco className="relative w-full" />

      <div className="container-us relative flex items-center justify-between py-10">
        <span className="t-sm text-fg-inverted">© 2026 Urban Station, RATP Real Estate</span>
        <div className="flex gap-5">
          {['Conditions générales de vente', 'Mentions légales', 'Données personnelles', 'Sous le capot'].map((l) => (
            <a key={l} href="#" className="t-sm text-fg-inverted hover:text-fg-inverted-secondary">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

function Col({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-6">
      <div><TagMetro>{title}</TagMetro></div>
      <div className="flex flex-col gap-3">{items.map((i) => <L key={i}>{i}</L>)}</div>
    </div>
  )
}
