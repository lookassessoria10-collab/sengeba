import { useEffect, useState } from 'react';
import { getSlide, pad, publicLinks } from '../content';
import { resume } from '../lib/storage';
import type { ResumePoint } from '../lib/storage';
export const PDF_HREF = './SENGE-BA-2024-2027.pdf';

const highlights = getSlide(2)!.blocks.slice(0, 3);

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
                  Retomar na lâmina {pad(res.n)}: {res.label}
                </a>
              )}
            </div>
          </div>
          <aside className="hero-results" aria-label="Resultados do Instagram">
            <h2><a href={publicLinks.instagram} target="_blank" rel="noreferrer">Instagram do SENGE-BA</a></h2>
            <p>Janeiro a novembro de 2026</p>
            <dl>
              {highlights.map(b => <div key={b.key}><dt>{b.label}</dt><dd>{b.value}</dd></div>)}
            </dl>
            <a className="all-results" href="#s/02">Ver métricas do Instagram <span aria-hidden="true">→</span></a>
          </aside>
        </div>
      </section>

      <section className="home-access" aria-labelledby="access-t">
        <h2 id="access-t" className="sr-only">
          Acessos
        </h2>
        <ul className="access-list">
          <li><a href="#s/07"><span className="access-k">2024 a 2026</span><span className="access-t">Entregas, site e YouTube</span></a></li>
          <li><a href="#s/13"><span className="access-k">Agenda e propostas</span><span className="access-t">Planejamento 2027</span></a></li>
          <li><a href="#sumario"><span className="access-k">22 lâminas</span><span className="access-t">Sumário</span></a></li>
          <li>
            <a href={PDF_HREF} download="SENGE-BA-2024-2027.pdf" type="application/pdf">
              <span className="access-k">PDF 16:9</span>
              <span className="access-t">Baixar PDF</span>
            </a>
          </li>
        </ul>
      </section>

      <footer className="home-foot">
        <p>SENGE-BA | Sindicato dos Engenheiros da Bahia</p>
        <p>Look Assessoria de Comunicação | Dezembro de 2026</p>
        <p>
          <a href="#leitura">Versão em texto</a>
        </p>
      </footer>
    </div>
  );
}
