import { Characters, Episode, Collection, Decisions } from './Ideas';
import type { ReactNode } from 'react';
import type { Slide } from '../content';
import { getChapter } from '../content';
import { block, Label, RichText, Title } from './parts';
import { FollowerSteps, InteractionBars } from './charts';

type C = (p: { slide: Slide }) => ReactNode;

const S01: C = ({ slide }) => {
  const periodo = block(slide, 'periodo').text;
  const [a, b] = periodo.split(' e propostas');
  const autoria = block(slide, 'autoria');
  return (
    <div className="cover">
      <div className="cover-brands">
        <img src="./marca/senge-ba-branca.png" alt="SENGE-BA, Sindicato dos Engenheiros da Bahia" className="cover-logo cover-logo--senge" />
        <span className="cover-x" aria-hidden="true" />
        <img src="./marca/look-branca.png" alt="Look Assessoria de Comunicação" className="cover-logo cover-logo--look" />
      </div>
      <p className="cover-kicker">{slide.kicker}</p>
      <h2 className="cover-title">{slide.title}</h2>
      <p className="cover-period">
        {a}
        <br />e propostas{b}
      </p>
      <p className="cover-meta">
        {autoria.label}
        <span aria-hidden="true">/</span>
        {autoria.text}
      </p>
    </div>
  );
};

const S02: C = ({ slide }) => {
  const p = block(slide, 'proposta');
  return (
    <div className="l-02">
      <Title slide={slide} />
      <ul className="trio">
        {['youtube', 'instagram', 'site'].map((k) => {
          const b = block(slide, k);
          return (
            <li key={k}>
              <h3>{b.label}</h3>
              <p>
                <RichText text={b.text} />
              </p>
            </li>
          );
        })}
      </ul>
      <p className="inline-proposal">
        <span className="ip-label">{p.label}</span> {p.text}
      </p>
    </div>
  );
};

function Stat({ value, label, text, accent }: { value?: string; label?: string; text: string; accent?: boolean }) {
  return (
    <div className="stat">
      <p className={`stat-n${accent ? ' is-accent' : ''}`}>{value}</p>
      <p className="stat-l">{label}</p>
      <p className="stat-t">{text}</p>
    </div>
  );
}

const S03: C = ({ slide }) => {
  const a = block(slide, 'pedidos');
  const b = block(slide, 'publicacoes');
  return (
    <div className="l-03">
      <Title slide={slide} />
      <div className="duo">
        <Stat value={a.value} label={a.label} text={a.text} accent />
        <Stat value={b.value} label={b.label} text={b.text} />
      </div>
    </div>
  );
};

const S04: C = ({ slide }) => (
  <div className="l-04 split-text">
    <Title slide={slide} />
    <p className="lede">{block(slide, 'encontros').text}</p>
    <p className="body">{block(slide, 'look').text}</p>
    <p className="year-note">{block(slide, 'ano').text}</p>
  </div>
);

const S05: C = ({ slide }) => (
  <div className="l-05">
    <Title slide={slide} />
    <dl className="rows">
      {['associados', 'google', 'pautas'].map((k) => {
        const b = block(slide, k);
        return (
          <div key={k} className="row">
            <dt>{b.label}</dt>
            <dd>{b.text}</dd>
          </div>
        );
      })}
    </dl>
  </div>
);

const S06: C = ({ slide }) => {
  const antes = block(slide, 'antes');
  const depois = block(slide, 'depois');
  return (
    <div className="l-06 split-text">
      <Title slide={slide} />
      <section className="state state--antes">
        <Label>{antes.label}</Label>
        <p className="body">{antes.text}</p>
      </section>
      <section className="state state--depois">
        <Label>{depois.label}</Label>
        <p className="body body--strong"><RichText text={depois.text} /></p>
      </section>
    </div>
  );
};

const S07: C = ({ slide }) => {
  const c = block(slide, 'convocacao');
  const r = block(slide, 'reuniao');
  const i = block(slide, 'intervalo');
  const p = block(slide, 'proposta');
  return (
    <div className="l-07">
      <Title slide={slide} />
      <Label>{block(slide, 'grupo').text}</Label>
      <div className="dates">
        <div className="date">
          <p className="date-n">{c.label}</p>
          <p className="date-t">
            <RichText text={c.text} />
          </p>
        </div>
        <div className="date-gap" aria-label={i.text}>
          <span className="date-gap-l">
            {i.value} {i.label}
          </span>
          <span className="date-gap-line" aria-hidden="true" />
        </div>
        <div className="date">
          <p className="date-n">{r.label}</p>
          <p className="date-t">{r.text}</p>
        </div>
      </div>
      <div className="row-proposal">
        <Label>{p.label}</Label>
        <p>{p.text}</p>
      </div>
    </div>
  );
};

