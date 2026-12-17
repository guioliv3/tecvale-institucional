import { createClient } from '@sanity/client'
import { portfolioEmpreendimentos, type Empreendimento, type Photo, type ProjectMilestone } from './empreendimentos'
import { summaryFields, summaryQuery } from './portfolioQuery'

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID
const dataset = import.meta.env.VITE_SANITY_DATASET

const client = projectId && dataset
  ? createClient({ projectId, dataset, apiVersion: '2025-02-19', useCdn: true })
  : null

export const hasSanityPortfolio = Boolean(client)

const detailFields = `${summaryFields},
  presentation,
  legalInformation,
  address,
  locationContext,
  mapUrl,
  landingPageUrl,
  "gallery": gallery[]{"src": asset->url, alt},
  "featuresGallery": featuresGallery[]{"src": asset->url, alt},
  "plans": plans[]{name, area, bedrooms, suites, details, "image": {"src": image.asset->url, "alt": image.alt}},
  features[]{title, text},
  specs[]{label, value},
  progressSummary,
  progressUpdatedAt,
  milestones[]{title, date, status}
`

const detailQuery = `*[_type == "empreendimento" && slug.current == $slug][0] {${detailFields}}`
const homeHeroProjectQuery = '*[_type == "siteSettings" && _id == "siteSettings"][0]{"projectSlug": homeHeroProject->slug.current}'
type SanityPhoto = { src?: string | null; alt?: string | null } | null
type HomeHeroSettings = { projectSlug?: string }
export type SanityProject = {
  name?: string
  slug?: string
  createdAt?: string
  launchYear?: number
  tagline?: string
  summary?: string
  presentation?: string[]
  legalInformation?: string
  neighborhood?: string
  city?: string
  address?: string
  locationContext?: string
  mapUrl?: string
  landingPageUrl?: string
  status?: string
  bedrooms?: string
  area?: string
  parking?: string
  areaLabel?: string
  deliveryDate?: string
  cover?: SanityPhoto
  showcaseImage?: SanityPhoto
  heroDesktop?: SanityPhoto
  heroMobile?: SanityPhoto
  gallery?: SanityPhoto[]
  featuresGallery?: SanityPhoto[]
  plans?: { name: string; area: string; bedrooms: number; suites: number; image?: SanityPhoto; details?: string[] }[]
  features?: { title: string; text: string }[]
  specs?: { label: string; value: string }[]
  progressSummary?: string
  progressUpdatedAt?: string
  milestones?: ProjectMilestone[]
}

function photoFromSanity(photo: SanityPhoto | undefined, fallbackAlt = ''): Photo | undefined {
  if (!photo?.src) return undefined
  return { src: photo.src, alt: photo.alt || fallbackAlt }
}

function formatDate(date?: string) {
  if (!date) return undefined
  const parsed = new Date(`${date}T00:00:00`)
  return Number.isNaN(parsed.getTime())
    ? date
    : new Intl.DateTimeFormat('pt-BR').format(parsed)
}

