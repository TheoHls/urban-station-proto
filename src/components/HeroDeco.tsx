/* Formes décoratives du hero (Figma 145:585, 145:593, 145:602), en SVG responsive.
   Les tracés partent du bord de la page et vont jusqu'à l'image : leur largeur suit
   l'espace libre de chaque côté du conteneur (120 px à 1440 px). Les courbes et les Symboles
   sont repris tels quels de l'export Figma ; seuls les segments horizontaux s'allongent.
   À placer dans un parent `relative` qui a la largeur du conteneur (1200 px), aligné sur le haut de l'image.
   Animation au chargement (une seule fois, classes .hero-* dans index.css) : chaque ligne se trace depuis son
   extrémité, le Symbole roule le long de la ligne comme une rame puis s'installe avec un petit mouvement. */
import { useEffect, useState } from 'react'

const CONTAINER = 1200
const R = 17.91 // tangente de l'arrondi (rayon 40) des tracés Figma

function useGap() {
  const get = () => Math.max(0, (Math.max(document.documentElement.clientWidth, 1440) - CONTAINER) / 2)
  const [gap, setGap] = useState(get)
  useEffect(() => {
    const on = () => setGap(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return gap
}

const line = { strokeWidth: 6, strokeLinecap: 'round' as const, fill: 'none', pathLength: 1, className: 'hero-line' }
const delay = (d: number) => ({ '--d': `${d}s` }) as React.CSSProperties

/* Symbole qui roule sur `track` (tracé de la ligne prolongé jusqu'à son centre), puis fait `settle`.
   Déplacement en SVG natif (animateMotion) : fiable sur Safari comme sur Chrome. */
const EASE = { calcMode: 'spline', keyTimes: '0;1', keySplines: '0.65 0 0.35 1', fill: 'freeze', dur: '1.2s' } as const
function Rider({ track, end, d, settle, children }: { track: string; end: [number, number]; d: number; settle: string; children: React.ReactNode }) {
  const still = useReducedMotion()
  if (still) return <g transform={`translate(${end[0]} ${end[1]})`}>{children}</g>
  return (
    <g opacity={0}>
      <animateMotion path={track} begin={`${d}s`} {...EASE} />
      <animate attributeName="opacity" from="0" to="1" begin={`${d}s`} dur="0.15s" fill="freeze" />
      <g className={`hero-settle hero-${settle}`} style={delay(d)}>{children}</g>
    </g>
  )
}

function useReducedMotion() {
  const [r] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return r
}

export default function HeroDeco() {
  const w = useGap()
  const c = w / 2 // axe vertical, au milieu de l'espace libre
  const box = (side: 'left' | 'right', top: number, h: number) =>
    ({ position: 'absolute', top, width: w, height: h, overflow: 'visible', pointerEvents: 'none', ...(side === 'left' ? { right: '100%' } : { left: '100%' }) }) as const

  return (
    <>
      {/* Gauche · jade + tulipe */}
      <svg style={box('left', -206, 350)} viewBox={`0 0 ${w} 350`}>
        <path d={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V147`} stroke="var(--illustration-jade)" {...line} style={delay(0.2)} />
        <path d={`M${w} 347H${c + 40}C${c + R} 347 ${c} 329.09 ${c} 307V203`} stroke="var(--illustration-jade)" {...line} style={delay(0.2)} />
        <Rider track={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V175`} end={[c, 175]} d={0.2} settle="wiggle">
          <path transform="translate(-60 -175)" fill="var(--illustration-orange)" d="M74.2128 174.893V160.895C66.4363 160.895 60.1218 167.139 59.9998 174.887C59.8777 167.139 53.5632 160.895 45.7871 160.895V175.113H45.792C45.9145 182.857 52.2225 189.099 59.9944 189.105H60.0051C67.777 189.099 74.0854 182.857 74.2075 175.113H74.2128V174.893Z" />
        </Rider>
      </svg>

      {/* Droite haut · jaune + fleur */}
      <svg style={box('right', -206, 194)} viewBox={`0 0 ${w} 194`}>
        <path d={`M${w} 3H${c + 40}C${c + R} 3 ${c} 20.91 ${c} 43V69`} stroke="var(--illustration-orange)" {...line} style={delay(0.35)} />
        <path d={`M${w} 191H${c + 40}C${c + R} 191 ${c} 173.09 ${c} 151V125`} stroke="var(--illustration-orange)" {...line} style={delay(0.35)} />
        <Rider track={`M${w} 3H${c + 40}C${c + R} 3 ${c} 20.91 ${c} 43V97`} end={[c, 97]} d={0.35} settle="spin">
          <path transform="translate(-60 -97)" fill="var(--illustration-pink)" d="M75.5913 93.6429H68.1045L73.3989 88.3485L68.6512 83.602L63.3579 88.8964V81.4092H56.6443V88.8952L51.3498 83.602L46.6033 88.3485L51.897 93.6429H44.4102V100.356H51.8977L46.6033 105.651L51.3498 110.397L56.6443 105.103V112.591H63.3579V105.104L68.6512 110.397L73.3989 105.651L68.1045 100.356H75.5913V93.6429Z" />
        </Rider>
      </svg>

      {/* Droite bas · bleu + rouge */}
      <svg style={box('right', 138, 304)} viewBox={`0 0 ${w} 304`}>
        <path d={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V100`} stroke="var(--illustration-blue)" {...line} style={delay(0.5)} />
        <path d={`M${w} 301H${c + 40}C${c + R} 301 ${c} 283.09 ${c} 261V204`} stroke="var(--illustration-red)" {...line} style={delay(0.5)} />
        <Rider track={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V127.6`} end={[c, 127.6]} d={0.5} settle="pop">
          <g transform="translate(-63 -127.6)">
            <path fill="var(--illustration-blue)" d="M77.2445 137.472C70.6957 144.021 60.0773 144.021 53.5287 137.472C46.98 130.924 46.9801 120.305 53.5287 113.756L77.2445 137.472Z" />
            <path fill="var(--illustration-blue)" d="M65.3866 115.675C68.1314 112.93 72.5819 112.93 75.3264 115.675C78.0702 118.42 78.0702 122.87 75.3264 125.614C72.5819 128.359 68.1314 128.359 65.3866 125.614C62.6424 122.87 62.6424 118.42 65.3866 115.675Z" />
          </g>
        </Rider>
        <Rider track={`M${w} 301H${c + 40}C${c + R} 301 ${c} 283.09 ${c} 261V176`} end={[c, 176]} d={0.5} settle="bob">
          <path transform="translate(-63 -176)" fill="var(--illustration-red)" d="M63.0008 161.348C54.77 161.348 48.0977 168.021 48.0977 176.251V190.652H77.9043V176.251C77.9043 168.021 71.2315 161.348 63.0008 161.348Z" />
        </Rider>
      </svg>
    </>
  )
}