const S08: C = ({ slide }) => (
  <div className="l-08">
    <Title slide={slide} />
    <div className="counts">
      {['concluidas', 'andamento'].map((k, idx) => {
        const b = block(slide, k);
        return (
          <div key={k} className={`count count--${b.status}`}>
            <p className={`count-n${idx === 0 ? ' is-accent' : ''}`}>{b.value}</p>
            <p className="count-l">{b.label}</p>
            <p className="count-t">{b.text}</p>
          </div>
        );
      })}
    </div>
    <p className="result-note"><RichText text={block(slide, 'convocacao').text} /></p>
  </div>
);

const S09: C = ({ slide }) => (
  <div className="l-09 split-text">
    <Title slide={slide} />
    <p className="lede">{block(slide, 'lives').text}</p>
    <Label>
      <RichText text={block(slide, 'canal').text} />
    </Label>
    <div className="mini-stats">
      {['canal-views', 'canal-horas', 'canal-inscritos'].map((k) => {
        const b = block(slide, k);
        return (
          <div key={k} className="mini-stat">
            <p className="mini-stat-n">{b.value}</p>
            <p className="mini-stat-l">{b.label}</p>
          </div>
        );
      })}
    </div>
  </div>
);

const S10: C = ({ slide }) => (
  <div className="l-10">
    <Title slide={slide} />
    <ol className="agenda">
      {['mar25', 'jun25', 'dez25', 'janfev26'].map((k) => {
        const b = block(slide, k);
        return (
          <li key={k}>
            <p className="agenda-d">
              <RichText text={b.label!} />
            </p>
            <p className="agenda-t">
              <RichText text={b.text} />
            </p>
          </li>
        );
      })}
    </ol>
  </div>
);

