import { useEffect, useState } from 'react';
import { getSlide, pad, interests, TOTAL } from '../content';
import { resume } from '../lib/storage';
import type { ResumePoint } from '../lib/storage';
export const PDF_HREF = './SENGE-BA-2024-2027.pdf';

const highlights = getSlide(3)!.blocks.slice(0, 3);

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

            <div className="hero-cta">
              <a className="btn btn--primary btn--xl" href="#s/01">
                Iniciar apresentação
              </a>
              {res && res.n > 1 && (
                <a className="hero-resume" href={res.hash}>
                  Retomar na lâmina {pad(res.n)} · {res.label}
                </a>
              )}
            </div>
          </div>
          <nav className="home-chapters" aria-label="Capítulos">
            <p className="home-index">Capítulos</p>
            {interests.map((item, i) => (
              <a key={item.id} href={`#s/${pad(item.short[0])}`}>
                <span className="home-number">{pad(i + 1)}</span>
                <span>{item.label}</span>
                <span className="home-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
            <div className="access-list">
              <a href="#sumario">Sumário</a>
              <a href="#leitura">Versão em texto</a>
              <a href={PDF_HREF} download="SENGE-BA-2024-2027.pdf" type="application/pdf">Baixar PDF</a>
            </div>
          </nav>
        </div>
      </section>

      <aside className="hero-results" aria-label="Instagram de janeiro a novembro de 2026">
        <div>
          <h2>Instagram</h2>
          <p>Janeiro a novembro de 2026</p>
        </div>
        <dl>
          {highlights.map(b => <div key={b.key}><dt>{b.label}</dt><dd>{b.value}</dd></div>)}
        </dl>
        <a className="all-results" href="#s/03">Ver métricas <span aria-hidden="true">→</span></a>
      </aside>
      <footer className="home-foot">
        <p>SENGE-BA | Sindicato dos Engenheiros da Bahia</p>
        <p>Look Assessoria de Comunicação</p>
        <p>{TOTAL} lâminas</p>
      </footer>
    </div>
  );
}
