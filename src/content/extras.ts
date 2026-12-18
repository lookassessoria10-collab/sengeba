import type { Initiative, Interest, Video } from './types';

/** Seis vídeos indicados no roteiro. Títulos descritivos, conforme o roteiro. */
export const videos: Video[] = [
  { id: 'rubens-paiva', youtubeId: '1a46NgmUb8s', title: 'Rubens Paiva e a história do salário mínimo profissional', theme: 'Valorização profissional', date: '2024', year: '2024', slide: 12 },
  { id: 'mulheres', youtubeId: '1Ng4oi8f260', title: 'Mulheres na engenharia, desafios e conquistas', theme: 'Carreira e diversidade', date: 'Março de 2025', year: '2025', slide: 10 },
  { id: 'carregadores', youtubeId: 'dDdmr30u5uI', title: 'Os desafios de instalar carregadores de veículos em edifícios', theme: 'Mobilidade elétrica e edificações', date: 'Junho de 2025', year: '2025', slide: 10 },
  { id: 'politecnica', youtubeId: '81Qvbe-hGuw', title: 'A nova Politécnica', theme: 'Formação em engenharia', date: 'Dezembro de 2025', year: '2025', slide: 10 },
  { id: 'universidade-jan', youtubeId: 'D1iIegwoBfs', title: 'O futuro da universidade pública no Brasil | janeiro', theme: 'Universidade pública', date: 'Janeiro de 2026', year: '2026', slide: 10 },
  { id: 'universidade-fev', youtubeId: 'rxpyT4oejhQ', title: 'O futuro da universidade pública no Brasil | fevereiro', theme: 'Universidade pública', date: 'Fevereiro de 2026', year: '2026', slide: 10 },
];

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;

/** Iniciativas que podem ser destacadas em Prioridades de 2027. */
export const initiatives: Initiative[] = [
  {
    id: 'noventa-anos',
    title: '90 anos em nove histórias',
    status: 'proposta',
    slides: [17, 18],
    summary: 'Uma história por mês, de janeiro a setembro, com encontro entre gerações e linha do tempo no aniversário.',
    nextStep: 'Janeiro: indicar quem cuida do acervo e valida os episódios; escolher a primeira dupla de entrevistados.',
  },
  {
    id: 'video-ao-atendimento',
    title: 'Do vídeo ao atendimento jurídico',
    status: 'proposta',
    slides: [2, 12],
    summary: 'Recuperar um trecho do vídeo sobre Rubens Paiva, com uma dúvida atual respondida pela assessoria jurídica na página do sindicato.',
    nextStep: 'Escolher o trecho do vídeo e a dúvida atual a ser respondida pela assessoria jurídica.',
  },
  {
    id: 'assembleias',
    title: 'Assembleias com lembrete e resumo',
    status: 'proposta',
    slides: [7],
    summary: 'Usar o intervalo entre convocação e reunião para lembrete e perguntas; publicar depois um resumo validado pela diretoria.',
    nextStep: 'Definir quem valida o resumo das decisões e a próxima data após cada assembleia.',
  },
  {
    id: 'origem-dos-pedidos',
    title: 'Origem dos pedidos de atendimento e filiação',
    status: 'proposta',
    slides: [16],
    summary: 'Identificar os links de cada canal e registrar, com a secretaria, de onde vêm os pedidos.',
    nextStep: 'Janeiro: indicar quem acompanha os pedidos de filiação. Março: revisar as filiações concluídas por origem.',
  },
  {
    id: 'beneficio-por-semana',
    title: 'Um benefício por semana',
    status: 'prevista',
    slides: [19],
    summary: 'Janeiro. Mostrar como consultar cursos, acessar a assessoria jurídica, buscar orientação sobre homologação e entrar na Área do Associado.',
    nextStep: 'Confirmar a ordem dos benefícios apresentados nas semanas de janeiro.',
  },
  {
    id: 'escuta-da-engenharia',
    title: 'Escuta da Engenharia',
    status: 'prevista',
    slides: [19],
    summary: 'Fevereiro. Colocar carreira, direitos, fiscalização e capacitação em votação e anunciar quando a pauta escolhida será respondida.',
    nextStep: 'Definir a data em que a pauta escolhida será respondida.',
  },
  {
    id: 'trilha-pratica',
    title: 'Trilha prática do associado',
    status: 'prevista',
    slides: [19],
    summary: 'Março. Gravar a tela do celular para mostrar como localizar um serviço e falar com a equipe.',
    nextStep: 'Escolher o primeiro serviço a ser mostrado na gravação.',
  },
  {
    id: 'primeiro-contrato',
    title: 'Meu primeiro contrato de engenharia',
    status: 'proposta',
    slides: [20],
    summary: 'Dois encontros com universidades e empresas juniores, em Salvador e no interior, e um guia no site junto ao caminho para a filiação.',
    nextStep: 'Fevereiro: selecionar as instituições parceiras.',
  },
  {
    id: 'pergunta-do-interior',
    title: 'Uma pergunta do interior',
    status: 'proposta',
    slides: [21],
    summary: 'A cada dois meses, um associado de outra cidade abre a conversa e a diretoria responde à pergunta mais votada nas Quintas da Engenharia.',
    nextStep: 'Fevereiro: escolher o município que abre a série do interior.',
  },
];

/** Percursos guiados. A versão de 8 minutos acrescenta `extra` à versão curta. */
export const interests: Interest[] = [
  {
    id: 'entregas',
    label: 'Entregas',
    description: 'O que a Look produziu e o que mudou nos canais do sindicato.',
    short: [1, 3, 6, 8, 22],
    extra: [4, 5, 7, 9, 12],
  },
  {
    id: 'resultados',
    label: 'Resultados',
    description: 'Os números do YouTube e do Instagram e o que ainda falta medir.',
    short: [1, 11, 13, 15, 16],
    extra: [9, 10, 12, 14, 22],
  },
  {
    id: 'projetos-2027',
    label: 'Projetos de 2027',
    description: 'As propostas para o ano dos 90 anos e as decisões da diretoria.',
    short: [1, 17, 18, 19, 22],
    extra: [7, 12, 16, 20, 21],
  },
];
