const siteUrl = 'https://tecvaleconstrutora.com.br'
const fallbackImage = `${siteUrl}/images/transition-region.webp`

type Page = { title: string; description: string; name: string; image?: string; imageAlt?: string }
type Project = {
  slug: string
  name: string
  summary: string
  tagline?: string
  presentation?: string[]
  legalInformation?: string
  neighborhood?: string
  city?: string
  address?: string
  status?: string
  bedrooms?: string
  area?: string
  parking?: string
  deliveryDate?: string
  cover?: string
  alt?: string
}

const pages: Record<string, Page> = {
  '/': { title: 'Tecvale Construtora e Incorporadora | Vale do Paraíba', description: 'Conheça os empreendimentos da Tecvale em Jacareí e São José dos Campos e fale com nossa equipe.', name: 'Início' },
  '/empreendimentos': { title: 'Empreendimentos | Tecvale Construtora', description: 'Explore os empreendimentos da Tecvale em obras e entregues, com localização, tipologia, área e etapa.', name: 'Empreendimentos' },
  '/sobre': { title: 'Sobre a Tecvale | Construtora e Incorporadora', description: 'Conheça a história da Tecvale, seus valores e compromissos com qualidade nos empreendimentos em Jacareí e São José dos Campos.', name: 'Sobre a Tecvale' },
  '/contato': { title: 'Contato | Tecvale', description: 'Fale com a Tecvale por telefone, e-mail, WhatsApp ou formulário e encontre o escritório em São José dos Campos.', name: 'Contato' },
  '/politica-de-privacidade': { title: 'Política de privacidade | Tecvale', description: 'Saiba como a Tecvale trata os dados pessoais usados no site, no formulário de contato e nos serviços externos incorporados.', name: 'Política de privacidade' },
}

