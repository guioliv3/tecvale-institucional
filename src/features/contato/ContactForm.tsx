import { useRef, useState, type FormEvent } from 'react'
import type { Empreendimento } from '@/content/empreendimentos'
import { useEmpreendimentos } from '@/features/empreendimentos/useEmpreendimentos'
import { maskPhone, validate, type ContactErrors, type ContactValues } from './validate'
import { t } from '@/features/i18n'

type ContactIntent = 'geral' | 'empreendimentos' | 'clientes'
type ContactPreference = 'email' | 'celular'

const intents: { id: ContactIntent; label: string; description: string; subject: string }[] = [
  { id: 'geral', label: t('generalInquiry'), description: t('generalInquiryDescription'), subject: 'Contato geral' },
  { id: 'empreendimentos', label: t('developmentInquiry'), description: t('developmentInquiryDescription'), subject: 'Interesse em empreendimentos' },
  { id: 'clientes', label: t('customerRelations'), description: t('customerRelationsDescription'), subject: 'Relacionamento com clientes' },
]

const empty: ContactValues = { nome: '', telefone: '', email: '', mensagem: '' }
const fieldCls = (err?: string, quick = false) => quick
  ? `mt-1 w-full border-0 border-b bg-transparent px-0 py-2 text-base text-white outline-none focus:border-b-white focus:ring-0 ${err ? 'border-b-2 border-b-white' : 'border-b-white/60'}`
  : `mt-2 w-full border bg-white px-4 py-3 text-base focus:border-wine ${err ? 'border-wine' : 'border-ink/20'}`

