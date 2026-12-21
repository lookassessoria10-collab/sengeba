import { useState } from 'react';
import { SummaryList } from './Summary';

export function SummaryPage({ initial }: { initial: string }) {
  const [q, setQ] = useState(initial);
  const onQuery = (v: string) => {
    setQ(v);
    // Mantém a busca no endereço sem criar uma entrada nova no histórico.
    history.replaceState(null, '', v ? `#sumario?q=${encodeURIComponent(v)}` : '#sumario');
  };
  return (
    <div className="page page--summary">
      <header className="page-head">
        <a href="#inicio" className="back-link">
          Início
        </a>
        <h1 className="page-title">Sumário</h1>
        <p className="page-lede">Duas partes, quatro capítulos e 22 lâminas. Escolha uma lâmina ou busque um termo.</p>
        <p><a href="#guia">Escolher percurso</a> · <a href="#acervo">Acervo em vídeo</a> · <a href="#prioridades">Prioridades de 2027</a></p>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <SummaryList query={q} onQuery={onQuery} />
      </main>
    </div>
  );
}
