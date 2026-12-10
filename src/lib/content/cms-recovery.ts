/**
 * Cuando una página se genera sin poder leer el CMS, sale con los datos de
 * respaldo de src/data (noticias viejas, PDF antiguos...) y Next la guarda en
 * caché hasta una hora. Pasaba en cada despliegue: la web arrancaba antes que
 * el CMS y la portada se quedaba con las noticias de respaldo.
 *
 * Aquí la web se cura sola: en cuanto una lectura del CMS falla, vigila su
 * salud cada pocos segundos y, cuando vuelve, se pide a sí misma vaciar la
 * caché (la misma ruta que el webhook del CMS). Las páginas se regeneran ya
 * con los datos buenos en la siguiente visita.
 *
 * Solo en el servidor en producción y con CMS configurado: al compilar no hay
 * CMS (STRAPI_URL vacío) y nunca se llega aquí.
 */

const CHECK_EVERY_MS = 20_000
// Si el CMS no vuelve en este tiempo se deja de vigilar; el siguiente fallo
// de lectura vuelve a empezar.
const GIVE_UP_AFTER_MS = 30 * 60_000

// Freno: como mucho un vaciado cada 10 minutos. Si un fallo fuera permanente
// (una ruta del CMS que siempre da 500), sin esto se vaciaría la caché en
// bucle: fallo, vigilar, CMS sano, vaciar, regenerar, fallo...
const MIN_MS_BETWEEN_PURGES = 10 * 60_000

type RecoveryState = { watching: boolean; lastPurgeAt: number }

const state: RecoveryState = ((globalThis as { __mswCmsRecovery?: RecoveryState }).__mswCmsRecovery ??= {
  watching: false,
  lastPurgeAt: 0,
})

async function cmsIsHealthy(baseUrl: string): Promise<boolean> {
  try {
    const res = await fetch(`${baseUrl}/_health`, { cache: 'no-store', signal: AbortSignal.timeout(5_000) })
    // Leer el cuerpo siempre: una respuesta sin consumir deja la conexión a medias.
    await res.arrayBuffer().catch(() => undefined)
    return res.ok
  } catch {
    return false
  }
}

async function purgeOwnCache(): Promise<void> {
  const port = process.env.PORT || '3000'
  const secret = process.env.REVALIDATE_SECRET
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/youtube`, {
      method: 'POST',
      headers: secret ? { 'x-revalidate-secret': secret } : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
    await res.arrayBuffer().catch(() => undefined)
    console.info(`[cms] el CMS ha vuelto: caché vaciada (HTTP ${res.status})`)
  } catch (err) {
    console.warn('[cms] el CMS ha vuelto pero no se pudo vaciar la caché:', (err as Error).message)
  }
}

/** Avisa de que una lectura del CMS ha fallado y se ha usado el respaldo. */
export function noteCmsUnavailable(): void {
  const baseUrl = process.env.STRAPI_URL
  if (!baseUrl || process.env.NODE_ENV !== 'production' || typeof window !== 'undefined') return
  if (state.watching) return
  if (Date.now() - state.lastPurgeAt < MIN_MS_BETWEEN_PURGES) return
  state.watching = true

  const startedAt = Date.now()
  console.warn('[cms] lectura fallida: se vigila el CMS para vaciar la caché cuando vuelva')

  const timer = setInterval(async () => {
    if (await cmsIsHealthy(baseUrl)) {
      clearInterval(timer)
      // Margen para que termine de arrancar del todo tras pasar el chequeo
      await new Promise((r) => setTimeout(r, 5_000))
      state.lastPurgeAt = Date.now()
      await purgeOwnCache()
      state.watching = false
    } else if (Date.now() - startedAt > GIVE_UP_AFTER_MS) {
      clearInterval(timer)
      state.watching = false
      console.warn('[cms] el CMS sigue sin responder; se deja de vigilar hasta el próximo fallo')
    }
  }, CHECK_EVERY_MS)
  // No retener el proceso solo por este temporizador
  timer.unref?.()
}
