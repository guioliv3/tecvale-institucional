import { useEffect, useRef, useState } from 'react'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { t } from '@/features/i18n'

const instagramUrl = 'https://www.instagram.com/tecvaleconstrutora/'
const curatorScriptUrl = 'https://cdn.curator.io/published/3539dab1-8d08-4f63-9b6a-c15b4f9640f4.js'

export function InstagramSection() {
  const elfsightRef = useRef<HTMLDivElement>(null)
  const [showCurator, setShowCurator] = useState(false)

  useEffect(() => {
    const elfsight = elfsightRef.current
    if (!elfsight) return

    let settled = false
    let loadedCheck: number | undefined
    const hasFeed = () => elfsight.getBoundingClientRect().height > 240
    const settleIfLoaded = () => {
      if (settled) return
      if (!hasFeed()) {
        if (loadedCheck !== undefined) clearTimeout(loadedCheck)
        loadedCheck = undefined
        return
      }
      if (loadedCheck !== undefined) return

      loadedCheck = window.setTimeout(() => {
        loadedCheck = undefined
        if (!hasFeed() || settled) return
        settled = true
        clearTimeout(timeout)
        mutationObserver.disconnect()
        resizeObserver.disconnect()
      }, 2000)
    }
    const mutationObserver = new MutationObserver(settleIfLoaded)
    const resizeObserver = new ResizeObserver(settleIfLoaded)
    mutationObserver.observe(elfsight, { childList: true, subtree: true })
    resizeObserver.observe(elfsight)

    const timeout = window.setTimeout(() => {
      if (settled) return
      settled = true
      if (loadedCheck !== undefined) clearTimeout(loadedCheck)
      setShowCurator(true)
      elfsight.hidden = true

      const script = document.createElement('script')
      script.src = curatorScriptUrl
      script.async = true
      script.charset = 'UTF-8'
      document.body.append(script)
      mutationObserver.disconnect()
      resizeObserver.disconnect()
    }, 12000)
    settleIfLoaded()

    return () => {
      clearTimeout(timeout)
      if (loadedCheck !== undefined) clearTimeout(loadedCheck)
      mutationObserver.disconnect()
      resizeObserver.disconnect()
    }
  }, [])

  return (
    <section data-reveal className="py-20 md:py-28">
      <div className="frame-x mx-auto max-w-[1600px]">
        <div className="grid items-end gap-8 border-t border-ink/15 pt-8 md:grid-cols-12 md:gap-12 md:pt-10">
          <div className="md:col-span-8">
            <Eyebrow>Instagram · @tecvaleconstrutora</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-3xl md:text-5xl">{t('followInstagram')}</h2>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 text-sm text-wine transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine md:col-span-4 md:justify-self-end"
          >
            {t('viewInstagram')}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div
          ref={elfsightRef}
          className="elfsight-app-2b43843b-1571-41de-9b07-4d5f6044a862 mt-8 lg:mt-10"
          data-elfsight-app-lazy
        />
        {showCurator && (
          <div className="mt-8 lg:mt-10">
            <div id="curator-feed-default-feed-layout">
              <a href="https://curator.io" target="_blank" rel="noopener noreferrer" className="crt-logo crt-tag">
                Powered by Curator.io
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
