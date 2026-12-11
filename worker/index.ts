import { cache } from 'cloudflare:workers'
import { prerenderBody, resolveSeo, seoResponse, sitemapResponse } from './seo'
import { summaryQuery } from '../src/content/portfolioQuery'
import { orderEmpreendimentos } from '../src/content/orderEmpreendimentos'
import { sanityImageSrcSet, sanityImageUrl } from '../src/content/sanityImageUrls'
import type { SanityProject } from '../src/content/empreendimentosSanity'

type WorkerEnvironment = {
  ASSETS: { fetch: (request: Request) => Promise<Response> }
  VITE_SANITY_PROJECT_ID?: string
  VITE_SANITY_DATASET?: string
  SANITY_WEBHOOK_SECRET?: string
  IMOBILEAD_WEBHOOK_URL?: string
  AI: { run: (model: string, input: { messages: { role: string; content: string }[]; temperature: number; max_completion_tokens: number; chat_template_kwargs: { enable_thinking: boolean } }) => Promise<{ response?: string; choices?: { message?: { content?: string } }[] }> }
}

async function homePortfolio(env: WorkerEnvironment): Promise<SanityProject[] | undefined> {
  if (!env.VITE_SANITY_PROJECT_ID || !env.VITE_SANITY_DATASET) return undefined
  const endpoint = `https://${env.VITE_SANITY_PROJECT_ID}.api.sanity.io/v2025-02-19/data/query/${env.VITE_SANITY_DATASET}?query=${encodeURIComponent(summaryQuery)}`
  try {
    const response = await fetch(endpoint, { cache: 'no-store' })
    if (!response.ok) return undefined
    const data = await response.json() as { result?: SanityProject[] }
    return Array.isArray(data.result) ? data.result : undefined
  } catch (error) {
    console.error('Failed to load home portfolio.', error)
    return undefined
  }
}

async function validSanitySignature(request: Request, secret: string) {
  const match = /^t=(\d+),v1=([A-Za-z0-9_-]+)$/.exec(request.headers.get('sanity-webhook-signature') ?? '')
  if (!match || Math.abs(Date.now() - Number(match[1])) > 5 * 60_000) return false
  const body = await request.text()
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  const encoded = match[2].replace(/-/g, '+').replace(/_/g, '/')
  let signature: Uint8Array
  try {
    signature = Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0))
  } catch {
    return false
  }
  return crypto.subtle.verify('HMAC', key, signature, new TextEncoder().encode(`${match[1]}.${body}`))
}

async function invalidateHome(request: Request, env: WorkerEnvironment) {
  if (request.method !== 'POST') return json({ error: 'Método não permitido.' }, 405, { Allow: 'POST' })
  if (!env.SANITY_WEBHOOK_SECRET) return json({ error: 'Webhook não configurado.' }, 503)
  try {
    if (!await validSanitySignature(request, env.SANITY_WEBHOOK_SECRET)) return json({ error: 'Assinatura inválida.' }, 401)
    const result = await cache.purge({ tags: ['home-portfolio'] })
    if (!result.success) {
      console.error('Home cache purge failed.', result.errors)
      return json({ error: 'Falha ao limpar o cache.' }, 503)
    }
    return json({ ok: true })
  } catch (error) {
    console.error('Sanity webhook failed.', error)
    return json({ error: 'Falha ao processar o webhook.' }, 503)
  }
}

function homeHtml(html: string, records: SanityProject[]) {
  const attribute = (value: string) => value.replace(/[&"<>]/g, (character) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[character]!)
  const valid = records.filter((project) => project.name && project.slug && project.cover?.src && project.neighborhood && project.city && ['Lançamento', 'Em obras', 'Entregue'].includes(project.status ?? ''))
  const first = orderEmpreendimentos(valid as (SanityProject & { status: 'Lançamento' | 'Em obras' | 'Entregue' })[], 'status')[0]
  const links = [
    { src: first?.heroMobile?.src, media: '(max-width: 767px)' },
    { src: first?.heroDesktop?.src ?? first?.cover?.src, media: first?.heroMobile?.src ? '(min-width: 768px)' : undefined },
  ].flatMap(({ src, media }) => {
    if (!src) return []
    const srcSet = sanityImageSrcSet(src)
    const attributes = [
      'rel="preload"', 'as="image"', `href="${attribute(sanityImageUrl(src, 1600))}"`,
      srcSet ? `imagesrcset="${attribute(srcSet)}"` : '',
      'imagesizes="100vw"', 'fetchpriority="high"', media ? `media="${media}"` : '',
    ].filter(Boolean).join(' ')
    return [`<link ${attributes} />`]
  })
  const data = JSON.stringify(records).replace(/</g, '\\u003c')
  return html.replace('</head>', `${links.join('\n')}\n<script id="initial-portfolio" type="application/json">${data}</script>\n</head>`)
}

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  })
}

