/**
 * Lo que recuerda el navegador sobre la newsletter, para no insistir:
 * - si ya se ha suscrito (desde el aviso o desde el pie), no vuelve a salir;
 * - si cerró el aviso, no sale hasta la fecha guardada.
 *
 * Es una preferencia del propio visitante, igual que la elección de cookies.
 * Si el navegador no deja guardar (modo privado), simplemente no se recuerda.
 */

const SUBSCRIBED_KEY = 'msw-newsletter-subscribed'
const HIDDEN_UNTIL_KEY = 'msw-newsletter-prompt-hidden-until'

export function markNewsletterSubscribed(): void {
  try {
    localStorage.setItem(SUBSCRIBED_KEY, '1')
  } catch {
    /* sin persistencia */
  }
}

export function isNewsletterSubscribed(): boolean {
  try {
    return localStorage.getItem(SUBSCRIBED_KEY) === '1'
  } catch {
    return false
  }
}

export function hideNewsletterPrompt(days: number): void {
  try {
    localStorage.setItem(HIDDEN_UNTIL_KEY, String(Date.now() + days * 86_400_000))
  } catch {
    /* sin persistencia */
  }
}

export function isNewsletterPromptHidden(): boolean {
  try {
    const until = Number(localStorage.getItem(HIDDEN_UNTIL_KEY))
    return Number.isFinite(until) && until > Date.now()
  } catch {
    return false
  }
}
