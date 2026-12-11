import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { Empreendimento, Plan } from '@/content/empreendimentos'
import { orderEmpreendimentos } from '@/content/orderEmpreendimentos'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageSectionNav, type PageSection } from '@/components/ui/PageSectionNav'
import { imageSrcSet, sanityImageUrl } from '@/components/ui/Photo'
import { ProjectCard } from './ProjectCard'
import { ProjectImageGallery } from './ProjectImageGallery'

const imageDisclaimer = 'Perspectivas e plantas são ilustrativas. Móveis, eletrodomésticos e itens de decoração do apartamento decorado não integram as unidades. Acabamentos conforme memorial descritivo.'

function getRelatedProjects(project: Empreendimento, portfolioEmpreendimentos: Empreendimento[]) {
  return orderEmpreendimentos(portfolioEmpreendimentos.filter((item) => item.slug !== project.slug))
    .slice(0, 3)
}

function PlanZoomViewer({ plan }: { plan: Plan }) {
  const imageRef = useRef<HTMLImageElement>(null)
  const dragRef = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  if (!plan.image) return null

  function changeZoom(nextZoom: number) {
    setZoom(nextZoom)
    const image = imageRef.current
    if (!image) return
    const maxX = image.clientWidth * (nextZoom - 1) / 2
    const maxY = image.clientHeight * (nextZoom - 1) / 2
    setOffset((current) => ({
      x: Math.max(-maxX, Math.min(maxX, current.x)),
      y: Math.max(-maxY, Math.min(maxY, current.y)),
    }))
  }

  return (
    <div data-ai-translate className="relative h-full w-full overflow-hidden" aria-label={`Planta de ${plan.name}`}>
      <img
        ref={imageRef}
        src={sanityImageUrl(plan.image.src, 2400)}
        data-ai-translate
        alt={plan.image.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`h-full w-full select-none object-contain ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
        style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`, touchAction: zoom > 1 ? 'none' : 'auto' }}
        onPointerDown={(event) => {
          if (zoom === 1) return
          dragRef.current = { x: event.clientX, y: event.clientY, left: offset.x, top: offset.y }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current
          const image = imageRef.current
          if (!drag || !image) return
          const maxX = image.clientWidth * (zoom - 1) / 2
          const maxY = image.clientHeight * (zoom - 1) / 2
          setOffset({
            x: Math.max(-maxX, Math.min(maxX, drag.left + event.clientX - drag.x)),
            y: Math.max(-maxY, Math.min(maxY, drag.top + event.clientY - drag.y)),
          })
        }}
        onPointerUp={() => { dragRef.current = null }}
        onPointerCancel={() => { dragRef.current = null }}
      />
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink/95 p-1 text-white shadow-lg" role="group" aria-label="Zoom da planta">
        <button type="button" onClick={() => changeZoom(Math.max(1, zoom - 0.5))} disabled={zoom === 1} aria-label="Reduzir planta" className="flex size-10 items-center justify-center rounded-full text-xl leading-none hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine disabled:opacity-40">−</button>
        <button type="button" onClick={() => changeZoom(1)} disabled={zoom === 1} aria-label="Restaurar tamanho da planta" className="min-w-14 px-1 text-xs tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine disabled:opacity-70">{Math.round(zoom * 100)}%</button>
        <button type="button" onClick={() => changeZoom(Math.min(4, zoom + 0.5))} disabled={zoom === 4} aria-label="Ampliar planta" className="flex size-10 items-center justify-center rounded-full text-xl leading-none hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine disabled:opacity-40">+</button>
      </div>
    </div>
  )
}

