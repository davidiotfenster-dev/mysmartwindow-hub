/**
 * Teléfono que deja la gente en el formulario de contacto. Se acepta como lo
 * escriban ("660 80 43 91", "+34 660804391", "(+39) 06-1234-5678"...): solo se
 * comprueba que sean cifras con separadores normales y una cantidad de cifras
 * con sentido (de 7 a 15, el máximo internacional). Lo usan el formulario y la
 * ruta /api/contacto, para que los dos digan lo mismo.
 */
export const PHONE_MAX_LENGTH = 40

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > PHONE_MAX_LENGTH) return false
  if (!/^\+?[\d\s().\-/]+$/.test(trimmed)) return false
  const digits = trimmed.replace(/\D/g, '').length
  return digits >= 7 && digits <= 15
}

/** El teléfono es obligatorio en Soporte técnico: por una incidencia suele hacer falta llamar. */
export const phoneRequired = (subject: string) => subject === 'support'