export function ContactForm({ projeto, quick = false }: { projeto?: Empreendimento; quick?: boolean }) {
  const { projects: portfolio } = useEmpreendimentos()
  const contactProjects = portfolio.filter(({ slug }) => ['noah', 'neori-jardim-aquarius', 'ares-aquarius'].includes(slug))
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [intent, setIntent] = useState<ContactIntent>(projeto ? 'empreendimentos' : 'geral')
  const [preferences, setPreferences] = useState<ContactPreference[]>([])
  const [projectSlug, setProjectSlug] = useState(projeto?.slug ?? '')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)
  const selectedIntent = intents.find((option) => option.id === intent)!
  const selectedProject = portfolio.find((project) => project.slug === projectSlug) ?? (projectSlug === projeto?.slug ? projeto : undefined)

  const set = (key: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const first = (Object.keys(nextErrors) as (keyof ContactValues)[])[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setIsSubmitting(true)
    setSubmitError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...values,
          assuntoId: intent,
          assunto: selectedIntent.subject,
          empreendimento: selectedProject?.name ?? null,
          preferencias: preferences.map((preference) => preference === 'email' ? 'E-mail' : 'Celular').join(', ') || 'Sem preferência',
        }),
      })
      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: string } | null
        throw new Error(result?.error || 'Não foi possível enviar sua mensagem. Tente novamente.')
      }
      setSubmitted(true)
      window.setTimeout(() => doneRef.current?.focus(), 0)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Não foi possível enviar sua mensagem. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={`contact-success-enter border-t ${quick ? 'border-white/50 text-white' : 'border-wine'} pt-6 outline-none`}>
        <h2 className="text-3xl">{t('messageSent')}</h2>
        <p className={`mt-3 max-w-xl leading-relaxed ${quick ? 'text-white/80' : 'text-muted'}`}>
          {t('messageReceived')}
        </p>
      </div>
    )
  }

  const field = (key: keyof ContactValues, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, wrapperClass = '') => (
    <div className={wrapperClass}>
      <label htmlFor={key} className={`text-sm font-medium ${quick ? 'text-white' : ''}`}>{label}</label>
      <input
        id={key}
        name={key}
        value={values[key]}
        onChange={(event) => set(key, key === 'telefone' ? maskPhone(event.target.value) : event.target.value)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-erro` : undefined}
        className={fieldCls(errors[key], quick)}
        required
        {...props}
      />
      {errors[key] && <p id={`${key}-erro`} className="mt-1.5 text-sm text-wine">{errors[key]}</p>}
    </div>
  )

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={quick ? 'space-y-3' : 'space-y-7'}>
      {!quick && <fieldset>
        <legend className="text-sm font-medium">{t('howCanWeHelp')}</legend>
        <div className="mt-3 grid gap-x-6 sm:grid-cols-3">
          {intents.map((option) => (
            <label
              key={option.id}
              className={`min-h-11 cursor-pointer border-t py-4 transition-colors hover:border-wine ${intent === option.id ? 'border-wine' : 'border-ink/20'}`}
            >
              <span className="flex items-start gap-3">
                <input
                  type="radio"
                  name="tipo-contato"
                  value={option.id}
                  checked={intent === option.id}
                  onChange={() => setIntent(option.id)}
                  className="mt-1 accent-wine"
                />
                <span>
                  <span className={`block text-sm font-medium ${intent === option.id ? 'text-wine' : 'text-ink'}`}>
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">{option.description}</span>
                </span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-1 text-xs text-muted" aria-live="polite">{t('subject')} {selectedIntent.label}</p>
      </fieldset>}

      {intent === 'empreendimentos' && (
        <div>
          <label htmlFor="empreendimento" className="text-sm font-medium">{t('developmentOfInterest')} <span className="text-muted">{t('optional')}</span></label>
          <select
            id="empreendimento"
            name="empreendimento"
            value={projectSlug}
            onChange={(event) => setProjectSlug(event.target.value)}
            className={`${fieldCls()} cursor-pointer`}
          >
            <option value="">{t('selectDevelopment')}</option>
            {contactProjects.map((project) => (
              <option key={project.slug} value={project.slug}>{project.name}</option>
            ))}
          </select>
        </div>
      )}

      <div className={`grid gap-y-3 ${quick ? 'sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4' : 'sm:grid-cols-2 sm:gap-6'}`}>
        {field('nome', t('fullName'), { autoComplete: 'name' })}
        {field('telefone', t('phoneWithAreaCode'), { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '(12) 99999-9999' })}
        {field('email', 'E-mail', { type: 'email', autoComplete: 'email' }, quick ? 'sm:col-span-2' : '')}
        <div className="sm:col-span-2">
          <label htmlFor="mensagem" className={`text-sm font-medium ${quick ? 'text-white' : ''}`}>{t('message')}</label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows={quick ? 2 : 5}
            value={values.mensagem}
            onChange={(event) => set('mensagem', event.target.value)}
            aria-invalid={!!errors.mensagem}
            aria-describedby={errors.mensagem ? 'mensagem-erro' : undefined}
            className={`${fieldCls(errors.mensagem, quick)} ${quick ? 'resize-none' : ''}`}
            placeholder={intent === 'clientes' ? t('customerMessagePlaceholder') : t('writeMessage')}
            required
          />
          {errors.mensagem && <p id="mensagem-erro" className="mt-1.5 text-sm text-wine">{errors.mensagem}</p>}
        </div>
      </div>

      {!quick && <fieldset>
        <legend className="text-base">{t('howToContact')}</legend>
        <p className="mt-1 text-sm text-muted">{t('chooseOptions')}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {([
            ['email', 'E-mail'],
            ['celular', t('mobilePhone')],
          ] as const).map(([value, label]) => (
            <label key={value} className="inline-flex min-h-11 cursor-pointer items-center gap-3 pr-2 text-sm">
              <input
                type="checkbox"
                name="preferencia-contato"
                value={value}
                checked={preferences.includes(value)}
                onChange={(event) => setPreferences((current) => event.target.checked
                  ? [...current, value]
                  : current.filter((preference) => preference !== value))}
                className="size-4 cursor-pointer accent-wine"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>}

      <div className={quick ? 'flex flex-wrap items-center justify-end gap-x-4 gap-y-2' : ''}>
        <button type="submit" disabled={isSubmitting} className={`inline-flex cursor-pointer items-center gap-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60 ${quick ? 'min-h-11 px-2 text-white hover:text-white/75 focus-visible:outline-white' : 'min-h-12 bg-wine px-5 text-white hover:bg-wine-dark focus-visible:outline-wine'}`}>
          {isSubmitting ? t('sending') : t('sendMessage')}
          {quick && <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4"><path d="M3 10h13M10 4l6 6-6 6" /></svg>}
        </button>
        <p className={`${quick ? 'w-full text-right text-white/75' : 'mt-3 text-muted'} text-xs`}>{t('formPrivacy')}</p>
        {submitError && <p role="alert" className={`w-full text-sm ${quick ? 'text-white' : 'text-wine'}`}>{submitError}</p>}
      </div>
    </form>
  )
}
