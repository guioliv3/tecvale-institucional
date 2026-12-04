import { useState } from 'react'
import { img } from '@/content/empreendimentos'
import { orderEmpreendimentos } from '@/content/orderEmpreendimentos'
import { HeroCarousel } from '@/features/home/HeroCarousel'
import { ProjectCard } from './ProjectCard'
import { useEmpreendimentos } from './useEmpreendimentos'

const filters = [
  { id: 'status:Lançamento', label: 'Lançamentos', group: 'status', value: 'Lançamento' },
  { id: 'status:Em obras', label: 'Em obras', group: 'status', value: 'Em obras' },
  { id: 'status:Entregue', label: 'Entregues', group: 'status', value: 'Entregue' },
  { id: 'city:São José dos Campos, SP', label: 'São José dos Campos', group: 'city', value: 'São José dos Campos, SP' },
  { id: 'city:Jacareí, SP', label: 'Jacareí', group: 'city', value: 'Jacareí, SP' },
] as const

export function Catalogo() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const { projects } = useEmpreendimentos()
  const activeFilters = filters.filter((filter) => selectedFilters.includes(filter.id))
  const selectedStatuses: string[] = activeFilters.filter((filter) => filter.group === 'status').map((filter) => filter.value)
  const selectedCities: string[] = activeFilters.filter((filter) => filter.group === 'city').map((filter) => filter.value)
  const filteredProjects = orderEmpreendimentos(projects).filter((project) =>
    (!selectedStatuses.length || selectedStatuses.includes(project.status)) &&
    (!selectedCities.length || selectedCities.includes(project.city)),
  )

  const toggleFilter = (id: string) => {
    setSelectedFilters((current) =>
      current.includes(id) ? current.filter((filterId) => filterId !== id) : [...current, id],
    )
  }

  return (
    <>
      <HeroCarousel
        compact
        title="Empreendimentos"
        cover={{ src: img('transition-region.webp'), alt: 'Perspectiva do Ares Aquarius e da região ao entardecer.' }}
        description="Conheça os lançamentos, projetos em obras e empreendimentos entregues pela Tecvale. Compare localização, tipologia, área e etapa."
      />

      <div className="frame-x mx-auto max-w-[1600px] pb-24 pt-14 md:pb-36 md:pt-24">
            <section className="grid gap-8 pb-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 md:pb-24">
              <div>
                <h2 className="text-4xl leading-tight md:text-6xl">Da obra à entrega.</h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                  Conheça os lançamentos, projetos em construção e obras entregues pela Tecvale. Compare localização, tipologias e áreas; depois, acesse a página de cada empreendimento para ver mais detalhes.
                </p>
              </div>

              <div aria-label="Filtros de empreendimentos" className="pt-3">
                <p className="text-xs uppercase tracking-[0.12em] text-muted">Explore por etapa ou cidade</p>
                <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1" role="group" aria-label="Filtrar empreendimentos">
                  {filters.map((filter) => {
                    const selected = selectedFilters.includes(filter.id)
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleFilter(filter.id)}
                        className={`min-h-11 cursor-pointer px-3 py-2 text-sm transition-colors hover:text-wine hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine ${selected ? 'text-wine underline underline-offset-4' : 'text-ink'}`}
                      >
                        {filter.label}
                      </button>
                    )
                  })}
                </div>

                {activeFilters.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filtros selecionados">
                    {activeFilters.map((filter) => (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => toggleFilter(filter.id)}
                        aria-label={`Remover filtro ${filter.label}`}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-none bg-ink/5 px-3 py-2 text-xs text-muted transition-colors hover:bg-ink/10 hover:text-wine"
                      >
                        {filter.label}<span aria-hidden="true">×</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setSelectedFilters([])}
                      className="min-h-11 cursor-pointer px-2 py-2 text-xs text-wine underline underline-offset-4 transition-colors hover:text-ink"
                    >
                      Limpar filtros
                    </button>
                  </div>
                )}
              </div>
            </section>

            <div className="mb-8 flex items-end justify-between gap-4 md:mb-10">
              <h2 className="text-3xl md:text-5xl">Empreendimentos</h2>
              <p className="text-xs text-muted tabular-nums">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'projeto' : 'projetos'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:gap-x-8 md:gap-y-16 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} projeto={project} />
              ))}
            </div>
            {filteredProjects.length === 0 && (
              <p className="border-t border-ink/15 py-10 text-sm text-muted" role="status">
                Nenhum empreendimento encontrado com esses filtros. Ajuste ou limpe sua seleção.
              </p>
            )}

        <p className="mt-16 border-t border-ink/15 pt-5 text-xs text-muted">
          Dados e imagens compilados das páginas oficiais da Tecvale.
        </p>
      </div>
    </>
  )
}
