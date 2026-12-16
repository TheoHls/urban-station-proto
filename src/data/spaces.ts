/* Données en dur du proto. Modifier ici, pas dans les pages. */
import { Accessibility, Coffee, Headset, Projector, Shirt, Trees, Utensils, Wifi, type LucideIcon } from 'lucide-react'

export type AmenityKey = 'wifi' | 'pmr' | 'regisseur' | 'projection' | 'vestiaire' | 'restauration' | 'cafe' | 'terrasse'

export const AMENITIES: Record<AmenityKey, { label: string; icon: LucideIcon }> = {
  wifi: { label: 'Wi-Fi', icon: Wifi },
  pmr: { label: 'PMR', icon: Accessibility },
  regisseur: { label: 'Régisseur', icon: Headset },
  projection: { label: 'Projection', icon: Projector },
  vestiaire: { label: 'Vestiaire', icon: Shirt },
  restauration: { label: 'Espace restauration', icon: Utensils },
  cafe: { label: 'Espace café', icon: Coffee },
  terrasse: { label: 'Terrasse', icon: Trees },
}

export type Space = {
  slug: string
  name: string
  image: string
  area: string
  district: string
  capacity: number
  surface?: number
  metro: { lines: string[]; station: string; walk: string }
  amenities: AmenityKey[]
}

const P = '/images/photos/'
// Accès type par site (d'après urban-station.onrender.com/reserver-une-salle)
const gareDeLyon = { area: 'Gare de Lyon', district: 'Paris 12e', metro: { lines: ['5'], station: 'Quai de la Rapée', walk: '2 min à pied' } }
const bastille = { area: 'Port de l’Arsenal', district: 'Paris 4e', metro: { lines: ['1', '5', '8'], station: 'Bastille', walk: '2 min à pied' } }
const cite = { area: 'Île de la Cité', district: 'Paris 4e', metro: { lines: ['4'], station: 'Cité', walk: '2 min à pied' } }

export const SPACES: Record<string, Space> = {
  centenaire: { slug: 'auteuil', name: 'Espace Centenaire', image: P + 'centenaire-auditorium.jpg', ...gareDeLyon, capacity: 258, surface: 255, amenities: ['wifi', 'pmr', 'regisseur', 'projection', 'vestiaire'] },
  tisanerie: { slug: 'auteuil', name: 'La Grande Tisanerie', image: P + 'grande-tisanerie.jpg', ...gareDeLyon, capacity: 50, amenities: ['wifi', 'pmr', 'cafe'] },
  cheminVert: { slug: 'auteuil', name: 'Station Chemin Vert - Bastille', image: P + 'station-a-salle.jpg', ...bastille, capacity: 60, amenities: ['wifi', 'projection', 'terrasse'] },
  cite: { slug: 'auteuil', name: 'Espace Cité', image: P + 'station-d.jpg', ...cite, capacity: 200, amenities: ['wifi', 'regisseur', 'vestiaire'] },
  stationB: { slug: 'auteuil', name: 'Station B - Business Center', image: P + 'business-center-bus.jpg', ...gareDeLyon, capacity: 35, amenities: ['pmr', 'cafe', 'restauration'] },
  cerisaie: { slug: 'auteuil', name: 'Station Cerisaie - Bastille', image: P + 'station-k.jpg', ...bastille, capacity: 14, amenities: ['wifi', 'pmr', 'restauration'] },
  opera: { slug: 'auteuil', name: 'Station Opéra - Bastille', image: P + 'opera-bastille.jpg', ...bastille, capacity: 45, amenities: ['regisseur', 'projection', 'vestiaire'] },
  vanGogh: { slug: 'auteuil', name: 'Espace Van Gogh', image: P + 'van-gogh.jpg', ...gareDeLyon, capacity: 180, surface: 150, amenities: ['wifi', 'projection', 'restauration'] },
  rapee: { slug: 'auteuil', name: 'Espace Rapée', image: P + 'rapee-rame.jpg', ...gareDeLyon, metro: { ...gareDeLyon.metro, walk: '1 min à pied' }, capacity: 250, surface: 300, amenities: ['wifi', 'pmr', 'regisseur', 'restauration'] },
}

/* Fiche Auteuil */
export const SLOTS = [
  { id: 'matinee', label: 'Matinée', hours: '9 h – 12 h 30', status: 'Libre', icon: 'sunrise', price: 7310 },
  { id: 'apresmidi', label: 'Après-midi', hours: '14 h – 18 h', status: 'Réservé', icon: 'sun', price: 7310 },
  { id: 'soiree', label: 'Soirée', hours: '18 h 30 – 23 h', status: 'Fermé', icon: 'moon', price: 0, disabled: true },
  { id: 'journee', label: 'Journée', hours: '9 h – 18 h', status: 'Réservé', icon: 'sun', price: 0, disabled: true },
] as const

export const CONFIGS = [
  { id: 'cocktail', label: 'Cocktail', capacity: 300, image: '/images/services/cocktail-bouchees.png', price: 220 },
  { id: 'theatre', label: 'Théâtre', capacity: 200, image: '/images/photos/config-theatre.jpg', price: 0 },
  { id: 'diner', label: 'Dîner assis', capacity: 150, image: '/images/photos/config-diner.jpg', price: 0 },
]

export const STANDARD_SERVICES = [
  { id: 'pause', label: 'Pause café et gourmandises', price: 8, image: '/images/services/pause-cafe.jpg' },
  { id: 'petitdej', label: 'Petit-déjeuner', price: 14, image: '/images/services/petit-dejeuner.jpg' },
  { id: 'mini', label: 'Cocktail « mini », 8 pièces', price: 18, image: '/images/services/cocktail-mini.jpg' },
  { id: 'afterwork', label: 'Cocktail afterwork, 15 pièces', price: 18, image: '/images/services/cocktail-afterwork.jpg' },
  { id: 'plateau', label: 'Plateau-repas', price: 28, image: '/images/services/plateau-repas.jpg' },
]

export const CUSTOM_SERVICES = ['Traiteur sur-mesure', 'Animation', 'Hébergement', 'Technique', 'Mobilier', 'Scénographie']

export const euro = (n: number) => n.toLocaleString('fr-FR').replace(/ /g, ' ') + ' €'

/* Lieux (filtre « Lieu » de la barre de recherche) */
export const PLACES = [
  { name: 'Urban Station Bastille', district: 'Paris 4e' },
  { name: 'Auteuil, Michel-Ange', district: 'Paris 16e' },
  { name: 'Business Center Gare de Lyon', district: 'Paris 12e' },
  { name: 'Espace Centenaire', district: 'Paris 12e' },
  { name: 'Espace Van Gogh', district: 'Paris 12e' },
  { name: 'Espace Rapée', district: 'Paris 12e' },
  { name: 'Bureaux Nation, Philidor', district: 'Paris 20e' },
  { name: 'Bureaux Daumesnil', district: 'Paris 12e' },
]
