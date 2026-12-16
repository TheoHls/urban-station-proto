/* Header (Figma 263:11735) : identique sur toutes les pages, fixe en haut de l'écran (sticky, 72 px).
   « Réunions & évènements » ouvre le menu « Nos espaces » (267:12208) au survol. */
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button, cx } from './ui'

const M = '/images/menu/'
const SPACES = [
  { label: 'Espace Centenaire', image: M + 'menu-centenaire.jpg' },
  { label: 'La terrasse d’Auteuil', image: M + 'menu-terrasse-auteuil.jpg' },
  { label: 'Station A', image: M + 'menu-station-a.jpg' },
  { label: 'Station K', image: M + 'menu-station-k.jpg' },
]

/* Triangle (Symbole Icon 12 px) : pointe vers le haut quand le menu est ouvert */
const Caret = ({ open }: { open: boolean }) =>
  open ? <img src={M + 'triangle-haut.svg'} alt="" width={12} height={12} className="size-3" />
       : <img src={M + 'triangle-bas.svg'} alt="" width={12} height={12} className="size-3 -scale-y-100" />

export default function Header() {
  const [open, setOpen] = useState(false)
  const timer = useRef<number>(undefined)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  // Header fixe : une ombre légère apparaît dès qu'on a défilé
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  // Petit délai à la fermeture pour pouvoir passer du lien au menu sans qu'il se referme
  const show = () => { window.clearTimeout(timer.current); setOpen(true) }
  const hide = () => { timer.current = window.setTimeout(() => setOpen(false), 120) }

  return (
    <header className={cx('sticky top-0 z-50 bg-default py-4 transition-shadow duration-200', scrolled && 'shadow-raised')}>
      <div className="container-us flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link to="/"><img src="/images/brand/logo-positive.svg" alt="Urban Station" className="h-10 w-[91px]" /></Link>
          <nav className="relative flex items-center gap-6">
            <div onMouseEnter={show} onMouseLeave={hide}>
              <Link to="/reunions" onFocus={show} aria-expanded={open}
                className={cx('t-md-medium flex items-center gap-1 transition-colors', open ? 'text-fg-brand' : 'text-fg hover:text-fg-brand')}>
                Réunions &amp; évènements<Caret open={open} />
              </Link>

              {/* ---------- Menu « Nos espaces » ---------- */}
              <div className={cx('absolute left-0 top-full pt-[7.5px] transition-[opacity,transform] duration-200',
                open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0')}>
                <div className="flex h-[400px] w-[724px] flex-col gap-4 rounded-3xl bg-brand p-6 shadow-modal">
                  <p className="h3 text-fg-inverted">Nos espaces</p>
                  <div className="flex min-h-0 flex-1 gap-3">
                    <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3">
                      {SPACES.map((s) => (
                        <Link key={s.label} to="/espaces/auteuil" className="group relative flex flex-col justify-end overflow-hidden rounded-lg">
                          <img src={s.image} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                          {/* Flou progressif : nul en haut, plein en bas (masque en dégradé) + voile sombre */}
                          <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-black/0 to-black/50 backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,transparent,black_70%)]" />
                          <span className="relative p-3">
                            <span className="block text-[24px] font-bold leading-[1.1] tracking-[-0.01em] text-fg-inverted [font-family:var(--font-display)]">{s.label}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link to="/reunions" className="group relative flex h-[301px] w-[240.8px] shrink-0 flex-col justify-end overflow-hidden rounded-lg bg-[var(--illustration-jade)]">
                      <img src={M + 'symbole-anneau.svg'} alt="" width={120} height={120} className="absolute left-[-55.6px] top-0 size-[120px]" />
                      <img src={M + 'menu-voir-tout.jpg'} alt="" className="absolute left-[33px] top-[117px] size-[120px] -rotate-4 rounded-lg border-4 border-white object-cover shadow-overlay transition-transform duration-500 ease-out group-hover:-rotate-6" />
                      <img src={M + 'menu-centenaire.jpg'} alt="" className="absolute left-[85px] top-[49px] size-[120px] rounded-lg border-4 border-white object-cover shadow-overlay transition-transform duration-500 ease-out group-hover:rotate-1" />
                      <img src={M + 'symbole-etoile.svg'} alt="" width={120} height={120} className="absolute left-[176.4px] top-[173px] size-[120px]" />
                      <span className="relative p-3 text-[24px] font-bold leading-[1.1] tracking-[-0.01em] text-fg-inverted [font-family:var(--font-display)]">Voir tout</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link to="#" className="t-md-medium flex items-center gap-1 text-fg hover:text-fg-brand">Bureaux<Caret open={false} /></Link>
            <Link to="#" className="t-md-medium text-fg hover:text-fg-brand">Gestion locatif</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="secondary">Nous contacter</Button>
          <img src="/images/people/malik.png" alt="" className="size-10 rounded-full object-cover" />
        </div>
      </div>
    </header>
  )
}
