import { useEffect, useState } from 'react'
import { projectHref, type Photo } from '@/content/empreendimentos'
import { orderEmpreendimentos } from '@/content/orderEmpreendimentos'
import { imageSrcSet, sanityImageUrl } from '@/components/ui/Photo'
import { ImageHoverLink } from '@/components/ui/ImageHoverLink'
import { useEmpreendimentos } from '@/features/empreendimentos/useEmpreendimentos'
import { t } from '@/features/i18n'

const INTERVAL = 4000

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

export function HeroCarousel({
  compact = false,
  title,
  description,
  cover,
}: {
  compact?: boolean
  title?: string
  description?: string
  cover?: Photo
}) {
  const { projects, loading, error } = useEmpreendimentos()
  const slides = !compact && (loading || error) ? [] : orderEmpreendimentos(projects, 'status').slice(0, 3)
  const [loadedHero, setLoadedHero] = useState('')
  const [failedHero, setFailedHero] = useState('')
  const unavailable = !compact && (error || (slides.length > 0 && failedHero === slides[0].slug))
  const pending = !compact && !unavailable && (loading || (slides.length > 0 && loadedHero !== slides[0].slug))
  const [active, setActive] = useState(0)
  const [hovering, setHovering] = useState(false)
  const reduced = usePrefersReducedMotion()
  const autoplay = !compact && !pending && !unavailable && !reduced && !hovering && slides.length > 1
  const activeIndex = slides.length ? active % slides.length : 0
  const slideOrder = slides.map(({ slug }) => slug).join('|')
  const current = slides[activeIndex]
  const imageSlides = compact
    ? cover ? [{ slug: 'catalogo', name: title ?? t('developments'), cover, heroDesktop: undefined, heroMobile: undefined }] : slides.slice(0, 1)
    : slides

  useEffect(() => {
    setActive(0)
  }, [slideOrder])

  useEffect(() => {
    if (!autoplay) return
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL)
    return () => clearInterval(t)
  }, [autoplay, active, slides.length])

  return (
    <section
      data-home-hero={!compact ? '' : undefined}
      aria-roledescription={compact ? undefined : t('carousel')}
      aria-label={compact ? title ?? t('developments') : t('homeHeroProjects')}
      aria-busy={pending}
      className="frame-x mx-auto max-w-[1600px] bg-page pb-0"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div className={`on-dark relative overflow-hidden bg-ink text-white ${compact ? 'h-[clamp(20rem,calc((100svh-6rem)/2),35rem)]' : 'hero-height'}`}>
        {(!loading || compact) && imageSlides.map((s, i) => (
          <div
            key={s.slug}
            role="group"
            aria-roledescription={t('slide')}
            aria-label={`${i + 1} ${t('of')} ${imageSlides.length}: ${s.name}`}
            aria-hidden={pending || unavailable || i !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${i === activeIndex && !pending && !unavailable ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <picture className="absolute inset-0 block h-full w-full">
              {s.heroMobile && <source media="(max-width: 767px) and (orientation: portrait)" srcSet={imageSrcSet(s.heroMobile.src) ?? s.heroMobile.src} sizes="100vw" />}
              <img data-ai-translate src={sanityImageUrl((s.heroDesktop ?? s.cover).src, 1600)} srcSet={imageSrcSet((s.heroDesktop ?? s.cover).src)} sizes="100vw" alt={(s.heroDesktop ?? s.cover).alt} className={`h-full w-full object-cover ${compact ? 'brightness-[.72]' : ''}`} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} decoding="async" onLoad={i === 0 ? () => setLoadedHero(s.slug) : undefined} onError={i === 0 ? () => setFailedHero(s.slug) : undefined} />
            </picture>
          </div>
        ))}
        {compact && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />}

        {!compact && !pending && !unavailable && current && (
          <div className="absolute inset-0">
            <ImageHoverLink
              key={current.slug}
              to={projectHref(current)}
              ariaLabel={`${t('viewMoreAbout')} ${current.name}`}
              className="h-full w-full focus-visible:-outline-offset-4"
            >
              <span className="sr-only">{t('viewMoreAbout')} {current.name}</span>
            </ImageHoverLink>
          </div>
        )}

        <div className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col md:flex-row md:items-end md:justify-between ${compact ? 'gap-3 p-5 md:gap-5 md:p-8' : 'gap-3 p-4 md:gap-6 md:p-10'}`}>
          {/* Controles: acima do texto no celular, à direita no desktop */}
          {!compact && !pending && !unavailable && <div className="order-first flex items-center gap-4 md:order-last md:ml-auto md:flex-col md:items-end md:gap-5">
            <ul className="pointer-events-auto flex flex-col items-start gap-1 md:items-end md:gap-2">
              {slides.map((s, i) => (
                <li key={s.slug}>
                  <button
                    type="button"
                    aria-current={i === activeIndex}
                    onClick={() => setActive(i)}
                    className={`min-h-11 cursor-pointer border-b py-1 text-[10px] uppercase tracking-[0.12em] text-white transition-opacity md:py-2 md:text-sm md:tracking-[0.16em] ${i === activeIndex ? 'border-white opacity-100' : 'border-transparent opacity-85 hover:opacity-100 focus-visible:opacity-100 md:opacity-30 md:hover:opacity-70 md:focus-visible:opacity-100'}`}
                  >
                    <span data-ai-translate>{s.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>}

          {(compact || pending || unavailable) && <div className="max-w-md" aria-live={autoplay ? 'off' : 'polite'}>
            {pending ? (
              <div role="status" aria-label={t('loadingProjects')}>
                <p className="mb-5 text-xs uppercase tracking-[0.16em] text-white/70">{t('portfolioTitle')}</p>
                <div aria-hidden="true" className="space-y-4">
                  <div className="h-10 w-52 bg-white/15 motion-safe:animate-pulse md:h-16 md:w-80" />
                  <div className="h-3 w-64 max-w-full bg-white/10 motion-safe:animate-pulse" />
                  <div className="h-3 w-44 bg-white/10 motion-safe:animate-pulse" />
                </div>
                <span className="sr-only">{t('loadingBanner')}</span>
              </div>
            ) : (
              <>
                <h1 data-ai-translate={!compact && !unavailable && !title && current ? '' : undefined} className="text-3xl md:text-6xl">{unavailable ? t('portfolioTitle') : title ?? current?.name ?? t('portfolioTitle')}</h1>
                <p className="mt-2 line-clamp-2 text-xs leading-snug text-white/90 md:mt-3 md:line-clamp-none md:text-base md:leading-relaxed">
                  <span data-ai-translate={!compact && !unavailable && !description && current ? '' : undefined}>{unavailable ? t('projectsUnavailable') : description ?? current?.summary ?? t('learnAboutProjects')}</span>
                </p>
              </>
            )}
          </div>}
        </div>
      </div>
    </section>
  )
}
