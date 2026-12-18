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
      <a
        key={i++}
        href={m[2]}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={mode === 'preview' ? -1 : undefined}
      >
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

export function Tag({ status, children }: { status: Status; children?: ReactNode }) {
  return <span className={`tag tag--${status}`}>{children ?? statusLabel[status]}</span>;
}

export function Kicker({ slide }: { slide: Slide }) {
  if (!slide.kicker) return null;
  return <p className="kicker">{slide.kicker}</p>;
}

export function Title({ slide, className = '' }: { slide: Slide; className?: string }) {
  return (
    <header className={`slide-head ${className}`}>
      <Kicker slide={slide} />
      <h2 className="slide-title">{slide.title}</h2>
    </header>
  );
}

export function Foot({ slide }: { slide: Slide }) {
  const ch = getChapter(slide.chapter);
  return (
    <footer className="slide-foot">
      <span className="foot-chapter">
        Capítulo {ch.number} | {ch.title}
      </span>
      {slide.source && <span className="foot-source">Fonte: {slide.source}</span>}
      <span className="foot-page">
        {pad(slide.n)} / {TOTAL}
      </span>
    </footer>
  );
}

/** Número de capítulo desenhado como cota técnica, usado nas aberturas escuras. */
export function ChapterMark({ slide }: { slide: Slide }) {
  const ch = getChapter(slide.chapter);
  return (
    <div className="chapter-mark" aria-hidden="true">
      <span className="chapter-mark-n">{ch.number}</span>
      <span className="chapter-mark-t">{ch.title}</span>
    </div>
  );
}

/** Lista de chamadas de vídeo com link de texto, usada no PDF. */
export function VideoCall({ href, label }: { href: string; label: string }) {
  return (
    <a className="video-call" href={href} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true" className="video-call-icon" />
      {label}
    </a>
  );
}
