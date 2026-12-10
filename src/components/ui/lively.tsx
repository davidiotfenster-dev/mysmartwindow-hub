import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * Piezas para que las páginas interiores no sean solo tarjetas oscuras con
 * texto: fotos reales con marco, tarjetas con borde y franja de color, iconos
 * con degradado y bloques a todo color. Cada sección puede llevar un tono
 * distinto para que se distingan al bajar por la página. Los tonos salen de
 * la marca: el turquesa corporativo, el azul y el verde agua de "señal", y el
 * cobre del marco del C-WALL como único acento cálido.
 */

export type Tone = 'brand' | 'signal' | 'mint' | 'copper'
export const TONE_ORDER: Tone[] = ['brand', 'signal', 'mint', 'copper']

const TONES: Record<
  Tone,
  { icon: string; border: string; stripe: string; glow: string; text: string; tint: string }
> = {
  brand: {
    icon: 'from-brand-400 to-brand-700 shadow-brand-500/40',
    border: 'border-brand-500/35 hover:border-brand-500/80',
    stripe: 'from-brand-300 via-brand-500 to-brand-700',
    glow: 'bg-brand-500',
    text: 'text-brand-600 dark:text-brand-300',
    tint: 'from-brand-500/14',
  },
  signal: {
    icon: 'from-signal-500 to-signal-600 shadow-signal-600/40',
    border: 'border-signal-600/35 hover:border-signal-600/80',
    stripe: 'from-signal-500 via-signal-600 to-[#2563eb]',
    glow: 'bg-signal-600',
    text: 'text-signal-600 dark:text-signal-500',
    tint: 'from-signal-600/14',
  },
  mint: {
    icon: 'from-signal-400 to-[#0d9488] shadow-[#14b8a6]/40',
    border: 'border-[#14b8a6]/40 hover:border-[#14b8a6]/85',
    stripe: 'from-signal-400 via-[#14b8a6] to-[#0d9488]',
    glow: 'bg-[#14b8a6]',
    text: 'text-[#0d9488] dark:text-signal-400',
    tint: 'from-[#14b8a6]/14',
  },
  copper: {
    icon: 'from-[#f0a66b] to-[#b8682f] shadow-[#b8682f]/40',
    border: 'border-[#e3965a]/40 hover:border-[#e3965a]/85',
    stripe: 'from-[#f6c08f] via-[#e3965a] to-[#b8682f]',
    glow: 'bg-[#e3965a]',
    text: 'text-[#b8682f] dark:text-[#f0a66b]',
    tint: 'from-[#e3965a]/14',
  },
}

export const toneText = (tone: Tone) => TONES[tone].text

/* ==========================================================================
   AccentCard: tarjeta con borde y franja superior del color de su tono
   ========================================================================== */
export function AccentCard({
  tone = 'brand',
  children,
  className,
  as: Tag = 'div',
}: {
  tone?: Tone
  children: ReactNode
  className?: string
  as?: 'div' | 'li'
}) {
  const t = TONES[tone]
  return (
    <Tag
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-gradient-to-b to-bg-elevated/70 to-45% bg-bg-elevated/70 p-7 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-34px_rgb(0_0_0/0.55)]',
        t.border,
        t.tint,
        className
      )}
    >
      <span className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', t.stripe)} aria-hidden="true" />
      <span
        className={cn(
          'pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40',
          t.glow
        )}
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </Tag>
  )
}

/* ==========================================================================
   ColorIcon: icono sobre degradado, en vez del círculo gris
   ========================================================================== */
export function ColorIcon({
  children,
  tone = 'brand',
  size = 'md',
  className,
}: {
  children: ReactNode
  tone?: Tone
  size?: 'md' | 'lg'
  className?: string
}) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110',
        size === 'md' ? 'h-11 w-11 rounded-2xl' : 'h-14 w-14 rounded-[1.1rem]',
        TONES[tone].icon,
        className
      )}
    >
      {children}
    </span>
  )
}

/* ==========================================================================
   SectionLabel: etiqueta de color que abre una sección
   ========================================================================== */
export function SectionLabel({ tone = 'brand', children }: { tone?: Tone; children: ReactNode }) {
  const t = TONES[tone]
  return (
    <span className={cn('inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.2em]', t.text)}>
      <span className={cn('h-2 w-8 rounded-full bg-gradient-to-r', t.stripe)} aria-hidden="true" />
      {children}
    </span>
  )
}

/* ==========================================================================
   PhotoFrame: foto con marco, luz de marca y etiquetas que flotan
   ========================================================================== */
export function PhotoFrame({
  src,
  alt,
  chips = [],
  className,
  aspect = 'aspect-[4/3]',
  priority = false,
  sizes = '(max-width: 1024px) 100vw, 34rem',
}: {
  src: string
  alt: string
  chips?: { icon: ReactNode; label: string }[]
  className?: string
  aspect?: string
  priority?: boolean
  sizes?: string
}) {
  // Esquinas donde caen las etiquetas, por orden
  const spots = [
    'left-3 top-5 sm:-left-5',
    'bottom-6 right-3 sm:-right-5',
    'bottom-20 left-3 sm:-left-7',
    'right-3 top-14 sm:-right-7',
  ]
  return (
    <div className={cn('relative', className)}>
      <div
        className="absolute -inset-3 -z-10 rounded-[2.2rem] bg-gradient-to-br from-brand-500/50 via-signal-500/20 to-transparent blur-2xl"
        aria-hidden="true"
      />
      <div className={cn('group relative overflow-hidden rounded-3xl border border-brand-500/40', aspect)}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-brand-500/10"
          aria-hidden="true"
        />
      </div>
      {chips.slice(0, spots.length).map((chip, i) => (
        <span
          key={chip.label}
          className={cn(
            'absolute flex animate-float items-center gap-2 rounded-2xl border border-white/15 bg-ink-900/80 px-3 py-2 text-[0.78rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgb(0_0_0/0.7)] backdrop-blur-md',
            spots[i]
          )}
          style={{ animationDelay: `${-i * 2.3}s` }}
        >
          <span className="grid h-7 w-7 place-items-center rounded-xl bg-brand-500 text-white">
            {chip.icon}
          </span>
          {chip.label}
        </span>
      ))}
    </div>
  )
}

