import type { NextConfig } from 'next'

/**
 * Prefijo de ruta, sólo si el sitio NO vive en la raíz del dominio.
 * Ejemplo: NEXT_PUBLIC_BASE_PATH=/manuales para iotfenster.com/manuales
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') || ''

// Las imágenes del CMS no necesitan estar aquí: se sirven desde nuestro propio
// dominio a través de `src/app/api/media`.

const nextConfig: NextConfig = {
  reactStrictMode: true,

  /**
   * Next quita por su cuenta la barra final (/x/ -> /x) antes de que el
   * middleware vea la peticion. Se desactiva para que /app-datadeletion/ se
   * pueda servir tal cual esta registrada en las tiendas de apps; el resto de
   * rutas conserva ese mismo redireccionamiento, hecho a mano en el middleware.
   */
  skipTrailingSlashRedirect: true,

  /**
   * Salida autocontenida: genera .next/standalone con su propio server.js y
   * sólo las dependencias que realmente se usan. Es lo que permite llevar el
   * sitio a un servidor de empresa sin copiar node_modules entero, y funciona
   * igual en Linux, en Windows y dentro de Docker.
   */
  output: 'standalone',

  ...(basePath ? { basePath } : {}),

  images: {
    // Las fotos que suben al CMS vienen del móvil o de la cámara, a varios
    // megas. Next las reescala al tamaño que pide cada hueco y las reparte en
    // estos formatos, que pesan la mitad que un JPEG: quien sube no tiene que
    // acordarse de optimizar nada.
    formats: ['image/avif', 'image/webp'],
    // Cuánto vale una imagen ya reescalada, en segundos (31 días). Por defecto
    // es 1 minuto para las de `public/`: pasado ese minuto el navegador volvía
    // a pedirlas y el servidor a recodificarlas, que en AVIF cuesta 1-2 s por
    // imagen. Las del CMS no dependen de esto (su URL lleva un hash). Si se
    // sustituye una foto de `public/` y tiene que verse ya, cámbiale el nombre.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'i1.ytimg.com' },
      { protocol: 'https', hostname: 'i2.ytimg.com' },
      { protocol: 'https', hostname: 'i3.ytimg.com' },
      { protocol: 'https', hostname: 'i4.ytimg.com' },
      { protocol: 'https', hostname: 'i9.ytimg.com' },
      { protocol: 'https', hostname: 'yt3.ggpht.com' },
      { protocol: 'https', hostname: 'www.iotfenster.com' },
    ],
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // El sitio no pide camara, microfono ni ubicacion. Declararlo cierra
          // la puerta a que lo haga nada incrustado en la pagina.
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ]
  },
}

export default nextConfig
