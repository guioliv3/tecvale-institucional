import { TextLink } from '@/components/ui/TextLink'
import { t } from '@/features/i18n'

export function IntroSection() {
  return (
    <section data-reveal className="frame-x mx-auto max-w-[1600px] pt-24 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mt-6 text-3xl leading-snug md:text-5xl md:leading-tight">
          {t('quote')}
        </h2>
        <p className="mx-auto mt-6 text-sm tracking-wide text-muted">
          {t('verse')}
        </p>
        <div className="mt-10"><TextLink to="/sobre">{t('getToKnowTecvale')}</TextLink></div>
      </div>
    </section>
  )
}
