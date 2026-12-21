import { createContext, Fragment, useContext } from 'react';
import type { ReactNode } from 'react';
import { getChapter, pad, statusLabel, TOTAL } from '../content';
import type { Block, Slide, Status } from '../content';

export type SlideMode = 'screen' | 'print' | 'preview';

export const ModeContext = createContext<SlideMode>('screen');
export const useMode = () => useContext(ModeContext);

/** Texto com links no formato [rótulo](url). */
export function RichText({ text }: { text: string }) {
  const mode = useMode();
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    out.push(
      <a key={i++} href={m[2]} target="_blank" rel="noopener noreferrer" tabIndex={mode === 'preview' ? -1 : undefined}>
        {m[1]}
        {mode === 'screen' && <span className="sr-only"> (abre em nova aba)</span>}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

export function block(slide: Slide, key: string): Block {
  const b = slide.blocks.find((x) => x.key === key);
  if (!b) throw new Error(`Bloco ${key} ausente na lâmina ${slide.id}`);
  return b;
}

/** Cabeçalho: número da lâmina, seção e complemento. */
export function Head({ slide }: { slide: Slide }) {
  return (
    <p className="slide-head">
      <span className="sh-n">
        {pad(slide.n)} / {TOTAL}
      </span>
      <span className="sh-k">{slide.layout === 'abertura' ? 'SENGE-BA' : slide.kicker}</span>
      {slide.layout === 'abertura' && <span className="sh-s">{slide.kicker}</span>}
      {slide.sub && (
        <>
          <span className="sh-sep" aria-hidden="true">
            /
          </span>
          <span className="sh-s">
            <RichText text={slide.sub} />
          </span>
        </>
      )}
    </p>
  );
}

export function Title({ slide, className = '' }: { slide: Slide; className?: string }) {
  const Heading = useMode() === 'print' && slide.layout !== 'abertura' ? 'h3' : 'h2';
  return <Heading className={`slide-title ${className}`}>{slide.title}</Heading>;
}

/** Rodapé com a fonte breve dos dados. */
export function Foot({ slide }: { slide: Slide }) {
  if (slide.layout === 'capa') return null;
  if (slide.layout === 'abertura') {
    return <footer className="slide-foot chapter-foot">
      <span>{slide.chapter === 'c04' ? 'Propostas para 2027' : 'Balanço de 2024 a 2026'}</span>
      <span className="chapter-ticks" aria-hidden="true">
        {[1, 2, 3, 4].map(n => <i key={n} className={Number(getChapter(slide.chapter).number) === n ? 'active' : ''} />)}
      </span>
    </footer>;
  }
  return (
    <footer className="slide-foot">
      <span className="sf-brand">{getChapter(slide.chapter).title}</span>
      {slide.source && <span className="sf-rule" aria-hidden="true" />}
      <span className="sf-source">
        {slide.source && <span className="sr-only">Fonte: </span>}
        {slide.source}
      </span>
    </footer>
  );
}

/** Rótulo em caixa alta e espaçado, usado para seções internas da lâmina. */
export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`label ${className}`}>{children}</p>;
}

/** Marca a natureza da informação: entregue, em andamento, prevista, proposta. */
export function Tag({ status, children }: { status: Status; children?: ReactNode }) {
  return <span className={`tag tag--${status}`}>{children ?? statusLabel[status]}</span>;
}