async function translate(source: string, request: Request, env: WorkerEnvironment) {
  const leading = source.match(/^\s*/)?.[0] ?? ''
  const trailing = source.match(/\s*$/)?.[0] ?? ''
  const bytes = new TextEncoder().encode(source)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  const key = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
  const cache = (caches as CacheStorage & { default: Cache }).default
  const cacheRequest = new Request(new URL(`/translations/pt-en/v4/${key}`, request.url))
  const cached = await cache.match(cacheRequest)
  if (cached) return cached.text()
  const response = await env.AI.run('@cf/google/gemma-4-26b-a4b-it', {
    messages: [
      { role: 'system', content: 'Translate Brazilian Portuguese website text into natural English. This is a real estate developer website. Use development for empreendimento, floor plan for planta, parking space for vaga, and en-suite bedroom for suíte when appropriate. Preserve names, addresses, numbers, units, punctuation, and all [[KEEP_0]] style tokens exactly. Return only the translation, with no explanation or quotation marks.' },
      { role: 'user', content: source.trim() },
    ],
    temperature: 0,
    max_completion_tokens: 500,
    chat_template_kwargs: { enable_thinking: false },
  })
  const translated = response.response ?? response.choices?.[0]?.message?.content
  if (!translated) throw new Error('Empty translation')
  const sourceNumbers = source.match(/\d+(?:[.,]\d+)*/g) ?? []
  const translatedNumbers = translated.match(/\d+(?:[.,]\d+)*/g) ?? []
  let numberIndex = 0
  const preserved = sourceNumbers.length === translatedNumbers.length
    ? translated.replace(/\d+(?:[.,]\d+)*/g, () => sourceNumbers[numberIndex++])
    : translated
  const result = `${leading}${preserved.trim()}${trailing}`
  await cache.put(cacheRequest, new Response(result, { headers: { 'Cache-Control': 'public, max-age=2592000' } }))
  return result
}