const S11: C = ({ slide }) => {
  const rows = slide.data!.canal;
  return (
    <div className="l-11">
      <Title slide={slide} />
      <table className="data-table">
        <caption className="sr-only">Inscritos, vídeos e visualizações acumuladas do canal em três datas</caption>
        <thead>
          <tr>
            <th scope="col">Data</th>
            <th scope="col">Inscritos</th>
            <th scope="col">Vídeos</th>
            <th scope="col">Visualizações acumuladas</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((d, i) => {
            const [videos, views] = d.note!.split('|');
            return (
              <tr key={d.label} className={i === rows.length - 1 ? 'is-current' : undefined}>
                <th scope="row">{d.label}</th>
                <td>{d.display}</td>
                <td>{videos}</td>
                <td>{views}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="table-note"><RichText text={block(slide, 'saldo').text} /></p>
    </div>
  );
};

const S12: C = ({ slide }) => {
  const a = block(slide, 'relatorio');
  const b = block(slide, 'contador');
  const p = block(slide, 'proposta');
  return (
    <div className="l-12 split-text">
      <Title slide={slide} />
      <p className="lede">
        <RichText text={block(slide, 'video').text} />
      </p>
      <div className="pair">
        <div>
          <p className="pair-n">{a.value}</p>
          <p className="pair-l">{a.label}</p>
        </div>
        <div>
          <p className="pair-n is-accent">{b.value}</p>
          <p className="pair-l">{b.label}</p>
        </div>
      </div>
      <p className="inline-proposal">
        <span className="ip-label">{p.label}</span> {p.text}
      </p>
    </div>
  );
};

const S13: C = ({ slide }) => (
  <div className="l-13">
    <Title slide={slide} />
    <p className="lede"><RichText text={block(slide, 'saldo').text} /></p>
    <FollowerSteps data={slide.data!.seguidores} />
  </div>
);

const S14: C = ({ slide }) => {
  const units = slide.data!.unidades;
  return (
    <div className="l-14">
      <Title slide={slide} />
      <div className="duo duo--plain">
        {['julho', 'dezembro'].map((k, i) => {
          const b = block(slide, k);
          return (
            <div key={k} className="stat">
              <Label>{b.label}</Label>
              <p className="stat-n">{b.value}</p>
              <p className="stat-l">{units[i].display}</p>
              <p className="stat-t">{b.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const S15: C = ({ slide }) => {
  const t = block(slide, 'trimestre');
  return (
    <div className="l-15">
      <Title slide={slide} />
      <p className="lede">{block(slide, 'seguidores').text}</p>
      <div className="l-15-grid">
        <div className="l-15-chart">
          <Label>Interações de janeiro a novembro</Label>
          <InteractionBars data={slide.data!.interacoes} />
          <p className="body">{block(slide, 'queda').text}</p>
        </div>
        <div className="l-15-share">
          <p className="share-n">{t.value}</p>
          <p className="share-t">{t.text}</p>
        </div>
      </div>
    </div>
  );
};

const S16: C = ({ slide }) => {
  const m = block(slide, 'medir');
  return (
    <div className="l-16">
      <Title slide={slide} />
      <p className="lede">{block(slide, 'pergunta').text}</p>
      <div className="row-proposal">
        <Label>{m.label}</Label>
        <p>{m.text}</p>
      </div>
    </div>
  );
};

const S17: C = ({ slide }) => (
  <div className="l-17">
    <div className="ninety">
      <p className="ninety-n" aria-hidden="true">
        90
      </p>
      <p className="ninety-d">
        <RichText text={block(slide, 'data').text} />
      </p>
    </div>
    <div className="l-17-text">
      <Title slide={slide} />
      <p className="lede">{block(slide, 'ritmo').text}</p>
    </div>
    <div className="l-17-close">
      <p>{block(slide, 'aniversario').text}</p>
    </div>
  </div>
);

const S18: C = ({ slide }) => (
  <div className="l-18 split-text">
    <Title slide={slide} />
    <p className="lede lede--strong">{block(slide, 'roteiro').text}</p>
    <p className="body">{block(slide, 'circulacao').text}</p>
  </div>
);

function MonthRows({ slide, keys }: { slide: Slide; keys: string[] }) {
  return (
    <ol className="months">
      {keys.map((k) => {
        const b = block(slide, k);
        return (
          <li key={k}>
            <p className="months-m">{b.label}</p>
            <p className="months-t">
              <RichText text={b.value!} />
            </p>
            <p className="months-d">{b.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

const S19: C = ({ slide }) => (
  <div className="l-19">
    <Title slide={slide} />
    <MonthRows slide={slide} keys={['jan', 'fev', 'mar']} />
  </div>
);

const S20: C = ({ slide }) => (
  <div className="l-20 split-text">
    <Title slide={slide} />
    <p className="lede">{block(slide, 'encontros').text}</p>
    <p className="body">{block(slide, 'vaga').text}</p>
  </div>
);

const S21: C = ({ slide }) => (
  <div className="l-21">
    <Title slide={slide} />
    <p className="lede">{block(slide, 'convite').text}</p>
    <ol className="trio trio--steps">
      {['perguntas', 'resposta', 'retorno'].map((k, i) => {
        const b = block(slide, k);
        return (
          <li key={k}>
            <p className="trio-heading">
              <span className="trio-n">{String(i + 1).padStart(2, '0')}</span>
              {b.label}
            </p>
            <p>{b.text}</p>
          </li>
        );
      })}
    </ol>
  </div>
);

const S22: C = ({ slide }) => (
  <div className="l-22">
    <Title slide={slide} />
    <MonthRows slide={slide} keys={['jan', 'fev', 'mar']} />
    <p className="l-22-close">{block(slide, 'fecho').text}</p>
  </div>
);

const Metrics: C = ({ slide }) => (
  <div className="results">
    <Title slide={slide} />
    <dl className="metrics-grid">
      {slide.blocks.filter(b => b.kind === 'item').map(b =>
        <div key={b.key}>
          <dt>{b.label}</dt>
          <dd>{b.value}</dd>
        </div>
      )}
    </dl>
    <p className="result-note">{block(slide, 'nota').text}</p>
  </div>
);

const ResultsTable: C = ({ slide }) => {
  const { columns, rows } = slide.table!;
  return (
    <div className="results">
      <Title slide={slide} />
      <table className="results-table" aria-label={slide.title}>
        <thead><tr>{columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map(([name, ...values]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            {values.map((v, i) => <td key={i}>{v}</td>)}
          </tr>
        ))}</tbody>
      </table>
      <p className="result-note">{block(slide, 'nota').text}</p>
    </div>
  );
};

const Monthly: C = ({ slide }) => {
  const series = slide.data!.interacoes;
  const max = Math.max(...series.map(d => d.value));
  return (
    <div className="results">
      <Title slide={slide} />
      <figure className="monthly" aria-label="Interações mensais no Instagram em 2026">
        {series.map(d => (
          <div key={d.label}>
            <strong>{d.display}</strong>
            <span aria-hidden="true" style={{height: (d.value / max * 15) + 'em'}} />
            <small>{d.label}</small>
          </div>
        ))}
      </figure>
      <p className="result-note">{block(slide, 'nota').text}</p>
    </div>
  );
};

const ChapterCover: C = ({ slide }) => (
  <div className="chapter-cover">
    <div className="chapter-copy">
      <span className="chapter-rule" aria-hidden="true" />
      <Title slide={slide} />
      <p>{block(slide, 'abertura').text}</p>
    </div>
    <div className="chapter-index" aria-hidden="true">
      <span>{getChapter(slide.chapter).number}</span>
    </div>
  </div>
);

export const compositions: Record<number, C> = {
  27: ChapterCover, 28: Characters, 29: Episode, 30: Collection, 31: Decisions,
  23: Metrics, 24: ResultsTable, 25: Monthly, 26: ResultsTable,
  0: ({ slide }) => (
    <div className="brief">
      <Title slide={slide} />
      {slide.blocks.map(b => (
        <div className="brief-line" key={b.key}>
          {b.label && <strong><RichText text={b.label} /></strong>}
          <p><RichText text={b.text} /></p>
        </div>
      ))}
    </div>
  ),
  1: S01, 2: S02, 3: S03, 4: S04, 5: S05, 6: S06, 7: S07, 8: S08, 9: S09, 10: S10, 11: S11,
  12: S12, 13: S13, 14: S14, 15: S15, 16: S16, 17: S17, 18: S18, 19: S19, 20: S20, 21: S21, 22: S22,
};