function PlansSection({ plans }: { plans: Plan[] }) {
  const [selectedName, setSelectedName] = useState(plans[0]?.name)
  const selectedPlan = plans.find((plan) => plan.name === selectedName) ?? plans[0]

  if (!selectedPlan) return null

  return (
    <section id="plantas" data-reveal aria-labelledby="plantas-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
      <h2 id="plantas-title" className="max-w-3xl text-3xl md:text-5xl">Plantas pensadas para cada rotina.</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Consulte as tipologias e áreas divulgadas para este empreendimento.
      </p>
      <p className="mt-3 text-xs leading-relaxed text-muted">{imageDisclaimer}</p>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-ink/15" role="group" aria-label="Selecionar tipologia">
        {plans.map((plan) => (
          <button
            key={plan.name}
            type="button"
            aria-pressed={selectedPlan.name === plan.name}
            onClick={() => setSelectedName(plan.name)}
            className={`min-h-11 cursor-pointer border-b-2 px-1 py-2 text-sm transition-colors hover:text-wine ${selectedPlan.name === plan.name ? 'border-wine text-wine' : 'border-transparent text-muted'}`}
          >
            <span data-ai-translate>{plan.name}</span>
          </button>
        ))}
      </div>

      <div key={selectedPlan.name} className={`plan-content-enter project-detail-plan-layout mt-8 grid gap-8 ${selectedPlan.image ? '' : 'md:grid-cols-1'}`}>
        {selectedPlan.image && (
          <div id="planta-selecionada" className="project-detail-plan-visual flex items-center justify-center bg-surface p-6 md:p-8">
            <PlanZoomViewer key={selectedPlan.name} plan={selectedPlan} />
          </div>
        )}
        <div>
          <h3 data-ai-translate className="font-serif text-2xl leading-snug">{selectedPlan.name}</h3>
          <dl className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-sm text-muted">Área</dt>
              <dd data-ai-translate className="text-right text-sm">{selectedPlan.area}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-sm text-muted">Dormitórios</dt>
              <dd data-ai-translate className="text-right text-sm">{selectedPlan.bedrooms}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-sm text-muted">Suítes</dt>
              <dd data-ai-translate className="text-right text-sm">{selectedPlan.suites}</dd>
            </div>
          </dl>
          {selectedPlan.details && selectedPlan.details.length > 0 && (
            <ul className="mt-4 divide-y divide-ink/10 border-t border-ink/15 text-sm leading-relaxed text-muted">
              {selectedPlan.details.map((detail) => <li data-ai-translate key={detail} className="py-1.5">{detail}</li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

export function EmpreendimentoDetalhe({ projeto: p, portfolio }: { projeto: Empreendimento; portfolio: Empreendimento[] }) {
  const banner = p.heroDesktop ?? p.cover
  const heroRef = useRef<HTMLDivElement>(null)
  const [menuVisible, setMenuVisible] = useState(false)
  const contactHref = `/contato?empreendimento=${p.slug}`
  const location = [p.neighborhood, p.city].filter(Boolean).join(' · ')
  const mapQuery = [p.address, p.neighborhood, p.city].filter(Boolean).join(', ')
  const mapHref = p.mapUrl ?? (mapQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
    : undefined)
  const relatedProjects = getRelatedProjects(p, portfolio)
  const featurePhotos = p.featuresGallery ?? []
  const plansToDisplay = p.plans.filter((plan) => plan.image || plan.details?.length)
  const unitCount = p.specs.find((spec) => spec.label.toLowerCase() === 'unidades')?.value
  const quickFacts = [
    ...(p.bedrooms ? [{ label: 'Tipologia', value: p.bedrooms }] : []),
    ...(p.area ? [{ label: p.areaLabel ?? 'Área privativa', value: p.area }] : []),
    ...(p.parking ? [{ label: 'Vagas', value: p.parking }] : []),
    ...(unitCount ? [{ label: 'Unidades', value: unitCount }] : []),
  ]
  const sections: PageSection[] = [
    { id: 'apresentacao', label: 'Apresentação' },
    ...(p.gallery.length > 0 ? [{ id: 'galeria', label: 'Galeria' }] : []),
    ...(p.features.length > 0 || featurePhotos.length > 0 ? [{ id: 'diferenciais', label: 'Diferenciais e lazer' }] : []),
    ...(plansToDisplay.length > 0 ? [{ id: 'plantas', label: 'Plantas e tipologias' }] : []),
    ...(location || p.address || p.locationContext ? [{ id: 'localizacao', label: 'Localização' }] : []),
    { id: 'etapa', label: 'Etapa e ficha técnica' },
    ...(p.legalInformation ? [{ id: 'informacoes-legais', label: 'Informações legais' }] : []),
    { id: 'contato-comercial', label: 'Contato comercial' },
    ...(relatedProjects.length > 0 ? [{ id: 'relacionados', label: 'Outros empreendimentos' }] : []),
  ]

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setMenuVisible(!entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const stageHeading = p.status === 'Lançamento'
    ? 'Um novo projeto da Tecvale.'
    : p.status === 'Em obras'
      ? 'A construção está em andamento.'
      : 'Um empreendimento entregue.'
  const locationHeading = p.neighborhood
    ? `${p.neighborhood.startsWith('Vila ') ? 'Na' : 'No'} ${p.neighborhood}.`
    : 'Localização'

  return (
    <>
      <div ref={heroRef} className="frame-x">
        <section aria-labelledby="empreendimento-titulo" className="on-dark relative hero-height overflow-hidden bg-ink text-white">
          <picture className="absolute inset-0 block h-full w-full">
            {p.heroMobile && <source media="(max-width: 767px) and (orientation: portrait)" srcSet={imageSrcSet(p.heroMobile.src) ?? p.heroMobile.src} sizes="100vw" />}
            <img data-ai-translate src={sanityImageUrl(banner.src, 1600)} srcSet={imageSrcSet(banner.src)} sizes="100vw" alt={banner.alt} loading="eager" fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
          </picture>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <h1 data-ai-translate id="empreendimento-titulo" className="sr-only">{p.name}</h1>
        </section>
        <p className="pt-3 text-xs leading-relaxed text-muted">{imageDisclaimer}</p>
      </div>

      <div className="frame-x mx-auto max-w-[1600px] pb-24 pt-8 md:pb-36 md:pt-10">
        <div className="project-detail-layout grid gap-8 border-t border-ink/15 pt-6">
          <div className="project-detail-nav min-w-0">
            <PageSectionNav title="Neste empreendimento" sections={sections} visible={menuVisible} sidebarAt="xl" />
          </div>

          <main className="min-w-0">
            <section id="apresentacao" data-reveal aria-labelledby="apresentacao-title" className="scroll-mt-28 pb-20 md:pb-28">
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 md:gap-x-14 xl:gap-x-16">
                <div>
                  <h2 data-ai-translate id="apresentacao-title" className="max-w-2xl text-3xl leading-tight md:text-4xl xl:text-5xl">{p.tagline}</h2>
                  <p data-ai-translate className="mt-5 max-w-[65ch] text-sm leading-relaxed text-muted md:text-base">{p.summary}</p>
                  {p.landingPageUrl && /^https?:\/\//i.test(p.landingPageUrl) && (
                    <a href={p.landingPageUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-wine text-sm text-wine transition-colors hover:text-wine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine">
                      Acessar a landing page do empreendimento <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <div className="max-w-[65ch] space-y-5 text-sm leading-relaxed text-muted md:text-base">
                  {p.presentation.map((paragraph) => <p data-ai-translate key={paragraph}>{paragraph}</p>)}
                </div>
              </div>

              {quickFacts.length > 0 && (
                <dl className="project-detail-facts mt-10 grid gap-x-5 border-y border-ink/15 py-5 md:mt-14 md:gap-x-8 md:py-7">
                  {quickFacts.map(({ label, value }) => (
                    <div key={label} className="py-2">
                      <dt data-ai-translate={p.areaLabel && label === p.areaLabel ? '' : undefined} className="text-[10px] uppercase tracking-[0.14em] text-muted">{label}</dt>
                      <dd data-ai-translate className="mt-2 font-serif text-lg leading-snug md:text-xl">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-8">
                <ButtonLink to={contactHref} variant="ghost">Tenho interesse neste empreendimento</ButtonLink>
              </div>
            </section>

            {p.gallery.length > 0 && (
              <section id="galeria" data-reveal aria-labelledby="galeria-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
                <h2 id="galeria-title" className="text-3xl md:text-5xl">Galeria arquitetônica.</h2>
                <div className="mt-8"><ProjectImageGallery key={p.slug} photos={p.gallery} variant="architectural" /></div>
                <p className="mt-4 text-xs leading-relaxed text-muted">{imageDisclaimer}</p>
              </section>
            )}

            {(p.features.length > 0 || featurePhotos.length > 0) && (
              <section id="diferenciais" data-reveal aria-labelledby="diferenciais-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
                <h2 id="diferenciais-title" className="max-w-3xl text-3xl md:text-5xl">Diferenciais e áreas de lazer.</h2>
                <div className={`mt-8 grid gap-3 md:gap-5 ${featurePhotos.length && p.features.length ? 'md:grid-cols-2' : ''}`}>
                  {featurePhotos.length > 0 && <ProjectImageGallery key={p.slug} photos={featurePhotos} variant="features" />}
                  {p.features.length > 0 && (
                    <ul className="grid gap-x-8 sm:grid-cols-2">
                      {p.features.map((feature) => (
                        <li key={feature.title} className="border-t border-ink/15 py-5 md:py-6">
                          <h3 data-ai-translate className="font-serif text-2xl">{feature.title}</h3>
                          <p data-ai-translate className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{feature.text}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {featurePhotos.length > 0 && <p className="mt-4 text-xs leading-relaxed text-muted">{imageDisclaimer}</p>}
                <div className="mt-8">
                  <ButtonLink to={contactHref} variant="ghost">Tire dúvidas sobre os diferenciais</ButtonLink>
                </div>
              </section>
            )}

            {plansToDisplay.length > 0 && <PlansSection key={p.slug} plans={plansToDisplay} />}

            {(location || p.address || p.locationContext) && <section id="localizacao" data-reveal aria-labelledby="localizacao-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
              <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                <div>
                  <h2 data-ai-translate id="localizacao-title" className="text-3xl md:text-5xl">{locationHeading}</h2>
                  {location && (
                    <p data-ai-translate className="mt-4 text-sm leading-relaxed text-muted md:text-base">{location}</p>
                  )}
                  {p.address && <p data-ai-translate className="mt-3 text-sm leading-relaxed">{p.address}</p>}
                  {p.locationContext && <p data-ai-translate className="mt-5 max-w-lg text-sm leading-relaxed text-muted">{p.locationContext}</p>}
                  {mapHref && (
                    <a href={mapHref} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center text-sm text-wine underline underline-offset-4 transition-colors hover:text-wine-dark">
                      Abrir localização no mapa
                    </a>
                  )}
                </div>
                {mapQuery ? (
                  <iframe data-ai-translate
                    title={`Mapa de ${p.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="aspect-[16/10] w-full border-0 bg-surface md:aspect-[4/3]"
                  />
                ) : null}
              </div>
              <div className="mt-8">
                <ButtonLink to={contactHref} variant="ghost">Converse com a equipe sobre este endereço</ButtonLink>
              </div>
            </section>}

            <section id="etapa" data-reveal aria-labelledby="etapa-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
              <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                <div>
                  <p data-ai-translate className="text-[10px] uppercase tracking-[0.16em] text-wine">{p.status}</p>
                  <h2 id="etapa-title" className="mt-3 text-3xl md:text-5xl">{stageHeading}</h2>
                  {p.progress?.summary && <p data-ai-translate className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{p.progress.summary}</p>}
                  {p.deliveryDate && (
                    <p className="mt-6 text-sm">
                      <span className="text-muted">{p.status === 'Entregue' ? 'Entrega' : 'Previsão de entrega'}</span>
                      <span data-ai-translate className="ml-3">{p.deliveryDate}</span>
                    </p>
                  )}
                  {p.progress?.updatedAt && <p className="mt-3 text-xs text-muted">Atualizado em {p.progress.updatedAt}</p>}
                </div>

                <div>
                  {p.progress?.milestones && p.progress.milestones.length > 0 && (
                    <ol className="mb-8 divide-y divide-ink/15 border-y border-ink/15">
                      {p.progress.milestones.map((milestone) => (
                        <li key={`${milestone.title}-${milestone.date ?? ''}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                          <span data-ai-translate>{milestone.title}</span>
                          <span data-ai-translate className="text-sm text-muted">{milestone.date && `${milestone.date} · `}{milestone.status}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  <p className="mb-4 text-xs text-muted">Ficha técnica · informações divulgadas pela Tecvale</p>
                  {p.specs.length > 0 ? (
                    <dl className="divide-y divide-ink/15 border-y border-ink/15">
                      {p.specs.map((spec) => (
                        <div key={spec.label} className="flex justify-between gap-6 py-4">
                          <dt data-ai-translate className="text-sm text-muted">{spec.label}</dt>
                          <dd data-ai-translate className="text-right text-sm">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="border-y border-ink/15 py-4 text-sm text-muted">Outros dados técnicos serão apresentados quando forem cadastrados.</p>
                  )}
                </div>
              </div>
            </section>

            {p.legalInformation && (
              <section id="informacoes-legais" data-reveal aria-labelledby="informacoes-legais-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
                <h2 id="informacoes-legais-title" className="text-3xl md:text-5xl">Informações legais.</h2>
                <p data-ai-translate className="mt-5 max-w-3xl text-sm leading-relaxed text-muted md:text-base">{p.legalInformation}</p>
              </section>
            )}

            <section id="contato-comercial" data-reveal aria-labelledby="contato-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
              <div className="bg-wine px-6 py-12 text-white md:px-10 md:py-16">
                <h2 data-ai-translate id="contato-title" className="max-w-3xl text-3xl md:text-5xl">Quer saber mais sobre o {p.name}?</h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
                  Fale com a equipe comercial para consultar informações, disponibilidade e próximos passos.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink to={contactHref} variant="light">Falar com a equipe</ButtonLink>
                </div>
              </div>
              <p className="mt-5 text-sm">
                <Link to="/empreendimentos" className="inline-flex min-h-11 items-center text-wine underline underline-offset-4 transition-colors hover:text-wine-dark">Ver todos os empreendimentos</Link>
              </p>
            </section>

            {relatedProjects.length > 0 && (
              <section id="relacionados" data-reveal aria-labelledby="relacionados-title" className="scroll-mt-28 border-t border-ink/15 py-20 md:py-28">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-wine">Portfólio Tecvale</p>
                    <h2 id="relacionados-title" className="mt-3 text-3xl md:text-5xl">Outros empreendimentos.</h2>
                  </div>
                  <Link to="/empreendimentos" className="text-sm text-wine underline underline-offset-4 transition-colors hover:text-wine-dark">Ver todos</Link>
                </div>
                <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedProjects.map((project) => <ProjectCard key={project.slug} projeto={project} />)}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </>
  )
}
