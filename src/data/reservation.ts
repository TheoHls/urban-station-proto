/* Tunnel de réservation : état transmis par la fiche (router state) + calculs de prix.
   Tout est simulé : pas de backend. */
import { CONFIGS, SLOTS, STANDARD_SERVICES } from './spaces'

export type Reservation = {
  date: string // ISO
  slot: string
  people: number
  config: string
  services: string[]
  custom: string[]
}

export const DEFAULT_RESERVATION: Reservation = {
  date: new Date(2027, 0, 13).toISOString(),
  slot: 'matinee',
  people: 8,
  config: 'theatre',
  services: ['pause'],
  custom: [],
}

/* Espace réservé (Figma 256:2901 : Espace Centenaire) */
export const BOOKED_SPACE = {
  name: 'Espace Centenaire',
  image: '/images/photos/centenaire-auditorium.jpg',
  area: 'Gare de Lyon · Paris 12e',
  address: '54 quai de la Rapée, 75012 Paris',
  metro: { lines: ['5'], station: 'Quai de la Rapée', walk: '2 min à pied' },
  capacity: 258,
}

export const NEGOTIATED_RATE = 0.12 // conditions négociées du compte client
export const VAT = 0.2

export const eur = (n: number, decimals = true) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: decimals ? 2 : 0 }).replace(/ /g, ' ') + ' €'

export const fmtDate = (d: Date, year = true) =>
  d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', ...(year ? { year: 'numeric' } : {}) })
export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function price(r: Reservation) {
  const slot = SLOTS.find((s) => s.id === r.slot) ?? SLOTS[0]
  const config = CONFIGS.find((c) => c.id === r.config) ?? CONFIGS[0]
  const services = STANDARD_SERVICES.filter((s) => r.services.includes(s.id)).map((s) => ({ ...s, total: s.price * r.people }))
  const space = slot.price + config.price
  const catalogue = space + services.reduce((t, s) => t + s.total, 0)
  const discount = Math.round(catalogue * NEGOTIATED_RATE * 100) / 100
  const ht = catalogue - discount
  const tva = Math.round(ht * VAT * 100) / 100
  return { slot, config, services, space, catalogue, discount, ht, tva, ttc: ht + tva }
}

/* Échéances d'annulation, calculées depuis la date de l'évènement */
export function deadlines(r: Reservation) {
  const d = new Date(r.date)
  const minus = (n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - n)
  return { free: minus(7), half: minus(2), people: minus(3) }
}
