import type { Photo as PhotoData } from '@/content/empreendimentos'
import { localImageVariants } from '@/content/localImageVariants'
import { sanityImageSrcSet, sanityImageUrl } from '@/content/sanityImageUrls'
import { ProvisionalTag } from './ProvisionalTag'

export { sanityImageUrl }

export function imageSrcSet(src: string) {
  if (!src.startsWith('https://cdn.sanity.io/images/')) {
    const filename = src.split('/').at(-1) ?? ''
    const image = localImageVariants[filename]
    if (!image) return undefined
    const base = src.slice(0, src.lastIndexOf('.'))
    const variants = image.variants.map((width) => `${base}-${width}.webp ${width}w`)
    if (!image.variants.includes(image.width)) variants.push(`${src} ${image.width}w`)
    return variants.join(', ')
  }
  return sanityImageSrcSet(src)
}

/** Imagem com recorte fixo e etiqueta de provisório. */
export function Photo({ photo, className = '', imageClassName = '', fit = 'cover', tag = true, eager = false, sizes = '100vw', translateAlt = false }: { photo: PhotoData; className?: string; imageClassName?: string; fit?: 'cover' | 'contain'; tag?: boolean; eager?: boolean; sizes?: string; translateAlt?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <img data-ai-translate={translateAlt ? '' : undefined} src={sanityImageUrl(photo.src, 1200)} srcSet={imageSrcSet(photo.src)} sizes={sizes} alt={photo.alt} draggable={false} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={`h-full w-full object-cover ${imageClassName}`} style={{ objectFit: fit }} />
      {tag && <ProvisionalTag className="absolute left-3 top-3" />}
    </div>
  )
}
