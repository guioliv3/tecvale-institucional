// Dados dos projetos em obras para a Home e do portfólio completo para o catálogo.

/** Resolve um arquivo de public/images respeitando a base do Vite. */
export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export type Photo = { src: string; alt: string }
export type Plan = {
  name: string
  area: string
  bedrooms: number
  suites: number
  image?: Photo
  details?: string[]
}
export type ProjectMilestone = {
  title: string
  date?: string
  status: 'Concluída' | 'Em andamento' | 'Prevista'
}
export type ProjectProgress = {
  summary?: string
  updatedAt?: string
  milestones?: ProjectMilestone[]
}

export type Empreendimento = {
  slug: string
  createdAt?: string
  launchYear?: number
  name: string
  tagline: string
  summary: string
  presentation: string[]
  legalInformation?: string
  neighborhood: string
  city: string
  address?: string
  locationContext?: string
  mapUrl?: string
  landingPageUrl?: string
  status: 'Lançamento' | 'Em obras' | 'Entregue'
  bedrooms: string
  area: string
  parking?: string
  areaLabel?: string
  deliveryDate?: string
  progress?: ProjectProgress
  cover: Photo
  showcaseImage?: Photo
  heroDesktop?: Photo
  heroMobile?: Photo
  gallery: Photo[]
  featuresGallery?: Photo[]
  plans: Plan[]
  features: { title: string; text: string }[]
  specs: { label: string; value: string }[]
}

