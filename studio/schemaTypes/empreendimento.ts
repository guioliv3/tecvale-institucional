import { ALL_FIELDS_GROUP, defineArrayMember, defineField, defineType } from 'sanity'

const projectImage = (name: string, title: string, description: string, required = false, altRequired = required, hero = false) =>
  defineField({
    name,
    title,
    type: 'image',
    description,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Texto alternativo',
        description: 'Descreva o que aparece na imagem para pessoas que usam leitores de tela.',
        type: 'string',
        validation: (rule) => (altRequired ? rule.required() : rule),
      }),
    ],
    validation: (rule) => hero ? [
      rule.required(),
      rule.custom((value) => {
        const dimensions = value?.asset?._ref?.match(/-(\d+)x(\d+)-/)
        if (!dimensions) return true
        return Math.min(Number(dimensions[1]), Number(dimensions[2])) >= 1600
          || 'Para manter a nitidez no hero, use uma imagem com pelo menos 1600 px no lado menor.'
      }).warning(),
    ] : (required ? rule.required() : rule),
  })

const plan = defineType({
  name: 'projectPlan',
  title: 'Planta',
  type: 'object',
  fields: [
    defineField({ name: 'name', title: 'Nome da tipologia', description: 'Nome usado nas abas da seção Plantas e tipologias. Recomendado: até 45 caracteres.', placeholder: 'Ex.: 3 dormitórios · finais 1 e 3', type: 'string', validation: (rule) => [rule.required(), rule.max(45).warning()] }),
    defineField({ name: 'area', title: 'Área', description: 'Área desta planta, com unidade de medida. Recomendado: até 30 caracteres.', placeholder: 'Ex.: 102,14 m²', type: 'string', validation: (rule) => [rule.required(), rule.max(30).warning()] }),
    defineField({ name: 'bedrooms', title: 'Dormitórios', description: 'Quantidade de dormitórios desta planta. Digite apenas o número.', type: 'number', validation: (rule) => rule.required().min(0) }),
    defineField({ name: 'suites', title: 'Suítes', description: 'Quantidade de suítes desta planta. Digite apenas o número.', type: 'number', validation: (rule) => rule.required().min(0) }),
    projectImage('image', 'Imagem da planta', 'Planta exibida ao selecionar esta tipologia na página do empreendimento.'),
    defineField({
      name: 'details',
      title: 'Detalhes',
      description: 'Informações adicionais mostradas abaixo dos dados da planta. Adicione uma por item.',
      type: 'array',
      of: [defineArrayMember({ type: 'string', title: 'Detalhe da planta', placeholder: 'Ex.: Varanda gourmet integrada à sala.', validation: (rule) => rule.max(110).warning() })],
    }),
  ],
})

const feature = defineType({
  name: 'projectFeature',
  title: 'Diferencial',
  type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Título', description: 'Nome do diferencial exibido na seção Diferenciais e lazer. Ideal: até 30 caracteres; aviso acima de 40.', placeholder: 'Ex.: Varanda gourmet', type: 'string', validation: (rule) => [rule.required(), rule.max(40).warning()] }),
    defineField({ name: 'text', title: 'Descrição', description: 'Explique brevemente o benefício ou característica. Ideal: até 150 caracteres; aviso acima de 200.', placeholder: 'Ex.: Espaço integrado à sala para receber amigos e familiares.', type: 'text', rows: 3, validation: (rule) => [rule.required(), rule.max(200).warning()] }),
  ],
})

const specification = defineType({
  name: 'projectSpecification',
  title: 'Item da ficha técnica',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Informação', description: 'Nome da informação exibida na ficha técnica. Recomendado: até 35 caracteres.', placeholder: 'Ex.: Unidades', type: 'string', validation: (rule) => [rule.required(), rule.max(35).warning()] }),
    defineField({ name: 'value', title: 'Valor', description: 'Dado correspondente à informação acima. Recomendado: até 80 caracteres.', placeholder: 'Ex.: 52 apartamentos', type: 'string', validation: (rule) => [rule.required(), rule.max(80).warning()] }),
  ],
})

