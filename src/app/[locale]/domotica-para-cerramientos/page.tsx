import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CalendarClock, Cpu, Lightbulb, Mic, Smartphone, Sparkles, Wifi, Zap } from 'lucide-react'

import { PageHeader } from '@/components/layout/PageHeader'
import { GradientTitle } from '@/components/ui/GradientTitle'
import { JsonLd } from '@/components/seo/JsonLd'
import { ButtonLink, Section, SectionHeading } from '@/components/ui/primitives'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/motion'
import {
  AccentCard,
  ColorIcon,
  CtaBand,
  DeviceShowcase,
  PhotoFrame,
  SectionLabel,
  toneText,
} from '@/components/ui/lively'
import { cn } from '@/lib/utils'
import { getDictionary } from '@/i18n'
import { localeMeta, type Locale } from '@/i18n/config'
import { routes } from '@/lib/navigation'
import { absolute, alternates, breadcrumbSchema, jsonLd, ORG_NAME, ORG_URL, SITE_URL } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = getDictionary(locale)
  return {
    title: dict.homeAutomation.metaTitle,
    description: dict.homeAutomation.metaDescription,
    alternates: alternates('/domotica-para-cerramientos', locale),
    openGraph: {
      type: 'article',
      title: dict.homeAutomation.metaTitle,
      description: dict.homeAutomation.metaDescription,
      url: absolute(`/${locale}/domotica-para-cerramientos`),
      images: [{ url: absolute('/paginas/domotica-cabecera.jpg') }],
    },
  }
}

export default async function HomeAutomationPage({
  params,
}: {
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = getDictionary(locale)
  const page = dict.homeAutomationPage

  const pillars = [
    { key: 'vision', icon: Lightbulb, tone: 'copper', ...page.pillars.vision },
    { key: 'design', icon: Sparkles, tone: 'mint', ...page.pillars.design },
    { key: 'connectivity', icon: Wifi, tone: 'signal', ...page.pillars.connectivity },
  ] as const

  const steps = [
    { key: 'motor', icon: Zap, tone: 'copper', href: null, ...page.steps.motor },
    { key: 'controller', icon: Cpu, tone: 'brand', href: routes.dispositivos(locale), ...page.steps.controller },
    { key: 'app', icon: Smartphone, tone: 'signal', href: routes.app(locale), ...page.steps.app },
  ] as const

  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: dict.homeAutomation.title, path: `/${locale}/domotica-para-cerramientos` },
  ]

  /**
   * `Article` mas la pregunta respondida en un `FAQPage`. El marcado de
   * preguntas ya no da resultados destacados en Google, pero el par
   * pregunta-respuesta en el texto visible sigue siendo lo que un buscador
   * con IA extrae y cita, y esta pagina existe justo para responder «que es
   * la domotica para cerramientos».
   */
  const articleSchema = {
    '@type': 'Article',
    '@id': absolute(`/${locale}/domotica-para-cerramientos#article`),
    headline: dict.homeAutomation.title,
    description: dict.homeAutomation.subtitle,
    url: absolute(`/${locale}/domotica-para-cerramientos`),
    image: absolute('/paginas/domotica-cabecera.jpg'),
    inLanguage: localeMeta[locale].htmlLang,
    author: { '@type': 'Organization', name: ORG_NAME, url: ORG_URL },
    publisher: { '@id': `${SITE_URL}/#organization` },
    about: dict.homeAutomation.title,
  }

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: page.smartTitle,
        acceptedAnswer: { '@type': 'Answer', text: `${page.smartText} ${page.smartText2}` },
      },
      {
        '@type': 'Question',
        name: page.whatTitle,
        acceptedAnswer: { '@type': 'Answer', text: `${page.whatText} ${page.whatText2}` },
      },
      {
        '@type': 'Question',
        name: page.stepsTitle,
        acceptedAnswer: {
          '@type': 'Answer',
          text: steps.map((s) => `${s.title}: ${s.text}`).join(' '),
        },
      },
      {
        '@type': 'Question',
        name: page.remoteTitle,
        acceptedAnswer: { '@type': 'Answer', text: `${page.remoteText} ${page.remoteText2}` },
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd(articleSchema, faqSchema, breadcrumbSchema(crumbs))} />

      <PageHeader
        eyebrow={dict.homeAutomation.eyebrow}
        title={<GradientTitle text={dict.homeAutomation.title} />}
        subtitle={dict.homeAutomation.subtitle}
        aside={<DeviceShowcase />}
      />

      {/* «Ventana inteligente» es como lo busca la gente; «domótica para
          cerramientos» es como lo llama el sector. La pagina responde a las dos. */}
      <Section>
        <div className="mx-auto max-w-3xl border-l-4 border-brand-500 pl-6 sm:pl-8">
          <SectionLabel tone="brand">{dict.homeAutomation.eyebrow}</SectionLabel>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{page.smartTitle}</h2>
          <p className="mt-5 text-[0.98rem] leading-relaxed text-fg-muted">{page.smartText}</p>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-fg-muted">{page.smartText2}</p>
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading title={page.pillarsTitle} align="center" />

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map(({ key, icon: Icon, tone, title, description }) => (
            <StaggerItem key={key} className="h-full">
              <AccentCard tone={tone}>
                <ColorIcon tone={tone} size="lg">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </ColorIcon>
                <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-fg-muted">{description}</p>
              </AccentCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* La pregunta como encabezado y la respuesta justo debajo: es lo que un
          buscador extrae para responder, y de paso se lee mejor. */}
      <Section className="border-t border-line bg-bg-subtle">
        <div className="mx-auto max-w-3xl border-l-4 border-[#14b8a6] pl-6 sm:pl-8">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{page.whatTitle}</h2>
          <p className="mt-5 text-[0.98rem] leading-relaxed text-fg-muted">{page.whatText}</p>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-fg-muted">{page.whatText2}</p>
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading title={page.stepsTitle} align="center" />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map(({ key, icon: Icon, tone, title, text, href }, i) => (
            <AccentCard as="li" key={key} tone={tone}>
              <div className="flex items-center justify-between">
                <ColorIcon tone={tone} size="lg">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </ColorIcon>
                <span className={cn('font-display text-4xl font-bold opacity-25', toneText(tone))} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">
                {href ? (
                  <Link href={href} className="hover:text-brand-500">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-fg-muted">{text}</p>
            </AccentCard>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionLabel tone="signal">{page.controlTitle}</SectionLabel>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{page.remoteTitle}</h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-fg-muted">{page.remoteText}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-fg-muted">{page.remoteText2}</p>

            <div className="mt-8">
              <ButtonLink href={routes.dispositivos(locale)} variant="outline">
                {page.devicesCta}
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <Reveal direction="left">
            <PhotoFrame
              src="/paginas/domotica-control.jpg"
              alt={page.remoteTitle}
              chips={[
                { icon: <Smartphone className="h-3.5 w-3.5" />, label: 'MySmartWindow' },
                { icon: <Mic className="h-3.5 w-3.5" />, label: 'Alexa · Google Home' },
                { icon: <CalendarClock className="h-3.5 w-3.5" />, label: 'IFTTT' },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title={dict.homeAutomation.ctaTitle}
        text={dict.homeAutomation.ctaText}
        href={routes.contacto(locale)}
        label={dict.engineering.ctaButton}
      />
    </>
  )
}
