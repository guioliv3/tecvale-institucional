import { useEffect, useState } from 'react'
import { portfolioEmpreendimentos, type Empreendimento } from '@/content/empreendimentos'
import { fetchPortfolioEmpreendimentos, hasSanityPortfolio, initialPortfolio } from '@/content/empreendimentosSanity'

export function useEmpreendimentos(enabled = true) {
  const [projects, setProjects] = useState<Empreendimento[]>(() => initialPortfolio() ?? portfolioEmpreendimentos)
  const [loading, setLoading] = useState(enabled && hasSanityPortfolio && !initialPortfolio())
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let active = true
    fetchPortfolioEmpreendimentos()
      .then((loadedProjects) => {
        if (active) setProjects(loadedProjects)
      })
      .catch((error: unknown) => {
        console.error('Failed to load Sanity projects.', error)
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [enabled])

  return { projects, loading, error }
}
