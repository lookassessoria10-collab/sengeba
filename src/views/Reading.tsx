import { useEffect } from 'react';
import { chapters, pad, slides } from '../content';
import { ReadingSlide } from './ReadingSlide';

export function Reading({ n }: { n?: number }) {
  useEffect(() => {
    if (!n) return;
    const el = document.getElementById(`l${pad(n)}`);
    el?.scrollIntoView({ block: 'start' });
  }, [n]);

  return (
    <div className="page page--reading">
      <header className="page-head">
        <a href="#inicio" className="back-link">
          Início
        </a>
        <h1 className="page-title">Leitura vertical</h1>
        <p className="page-lede">Os quatro capítulos da apresentação em texto corrido.</p>
      </header>
      <div className="reading-item">
        <ReadingSlide slide={slides[0]} />
        <a className="reading-open" href="#s/01">Ver a capa</a>
      </div>
      {chapters.map((ch) => (
        <section key={ch.id} className="reading-chapter" aria-labelledby={`rc-${ch.id}`}>
          <h2 id={`rc-${ch.id}`} className="sr-only">
            <span>Capítulo {ch.number}</span> {ch.title}
          </h2>
          {slides
            .filter((s) => s.chapter === ch.id && s.layout !== 'capa')
            .map((s) => (
              <div key={s.n} className={s.layout === 'abertura' ? 'reading-item reading-opener' : 'reading-item'}>
                <ReadingSlide slide={s} headingLevel={3} />
                <a className="reading-open" href={`#s/${pad(s.n)}`}>
                  Ver a lâmina {pad(s.n)}
                </a>
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}
