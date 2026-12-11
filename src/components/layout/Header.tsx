import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { nav } from '@/content/site'
import { t } from '@/features/i18n'

const navTranslationKeys: Record<string, 'home' | 'developments' | 'about' | 'contact'> = {
  '/': 'home',
  '/empreendimentos': 'developments',
  '/sobre': 'about',
  '/contato': 'contact',
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [renderMenu, setRenderMenu] = useState(false)
  const { pathname } = useLocation()
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    if (open || !renderMenu) return
    const timer = window.setTimeout(() => setRenderMenu(false), 180)
    return () => window.clearTimeout(timer)
  }, [open, renderMenu])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-page">
      <div className="frame-x mx-auto grid h-20 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center">
        <button
          ref={btn}
          type="button"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? t('closeMenu') : t('openMenu')}
          onClick={() => {
            if (!open) setRenderMenu(true)
            setOpen((v) => !v)
          }}
          className="group relative z-50 flex h-11 w-11 cursor-pointer flex-col items-start justify-center gap-2 justify-self-start transition-colors hover:text-wine active:scale-95"
        >
          <span className={`h-px bg-ink transition-[width,transform,background-color] duration-200 ease-out group-hover:bg-wine ${open ? 'w-6 translate-y-[4px] rotate-45' : 'w-7'}`} />
          <span className={`h-px bg-ink transition-[width,transform,background-color] duration-200 ease-out group-hover:bg-wine ${open ? 'w-6 -translate-y-[4px] -rotate-45' : 'w-7'}`} />
        </button>
        <Link to="/" aria-label="Tecvale, página inicial" className="justify-self-center">
          <img src="/images/logo-tecvale-vermelho.svg" alt="Tecvale" className="w-20 sm:w-32 md:w-40" />
        </Link>
        <div translate="no" aria-label={t('language')} className="flex min-h-11 items-center justify-self-end text-[10px] uppercase tracking-[0.12em] sm:text-xs">
          <Link to="/contato" className="mr-3 hidden min-h-9 items-center whitespace-nowrap border border-ink/20 px-3 text-ink transition-colors hover:border-wine hover:bg-wine hover:text-white md:inline-flex">{t('contactUs')}</Link>
          <a href={`${pathname}${window.location.search}${window.location.hash}`} lang="pt-BR" aria-current={window.location.pathname.startsWith('/en') ? undefined : 'page'} className={window.location.pathname.startsWith('/en') ? 'inline-flex min-h-11 min-w-6 items-center justify-center text-muted hover:text-wine sm:min-w-8' : 'inline-flex min-h-11 min-w-6 items-center justify-center text-ink sm:min-w-8'}>PT</a>
          <span aria-hidden="true" className="mx-1 text-muted sm:mx-2">|</span>
          <a href={`/en${pathname}${window.location.search}${window.location.hash}`} lang="en" aria-current={window.location.pathname.startsWith('/en') ? 'page' : undefined} className={window.location.pathname.startsWith('/en') ? 'inline-flex min-h-11 min-w-6 items-center justify-center text-ink sm:min-w-8' : 'inline-flex min-h-11 min-w-6 items-center justify-center text-muted hover:text-wine sm:min-w-8'}>EN</a>
        </div>
      </div>

      {renderMenu && (
        <nav id="menu-principal" aria-label={t('mainNavigation')} aria-hidden={!open} inert={!open} className={`${open ? 'menu-enter' : 'menu-exit'} fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-page pt-4`}>
          <ul className="frame-x mx-auto flex max-w-5xl flex-col gap-2 py-8">
            {nav.filter((item) => item.to !== '/contato#faq' && item.to !== '/politica-de-privacidade').map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block py-2 font-serif text-4xl font-normal transition-colors hover:text-wine md:text-6xl ${isActive ? 'text-wine' : ''}`
                  }
                >
                  {navTranslationKeys[item.to] ? t(navTranslationKeys[item.to]) : item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
