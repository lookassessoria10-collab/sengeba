import { getChapter, pad, statusLabel } from '../content';
import type { Slide } from '../content';
import { RichText } from '../slides/parts';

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
        {slide.sub && <RichText text={slide.sub} />}
        {slide.data && slide.template !== 11 && slide.template !== 14 && Object.values(slide.data).map(series =>
          <p key={series[0].label}>{[15, 25].includes(slide.template) ? 'Interações' : 'Seguidores'} | {series.map(d => d.label + '   ' + d.display).join(' / ')}</p>)}
        {slide.table && slide.table.rows.map(([name, ...values]) =>
          <div key={name} className="rb">
            <p className="rb-label">{name}</p>
            {values.map((value, i) => <p className="rb-text" key={i}>{slide.table!.columns[i+1]} · {value}</p>)}
          </div>)}
        {slide.n === 12 && <a href="#acervo">Ver acervo</a>}
        {slide.n === 21 && <a href="#prioridades">Selecionar prioridades</a>}
        {slide.blocks.map((b) => (
          <div key={b.key} className={`rb rb--${b.kind}`}>
            
            {b.label && b.kind !== 'lede' && (
              <p className="rb-label">
                <RichText text={b.label} />
              </p>
            )}
            <p className="rb-text">
              {b.value && !b.text.includes(b.value.replace('+','')) && <><strong><RichText text={b.value} /></strong>{' '}</>}
              {b.value && slide.template === 14 && (b.key === 'julho' ? 'interações. ' : 'contas alcançadas. ')}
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
