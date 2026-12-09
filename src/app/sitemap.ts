import type { MetadataRoute } from 'next'
import { locales, localeMeta, type Locale } from '@/i18n/config'
import { getLegalPages, getNews, getResources, getVisibleDevices } from '@/lib/content'
import { SITE_URL } from '@/lib/seo'

/**
 * Se genera en cada petición, nunca al compilar. La imagen de Docker se
 * compila sin CMS, y sin esto el sitemap se quedaba para siempre con los datos
 * de respaldo de src/data: faltaban las noticias, recursos y fichas creadas en
 * el CMS. No cuesta nada: las consultas al CMS siguen en la cache de datos
 * (una hora, etiqueta `cms`), así que esto solo rehace el XML.
 */
export const dynamic = 'force-dynamic'

const staticPaths = [
  '',
  '/recursos',
  '/videos',
  '/dispositivos',
  '/ingenieria',
  '/ingenieria/equipo',
  '/ingenieria/consultoria',
  '/mysmartwindow',
  '/domotica-para-cerramientos',
  '/ecosistemas',
  '/distribuidores',
  '/noticias',
  '/soporte',
  '/contacto',
]

/**
 * Cada entrada declara sus equivalentes en los otros idiomas, más el
 * `x-default` que le dice al buscador qué versión servir cuando el idioma del
 * visitante no es ninguno de los tres.
 */
function withAlternates(path: string) {
  return {
    languages: {
      ...Object.fromEntries(
        locales.flatMap((l) => [
          [localeMeta[l].htmlLang, `${SITE_URL}/${l}${path}`],
          [l, `${SITE_URL}/${l}${path}`],
        ])
      ),
      'x-default': `${SITE_URL}/es${path}`,
    },
  }
}

function entry(
  locale: Locale,
  path: string,
  priority: number,
  changeFrequency: 'weekly' | 'monthly' | 'yearly',
  // Sin fecha conocida no se declara ninguna: poner `new Date()` marcaba todo
  // el sitio como modificado hoy en cada regeneracion, que es una senal falsa.
  lastModified?: Date
) {
  return {
    url: `${SITE_URL}/${locale}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
    alternates: withAlternates(path),
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [resources, visibleDevices, news, legalPages] = await Promise.all([
    getResources(),
    getVisibleDevices(),
    getNews(),
    getLegalPages(),
  ])

  const pages = locales.flatMap((locale) =>
    staticPaths.map((path) =>
      entry(
        locale,
        path,
        path === '' ? 1 : path === '/recursos' ? 0.9 : 0.7,
        path === '' || path === '/recursos' || path === '/videos' ? 'weekly' : 'monthly'
      )
    )
  )

  // Las fichas de recurso: el grueso del valor SEO del sitio
  const resourcePages = locales.flatMap((locale) =>
    resources.map((r) =>
      entry(
        locale,
        `/recursos/${r.id}`,
        r.featured ? 0.8 : 0.6,
        'monthly',
        r.updated ? new Date(r.updated) : undefined
      )
    )
  )

  const devicePages = locales.flatMap((locale) =>
    visibleDevices.map((d) => entry(locale, `/dispositivos/${d.id}`, 0.8, 'monthly'))
  )

  const posts = locales.flatMap((locale) =>
    news.map((post) =>
      entry(locale, `/noticias/${post.slug}`, 0.6, 'yearly', new Date(post.publishedAt))
    )
  )

  // Indexables pero con la prioridad mas baja: son paginas de referencia,
  // no contenido por el que queramos competir.
  const legal = locales.flatMap((locale) =>
    legalPages.map((page) =>
      entry(locale, `/legal/${page.id}`, 0.3, 'yearly', new Date(page.lastUpdated))
    )
  )

  return [...pages, ...resourcePages, ...devicePages, ...posts, ...legal]
}
