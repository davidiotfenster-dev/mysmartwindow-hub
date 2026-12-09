import type { NewsPost } from '@/data/news'
import type { Device } from '@/data/taxonomy'
import { locales } from '@/i18n/config'

/**
 * Noticias relacionadas con una ficha o un manual, sin tener que marcarlas a
 * mano en el CMS: se deducen de lo que dice cada artículo.
 *
 * - Un dispositivo se reconoce por su nombre, escrito como sea ("C-WALL",
 *   "CWALL", "c wall"): se compara sin espacios, guiones ni mayúsculas.
 * - Un manual se reconoce porque el artículo enlaza a su ficha
 *   (/recursos/<id>), o porque habla del dispositivo al que pertenece.
 *
 * Gana lo más directo (enlace > título > texto) y, a igualdad, lo más reciente.
 */

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]/g, '')

// Nombres demasiado cortos o genéricos darían coincidencias falsas.
const MIN_NAME_LENGTH = 5

function deviceKey(device: Device | undefined): string | null {
  if (!device || device.id === 'general' || device.hidden) return null
  const key = normalize(device.name)
  return key.length >= MIN_NAME_LENGTH ? key : null
}

function allLocales(field: NewsPost['title']): string {
  return locales.map((l) => field[l] ?? '').join(' ')
}

function rank(scored: { post: NewsPost; score: number }[], limit: number): NewsPost[] {
  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.post.publishedAt.localeCompare(a.post.publishedAt))
    .slice(0, limit)
    .map((x) => x.post)
}

function deviceScore(post: NewsPost, key: string): number {
  if (normalize(allLocales(post.title)).includes(key)) return 2
  if (normalize(allLocales(post.body)).includes(key)) return 1
  return 0
}

export function newsForDevice(news: NewsPost[], device: Device, limit = 3): NewsPost[] {
  const key = deviceKey(device)
  if (!key) return []
  return rank(
    news.map((post) => ({ post, score: deviceScore(post, key) })),
    limit
  )
}

export function newsForResource(
  news: NewsPost[],
  resourceId: string,
  device: Device | undefined,
  limit = 2
): NewsPost[] {
  const link = new RegExp(`/recursos/${resourceId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z0-9-])`)
  const key = deviceKey(device)
  return rank(
    news.map((post) => ({
      post,
      score: link.test(allLocales(post.body)) ? 3 : key ? deviceScore(post, key) : 0,
    })),
    limit
  )
}
