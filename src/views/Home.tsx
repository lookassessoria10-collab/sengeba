import { useEffect, useState } from 'react';
import { getSlide, pad } from '../content';
import { resume } from '../lib/storage';
import type { ResumePoint } from '../lib/storage';
import { SlideView } from '../slides/SlideView';

export const PDF_HREF = './SENGE-BA-2024-2027.pdf';

const PREVIEWS = [6, 12, 17];
const QUESTIONS = [6, 11, 15, 17];

export function Home() {
  const [res, setRes] = useState<ResumePoint | null>(null);
  useEffect(() => setRes(resume.get()), []);

  return (
    <div className="home">
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-grid">
          <div className="hero-text">
            <div className="hero-brands">
              <img src="./marca/senge-ba-branca.png" alt="SENGE-BA, Sindicato dos Engenheiros da Bahia" className="logo logo--hero" />
              <span className="hero-x" aria-hidden="true" />
              <img src="./marca/look-branca.png" alt="Look Assessoria de Comunicação" className="logo logo--look" />
            </div>
            <p className="hero-kicker">Balanço da comunicação</p>
            <h1 id="home-title" className="hero-title">
              A voz da engenharia na Bahia
            </h1>
            <p className="hero-period">Junho de 2024 a dezembro de 2026 e propostas para 2027</p>
            <p className="hero-phrase">Como uma informação publicada pelo sindicato chega a quem precisa de orientação.</p>
            <div className="hero-cta">
              <a className="btn btn--primary btn--xl" href="#guia">
                O que você quer ver hoje?
              </a>
              {res && res.n > 1 && (
                <a className="hero-resume" href={res.hash}>
                  Retomar na lâmina {pad(res.n)}: {res.label}
                </a>
              )}
            </div>
          </div>
          <div className="hero-previews">
            {PREVIEWS.map((n, i) => {
              const s = getSlide(n)!;
              return (
                <a key={n} href={`#s/${pad(n)}`} className={`preview preview--${i}`} aria-label={`Abrir lâmina ${pad(n)}: ${s.title}`}>
                  <div className="preview-frame" {...({ inert: '' } as object)}>
                    <SlideView slide={s} mode="preview" />
                  </div>
                  <span className="preview-cap">
                    <span className="preview-n">{pad(n)}</span> {s.title}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-access" aria-labelledby="access-t">
        <h2 id="access-t" className="sr-only">
          Acessos
        </h2>
        <ul className="access-list">
          <li>
            <a href="#s/01">
              <span className="access-k">22 lâminas</span>
              <span className="access-t">Apresentação completa</span>
            </a>
          </li>
          <li>
            <a href="#sumario">
              <span className="access-k">Busca</span>
              <span className="access-t">Sumário</span>
            </a>
          </li>
          <li>
            <a href="#acervo">
              <span className="access-k">6 vídeos</span>
              <span className="access-t">Acervo em vídeo</span>
            </a>
          </li>
          <li>
            <a href="#prioridades">
              <span className="access-k">Até 3 iniciativas</span>
              <span className="access-t">Prioridades de 2027</span>
            </a>
          </li>
          <li>
            <a href={PDF_HREF} download="SENGE-BA-2024-2027.pdf" type="application/pdf">
              <span className="access-k">PDF 16:9</span>
              <span className="access-t">Baixar PDF</span>
            </a>
          </li>
        </ul>
      </section>

      <section className="home-questions" aria-labelledby="q-t">
        <h2 id="q-t" className="section-title">
          Perguntas para começar
        </h2>
        <ol className="question-list">
          {QUESTIONS.map((n) => {
            const s = getSlide(n)!;
            return (
              <li key={n}>
                <a href={`#s/${pad(n)}`}>
                  <span className="q-n">{pad(n)}</span>
                  <span className="q-t">{s.question}</span>
                  <span className="q-arrow" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <footer className="home-foot">
        <p>SENGE-BA | Sindicato dos Engenheiros da Bahia</p>
        <p>Look Assessoria de Comunicação | Reunião de 18 de dezembro de 2026</p>
        <p>
          <a href="#leitura">Versão em texto</a>
        </p>
      </footer>
    </div>
  );
}
