import { useEffect, useState } from 'react'
import { projectHref } from '@/content/empreendimentos'
import { fetchHomeHeroProjectSlug } from '@/content/empreendimentosSanity'
import { imageSrcSet, sanityImageUrl } from '@/components/ui/Photo'
import { TextLink } from '@/components/ui/TextLink'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { useEmpreendimentos } from '@/features/empreendimentos/useEmpreendimentos'
import { t } from '@/features/i18n'

export function FeaturedProject() {
  const { projects } = useEmpreendimentos()
  const [homeHeroProjectSlug, setHomeHeroProjectSlug] = useState<string>()

  useEffect(() => {
    let active = true
    fetchHomeHeroProjectSlug()
      .then((slug) => {
        if (active) setHomeHeroProjectSlug(slug)
      })
      .catch((error: unknown) => {
        console.error('Failed to load the home highlight from Sanity.', error)
      })
    return () => { active = false }
  }, [])

  const featured = projects.find((project) => project.slug === (homeHeroProjectSlug ?? 'ares-aquarius'))
  if (!featured) return null
  const banner = featured.heroDesktop ?? featured.cover

  return (
    <section data-reveal className="frame-x mx-auto max-w-[1600px] py-24 md:py-40">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-wine">{t('homeFeaturedProject')}</p>
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 data-ai-translate className="text-4xl md:text-7xl">{featured.name}</h2>
        <p data-ai-translate className="max-w-sm text-muted">{featured.summary}</p>
      </div>
      <picture className={`mt-10 block overflow-hidden bg-surface max-md:landscape:aspect-[21/9] md:aspect-[21/9] ${featured.heroMobile ? 'aspect-[9/16]' : 'aspect-[4/5]'}`}>
        {featured.heroMobile && <source media="(max-width: 767px) and (orientation: portrait)" srcSet={imageSrcSet(featured.heroMobile.src) ?? featured.heroMobile.src} sizes="100vw" />}
        <img data-ai-translate src={sanityImageUrl(banner.src, 1200)} srcSet={imageSrcSet(banner.src)} sizes="100vw" alt={banner.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </picture>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <TextLink to={projectHref(featured)}>{t('knowTheProject')}</TextLink>
        <ButtonLink to={`/contato?empreendimento=${featured.slug}`} variant="ghost">{t('iAmInterested')}</ButtonLink>
      </div>
    </section>
  )
}
