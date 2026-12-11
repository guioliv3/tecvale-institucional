import english from './en.json'
import portuguese from './pt-BR.json'

export type TranslationKey = keyof typeof english

export function isEnglish() {
  return window.location.pathname === '/en' || window.location.pathname.startsWith('/en/')
}

export function t(key: TranslationKey) {
  return isEnglish() ? english[key] : portuguese[key]
}
