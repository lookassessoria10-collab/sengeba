import { useCallback, useEffect, useRef, useState } from 'react';
import { chapters, getChapter, getInterest, getSlide, pad, percurso, slides, TOTAL } from '../content';
import type { Duration, InterestId } from '../content';
import { go, href } from '../lib/router';
import type { Route } from '../lib/router';
import { resume } from '../lib/storage';
import { SlideView } from '../slides/SlideView';
import { ReadingSlide } from './ReadingSlide';
import { SummaryList } from './Summary';

type Props =
  | { kind: 'full'; n: number }
  | { kind: 'percurso'; interest: InterestId; duration: Duration; step: number; done?: boolean };

function isTyping(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

export function Presentation(props: Props) {
  const seq = props.kind === 'full' ? slides.map((s) => s.n) : percurso(props.interest, props.duration);
  const index = props.kind === 'full' ? props.n - 1 : props.step - 1;
  const done = props.kind === 'percurso' && !!props.done;
  const n = seq[index];
  const slide = getSlide(n)!;
  const chapter = getChapter(slide.chapter);
  const interest = props.kind === 'percurso' ? getInterest(props.interest) : undefined;

  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [tocQuery, setTocQuery] = useState('');
  const [zoom, setZoom] = useState(false);
  const [fs, setFs] = useState(false);

  const routeAt = useCallback(
    (i: number): Route => {
      if (props.kind === 'full') return { name: 'slide', n: seq[i] };
      return { name: 'percurso', interest: props.interest, duration: props.duration, step: i + 1 };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [props.kind, props.kind === 'percurso' ? props.interest : '', props.kind === 'percurso' ? props.duration : 0],
  );

  const hasPrev = done || index > 0;
  const hasNext = !done && (index < seq.length - 1 || props.kind === 'percurso');

  const prev = useCallback(() => {
    if (done) return go(routeAt(seq.length - 1));
    if (index > 0) go(routeAt(index - 1));
  }, [done, index, routeAt, seq.length]);

  const next = useCallback(() => {
    if (done) return;
    if (index < seq.length - 1) go(routeAt(index + 1));
    else if (props.kind === 'percurso')
      go({ name: 'percurso', interest: props.interest, duration: props.duration, step: seq.length, done: true });
  }, [done, index, routeAt, seq.length, props]);

  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen?.().catch(() => undefined);
  }, []);

  const openToc = useCallback(() => {
    setTocOpen(true);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (tocOpen && !d.open) d.showModal();
    if (!tocOpen && d.open) d.close();
  }, [tocOpen]);

  // O evento close do <dialog> nativo (Esc ou fechar) sincroniza o estado.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => setTocOpen(false);
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  useEffect(() => {
    const on = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  // A leitura de uma prévia longa no celular não deve esconder o palco seguinte.
  useEffect(() => { window.scrollTo(0, 0); }, [n]);

  // Guarda o ponto de retomada.
  useEffect(() => {
    if (done) return;
    resume.set({ hash: location.hash || href(routeAt(index)), n, label: slide.title });
  }, [n, index, done, slide.title, routeAt]);

  // Teclado.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (dialogRef.current?.open) return; // a janela do sumário cuida das próprias teclas
      if (isTyping(e.target)) return;
      const k = e.key;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !(e.target instanceof HTMLButtonElement))) {
        e.preventDefault();
        next();
      } else if (k === 'ArrowLeft' || k === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (k === 'Home' && props.kind === 'full') {
        e.preventDefault();
        go({ name: 'slide', n: 1 });
      } else if (k === 'End' && props.kind === 'full') {
        e.preventDefault();
        go({ name: 'slide', n: TOTAL });
      } else if (k === 's' || k === 'S') {
        e.preventDefault();
        openToc();
      } else if (k === 'f' || k === 'F') {
        e.preventDefault();
        toggleFs();
      } else if (k === 'z' || k === 'Z') {
        e.preventDefault();
        setZoom((z) => !z);
      } else if (k === 'Escape') {
        if (zoom) setZoom(false);
        else if (document.fullscreenElement) void document.exitFullscreen();
        else go({ name: 'inicio' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, openToc, toggleFs, zoom, props.kind]);

  // Deslizar no celular (um dedo, sem zoom de pinça).
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touch.current = null;
      return;
    }
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const t0 = touch.current;
    touch.current = null;
    if (!t0 || zoom) return;
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
    const t1 = e.changedTouches[0];
    const dx = t1.clientX - t0.x;
    const dy = t1.clientY - t0.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  };

  const position = done ? seq.length : index + 1;
  const progressLabel =
    props.kind === 'full' ? `Lâmina ${pad(n)} de ${TOTAL}` : `Etapa ${position} de ${seq.length} do percurso`;

  return (
    <div ref={rootRef} className={`deck ${zoom ? 'is-zoomed' : ''} ${fs ? 'is-fs' : ''}`}>
      <header className="deck-top">
        <a className="deck-home" href="#inicio">
          <span aria-hidden="true" className="ico ico-home" />
          Início
        </a>
        <p className="deck-chapter">
          <span className="deck-chapter-n">{n === 1 ? 'SENGE-BA' : 'Capítulo ' + chapter.number}</span>
          <span className="deck-chapter-t">{n === 1 ? 'Balanço da comunicação' : chapter.title}</span>
        </p>
        <div className="deck-tools">
          {slide.chapter === 'c02' && <a className="context-action" href="#s/19">Novas ações de 2027</a>}
          {slide.kicker === 'YouTube' && <a className="context-action" href="#acervo">Acervo</a>}
          {slide.id === 'prioridades' && <a className="context-action" href="#prioridades">Escolher</a>}
          <button type="button" className="tool" onClick={openToc} aria-keyshortcuts="S" title="Sumário (S)">
            Sumário
          </button>
          <a className="tool tool--reading" href={`#leitura/${pad(n)}`}>
            Leitura
          </a>
          <button
            type="button"
            className="tool tool--zoom"
            onClick={() => setZoom((z) => !z)}
            aria-pressed={zoom}
            aria-keyshortcuts="Z"
            title="Ampliar (Z)"
          >
            Ampliar
          </button>
          <button type="button" className="tool" onClick={toggleFs} aria-pressed={fs} aria-keyshortcuts="F" title="Tela cheia (F)">
            {fs ? 'Sair da tela cheia' : 'Tela cheia'}
          </button>
        </div>
      </header>

      {props.kind === 'percurso' && interest && (
        <nav className="trail" aria-label="Percurso guiado">
          <p className="trail-name">
            Percurso <strong>{interest.label}</strong> | {seq.length} lâminas
          </p>
          <ol className="trail-steps">
            {seq.map((sn, i) => (
              <li key={sn}>
                <a
                  href={href({ name: 'percurso', interest: props.interest, duration: props.duration, step: i + 1 })}
                  aria-current={!done && i === index ? 'step' : undefined}
                  className={i < position ? 'is-past' : ''}
                  aria-label={`Etapa ${i + 1}: lâmina ${pad(sn)}`}
                >
                  {pad(sn)}
                </a>
              </li>
            ))}
          </ol>
          <p className="trail-count">
            {position} de {seq.length}
          </p>
          <div className="trail-exit">
            <a href={`#s/${pad(n)}`}>Sair do percurso</a>
            <a href="#s/01">Apresentação integral</a>
          </div>
        </nav>
      )}

      <main
        className="stage"
        id="conteudo"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-roledescription="apresentação"
      >
        <button type="button" className="side-arrow side-arrow--prev" onClick={prev} disabled={!hasPrev} aria-label="Lâmina anterior">
          <span aria-hidden="true" />
        </button>
        <div className="stage-inner">
          {done && interest ? (
            <section className="trail-end" aria-labelledby="trail-end-t">
              <p className="kicker">Fim do percurso</p>
              <h2 id="trail-end-t">Você viu {seq.length} lâminas sobre {interest.label.toLowerCase()}.</h2>
              <div className="trail-end-actions">
                <a className="btn btn--primary" href="#sumario">
                  Sumário
                </a>
                <a className="btn" href="#s/01">
                  Apresentação integral
                </a>
                <a className="btn" href="#guia">
                  Escolher outro percurso
                </a>
                <a className="btn btn--ghost" href="#inicio">
                  Voltar ao início
                </a>
              </div>
            </section>
          ) : (
            <SlideView slide={slide} mode="screen" />
          )}
        </div>
        <button type="button" className="side-arrow side-arrow--next" onClick={next} disabled={!hasNext} aria-label="Próxima lâmina">
          <span aria-hidden="true" />
        </button>
      </main>

      <footer className="deck-bottom">
        <p className="deck-counter" aria-live="polite" aria-atomic="true">
          <span className="sr-only">{progressLabel}: </span>
          <span aria-hidden="true">
            <strong>{pad(n)}</strong> / {TOTAL}
          </span>
          <span className="deck-title">{done ? 'Fim do percurso' : slide.title}</span>
        </p>
        <nav className="chapters-bar" aria-label="Capítulos">
          {chapters.map((ch) => {
            const list = slides.filter((s) => s.chapter === ch.id && s.layout !== 'capa');
            const first = list[0].n;
            return (
              <a
                key={ch.id}
                href={`#s/${pad(first)}`}
                className={`chap-seg ${n > 1 && ch.id === slide.chapter ? 'is-current' : ''}`}
                aria-label={`Capítulo ${ch.number}: ${ch.title}, a partir da lâmina ${pad(first)}`}
                aria-current={n > 1 && ch.id === slide.chapter ? 'true' : undefined}
                style={{ flexGrow: 1 }}
              >
                <span className="chap-seg-cells" aria-hidden="true">
                  {list.map((s) => (
                    <span
                      key={s.n}
                      className={`cell ${s.n < n ? 'is-past' : ''} ${s.n === n ? 'is-now' : ''} ${seq.includes(s.n) ? '' : 'is-out'}`}
                    />
                  ))}
                </span>
                <span className="chap-seg-label">
                  {ch.number} {ch.title}
                </span>
              </a>
            );
          })}
        </nav>
        <div className="deck-nav">
          <button type="button" className="btn" onClick={prev} disabled={!hasPrev}>
            Anterior
          </button>
          {props.kind === 'full' && n === TOTAL ? (
            <a className="btn btn--primary" href="#s/12">Ver resultados</a>
          ) : (
          <button type="button" className="btn btn--primary" onClick={next} disabled={!hasNext}>
            {props.kind === 'percurso' && index === seq.length - 1 ? 'Concluir percurso' : 'Próxima'}
          </button>
          )}
        </div>
      </footer>

      {!done && (
        <section className="deck-reading" aria-label="Texto da lâmina">
          <ReadingSlide slide={slide} headingLevel={3} />
          <a className="btn" href={`#leitura/${pad(n)}`}>
            Ler todas as lâminas em sequência
          </a>
        </section>
      )}

      <dialog
        ref={dialogRef}
        className="toc-dialog"
        aria-labelledby="toc-dialog-t"
        onClick={(e) => {
          if (e.target === dialogRef.current) setTocOpen(false);
        }}
      >
        <div className="toc-dialog-head">
          <h2 id="toc-dialog-t">Sumário</h2>
          <button type="button" className="btn btn--ghost" onClick={() => setTocOpen(false)}>
            Fechar
          </button>
        </div>
        {tocOpen && (
          <SummaryList
            query={tocQuery}
            onQuery={setTocQuery}
            current={n}
            autoFocus
            onPick={() => setTocOpen(false)}
          />
        )}
      </dialog>
    </div>
  );
}