async function submitContact(request: Request, env: WorkerEnvironment) {
  if (request.method !== 'POST') return json({ error: 'Método não permitido.' }, 405, { Allow: 'POST' })
  const origin = request.headers.get('Origin')
  const currentUrl = new URL(request.url)
  let localPreview = false
  if (origin && ['localhost', '127.0.0.1'].includes(currentUrl.hostname)) {
    try {
      const source = new URL(origin)
      localPreview = source.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(source.hostname)
    } catch {
      localPreview = false
    }
  }
  if (origin && origin !== currentUrl.origin && !localPreview) return json({ error: 'Origem não permitida.' }, 403)
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json({ error: 'Formato inválido.' }, 415)
  const rawBody = await request.text()
  if (rawBody.length > 10_000) return json({ error: 'Formulário muito grande.' }, 413)
  const body = await Promise.resolve().then(() => JSON.parse(rawBody)).catch(() => null) as Record<string, unknown> | null
  const strings = ['nome', 'telefone', 'email', 'mensagem', 'assunto', 'preferencias']
  if (!body || strings.some((key) => typeof body[key] !== 'string' || (body[key] as string).length > 2000)
    || !['geral', 'empreendimentos', 'clientes'].includes(String(body.assuntoId))
    || (body.empreendimento !== null && (typeof body.empreendimento !== 'string' || body.empreendimento.length > 200))
    || typeof body.nome !== 'string' || body.nome.trim().length < 5
    || typeof body.telefone !== 'string' || !/^[1-9]{2}9?\d{8}$/.test(body.telefone.replace(/\D/g, ''))
    || typeof body.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email.trim())
    || typeof body.mensagem !== 'string' || body.mensagem.trim().length < 10
    || typeof body.preferencias !== 'string' || body.preferencias.length > 80) {
    return json({ error: 'Dados do formulário inválidos.' }, 400)
  }
  if (!env.IMOBILEAD_WEBHOOK_URL) return json({ error: 'O recebimento do formulário ainda não foi configurado.' }, 503)
  let webhookUrl: URL
  try {
    webhookUrl = new URL(env.IMOBILEAD_WEBHOOK_URL)
    if (webhookUrl.protocol !== 'https:') throw new Error('HTTPS required')
  } catch {
    return json({ error: 'Configuração do formulário inválida.' }, 503)
  }
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        nome: body.nome,
        email: body.email,
        telefone: (body.telefone as string).replace(/\D/g, ''),
        produto: body.empreendimento || body.assunto,
        observacao: `Assunto: ${body.assunto}\nPreferência de retorno: ${body.preferencias}\n\n${body.mensagem}`,
      }),
    })
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`)
    return json({ ok: true }, 200)
  } catch (error) {
    console.error('Contact webhook failed', error)
    return json({ error: 'Não foi possível enviar sua mensagem. Tente novamente.' }, 502)
  }
}

export default {
  async fetch(request: Request, env: WorkerEnvironment): Promise<Response> {
    const { pathname } = new URL(request.url)

    if (pathname === '/empreendimentos/neori-residence' && (request.method === 'GET' || request.method === 'HEAD')) {
      const destination = new URL(request.url)
      destination.pathname = '/empreendimentos/neori-jardim-aquarius'
      return Response.redirect(destination.toString(), 301)
    }

    if (pathname.startsWith('/api/')) {
      if (pathname === '/api/sanity-webhook') return invalidateHome(request, env)
      if (pathname === '/api/contact') return submitContact(request, env)
      if (pathname === '/api/translate') {
        if (request.method !== 'POST') return json({ error: 'Método não permitido.' }, 405, { Allow: 'POST' })
        const origin = request.headers.get('Origin')
        const currentUrl = new URL(request.url)
        let localPreview = false
        if (origin && ['localhost', '127.0.0.1'].includes(currentUrl.hostname)) {
          try {
            const source = new URL(origin)
            localPreview = source.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(source.hostname)
          } catch {
            localPreview = false
          }
        }
        if (origin && origin !== currentUrl.origin && !localPreview) return json({ error: 'Origem não permitida.' }, 403)
        if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json({ error: 'Formato inválido.' }, 415)
        const body = await request.json().catch(() => null) as { texts?: unknown } | null
        if (!Array.isArray(body?.texts) || body.texts.length > 8 || body.texts.some((value) => typeof value !== 'string' || value.length > 1200)) {
          return json({ error: 'Textos inválidos.' }, 400)
        }
        try {
          const translations: string[] = []
          for (let index = 0; index < body.texts.length; index += 8) {
            const group = body.texts.slice(index, index + 8) as string[]
            translations.push(...await Promise.all(group.map((source) => translate(source, request, env))))
          }
          return json({ translations }, 200, { 'Cache-Control': 'public, max-age=3600' })
        } catch (error) {
          console.error('Translation failed', error)
          return json({ error: 'Não foi possível traduzir o conteúdo.' }, 502)
        }
      }
      return json({ error: 'Rota de API não encontrada.' }, 404)
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request)
    if (pathname === '/sitemap.xml') return sitemapResponse()
    if (pathname.startsWith('/images/') || pathname.startsWith('/assets/') || pathname === '/robots.txt') return env.ASSETS.fetch(request)
    const asset = await env.ASSETS.fetch(new Request(new URL('/', request.url)))
    const resolved = await resolveSeo(pathname)
    const portfolio = pathname === '/' || pathname === '/empreendimentos' ? await homePortfolio(env) : undefined
    const html = await asset.text()
    const initialPortfolio = portfolio?.flatMap((project) => project.name && project.slug && project.summary
      ? [{ ...project, name: project.name, slug: project.slug, summary: project.summary }]
      : undefined)
    const initialHtml = pathname === '/' && portfolio ? homeHtml(html, portfolio) : html
    return seoResponse(initialHtml, resolved, asset, prerenderBody(resolved, initialPortfolio))
  },
}