const milestone = defineType({
  name: 'projectMilestone',
  title: 'Etapa da obra',
  type: 'object',
  fields: [
    defineField({ name: 'title', title: 'Etapa', description: 'Nome da fase exibida no acompanhamento da obra. Recomendado: até 45 caracteres.', placeholder: 'Ex.: Fundação', type: 'string', validation: (rule) => [rule.required(), rule.max(45).warning()] }),
    defineField({ name: 'date', title: 'Data', description: 'Previsão ou período desta etapa, se houver. Recomendado: até 35 caracteres.', placeholder: 'Ex.: março de 2027', type: 'string', validation: (rule) => rule.max(35).warning() }),
    defineField({
      name: 'status',
      title: 'Situação',
      description: 'Escolha o andamento desta etapa específica da obra.',
      type: 'string',
      options: { list: ['Concluída', 'Em andamento', 'Prevista'] },
      validation: (rule) => rule.required(),
    }),
  ],
})

const projectStatus = [
  { title: 'Lançamento', value: 'Lançamento' },
  { title: 'Em obras', value: 'Em obras' },
  { title: 'Entregue', value: 'Entregue' },
]

export const empreendimento = defineType({
  name: 'empreendimento',
  title: 'Empreendimento',
  type: 'document',
  groups: [
    { name: 'basic', title: 'Comece aqui', default: true },
    { name: 'media', title: 'Fotos e plantas' },
    { name: 'details', title: 'Características' },
    { name: 'location', title: 'Localização' },
    { name: 'progress', title: 'Andamento da obra' },
    { name: 'legal', title: 'Informações legais' },
    { ...ALL_FIELDS_GROUP, hidden: true },
  ],
  fields: [
    defineField({ name: 'name', title: 'Nome do empreendimento', description: 'Nome oficial usado para identificar o empreendimento no Sanity, no catálogo, nos cards e nos metadados de publicação. Não é sobreposto ao banner da página individual. Ideal: até 30 caracteres.', placeholder: 'Ex.: Ares Aquarius', type: 'string', group: 'basic', validation: (rule) => [rule.required(), rule.max(30).warning('Para manter a identificação clara, prefira até 30 caracteres.')] }),
    defineField({
      name: 'slug',
      title: 'Link da página',
      type: 'slug',
      group: 'basic',
      description: 'Endereço da página individual. Depois de preencher o nome, clique em Gerar. Não altere esse link após publicar.',
      options: { source: 'name', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'landingPageUrl',
      title: 'Landing page do empreendimento (opcional)',
      description: 'Cole o link da landing page específica deste empreendimento. O acesso aparece na seção Apresentação da página individual. Deixe vazio para ocultar o link.',
      placeholder: 'Ex.: https://www.tecvaleconstrutora.com.br/ares-aquarius',
      type: 'url',
      group: 'basic',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'status',
      title: 'Situação do empreendimento',
      description: 'Escolha a situação atual. Ela aparece no catálogo e na página do empreendimento.',
      type: 'string',
      group: 'basic',
      options: { list: projectStatus, layout: 'radio' },
      validation: (rule) => rule.required().custom((value) =>
        projectStatus.some((option) => option.value === value) || 'Escolha Lançamento, Em obras ou Entregue.'),
    }),
    defineField({
      name: 'launchYear',
      title: 'Ano de lançamento',
      description: 'Usado para ordenar os empreendimentos do mais recente ao mais antigo. Deixe vazio quando o ano não estiver confirmado.',
      type: 'number',
      group: 'basic',
      validation: (rule) => rule.integer().min(1900).max(2100),
    }),
    defineField({
      name: 'tagline',
      title: 'Chamada da página',
      description: 'Título da seção Apresentação e dos cards da Home. Ideal: até 60 caracteres; acima disso, o Studio avisa sem bloquear.',
      placeholder: 'Ex.: Apartamentos de 3 dormitórios no Jardim Aquarius.',
      type: 'string',
      group: 'basic',
      validation: (rule) => [rule.required(), rule.max(60).warning('Para manter o título compacto, prefira até 60 caracteres.')],
    }),
    defineField({ name: 'summary', title: 'Resumo do empreendimento', description: 'Aparece no hero, no catálogo e na página individual. No celular, o hero mostra apenas duas linhas. Ideal: até 100 caracteres; acima disso, o Studio avisa sem bloquear.', placeholder: 'Ex.: Apartamentos de 3 dormitórios com varanda gourmet, 2 vagas e lazer equipado.', type: 'text', rows: 3, group: 'basic', validation: (rule) => [rule.required(), rule.max(100).warning('No hero do celular, textos acima de 100 caracteres podem ser cortados.')] }),
    defineField({
      name: 'presentation',
      title: 'Apresentação',
      type: 'array',
      group: 'basic',
      description: 'Texto exibido na seção Apresentação da página individual. Ideal: 120 a 220 caracteres por parágrafo; aviso acima de 350. Crie cada parágrafo em um item.',
      of: [defineArrayMember({
        type: 'text',
        title: 'Parágrafo da apresentação',
        placeholder: 'Ex.: O empreendimento reúne apartamentos com varanda gourmet e áreas de lazer equipadas.',
        validation: (rule) => rule.max(350).warning(),
      })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: 'neighborhood', title: 'Bairro', description: 'Bairro mostrado no catálogo e na localização da página. Recomendado: até 40 caracteres.', placeholder: 'Ex.: Jardim Aquarius', type: 'string', group: 'basic', validation: (rule) => [rule.required(), rule.max(40).warning()] }),
    defineField({ name: 'city', title: 'Cidade e estado', description: 'Cidade mostrada no catálogo e na localização da página. Recomendado: até 50 caracteres.', placeholder: 'Ex.: São José dos Campos, SP', type: 'string', group: 'basic', validation: (rule) => [rule.required(), rule.max(50).warning()] }),
    defineField({ name: 'address', title: 'Endereço (opcional)', description: 'Endereço exibido na seção Localização e usado na busca do mapa. Recomendado: até 100 caracteres.', placeholder: 'Ex.: Rua Itajaí, 30', type: 'string', group: 'location', validation: (rule) => rule.max(100).warning() }),
    defineField({ name: 'locationContext', title: 'Texto sobre a localização (opcional)', description: 'Descreva os pontos de interesse próximos. Ideal: até 150 caracteres; aviso acima de 220.', placeholder: 'Ex.: Próximo a parques, escolas e serviços do bairro.', type: 'text', rows: 3, group: 'location', validation: (rule) => rule.max(220).warning() }),
    defineField({ name: 'mapUrl', title: 'Link do mapa (opcional)', description: 'Cole a URL do Google Maps. Sem ela, o site monta o mapa com o endereço cadastrado.', placeholder: 'Ex.: https://maps.google.com/...', type: 'url', group: 'location' }),
    defineField({ name: 'bedrooms', title: 'Tipologia', description: 'Resumo dos dormitórios e suítes exibido no catálogo e na página individual. Recomendado: até 45 caracteres.', placeholder: 'Ex.: 3 dormitórios, 1 suíte', type: 'string', group: 'details', validation: (rule) => rule.max(45).warning() }),
    defineField({ name: 'area', title: 'Área', description: 'Área resumida exibida no catálogo e nos dados rápidos da página. Recomendado: até 55 caracteres.', placeholder: 'Ex.: A partir de 86,6 m²', type: 'string', group: 'details', validation: (rule) => rule.max(55).warning() }),
    defineField({ name: 'areaLabel', title: 'Rótulo da área', description: 'Nome que aparece antes da área. Se ficar vazio, o site usa Área privativa. Recomendado: até 30 caracteres.', placeholder: 'Ex.: Área privativa', type: 'string', group: 'details', validation: (rule) => rule.max(30).warning() }),
    defineField({ name: 'parking', title: 'Vagas', description: 'Quantidade de vagas exibida nos dados rápidos da página. Recomendado: até 45 caracteres.', placeholder: 'Ex.: 2 por unidade', type: 'string', group: 'details', validation: (rule) => rule.max(45).warning() }),
    defineField({ name: 'deliveryDate', title: 'Entrega ou previsão de entrega (opcional)', description: 'Aparece no catálogo e na seção Etapa. Recomendado: até 35 caracteres.', placeholder: 'Ex.: março de 2027', type: 'string', group: 'progress', validation: (rule) => rule.max(35).warning() }),
    { ...projectImage('cover', 'Imagem principal', 'Usada no catálogo e nos cards. Enquanto não houver banners próprios, também aparece no hero com corte para preencher a tela. Recomendado: pelo menos 1600 px no lado menor.', true, true, true), group: 'basic' },
    { ...projectImage('showcaseImage', 'Imagem da esteira de empreendimentos (opcional)', 'Imagem exclusiva dos cards da esteira na Home. Recomendado: 2000 × 1800 px, com o prédio inteiro e cerca de 10% de margem no topo e nas laterais. Sem texto na imagem. Se estiver vazio, o site usa o banner vertical, depois o horizontal e, por fim, a imagem principal.', false, false), group: 'media' },
    { ...projectImage('heroDesktop', 'Banner da capa — desktop (opcional)', 'Entregue em 2400 × 1200 px. Mantenha logo, textos e partes essenciais do prédio a pelo menos 300 px das laterais e 180 px do topo e da base. Deixe fundo livre ao redor: o site amplia a imagem para preencher o quadro e pode cortar as bordas. Confira também o enquadramento em telas ultralargas (21:9). Evite textos na imagem quando o mesmo conteúdo já aparece sobreposto no site.', false, false), group: 'media' },
    { ...projectImage('heroMobile', 'Banner da capa — celular (opcional)', 'Formato recomendado: WebP, 1080 × 1920 px (9:16). Para logos e textos, respeite no mínimo 280 px em cada lateral, 480 px no topo e 600 px na base: área segura central de 520 × 840 px (x: 280–800; y: 480–1320). O fundo pode ocupar toda a arte e será cortado para preencher a tela. Reserve a base para os controles e o centro para leitura. Essa margem considera celulares estreitos e altos e telas próximas do quadrado; confira a prévia em 320, 390, 430 e 767 px. No celular deitado, o site utiliza o banner desktop. Evite texto pequeno e repetir o título sobreposto na página do empreendimento.', false, false), group: 'media' },
    defineField({
      name: 'gallery',
      title: 'Fotos da galeria (opcional)',
      description: 'Fotos exibidas na seção Galeria. Para enviar várias de uma vez, selecione os arquivos no computador e arraste todos para este campo. O texto alternativo de cada foto é opcional.',
      type: 'array',
      group: 'media',
      of: [defineArrayMember(projectImage('image', 'Imagem', 'Foto exibida na galeria da página individual.', true, false))],
    }),
    defineField({
      name: 'featuresGallery',
      title: 'Fotos dos diferenciais (opcional)',
      description: 'Imagens exibidas ao lado dos diferenciais e áreas de lazer. Arraste várias fotos para este campo de uma vez; o texto alternativo é opcional.',
      type: 'array',
      group: 'media',
      of: [defineArrayMember(projectImage('image', 'Imagem', 'Foto exibida na galeria dos diferenciais.'))],
    }),
    defineField({ name: 'plans', title: 'Plantas e tipologias (opcional)', description: 'Cada item cria uma opção na seção Plantas e tipologias da página individual.', type: 'array', group: 'media', of: [defineArrayMember({ type: 'projectPlan', title: 'Planta' })] }),
    defineField({ name: 'features', title: 'Diferenciais (opcional)', description: 'Liste até 6 atributos e espaços de lazer exibidos na página individual. Acima disso, o Studio avisa sem bloquear a publicação.', type: 'array', group: 'details', of: [defineArrayMember({ type: 'projectFeature', title: 'Diferencial' })], validation: (rule) => rule.max(6).warning('Para manter a seção equilibrada, prefira no máximo 6 diferenciais.') }),
    defineField({ name: 'specs', title: 'Ficha técnica (opcional)', description: 'Adicione pares de informação e valor exibidos na seção Ficha técnica.', type: 'array', group: 'details', of: [defineArrayMember({ type: 'projectSpecification', title: 'Item da ficha técnica' })] }),
    defineField({ name: 'legalInformation', title: 'Informações legais (opcional)', description: 'Texto exibido em uma seção própria na página individual. Inclua aprovação, incorporação, patrimônio de afetação e ressalvas aplicáveis.', type: 'text', rows: 5, group: 'legal', validation: (rule) => rule.max(1000).warning() }),
    defineField({ name: 'progressSummary', title: 'Resumo do andamento (opcional)', description: 'Estado atual da obra exibido na seção Etapa da página individual. Ideal: até 150 caracteres; aviso acima de 220.', placeholder: 'Ex.: A estrutura está concluída e as instalações estão em andamento.', type: 'text', rows: 3, group: 'progress', validation: (rule) => rule.max(220).warning() }),
    defineField({ name: 'progressUpdatedAt', title: 'Data da atualização (opcional)', description: 'Data exibida junto ao resumo do andamento para indicar quando ele foi revisado.', type: 'date', group: 'progress' }),
    defineField({ name: 'milestones', title: 'Etapas da obra (opcional)', description: 'Fases exibidas na seção Etapa da página individual. Adicione uma fase por item.', type: 'array', group: 'progress', of: [defineArrayMember({ type: 'projectMilestone', title: 'Etapa da obra' })] }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'status', media: 'cover' },
  },
})

export const projectObjectTypes = [plan, feature, specification, milestone]
