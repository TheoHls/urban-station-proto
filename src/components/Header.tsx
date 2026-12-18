/* Header (Figma 203:2338) : fixe en haut de l'écran (72 px).
   tone="transparent" (Figma 301:9690) : posé sur une photo (page liste), texte blanc ;
   il repasse en version claire dès qu'on fait défiler (pas à l'ouverture du menu).
   « Réunions & évènements » ouvre le menu « Nos espaces » (300:5657) au survol. */
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button, cx } from './ui'

const M = '/images/menu/'
const SPACES = [
  { label: 'Espace Centenaire', image: M + 'menu-centenaire.jpg' },
  { label: 'La terrasse d’Auteuil', image: M + 'menu-terrasse-auteuil.jpg' },
  { label: 'Station A', image: M + 'menu-station-a.jpg' },
  { label: 'Station K', image: M + 'menu-station-k.jpg' },
]

/* Triangle (Symbole Icon 10 px) : pointe vers le bas, vers le haut quand le menu est ouvert */
const Caret = ({ open, dark }: { open: boolean; dark: boolean }) => (
  <img src={M + (dark ? 'triangle-blanc.svg' : 'triangle-bleu.svg')} alt="" width={10} height={10}
    className={cx('size-2.5 transition-transform duration-200', !open && '-scale-y-100')} />
)

export default function Header({ tone = 'light' }: { tone?: 'light' | 'transparent' }) {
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

  // Transparent tant qu'on n'a pas défilé (le menu ouvert ne change rien)
  const dark = tone === 'transparent' && !scrolled
  const link = cx('t-md-medium flex items-center gap-1 transition-colors', dark ? 'text-fg-inverted hover:text-fg-inverted-secondary' : 'text-fg-brand hover:text-fg')

  return (
    <header className={cx('top-0 z-50 py-4 transition-[background-color,box-shadow] duration-200',
      tone === 'transparent' ? 'fixed inset-x-0' : 'sticky',
      dark ? 'bg-transparent' : 'bg-default', scrolled && 'shadow-raised')}>
      {/* Version transparente : léger voile bleu en haut pour la lisibilité (Figma 301:9690) */}
      <div className={cx('pointer-events-none absolute inset-0 bg-gradient-to-b from-brand/50 to-transparent transition-opacity duration-200', dark ? 'opacity-100' : 'opacity-0')} />
      <div className="container-us relative flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link to="/"><img src={dark ? '/images/brand/logo-reversed.svg' : '/images/brand/logo-positive.svg'} alt="Urban Station" className="h-10 w-[91px]" /></Link>
          <nav className="relative flex items-center gap-6">
            <div onMouseEnter={show} onMouseLeave={hide}>
              <Link to="/reunions" onFocus={show} aria-expanded={open}
                className={link}>
                Réunions &amp; évènements<Caret open={open} dark={dark} />
              </Link>

              {/* ---------- Menu « Nos espaces » ---------- */}
              <div className={cx('absolute left-0 top-full pt-[7.5px] transition-[opacity,transform] duration-200',
                open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0')}>
                <div className="flex h-[400px] w-[724px] flex-col gap-4 rounded-3xl bg-brand p-6 shadow-modal">
                  <p className="h3 text-fg-inverted">Nos espaces</p>
                  <div className="flex min-h-0 flex-1 gap-3">
                    <div className="flex flex-1 flex-col gap-3">
                      <p className="caption uppercase text-fg-inverted">Les plus réservés</p>
                      <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-3">
                        {SPACES.map((s) => (
                          <Link key={s.label} to="/espaces/auteuil" className="group relative flex flex-col justify-end overflow-hidden rounded-lg">
                            <img src={s.image} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                            {/* Flou progressif : nul en haut, plein en bas (masque en dégradé) + voile sombre (Figma 300:5664) */}
                            <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-black/0 to-black/60 backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,transparent,black_70%)]" />
                            <span className="relative p-3">
                              <span className="block text-[24px] font-bold leading-[1.1] tracking-[-0.01em] text-fg-inverted [font-family:var(--font-display)]">{s.label}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="caption uppercase text-fg-inverted">Nos 21 espaces</p>
                      <Link to="/reunions" className="group relative flex w-[240.8px] flex-1 flex-col justify-end overflow-hidden rounded-lg bg-[var(--illustration-jade)]">
                        <img src={M + 'symbole-etoile.svg'} alt="" width={120} height={120} className="absolute left-[164.8px] top-[90.5px] size-[120px]" />
                        <img src={M + 'symbole-anneau.svg'} alt="" width={120} height={120} className="absolute left-[-55.6px] top-0 size-[120px]" />
                        <img src={M + 'menu-voir-tout-arriere.jpg'} alt="" className="absolute left-[33px] top-[85px] size-[120px] -rotate-4 rounded-lg border-4 border-white object-cover shadow-overlay transition-transform duration-500 ease-out group-hover:-rotate-6" />
                        <img src={M + 'menu-centenaire.jpg'} alt="" className="absolute left-[85px] top-[25px] size-[120px] rounded-lg border-4 border-white object-cover shadow-overlay transition-transform duration-500 ease-out group-hover:rotate-1" />
                        <span className="absolute inset-x-0 bottom-0 h-20 backdrop-blur-[6px] [mask-image:linear-gradient(to_bottom,transparent,black_70%)]" />
                        <span className="relative flex items-center gap-2 p-3">
                          <span className="flex-1 text-[24px] font-bold leading-[1.1] tracking-[-0.01em] text-fg-inverted [font-family:var(--font-display)]">Voir tout</span>
                          <ArrowRight size={24} className="text-fg-inverted transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Link to="#" className={link}>Bureaux<Caret open={false} dark={dark} /></Link>
            <Link to="#" className={link}>Gestion locatif</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Button variant={dark ? 'on-dark' : 'secondary'}>Nous contacter</Button>
          <img src="/images/people/malik.png" alt="" className="size-10 rounded-full object-cover" />
        </div>
      </div>
    </header>
  )
}
