import { office } from '@/content/site'
import { PageSectionNav } from '@/components/ui/PageSectionNav'
import { hasTrackingConfigured, openCookiePreferences } from '@/components/layout/TrackingConsent'
import { t } from '@/features/i18n'

const sections = [
  { id: 'dados-coletados', label: 'Dados coletados' },
  { id: 'finalidade', label: 'Finalidade do tratamento' },
  { id: 'base-legal', label: 'Base legal' },
  { id: 'compartilhamento', label: 'Compartilhamento' },
  { id: 'cookies', label: 'Cookies e rastreamento' },
  { id: 'armazenamento', label: 'Armazenamento e segurança' },
  { id: 'direitos', label: 'Direitos do titular' },
  { id: 'canal', label: 'Canal de comunicação' },
  { id: 'alteracoes', label: 'Alterações desta política' },
]

const bodyClass = 'mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-muted'

export function Privacidade() {
  return (
    <div className="frame-x mx-auto max-w-[1600px] pb-24 pt-12 md:pb-36 md:pt-20">
      <header className="max-w-4xl pb-12 md:pb-16">
        <h1 className="text-4xl leading-tight md:text-6xl">Política de privacidade e proteção de dados</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Saiba quais dados pessoais são tratados pela Tecvale, para quais finalidades e como exercer seus direitos.
        </p>
        <p className="mt-4 text-xs text-muted">Última atualização: 11 de dezembro de 2026</p>
      </header>

      <div className="grid gap-10 border-t border-ink/15 pt-8 xl:grid-cols-[180px_minmax(0,1fr)] xl:gap-8 md:pt-10">
        <div className="min-w-0 xl:sticky xl:top-32 xl:h-fit">
          <PageSectionNav title="Nesta política" sections={sections} visible />
        </div>

        <article className="min-w-0">
          <p className="max-w-3xl text-base leading-relaxed text-muted">
            Esta Política de Privacidade descreve como a TECVALE CONSTRUTORA E INCORPORADORA LTDA., CNPJ 15.479.721/0001-01 ("Controlador"), coleta, utiliza, armazena e protege os dados pessoais dos usuários ("Titular") por meio deste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
          </p>

          <section id="dados-coletados" aria-labelledby="dados-coletados-title" className="scroll-mt-28 border-t border-ink/15 mt-12 py-12 md:mt-16 md:py-16">
            <h2 id="dados-coletados-title" className="text-2xl md:text-4xl">1. Dados coletados</h2>
            <p className={bodyClass}>
              Ao preencher o formulário de contato, coletamos nome completo, e-mail, telefone, mensagem, assunto, empreendimento de interesse e preferência de retorno, quando informada.
            </p>
          </section>

          <section id="finalidade" aria-labelledby="finalidade-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="finalidade-title" className="text-2xl md:text-4xl">2. Finalidade do tratamento</h2>
            <p className={bodyClass}>Os dados informados no formulário são encaminhados à equipe Tecvale e utilizados para:</p>
            <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-muted">
              <li>Atendimento comercial e envio de informações sobre os empreendimentos da Tecvale, conforme o interesse informado pelo titular.</li>
              <li>Envio de informações detalhadas, propostas e condições comerciais.</li>
              <li>Envio de convites para eventos de lançamento e novidades sobre o empreendimento.</li>
              <li>Atendimento a solicitações e dúvidas do próprio titular.</li>
            </ul>
          </section>

          <section id="base-legal" aria-labelledby="base-legal-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="base-legal-title" className="text-2xl md:text-4xl">3. Base legal</h2>
            <p className={bodyClass}>
              O tratamento é realizado para atender à solicitação do titular e executar procedimentos preliminares relacionados a contrato, conforme o art. 7º, inciso V, da LGPD. Outras finalidades dependem da base legal aplicável.
            </p>
          </section>

          <section id="compartilhamento" aria-labelledby="compartilhamento-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="compartilhamento-title" className="text-2xl md:text-4xl">4. Compartilhamento de dados</h2>
            <p className={bodyClass}>A Tecvale não comercializa nem aluga dados pessoais. Quando necessário para atender à solicitação, os dados podem ser compartilhados com:</p>
            <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-muted">
              <li><span className="text-ink">Equipes e imobiliárias responsáveis pelo atendimento:</span> incluindo a Morábili e, no atendimento do ARES Aquarius, Localiza e Zero12, para dar continuidade ao contato solicitado.</li>
              <li><span className="text-ink">Provedores de infraestrutura tecnológica:</span> hospedagem do site, plataforma de atendimento/CRM e serviços externos incorporados às páginas, incluindo Elfsight e Curator, que fornecem o feed de redes sociais.</li>
            </ul>
          </section>

          <section id="cookies" aria-labelledby="cookies-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="cookies-title" className="text-2xl md:text-4xl">5. Cookies e tecnologias de rastreamento</h2>
            <p className={bodyClass}>O site pode utilizar recursos técnicos necessários ao seu funcionamento. Google Analytics e Meta Pixel estão preparados, mas só serão ativados quando configurados e após o consentimento para a categoria correspondente. O feed de redes sociais é incorporado por meio da Elfsight e do Curator; esses serviços podem utilizar tecnologias próprias e tratar dados técnicos de acesso conforme suas políticas.</p>
            <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-muted">
              <li><span className="text-ink">Cookies essenciais:</span> necessários para o funcionamento básico do site.</li>
            </ul>
            {hasTrackingConfigured() && <button type="button" onClick={openCookiePreferences} className="mt-5 text-left text-sm text-ink underline decoration-ink/30 underline-offset-4 hover:text-wine">{t('cookiePreferences')}</button>}
            <p className={bodyClass}>As configurações do navegador permitem bloquear ou remover cookies, mas isso pode afetar alguns recursos do site ou de conteúdos externos.</p>
          </section>

          <section id="armazenamento" aria-labelledby="armazenamento-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="armazenamento-title" className="text-2xl md:text-4xl">6. Armazenamento e segurança da informação</h2>
            <p className={bodyClass}>
              Os dados pessoais serão armazenados pelo período de cinco anos, enquanto durar a relação comercial ou até que o titular solicite a revogação do consentimento. Adotamos medidas técnicas e administrativas, como criptografia, controle de acesso e firewalls, para proteger os dados contra acessos não autorizados, perdas, alterações ou vazamentos.
            </p>
          </section>

          <section id="direitos" aria-labelledby="direitos-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="direitos-title" className="text-2xl md:text-4xl">7. Direitos do titular dos dados</h2>
            <p className={bodyClass}>Em conformidade com o art. 18 da LGPD, o titular pode solicitar, a qualquer momento e gratuitamente:</p>
            <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-muted">
              <li>A confirmação da existência de tratamento de dados.</li>
              <li>O acesso aos dados pessoais tratados.</li>
              <li>A correção de dados incompletos, inexatos ou desatualizados.</li>
              <li>A anonimização, o bloqueio ou a eliminação de dados desnecessários ou excessivos.</li>
              <li>A revogação do consentimento previamente concedido.</li>
            </ul>
          </section>

          <section id="canal" aria-labelledby="canal-title" className="scroll-mt-28 border-t border-ink/15 py-12 md:py-16">
            <h2 id="canal-title" className="text-2xl md:text-4xl">8. Canal de comunicação</h2>
            <p className={bodyClass}>
              Para exercer seus direitos ou tirar dúvidas sobre esta Política de Privacidade, entre em contato pelo e-mail{' '}
              <a className="text-ink underline decoration-ink/30 underline-offset-4 hover:text-wine" href={`mailto:${office.email}`}>{office.email}</a>.
            </p>
          </section>

          <section id="alteracoes" aria-labelledby="alteracoes-title" className="scroll-mt-28 border-t border-ink/15 pt-12 md:pt-16">
            <h2 id="alteracoes-title" className="text-2xl md:text-4xl">9. Alterações desta política</h2>
            <p className={bodyClass}>
              Esta política poderá ser atualizada periodicamente para refletir melhorias nos processos de segurança ou adequações legais. Recomendamos visitar esta página para consultar eventuais modificações.
            </p>
          </section>
        </article>
      </div>
    </div>
  )
}
