import { t, type TranslationKey } from '@/features/i18n'

const translatedLabels: Record<string, TranslationKey> = {
  'A Tecvale': 'about', 'Contato': 'contact', 'Empreendimentos': 'developments',
  'Neste empreendimento': 'thisDevelopment', 'Nossa história': 'ourStory',
  'Trajetória': 'trajectory', 'Nossa essência': 'ourEssence', 'Nossos resultados': 'ourResults',
  'Como construímos': 'howWeBuild', 'Responsabilidade': 'responsibility', 'Avaliações': 'reviews',
  'Mensagem': 'message', 'Contato direto': 'directContact', 'Localização': 'location',
  'Dúvidas frequentes': 'faq', 'Apresentação': 'overview', 'Galeria': 'gallery',
  'Diferenciais e lazer': 'featuresAndAmenities', 'Plantas e tipologias': 'plansAndUnitTypes',
  'Etapa e ficha técnica': 'statusAndSpecs', 'Informações legais': 'legalInformation',
  'Contato comercial': 'salesContact', 'Outros empreendimentos': 'otherDevelopments',
}

const localized = (value: string) => translatedLabels[value] ? t(translatedLabels[value]) : value

export type PageSection = {
  id: string;
  label: string;
};

export function PageSectionNav({
  title,
  sections,
  visible,
  sidebarAt = "xl",
}: {
  title: string;
  sections: PageSection[];
  visible: boolean;
  sidebarAt?: "md" | "xl";
}) {
  return (
    <aside
      aria-hidden={!visible}
      className={`min-w-0 transition-[opacity,transform,visibility] duration-500 ease-out motion-reduce:transition-none ${visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
    >
      <p className="mb-4 text-[10px] uppercase tracking-[0.12em] text-muted">{localized(title)}</p>
      <nav
        aria-label={`${t('onThisPage')} ${localized(title)}`}
        className={`-mx-4 min-w-0 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${sidebarAt === "xl" ? "xl:mx-0 xl:overflow-visible xl:px-0" : "md:mx-0 md:overflow-visible md:px-0"}`}
      >
        <ul className={`flex w-max gap-3 ${sidebarAt === "xl" ? "xl:w-auto xl:flex-col xl:gap-0" : "md:w-auto md:flex-col md:gap-0"}`}>
          {sections.map(({ id, label }) => (
            <li key={id} className={`shrink-0 ${sidebarAt === "xl" ? "xl:shrink" : "md:shrink"}`}>
              <a
                href={`#${id}`}
                className="group inline-flex min-h-11 cursor-pointer items-center py-2 text-xs text-muted transition-colors hover:text-ink"
              >
                <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-wine after:transition-transform group-hover:after:scale-x-100">
                  {localized(label)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
