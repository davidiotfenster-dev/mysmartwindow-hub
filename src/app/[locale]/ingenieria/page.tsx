import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  CircuitBoard,
  Cloud,
  Cpu,
  MessagesSquare,
  RefreshCw,
  Ruler,
  Smartphone,
} from 'lucide-react'

import { PageHeader } from '@/components/layout/PageHeader'
import { GradientTitle } from '@/components/ui/GradientTitle'
import { EngineeringStack } from '@/components/sections/Engineering'
import { JsonLd } from '@/components/seo/JsonLd'
import { Section, SectionHeading } from '@/components/ui/primitives'
import { Stagger, StaggerItem } from '@/components/ui/motion'
import {
  AccentCard,
  CtaBand,
  ColorIcon,
  PhotoCard,
  PhotoFrame,
  SectionLabel,
  toneText,
  type Tone,
} from '@/components/ui/lively'
import { team } from '@/data/team'
import { cn } from '@/lib/utils'
import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'
import { routes } from '@/lib/navigation'
import { absolute, alternates, breadcrumbSchema, jsonLd } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = getDictionary(locale)
  return {
    title: dict.engineering.title,
    description: dict.engineering.subtitle,
    alternates: alternates('/ingenieria', locale),
    openGraph: {
      type: 'website',
      title: dict.engineering.title,
      description: dict.engineering.subtitle,
      url: absolute(`/${locale}/ingenieria`),
    },
  }
}

export default async function EngineeringPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = getDictionary(locale)

  const reasons: { icon: typeof Ruler; tone: Tone; title: string; description: string }[] = [
    { icon: Ruler, tone: 'brand', ...dict.engineering.reasons.fit },
    { icon: MessagesSquare, tone: 'mint', ...dict.engineering.reasons.single },
    { icon: RefreshCw, tone: 'copper', ...dict.engineering.reasons.evolves },
  ]
  const layers = dict.engineering.layers
  const teamPhotos = team.flatMap((member) => (member.photo ? [member.photo] : [])).slice(0, 3)

  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: dict.engineering.eyebrow, path: `/${locale}/ingenieria` },
  ]

  return (
    <>
      <JsonLd data={jsonLd(breadcrumbSchema(crumbs))} />

      <PageHeader
        eyebrow={dict.engineering.eyebrow}
        title={<GradientTitle text={dict.engineering.title} />}
        subtitle={dict.engineering.subtitle}
        aside={
          <PhotoFrame
            src="/paginas/domotica-cabecera.jpg"
            alt={dict.engineering.title}
            priority
            aspect="aspect-[5/4]"
            className="w-full max-w-md lg:w-[27rem]"
            chips={[
              { icon: <CircuitBoard className="h-3.5 w-3.5" />, label: layers.hardware.title },
              { icon: <Smartphone className="h-3.5 w-3.5" />, label: layers.app.title },
              { icon: <Cpu className="h-3.5 w-3.5" />, label: layers.firmware.title },
              { icon: <Cloud className="h-3.5 w-3.5" />, label: layers.cloud.title },
            ]}
          />
        }
      />

      <EngineeringStack locale={locale} dict={dict} />

      <Section className="overflow-hidden border-t border-brand-500/25 bg-bg-subtle">
        {/* Luz de fondo: separa esta sección de la de arriba sin otra línea gris */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/12 blur-[110px]"
          aria-hidden="true"
        />
        <div className="relative mb-4 text-center">
          <SectionLabel tone="brand">{dict.engineering.eyebrow}</SectionLabel>
        </div>
        <SectionHeading title={dict.engineering.reasonsTitle} align="center" className="relative" />

        <Stagger className="relative mt-12 grid gap-5 md:grid-cols-3">
          {reasons.map(({ icon: Icon, tone, title, description }, i) => (
            <StaggerItem key={title} className="h-full">
              <AccentCard tone={tone}>
                <div className="flex items-center justify-between">
                  <ColorIcon tone={tone} size="lg">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </ColorIcon>
                  <span className={cn('font-display text-4xl font-bold opacity-25', toneText(tone))} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-fg-muted">{description}</p>
              </AccentCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Equipo y consultoria colgaban del WordPress corporativo y viven aqui
          dentro para no meter mas entradas en un menu que ya va lleno; la app
          se suma por el mismo motivo, ademas de ser la capa de "Aplicacion"
          de esta misma pagina. */}
      <Section className="border-t border-line">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* El equipo: las caras de verdad, no un icono */}
          <Link href={routes.equipo(locale)} className="group block h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-500/35 bg-bg-elevated/70 transition-all duration-400 hover:-translate-y-1.5 hover:border-brand-500/80 hover:shadow-[0_30px_60px_-32px_rgb(0_0_0/0.6)]">
              <div className="relative grid h-48 grid-cols-3 overflow-hidden bg-ink-800">
                {teamPhotos.map((photo) => (
                  <div key={photo} className="relative">
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="10rem"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ))}
                <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <LinkCardBody eyebrow={dict.team.eyebrow} title={dict.team.title} text={dict.team.subtitle} cta={dict.common.viewAll} tone="brand" />
              </div>
            </div>
          </Link>

          <Link href={routes.consultoria(locale)} className="block h-full">
            <PhotoCard src="/paginas/consultoria-iot.jpg" alt={dict.consulting.title} tone="copper">
              <LinkCardBody eyebrow={dict.consulting.eyebrow} title={dict.consulting.title} text={dict.consulting.subtitle} cta={dict.common.viewAll} tone="copper" />
            </PhotoCard>
          </Link>

          <Link href={routes.app(locale)} className="block h-full md:col-span-2 lg:col-span-1">
            <PhotoCard
              src="/hero/app-mysmartwindow.webp"
              alt={dict.app.title}
              tone="signal"
              imageClassName="object-[50%_38%]"
            >
              <LinkCardBody eyebrow={dict.app.eyebrow} title={dict.app.title} text={dict.app.subtitle} cta={dict.common.viewAll} tone="signal" />
            </PhotoCard>
          </Link>
        </div>
      </Section>

      <CtaBand
        title={dict.engineering.ctaTitle}
        text={dict.engineering.ctaText}
        href={routes.contacto(locale)}
        label={dict.engineering.ctaButton}
      />
    </>
  )
}

function LinkCardBody({
  eyebrow,
  title,
  text,
  cta,
  tone,
}: {
  eyebrow: string
  title: string
  text: string
  cta: string
  tone: Tone
}) {
  return (
    <>
      <p className={cn('text-[0.72rem] font-bold uppercase tracking-[0.14em]', toneText(tone))}>{eyebrow}</p>
      <h3 className="mt-2 font-display text-xl font-bold">{title}</h3>
      <p className="mt-3 flex-1 text-[0.88rem] leading-relaxed text-fg-muted">{text}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-brand-500">
        {cta}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </>
  )
}
