import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { img } from '@/content/empreendimentos'
import { imageSrcSet } from '@/components/ui/Photo'

// `ratio` e `offset` criam o desalinhamento vertical do carrossel.
const items = [
  { file: 'ares-fachada.webp', alt: 'Perspectiva da fachada do Ares Aquarius ao entardecer', project: 'Ares Aquarius', status: 'Lançamento', ratio: '1/1', offset: 'md:mt-10' },
  { file: 'ares-espaco-zen.webp', alt: 'Espaço zen com banheira no Ares Aquarius', project: 'Ares Aquarius', status: 'Lançamento', ratio: '1/1', offset: 'md:mt-0' },
  { file: 'ares-piscina-adulto.webp', alt: 'Piscina adulto do Ares Aquarius com vista da cidade', project: 'Ares Aquarius', status: 'Lançamento', ratio: '3/2', offset: 'md:mt-10' },
  { file: 'noah-living-real.webp', alt: 'Sala de estar decorada no Noah Residence', project: 'Noah Residence', status: 'Em obras', groupStart: true, ratio: '1/1', offset: 'md:mt-4' },
  { file: 'noah-varanda-banner.webp', alt: 'Varanda com jardim vertical no Noah Residence e vista da cidade', project: 'Noah Residence', status: 'Em obras', ratio: '3/4', offset: 'md:mt-0' },
  { file: 'noah-cozinha-real.webp', alt: 'Cozinha decorada no Noah Residence', project: 'Noah Residence', status: 'Em obras', ratio: '4/5', offset: 'md:mt-12' },
  { file: 'neori-varanda-real.webp', alt: 'Sala de jantar do Neori Jardim Aquarius com vista da cidade', project: 'Neori Jardim Aquarius', status: 'Em obras', groupStart: true, ratio: '1/1', offset: 'md:mt-2' },
  { file: 'neori-sala-jantar-real.webp', alt: 'Sala de jantar e cozinha do Neori Jardim Aquarius com vista da cidade', project: 'Neori Jardim Aquarius', status: 'Em obras', ratio: '3/4', offset: 'md:mt-0' },
  { file: 'neori-dormitorio-real.webp', alt: 'Dormitório decorado no Neori Jardim Aquarius', project: 'Neori Jardim Aquarius', status: 'Em obras', ratio: '4/5', offset: 'md:mt-10' },
]

export function GalleryCarousel() {
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useRef<{ pointerId: number; x: number; scrollLeft: number } | null>(null)
  const hovered = useRef(false)
  const [thumb, setThumb] = useState({ width: 50, left: 0 })

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      const width = Math.min(100, (el.clientWidth / el.scrollWidth) * 100)
      setThumb({ width, left: max > 0 ? (el.scrollLeft / max) * (100 - width) : 0 })
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previousTime = 0
    let visible = false
    const advance = (time: number) => {
      if (previousTime && !hovered.current && !drag.current && document.activeElement !== el) {
        const loopWidth = (el.children[items.length] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
        el.scrollLeft += Math.min(time - previousTime, 50) * 0.035
        if (el.scrollLeft >= loopWidth) el.scrollLeft -= loopWidth
      }
      previousTime = time
      frame = requestAnimationFrame(advance)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      previousTime = 0
    }
    const updateAnimation = () => {
      if (!visible || document.hidden || reducedMotion.matches) {
        stop()
      } else if (!frame) {
        frame = requestAnimationFrame(advance)
      }
    }
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          updateAnimation()
        }, { rootMargin: '200px' })
      : null
    if (observer) observer.observe(el)
    else {
      visible = true
      updateAnimation()
    }
    document.addEventListener('visibilitychange', updateAnimation)
    reducedMotion.addEventListener('change', updateAnimation)
    return () => {
      stop()
      observer?.disconnect()
      document.removeEventListener('visibilitychange', updateAnimation)
      reducedMotion.removeEventListener('change', updateAnimation)
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function dragCarousel(event: ReactPointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return
    event.currentTarget.scrollLeft = drag.current.scrollLeft - (event.clientX - drag.current.x)
  }

  function endDrag() {
    drag.current = null
  }

  return (
    <section data-reveal aria-label="Galeria de imagens" className="mx-auto max-w-[1600px] pb-20 md:pb-32">
      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label="Galeria horizontal de imagens"
        onPointerDown={startDrag}
        onPointerMove={dragCarousel}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onMouseEnter={() => { hovered.current = true }}
        onMouseLeave={() => { hovered.current = false }}
        className="frame-x flex touch-auto cursor-grab select-none items-start gap-4 overflow-x-auto pb-2 [scrollbar-width:none] active:cursor-grabbing md:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {[...items, ...items].map((it, index) => (
          <figure
            key={`${it.file}-${index}`}
            aria-hidden={index >= items.length}
            className={`relative w-[62vw] shrink-0 overflow-hidden bg-surface md:w-[clamp(10rem,calc((100vw-12rem)/5),18rem)] ${it.groupStart ? 'ml-5 md:ml-10' : ''} ${it.offset}`}
            style={{ aspectRatio: it.ratio }}
          >
            <img src={img(it.file)} srcSet={imageSrcSet(img(it.file))} sizes="(min-width: 768px) 20vw, 62vw" alt={it.alt} draggable={false} loading="lazy" className="h-full w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent px-3 pb-3 pt-10 text-white md:px-4 md:pb-4">
              <span className="block text-xs leading-tight md:text-sm">{it.project}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mx-auto mt-12 h-px w-[min(70%,540px)] bg-ink/15" aria-hidden="true">
        <div className="relative h-px">
          <div className="absolute top-0 h-px bg-ink/70 transition-[left] duration-100" style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }} />
        </div>
      </div>
    </section>
  )
}
