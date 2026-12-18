/* Petits composants du DS Urban Station (noms alignés sur Figma). */
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus } from 'lucide-react'

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ')
export { cx }

/* ---------- Button (Figma 10:918) ---------- */
type ButtonProps = {
  variant?: 'accent' | 'secondary' | 'on-dark'
  size?: 'md' | 'lg'
  arrow?: boolean
  icon?: ReactNode
  to?: string
  onClick?: () => void
  disabled?: boolean
  className?: string
  children: ReactNode
}
export function Button({ variant = 'accent', size = 'md', arrow, icon, to, onClick, disabled, className, children }: ButtonProps) {
  const cls = cx(
    'inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap transition-[background-color,border-color,opacity] disabled:opacity-40',
    size === 'md' ? 'h-10 px-4 t-md-medium' : 'h-14 px-6 t-lg-medium',
    variant === 'accent' && 'bg-accent text-fg-inverted hover:brightness-95',
    variant === 'secondary' && 'bg-default border border-line text-fg hover:border-fg-tertiary',
    variant === 'on-dark' && 'bg-on-dark text-fg-inverted hover:bg-white/20',
    className,
  )
  const content = (
    <>
      {icon}
      {children}
      {arrow && <ArrowRight size={20} strokeWidth={2} />}
    </>
  )
  return to ? <Link to={to} className={cls}>{content}</Link> : <button onClick={onClick} disabled={disabled} className={cls}>{content}</button>
}

/* ---------- Tag métro (203:1049) : plaque de métro ---------- */
export function TagMetro({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit shrink-0 self-start rounded-[4px] bg-brand p-px [.items-center>&]:self-center">
      <span className="inline-flex rounded-[3px] bg-default p-px">
        <span className="t-overline inline-flex h-5 items-start whitespace-nowrap rounded-[2px] bg-brand px-1.5 pt-[4.65px] !leading-none text-fg-inverted">{children}</span>
      </span>
    </span>
  )
}

/* ---------- Point : séparateur 3×3 ---------- */
export const Point = ({ className }: { className?: string }) => (
  <span className={cx('inline-block size-[3px] shrink-0 rounded-full bg-separator', className)} />
)

/* ---------- Ligne de métro (pastille) ---------- */
const METRO_COLORS: Record<string, string> = {
  '1': 'var(--metro-ligne-1)', '5': 'var(--metro-ligne-5)', '6': 'var(--metro-ligne-6)',
  '9': 'var(--metro-ligne-9)', '4': 'var(--metro-ligne-4)', '8': 'var(--metro-ligne-8)', '10': 'var(--metro-ligne-10)',
}
export function MetroLine({ n, size = 18 }: { n: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-bold leading-none"
      style={{ width: size, height: size, background: METRO_COLORS[n] ?? '#ccc', color: 'var(--metro-numero-fonce)', fontSize: size * 0.6, fontFamily: 'Arial, sans-serif' }}
    >
      {n}
    </span>
  )
}

/* ---------- Badge (239:8088) : équipement ---------- */
export function Badge({ icon, children, tone = 'gray' }: { icon?: ReactNode; children: ReactNode; tone?: 'gray' | 'white' | 'outline' }) {
  return (
    <span
      className={cx(
        'inline-flex min-h-7 items-center gap-1.5 rounded-full px-2 py-1 t-sm text-fg-secondary',
        tone === 'gray' && 'bg-surface',
        tone === 'white' && 'bg-default',
        tone === 'outline' && 'bg-default border border-line',
      )}
    >
      {icon}
      {children}
    </span>
  )
}

/* ---------- Toggle Chip (10:1401) : filtre ---------- */
export function Chip({ icon, selected, onClick, children }: { icon?: ReactNode; selected?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-4 py-2 t-sm transition-colors',
        selected ? 'border-line-accent bg-selected text-fg-accent' : 'border-line bg-default text-fg hover:border-fg-tertiary',
      )}
    >
      {icon}
      {children}
    </button>
  )
}

/* ---------- Stepper (10:1272) ---------- */
export function Stepper({ label, value, onChange, min = 1, max = 999 }: { label?: string; value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  const btn = 'flex size-8 items-center justify-center rounded-full bg-surface text-fg disabled:opacity-40'
  return (
    <div className="flex flex-col gap-1">
      {label && <span className="caption pl-4 text-fg-secondary">{label}</span>}
      <div className="flex min-h-11 items-center justify-between rounded-full border border-line bg-default px-[5px]">
        <button className={btn} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={16} /></button>
        <span className="t-md-medium text-fg-brand">{value}</span>
        <button className={btn} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={16} /></button>
      </div>
    </div>
  )
}

/* ---------- Fil d'Ariane ---------- */
/* dark : posé sur une photo ou un fond foncé (texte blanc) */
export function Breadcrumb({ items, dark }: { items: { label: string; to?: string }[]; dark?: boolean }) {
  const text = dark ? 't-sm text-fg-inverted' : 't-sm text-fg'
  return (
    <nav className="flex items-center gap-2">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <img src={dark ? '/images/brand/breadcrumb-sep-blanc.svg' : '/images/brand/breadcrumb-sep.svg'} alt="" className="h-1 w-3" />}
          {it.to ? <Link to={it.to} className={cx(text, dark ? 'hover:text-fg-inverted-secondary' : 'hover:text-fg-brand')}>{it.label}</Link> : <span className={text}>{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}

/* ---------- Ligne d'info (icône + textes séparés par des points) ---------- */
export function InfoRow({ icon, parts, strong, className }: { icon: ReactNode; parts: string[]; strong?: boolean; className?: string }) {
  return (
    <div className={cx('flex items-center gap-1.5', className)}>
      {icon}
      {parts.map((p, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <Point />}
          <span className={strong ? 't-md-medium text-fg' : 't-sm text-fg-secondary'}>{p}</span>
        </span>
      ))}
    </div>
  )
}

/* ---------- Symbole Icon (UI, 12–32 px) ---------- */
export type SymbolName = 'reunion' | 'evenement' | 'equipes' | 'gestion' | 'business-center'
export const SymbolIcon = ({ name, size = 18 }: { name: SymbolName; size?: number }) => (
  <img src={`/images/brand/symbole-icon-${name}.svg`} alt="" style={{ width: size, height: size }} />
)
