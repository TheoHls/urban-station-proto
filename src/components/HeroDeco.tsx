/* Formes décoratives du hero (Figma 145:585, 145:593, 145:602), en SVG responsive.
   Les tracés partent du bord de la page et vont jusqu'à l'image : leur largeur suit
   l'espace libre de chaque côté du conteneur (120 px à 1440 px). Les courbes et les Symboles
   sont repris tels quels de l'export Figma ; seuls les segments horizontaux s'allongent.
   À placer dans un parent `relative` qui a la largeur du conteneur (1200 px), aligné sur le haut de l'image.
   Animation au chargement (une seule fois, classes .hero-* dans index.css) : chaque ligne se trace depuis son
   extrémité, le Symbole roule le long de la ligne comme une rame puis s'installe avec un petit mouvement. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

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
export const delay = (d: number) => ({ '--d': `${d}s` }) as React.CSSProperties

/* Symbole qui roule sur `track` (tracé de la ligne prolongé jusqu'à son centre), puis fait `settle`.
   Déplacement en SVG natif (animateMotion) : fiable sur Safari comme sur Chrome. */
const EASE = { calcMode: 'spline', keyTimes: '0;1', keySplines: '0.65 0 0.35 1', fill: 'freeze', dur: '1.2s' } as const
export function Rider({ track, end, d, settle, loop, children }: { track: string; end: [number, number]; d: number; settle: string; loop?: boolean; children: React.ReactNode }) {
  const still = useReducedMotion()
  const settleRef = useRef<SVGGElement>(null)
  /* loop : une fois installé, le Symbole rejoue son petit mouvement toutes les 2 à 3 s,
     sur sa propre minuterie aléatoire (les lignes, elles, ne bougent plus) */
  useEffect(() => {
    const el = settleRef.current
    if (!loop || still || !el) return
    let timer: number | undefined
    // Minuterie seule (pas d'événement animationend, qui se perd quand l'onglet passe en arrière-plan)
    const next = () => { timer = window.setTimeout(replay, 2000 + Math.random() * 1000) }
    const replay = () => {
      const a = el.getAnimations()[0]
      // Repart juste après le délai initial : le mouvement est rejoué tout de suite
      if (a) { a.currentTime = Number(a.effect?.getComputedTiming().delay ?? 0); a.play() }
      next()
    }
    // Premier rejeu 2 à 3 s après la fin du mouvement d'installation
    timer = window.setTimeout(next, (d + 1.15 + 0.7) * 1000)
    return () => window.clearTimeout(timer)
  }, [loop, still, d])
  if (still) return <g transform={`translate(${end[0]} ${end[1]})`}>{children}</g>
  return (
    <g opacity={0}>
      <animateMotion path={track} begin={`${d}s`} {...EASE} />
      <animate attributeName="opacity" from="0" to="1" begin={`${d}s`} dur="0.15s" fill="freeze" />
      <g ref={settleRef} className={`hero-settle hero-${settle}`} style={delay(d)}>{children}</g>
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
        <Rider track={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V175`} end={[c, 175]} d={0.2} loop settle="wiggle">
          <path transform="translate(-60 -175)" fill="var(--illustration-orange)" d="M74.2128 174.893V160.895C66.4363 160.895 60.1218 167.139 59.9998 174.887C59.8777 167.139 53.5632 160.895 45.7871 160.895V175.113H45.792C45.9145 182.857 52.2225 189.099 59.9944 189.105H60.0051C67.777 189.099 74.0854 182.857 74.2075 175.113H74.2128V174.893Z" />
        </Rider>
      </svg>

      {/* Droite haut · jaune + fleur */}
      <svg style={box('right', -206, 194)} viewBox={`0 0 ${w} 194`}>
        <path d={`M${w} 3H${c + 40}C${c + R} 3 ${c} 20.91 ${c} 43V69`} stroke="var(--illustration-orange)" {...line} style={delay(0.35)} />
        <path d={`M${w} 191H${c + 40}C${c + R} 191 ${c} 173.09 ${c} 151V125`} stroke="var(--illustration-orange)" {...line} style={delay(0.35)} />
        <Rider track={`M${w} 3H${c + 40}C${c + R} 3 ${c} 20.91 ${c} 43V97`} end={[c, 97]} d={0.35} loop settle="spin">
          <path transform="translate(-60 -97)" fill="var(--illustration-pink)" d="M75.5913 93.6429H68.1045L73.3989 88.3485L68.6512 83.602L63.3579 88.8964V81.4092H56.6443V88.8952L51.3498 83.602L46.6033 88.3485L51.897 93.6429H44.4102V100.356H51.8977L46.6033 105.651L51.3498 110.397L56.6443 105.103V112.591H63.3579V105.104L68.6512 110.397L73.3989 105.651L68.1045 100.356H75.5913V93.6429Z" />
        </Rider>
      </svg>

      {/* Droite bas · bleu + rouge */}
      <svg style={box('right', 138, 304)} viewBox={`0 0 ${w} 304`}>
        <path d={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V100`} stroke="var(--illustration-blue)" {...line} style={delay(0.5)} />
        <path d={`M${w} 301H${c + 40}C${c + R} 301 ${c} 283.09 ${c} 261V204`} stroke="var(--illustration-red)" {...line} style={delay(0.5)} />
        <Rider track={`M0 3H${c - 40}C${c - R} 3 ${c} 20.91 ${c} 43V127.6`} end={[c, 127.6]} d={0.5} loop settle="pop">
          <g transform="translate(-63 -127.6)">
            <path fill="var(--illustration-blue)" d="M77.2445 137.472C70.6957 144.021 60.0773 144.021 53.5287 137.472C46.98 130.924 46.9801 120.305 53.5287 113.756L77.2445 137.472Z" />
            <path fill="var(--illustration-blue)" d="M65.3866 115.675C68.1314 112.93 72.5819 112.93 75.3264 115.675C78.0702 118.42 78.0702 122.87 75.3264 125.614C72.5819 128.359 68.1314 128.359 65.3866 125.614C62.6424 122.87 62.6424 118.42 65.3866 115.675Z" />
          </g>
        </Rider>
        <Rider track={`M${w} 301H${c + 40}C${c + R} 301 ${c} 283.09 ${c} 261V176`} end={[c, 176]} d={0.5} loop settle="bob">
          <path transform="translate(-63 -176)" fill="var(--illustration-red)" d="M63.0008 161.348C54.77 161.348 48.0977 168.021 48.0977 176.251V190.652H77.9043V176.251C77.9043 168.021 71.2315 161.348 63.0008 161.348Z" />
        </Rider>
      </svg>
    </>
  )
}

