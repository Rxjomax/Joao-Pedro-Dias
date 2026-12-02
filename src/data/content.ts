export const SITE_CONFIG = {
  name: 'João Pedro Dias',
  role: 'Psicólogo Clínico',
  crp: 'CRP 02/33312',
  university: 'UFPE (Universidade Federal de Pernambuco)',
  psychoanalysisTraining: 'Formação em Clínica Psicanalítica para Adultos no CPPL',
  city: 'Recife, PE',
  modality: 'Atendimento Online e Presencial',
  phoneDisplay: '(81) 99240-4949',
  phoneHref: 'tel:+5581992404949',
  email: 'jp_psicologia@gmail.com',
  instagramHandle: '@jpdiaspsi',
  instagramUrl: 'https://www.instagram.com/jpdiaspsi/',
  linkedinHandle: 'in/joaodiasjp',
  linkedinUrl: 'https://www.linkedin.com/in/joaodiasjp/',
  googleReviewsUrl:
    'https://www.google.com/search?q=joao+pedro+dias+psicologo&ie=UTF-8',
  whatsappDirectUrl: 'https://wa.me/message/XDABCS56L6ZCM1',
  whatsappNumber: '5581992404949',
  whatsappDefaultMessage:
    'Olá, João Pedro. Gostaria de saber mais sobre horários disponíveis e como funciona a primeira sessão de psicoterapia.',
  images: {
    heroPortrait: '/assets/jp/retrato-hero.jpg',
    studioSpace: '/assets/aistudio/image_3c8c1471.png',
    archedWindow: '/assets/jp/janela-arco.jpg',
    darNomeGraphic: '/assets/jp/dar-nome.jpg',
    watercolorSea: '/assets/jp/aquarela-mar.jpg',
    poetryRain: '/assets/jp/poesia-chuva.jpg',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  if (!customMessage) {
    return SITE_CONFIG.whatsappDirectUrl;
  }
  const message = encodeURIComponent(customMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export interface DemandItem {
  number: string;
  title: string;
  description: string;
}

export const DEMAND_ITEMS: DemandItem[] = [
  {
    number: '01',
    title: 'Quando a vida pesa',
    description:
      'Seja por ansiedade, cansaço emocional e sobrecarga mental — quando o pensamento não desacelera e a rotina começa a perder o respiro e o sentido.',
  },
  {
    number: '02',
    title: 'Relacionamentos e limites',
    description:
      'Dificuldade de dizer não sem culpa, padrões afetivos que se repetem ou desgaste na convivência familiar, amorosa e profissional. Clareza sobre o que é seu e o que pertence ao outro.',
  },
  {
    number: '03',
    title: 'Dar nome ao que se sente',
    description:
      'Dar nome para prevenir, dar nome para remediar. Um espaço de autoconhecimento para olhar para a própria história, traumas e questões com acolhimento, cuidado e calma.',
  },
  {
    number: '04',
    title: 'Transições e a beleza do possível',
    description:
      'Mudanças de ciclo, cobranças excessivas, lutos ou fases em que já não cabemos mais — aprendendo a sustentar escolhas reais e aproveitar a imperfeita beleza do que é possível.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Primeiro contato',
    summary: 'Conversa breve pelo WhatsApp',
    detail:
      'Você envia uma mensagem pelo WhatsApp para tirar dúvidas iniciais, informar se prefere atendimento presencial em Recife ou online e consultar os horários disponíveis.',
  },
  {
    number: '02',
    title: 'Sessão inicial',
    summary: 'Escuta acolhedora e alinhamento',
    detail:
      'Um primeiro encontro para ouvir o que trouxe você até aqui, compreender o seu momento atual, tirar dúvidas e alinhar como conduziremos o processo terapêutico.',
  },
  {
    number: '03',
    title: 'Processo contínuo',
    summary: 'Encontros periódicos',
    detail: 'Sessões regulares com sigilo ético, continuidade e presença.',
  },
];

export interface ReviewItem {
  id: string;
  label: string;
  context: string;
  quote: string;
  featured?: boolean;
}

export const REVIEW_ITEMS: ReviewItem[] = [
  {
    id: 'rev-1',
    label: 'Avaliação verificada',
    context: 'Google · 5 estrelas',
    quote: 'Profissional excelente, comprometido, empático e acolhedor.',
    featured: true,
  },
  {
    id: 'rev-2',
    label: 'Avaliação verificada',
    context: 'Google · 5 estrelas',
    quote: 'A postura ética e o cuidado com cada detalhe fazem toda a diferença.',
  },
  {
    id: 'rev-3',
    label: 'Avaliação verificada',
    context: 'Google · 5 estrelas',
    quote:
      'Atendimento acolhedor, uma escuta ativa e empática. Além disso, pontual e um profissional muito capacitado. Obrigada por tanto, João!',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'duracao',
    question: 'Qual é a duração e a frequência das sessões?',
    answer:
      'O tempo de sessão não é pensado na lógica do relógio, mas na lógica do discurso, o que implica em não existir um tempo pré-estabelecido. No entanto, a janela de tempo reservada na agenda é de 50 minutos. Em geral, os encontros acontecem uma vez por semana, em dia e horário reservados exclusivamente para você, favorecendo a continuidade do acompanhamento.',
  },
  {
    id: 'valores',
    question: 'Como funcionam os valores e o recibo para reembolso?',
    answer:
      'Os atendimentos são particulares e o valor da sessão é informado diretamente no primeiro contato, respeitando as diretrizes do Conselho Federal de Psicologia. Emito recibo oficial para solicitação de reembolso junto ao plano de saúde, quando previsto em sua apólice.',
  },
  {
    id: 'sigilo',
    question: 'O atendimento online mantém o mesmo sigilo do presencial em Recife?',
    answer:
      'Sim. Todas as sessões online acontecem por videochamada em ambiente privado, seguindo integralmente o Código de Ética Profissional do Psicólogo e a resolução do CFP. Para sua tranquilidade, recomenda-se estar em um local reservado e utilizar fones de ouvido, além de suspender as notificações de celular.',
  },
  {
    id: 'primeira-sessao',
    question: 'Preciso saber exatamente o que dizer na primeira sessão?',
    answer:
      'Não. É muito comum chegar sem conseguir organizar tudo em palavras. A primeira sessão existe justamente para acolher o que estiver presente naquele momento e irmos tecendo um processo juntos.',
  },
];
