import { ArrowUpRight } from 'lucide-react'

import { NewsCard } from '@/components/news/NewsCard'
import { Section, SectionHeading, ButtonLink } from '@/components/ui/primitives'
import { Stagger, StaggerItem } from '@/components/ui/motion'
import { getNews } from '@/lib/content'
import { routes } from '@/lib/navigation'
import type { Dictionary } from '@/i18n'
import type { Locale } from '@/i18n/config'

export async function NewsTeaser({
  locale,
  dict,
  limit = 3,
}: {
  locale: Locale
  dict: Dictionary
  limit?: number
}) {
  const news = await getNews()
  const posts = news.slice(0, limit)
  if (posts.length === 0) return null

  return (
    <Section id="noticias">
      <SectionHeading
        eyebrow={dict.news.eyebrow}
        title={dict.news.title}
        subtitle={dict.news.subtitle}
        action={
          <ButtonLink href={routes.noticias(locale)} variant="outline" size="sm">
            {dict.common.viewAll}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </ButtonLink>
        }
      />

      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <StaggerItem key={post.slug} className="h-full">
            <NewsCard post={post} locale={locale} dict={dict} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
