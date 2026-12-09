import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import '../globals.css'

import { Suspense } from 'react'
import { Providers } from '@/components/providers'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { NavigationProgress } from '@/components/layout/NavigationProgress'
import { JsonLd } from '@/components/seo/JsonLd'
import { alternates, jsonLd, organizationSchema, websiteSchema, SITE_URL } from '@/lib/seo'
import { BackToTop } from '@/components/layout/BackToTop'
import { CookieBanner } from '@/components/layout/CookieBanner'
import { NewsletterPrompt } from '@/components/layout/NewsletterPrompt'
import { Analytics } from '@/components/layout/Analytics'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { SupportAssistant } from '@/components/layout/SupportAssistant'
import { getDictionary } from '@/i18n'
import { isLocale, locales, localeMeta, type Locale } from '@/i18n/config'
import { routes } from '@/lib/navigation'
import { CMS_ENABLED, getCategories, getResources, getSiteSettings, getVisibleDevices } from '@/lib/content'
import { leagueSpartan, montserrat } from '@/lib/fonts'

/**
 * La imagen de Docker se compila sin acceso al CMS (STRAPI_URL solo existe al
 * arrancar el contenedor). Pregenerar entonces dejaba en cache, durante la
 * primera hora tras cada despliegue, paginas hechas con los datos de respaldo
 * de src/data, con los PDF del WordPress antiguo. Sin CMS no se pregenera
 * nada: cada pagina se genera en su primera visita, ya con el CMS, y desde ahi
 * se sirve de cache igual. Lo mismo en el generateStaticParams de cada ficha.
 */
export function generateStaticParams() {
  if (!CMS_ENABLED) return []
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = getDictionary(locale)
  const settings = await getSiteSettings()
  const seo = settings.seo[isLocale(locale) ? locale : 'es']
  const title = seo?.metaTitle || dict.meta.title
  const description = seo?.metaDescription || dict.meta.description
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · MySmartWindow` },
    description,
    applicationName: 'MySmartWindow',
    authors: [{ name: 'IoT Fenster', url: 'https://www.iotfenster.com' }],
    // hreflang completo: el portal original declara es/en pero se deja fuera el
    // italiano pese a publicarlo, y no declara x-default.
    alternates: alternates('/', isLocale(locale) ? locale : 'es'),
    openGraph: {
      type: 'website',
      siteName: 'MySmartWindow — IoT Fenster',
      title,
      description,
      locale: localeMeta[isLocale(locale) ? locale : 'es'].htmlLang,
      ...(seo?.ogImage ? { images: [{ url: seo.ogImage }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
    icons: { icon: '/icon.svg' },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f8f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0e11' },
  ],
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const typedLocale = locale as Locale
  const dict = getDictionary(typedLocale)
  const [resources, categories, settings, devices] = await Promise.all([
    getResources(),
    getCategories(),
    getSiteSettings(),
    getVisibleDevices(),
  ])

  // Invitación a la newsletter: se activa y se ajusta en "Ajustes del sitio" del CMS
  const prompt = settings.newsletterPrompt

  // El asistente ofrece WhatsApp como salida; sin número configurado, no lo propone.
  const whatsapp = settings.whatsappNumber
    ? {
        sales: `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(settings.salesWhatsappMessage[typedLocale])}`,
        support: `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(settings.supportWhatsappMessage[typedLocale])}`,
      }
    : undefined

  // El paletazo ⌘K necesita el índice completo, pero sólo los campos que usa.
  const searchIndex = resources.map((r) => ({
    id: r.id,
    type: r.type,
    category: r.category,
    device: r.device,
    title: r.title[typedLocale],
    summary: r.summary?.[typedLocale] ?? '',
    tags: r.tags ?? [],
  }))

  return (
    <html
      lang={localeMeta[typedLocale].htmlLang}
      suppressHydrationWarning
      className={`${leagueSpartan.variable} ${montserrat.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              var choice = null;
              try { choice = localStorage.getItem('msw-cookie-choice'); } catch(e) {}
              gtag('consent', 'default', {
                'analytics_storage': choice === 'accepted' ? 'granted' : 'denied',
                'ad_storage': choice === 'accepted' ? 'granted' : 'denied',
                'ad_user_data': choice === 'accepted' ? 'granted' : 'denied',
                'ad_personalization': choice === 'accepted' ? 'granted' : 'denied',
                'wait_for_update': 500
              });
              window.__mswLanding = { page_location: location.href, page_referrer: document.referrer };
            `,
          }}
        />
      </head>
      <body className="min-h-dvh antialiased">
        {/* Identidad del sitio y de la empresa, una sola vez para todo el dominio */}
        <JsonLd
          data={jsonLd(
            organizationSchema(settings.organizationDescription[typedLocale]),
            websiteSchema(typedLocale)
          )}
        />

        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-full focus:bg-brand-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
          >
            {dict.nav.skipToContent}
          </a>

          <ScrollProgress />
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <Header locale={typedLocale} dict={dict} />

          <main id="main" className="relative">
            {children}
          </main>

          <Footer locale={typedLocale} dict={dict} />

          <BackToTop />
          <SupportAssistant
            locale={typedLocale}
            dict={dict}
            devices={devices.map((device) => ({ id: device.id, name: device.name }))}
            whatsapp={whatsapp}
          />
          <CookieBanner dict={dict} locale={typedLocale} />
          {prompt.enabled && (
            <NewsletterPrompt
              delaySeconds={prompt.delaySeconds}
              scrollPercent={prompt.scrollPercent}
              daysHidden={prompt.daysHidden}
              texts={{
                ...dict.newsletterPrompt,
                // Lo escrito en el CMS manda; si está vacío, el texto del diccionario
                title: prompt.title[typedLocale] || dict.newsletterPrompt.title,
                text: prompt.text[typedLocale] || dict.newsletterPrompt.text,
                button: prompt.button[typedLocale] || dict.newsletterPrompt.button,
                points: (prompt.points[typedLocale] || dict.newsletterPrompt.points)
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .slice(0, 5),
                privacyHref: routes.privacidad(typedLocale),
              }}
            />
          )}
          <CommandPalette locale={typedLocale} dict={dict} index={searchIndex} categories={categories} />
        </Providers>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <Analytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  )
}
