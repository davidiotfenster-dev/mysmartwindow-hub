'use client'

import { motion, useReducedMotion } from 'framer-motion'

import { useChristmas } from '@/lib/season'
import { cn } from '@/lib/utils'

/**
 * Nieve que cuaja en la portada, solo en Navidad (del 1 de diciembre al 6 de
 * enero, ver lib/season): la que cae de fondo se va quedando, muy despacio,
 * encima de los botones y de la ventana, escarcha la palabra de color del
 * título y hace suelo al pie de
 * la primera pantalla, donde los copos se desvanecen. Empieza sin nada y
 * crece durante medio minuto, para que parezca que se acumula mientras miras.
 * Se pone y se quita sola, como el resto de detalles navideños.
 */

/** Cuánto tarda en cuajar del todo, en segundos. */
const SETTLE_SECONDS = 28

/** Perfil irregular de un montón de nieve, en un lienzo de 200 x 20. */
const DRIFT_PATHS = [
  'M0 20 C4 12 14 9 24 11 C32 4 50 3 62 8 C74 2 92 4 102 9 C114 3 134 2 146 8 C158 5 174 6 184 11 C192 10 198 14 200 20 Z',
  'M0 20 C6 13 18 12 28 13 C40 6 58 5 70 10 C84 5 100 7 112 11 C126 4 146 5 158 10 C170 8 186 9 194 14 C198 15 200 18 200 20 Z',
  'M0 20 C3 15 10 12 20 12 C30 7 44 6 56 10 C70 3 90 3 104 8 C116 5 130 6 142 10 C154 4 172 5 182 10 C190 11 197 15 200 20 Z',
]

/**
 * Capa de nieve posada sobre el borde de arriba de su contenedor, que debe
 * ser `relative`. Con `className` se ajusta el ancho y el alto.
 */
export function SnowCap({
  className,
  delay = 0,
  shape = 0,
}: {
  className?: string
  /** Retraso antes de empezar a cuajar, en segundos. */
  delay?: number
  shape?: 0 | 1 | 2
}) {
  const christmas = useChristmas()
  const reduced = useReducedMotion()

  if (!christmas) return null

  return (
    <motion.svg
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        // Ancho explícito: un SVG absoluto no se estira solo con left y right
        'pointer-events-none absolute left-[7%] w-[86%] bottom-full z-10 block h-2 translate-y-[3px] text-white drop-shadow-[0_1px_0_rgb(140_200_232/0.7)]',
        className
      )}
      style={{ transformOrigin: '50% 100%' }}
      initial={reduced ? false : { scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 0.96 }}
      transition={{ duration: SETTLE_SECONDS, delay, ease: [0.2, 0.6, 0.3, 1] }}
    >
      <path d={DRIFT_PATHS[shape]} fill="currentColor" />
    </motion.svg>
  )
}

/** Suelo de nieve al pie del bloque, donde se desvanecen los copos. */
export function SnowGround({ className }: { className?: string }) {
  const christmas = useChristmas()
  const reduced = useReducedMotion()

  if (!christmas) return null

  return (
    <motion.div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 sm:h-20', className)}
      style={{ transformOrigin: '50% 100%' }}
      initial={reduced ? false : { scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      transition={{ duration: SETTLE_SECONDS + 6, ease: [0.2, 0.6, 0.3, 1] }}
    >
      {/* Dos lomas superpuestas: la de atrás, más tenue, da profundidad */}
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M0 60 L0 30 C90 8 190 6 300 22 C420 40 520 12 660 14 C800 16 880 38 1000 26 C1090 16 1150 20 1200 30 L1200 60 Z"
          className="fill-[#dff1fa]/75"
        />
        <path
          d="M0 60 L0 42 C110 24 230 30 350 40 C470 50 600 26 740 32 C870 38 960 52 1080 42 C1140 37 1180 38 1200 42 L1200 60 Z"
          className="fill-white drop-shadow-[0_-3px_10px_rgb(140_200_232/0.55)]"
        />
      </svg>
    </motion.div>
  )
}

/**
 * Escarcha sobre una palabra del título. Es una copia de la misma palabra, en
 * blanco y recortada con una máscara para que solo se vea su parte de arriba:
 * así la nieve sigue la forma exacta de cada letra. Solo tiene sentido sobre
 * la palabra de color (blanco sobre blanco no se distingue). El contenedor
 * debe ser `relative inline-block`.
 */
export function FrostedWord({ text }: { text: string }) {
  const christmas = useChristmas()
  const reduced = useReducedMotion()

  if (!christmas) return null

  const mask = 'linear-gradient(to bottom, #000 0%, #000 30%, transparent 54%)'
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none drop-shadow-[0_0_6px_rgb(255_255_255/0.55)]"
      style={{
        color: '#fff',
        WebkitTextFillColor: '#fff',
        background: 'none',
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: SETTLE_SECONDS, delay: 1.5, ease: [0.2, 0.6, 0.3, 1] }}
    >
      {text}
    </motion.span>
  )
}
