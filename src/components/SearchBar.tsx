/* Barre de recherche (Figma 203:3428) : Quand / Créneau / Effectif / Lieu + Rechercher.
   Chaque champ ouvre une modale (popover) simulée. Les modales ne sont pas dans Figma : dessinées avec les tokens du DS. */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Stepper, cx } from './ui'
import { PLACES } from '../data/spaces'

export type SearchValues = { date: Date | null; slot: string | null; people: number | null; place: string | null }
type Initial = { date?: Date | null; slot?: string | null; people?: number | null; place?: string | null; peoplePlaceholder?: number }
type Key = 'date' | 'slot' | 'people' | 'place'

const SLOT_OPTIONS = [
  ['Matinée', '9 h – 12 h 30'],
  ['Après-midi', '14 h – 18 h'],
  ['Soirée', '18 h 30 – 23 h'],
  ['Journée', '9 h – 18 h'],
]
const fmtDate = (d: Date) => d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

export default function SearchBar({ initial = {}, className }: { initial?: Initial; className?: string }) {
  const nav = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<Key | null>(null)
  const [date, setDate] = useState<Date | null>(initial.date ?? null)
  const [slot, setSlot] = useState<string | null>(initial.slot ?? null)
  const [people, setPeople] = useState<number | null>(initial.people ?? null)
  const [place, setPlace] = useState<string | null>(initial.place ?? null)

  useEffect(() => {
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(null)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [])

  const fields: { key: Key; label: string; value: string; filled: boolean; icon?: 'calendar'; panel: ReactNode; width: number }[] = [
    { key: 'date', label: 'Quand', value: date ? fmtDate(date) : 'Toutes les dates', filled: !!date, icon: 'calendar', width: 340,
      panel: <DatePanel value={date} onChange={(d) => { setDate(d); setOpen('slot') }} onClear={() => setDate(null)} /> },
    { key: 'slot', label: 'Créneau', value: slot ?? 'Tous les créneaux', filled: !!slot, width: 280,
      panel: <List options={[['Tous les créneaux', ''], ...SLOT_OPTIONS]} value={slot ?? 'Tous les créneaux'} onChange={(v) => { setSlot(v === 'Tous les créneaux' ? null : v); setOpen('people') }} /> },
    { key: 'people', label: 'Effectif', value: `${people ?? initial.peoplePlaceholder ?? 10} personnes`, filled: people !== null, width: 300,
      panel: <PeoplePanel value={people ?? initial.peoplePlaceholder ?? 10} onChange={setPeople} onDone={() => setOpen('place')} /> },
    { key: 'place', label: 'Lieu', value: place ?? 'Tous nos lieux', filled: !!place, width: 340,
      panel: <List options={[['Tous nos lieux', ''], ...PLACES.map((p) => [p.name, p.district])]} value={place ?? 'Tous nos lieux'} onChange={(v) => { setPlace(v === 'Tous nos lieux' ? null : v); setOpen(null) }} /> },
  ]

  return (
    <div ref={ref} className={cx('relative z-20 flex w-full items-center gap-6 rounded-full border border-line-subtle bg-default py-3 pl-8 pr-3 shadow-raised', className)}>
      {fields.map((f, i) => (
        <div key={f.key} className="relative flex flex-1 items-center gap-6 self-stretch">
          {i > 0 && <span className="h-full w-px bg-line" />}
          <button onClick={() => setOpen(open === f.key ? null : f.key)} className="group flex h-10 flex-1 flex-col items-start text-left">
            <span className={cx('caption', open === f.key ? 'text-fg-accent' : 'text-fg-secondary')}>{f.label}</span>
            <span className="flex w-full items-center justify-between">
              <span className={cx('truncate', f.filled ? 't-md-medium text-fg-accent' : 't-md text-fg-tertiary group-hover:text-fg-secondary')}>{f.value}</span>
              {f.icon === 'calendar' ? <Calendar size={16} className="shrink-0 text-fg-secondary" /> : <ChevronDown size={16} className={cx('shrink-0 text-fg-secondary transition-transform', open === f.key && 'rotate-180')} />}
            </span>
          </button>
          {open === f.key && (
            <div className="absolute left-0 top-[calc(100%+20px)] rounded-3xl border border-line-subtle bg-default p-4 shadow-overlay" style={{ width: f.width }}>
              {f.panel}
            </div>
          )}
        </div>
      ))}
      <button onClick={() => nav('/reunions', { state: { search: { date, slot, people: people ?? initial.peoplePlaceholder ?? null, place } satisfies SearchValues } })} className="flex h-14 items-center gap-2 rounded-full bg-accent px-6 t-lg-medium text-fg-inverted hover:brightness-95">
        <Search size={20} /> Rechercher
      </button>
    </div>
  )
}

/* ---------- Liste à choix unique ---------- */
function List({ options, value, onChange }: { options: string[][]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex max-h-[360px] flex-col overflow-y-auto">
      {options.map(([label, sub]) => {
        const sel = label === value
        return (
          <button key={label} onClick={() => onChange(label)} className={cx('flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left', sel ? 'bg-selected' : 'hover:bg-surface')}>
            <span className="flex flex-col">
              <span className={cx('t-md', sel ? 'text-fg-accent' : 'text-fg')}>{label}</span>
              {sub && <span className={cx('t-xs', sel ? 'text-fg-accent' : 'text-fg-secondary')}>{sub}</span>}
            </span>
            {sel && <Check size={16} className="shrink-0 text-fg-accent" />}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Calendrier ---------- */
export function DatePanel({ value, onChange, onClear }: { value: Date | null; onChange: (d: Date) => void; onClear?: () => void }) {
  const today = new Date(2026, 11, 16) // date fictive du proto
  const [month, setMonth] = useState(() => new Date((value ?? today).getFullYear(), (value ?? today).getMonth(), 1))
  const first = (month.getDay() + 6) % 7 // lundi = 0
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1))
  const same = (a: Date | null, d: number) => !!a && a.getFullYear() === month.getFullYear() && a.getMonth() === month.getMonth() && a.getDate() === d

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <button onClick={() => shift(-1)} className="flex size-8 items-center justify-center rounded-full hover:bg-surface"><ChevronLeft size={18} /></button>
        <span className="t-md-medium capitalize text-fg">{month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</span>
        <button onClick={() => shift(1)} className="flex size-8 items-center justify-center rounded-full hover:bg-surface"><ChevronRight size={18} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <span key={i} className="caption py-1 text-fg-tertiary">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const past = new Date(month.getFullYear(), month.getMonth(), d) < today
          const sel = same(value, d)
          return (
            <button
              key={i}
              disabled={past}
              onClick={() => onChange(new Date(month.getFullYear(), month.getMonth(), d))}
              className={cx('t-sm mx-auto flex size-9 items-center justify-center rounded-full', sel ? 'bg-accent text-fg-inverted' : 'text-fg hover:bg-selected', past && 'text-fg-tertiary/50 hover:bg-transparent', same(today, d) && !sel && 'ring-1 ring-line')}
            >
              {d}
            </button>
          )
        })}
      </div>
      {value && onClear && <button onClick={onClear} className="t-sm self-start text-fg-secondary underline">Toutes les dates</button>}
    </div>
  )
}

/* ---------- Effectif ---------- */
function PeoplePanel({ value, onChange, onDone }: { value: number; onChange: (v: number) => void; onDone: () => void }) {
  return (
    <div className="flex flex-col gap-4">
      <Stepper label="Nombre de personnes" value={value} onChange={onChange} max={300} />
      <div className="flex flex-wrap gap-2">
        {[10, 25, 50, 100, 200].map((n) => (
          <button key={n} onClick={() => onChange(n)} className={cx('t-sm rounded-full border px-3 py-1.5', n === value ? 'border-line-accent bg-selected text-fg-accent' : 'border-line text-fg hover:border-fg-tertiary')}>{n}</button>
        ))}
      </div>
      <button onClick={onDone} className="t-md-medium h-10 rounded-full bg-accent text-fg-inverted hover:brightness-95">Valider</button>
    </div>
  )
}