/* ==========================================================================
   PhotoCard: tarjeta con foto arriba y borde de color
   ========================================================================== */
export function PhotoCard({
  src,
  alt,
  tone = 'brand',
  fit = 'cover',
  children,
  className,
  imageClassName,
}: {
  src: string
  alt: string
  tone?: Tone
  /** 'contain' para fotos de producto con fondo transparente. */
  fit?: 'cover' | 'contain'
  children: ReactNode
  className?: string
  imageClassName?: string
}) {
  const t = TONES[tone]
  return (
    <div
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-bg-elevated/70 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-32px_rgb(0_0_0/0.6)]',
        t.border,
        className
      )}
    >
      <div className={cn('relative h-48 overflow-hidden', fit === 'contain' && 'bg-gradient-to-br from-ink-800 to-ink-950')}>
        {fit === 'contain' && (
          <span
            className={cn('absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl', t.glow)}
            aria-hidden="true"
          />
        )}
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 26rem"
          className={cn(
            'transition-transform duration-[1.2s] ease-out group-hover:scale-105',
            fit === 'cover' ? 'object-cover' : 'object-contain p-7',
            imageClassName
          )}
        />
        {fit === 'cover' && (
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" aria-hidden="true" />
        )}
        <span className={cn('absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r', t.stripe)} aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col p-7">{children}</div>
    </div>
  )
}

/* ==========================================================================
   ColorBand: bloque a todo color para romper el negro
   ========================================================================== */
export function ColorBand({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={cn('relative py-16 sm:py-20', className)}>
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-600 to-signal-600 px-6 py-12 text-white shadow-[0_40px_90px_-40px_rgb(0_151_178/0.75)] sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-20 -top-24 h-80 w-80 animate-aurora rounded-full bg-signal-400/30 blur-[90px]" />
            <div
              className="absolute -bottom-28 right-0 h-96 w-96 animate-aurora rounded-full bg-brand-950/50 blur-[100px]"
              style={{ animationDelay: '-9s' }}
            />
            {/* El galón de la marca, repetido como trama */}
            <svg className="absolute inset-0 h-full w-full opacity-[0.08]">
              <defs>
                <pattern id="band-chevron" width="46" height="46" patternUnits="userSpaceOnUse">
                  <path d="M9 14 23 34 37 14" fill="none" stroke="white" strokeWidth="4" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#band-chevron)" />
            </svg>
          </div>
          <div className="relative">{children}</div>
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   DeviceShowcase: tres dispositivos reales en baldosas con luz
   ========================================================================== */
export function DeviceShowcase({ className }: { className?: string }) {
  const tiles = [
    { src: '/dispositivos/connect-2.png', alt: 'CONNECT-2', tone: 'brand', box: 'col-span-2 h-44 sm:h-52' },
    { src: '/dispositivos/c-pulsar.png', alt: 'C-PULSAR', tone: 'signal', box: 'h-32 sm:h-36' },
    { src: '/dispositivos/c-wall.png', alt: 'C-WALL', tone: 'copper', box: 'h-32 sm:h-36' },
  ] as const
  return (
    <div className={cn('relative grid w-full max-w-sm grid-cols-2 gap-3 lg:w-[23rem]', className)}>
      <div
        className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-brand-500/40 via-signal-600/20 to-transparent blur-3xl"
        aria-hidden="true"
      />
      {tiles.map(({ src, alt, tone, box }, i) => (
        <div
          key={src}
          className={cn(
            'group relative animate-float overflow-hidden rounded-3xl border bg-gradient-to-br from-ink-800 to-ink-950',
            TONES[tone].border,
            box
          )}
          style={{ animationDelay: `${-i * 2.1}s`, animationDuration: '9s' }}
        >
          <span
            className={cn('absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-2xl', TONES[tone].glow)}
            aria-hidden="true"
          />
          <Image src={src} alt={alt} fill sizes="20rem" className="object-contain p-5 transition-transform duration-700 group-hover:scale-110" />
          <span className="absolute bottom-2.5 left-3 rounded-full bg-white/10 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
            {alt}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ==========================================================================
   CtaBand: el cierre de página, a todo color y con botón blanco
   ========================================================================== */
export function CtaBand({
  title,
  text,
  href,
  label,
}: {
  title: string
  text: string
  href: string
  label: string
}) {
  return (
    <ColorBand>
      <div className="text-center">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-[1rem] leading-relaxed text-white/85">{text}</p>
        <Link
          href={href}
          className="mt-8 inline-flex h-13 items-center gap-2 rounded-full bg-white px-8 text-[0.95rem] font-bold text-brand-700 shadow-[0_14px_34px_-14px_rgb(0_0_0/0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-14px_rgb(0_0_0/0.55)]"
        >
          {label}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </ColorBand>
  )
}
