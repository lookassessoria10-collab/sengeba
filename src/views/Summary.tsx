import { useId, useMemo } from 'react';
import { chapters, pad } from '../content';
import { search } from '../lib/search';
import type { SearchHit } from '../lib/search';

function Highlight({ hit }: { hit: SearchHit }) {
  if (!hit.snippet) return null;
  const out: React.ReactNode[] = [];
  let last = 0;
  hit.ranges.forEach(([a, b], i) => {
    if (a < last) return;
    out.push(hit.snippet.slice(last, a));
    out.push(<mark key={i}>{hit.snippet.slice(a, b)}</mark>);
    last = b;
  });
  out.push(hit.snippet.slice(last));
  return <p className="toc-snippet">{out}</p>;
}

/** Sumário com busca. Usado na rota #sumario e na janela aberta pela tecla S. */
export function SummaryList({
  query,
  onQuery,
  onPick,
  current,
  autoFocus = false,
}: {
  query: string;
  onQuery: (q: string) => void;
  onPick?: (n: number) => void;
  current?: number;
  autoFocus?: boolean;
}) {
  const id = useId();
  const hits = useMemo(() => search(query), [query]);
  const active = query.trim().length > 0;
  return (
    <div className="toc">
      <div className="toc-search" role="search">
        <label htmlFor={id} className="toc-search-label">
          Buscar nas 22 lâminas
        </label>
        <div className="toc-search-row">
          <input
            id={id}
            type="search"
            value={query}
            autoFocus={autoFocus}
            placeholder="Ex.: piso, Politécnica, assembleia"
            onChange={(e) => onQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          {active && (
            <button type="button" className="btn btn--ghost" onClick={() => onQuery('')}>
              Limpar
            </button>
          )}
        </div>
        <p className="toc-count" aria-live="polite">
          {active ? (hits.length === 1 ? '1 lâmina encontrada' : `${hits.length} lâminas encontradas`) : 'Todas as lâminas'}
        </p>
      </div>
      {active && hits.length === 0 ? (
        <div className="toc-empty">
          <p>Nenhuma lâmina encontrada para: {query}</p>
          <p className="small">A busca ignora acentos. Tente outro termo ou limpe a busca para ver o sumário completo.</p>
          <button type="button" className="btn" onClick={() => onQuery('')}>
            Limpar busca
          </button>
        </div>
      ) : (
        <div className="toc-chapters">
          {chapters.map((ch) => {
            const list = hits.filter((h) => h.slide.chapter === ch.id);
            if (list.length === 0) return null;
            return (
              <section key={ch.id} className="toc-chapter" aria-labelledby={`${id}-${ch.id}`}>
                <h3 id={`${id}-${ch.id}`} className="toc-chapter-title">
                  <span className="toc-chapter-n">{ch.number}</span> {ch.title}
                </h3>
                <ol className="toc-list">
                  {list.map((h) => (
                    <li key={h.slide.n}>
                      <a
                        href={`#s/${pad(h.slide.n)}`}
                        aria-current={current === h.slide.n ? 'page' : undefined}
                        onClick={() => onPick?.(h.slide.n)}
                      >
                        <span className="toc-n">{pad(h.slide.n)}</span>
                        <span className="toc-t">
                          {h.slide.kicker && <span className="toc-k">{h.slide.kicker} | </span>}
                          {h.slide.title}
                        </span>
                      </a>
                      {active && <Highlight hit={h} />}
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