// Metadados de reserva para os projetos publicados no Sanity e os entregues no código.
const projects: Project[] = [
  { slug: 'ares-aquarius', name: 'Ares Aquarius', summary: '60 apartamentos em torre única, com 1 suíte, 2 vagas e plantas de 102,14 m² e 105,82 m².', status: 'Lançamento', parking: '2 vagas por unidade', deliveryDate: 'Março de 2030', presentation: [], legalInformation: "Informações legais: projeto aprovado pela PMSJC sob nº 126.303/2025 em 25/09/2026. Incorporação registrada sob R.03 e patrimônio de afetação averbado sob Av.04 na matrícula nº 289.378 do 1º Oficial de Registro de Imóveis de São José dos Campos, em 18/11/2026. Imagens ilustrativas; acabamentos conforme memorial descritivo.", cover: 'https://cdn.sanity.io/images/nwyyn8h9/production/dcf9ef61a6627f781a24cd7ef046a913ccedd928-3600x4500.jpg', alt: 'Perspectiva da fachada do Ares Aquarius ao entardecer' },
  { slug: 'noah', name: 'Noah Residence', summary: 'Apartamentos de 2 dormitórios, 1 suíte com sacada, varanda gourmet e plantas a partir de 76,24 m², na Vila Adyanna.', status: 'Entregue', deliveryDate: 'Novembro de 2026', presentation: ["Entregue no prazo em novembro de 2026, o Noah está pronto para morar."], legalInformation: "Projeto aprovado pela PMSJC sob nº 106909/2021, em 30/05/2022. Incorporação registrada sob R-02 na matrícula nº 265.737 do 1º Oficial de Registro de Imóveis de São José dos Campos, em 28/10/2022; patrimônio de afetação averbado sob AV-03. A infraestrutura de ar-condicionado inclui capacidade elétrica, drenos e furos; equipamentos não inclusos. Há tubulação seca para automação das persianas; a persiana automatizada do decorado não integra a unidade. O pé-direito é de 2,70 m, ou 2,50 m nos ambientes com forro. A unidade 141 possui vaga dupla. Imagens do decorado são ilustrativas; móveis, eletrodomésticos e itens de decoração não integram as unidades.", cover: 'https://cdn.sanity.io/images/nwyyn8h9/production/e5988e7279f96fb33b87c76c5cd5e0e3072b0d49-4000x3000.jpg', alt: 'Fotomontagem da torre Noah Residence na Vila Adyanna.' },
  { slug: 'neori-jardim-aquarius', name: 'Neori Jardim Aquarius', summary: 'Apartamentos de 3 dormitórios de 86,6 m² e coberturas duplex de 140,7 m², com varanda gourmet, hobby box e 1 a 3 vagas conforme a unidade.', status: 'Em obras', bedrooms: '3 dormitórios, 1 suíte', area: '86,6 m² e coberturas de 140,7 m²', parking: '1 a 3 vagas, conforme a unidade', deliveryDate: 'Março de 2027', address: 'Rua Jurema Vieira Medrado, 121', neighborhood: 'Jardim Aquarius', city: 'São José dos Campos, SP', presentation: ["São 48 apartamentos tipo de 86,6 m² e 4 coberturas duplex de 140,7 m². Os apartamentos têm 3 dormitórios, 1 suíte com sacada, varanda gourmet com guarda-corpo em vidro e hobby box. O lazer inclui piscinas adulto e infantil, prainha, playground, Espaço Kids, salão de jogos, espaço fitness, Pet Place, Espaço Zen, redário, pergolado, praça de convívio e salão de festas com espaço gourmet e terraço.", "O Neori fica ao lado da Praça Ulisses Guimarães e do Open Mall. O Pão de Açúcar fica a 2 minutos e o Carrefour a 4 minutos.", "As vagas variam de 1 a 3 conforme a unidade: os aptos 12, 14, 22 e 24 têm 1 vaga; 18 unidades têm vaga longa de 8,40 a 9,00 m, para dois carros em fila (uma vaga presa); a cobertura 134 tem 3 vagas; outras 29 unidades têm 2 vagas independentes."], legalInformation: "Informações legais: projeto aprovado pela PMSJC no processo nº 32981-9/2008, em 11/08/2008. Incorporação registrada sob R-05 na matrícula nº 196.181 do 1º Oficial de Registro de Imóveis de São José dos Campos, em 29/04/2024; patrimônio de afetação averbado sob AV-06 na mesma data. A infraestrutura de ar-condicionado inclui somente capacidade elétrica, drenos e furos; equipamentos não inclusos. Imagens ilustrativas.", cover: 'https://cdn.sanity.io/images/nwyyn8h9/production/48ab5adedf903cb03b7a62489add822dc14fae34-3083x4000.jpg', alt: 'Perspectiva da fachada do Neori Jardim Aquarius.' },
  { slug: 'believe-residence', name: 'Believe Residence', summary: 'Apartamentos de 2 dormitórios, 1 suíte e varanda gourmet; plantas de 64,60 m² e 66,75 m².', cover: '/images/believe-residence.jpg', alt: 'Fachada do Believe Residence, imagem do site oficial da Tecvale' },
  { slug: 'green-life-villa-branca', name: 'Green Life Villa Branca', summary: '72 apartamentos de 2 dormitórios, 1 suíte e varanda gourmet, com 65 m².', cover: '/images/green-life-interior-option.jpg', alt: 'Living decorado do Green Life Villa Branca, imagem do site oficial da Tecvale' },
  { slug: 'antonio-de-vimioso', name: 'Residencial Antonio de Vimioso', summary: 'Empreendimento com varanda gourmet, torre única, dois elevadores e lazer.', cover: '/images/antonio-de-vimioso.jpg', alt: 'Fachada do Residencial Antonio de Vimioso, imagem do site oficial da Tecvale' },
  { slug: 'maison-soraya', name: 'Maison Soraya', summary: '28 apartamentos de 2 dormitórios, 1 suíte, entre 61,81 m² e 64,26 m².', cover: '/images/maison-soraya.jpg', alt: 'Fachada do Maison Soraya, imagem do site oficial da Tecvale' },
  { slug: 'residencial-johanna', name: 'Residencial Johanna', summary: 'Apartamentos de 66 m² com suíte, sacada e elevador, no Jardim Califórnia.', cover: '/images/residencial-johanna.jpg', alt: 'Fachada do Residencial Johanna, imagem do site oficial da Tecvale' },
  { slug: 'condominio-mirante-do-vale', name: 'Condomínio Mirante do Vale', summary: 'Residência no Condomínio Mirante do Vale, em Jacareí. Terreno de 1.000 m² e área construída de 500 m². Entregue em agosto de 2012.', cover: '/images/condominio-mirante-do-vale.png', alt: 'Residência no Condomínio Mirante do Vale, imagem do site oficial da Tecvale' },
  { slug: 'mirante-do-vale', name: 'Mirante do Vale', summary: 'Residência no Condomínio Mirante do Vale, em Jacareí. Terreno de 1.000 m² e área construída de 620 m². Entregue em julho de 2009.', cover: '/images/mirante-do-vale.png', alt: 'Residência no Condomínio Mirante do Vale, imagem do site oficial da Tecvale' },
]

