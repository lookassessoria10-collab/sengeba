import { PreviewProvider } from './slides/Ideas';
import { useEffect, useRef } from 'react';
import { getInterest, getSlide, pad } from './content';
import { useRoute } from './lib/router';
import type { Route } from './lib/router';
import { Archive } from './views/Archive';
import { Guide } from './views/Guide';
import { Home } from './views/Home';
import { Presentation } from './views/Presentation';
import { Print } from './views/Print';
import { Priorities } from './views/Priorities';
import { Reading } from './views/Reading';
import { SummaryPage } from './views/SummaryPage';

const BASE = 'SENGE-BA | A voz da engenharia na Bahia';

function titleFor(r: Route) {
  switch (r.name) {
    case 'slide':
      return `${pad(r.n)} ${getSlide(r.n)!.title} | ${BASE}`;
    case 'percurso':
      return `Percurso ${getInterest(r.interest)?.label} | ${BASE}`;
    case 'guia':
      return `O que você quer ver hoje? | ${BASE}`;
    case 'sumario':
      return `Sumário | ${BASE}`;
    case 'acervo':
      return `Acervo em vídeo | ${BASE}`;
    case 'prioridades':
      return `Prioridades de 2027 | ${BASE}`;
    case 'leitura':
      return `Leitura vertical | ${BASE}`;
    case 'imprimir':
      return `Impressão | ${BASE}`;
    default:
      return BASE;
  }
}

export function App() {
  const route = useRoute();
  const prevName = useRef(route.name);

  useEffect(() => {
    document.title = titleFor(route);
    // Ao trocar de tela (não de lâmina), leva o foco ao título principal e ao topo.
    if (prevName.current !== route.name) {
      prevName.current = route.name;
      if (route.name !== 'leitura') window.scrollTo(0, 0);
      const h = document.querySelector<HTMLElement>('h1');
      if (h && route.name !== 'slide' && route.name !== 'percurso') {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    }
  }, [route]);

  const view = (() => {
    switch (route.name) {
      case 'inicio':
        return <Home />;
      case 'guia':
        return <Guide />;
      case 'sumario':
        return <SummaryPage initial={route.q ?? ''} />;
      case 'slide':
        return <Presentation kind="full" n={route.n} />;
      case 'percurso':
        return (
          <Presentation
            key={`${route.interest}-${route.duration}`}
            kind="percurso"
            interest={route.interest}
            duration={route.duration}
            step={route.step}
            done={route.done}
          />
        );
      case 'acervo':
        return <Archive />;
      case 'prioridades':
        return <Priorities />;
      case 'leitura':
        return <Reading n={route.n} />;
      case 'imprimir':
        return <Print />;
    }
  })();

  return (
    <>
      {route.name !== 'imprimir' && (
        <a className="skip" href="#conteudo" onClick={(e) => {
          e.preventDefault();
          (document.getElementById('conteudo') ?? document.querySelector<HTMLElement>('h1'))?.focus();
        }}>
          Pular para o conteúdo
        </a>
      )}
      <PreviewProvider>{view}</PreviewProvider>
    </>
  );
}
