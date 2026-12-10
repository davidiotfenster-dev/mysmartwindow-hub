'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Mail, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { trackEvent } from '@/lib/analytics'
import { withBasePath } from '@/lib/base-path'
import { readCookieChoice } from '@/lib/consent'
import {
  hideNewsletterPrompt,
  isNewsletterPromptHidden,
  isNewsletterSubscribed,
  markNewsletterSubscribed,
} from '@/lib/newsletter-storage'
import { cn } from '@/lib/utils'

export interface NewsletterPromptTexts {
  eyebrow: string
  title: string
  text: string
  points: string[]
  button: string
  placeholder: string
  finePrint: string
  privacy: string
  privacyHref: string
  dismiss: string
  close: string
  success: string
  error: string
}

type Status = 'idle' | 'loading' | 'ok' | 'error'

// Páginas donde no pinta nada: quien escribe o lee lo legal ya está a otra cosa.
const EXCLUDED = /\/(contacto|legal)(\/|$)/

/**
 * Invitación a la newsletter. Es un aviso pequeño en una esquina, no una
 * ventana que tape la página: no bloquea la lectura ni lo penaliza Google en
 * móvil. Sale cuando el visitante ya ha mostrado interés (lleva un rato o ha
 * bajado por la página), nunca a la vez que el aviso de cookies, y no insiste:
 * si lo cierra, desaparece unos días; si se suscribe, no vuelve.
 */
export function NewsletterPrompt({
  texts,
  delaySeconds,
  scrollPercent,
  daysHidden,
}: {
  texts: NewsletterPromptTexts
  delaySeconds: number
  scrollPercent: number
  daysHidden: number
}) {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const shownRef = useRef(false)
  const titleId = useId()
  const inputId = useId()

  const excluded = EXCLUDED.test(pathname ?? '')

  // Cuándo aparece: lo que llegue antes, el tiempo o el scroll. Solo una vez
  // por visita, y esperando a que el visitante haya respondido a las cookies.
  useEffect(() => {
    if (excluded || shownRef.current) return
    if (isNewsletterSubscribed() || isNewsletterPromptHidden()) return

    let cancelled = false
    let waitingCookies: ReturnType<typeof setInterval> | undefined

    const show = () => {
      if (cancelled || shownRef.current) return
      const reveal = () => {
        if (cancelled || shownRef.current) return
        shownRef.current = true
        setVisible(true)
        trackEvent('newsletter_prompt_view')
      }
      if (readCookieChoice()) return reveal()
      // El aviso de cookies sigue abierto: se espera a que conteste.
      waitingCookies ??= setInterval(() => {
        if (readCookieChoice()) {
          clearInterval(waitingCookies)
          setTimeout(reveal, 1500)
        }
      }, 1000)
    }

    const timer = setTimeout(show, Math.max(0, delaySeconds) * 1000)

    const onScroll = () => {
      if (scrollPercent <= 0) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && (window.scrollY / max) * 100 >= scrollPercent) show()
    }
    if (scrollPercent > 0) window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelled = true
      clearTimeout(timer)
      if (waitingCookies) clearInterval(waitingCookies)
      window.removeEventListener('scroll', onScroll)
    }
  }, [excluded, delaySeconds, scrollPercent])

  const dismiss = useCallback(() => {
    setVisible(false)
    if (status !== 'ok') {
      hideNewsletterPrompt(daysHidden)
      trackEvent('newsletter_prompt_dismiss')
    }
  }, [daysHidden, status])

  // Escape lo cierra, como cualquier aviso.
  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && dismiss()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, dismiss])

  // Tras suscribirse, se despide solo al cabo de unos segundos.
  useEffect(() => {
    if (status !== 'ok') return
    const t = setTimeout(() => setVisible(false), 6000)
    return () => clearTimeout(t)
  }, [status])

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch(withBasePath('/api/newsletter'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('bad response')
      setStatus('ok')
      markNewsletterSubscribed()
      trackEvent('sign_up', { method: 'newsletter_prompt' })
    } catch {
      setStatus('error')
    }
  }

  if (excluded) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="fixed inset-x-3 bottom-3 z-90 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[24rem]"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Fondo opaco, no "glass": encima del pie oscuro se transparentaban
              los iconos y el texto de detrás. */}
          <div className="relative overflow-hidden rounded-3xl border border-line bg-bg-elevated p-5 shadow-2xl sm:p-6">
            {/* Brillo de marca de fondo */}
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/20 blur-3xl"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={dismiss}
              aria-label={texts.close}
              className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-fg-subtle transition-colors hover:bg-bg-subtle hover:text-fg"
            >
              <X className="h-4 w-4" />
            </button>

            {status === 'ok' ? (
              <div className="relative flex items-start gap-3 pr-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <Check className="h-5 w-5" />
                </span>
                <p id={titleId} className="pt-1 text-[0.92rem] font-semibold leading-snug" role="status">
                  {texts.success}
                </p>
              </div>
            ) : (
              <div className="relative">
                <p className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-brand-500">
                  <Sparkles className="h-3.5 w-3.5" />
                  {texts.eyebrow}
                </p>
                <h2 id={titleId} className="mt-2 pr-6 font-display text-[1.3rem] font-bold leading-tight">
                  {texts.title}
                </h2>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-fg-muted">{texts.text}</p>

                {texts.points.length > 0 && (
                  <ul className="mt-3.5 space-y-1.5">
                    {texts.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[0.84rem] leading-snug">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2">
                  <label className="sr-only" htmlFor={inputId}>
                    {texts.placeholder}
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle" />
                    <input
                      id={inputId}
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (status === 'error') setStatus('idle')
                      }}
                      placeholder={texts.placeholder}
                      className="h-11 w-full rounded-full border border-line bg-bg/60 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-fg-subtle focus:border-brand-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className={cn(
                      'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-400',
                      status === 'loading' && 'opacity-70'
                    )}
                  >
                    {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
                    {texts.button}
                  </button>
                </form>

                {status === 'error' && (
                  <p className="mt-2 text-[0.78rem] text-red-500" role="status">
                    {texts.error}
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-[0.72rem] leading-snug text-fg-subtle">
                    {texts.finePrint}{' '}
                    <Link href={texts.privacyHref} className="underline underline-offset-2 hover:text-fg">
                      {texts.privacy}
                    </Link>
                  </p>
                  <button
                    type="button"
                    onClick={dismiss}
                    className="shrink-0 text-[0.76rem] font-semibold text-fg-muted transition-colors hover:text-fg"
                  >
                    {texts.dismiss}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
