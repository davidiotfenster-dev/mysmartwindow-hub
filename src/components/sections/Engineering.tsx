import Link from 'next/link'
import { ArrowUpRight, CircuitBoard, Cloud, Cpu, Smartphone } from 'lucide-react'

import { ButtonLink, Section, SectionHeading } from '@/components/ui/primitives'
import { Stagger, StaggerItem } from '@/components/ui/motion'
import { AccentCard, ColorIcon, TONE_ORDER, toneText } from '@/components/ui/lively'
import { cn } from '@/lib/utils'
import { routes } from '@/lib/navigation'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'

/**
 * Las cuatro capas que la empresa controla de punta a punta. El orden va de
 * dentro hacia fuera -del cobre a la pantalla del móvil- porque es el que
 * cuenta la historia: todo sale del mismo sitio. Solo la capa de aplicación
 * enlaza a algún sitio: es la única que tiene página propia.
 */
function layers(dict: Dictionary, locale: Locale) {
  return [
    { Icon: CircuitBoard, data: dict.engineering.layers.hardware, href: undefined },
    { Icon: Cpu, data: dict.engineering.layers.firmware, href: undefined },
    { Icon: Cloud, data: dict.engineering.layers.cloud, href: undefined },
    { Icon: Smartphone, data: dict.engineering.layers.app, href: routes.app(locale) },
  ]
}

/** Bloque resumen para la portada, con salida hacia la página completa. */
export function EngineeringTeaser({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <Section id="ingenieria" className="bg-bg-subtle">
      <SectionHeading
        eyebrow={dict.engineering.eyebrow}
        title={dict.engineering.title}
        subtitle={dict.engineering.subtitle}
        action={
          <ButtonLink href={routes.ingenieria(locale)} variant="outline" size="sm">
            {dict.engineering.homeCta}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ButtonLink>
        }
      />

      <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {layers(dict, locale).map(({ Icon, data, href }) => {
          const cardClass =
            'group relative flex h-full flex-col rounded-3xl border border-line bg-bg-elevated/60 p-7 transition-all duration-400 hover:-translate-y-1 hover:border-brand-500/45'
          const content = (
            <>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/10 text-brand-500 transition-all duration-400 group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="h-5.5 w-5.5" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold">{data.title}</h3>
              <p className="mt-2.5 text-[0.86rem] leading-relaxed text-fg-muted">
                {data.description}
              </p>
            </>
          )

          return (
            <StaggerItem key={data.title} className="h-full">
              {href ? (
                <Link href={href} className={cardClass}>
                  {content}
                </Link>
              ) : (
                <div className={cardClass}>{content}</div>
              )}
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}

/** Desarrollo completo, para la página de Ingeniería. */
export function EngineeringStack({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const all = layers(dict, locale)

  return (
    <Section>
      <Stagger className="grid gap-5 lg:grid-cols-2">
        {all.map(({ Icon, data, href }, index) => {
          // Cada capa lleva su color: se distinguen de un vistazo
          const tone = TONE_ORDER[index % TONE_ORDER.length]
          const content = (
            <AccentCard tone={tone} className="p-8">
              {/* Número de capa, de dentro hacia fuera */}
              <span
                className={cn(
                  'pointer-events-none absolute -right-1 -top-5 font-display text-[5.5rem] font-bold leading-none opacity-15',
                  toneText(tone)
                )}
                aria-hidden="true"
              >
                {index + 1}
              </span>

              <div className="flex gap-5">
                <ColorIcon tone={tone} size="lg">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </ColorIcon>
                <div className="relative">
                  <p className={cn('text-[0.68rem] font-bold uppercase tracking-[0.18em]', toneText(tone))}>
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold">{data.title}</h2>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-fg-muted">
                    {data.description}
                  </p>
                </div>
              </div>
            </AccentCard>
          )

          return (
            <StaggerItem key={data.title} className="h-full">
              {href ? (
                <Link href={href} className="block h-full">
                  {content}
                </Link>
              ) : (
                content
              )}
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
