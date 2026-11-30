export function ProjectDetailLoading() {
  return (
    <section role="status" aria-label="Carregando empreendimento">
      <span className="sr-only">Carregando informações do empreendimento…</span>
      <div className="frame-x">
        <div aria-hidden="true" className="relative h-[68svh] min-h-[420px] bg-surface md:h-[calc(100svh-7rem)]">
          <div className="absolute inset-x-5 bottom-8 max-w-3xl space-y-4 md:inset-x-10 md:bottom-10">
            <div className="h-3 w-32 bg-ink/10 motion-safe:animate-pulse" />
            <div className="h-12 w-3/4 bg-ink/10 motion-safe:animate-pulse md:h-20" />
          </div>
        </div>
      </div>
      <div className="frame-x mx-auto max-w-[1600px] pb-24 pt-8 md:pt-10">
        <div className="border-t border-ink/15 pt-6">
          <p className="text-xs uppercase tracking-[0.14em] text-wine">Carregando empreendimento…</p>
          <div aria-hidden="true" className="mt-8 max-w-2xl space-y-4">
            <div className="h-8 w-2/3 bg-surface motion-safe:animate-pulse" />
            <div className="h-4 w-full bg-surface motion-safe:animate-pulse" />
            <div className="h-4 w-5/6 bg-surface motion-safe:animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
