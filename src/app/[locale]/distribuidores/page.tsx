import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Headset,
  Home,
  Mail,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Smartphone,
  Wrench,
  Factory,
  CalendarClock,
  Mic,
} from 'lucide-react'

import { PageHeader } from '@/components/layout/PageHeader'
import { GradientTitle } from '@/components/ui/GradientTitle'
import { JsonLd } from '@/components/seo/JsonLd'
import { Badge, ButtonLink, Section, SectionHeading } from '@/components/ui/primitives'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/motion'
import {
  ColorBand,
  ColorIcon,
  DeviceShowcase,
  PhotoCard,
  PhotoFrame,
  SectionLabel,
  type Tone,
} from '@/components/ui/lively'
import { getPartners } from '@/lib/content'
import { getDictionary } from '@/i18n'
import { localeMeta, type Locale } from '@/i18n/config'
import { routes } from '@/lib/navigation'
import { absolute, alternates, breadcrumbSchema, jsonLd } from '@/lib/seo'

/**
 * Se regenera cada hora contra el CMS. Sin esto la pagina se queda
 * congelada en la version que se genero al construir la imagen, que es
 * anterior a que hubiera contenido, y no se entera de nada.
 */
export const revalidate = 3600

/**
 * «Dónde comprar». La dirección sigue siendo /distribuidores, que ya está
 * indexada, pero la página responde ya a las tres personas que llegan aquí
 * buscando «dónde comprarlo», «precio» o «soy instalador» (consultas que se
 * ven en Search Console): el particular, el instalador y el fabricante.
 * IoT Fenster no vende al público: todo acaba en un distribuidor oficial.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = getDictionary(locale)
  return {
    title: dict.partners.metaTitle,
    description: dict.partners.metaDescription,
    alternates: alternates('/distribuidores', locale),
    openGraph: {
      type: 'website',
      title: dict.partners.metaTitle,
      description: dict.partners.metaDescription,
      url: absolute(`/${locale}/distribuidores`),
    },
  }
}

const PROFILE_LOOK: Record<
  'home' | 'installer' | 'maker',
  { anchor: string; icon: typeof Home; tone: Tone; photo: string; fit: 'cover' | 'contain' }
> = {
  home: { anchor: 'particular', icon: Home, tone: 'signal', photo: '/paginas/domotica-control.jpg', fit: 'cover' },
  installer: { anchor: 'instalador', icon: Wrench, tone: 'copper', photo: '/dispositivos/connect-1.png', fit: 'contain' },
  maker: { anchor: 'fabricante', icon: Factory, tone: 'mint', photo: '/paginas/domotica-cabecera.jpg', fit: 'cover' },
}

export default async function WhereToBuyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dict = getDictionary(locale)
  const t = dict.partners
  const partners = await getPartners()

  // ItemList de organizaciones: describe la relación de distribución para buscadores
  const listSchema = {
    '@type': 'ItemList',
    '@id': absolute(`/${locale}/distribuidores#list`),
    name: t.distributorsTitle,
    itemListElement: partners.map((partner, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Organization',
        name: partner.name,
        url: partner.url,
        description: partner.description[locale],
      },
    })),
  }

  const faqSchema = {
    '@type': 'FAQPage',
    '@id': absolute(`/${locale}/distribuidores#faq`),
    inLanguage: localeMeta[locale].htmlLang,
    mainEntity: t.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const crumbs = [
    { name: dict.nav.home, path: `/${locale}` },
    { name: t.title, path: `/${locale}/distribuidores` },
  ]

  const perks = [
    { key: 'manuals', icon: BookOpen, tone: 'brand', href: routes.recursos(locale), ...t.installerPerks.manuals },
    { key: 'videos', icon: PlayCircle, tone: 'signal', href: routes.videos(locale), ...t.installerPerks.videos },
    { key: 'support', icon: Headset, tone: 'mint', href: routes.soporte(locale), ...t.installerPerks.support },
    { key: 'warranty', icon: ShieldCheck, tone: 'copper', href: routes.garantia(locale), ...t.installerPerks.warranty },
  ] as const

  const homeIcons = [Wrench, Home, Smartphone]

  return (
    <>
      <JsonLd data={jsonLd(listSchema, faqSchema, breadcrumbSchema(crumbs))} />

      <PageHeader
        eyebrow={t.eyebrow}
        title={<GradientTitle text={t.title} />}
        subtitle={t.subtitle}
        aside={<DeviceShowcase />}
      />

      {/* ---------- ¿Quién eres? ---------- */}
      <Section>
        <SectionHeading title={t.profilesTitle} align="center" />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {(['home', 'installer', 'maker'] as const).map((key) => {
            const look = PROFILE_LOOK[key]
            const profile = t.profiles[key]
            const Icon = look.icon
            return (
              <StaggerItem key={key} className="h-full">
                <a href={`#${look.anchor}`} className="block h-full">
                  <PhotoCard src={look.photo} alt={profile.title} tone={look.tone} fit={look.fit}>
                    <div className="flex items-center gap-3">
                      <ColorIcon tone={look.tone}>
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </ColorIcon>
                      <h3 className="font-display text-xl font-bold">{profile.title}</h3>
                    </div>
                    <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-fg-muted">{profile.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-brand-500">
                      {profile.cta}
                      <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                    </span>
                  </PhotoCard>
                </a>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      {/* ---------- Distribuidores oficiales ---------- */}
      <Section id="distribuidores" className="scroll-mt-24 border-t border-line bg-bg-subtle">
        <div className="mb-4 text-center">
          <SectionLabel tone="brand">{t.eyebrow}</SectionLabel>
        </div>
        <SectionHeading title={t.distributorsTitle} subtitle={t.distributorsText} align="center" />

        {/* Aviso claro: no hay compra online, es B2B a través del distribuidor */}
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-500/25 bg-amber-500/8 px-5 py-4 text-center text-[0.88rem] leading-relaxed text-fg-muted">
          {t.noOnlineNotice}
        </div>

        <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {partners.map((partner) => (
            <StaggerItem key={partner.id} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg-elevated/70 p-8 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_26px_60px_-32px_rgb(0_0_0/0.35)]">
                {/* Franja con el color del distribuidor */}
                <span
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: partner.accent }}
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
                  style={{ backgroundColor: partner.accent }}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {partner.logo ? (
                      <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white p-2 ring-1 ring-line/60 transition-transform duration-300 group-hover:scale-105">
                        <Image
                          src={partner.logo}
                          alt={`Logo de ${partner.name}`}
                          fill
                          sizes="64px"
                          className="object-contain p-1.5"
                        />
                      </span>
                    ) : null}
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight">{partner.name}</h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] uppercase tracking-[0.12em] text-fg-subtle">
                        <MapPin className="h-3 w-3" />
                        {partner.country[locale]}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="relative mt-4 font-semibold text-fg">{partner.tagline[locale]}</p>
                <p className="relative mt-3 text-[0.9rem] leading-relaxed text-fg-muted">
                  {partner.description[locale]}
                </p>

                {partner.brands.length > 0 && (
                  <div className="relative mt-6 border-t border-line pt-5">
                    <p className="mb-2.5 text-[0.7rem] uppercase tracking-[0.14em] text-fg-subtle">
                      {t.brandsLabel}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {partner.brands.map((brand) => (
                        <Badge key={brand} tone="neutral">
                          {brand}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="relative mt-auto flex flex-wrap gap-2.5 pt-7">
                  <ButtonLink href={partner.url} external size="sm">
                    <ExternalLink className="h-3.5 w-3.5" />
                    {t.visitSite}
                  </ButtonLink>
                  <ButtonLink href={partner.contactUrl} external size="sm" variant="outline">
                    <Mail className="h-3.5 w-3.5" />
                    {t.contact}
                  </ButtonLink>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ---------- Particular ---------- */}
      <Section id="particular" className="scroll-mt-24 border-t border-line">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <div className="mb-4">
              <SectionLabel tone="signal">{t.profiles.home.title}</SectionLabel>
            </div>
            <SectionHeading title={t.homeTitle} subtitle={t.homeText} />
            <ol className="relative mt-10 space-y-7">
              {/* La línea que une los pasos */}
              <span
                className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-signal-500 via-brand-500 to-[#2a9d8f]"
                aria-hidden="true"
              />
              {t.homeSteps.map((step, i) => {
                const Icon = homeIcons[i] ?? Home
                const tone = (['signal', 'brand', 'mint'] as const)[i] ?? 'brand'
                return (
                  <Reveal as="li" key={step.title} delay={i * 0.12} className="group relative flex gap-5">
                    <ColorIcon tone={tone} className="relative z-10">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </ColorIcon>
                    <div className="pt-1">
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-500">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold">{step.title}</h3>
                      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-fg-muted">{step.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </ol>
            <p className="mt-9 text-[0.9rem] text-fg-muted">
              <Link href={routes.contacto(locale)} className="font-semibold text-brand-500 hover:underline">
                {t.homeNote}
              </Link>
            </p>
          </div>

          <Reveal direction="left">
            <PhotoFrame
              src="/paginas/domotica-control.jpg"
              alt={t.homeTitle}
              chips={[
                { icon: <Smartphone className="h-3.5 w-3.5" />, label: 'iOS · Android' },
                { icon: <Mic className="h-3.5 w-3.5" />, label: 'Alexa · Google Home' },
                { icon: <CalendarClock className="h-3.5 w-3.5" />, label: 'MySmartWindow' },
              ]}
            />
          </Reveal>
        </div>
      </Section>

      {/* ---------- Instalador ---------- */}
      <ColorBand id="instalador" className="scroll-mt-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-white/75">
              {t.profiles.installer.title}
            </p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t.installerTitle}
            </h2>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-white/85">{t.installerText}</p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {perks.map(({ key, icon: Icon, tone, href, title, text }) => (
                <Link
                  key={key}
                  href={href}
                  className="group flex gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/18"
                >
                  <ColorIcon tone={tone}>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </ColorIcon>
                  <span>
                    <span className="flex items-center gap-1 font-display font-bold text-white">
                      {title}
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-[0.84rem] leading-relaxed text-white/80">{text}</span>
                  </span>
                </Link>
              ))}
            </div>

            <a
              href="#distribuidores"
              className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[0.92rem] font-bold text-brand-700 shadow-[0_14px_34px_-14px_rgb(0_0_0/0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-14px_rgb(0_0_0/0.55)]"
            >
              {t.installerCta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-xs lg:w-80">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/25 bg-gradient-to-br from-ink-800 to-ink-950 shadow-[0_30px_60px_-28px_rgb(0_0_0/0.7)]">
              <span
                className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal-500/40 blur-3xl"
                aria-hidden="true"
              />
              <Image
                src="/dispositivos/c-pulsar.png"
                alt="C-PULSAR"
                fill
                sizes="20rem"
                className="object-contain p-8 transition-transform duration-700 hover:scale-105"
              />
            </div>
            <span className="absolute -bottom-5 left-1/2 flex w-max -translate-x-1/2 animate-float items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[0.86rem] font-bold text-brand-700 shadow-[0_18px_40px_-16px_rgb(0_0_0/0.6)]">
              <ShieldCheck className="h-4.5 w-4.5" />
              {t.installerPerks.warranty.title}
            </span>
          </div>
        </div>
      </ColorBand>

      {/* ---------- Fabricante ---------- */}
      <Section id="fabricante" className="scroll-mt-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#14b8a6]/40 bg-bg-elevated/70">
          <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-signal-400 via-[#14b8a6] to-[#0d9488]" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#14b8a6]/20 blur-[100px]"
            aria-hidden="true"
          />
          <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16">
            <PhotoFrame
              src="/paginas/domotica-cabecera.jpg"
              alt={t.makerTitle}
              aspect="aspect-[16/11]"
              chips={[
                { icon: <Factory className="h-3.5 w-3.5" />, label: dict.engineering.layers.hardware.title },
                { icon: <Smartphone className="h-3.5 w-3.5" />, label: dict.engineering.layers.app.title },
              ]}
            />
            <div>
              <ColorIcon tone="mint" size="lg">
                <Factory className="h-6 w-6" strokeWidth={1.8} />
              </ColorIcon>
              <h2 className="mt-5 font-display text-2xl font-bold sm:text-3xl">{t.makerTitle}</h2>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-fg-muted">{t.makerText}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href={routes.contacto(locale)}>
                  {dict.engineering.ctaButton}
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href={routes.ingenieria(locale)} variant="outline">
                  {dict.engineering.eyebrow}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- Preguntas frecuentes ---------- */}
      <Section className="border-t border-line bg-bg-subtle">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{t.faqTitle}</h2>
          <div className="mt-8 divide-y divide-line overflow-hidden rounded-3xl border border-brand-500/30 bg-bg-elevated/60">
            {t.faq.map((item, i) => (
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
    </>
  )
}
