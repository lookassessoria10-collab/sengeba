import { useEffect, useState } from 'react';
import { TOTAL, pad, percurso } from '../content';
import type { Duration, InterestId } from '../content';

export type Route =
  | { name: 'inicio' }
  | { name: 'guia' }
  | { name: 'sumario'; q?: string }
  | { name: 'slide'; n: number }
  | { name: 'percurso'; interest: InterestId; duration: Duration; step: number; done?: boolean }
  | { name: 'acervo' }
  | { name: 'prioridades' }
  | { name: 'leitura'; n?: number }
  | { name: 'imprimir' };

const INTERESTS: InterestId[] = ['entregas', 'resultados', 'projetos-2027'];

export function parseHash(hash: string): Route {
  const h = decodeURIComponent(hash.replace(/^#\/?/, ''));
  const [path, query = ''] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  const head = parts[0] ?? 'inicio';
  switch (head) {
    case 'inicio':
      return { name: 'inicio' };
    case 'guia':
      return { name: 'guia' };
    case 'sumario': {
      const q = new URLSearchParams(query).get('q') ?? undefined;
      return { name: 'sumario', q };
    }
    case 's': {
      const n = Number(parts[1]);
      if (Number.isInteger(n) && n >= 1 && n <= TOTAL) return { name: 'slide', n };
      return { name: 'slide', n: 1 };
    }
    case 'percurso': {
      const interest = parts[1] as InterestId;
      const duration = Number(parts[2]) as Duration;
      if (!INTERESTS.includes(interest) || (duration !== 3 && duration !== 8)) return { name: 'guia' };
      const total = percurso(interest, duration).length;
      if (parts[3] === 'fim') return { name: 'percurso', interest, duration, step: total, done: true };
      const step = Math.min(Math.max(Number(parts[3]) || 1, 1), total);
      return { name: 'percurso', interest, duration, step };
    }
    case 'acervo':
      return { name: 'acervo' };
    case 'prioridades':
      return { name: 'prioridades' };
    case 'leitura': {
      const n = Number(parts[1]);
      return { name: 'leitura', n: Number.isInteger(n) && n >= 1 && n <= TOTAL ? n : undefined };
    }
    case 'imprimir':
      return { name: 'imprimir' };
    default:
      return { name: 'inicio' };
  }
}

export function href(r: Route): string {
  switch (r.name) {
    case 'slide':
      return `#s/${pad(r.n)}`;
    case 'percurso':
      return `#percurso/${r.interest}/${r.duration}/${r.done ? 'fim' : r.step}`;
    case 'sumario':
      return r.q ? `#sumario?q=${encodeURIComponent(r.q)}` : '#sumario';
    case 'leitura':
      return r.n ? `#leitura/${pad(r.n)}` : '#leitura';
    default:
      return `#${r.name}`;
  }
}

export function go(r: Route | string, replace = false) {
  const h = typeof r === 'string' ? r : href(r);
  if (replace) {
    history.replaceState(null, '', h);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = h;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(location.hash));
    window.addEventListener('hashchange', on);
    window.addEventListener('popstate', on);
    return () => {
      window.removeEventListener('hashchange', on);
      window.removeEventListener('popstate', on);
    };
  }, []);
  return route;
}
