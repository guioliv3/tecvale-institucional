import { createBrowserRouter } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, lazy: () => import('@/pages/HomePage').then(({ HomePage }) => ({ Component: HomePage })) },
      { path: 'empreendimentos', lazy: () => import('@/pages/CatalogoPage').then(({ CatalogoPage }) => ({ Component: CatalogoPage })) },
      { path: 'empreendimentos/:slug', lazy: () => import('@/pages/EmpreendimentoPage').then(({ EmpreendimentoPage }) => ({ Component: EmpreendimentoPage })) },
      { path: 'sobre', lazy: () => import('@/pages/SobrePage').then(({ SobrePage }) => ({ Component: SobrePage })) },
      { path: 'contato', lazy: () => import('@/pages/ContatoPage').then(({ ContatoPage }) => ({ Component: ContatoPage })) },
      { path: 'politica-de-privacidade', lazy: () => import('@/pages/PrivacidadePage').then(({ PrivacidadePage }) => ({ Component: PrivacidadePage })) },
      { path: '*', lazy: () => import('@/pages/NotFoundPage').then(({ NotFoundPage }) => ({ Component: NotFoundPage })) },
    ],
  },
], { basename: window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? '/en' : '/' })