const escapeHtml = (value: string) => value.replace(/[&"<>]/g, (character) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[character]!)
const absolute = (path: string) => new URL(path, siteUrl).href

async function sanityProjects(): Promise<Project[] | null> {
  const query = '*[_type == "empreendimento" && defined(slug.current)]{"slug":slug.current,name,summary,tagline,presentation,legalInformation,neighborhood,city,address,status,bedrooms,area,parking,deliveryDate,"cover":cover.asset->url,"alt":cover.alt}'
  const url = `https://nwyyn8h9.apicdn.sanity.io/v2025-02-19/data/query/production?query=${encodeURIComponent(query)}`
  try {
    const response = await fetch(url, { cf: { cacheTtl: 300, cacheEverything: true } } as RequestInit)
    if (!response.ok) return null
    const data = await response.json() as { result?: Project[] }
    return Array.isArray(data.result) ? data.result.filter((item) => item.slug && item.name && item.summary) : null
  } catch {
    return null
  }
}

function structuredData(path: string, page: Page, project?: Project) {
  const url = absolute(path)
  const organization = { '@type': 'Organization', '@id': `${siteUrl}/#organization`, name: 'Tecvale Construtora e Incorporadora', url: siteUrl, logo: absolute('/images/logo-tecvale-preto.svg') }
  const currentPage = { '@type': path === '/sobre' ? 'AboutPage' : path === '/contato' ? 'ContactPage' : 'WebPage', '@id': `${url}#webpage`, url, name: page.name, description: page.description, inLanguage: 'pt-BR', isPartOf: { '@id': `${siteUrl}/#website` }, about: { '@id': organization['@id'] } }
  const graph: object[] = [organization, { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Tecvale', url: siteUrl, inLanguage: 'pt-BR', publisher: { '@id': organization['@id'] } }, currentPage]
  if (path !== '/') {
    const items = [{ '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` }]
    if (project) items.push({ '@type': 'ListItem', position: 2, name: 'Empreendimentos', item: absolute('/empreendimentos') })
    items.push({ '@type': 'ListItem', position: items.length + 1, name: page.name, item: url })
    graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: items })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

export async function resolveSeo(pathname: string) {
  const english = pathname === '/en' || pathname.startsWith('/en/')
  const path = (english ? pathname.slice(3) : pathname).replace(/\/$/, '') || '/'
  if (pages[path]) return { path, page: pages[path], english }
  const match = /^\/empreendimentos\/([a-z0-9-]+)$/.exec(path)
  if (!match) return { path, english }
  const published = await sanityProjects()
  const project = published?.find((item) => item.slug === match[1]) ?? projects.find((item) => item.slug === match[1])
  if (!project) return { path, english }
  return { path, english, project, page: { title: `${project.name} | Tecvale`, description: project.summary, name: project.name, image: project.cover, imageAlt: project.alt } }
}

type PrerenderProject = Omit<Pick<Project, 'slug' | 'name' | 'summary' | 'tagline' | 'presentation' | 'legalInformation' | 'neighborhood' | 'city' | 'address' | 'status' | 'bedrooms' | 'area' | 'parking' | 'deliveryDate' | 'cover' | 'alt'>, 'cover'> & {
  cover?: string | { src?: string | null; alt?: string | null } | null
}

function prerenderProject(project: PrerenderProject) {
  const facts = [
    ['Etapa', project.status],
    ['Dormitórios', project.bedrooms],
    [project.area ? 'Área' : '', project.area],
    ['Vagas', project.parking],
    ['Previsão de entrega', project.deliveryDate],
  ].filter((fact): fact is [string, string] => Boolean(fact[0] && fact[1]))
  const presentation = (project.presentation ?? []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n')
  const legalInformation = project.legalInformation
    ? `<section class="mt-10 max-w-3xl"><h2 class="text-2xl md:text-4xl">Informações legais</h2><p class="mt-4">${escapeHtml(project.legalInformation)}</p></section>`
    : ''
  const cover = typeof project.cover === 'string' ? project.cover : project.cover?.src
  const coverAlt = project.alt ?? (typeof project.cover === 'object' ? project.cover?.alt : undefined) ?? project.name
  const image = cover
    ? `<img class="mt-8 max-h-[640px] max-w-full object-contain" src="${escapeHtml(absolute(cover))}" alt="${escapeHtml(coverAlt)}" fetchpriority="high" />`
    : ''
  const imageDisclaimer = '<p class="mt-3 text-xs">Perspectivas e plantas são ilustrativas. Móveis, eletrodomésticos e itens de decoração do apartamento decorado não integram as unidades. Acabamentos conforme memorial descritivo.</p>'
  const address = [project.address, project.neighborhood, project.city].filter(Boolean).join(', ')
  return `<article class="frame-x mx-auto max-w-[1200px] py-12 md:py-20"><header><h1 class="text-4xl md:text-6xl">${escapeHtml(project.name)}</h1><p class="mt-5 max-w-3xl text-lg">${escapeHtml(project.tagline ?? project.summary)}</p></header>${image}${imageDisclaimer}<p class="mt-6 max-w-3xl">${escapeHtml(project.summary)}</p>${facts.length ? `<dl class="mt-6 grid gap-4 sm:grid-cols-2">${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>` : ''}${address ? `<p class="mt-6">${escapeHtml(address)}</p>` : ''}${presentation ? `<section class="mt-10 max-w-3xl space-y-4"><h2 class="text-2xl md:text-4xl">Sobre o empreendimento</h2>${presentation}</section>` : ''}${legalInformation}<p class="mt-8"><a href="${absolute('/contato')}?empreendimento=${encodeURIComponent(project.slug)}">Fale com a equipe sobre o ${escapeHtml(project.name)}</a></p></article>`
}

export function prerenderBody(resolved: Awaited<ReturnType<typeof resolveSeo>>, portfolio?: PrerenderProject[]) {
  const { path, page, project } = resolved
  if (project) return prerenderProject(project)

  const title = path === '/' ? 'Empreendimentos da Tecvale no Vale do Paraíba' : page?.name ?? 'Página não encontrada'
  const description = page?.description ?? 'A página solicitada não foi encontrada.'
  const listing = portfolio?.length && (path === '/' || path === '/empreendimentos')
    ? `<section class="mt-10"><h2 class="text-2xl md:text-4xl">Empreendimentos Tecvale</h2><ul class="mt-5 grid gap-6 md:grid-cols-2">${portfolio.map((item) => {
      const cover = typeof item.cover === 'string' ? item.cover : item.cover?.src
      const alt = typeof item.cover === 'object' ? item.cover?.alt : undefined
      const image = cover ? `<img class="max-h-[360px] max-w-full object-contain" src="${escapeHtml(absolute(cover))}" alt="${escapeHtml(alt ?? item.name)}" loading="lazy" />` : ''
      return `<li>${image}<a href="${absolute(`/empreendimentos/${encodeURIComponent(item.slug)}`)}"><strong>${escapeHtml(item.name)}</strong></a><p>${escapeHtml(item.summary)}</p></li>`
    }).join('')}</ul></section>`
    : ''
  return `<main class="frame-x mx-auto max-w-[1200px] py-12 md:py-20"><h1 class="text-4xl md:text-6xl">${escapeHtml(title)}</h1><p class="mt-5 max-w-3xl text-lg">${escapeHtml(description)}</p>${listing}</main>`
}

export function seoResponse(html: string, resolved: Awaited<ReturnType<typeof resolveSeo>>, asset: Response, body: string) {
  const { path, page, english, project } = resolved
  const found = Boolean(page)
  const metadata = page ?? { title: 'Página não encontrada | Tecvale', description: 'A página solicitada não foi encontrada.', name: 'Página não encontrada' }
  const url = absolute(path)
  const image = absolute(metadata.image ?? fallbackImage)
  const imageAlt = metadata.imageAlt ?? 'Perspectiva do Ares Aquarius e da região ao entardecer'
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="robots" content="${found && !english ? 'index, follow' : 'noindex, follow'}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pt_BR" />',
    '<meta property="og:site_name" content="Tecvale" />',
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...found && !english ? [`<script type="application/ld+json" id="page-structured-data">${structuredData(path, metadata, project)}</script>`] : [],
  ].join('\n    ')
  const cleaned = html
    .replace(/<div\s+id="root"><\/div>/i, `<div id="root">${body}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\b[\s\S]*?\/>/gi, (tag) => /\b(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"/.test(tag) ? '' : tag)
    .replace(/<link\b[^>]*rel="canonical"[^>]*\/>/gi, '')
    .replace(/<html\s+lang="[^"]*"/i, '<html lang="pt-BR"')
    .replace('</head>', `    ${tags}\n  </head>`)
  const headers = new Headers(asset.headers)
  headers.set('Content-Type', 'text/html; charset=UTF-8')
  headers.set('Cache-Control', `public, max-age=0, s-maxage=${path === '/' && !english ? 60 : 300}`)
  if (path === '/' && !english) headers.set('Cache-Tag', 'home-portfolio')
  return new Response(cleaned, { status: found ? 200 : 404, headers })
}

export async function sitemapResponse() {
  const published = await sanityProjects()
  const slugs = new Set([...projects.filter((item) => !['ares-aquarius', 'noah', 'neori-jardim-aquarius'].includes(item.slug)).map((item) => item.slug), ...(published ?? projects.slice(0, 3)).map((item) => item.slug)])
  const urls = [...Object.keys(pages), ...[...slugs].map((slug) => `/empreendimentos/${slug}`)]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${escapeHtml(absolute(path))}</loc></url>`).join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=UTF-8', 'Cache-Control': 'public, max-age=0, s-maxage=300' } })
}
