export const summaryFields = `
  name,
  "slug": slug.current,
  "createdAt": _createdAt,
  launchYear,
  tagline,
  summary,
  neighborhood,
  city,
  status,
  bedrooms,
  area,
  parking,
  areaLabel,
  deliveryDate,
  "cover": {"src": cover.asset->url, "alt": cover.alt},
  "showcaseImage": {"src": showcaseImage.asset->url, "alt": showcaseImage.alt},
  "heroDesktop": {"src": heroDesktop.asset->url, "alt": heroDesktop.alt},
  "heroMobile": {"src": heroMobile.asset->url, "alt": heroMobile.alt}
`

export const summaryQuery = `*[_type == "empreendimento" && defined(slug.current)] | order(_createdAt desc) {${summaryFields}}`
