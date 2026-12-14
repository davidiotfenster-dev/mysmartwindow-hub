import { cache } from 'react'

import type { Locale } from '@/i18n/config'
import { fetchSingleAllLocales, pickLocalized, seoOverrideLocalized, type SeoOverrideRaw } from './strapi-client'

export type SiteSeo = Partial<Record<Locale, SeoOverrideRaw>>

export interface SiteSettings {
  siteName: string
  organizationDescription: Record<Locale, string>
  /** Correo para consultas comerciales (precios, catalogo, disponibilidad). */
  salesEmail?: string
  /** Correo para soporte tecnico e incidencias sobre un dispositivo ya instalado. */
  supportEmail?: string
  contactPhone?: string
  /**
   * Numero de WhatsApp Business, solo digitos y prefijo de pais (ej. 34600111222).
   * Es el mismo numero para comercial y soporte; se diferencian por el mensaje
   * precargado de cada uno.
   */
  whatsappNumber?: string
  salesWhatsappMessage: Record<Locale, string>
  supportWhatsappMessage: Record<Locale, string>
  socialLinks: { label: string; url: string }[]
  seo: SiteSeo
  newsletterPrompt: NewsletterPromptSettings
  footerNotice: FooterNoticeSettings
}

/**
 * Aviso discreto en el pie (cierres por vacaciones, horarios especiales). Sin
 * texto en un idioma, ese idioma no lo muestra. Las fechas son 'AAAA-MM-DD' y
 * se comparan en el navegador: las páginas se sirven de caché.
 */
export interface FooterNoticeSettings {
  title: Record<Locale, string>
  text: Record<Locale, string>
  /** Primer día en que se ve; vacío = desde ya. */
  from?: string
  /** Último día en que se ve; vacío = sin fin. */
  until?: string
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function dateOrUndefined(value: unknown): string | undefined {
  return typeof value === 'string' && DATE_RE.test(value) ? value : undefined
}

/**
 * Aviso que invita a suscribirse a la newsletter. Todo se ajusta desde
 * "Ajustes del sitio" del CMS; un texto vacío usa el del diccionario.
 */
export interface NewsletterPromptSettings {
  enabled: boolean
  /** Segundos en la página antes de mostrarlo. */
  delaySeconds: number
  /** O antes, si baja este porcentaje de la página (0 = no cuenta). */
  scrollPercent: number
  /** Días que no vuelve a salir si el visitante lo cierra. */
  daysHidden: number
  title: Record<Locale, string>
  text: Record<Locale, string>
  /** Ventajas, una por línea. */
  points: Record<Locale, string>
  button: Record<Locale, string>
}

const NUMBER_DEFAULTS = { delaySeconds: 25, scrollPercent: 40, daysHidden: 30 }

function numberOr(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : Number.NaN
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback
}

const EMPTY_TEXT: Record<Locale, string> = { es: '', en: '', it: '' }

/**
 * Como pickLocalized, pero sin tomar prestado el texto de otro idioma: si en
 * el CMS solo se rellena el español, el aviso en inglés e italiano sigue con
 * los textos del diccionario en vez de salir en español.
 */
function ownLocalized(
  bucket: Partial<Record<Locale, Record<string, unknown>>>,
  field: string
): Record<Locale, string> {
  const read = (l: Locale) => {
    const v = bucket[l]?.[field]
    return typeof v === 'string' ? v.trim() : ''
  }
  return { es: read('es'), en: read('en'), it: read('it') }
}

/**
 * Ajustes globales del sitio. Si el CMS no responde o el editor no ha
 * rellenado nada todavia, se usa esta descripcion por defecto -la misma que
 * llevaba `organizationSchema()` en `src/lib/seo.ts` antes de que existiera
 * el CMS-.
 */
const FALLBACK: SiteSettings = {
  siteName: 'MySmartWindow',
  organizationDescription: {
    es: 'Ingeniería electrónica e IoT para fabricantes de cerramientos: domótica para ventanas, puertas, persianas y toldos.',
    en: 'Electronic and IoT engineering for enclosure manufacturers: home automation for windows, doors, blinds and awnings.',
    it: 'Ingegneria elettronica e IoT per i produttori di chiusure: domotica per finestre, porte, tapparelle e tende da sole.',
  },
  salesEmail: 'info@iotfenster.com',
  supportEmail: 'soporte@iotfenster.com',
  salesWhatsappMessage: {
    es: 'Hola, me gustaría información sobre precios y disponibilidad de MySmartWindow.',
    en: 'Hi, I would like information about MySmartWindow pricing and availability.',
    it: 'Ciao, vorrei informazioni su prezzi e disponibilità di MySmartWindow.',
  },
  supportWhatsappMessage: {
    es: 'Hola, tengo una incidencia con mi cerramiento MySmartWindow.',
    en: 'Hi, I have an issue with my MySmartWindow enclosure.',
    it: 'Ciao, ho un problema con la mia chiusura MySmartWindow.',
  },
  socialLinks: [],
  seo: {},
  newsletterPrompt: {
    enabled: true,
    ...NUMBER_DEFAULTS,
    title: EMPTY_TEXT,
    text: EMPTY_TEXT,
    points: EMPTY_TEXT,
    button: EMPTY_TEXT,
  },
  footerNotice: { title: EMPTY_TEXT, text: EMPTY_TEXT },
}

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const byLocale = await fetchSingleAllLocales('/api/site-setting', 'socialLinks,seo.ogImage')
  if (!byLocale) return FALLBACK