/* ---------- Illustration de la carte « Ils ont réuni leurs équipes » (Figma 145:680) ----------
   Même animation que le hero, lancée quand la carte apparaît à l'écran (une seule fois).
   Tracés repris de l'export Figma (ancien testimonials.svg), orientés du bord vers le Symbole. */
const thick = { ...line, strokeWidth: 8 }

/* Devient vrai (une seule fois) quand l'élément est visible à 60 % */
function useInView() {
  const ref = useRef<SVGSVGElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  // L'horloge des animations SVG (<animateMotion>) part au chargement de la page : sans remise à zéro,
  // les Symboles auraient déjà fini leur trajet au moment où l'on arrive sur l'illustration
  useLayoutEffect(() => { if (seen) ref.current?.setCurrentTime(0) }, [seen])
  return [ref, seen] as const
}

export function TestimonialsDeco({ className }: { className?: string }) {
  const [ref, play] = useInView()
  const yellow = 'M-9 4H25.5547C36.6004 4 45.5547 12.9543 45.5547 24V40.5547C45.5547 50.7418 53.813 59 64 59'
  const jade = 'M-9 114H124C135.046 114 144 105.046 144 94V88'
  const blue = 'M297 114H280.964C269.919 114 260.964 105.046 260.964 94V79C260.964 67.9543 252.01 59 240.964 59H224'
  return (
    // overflow visible : en roulant sur les lignes du haut et du bas, les Symboles dépassent du cadre de 118 px
    // (c'est la carte, en overflow hidden, qui découpe)
    <svg ref={ref} width={288} height={118} viewBox="0 0 288 118" fill="none" overflow="visible" className={className}>
      {play && (
        <>
          <path d={yellow} stroke="var(--illustration-orange)" {...thick} style={delay(0)} />
          <path d={jade} stroke="var(--illustration-jade)" {...thick} style={delay(0.15)} />
          <path d={blue} stroke="var(--illustration-blue)" {...thick} style={delay(0.3)} />
          <Rider track={`${yellow}H96`} end={[96, 59]} d={0} settle="pop">
            <g transform="translate(-96 -59)" fill="var(--illustration-orange)">
              <path d="M113.093 70.3666C105.234 78.2252 92.4924 78.2254 84.634 70.3666C76.7756 62.5082 76.7757 49.7661 84.634 41.9076L113.093 70.3666Z" />
              <path d="M98.8635 44.2104C102.157 40.9165 107.498 40.9165 110.791 44.2104C114.084 47.5041 114.084 52.8434 110.791 56.1371C107.498 59.4309 102.157 59.4309 98.8635 56.1371C95.5705 52.8434 95.5705 47.5041 98.8635 44.2104Z" />
            </g>
          </Rider>
          <Rider track={`${jade}V59`} end={[144, 59]} d={0.15} settle="wiggle">
            <path transform="translate(-144 -59)" fill="var(--illustration-jade)" d="M161.056 58.8715V42.0739C151.724 42.0739 144.147 49.5665 144 58.8642C143.854 49.5665 136.277 42.0739 126.945 42.0739V59.1358H126.951C127.098 68.429 134.668 75.9185 143.994 75.9262H144.007C153.333 75.9185 160.903 68.429 161.05 59.1358H161.056V58.8715Z" />
          </Rider>
          <Rider track={`${blue}H192`} end={[192, 59]} d={0.3} settle="spin">
            <path transform="translate(-192 -59)" fill="var(--illustration-blue)" d="M192.001 37.0511C198.055 43.1056 198.06 52.9191 192.018 58.9808C198.079 52.9378 207.893 52.945 213.948 59.0004C207.893 65.0545 198.08 65.0607 192.019 59.0189C198.061 65.0806 198.055 74.8938 192.001 80.9486C185.94 74.888 185.939 65.0606 192 59.0004C185.938 65.0605 176.112 65.0606 170.051 59.0004C176.112 52.939 185.938 52.9395 192 59.0004V58.9984C185.94 52.9381 185.94 43.111 192.001 37.0511Z" />
          </Rider>
        </>
      )}
    </svg>
  )
}

