import { useEffect, useMemo, useState } from 'react';
import { getSlide, initiatives, pad, TOTAL } from '../content';
import type { Initiative } from '../content';
import { block } from '../slides/parts';
import { priorities } from '../lib/storage';

const MAX = 3;

function slidesLabel(list: number[]) {
  return list.length === 1 ? `lâmina ${pad(list[0])}` : `lâminas ${list.map(pad).join(' e ')}`;
}

export function buildSummary(selected: Initiative[]) {
  const closing = getSlide(TOTAL)!;
  const lines = [
    'SENGE-BA | Reunião com a Look Assessoria de Comunicação',
    '18 de dezembro de 2026',
    '',
    'Iniciativas destacadas na conversa, em ordem de interesse:',
  ];
  selected.forEach((it, i) => {
    lines.push(
      '',
      `${i + 1}. ${it.title} (${it.status === 'prevista' ? 'ação prevista' : 'proposta'}, ${slidesLabel(it.slides)})`,
      `   ${it.summary}`,
      `   Próximo passo: ${it.nextStep}`,
    );
  });
  lines.push('', `Próximos passos da lâmina ${TOTAL}`);
  for (const k of ['jan', 'fev', 'mar']) {
    const b = block(closing, k);
    lines.push(`- ${b.label}: ${b.text}`);
  }
  lines.push('', 'Seleção de trabalho feita neste navegador para orientar a conversa.');
  return lines.join('\n');
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function Priorities() {
  const [ids, setIds] = useState<string[]>(() => priorities.get().filter((id) => initiatives.some((i) => i.id === id)).slice(0, MAX));
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (ids.length) priorities.set(ids);
    else priorities.clear();
  }, [ids]);

  const selected = useMemo(() => ids.map((id) => initiatives.find((i) => i.id === id)!).filter(Boolean), [ids]);
  const summary = useMemo(() => buildSummary(selected), [selected]);
  const full = ids.length >= MAX;

  const toggle = (id: string) => {
    setMsg('');
    setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= MAX ? cur : [...cur, id]));
  };
  const move = (i: number, d: -1 | 1) => {
    setIds((cur) => {
      const j = i + d;
      if (j < 0 || j >= cur.length) return cur;
      const next = [...cur];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  return (
    <div className="page page--priorities">
      <header className="page-head">
        <a href="#inicio" className="back-link">
          Início
        </a>
        <p className="kicker">Capítulo 04 | Novas propostas</p>
        <h1 className="page-title">Prioridades de 2027</h1>
        <p className="page-lede">
          Destaque até três iniciativas para orientar a conversa, ordene a seleção e copie um resumo com os próximos passos. A
          seleção fica salva apenas neste navegador.
        </p>
        <p className="page-lede page-lede--small">
          Esta seleção é da diretoria. A votação do personagem será dos associados. A <a href="#s/18">agenda já prevista</a> fica fora desta escolha. <a href="#s/19">Ver as propostas na apresentação integral</a>.
        </p>
        <a className="btn" href={`#s/${TOTAL}`}>Continuar para as decisões</a>
      </header>

      <div className="prio">
        <section className="prio-options" aria-labelledby="po-t">
          <h2 id="po-t" className="section-title">
            Iniciativas apresentadas
          </h2>
          <p className="small" aria-live="polite">
            {ids.length} de {MAX} selecionadas{full ? '. Para trocar, retire uma da seleção.' : '.'}
          </p>
          <ul className="prio-list">
            {initiatives.map((it) => {
              const on = ids.includes(it.id);
              return (
                <li key={it.id}>
                  <label className={`prio-opt ${on ? 'is-on' : ''} ${!on && full ? 'is-off' : ''}`}>
                    <input type="checkbox" checked={on} disabled={!on && full} onChange={() => toggle(it.id)} />
                    <span className="prio-head">
                      <span className={`tag tag--${it.status}`}>{it.status === 'prevista' ? 'Prevista' : 'Proposta'}</span>
                      <span className="prio-slides">{slidesLabel(it.slides)}</span>
                    </span>
                    <span className="prio-title">{it.title}</span>
                    <span className="prio-sum">{it.summary}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="prio-selection" aria-labelledby="ps-t">
          <h2 id="ps-t" className="section-title">
            Seleção em ordem
          </h2>
          {selected.length === 0 ? (
            <p className="prio-empty">Nenhuma iniciativa destacada ainda.</p>
          ) : (
            <ol className="prio-order">
              {selected.map((it, i) => (
                <li key={it.id}>
                  <span className="prio-rank">{i + 1}</span>
                  <span className="prio-order-t">{it.title}</span>
                  <span className="prio-order-actions">
                    <button type="button" className="icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Subir ${it.title}`}>
                      ↑
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => move(i, 1)}
                      disabled={i === selected.length - 1}
                      aria-label={`Descer ${it.title}`}
                    >
                      ↓
                    </button>
                    <button type="button" className="icon-btn" onClick={() => toggle(it.id)} aria-label={`Retirar ${it.title}`}>
                      ×
                    </button>
                  </span>
                </li>
              ))}
            </ol>
          )}
          <h3 className="label">Resumo da reunião</h3>
          <pre className="prio-summary" tabIndex={0} aria-label="Resumo da reunião">
            {summary}
          </pre>
          <div className="prio-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={async () => setMsg((await copyText(summary)) ? 'Resumo copiado.' : 'Não foi possível copiar. Selecione o texto do resumo.')}
            >
              Copiar resumo
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setIds([]);
                setMsg('Seleção limpa.');
              }}
              disabled={ids.length === 0}
            >
              Limpar seleção
            </button>
          </div>
          <p className="small" role="status">
            {msg}
          </p>
        </section>
      </div>
    </div>
  );
}
