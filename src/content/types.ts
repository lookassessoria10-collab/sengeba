/** Tipos da fonte única de conteúdo. Site, busca, percursos, leitura e PDF consomem estes dados. */

export type ChapterId = 'c01' | 'c02' | 'c03' | 'c04';

export interface Chapter {
  id: ChapterId;
  number: string; // '01'
  title: string;
}

/** Natureza da informação. Separa entregas, ações em andamento, previsões e propostas. */
export type Status =
  | 'contexto'
  | 'entregue'
  | 'em-andamento'
  | 'prevista'
  | 'proposta'
  | 'dado'
  | 'decisao';

/** Tipo de composição visual da lâmina. */
export type Layout =
  | 'capa'
  | 'abertura'
  | 'diagrama'
  | 'numeros'
  | 'comparacao'
  | 'linha-do-tempo'
  | 'grafico'
  | 'tipografica'
  | 'proposta'
  | 'decisao';

export type Tone = 'escuro' | 'claro' | 'vermelho';

/** Ilustração que ocupa uma faixa inteira da lâmina, à esquerda ou à direita. */
export interface SlideImage {
  src: string;
  alt: string;
  side: 'left' | 'right';
  /** Largura da faixa, em porcentagem da lâmina. */
  width: number;
}

export interface SlideLink {
  /** Trecho do texto que recebe o link. */
  label: string;
  href: string;
}

/**
 * Bloco de conteúdo. O texto pode conter links no formato [rótulo](url).
 * `key` permite que a composição visual recupere o bloco certo.
 */
export interface Block {
  key: string;
  kind: 'lede' | 'paragrafo' | 'destaque' | 'item' | 'proposta' | 'nota' | 'pergunta';
  /** Rótulo curto: data, mês, número ou categoria. */
  label?: string;
  /** Valor numérico em destaque, já formatado em pt-BR. */
  value?: string;
  text: string;
  status?: Status;
}

export interface Datum {
  label: string;
  value: number;
  /** Valor formatado para exibição. */
  display: string;
  /** Data ISO, para séries temporais. */
  date?: string;
  note?: string;
}

export interface Slide {
  /** Composição visual, independente da posição no roteiro. */
  template: number;
  /** Identificador estável. Não mude depois de publicado. */
  id: string;
  n: number;
  chapter: ChapterId;
  /** Seção mostrada no cabeçalho da lâmina, ao lado do número. */
  kicker: string;
  /** Complemento do cabeçalho: período, canal ou endereço. */
  sub?: string;
  title: string;
  /** Pergunta usada nos atalhos da página inicial. */
  question?: string;
  blocks: Block[];
  /** Séries de dados usadas pelos gráficos. */
  data?: Record<string, Datum[]>;
  table?: { columns: string[]; rows: string[][] };
  /** Fonte breve impressa no rodapé. */
  source?: string;
  links: SlideLink[];
  status: Status[];
  layout: Layout;
  tone: Tone;
  image?: SlideImage;
}

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  theme: string;
  date: string;
  year: string;
  slide: number;
}

export interface Initiative {
  id: string;
  title: string;
  status: 'proposta' | 'prevista';
  slides: number[];
  summary: string;
  nextStep: string;
}

export type InterestId = 'redes' | 'entregas' | 'resultados' | 'projetos-2027';
export type Duration = 3 | 8;

export interface Interest {
  id: InterestId;
  label: string;
  description: string;
  short: number[];
  extra: number[];
}