const empreendimentosEntregues: Empreendimento[] = [
  {
    slug: 'believe-residence',
    name: 'Believe Residence',
    tagline: 'Apartamentos de 2 dormitórios no Jardim Ismênia.',
    summary: 'Apartamentos de 2 dormitórios, 1 suíte e varanda gourmet; plantas de 64,60 m² e 66,75 m².',
    presentation: [
      'No Jardim Ismênia, o Believe Residence tem apartamentos de 2 dormitórios, sendo 1 suíte, com plantas de 64,60 m² e 66,75 m².',
      'O projeto inclui varanda gourmet, espaço para home office, ambientes integrados e lazer entregue equipado e decorado.',
    ],
    neighborhood: 'Jardim Ismênia',
    city: 'São José dos Campos, SP',
    status: 'Entregue',
    bedrooms: '2 dormitórios, 1 suíte',
    area: '64,60 m² e 66,75 m²',
    deliveryDate: 'Outubro de 2023',
    cover: { src: img('believe.webp'), alt: 'Fachada do Believe Residence.' },
    heroMobile: { src: img('believe-mobile.webp'), alt: 'Fachada do Believe Residence, enquadrada para telas verticais.' },
    gallery: [],
    plans: [],
    features: [
      { title: 'Varanda gourmet', text: 'Guarda-corpo em vidro e churrasqueira ecológica.' },
      { title: 'Ambientes integrados', text: 'Sala e cozinha em conceito aberto, com espaço para home office.' },
      { title: 'Lazer', text: 'Espaços comuns entregues equipados e decorados.' },
    ],
    specs: [
      { label: 'Entrega', value: 'Outubro de 2023' },
      { label: 'Tipologias', value: '2 opções de planta' },
    ],
  },
  {
    slug: 'green-life-villa-branca',
    name: 'Green Life Villa Branca',
    tagline: 'Um endereço planejado em Jacareí.',
    summary: '72 apartamentos de 2 dormitórios, 1 suíte e varanda gourmet, com 65 m².',
    presentation: [
      'No bairro planejado Villa Branca, em Jacareí, o Green Life tem 72 apartamentos de 65 m², com 2 dormitórios, sendo 1 suíte, e varanda gourmet.',
      'A área de lazer inclui piscinas, espaço gourmet, fitness, horta e bicicletas compartilhadas. As áreas comuns foram entregues equipadas e decoradas.',
    ],
    neighborhood: 'Villa Branca',
    city: 'Jacareí, SP',
    status: 'Entregue',
    bedrooms: '2 dormitórios, 1 suíte',
    area: '65 m²',
    deliveryDate: 'Agosto de 2021',
    cover: { src: img('greenlife.webp'), alt: 'Fachada do Green Life Villa Branca.' },
    heroMobile: { src: img('greenlife-mobile.webp'), alt: 'Fachada do Green Life Villa Branca, enquadrada para telas verticais.' },
    gallery: [
      { src: img('green-life-villa-branca-01.webp'), alt: 'Piscina na cobertura do Green Life Villa Branca ao entardecer.' },
      { src: img('green-life-villa-branca-02.webp'), alt: 'Piscina na cobertura do Green Life Villa Branca ao pôr do sol.' },
      { src: img('green-life-villa-branca-03.webp'), alt: 'Área de mesas junto à piscina do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-04.webp'), alt: 'Equipamentos da academia do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-05.webp'), alt: 'Espaço de convivência ao ar livre no Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-06.webp'), alt: 'Playground do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-07.webp'), alt: 'Sala de jogos do Green Life Villa Branca com mesa de sinuca.' },
      { src: img('green-life-villa-branca-08.webp'), alt: 'Salão de festas do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-09.webp'), alt: 'Vista aérea da piscina e da cobertura do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-10.webp'), alt: 'Piscina e cobertura do Green Life Villa Branca durante o dia.' },
      { src: img('green-life-villa-branca-11.webp'), alt: 'Piscina iluminada na cobertura do Green Life Villa Branca à noite.' },
      { src: img('green-life-villa-branca-12.webp'), alt: 'Vista noturna da piscina iluminada do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-13.webp'), alt: 'Vista aérea da fachada e da piscina do Green Life Villa Branca.' },
    ],
    featuresGallery: [
      { src: img('green-life-villa-branca-01.webp'), alt: 'Piscina na cobertura do Green Life Villa Branca ao entardecer.' },
      { src: img('green-life-villa-branca-02.webp'), alt: 'Piscina na cobertura do Green Life Villa Branca ao pôr do sol.' },
      { src: img('green-life-villa-branca-03.webp'), alt: 'Área de mesas junto à piscina do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-04.webp'), alt: 'Equipamentos da academia do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-05.webp'), alt: 'Espaço de convivência ao ar livre no Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-06.webp'), alt: 'Playground do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-07.webp'), alt: 'Sala de jogos do Green Life Villa Branca com mesa de sinuca.' },
      { src: img('green-life-villa-branca-08.webp'), alt: 'Salão de festas do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-09.webp'), alt: 'Vista aérea da piscina e da cobertura do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-10.webp'), alt: 'Piscina e cobertura do Green Life Villa Branca durante o dia.' },
      { src: img('green-life-villa-branca-11.webp'), alt: 'Piscina iluminada na cobertura do Green Life Villa Branca à noite.' },
      { src: img('green-life-villa-branca-12.webp'), alt: 'Vista noturna da piscina iluminada do Green Life Villa Branca.' },
      { src: img('green-life-villa-branca-13.webp'), alt: 'Vista aérea da fachada e da piscina do Green Life Villa Branca.' },
    ],
    plans: [],
    features: [
      { title: 'Varanda gourmet', text: 'Presente nas 72 unidades do empreendimento.' },
      { title: 'Lazer', text: 'Piscinas adulto e infantil, espaço gourmet, fitness, brinquedoteca e espaço teen.' },
      { title: 'Áreas compartilhadas', text: 'Horta compartilhada e oficina de bicicletas.' },
    ],
    specs: [
      { label: 'Unidades', value: '72 apartamentos' },
      { label: 'Entrega', value: 'Agosto de 2021' },
    ],
  },
  {
    slug: 'antonio-de-vimioso',
    name: 'Residencial Antonio de Vimioso',
    tagline: 'Acesso prático no Jardim Paraíso.',
    summary: 'Empreendimento com varanda gourmet, torre única, dois elevadores e lazer.',
    presentation: [
      'O Residencial Antonio de Vimioso fica no Jardim Paraíso, a uma quadra do Shopping Oriente e do supermercado Shibata.',
      'O projeto tem torre única, dois elevadores, varanda gourmet e áreas comuns equipadas e decoradas. Foi entregue quatro meses antes do prazo informado pela Tecvale.',
    ],
    neighborhood: 'Jardim Paraíso',
    city: 'São José dos Campos, SP',
    locationContext: 'A uma quadra do Shopping Oriente e do supermercado Shibata.',
    status: 'Entregue',
    bedrooms: 'Apartamentos',
    area: '',
    deliveryDate: 'Maio de 2019',
    cover: { src: img('antonio-de-vimioso.webp'), alt: 'Fachada do Residencial Antonio de Vimioso, imagem do site oficial da Tecvale' },
    gallery: [
      { src: img('antonio-de-vimioso-01.webp'), alt: 'Sala de convivência com televisão no Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-02.webp'), alt: 'Playground externo do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-03.webp'), alt: 'Espaço kids do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-04.webp'), alt: 'Playground do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-05.webp'), alt: 'Fachada do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-06.webp'), alt: 'Vista do playground do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-07.webp'), alt: 'Salão de festas com mesas e cadeiras no Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-08.webp'), alt: 'Hall dos elevadores do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-09.webp'), alt: 'Cozinha de apartamento no Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-10.webp'), alt: 'Espaço gourmet do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-11.webp'), alt: 'Cozinha integrada à varanda no Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-12.webp'), alt: 'Fachada e acesso do Residencial Antonio de Vimioso.' },
    ],
    featuresGallery: [
      { src: img('antonio-de-vimioso-01.webp'), alt: 'Sala de convivência com televisão no Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-02.webp'), alt: 'Playground externo do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-03.webp'), alt: 'Espaço kids do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-04.webp'), alt: 'Playground do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-06.webp'), alt: 'Vista do playground do Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-07.webp'), alt: 'Salão de festas com mesas e cadeiras no Residencial Antonio de Vimioso.' },
      { src: img('antonio-de-vimioso-10.webp'), alt: 'Espaço gourmet do Residencial Antonio de Vimioso.' },
    ],
    plans: [],
    features: [
      { title: 'Varanda gourmet', text: 'Unidades com varanda gourmet.' },
      { title: 'Torre única', text: 'Dois elevadores e áreas comuns equipadas e decoradas.' },
      { title: 'Lazer', text: 'Salão de festas, espaço gourmet, Kids & Teens e playground.' },
    ],
    specs: [{ label: 'Entrega', value: 'Maio de 2019' }],
  },
  {
    slug: 'maison-soraya',
    name: 'Maison Soraya',
    tagline: 'Apartamentos com varanda gourmet.',
    summary: '28 apartamentos de 2 dormitórios, 1 suíte, entre 61,81 m² e 64,26 m².',
    presentation: [
      'O Maison Soraya tem 28 apartamentos em uma torre de oito pavimentos. As unidades variam de 61,81 m² a 64,26 m², com 2 dormitórios, 1 suíte e sacada gourmet.',
      'A página oficial informa integração entre sala, cozinha e varanda gourmet, além de torneiras e vasos sanitários com sistema ecológico.',
    ],
    neighborhood: '',
    city: '',
    status: 'Entregue',
    bedrooms: '2 dormitórios, 1 suíte',
    area: '61,81 m² a 64,26 m²',
    deliveryDate: 'Setembro de 2017',
    cover: { src: img('maison-soraya.jpg'), alt: 'Fachada do Maison Soraya, imagem do site oficial da Tecvale' },
    gallery: [
      { src: img('maison-soraya-galeria-01.webp'), alt: 'Fachada do Maison Soraya vista da rua.' },
      { src: img('maison-soraya-galeria-02.webp'), alt: 'Vista lateral da fachada do Maison Soraya.' },
      { src: img('maison-soraya-galeria-03.webp'), alt: 'Portão de entrada do Maison Soraya.' },
      { src: img('maison-soraya-galeria-04.webp'), alt: 'Hall com elevador do Maison Soraya.' },
      { src: img('maison-soraya-galeria-05.webp'), alt: 'Elevador e circulação interna do Maison Soraya.' },
      { src: img('maison-soraya-galeria-06.webp'), alt: 'Portas de entrada dos apartamentos do Maison Soraya.' },
      { src: img('maison-soraya-galeria-07.webp'), alt: 'Sala de apartamento com painel e rack.' },
      { src: img('maison-soraya-galeria-08.webp'), alt: 'Sala com acesso à sacada no Maison Soraya.' },
      { src: img('maison-soraya-galeria-09.webp'), alt: 'Armário planejado e rack em um apartamento do Maison Soraya.' },
      { src: img('maison-soraya-galeria-10.webp'), alt: 'Detalhe do armário planejado da sala.' },
      { src: img('maison-soraya-galeria-11.webp'), alt: 'Cozinha planejada de um apartamento do Maison Soraya.' },
      { src: img('maison-soraya-galeria-12.webp'), alt: 'Bancada de cozinha com cooktop.' },
      { src: img('maison-soraya-galeria-13.webp'), alt: 'Box de vidro no banheiro de um apartamento.' },
      { src: img('maison-soraya-galeria-14.webp'), alt: 'Porta de correr com acesso à sacada.' },
      { src: img('maison-soraya-galeria-15.webp'), alt: 'Cozinha e entrada de um apartamento do Maison Soraya.' },
      { src: img('maison-soraya-galeria-16.webp'), alt: 'Cozinha integrada à sala e à sacada.' },
      { src: img('maison-soraya-galeria-17.webp'), alt: 'Bancada da cozinha e espaço para refeições.' },
      { src: img('maison-soraya-galeria-18.webp'), alt: 'Bancada da cozinha integrada ao ambiente.' },
      { src: img('maison-soraya-galeria-19.webp'), alt: 'Sala de estar com portas de vidro para a sacada.' },
      { src: img('maison-soraya-galeria-20.webp'), alt: 'Quarto com janela ampla no Maison Soraya.' },
      { src: img('maison-soraya-galeria-21.webp'), alt: 'Detalhe de porta e acabamento em madeira.' },
      { src: img('maison-soraya-galeria-22.webp'), alt: 'Quarto com janela no Maison Soraya.' },
      { src: img('maison-soraya-galeria-23.webp'), alt: 'Circulação interna de um apartamento.' },
      { src: img('maison-soraya-galeria-24.webp'), alt: 'Detalhe do acabamento da porta de um apartamento.' },
      { src: img('maison-soraya-galeria-25.webp'), alt: 'Vista da região a partir do Maison Soraya.' },
      { src: img('maison-soraya-galeria-26.webp'), alt: 'Vista panorâmica da região e do Maison Soraya.' },
      { src: img('maison-soraya-galeria-27.webp'), alt: 'Sala de estar com acesso à sacada.' },
      { src: img('maison-soraya-galeria-28.webp'), alt: 'Sacada gourmet de um apartamento do Maison Soraya.' },
      { src: img('maison-soraya-galeria-29.webp'), alt: 'Cozinha com bancada em um apartamento do Maison Soraya.' },
      { src: img('maison-soraya-galeria-30.webp'), alt: 'Sala integrada à sacada em um apartamento do Maison Soraya.' },
      { src: img('maison-soraya-galeria-31.webp'), alt: 'Escadaria interna do Maison Soraya.' },
    ],
    featuresGallery: [
      { src: img('maison-soraya-galeria-28.webp'), alt: 'Varanda gourmet de um apartamento do Maison Soraya.' },
    ],
    plans: [],
    features: [
      { title: 'Varanda gourmet', text: 'Sala, cozinha e varanda gourmet integradas.' },
      { title: 'Plantas', text: '28 apartamentos com 2 dormitórios e 1 suíte.' },
      { title: 'Consumo consciente', text: 'Torneiras e vasos sanitários com sistema ecológico.' },
    ],
    specs: [
      { label: 'Unidades', value: '28 apartamentos' },
      { label: 'Pavimentos', value: '8' },
      { label: 'Área construída', value: '2.169 m²' },
      { label: 'Entrega', value: 'Setembro de 2017' },
    ],
  },
  {
    slug: 'residencial-johanna',
    name: 'Residencial Johanna',
    tagline: 'Apartamentos com suíte em Jacareí.',
    summary: 'Apartamentos de 66 m² com suíte, sacada e elevador, no Jardim Califórnia.',
    presentation: [
      'No Jardim Califórnia, em Jacareí, o Residencial Johanna oferece apartamentos de 66 m² com suíte, sacada e elevador.',
    ],
    neighborhood: 'Jardim Califórnia',
    city: 'Jacareí, SP',
    status: 'Entregue',
    bedrooms: 'Apartamentos com suíte',
    area: '66 m²',
    deliveryDate: 'Setembro de 2014',
    cover: { src: img('residencial-johanna.jpg'), alt: 'Fachada do Residencial Johanna, imagem do site oficial da Tecvale' },
    gallery: [
      { src: img('residencial-johanna-01.webp'), alt: 'Sacada de um apartamento do Residencial Johanna.' },
      { src: img('residencial-johanna-02.webp'), alt: 'Detalhe do banheiro de um apartamento do Residencial Johanna.' },
      { src: img('residencial-johanna-03.webp'), alt: 'Bancada e pia do banheiro de um apartamento do Residencial Johanna.' },
      { src: img('residencial-johanna-04.webp'), alt: 'Box do banheiro de um apartamento do Residencial Johanna.' },
      { src: img('residencial-johanna-05.webp'), alt: 'Vista da sacada de um apartamento do Residencial Johanna.' },
      { src: img('residencial-johanna-06.webp'), alt: 'Fachada do Residencial Johanna.' },
      { src: img('residencial-johanna-07.webp'), alt: 'Vista externa do edifício Residencial Johanna.' },
      { src: img('residencial-johanna-08.webp'), alt: 'Entrada do Residencial Johanna.' },
    ],
    plans: [],
    features: [
      { title: 'Unidades', text: 'Apartamentos de 66 m² com suíte.' },
      { title: 'Conforto', text: 'Sacada, elevador e pé-direito de 2,8 m.' },
    ],
    specs: [
      { label: 'Área total do terreno', value: '1.775 m²' },
      { label: 'Entrega', value: 'Setembro de 2014' },
    ],
  },
  {
    slug: 'condominio-mirante-do-vale',
    name: 'Condomínio Mirante do Vale',
    tagline: 'Residência no Condomínio Mirante do Vale.',
    summary: 'Residência no Condomínio Mirante do Vale, em Jacareí. Terreno de 1.000 m² e área construída de 500 m². Entregue em agosto de 2012.',
    presentation: [
      'A Tecvale informa a localização no Condomínio Mirante do Vale, em Jacareí, com terreno de 1.000 m² e 500 m² de área construída.',
    ],
    neighborhood: 'Condomínio Mirante do Vale',
    city: 'Jacareí, SP',
    status: 'Entregue',
    bedrooms: '',
    area: '500 m² construídos',
    areaLabel: 'Área construída',
    deliveryDate: 'Agosto de 2012',
    cover: { src: img('condominio-mirante-do-vale.png'), alt: 'Residência no Condomínio Mirante do Vale, imagem do site oficial da Tecvale' },
    gallery: [],
    plans: [],
    features: [],
    specs: [
      { label: 'Área total do terreno', value: '1.000 m²' },
      { label: 'Área construída', value: '500 m²' },
      { label: 'Entrega', value: 'Agosto de 2012' },
    ],
  },
  {
    slug: 'mirante-do-vale',
    name: 'Mirante do Vale',
    tagline: 'Residência no Condomínio Mirante do Vale.',
    summary: 'Residência no Condomínio Mirante do Vale, em Jacareí. Terreno de 1.000 m² e área construída de 620 m². Entregue em julho de 2009.',
    presentation: [
      'A Tecvale informa a localização no Condomínio Mirante do Vale, em Jacareí, com terreno de 1.000 m² e 620 m² de área construída.',
    ],
    neighborhood: 'Condomínio Mirante do Vale',
    city: 'Jacareí, SP',
    status: 'Entregue',
    bedrooms: '',
    area: '620 m² construídos',
    areaLabel: 'Área construída',
    deliveryDate: 'Julho de 2009',
    cover: { src: img('mirante-do-vale.png'), alt: 'Residência no Condomínio Mirante do Vale, imagem do site oficial da Tecvale' },
    gallery: [],
    plans: [],
    features: [],
    specs: [
      { label: 'Área total do terreno', value: '1.000 m²' },
      { label: 'Área construída', value: '620 m²' },
      { label: 'Entrega', value: 'Julho de 2009' },
    ],
  },
]

export const portfolioEmpreendimentos = [...empreendimentosEntregues]

/** Destino do botão do slide/cartão. */
export const projectHref = (e: Empreendimento) => `/empreendimentos/${e.slug}`
