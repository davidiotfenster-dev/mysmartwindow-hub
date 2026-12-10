'use client'

import { motion, useReducedMotion } from 'framer-motion'

import { useChristmas } from '@/lib/season'
import { cn } from '@/lib/utils'

/**
 * Bolas de Navidad colgando del menú de la portada: al abrir la página caen
 * desde detrás de la barra, cada una con su hilo, rebotan y se quedan
 * balanceándose. Solo en la portada y solo en Navidad (del 1 de diciembre al
 * 6 de enero, ver lib/season): se ponen y se quitan solas, como el gorro de
 * Pulsarito y el muñeco de la ventana.
 *
 * Ocupan el hueco entre el menú y el contenido, que crece con la pantalla;
 * por eso el largo de cada hilo es un porcentaje de la altura del bloque.
 */

/** Posición (% del ancho), largo del hilo (% del alto), tamaño en px y color. */
const BAUBLES = [
  { left: 3, length: 62, size: 22, from: '#ff7a7f', to: '#c4262c' },
  { left: 13, length: 100, size: 26, from: '#6fe3f2', to: '#0097b2' },
  { left: 25, length: 48, size: 18, from: '#ffe08a', to: '#d99a12' },
  { left: 37, length: 84, size: 22, from: '#f4f7fa', to: '#9fb4c2' },
  { left: 57, length: 70, size: 20, from: '#ffe08a', to: '#d99a12' },
  { left: 68, length: 100, size: 26, from: '#ff7a7f', to: '#c4262c' },
  { left: 81, length: 52, size: 18, from: '#6fe3f2', to: '#0097b2' },
  { left: 93, length: 80, size: 22, from: '#f4f7fa', to: '#9fb4c2' },
] as const

export function ChristmasBaubles() {
  const christmas = useChristmas()
  const reduced = useReducedMotion()

  if (!christmas) return null

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[4.25rem] z-10 select-none sm:top-[4.75rem]"
      aria-hidden="true"
    >
      <div className="container-page">
        <div className="relative h-5 sm:h-9 lg:h-[4.25rem]">
          {BAUBLES.map((bauble, i) => (
            // En móvil, la mitad: el hueco es estrecho y no hay que recargarlo
            <motion.div
              key={bauble.left}
              className={cn('absolute top-0 h-full', i % 2 === 1 && 'hidden sm:block')}
              style={{ left: `${bauble.left}%`, width: bauble.size }}
              initial={reduced ? false : { y: '-260%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                y: { type: 'spring', stiffness: 120, damping: 8, mass: 0.9, delay: 0.35 + i * 0.12 },
                opacity: { duration: 0.2, delay: 0.35 + i * 0.12 },
              }}
            >
              {/* El balanceo cuelga del extremo de arriba del hilo */}
              <motion.div
                className="flex flex-col items-center"
                style={{ height: `${bauble.length}%`, transformOrigin: '50% 0%' }}
                animate={reduced ? undefined : { rotate: [-5, 5] }}
                transition={{
                  duration: 2.6 + (i % 3) * 0.5,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                  delay: i * 0.3,
                }}
              >
                <span className="w-px flex-1 bg-gradient-to-b from-white/10 to-[#e8c75a]" />
                <svg
                  viewBox="0 0 40 44"
                  className="block shrink-0 overflow-visible drop-shadow-[0_6px_10px_rgb(0_0_0/0.45)]"
                  style={{ width: bauble.size, height: bauble.size * 1.1 }}
                >
                  <defs>
                    <radialGradient id={`bauble-${i}`} cx="0.35" cy="0.3" r="0.8">
                      <stop offset="0" stopColor={bauble.from} />
                      <stop offset="1" stopColor={bauble.to} />
                    </radialGradient>
                  </defs>
                  <rect x="15" y="0" width="10" height="6" rx="1.5" fill="#e8c75a" />
                  <circle cx="20" cy="25" r="18" fill={`url(#bauble-${i})`} />
                  <ellipse
                    cx="13.5"
                    cy="17.5"
                    rx="4.5"
                    ry="6.5"
                    fill="#fff"
                    opacity="0.55"
                    transform="rotate(-28 13.5 17.5)"
                  />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
