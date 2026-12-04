import { useEffect } from 'react'

export function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const root = document.getElementById('conteudo')
    if (!root) return

    const observed = new WeakSet<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-revealed', '')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })

    const observeNew = () => {
      root.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((element) => {
        if (observed.has(element)) return
        observed.add(element)
        observer.observe(element)
      })
    }

    observeNew()
    const mutations = new MutationObserver(observeNew)
    mutations.observe(root, { childList: true, subtree: true })
    return () => {
      mutations.disconnect()
      observer.disconnect()
    }
  }, [])

  return null
}
