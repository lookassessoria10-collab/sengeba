import { slides } from './slides';
import type { Initiative, Interest, Video } from './types';

/** Seis vídeos indicados no roteiro. Títulos descritivos, conforme o roteiro. */
export const videos: Video[] = [
  { id: 'rubens-paiva', youtubeId: '1a46NgmUb8s', title: 'Rubens Paiva e a história do salário mínimo profissional', theme: 'Valorização profissional', date: '2024', year: '2024', slide: 7 },
  { id: 'mulheres', youtubeId: '1Ng4oi8f260', title: 'Mulheres na engenharia, desafios e conquistas', theme: 'Carreira e diversidade', date: 'Março de 2025', year: '2025', slide: 7 },
  { id: 'carregadores', youtubeId: 'dDdmr30u5uI', title: 'Os desafios de instalar carregadores de veículos em edifícios', theme: 'Mobilidade elétrica e edificações', date: 'Junho de 2025', year: '2025', slide: 7 },
  { id: 'politecnica', youtubeId: '81Qvbe-hGuw', title: 'A nova Politécnica', theme: 'Formação em engenharia', date: 'Dezembro de 2025', year: '2025', slide: 7 },
  { id: 'universidade-jan', youtubeId: 'D1iIegwoBfs', title: 'O futuro da universidade pública no Brasil | janeiro', theme: 'Universidade pública', date: 'Janeiro de 2026', year: '2026', slide: 7 },
  { id: 'universidade-fev', youtubeId: 'rxpyT4oejhQ', title: 'O futuro da universidade pública no Brasil | fevereiro', theme: 'Universidade pública', date: 'Fevereiro de 2026', year: '2026', slide: 7 },
];

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const youtubeEmbed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;

/** Iniciativas que podem ser destacadas em Prioridades de 2027. */
export const initiatives: Initiative[] = [
  {
    "id": "noventa-anos",
    "title": "90 anos em nove histórias",
    "status": "proposta",
    "slides": [
      19,
      20
    ],
    "summary": "Uma história por mês, de janeiro a setembro, com encontro entre gerações e linha do tempo no aniversário.",
    "nextStep": "Janeiro: indicar quem cuida do acervo e valida os episódios; escolher a primeira dupla de entrevistados."
  },
  {
    "id": "assembleias",
    "title": "Assembleias com lembrete e resumo",
    "status": "proposta",
    "slides": [
      21
    ],
    "summary": "Usar o intervalo entre convocação e reunião para lembrete e perguntas; publicar depois um resumo validado pela diretoria.",
    "nextStep": "Definir quem valida o resumo das decisões e a próxima data após cada assembleia."
  },
  {
    "id": "primeiro-contrato",
    "title": "Meu primeiro contrato de engenharia",
    "status": "proposta",
    "slides": [
      22
    ],
    "summary": "Dois encontros com universidades e empresas juniores, em Salvador e no interior, e um guia no site junto ao caminho para a filiação.",
    "nextStep": "Fevereiro: selecionar as instituições parceiras."
  },
  {
    "id": "pergunta-do-interior",
    "title": "Uma pergunta do interior",
    "status": "proposta",
    "slides": [
      23
    ],
    "summary": "A cada dois meses, um associado de outra cidade abre a conversa e a diretoria responde à pergunta mais votada nas Quintas da Engenharia.",
    "nextStep": "Fevereiro: escolher o município que abre a série do interior."
  }
];

/** Cada percurso começa na capa da seção e segue até a capa seguinte. */
export const interests: Interest[] = slides
  .filter(s => s.layout === 'abertura')
  .map((s, i) => ({
    id: (['redes', 'entregas', 'resultados', 'projetos-2027'] as const)[i],
    label: s.title,
    description: s.blocks[0].text,
    short: slides.filter(item => item.chapter === s.chapter && item.layout !== 'capa').map(item => item.n),
    extra: [],
  }));
