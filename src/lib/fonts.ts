import localFont from 'next/font/local'

/**
 * Las dos tipografías del sitio, servidas desde el propio proyecto.
 *
 * Antes se pedían a Google Fonts al compilar (next/font/google), y el build se
 * caía cuando Google devolvía los enlaces de las fuentes en un formato que
 * esta versión de Next no reconoce ("Cannot read properties of null (reading
 * '1')" en el loader). Pasaba según desde dónde se compilara, así que el
 * despliegue dependía de Google. Ahora no.
 *
 * Son las mismas fuentes variables de Google Fonts, subconjunto latin (cubre
 * español, inglés e italiano), en el rango de pesos que usa el sitio.
 */
export const leagueSpartan = localFont({
  src: '../fonts/league-spartan-latin.woff2',
  weight: '400 800',
  variable: '--font-league-spartan',
  display: 'swap',
})

export const montserrat = localFont({
  src: '../fonts/montserrat-latin.woff2',
  weight: '300 700',
  variable: '--font-montserrat',
  display: 'swap',
})
