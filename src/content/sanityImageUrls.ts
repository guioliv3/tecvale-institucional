const imageWidths = [240, 320, 480, 640, 800, 1200, 1600, 2000]

export function sanityImageUrl(src: string, width: number) {
  if (!src.startsWith('https://cdn.sanity.io/images/')) return src
  const url = new URL(src)
  url.searchParams.set('w', String(width))
  url.searchParams.set('fit', 'max')
  url.searchParams.set('auto', 'format')
  return url.toString()
}

export function sanityImageSrcSet(src: string) {
  if (!src.startsWith('https://cdn.sanity.io/images/')) return undefined
  return imageWidths.map((width) => `${sanityImageUrl(src, width)} ${width}w`).join(', ')
}