  const base = byLocale.es ?? byLocale.en ?? byLocale.it
  if (!base) return FALLBACK

  const salesWhatsappMessage = pickLocalized(byLocale, 'salesWhatsappMessage')
  const supportWhatsappMessage = pickLocalized(byLocale, 'supportWhatsappMessage')

  return {
    siteName: (base.siteName as string) || FALLBACK.siteName,
    organizationDescription: pickLocalized(byLocale, 'organizationDescription'),
    salesEmail: (base.salesEmail as string) || FALLBACK.salesEmail,
    supportEmail: (base.supportEmail as string) || FALLBACK.supportEmail,
    contactPhone: (base.contactPhone as string) || undefined,
    whatsappNumber: (base.whatsappNumber as string) || undefined,
    salesWhatsappMessage: {
      es: salesWhatsappMessage.es || FALLBACK.salesWhatsappMessage.es,
      en: salesWhatsappMessage.en || FALLBACK.salesWhatsappMessage.en,
      it: salesWhatsappMessage.it || FALLBACK.salesWhatsappMessage.it,
    },
    supportWhatsappMessage: {
      es: supportWhatsappMessage.es || FALLBACK.supportWhatsappMessage.es,
      en: supportWhatsappMessage.en || FALLBACK.supportWhatsappMessage.en,
      it: supportWhatsappMessage.it || FALLBACK.supportWhatsappMessage.it,
    },
    socialLinks: Array.isArray(base.socialLinks)
      ? (base.socialLinks as { label: string; url: string }[])
      : [],
    seo: seoOverrideLocalized(byLocale),
    newsletterPrompt: {
      // Sin tocar en el CMS (campo vacío) está activado: solo lo apaga un "false".
      enabled: base.newsletterPromptEnabled !== false,
      delaySeconds: numberOr(base.newsletterPromptDelaySeconds, NUMBER_DEFAULTS.delaySeconds, 0, 600),
      scrollPercent: numberOr(base.newsletterPromptScrollPercent, NUMBER_DEFAULTS.scrollPercent, 0, 100),
      daysHidden: numberOr(base.newsletterPromptDaysHidden, NUMBER_DEFAULTS.daysHidden, 1, 365),
      title: ownLocalized(byLocale, 'newsletterPromptTitle'),
      text: ownLocalized(byLocale, 'newsletterPromptText'),
      points: ownLocalized(byLocale, 'newsletterPromptPoints'),
      button: ownLocalized(byLocale, 'newsletterPromptButton'),
    },
    footerNotice: {
      title: ownLocalized(byLocale, 'footerNoticeTitle'),
      text: ownLocalized(byLocale, 'footerNoticeText'),
      from: dateOrUndefined(base.footerNoticeFrom),
      until: dateOrUndefined(base.footerNoticeUntil),
    },
  }
})
