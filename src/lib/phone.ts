/**
 * Teléfono de contacto tal como llega del CMS ("660804391", "+34 660 80 43 91",
 * "0034660804391"...) convertido en lo que necesita la web: el enlace `tel:` en
 * formato internacional y el número legible. Sin prefijo de país se entiende
 * que es un número español.
 */
export interface Phone {
  /** Para el href: `tel:+34660804391`. */
  href: string
  /** Para leerlo: `+34 660 80 43 91`. */
  display: string
}

export function formatPhone(raw: string | undefined): Phone | undefined {
  const trimmed = raw?.trim()
  if (!trimmed) return undefined

  let digits = trimmed.replace(/\D/g, '')
  if (trimmed.startsWith('00')) digits = digits.slice(2)
  else if (!trimmed.startsWith('+') && digits.length === 9) digits = `34${digits}`
  if (digits.length < 8) return undefined

  const href = `tel:+${digits}`
  const spanish = digits.match(/^34(\d{3})(\d{2})(\d{2})(\d{2})$/)
  const display = spanish ? `+34 ${spanish.slice(1).join(' ')}` : `+${digits}`
  return { href, display }
}
