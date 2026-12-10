import type { Metadata } from 'next'
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Cpu,
  Network,
  Palette,
  Plug,
  ShieldCheck,
  Target,
} from 'lucide-react'

import { PageHeader } from '@/components/layout/PageHeader'
import { GradientTitle } from '@/components/ui/GradientTitle'
import { JsonLd } from '@/components/seo/JsonLd'
import { ButtonLink, Section, SectionHeading } from '@/components/ui/primitives'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/motion'
import {
  AccentCard,
  ColorIcon,
  CtaBand,
  PhotoFrame,
  SectionLabel,
  TONE_ORDER,
  toneText,
} from '@/components/ui/lively'
import { cn } from '@/lib/utils'
import { getDictionary } from '@/i18n'
import { localeMeta, type Locale } from '@/i18n/config'
import { routes } from '@/lib/navigation'
import { absolute, alternates, breadcrumbSchema, jsonLd, SITE_URL } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = getDictionary(locale)
  return {
    // Con la marca de la empresa (IoT Fenster), no la de la app: es el servicio
    // de ingeniería, igual que la portada.
    title: { absolute: `${dict.consulting.metaTitle} | IoT Fenster` },
    description: dict.consulting.metaDescription,
    alternates: alternates('/ingenieria/consultoria', locale),
    openGraph: {
      type: 'website',
      title: dict.consulting.metaTitle,
      description: dict.consulting.metaDescription,
      url: absolute(`/${locale}/ingenieria/consultoria`),
    },
  }
}

export default async function ConsultingPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dict = getDictionary(locale)
  const page = dict.consultingPage

  const services = [
    { key: 'needs', icon: Compass, ...page.services.needs },
    { key: 'goals', icon: Target, ...page.services.goals },
    { key: 'compliance', icon: ShieldCheck, ...page.services.compliance },
    { key: 'materials', icon: ClipboardCheck, ...page.services.materials },
    { key: 'network', icon: Network, ...page.services.network },
    { key: 'design', icon: Palette, ...page.services.design },
  ] as const

  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: dict.engineering.eyebrow, path: `/${locale}/ingenieria` },
    { name: dict.consulting.title, path: `/${locale}/ingenieria/consultoria` },
  ]

  // `Service` con su catalogo: es lo que permite responder «quien hace
  // consultoria de IoT» citando esta pagina, y no solo la portada.
  const serviceSchema = {
    '@type': 'Service',
    '@id': absolute(`/${locale}/ingenieria/consultoria#service`),
    name: dict.consulting.title,
    description: dict.consulting.subtitle,
    serviceType: 'IoT innovation consulting',
    inLanguage: localeMeta[locale].htmlLang,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'España' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: page.servicesTitle,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.description },
      })),
    },
  }

  // Las preguntas frecuentes, marcadas como FAQPage: es el formato que leen los
  // buscadores (y sus respuestas con IA) para citar una respuesta concreta.
  const faqSchema = {
    '@type': 'FAQPage',
    '@id': absolute(`/${locale}/ingenieria/consultoria#faq`),
    inLanguage: localeMeta[locale].htmlLang,
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const whyIcons = [Cpu, BadgeCheck, Plug, ShieldCheck] as const

  return (
    <>
      <JsonLd data={jsonLd(serviceSchema, faqSchema, breadcrumbSchema(crumbs))} />

      <PageHeader
        eyebrow={dict.consulting.eyebrow}
        title={<GradientTitle text={dict.consulting.title} />}
        subtitle={dict.consulting.subtitle}
      />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel tone="brand">{page.lead}</SectionLabel>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{page.leadTitle}</h2>
          <p className="mt-5 text-[1rem] leading-relaxed text-fg-muted">{page.leadText}</p>
        </div>
      </Section>

      <Section className="border-t border-line bg-bg-subtle">
        <SectionHeading title={page.servicesTitle} align="center" />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ key, icon: Icon, title, description }, i) => {
            const tone = TONE_ORDER[i % TONE_ORDER.length]
            return (
              <StaggerItem key={key} className="h-full">
                <AccentCard tone={tone}>
                  <ColorIcon tone={tone}>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </ColorIcon>
                  <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-fg-muted">{description}</p>
                </AccentCard>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      {/* ---------- Cómo trabajamos ---------- */}
      <Section className="border-t border-line">
        <SectionHeading title={page.processTitle} subtitle={page.processSubtitle} align="center" />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.steps.map((step, i) => {
            const tone = TONE_ORDER[i % TONE_ORDER.length]
            return (
              <AccentCard as="li" key={step.title} tone={tone}>
                <span className={cn('font-display text-4xl font-bold', toneText(tone))}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-fg-muted">{step.description}</p>
              </AccentCard>
            )
          })}
        </ol>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal direction="right">
            <PhotoFrame
              src="/paginas/consultoria-iot.jpg"
              alt={dict.consulting.title}
              chips={[
                { icon: <Compass className="h-3.5 w-3.5" />, label: page.services.needs.title },
                { icon: <Target className="h-3.5 w-3.5" />, label: page.services.goals.title },
              ]}
            />
          </Reveal>

          <div className="border-l-4 border-[#e3965a] pl-6 sm:pl-8">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{page.aboutTitle}</h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-fg-muted">{page.aboutText}</p>
            <h3 className="mt-8 font-display text-lg font-bold">{page.precisionTitle}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-muted">{page.precisionText}</p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-line bg-bg-subtle">
        <div className="mx-auto max-w-3xl border-l-4 border-brand-500 pl-6 sm:pl-8">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{page.closingTitle}</h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-fg-muted">{page.closingText}</p>
        </div>
      </Section>

      {/* ---------- Por qué con IoT Fenster ---------- */}
      <Section className="border-t border-line">
        <SectionHeading title={page.whyTitle} align="center" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {page.why.map((item, i) => {
            const Icon = whyIcons[i] ?? BadgeCheck
            const tone = TONE_ORDER[i % TONE_ORDER.length]
            return (
              <AccentCard key={item.title} tone={tone}>
                <div className="flex gap-4">
                  <ColorIcon tone={tone}>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </ColorIcon>
                  <div>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-fg-muted">{item.description}</p>
                  </div>
                </div>
              </AccentCard>
            )
          })}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <ButtonLink href={routes.ingenieria(locale)} variant="outline">
            {dict.engineering.eyebrow}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={routes.dispositivos(locale)} variant="outline">
            {dict.devices.title}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Section>

      {/* ---------- Preguntas frecuentes ---------- */}
      <Section className="border-t border-line bg-bg-subtle">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{page.faqTitle}</h2>
          <div className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-brand-500/30 bg-bg-elevated/60">
            {page.faq.map((item, i) => (
              <details key={item.q} className="group border-l-4 border-transparent px-6 py-5 transition-colors open:border-brand-500 open:bg-brand-500/5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1rem]">{item.q}</h3>
                  <ChevronDown className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-fg-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title={dict.consulting.ctaTitle}
        text={dict.consulting.ctaText}
        href={routes.contacto(locale)}
        label={dict.engineering.ctaButton}
      />
    </>
  )
}
