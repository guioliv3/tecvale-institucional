import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { t } from '@/features/i18n'

type Consent = { analytics: boolean; marketing: boolean }
type Gtag = (...args: unknown[]) => void
type Fbq = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
    fbq?: Fbq
    __tecvaleGaIds?: Set<string>
    __tecvalePixelIds?: Set<string>
  }
}

const storageKey = 'tecvale-cookie-consent-v1'
const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? ''
const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim() ?? ''
const configured = Boolean(gaId || pixelId)
const preferencesEvent = 'tecvale:open-cookie-preferences'

function readConsent(): Consent | null {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as Partial<Consent> | null
    if (!value || typeof value.analytics !== 'boolean' || typeof value.marketing !== 'boolean') return null
    return {
      analytics: Boolean(gaId && value.analytics),
      marketing: Boolean(pixelId && value.marketing),
    }
  } catch {
    return null
  }
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(preferencesEvent))
}

export function hasTrackingConfigured() {
  return configured
}

function initializeGoogleTag(id: string) {
  window.dataLayer ??= []
  window.gtag ??= function (...args: unknown[]) { window.dataLayer!.push(args) }
  window.__tecvaleGaIds ??= new Set()
  if (!document.getElementById('tecvale-google-tag')) {
    const script = document.createElement('script')
    script.id = 'tecvale-google-tag'
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
    document.head.append(script)
    window.gtag('js', new Date())
  }
  if (!window.__tecvaleGaIds.has(id)) {
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    window.gtag('config', id, { send_page_view: false })
    window.__tecvaleGaIds.add(id)
  }
}

function initializeMetaPixel(id: string) {
  window.__tecvalePixelIds ??= new Set()
  if (window.__tecvalePixelIds.has(id)) {
    window.fbq?.('consent', 'grant')
    return
  }

  const fbq: Fbq = window.fbq ?? function (...args: unknown[]) {
    const queued = fbq as Fbq & { callMethod?: Fbq; queue?: unknown[]; loaded?: boolean; version?: string }
    if (queued.callMethod) queued.callMethod(...args)
    else (queued.queue ??= []).push(args)
  }
  const queued = fbq as Fbq & { queue?: unknown[]; loaded?: boolean; version?: string }
  queued.queue ??= []
  queued.loaded = true
  queued.version = '2.0'
  window.fbq = fbq
  window.fbq('consent', 'revoke')
  window.fbq('init', id)
  window.fbq('consent', 'grant')
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.append(script)
  window.__tecvalePixelIds.add(id)
}

export function TrackingConsent() {
  const { pathname, search } = useLocation()
  const [consent, setConsent] = useState<Consent | null>(() => readConsent())
  const [open, setOpen] = useState(() => configured && !readConsent())
  const [customizing, setCustomizing] = useState(false)
  const [draft, setDraft] = useState<Consent>(() => readConsent() ?? { analytics: false, marketing: false })
  const lastGooglePage = useRef('')
  const lastPixelPage = useRef('')

  useEffect(() => {
    if (!configured) return
    const openPreferences = () => {
      setDraft(readConsent() ?? { analytics: false, marketing: false })
      setCustomizing(true)
      setOpen(true)
    }
    window.addEventListener(preferencesEvent, openPreferences)
    return () => window.removeEventListener(preferencesEvent, openPreferences)
  }, [])

  useEffect(() => {
    if (!gaId) return
    if (consent?.analytics) {
      const win = window as unknown as Record<string, unknown>
      win[`ga-disable-${gaId}`] = false
      initializeGoogleTag(gaId)
      window.gtag?.('consent', 'update', { analytics_storage: 'granted' })
    } else {
      const win = window as unknown as Record<string, unknown>
      win[`ga-disable-${gaId}`] = true
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    }
  }, [consent?.analytics])

  useEffect(() => {
    if (!pixelId) return
    if (consent?.marketing) initializeMetaPixel(pixelId)
    else if (window.__tecvalePixelIds?.has(pixelId)) window.fbq?.('consent', 'revoke')
  }, [consent?.marketing])

  useEffect(() => {
    if (consent?.analytics && gaId && window.gtag) {
      const page = `${pathname}${search}`
      if (lastGooglePage.current !== page) {
        lastGooglePage.current = page
        window.gtag('event', 'page_view', { page_path: page, page_title: document.title })
      }
    }
    if (consent?.marketing && pixelId && window.fbq) {
      const page = `${pathname}${search}`
      if (lastPixelPage.current !== page) {
        lastPixelPage.current = page
        window.fbq('track', 'PageView')
      }
    }
  }, [consent?.analytics, consent?.marketing, pathname, search])

  function saveConsent(next: Consent) {
    const selected = {
      analytics: Boolean(gaId && next.analytics),
      marketing: Boolean(pixelId && next.marketing),
    }
    try { localStorage.setItem(storageKey, JSON.stringify(selected)) } catch { /* Consent still applies for this visit. */ }
    setConsent(selected)
    setDraft(selected)
    setOpen(false)
    setCustomizing(false)
  }

  if (!configured || !open) return null

  return (
    <section role="dialog" aria-labelledby="cookie-consent-title" className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl border border-ink/15 bg-page p-5 text-ink shadow-xl sm:inset-x-6 sm:bottom-6 sm:p-6">
      <h2 id="cookie-consent-title" className="font-serif text-xl">{t('cookieConsentTitle')}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{t('cookieConsentDescription')}</p>

      {customizing && (
        <div className="mt-4 grid gap-3 border-y border-ink/15 py-4 sm:grid-cols-2">
          {gaId && <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={draft.analytics} onChange={(event) => setDraft((value) => ({ ...value, analytics: event.target.checked }))} className="mt-1 accent-wine" /><span><span className="block font-medium">{t('analyticsCookies')}</span><span className="text-muted">{t('analyticsCookiesDescription')}</span></span></label>}
          {pixelId && <label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={draft.marketing} onChange={(event) => setDraft((value) => ({ ...value, marketing: event.target.checked }))} className="mt-1 accent-wine" /><span><span className="block font-medium">{t('marketingCookies')}</span><span className="text-muted">{t('marketingCookiesDescription')}</span></span></label>}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => saveConsent({ analytics: Boolean(gaId), marketing: Boolean(pixelId) })} className="min-h-11 bg-wine px-4 text-sm text-white hover:bg-wine-dark">{t('acceptAllCookies')}</button>
        <button type="button" onClick={() => saveConsent({ analytics: false, marketing: false })} className="min-h-11 border border-ink/20 px-4 text-sm hover:border-ink">{t('rejectOptionalCookies')}</button>
        {customizing
          ? <button type="button" onClick={() => saveConsent(draft)} className="min-h-11 border border-ink/20 px-4 text-sm hover:border-ink">{t('saveCookiePreferences')}</button>
          : <button type="button" onClick={() => { setDraft(consent ?? { analytics: false, marketing: false }); setCustomizing(true) }} className="min-h-11 border border-ink/20 px-4 text-sm hover:border-ink">{t('customizeCookies')}</button>}
      </div>
    </section>
  )
}
