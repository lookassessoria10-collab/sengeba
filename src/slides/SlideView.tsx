import type { Slide } from '../content';
import { compositions } from './compositions';
import { Foot, ModeContext } from './parts';
import type { SlideMode } from './parts';

/**
 * Lâmina 16:9. O tamanho do texto acompanha a largura do quadro (1em = largura / 96),
 * de modo que a mesma composição serve ao palco, às prévias e ao PDF.
 */
export function SlideView({ slide, mode = 'screen', label }: { slide: Slide; mode?: SlideMode; label?: string }) {
  const Comp = compositions[slide.n];
  return (
    <ModeContext.Provider value={mode}>
      <div className={`slide-frame slide-frame--${mode}`}>
        <article
          className={`slide tone-${slide.tone} layout-${slide.layout}`}
          data-slide={slide.n}
          data-id={slide.id}
          aria-label={label ?? `Lâmina ${slide.n}: ${slide.title}`}
        >
          <div className="slide-body">
            <Comp slide={slide} />
          </div>
          <Foot slide={slide} />
        </article>
      </div>
    </ModeContext.Provider>
  );
}
