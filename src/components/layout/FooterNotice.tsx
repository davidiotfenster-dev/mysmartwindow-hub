'use client'

import { useEffect, useState } from 'react'
import { CalendarDays } from 'lucide-react'

/** Hoy en el navegador de quien visita, como 'AAAA-MM-DD'. */
function today(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/**
 * Aviso discreto del pie: cierres por vacaciones, horarios especiales. El
 * texto y las fechas salen de "Ajustes del sitio" del CMS. La fecha se mira en
 * el navegador, como en lib/season: las páginas se sirven de caché y la del
 * servidor se quedaría fijada en el día en que se generó cada una. Empieza
 * oculto y se decide tras montar, para no romper la hidratación; al estar al
 * final de la página, aparecer un instante después no mueve nada a la vista.
 */
export function FooterNotice({
  title,
  text,
  from,
  until,
}: {
  title: string
  text: string
  from?: string
  until?: string
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const now = today()
    setVisible((!from || now >= from) && (!until || now <= until))
  }, [from, until])

  if (!visible) return null

  return (
    <aside
      aria-label={title || undefined}
      className="mt-12 flex items-start gap-3 rounded-2xl border border-line border-l-4 border-l-brand-500 bg-bg-elevated/60 px-4 py-3 text-sm leading-relaxed"
    >
      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
      <p className="text-fg-muted">
        {title && (
          <>
            <strong className="font-semibold text-fg">{title}</strong>
            {' — '}
          </>
        )}
        {text}
      </p>
    </aside>
  )
}
