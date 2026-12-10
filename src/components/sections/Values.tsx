import Link from 'next/link'
import { BadgeCheck, Hand, Headset } from 'lucide-react'

import { Section, SectionHeading } from '@/components/ui/primitives'
import { Stagger, StaggerItem } from '@/components/ui/motion'
import { AccentCard, ColorIcon, type Tone } from '@/components/ui/lively'
import { routes } from '@/lib/navigation'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'

export function Values({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = [
    { Icon: BadgeCheck, tone: 'copper', data: dict.values.warranty, href: routes.garantia(locale) },
    { Icon: Hand, tone: 'brand', data: dict.values.usability, href: undefined },
    { Icon: Headset, tone: 'mint', data: dict.values.support, href: undefined },
  ] satisfies { Icon: typeof Hand; tone: Tone; data: { title: string; description: string }; href: string | undefined }[]

  return (
    <Section id="valores">
      <SectionHeading eyebrow={dict.values.eyebrow} title={dict.values.title} align="center" />

      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map(({ Icon, tone, data, href }) => {
          const content = (
            <AccentCard tone={tone} className="items-center p-8 text-center">
              <div className="flex flex-col items-center">
                <ColorIcon tone={tone} size="lg">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </ColorIcon>
                <h3 className="mt-6 font-display text-xl font-bold">{data.title}</h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-fg-muted">{data.description}</p>
              </div>
            </AccentCard>
          )

          return (
            <StaggerItem key={data.title} className="h-full">
              {href ? (
                <Link href={href} className="block h-full">
                  {content}
                </Link>
              ) : (
                content
              )}
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
