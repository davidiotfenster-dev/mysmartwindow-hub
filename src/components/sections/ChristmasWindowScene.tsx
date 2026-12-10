'use client'

import { useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'

import { Snowfall } from '@/components/ui/motion'

/** Sitios del cristal donde se estampa la bola: lejos de la cruceta y de la persiana abierta. */
const SPLATS: [number, number][] = [
  [112, 148],
  [292, 142],
  [128, 126],
  [276, 152],
]
/** La primera bola a los 5-8 s y las siguientes cada 10-17 s. */
const FIRST_THROW_MS: [number, number] = [5_000, 8_000]
const NEXT_THROW_MS: [number, number] = [10_000, 17_000]
/** Pinchando al muñeco no se pueden encadenar bolas más rápido que esto. */
const MIN_BETWEEN_THROWS_MS = 900

const between = ([min, max]: [number, number]) => min + Math.random() * (max - min)

/**
 * Lo que se ve por la ventana del mockup de la portada en Navidad: un paisaje
 * nevado al anochecer con un muñeco de nieve y un abeto con luces. Sustituye al
 * sol y a las siluetas de siempre solo mientras `useChristmas()` es cierto (lo
 * decide WindowMockup, en Hero.tsx), así que se quita solo al pasar Reyes.
 *
 * Todo va en un dibujo de 400 x 400 anclado abajo (xMidYMax slice): en móvil la
 * ventana es más alta que ancha y se recortan unas 30 unidades por cada lado.
 * Al colocar cosas hay que esquivar lo que tapa el cristal: la cruceta (x = 200
 * e y = 200), la persiana abierta (y < 70) y el móvil, que en pantallas medianas
 * llega a tapar desde x = 260 y casi toda la mitad derecha de abajo. Por eso el
 * muñeco y el abeto con luces van en el cuadrante de abajo a la izquierda y la
 * luna arriba a la izquierda: se ven en todos los tamaños. El abeto pequeño de
 * la derecha solo asoma en escritorio.
 *
 * El muñeco no está quieto: cada pocos segundos saluda con el brazo y se levanta
 * la chistera, y de vez en cuando (o al pincharle) tira una bola de nieve que
 * se estampa contra el cristal y resbala. Los movimientos están en globals.css
 * (clases xmas-*); los puntos de giro van en unidades del dibujo. Con
 * "movimiento reducido" no tira bolas ni se mueve.
 */
export function ChristmasWindowScene() {
  const reduced = useReducedMotion()
  /** La bola en vuelo: cada una lleva su id para que las animaciones arranquen de cero. */
  const [shot, setShot] = useState<{ id: number; x: number; y: number } | null>(null)
  const lastThrow = useRef(0)
  const lastSpot = useRef(-1)

  const throwBall = useCallback(() => {
    const now = Date.now()
    if (now - lastThrow.current < MIN_BETWEEN_THROWS_MS) return
    lastThrow.current = now
    // Nunca dos seguidas en el mismo sitio
    let spot = Math.floor(Math.random() * SPLATS.length)
    if (spot === lastSpot.current) spot = (spot + 1) % SPLATS.length
    lastSpot.current = spot
    const [x, y] = SPLATS[spot]
    setShot({ id: now, x, y })
  }, [])

  useEffect(() => {
    if (reduced) return
    let timer: ReturnType<typeof setTimeout>
    function schedule(delay: number) {
      timer = setTimeout(() => {
        // Con la pestaña oculta nadie lo ve: se espera al siguiente turno
        if (!document.hidden) throwBall()
        schedule(between(NEXT_THROW_MS))
      }, delay)
    }
    schedule(between(FIRST_THROW_MS))
    return () => clearTimeout(timer)
  }, [reduced, throwBall])

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="xmas-cielo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b2f44" />
            <stop offset="0.5" stopColor="#1c6883" />
            <stop offset="0.8" stopColor="#8fcbd9" />
          </linearGradient>
          <radialGradient id="xmas-bola" cx=".38" cy=".3" r=".8">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d0e4ec" />
          </radialGradient>
        </defs>

        {/* cielo, estrellas y luna */}
        <rect width="400" height="400" fill="url(#xmas-cielo)" />
        <g fill="#fff">
          <circle cx="150" cy="128" r="1.5" opacity=".8" />
          <circle cx="306" cy="118" r="1.2" opacity=".7" className="motion-safe:animate-pulse" />
          <circle cx="142" cy="90" r="1.7" opacity=".85" />
          <circle cx="174" cy="152" r="1.2" opacity=".6" />
          <circle cx="232" cy="104" r="1.5" opacity=".8" className="motion-safe:animate-pulse" />
          <circle cx="268" cy="156" r="1.2" opacity=".65" />
          <circle cx="62" cy="182" r="1.3" opacity=".6" />
          <circle cx="366" cy="168" r="1.4" opacity=".7" />
        </g>
        <g transform="translate(-240 2)">
          <circle cx="322" cy="112" r="34" fill="#fff6d0" opacity=".14" />
          <circle cx="322" cy="112" r="20" fill="#fff3c4" />
          <circle cx="315" cy="106" r="4" fill="#ecdca0" opacity=".55" />
          <circle cx="329" cy="119" r="2.6" fill="#ecdca0" opacity=".5" />
        </g>

        {/* loma del fondo con abetos lejanos */}
        <path d="M0 318 Q70 286 150 304 T300 296 T400 310 V400 H0 Z" fill="#b9d9e6" />
        <g fill="#2b6f7f" opacity=".7">
          <path d="M170 302 L178 282 L186 302 Z" />
          <path d="M184 304 L190 288 L196 304 Z" />
          <path d="M214 300 L222 283 L230 300 Z" />
          <path d="M330 300 L338 278 L346 300 Z" />
        </g>

        {/* nieve del primer plano */}
        <path d="M0 352 Q90 330 200 350 T400 344 V400 H0 Z" fill="#f3fafc" />

        {/* abeto pequeño, a la derecha: solo se ve en escritorio, junto al móvil */}
        <g transform="translate(256 358) scale(1.25) translate(-52 -356)">
          <rect x="49" y="344" width="6" height="12" fill="#5b3f28" />
          <path d="M34 348 L52 312 L70 348 Z" fill="#0f5a4a" />
          <path d="M38 326 L52 296 L66 326 Z" fill="#13695a" />
          <path d="M52 296 L60 313 Q56 310 52 315 Q48 310 44 313 Z" fill="#fff" />
        </g>

        {/* abeto con luces y estrella, detrás del muñeco */}
        <g transform="translate(164 370) scale(0.9) translate(-258 -370)">
          <rect x="253" y="352" width="10" height="18" fill="#5b3f28" />
          <path d="M222 356 L258 300 L294 356 Z" fill="#0c4d40" />
          <path d="M229 326 L258 276 L287 326 Z" fill="#0f5a4a" />
          <path d="M237 296 L258 252 L279 296 Z" fill="#13695a" />
          <g fill="#fff">
            <path d="M258 252 L268 273 Q262 270 258 275 Q254 270 248 273 Z" />
            <path d="M258 276 L270 297 Q264 293 258 299 Q252 293 246 297 Z" />
            <path d="M258 300 L272 322 Q265 318 258 325 Q251 318 244 322 Z" />
          </g>
          <g>
            <circle cx="250" cy="290" r="2.4" fill="#ff5a5f" />
            <circle cx="267" cy="288" r="2.4" fill="#ffd34d" className="motion-safe:animate-pulse" />
            <circle cx="246" cy="318" r="2.6" fill="#ffd34d" />
            <circle cx="270" cy="314" r="2.6" fill="#7fe3ff" className="motion-safe:animate-pulse" />
            <circle cx="240" cy="346" r="2.8" fill="#7fe3ff" />
            <circle cx="254" cy="340" r="2.8" fill="#ff5a5f" className="motion-safe:animate-pulse" />
            <circle cx="268" cy="338" r="2.8" fill="#ffd34d" />
            <circle cx="277" cy="349" r="2.8" fill="#ff5a5f" />
          </g>
          <path
            d="M258 240 L260.6 247 L268 247.4 L262.2 252 L264.2 259.2 L258 255 L251.8 259.2 L253.8 252 L248 247.4 L255.4 247 Z"
            fill="#ffd34d"
          />
        </g>

        {/* muñeco de nieve: se le puede pinchar para que tire una bola */}
        <g transform="translate(-22 0)">
          <ellipse cx="122" cy="372" rx="40" ry="6" fill="#9fc3d1" opacity=".5" />
          {/* Todo el muñeco da un brinco al lanzar; la clave lo reinicia en cada bola */}
          <g
            key={shot?.id ?? 0}
            className={shot ? 'xmas-brinco' : undefined}
            onClick={reduced ? undefined : throwBall}
            style={reduced ? undefined : { cursor: 'pointer' }}
          >
          <g fill="none" stroke="#6b4a2f" strokeWidth="3" strokeLinecap="round">
            <path d="M98 290 L70 272 M70 272 L64 263 M70 272 L61 275" />
            {/* brazo derecho: por fuera el lanzamiento, por dentro el saludo de cada rato */}
            <g className={shot ? 'xmas-lanzar' : undefined} style={{ transformOrigin: '138px 288px' }}>
              <g className="xmas-saludo" style={{ transformOrigin: '138px 288px' }}>
                <path d="M138 288 L166 262 M166 262 L168 251 M166 262 L176 260" />
              </g>
            </g>
          </g>
          <g fill="url(#xmas-bola)" stroke="#b7cfda" strokeWidth="1.2">
            <circle cx="118" cy="338" r="34" />
            <circle cx="118" cy="292" r="24" />
            <circle cx="118" cy="257" r="17" />
          </g>
          {/* cara */}
          <circle cx="112" cy="253" r="2.2" fill="#1a242c" />
          <circle cx="124" cy="253" r="2.2" fill="#1a242c" />
          <g fill="#1a242c">
            <circle cx="109" cy="263.5" r="1.2" />
            <circle cx="112.5" cy="266.5" r="1.2" />
            <circle cx="117" cy="268" r="1.2" />
            <circle cx="121.5" cy="267.5" r="1.2" />
          </g>
          <path d="M118 257 L135 260.5 L118 263.5 Z" fill="#ff8a3d" />
          {/* bufanda y botones */}
          <path d="M100 268 Q118 281 136 268 L137.5 276 Q118 290 98.5 276 Z" fill="#d7263d" />
          <path d="M127 279 L137 276 L142 300 L132 302 Z" fill="#b81d33" />
          <g fill="#22303a">
            <circle cx="116" cy="296" r="2.4" />
            <circle cx="116" cy="307" r="2.4" />
            <circle cx="117" cy="326" r="2.6" />
          </g>
          {/* chistera: se la levanta para saludar */}
          <g className="xmas-sombrero" style={{ transformOrigin: '118px 241px' }}>
            <g transform="rotate(-8 118 241)">
              <rect x="106" y="216" width="24" height="25" rx="2" fill="#1d2a34" />
              <rect x="106" y="232" width="24" height="5" fill="#d7263d" />
              <rect x="99" y="239" width="38" height="5" rx="2.5" fill="#17222b" />
            </g>
          </g>
          </g>
        </g>

        {/* bola de nieve: sale de la mano, crece hacia el cristal y se estampa */}
        {shot && (
          <g
            key={shot.id}
            pointerEvents="none"
            style={{ '--bx': `${shot.x}px`, '--by': `${shot.y}px` } as CSSProperties}
          >
            <g className="xmas-plof">
              <path
                d="M0 -22 Q8 -14 17 -17 Q14 -6 24 0 Q14 5 18 16 Q7 13 2 23 Q-5 13 -16 17 Q-13 6 -24 1 Q-13 -5 -17 -16 Q-7 -13 0 -22 Z"
                fill="#fff"
              />
              <path d="M-4 16 Q-3.5 33 0 38 Q3.5 33 4 16 Z" fill="#fff" />
              <circle cx="0" cy="0" r="10" fill="#e3f0f6" />
              <circle cx="28" cy="-12" r="3" fill="#fff" />
              <circle cx="-27" cy="-15" r="2.5" fill="#fff" />
              <circle cx="23" cy="25" r="2.5" fill="#fff" />
              <circle cx="-21" cy="27" r="2" fill="#fff" />
            </g>
            <g className="xmas-bola">
              <circle r="22" fill="url(#xmas-bola)" stroke="#b7cfda" strokeWidth="1" />
            </g>
          </g>
        )}
      </svg>

      {/* Nieve cayendo dentro del cristal */}
      <Snowfall count={10} sizes={[6, 12]} flakeClassName="text-white/85" />
    </div>
  )
}
