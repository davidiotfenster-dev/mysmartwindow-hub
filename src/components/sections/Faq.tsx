'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Headset, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { Section, SectionHeading } from '@/components/ui/primitives'
import type { FaqItem } from '@/data/faq'
import { routes } from '@/lib/navigation'
import { cn } from '@/lib/utils'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'

export function Faq({
  locale,
  dict,
  faqs,
}: {
  locale: Locale
  dict: Dictionary
  faqs: FaqItem[]
}) {
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null)

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow={dict.faq.eyebrow}
            title={dict.faq.title}
            subtitle={dict.faq.subtitle}
          />
          {/* Bloque a todo color: es la salida de quien no encuentra su pregunta */}
          <div className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-600 to-signal-600 p-7 text-white shadow-[0_30px_70px_-34px_rgb(0_151_178/0.8)]">
            <span
              className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-signal-400/35 blur-3xl"
              aria-hidden="true"
            />
            <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-white/15">
              <Headset className="h-5 w-5" strokeWidth={2} />
            </span>
            <p className="relative mt-4 font-display text-xl font-bold">{dict.faq.stillNeedHelp}</p>
            <p className="relative mt-2 text-[0.88rem] leading-relaxed text-white/85">
              {dict.contact.subtitle}
            </p>
            <Link
              href={routes.contacto(locale)}
              className="relative mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-[0.84rem] font-bold text-brand-700 transition-transform hover:-translate-y-0.5"
            >
              {dict.faq.contactUs}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <ul className="space-y-3">
          {faqs.map((item) => {
            const isOpen = open === item.id
            return (
              <li
                key={item.id}
                className={cn(
                  'rounded-2xl border border-l-4 pl-5 transition-colors duration-300',
                  isOpen
                    ? 'border-brand-500/40 border-l-brand-500 bg-brand-500/8'
                    : 'border-line border-l-brand-500/30 bg-bg-elevated/50 hover:border-l-brand-500'
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    // El asistente flotante vive fijo en la esquina inferior
                    // derecha de la ventana, a la misma distancia del borde en
                    // cualquier tamaño de pantalla. Sin este hueco, al pasar el
                    // dedo por ahi -literal, en varias preguntas- el toque no
                    // llegaba al "+": lo capturaba el boton de chat, que esta
                    // por encima en la pila.
                    className="group flex w-full items-start justify-between gap-5 py-5 pr-16 text-left"
                  >
                    <span
                      className={cn(
                        'font-display text-[1.05rem] font-bold leading-snug transition-colors sm:text-lg',
                        isOpen ? 'text-brand-500' : 'group-hover:text-brand-500'
                      )}
                    >
                      {item.question[locale]}
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300',
                        isOpen
                          ? 'rotate-45 border-brand-500 bg-brand-500 text-white'
                          : 'border-line text-fg-subtle group-hover:border-brand-500 group-hover:text-brand-500'
                      )}
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>

                {/* Montada siempre, plegada con altura cero: desmontar las
                    cerradas dejaba fuera del HTML todas las respuestas menos
                    una, y los rastreadores que no ejecutan JavaScript -los de
                    los buscadores con IA- no veian ninguna. */}
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                  aria-hidden={!isOpen}
                >
                  <div className="pb-6 pr-12">
                    <p className="text-[0.92rem] leading-relaxed text-fg-muted">
                      {item.answer[locale]}
                    </p>
                    {(item.href || item.resourceId) && (
                      <Link
                        href={item.href ? `/${locale}${item.href}` : `${routes.recursos(locale)}/${item.resourceId}`}
                        tabIndex={isOpen ? undefined : -1}
                        className="mt-3.5 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-brand-500 hover:text-brand-400"
                      >
                        {dict.common.open}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