/* ---------- Bandeau du footer (Figma 203:2371, ancien footer-band.svg) ----------
   Même animation, lancée quand le bandeau apparaît. Chaque ligne se trace vers son Symbole :
   rouge/rose depuis le bord gauche, vert et jaune depuis le centre, bleu depuis le bord droit. */
export function FooterDeco({ className }: { className?: string }) {
  const [ref, play] = useInView()
  const red = 'M0 25.5H96.1749C105.702 25.5 113.425 33.2231 113.425 42.75C113.425 52.2769 121.148 60 130.675 60H224'
  const pink = 'M0 94.5H96.1749C105.702 94.5 113.425 86.7769 113.425 77.25C113.425 67.7231 121.148 60 130.675 60H224'
  const jade = 'M720 94.5H626.675C617.148 94.5 609.425 86.7769 609.425 77.25C609.425 67.7231 601.702 60 592.175 60H496'
  const yellow = 'M720 94.5H870.151C879.678 94.5 887.401 86.7769 887.401 77.25C887.401 67.7231 895.124 60 904.651 60H944'
  const blue = 'M1440 94.5H1346.67C1337.15 94.5 1329.42 86.7769 1329.42 77.25C1329.42 67.7231 1321.7 60 1312.17 60H1216'
  const w = (n: number) => ({ ...line, strokeWidth: n })
  return (
    <svg ref={ref} viewBox="0 0 1440 120" fill="none" overflow="visible" className={className}>
      <rect width="1440" height="120" fill="var(--background-inverted)" />
      {play && (
        <>
          <path d={pink} stroke="var(--illustration-pink)" {...w(12)} style={delay(0)} />
          <path d={red} stroke="var(--illustration-red)" {...w(24)} style={delay(0)} />
          <path d={jade} stroke="var(--illustration-jade)" {...w(12)} style={delay(0.15)} />
          <path d={yellow} stroke="var(--illustration-orange)" {...w(24)} style={delay(0.15)} />
          <path d={blue} stroke="var(--illustration-blue)" {...w(24)} style={delay(0.3)} />
          <Rider track={`${red}H300`} end={[300, 60]} d={0} settle="wiggle">
            <path transform="translate(-300 -60)" fill="var(--illustration-red)" d="M342.638 59.6787V17.6846C319.309 17.6846 300.366 36.4162 299.999 59.6604C299.633 36.4162 280.69 17.6846 257.361 17.6846V60.3396H257.376C257.744 83.5724 276.667 102.296 299.983 102.315H300.015C323.331 102.296 342.256 83.5724 342.622 60.3396H342.638V59.6787Z" />
          </Rider>
          <Rider track={`${jade}H420`} end={[420, 60]} d={0.15} settle="pop">
            <g transform="translate(-420 -60)" fill="var(--illustration-jade)">
              <path d="M410.222 15.1951C401.303 27.7955 396.057 43.1687 396.057 59.7458C396.057 76.5468 401.449 92.1098 410.588 104.804H386.711C379.666 91.3148 375.676 75.9882 375.676 59.7458C375.676 43.7079 379.561 28.561 386.44 15.1951H410.222Z" />
              <path d="M464.323 22.2434C446.414 25.3261 432.744 40.9685 432.744 59.7434C432.744 78.5215 446.414 94.162 464.323 97.2458V104.804H433.632C420.65 94.0777 412.363 77.8605 412.363 59.7434C412.363 41.9115 420.396 25.9219 433.029 15.1951H464.323V22.2434Z" />
              <path d="M464.323 78.5349C455.616 76.717 449.055 68.9833 449.055 59.7458C449.055 50.5059 455.616 42.7724 464.323 40.9543V78.5349Z" />
            </g>
          </Rider>
          <Rider track={`${yellow}H1020`} end={[1020, 59]} d={0.15} settle="bob">
            <g transform="translate(-1020 -59)" fill="var(--illustration-orange)">
              <path d="M1062.73 88.4165C1043.09 108.063 1011.23 108.064 991.585 88.4165C971.939 68.7704 971.939 36.9153 991.585 17.2691L1062.73 88.4165Z" />
              <path d="M1027.16 23.0259C1035.39 14.7913 1048.74 14.7913 1056.98 23.0259C1065.21 31.2604 1065.21 44.6084 1056.98 52.8428C1048.74 61.0773 1035.39 61.0773 1027.16 52.8428C1018.93 44.6085 1018.93 31.2603 1027.16 23.0259Z" />
            </g>
          </Rider>
          <Rider track={`${blue}H1140`} end={[1140, 60]} d={0.3} settle="spin">
            <path transform="translate(-1140 -60)" fill="var(--illustration-blue)" d="M1140 5.12793C1155.14 20.2641 1155.15 44.7979 1140.04 59.9521C1155.2 44.8446 1179.73 44.8626 1194.87 60.001C1179.73 75.1363 1155.2 75.1518 1140.05 60.0474C1155.15 75.2017 1155.14 99.7346 1140 114.872C1124.85 99.7202 1124.85 75.1516 1140 60.001C1124.85 75.1512 1100.28 75.1515 1085.13 60.001C1100.28 44.8476 1124.85 44.8489 1140 60.001V59.9961C1124.85 44.8453 1124.85 20.2777 1140 5.12793Z" />
          </Rider>
        </>
      )}
    </svg>
  )
}
