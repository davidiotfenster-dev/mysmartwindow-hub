import Link from 'next/link'
import { Linkedin, Youtube, ExternalLink } from 'lucide-react'

import { Logo } from '@/components/brand/Logo'
import { CookiePreferencesLink } from './CookiePreferencesLink'
import { FooterNotice } from './FooterNotice'
import { NewsletterForm } from './NewsletterForm'
import { SlatDivider } from '@/components/ui/primitives'
import { EXTERNAL, mainNav, routes } from '@/lib/navigation'
import { countByCategory, getCategories, getSiteSettings } from '@/lib/content'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 .77-5.06V9.7a5.68 5.68 0 0 0-.77-.05A5.68 5.68 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.29 4.29 0 0 1-3.24-1.48Z" />
    </svg>
  )
}

/**
 * Banderas dibujadas a mano en SVG. No se usa emoji de bandera porque en
 * Windows (Chrome y Edge incluidos) el emoji de bandera no siempre se pinta
 * como bandera: en muchos casos sale como dos letras sueltas ("ES", "EU").
 */
function SpainFlagIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={className} aria-hidden="true">
      <rect width="3" height="2" fill="#AA151B" />
      <rect y="0.5" width="3" height="1" fill="#F1BF00" />
    </svg>
  )
}

function EuropeFlagIcon({ className }: { className?: string }) {
  const stars = Array.from({ length: 12 }, (_, i) => {
    const angle = (Math.PI / 180) * (-90 + i * 30)
    const x = 1.5 + 0.65 * Math.cos(angle)
    const y = 1 + 0.65 * Math.sin(angle)
    return { x, y }
  })

  return (
    <svg viewBox="0 0 3 2" className={className} aria-hidden="true">
      <rect width="3" height="2" fill="#003399" />
      {stars.map((star, i) => (
        <circle key={i} cx={star.x} cy={star.y} r="0.09" fill="#FFCC00" />
      ))}
    </svg>
  )
}

export async function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = mainNav(locale, dict)
  const [allCategories, counts, settings] = await Promise.all([
    getCategories(),
    countByCategory(),
    getSiteSettings(),
  ])
  // Aviso de vacaciones o cierre, desde "Ajustes del sitio" del CMS
  const notice = settings.footerNotice
  // Los vídeos viven en su sección: una categoría que solo los tenía queda vacía en Recursos.
  const categories = allCategories.filter(
    (c) => (counts[c.id]?.manual ?? 0) + (counts[c.id]?.tarjeta ?? 0) > 0
  )
  const year = new Date().getFullYear()

  const socials = [
    { href: EXTERNAL.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: EXTERNAL.youtube, label: 'YouTube', Icon: Youtube },
    { href: EXTERNAL.tiktok, label: 'TikTok', Icon: TikTokIcon },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-subtle">
      {/* Lamas decorativas del motivo de marca */}
      <div className="slats pointer-events-none absolute inset-x-0 top-0 h-40 opacity-60" aria-hidden="true" />

      <div className="container-page relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Marca */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              {dict.footer.tagline}
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-muted transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-500"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-fg-subtle">{dict.footer.social}</p>
          </div>

          {/* Navegación */}
          <nav aria-label={dict.footer.quickLinks}>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-fg">
              {dict.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-fg-muted transition-colors hover:text-brand-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categorías */}
          <nav aria-label={dict.footer.resources}>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-fg">
              {dict.footer.resources}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link
                    href={`${routes.recursos(locale)}?cat=${category.id}`}
                    className="text-sm text-fg-muted transition-colors hover:text-brand-500"
                  >
                    {category.name[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={routes.recursos(locale)}
                  className="text-sm font-semibold text-brand-500 transition-colors hover:text-brand-400"
                >
                  {dict.common.viewAll} →
                </Link>
              </li>
            </ul>
          </nav>

          {/* Newsletter */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-fg">
              {dict.newsletter.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">{dict.newsletter.subtitle}</p>
            <div className="mt-5">
              <NewsletterForm dict={dict} />
            </div>
          </div>
        </div>

        {notice.text[locale] && (
          <FooterNotice
            title={notice.title[locale]}
            text={notice.text[locale]}
            from={notice.from}
            until={notice.until}
          />
        )}

        {/* Sellos de confianza: origen, cumplimiento y nube. Banderas dibujadas
            en SVG, no emoji: en Windows los emoji de bandera muchas veces no
            se pintan como bandera y se ven como letras sueltas ("ES", "EU"). */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated/60 px-4 py-2 text-xs font-medium text-fg-muted">
            <SpainFlagIcon className="h-3 w-4 shrink-0 rounded-[2px]" />
            {dict.footer.trustSpain}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated/60 px-4 py-2 text-xs font-medium text-fg-muted">
            <EuropeFlagIcon className="h-3 w-4 shrink-0 rounded-[2px]" />
            {dict.footer.trustEurope}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated/60 px-4 py-2 text-xs font-medium text-fg-muted">
            <span aria-hidden="true" className="font-display font-bold tracking-tight text-[#FF9900]">
              aws
            </span>
            {dict.footer.trustAws}
          </span>
        </div>

        <SlatDivider className="my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-fg-subtle sm:flex-row sm:items-center">
          <p>
            © {year} IoT Fenster. {dict.footer.rights}
          </p>
          {/* Los textos legales son de este sitio, no del portal antiguo. */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href={routes.privacidad(locale)}
              className="transition-colors hover:text-brand-500"
            >
              {dict.footer.privacy}
            </Link>
            <Link
              href={routes.avisoLegal(locale)}
              className="transition-colors hover:text-brand-500"
            >
              {dict.footer.notice}
            </Link>
            <Link href={routes.cookies(locale)} className="transition-colors hover:text-brand-500">
              {dict.footer.cookies}
            </Link>
            <Link href={routes.garantia(locale)} className="transition-colors hover:text-brand-500">
              {dict.footer.warranty}
            </Link>
            <CookiePreferencesLink label={dict.footer.cookieSettings} />
          </div>
        </div>
      </div>
    </footer>
  )
}
