import type { CSSProperties } from 'react';
import type { Slide } from '../content';
import { compositions } from './compositions';
import { Foot, Head, ModeContext } from './parts';
import type { SlideMode } from './parts';

/**
 * Lâmina 16:9. O tamanho do texto acompanha a largura do quadro (1em = largura / 80),
 * de modo que a mesma composição serve ao palco, às prévias e ao PDF.
 */
export function SlideView({ slide, mode = 'screen', label }: { slide: Slide; mode?: SlideMode; label?: string }) {
  const Comp = compositions[slide.template];
  const img = slide.image;
  const cls = ['slide', `tone-${slide.tone}`, `s${String(slide.template).padStart(2, '0')}`];
  if (img) cls.push('has-img', `img-${img.side}`);
  const style = img ? ({ '--img-w': `${img.width}%` } as CSSProperties) : undefined;
  return (
    <ModeContext.Provider value={mode}>
      <div className={`slide-frame slide-frame--${mode}`}>
        <article
          className={cls.join(' ')}
          style={style}
          data-slide={slide.n}
          data-id={slide.id}
          aria-label={label ?? `Lâmina ${slide.n}: ${slide.title}`}
        >
          {img && (
            <figure className="slide-img">
              <img src={img.src} alt={img.alt} loading={mode === 'preview' ? 'lazy' : 'eager'} decoding="async" />
            </figure>
          )}
          <div className="slide-panel">
            {slide.n !== 1 && <Head slide={slide} />}
            <div className="slide-body">
              <Comp slide={slide} />
            </div>
            <Foot slide={slide} />
          </div>
        </article>
      </div>
    </ModeContext.Provider>
  );
}