export function mapProject(project: SanityProject): Empreendimento | undefined {
  const cover = photoFromSanity(project.cover, project.name)
  if (!project.name || !project.slug || !cover || !project.neighborhood || !project.city) return undefined
  if (!['Lançamento', 'Em obras', 'Entregue'].includes(project.status ?? '')) return undefined

  const progress = project.progressSummary || project.progressUpdatedAt || project.milestones?.length
    ? {
        summary: project.progressSummary,
        updatedAt: formatDate(project.progressUpdatedAt),
        milestones: project.milestones ?? [],
      }
    : undefined

  return {
    slug: project.slug,
    createdAt: project.createdAt,
    launchYear: project.launchYear,
    name: project.name,
    tagline: project.tagline ?? '',
    summary: project.summary ?? '',
    presentation: project.presentation ?? [],
    legalInformation: project.legalInformation,
    neighborhood: project.neighborhood,
    city: project.city,
    address: project.address,
    locationContext: project.locationContext,
    mapUrl: project.mapUrl,
    landingPageUrl: project.landingPageUrl,
    status: project.status as Empreendimento['status'],
    bedrooms: project.bedrooms ?? '',
    area: project.area ?? '',
    parking: project.parking,
    areaLabel: project.areaLabel,
    deliveryDate: project.deliveryDate,
    progress,
    cover,
    showcaseImage: photoFromSanity(project.showcaseImage, project.name),
    heroDesktop: photoFromSanity(project.heroDesktop, project.name),
    heroMobile: photoFromSanity(project.heroMobile, project.name),
    gallery: (project.gallery ?? []).flatMap((image) => {
      const photo = photoFromSanity(image)
      return photo ? [photo] : []
    }),
    featuresGallery: (project.featuresGallery ?? []).flatMap((image) => {
      const photo = photoFromSanity(image)
      return photo ? [photo] : []
    }),
    plans: (project.plans ?? []).map((plan) => ({
      ...plan,
      image: photoFromSanity(plan.image),
    })),
    features: project.features ?? [],
    specs: project.specs ?? [],
  }
}

let portfolioRequest: Promise<Empreendimento[]> | undefined

let homeHeroProjectRequest: Promise<string | undefined> | undefined
export function fetchHomeHeroProjectSlug(): Promise<string | undefined> {
  if (!client) return Promise.resolve(undefined)

  homeHeroProjectRequest ??= client.fetch<HomeHeroSettings | null>(homeHeroProjectQuery)
    .then((settings) => settings?.projectSlug)
    .catch((error: unknown) => {
      homeHeroProjectRequest = undefined
      throw error
    })
  return homeHeroProjectRequest
}

export function initialPortfolio(): Empreendimento[] | undefined {
  const element = document.getElementById('initial-portfolio')
  if (!element?.textContent) return undefined
  try {
    const records = JSON.parse(element.textContent) as SanityProject[]
    return mergePortfolio(records)
  } catch {
    return undefined
  }
}

export function fetchPortfolioEmpreendimentos(): Promise<Empreendimento[]> {
  if (!client) return Promise.resolve(portfolioEmpreendimentos)

  const initial = initialPortfolio()
  if (initial) return Promise.resolve(initial)
  portfolioRequest ??= loadPortfolio().catch((error: unknown) => {
    portfolioRequest = undefined
    throw error
  })
  return portfolioRequest
}

async function loadPortfolio(): Promise<Empreendimento[]> {
  const records = await client!.fetch<SanityProject[]>(summaryQuery)
  return mergePortfolio(records)
}

function mergePortfolio(records: SanityProject[]): Empreendimento[] {
  const remoteProjects = records.flatMap((record) => {
    const project = mapProject(record)
    return project ? [project] : []
  })
  if (remoteProjects.length === 0) return portfolioEmpreendimentos

  const projectsBySlug = new Map(portfolioEmpreendimentos.map((project) => [project.slug, project]))
  for (const project of remoteProjects) projectsBySlug.set(project.slug, project)
  return [...projectsBySlug.values()]
}

export async function fetchEmpreendimentoDetalhe(slug: string): Promise<Empreendimento | undefined> {
  const fallback = portfolioEmpreendimentos.find((project) => project.slug === slug)
  if (!client) return fallback
  const record = await client.fetch<SanityProject | null>(detailQuery, { slug })
  const project = record ? mapProject(record) ?? fallback : fallback
  if (!project) return undefined
  return {
    ...project,
    gallery: project.gallery.length > 0 ? project.gallery : fallback?.gallery ?? [],
    featuresGallery: [...(project.featuresGallery ?? []), ...(fallback?.featuresGallery ?? [])]
      .filter((photo, index, photos) => photos.findIndex((candidate) => candidate.src === photo.src) === index),
  }
}
