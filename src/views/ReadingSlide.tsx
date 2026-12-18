import { getChapter, pad, statusLabel } from '../content';
import type { Slide } from '../content';
import { RichText, Tag } from '../slides/parts';

/** Versão em texto corrido de uma lâmina, para leitura vertical no celular. */
export function ReadingSlide({ slide, headingLevel = 2 }: { slide: Slide; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const ch = getChapter(slide.chapter);
  return (
    <article className="reading-slide" id={`l${pad(slide.n)}`} aria-labelledby={`rt-${slide.n}`}>
      <p className="reading-meta">
        Lâmina {pad(slide.n)} | Capítulo {ch.number}
        {slide.kicker ? ` | ${slide.kicker}` : ''}
      </p>
      <H id={`rt-${slide.n}`} className="reading-title">
        {slide.title}
      </H>
      <div className="reading-blocks">
        {slide.blocks.map((b) => (
          <div key={b.key} className={`rb rb--${b.kind}`}>
            {b.status && b.status !== 'dado' && <Tag status={b.status} />}
            {b.label && b.kind !== 'lede' && (
              <p className="rb-label">
                <RichText text={b.label} />
              </p>
            )}
            <p className="rb-text">
              <RichText text={b.text} />
            </p>
          </div>
        ))}
      </div>
      {slide.source && <p className="reading-source">Fonte: {slide.source}</p>}
      <p className="sr-only">Natureza: {slide.status.map((s) => statusLabel[s]).join(', ')}</p>
    </article>
  );
}
