'use client'

import { useEffect, useState } from 'react'

/** Navidad en la web: del 1 de diciembre al 6 de enero (Reyes), los dos incluidos. */
export function isChristmas(date: Date): boolean {
  const month = date.getMonth()
  return month === 11 || (month === 0 && date.getDate() <= 6)
}

/**
 * Si es Navidad para el visitante. La fecha se mira en el navegador: las páginas
 * se sirven de caché y la del servidor se quedaría fijada en el día en que se
 * generó cada una. Empieza en `false` y cambia tras montar, para no romper la
 * hidratación. Lo usan el gorro de Pulsarito y los copos de la portada: los
 * detalles navideños se ponen y se quitan solos.
 */
export function useChristmas(): boolean {
  const [christmas, setChristmas] = useState(false)
  useEffect(() => setChristmas(isChristmas(new Date())), [])
  return christmas
}
