import { useState } from 'react';
import type { ReactNode } from 'react';
import type { Slide } from '../content';
import { block, ChapterMark, RichText, Tag, Title, useMode, VideoCall } from './parts';
import { ChannelSnapshots, FollowersTimeline, InteractionBars, NinetyDrawing, PartOfWhole, RequestBars, YearLine } from './charts';

type C = (p: { slide: Slide }) => ReactNode;

const S01: C = ({ slide }) => (
  <div className="cover">
    <div className="cover-brand">
      <img src="./marca/senge-ba-branca.png" alt="SENGE-BA, Sindicato dos Engenheiros da Bahia" className="logo logo--cover" />
    </div>
    <div className="cover-main">
      <h2 className="cover-title">{slide.title}</h2>
      <p className="cover-sub">{block(slide, 'subtitulo').text}</p>
    </div>
    <YearLine className="cover-line" />
    <div className="cover-meta">
      <p className="cover-period">{block(slide, 'periodo').text}</p>
      <p className="cover-author">
        <strong>{block(slide, 'autoria').label}</strong>
        <span>{block(slide, 'autoria').text}</span>
      </p>
    </div>
  </div>
);

const S02: C = ({ slide }) => {
  const places = ['youtube', 'instagram', 'site'].map((k) => block(slide, k));
  return (
    <div className="l-02">
      <Title slide={slide} />
      <ol className="converge">
        {places.map((b) => (
          <li key={b.key}>
            <span className="label">{b.label}</span>
            <p>
              <RichText text={b.text} />
            </p>
          </li>
        ))}
      </ol>
      <div className="converge-target">
        <p className="question">{block(slide, 'pergunta').text}</p>
        <p className="proposal-line">
          <Tag status="proposta" /> {block(slide, 'prioridade').text}
        </p>
      </div>
    </div>
  );
};

const S03: C = ({ slide }) => {
  const ped = block(slide, 'pedidos');
  const pub = block(slide, 'publicacoes');
  return (
    <div className="l-03">
      <Title slide={slide} />
      <section className="l-03-a">
        <p className="stat">
          <span className="stat-n">{ped.value}</span>
          <span className="stat-l">{ped.label}, de junho a dezembro</span>
        </p>
        <p className="caption">Entre eles:</p>
        <RequestBars data={slide.data!.pedidos} total={114} />
      </section>
      <section className="l-03-b">
        <p className="stat">
          <span className="stat-n">{pub.value}</span>
          <span className="stat-l">{pub.label} no mesmo período</span>
        </p>
        <p className="body">{block(slide, 'producao').text}</p>
      </section>
      <aside className="l-03-note">
        <p>
          <span className="label">Duas medidas diferentes</span>
          {block(slide, 'leitura').text}
        </p>
      </aside>
    </div>
  );
};

const S04: C = ({ slide }) => (
  <div className="l-04">
    <Title slide={slide} />
    <div className="encounters">
      <div className="encounter">
        <Tag status="entregue" />
        <p className="encounter-name">Feijoada de Yemanjá</p>
        <p className="body">{block(slide, 'feijoada').text}</p>
      </div>
      <div className="encounter">
        <Tag status="entregue" />
        <p className="encounter-name">Encontro com pré-candidatos</p>
        <p className="body">{block(slide, 'candidatos').text}</p>
      </div>
    </div>
    <div className="l-04-look">
      <p className="label">O trabalho da Look</p>
      <ul className="look-list" aria-label={block(slide, 'look').text}>
        {slide.data!.look.map((d) => (
          <li key={d.label}>{d.display}</li>
        ))}
      </ul>
    </div>
    <div className="l-04-andamento">
      <Tag status="em-andamento" />
      <p className="body">{block(slide, 'andamento').text}</p>
    </div>
  </div>
);

const S05: C = ({ slide }) => {
  const plan = block(slide, 'planejamento');
  return (
    <div className="opener">
      <ChapterMark slide={slide} />
      <div className="opener-body l-05">
        <Title slide={slide} />
        <ul className="ruled-list">
          {['depoimentos', 'aniversario', 'google'].map((k) => {
            const b = block(slide, k);
            return (
              <li key={k}>
                <span className="label">{b.label}</span>
                <p>{b.text}</p>
                <Tag status="entregue" />
              </li>
            );
          })}
        </ul>
        <div className="l-05-plan">
          <span className="label">{plan.label} incluiu</span>
          <ul className="chips">
            {plan.text
              .replace(/\.$/, '')
              .split(/, | e /)
              .map((t) => (
                <li key={t}>{t}</li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

function SiteState({ which, slide }: { which: 'antes' | 'depois'; slide: Slide }) {
  const b = block(slide, which);
  const data = slide.data![which];
  return (
    <section className={`site-state site-state--${which}`} aria-label={b.label}>
      <p className="label">{b.label}</p>
      <div className="site-schema" aria-hidden="true">
        <div className="schema-bar">página inicial</div>
        {which === 'antes' ? (
          <>
            <div className="schema-hero">Notícias</div>
            <div className="schema-row schema-row--faint">Serviços</div>
          </>
        ) : (
          <>
            <div className="schema-grid">
              {data
                .filter((d) => d.value === 1)
                .map((d) => (
                  <div key={d.label} className="schema-cell">
                    {d.display}
                  </div>
                ))}
            </div>
            <div className="schema-row-group">
              {data
                .filter((d) => d.value === 0)
                .map((d) => (
                  <div key={d.label} className="schema-row">
                    {d.display}
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
      <p className="body">
        <RichText text={b.text} />
      </p>
      {which === 'depois' && <p className="body">{block(slide, 'tambem').text}</p>}
    </section>
  );
}

const S06: C = ({ slide }) => {
  const mode = useMode();
  const [state, setState] = useState<'antes' | 'depois'>('depois');
  const both = mode !== 'screen';
  return (
    <div className="l-06">
      <Title slide={slide} />
      {!both && (
        <div className="segmented" role="group" aria-label="Comparar estados da página inicial">
          <button type="button" aria-pressed={state === 'antes'} onClick={() => setState('antes')}>
            Diagnóstico de 2024
          </button>
          <button type="button" aria-pressed={state === 'depois'} onClick={() => setState('depois')}>
            Serviços de hoje
          </button>
        </div>
      )}
      <div className={both ? 'l-06-both' : 'l-06-one'}>
        {(both || state === 'antes') && <SiteState which="antes" slide={slide} />}
        {both && <div className="l-06-arrow" aria-hidden="true" />}
        {(both || state === 'depois') && <SiteState which="depois" slide={slide} />}
      </div>
      <p className="schema-note">Esquema descritivo em texto. Não reproduz telas do site.</p>
    </div>
  );
};

const S07: C = ({ slide }) => {
  const days = [14, 15, 16, 17, 18, 19];
  return (
    <div className="l-07">
      <Title slide={slide} />
      <div className="assembly">
        <div className="assembly-axis">
          {days.map((d) => (
            <div key={d} className={`day ${d === 14 || d === 19 ? 'day--key' : ''}`}>
              <span className="day-n">{d}</span>
              <span className="day-m">nov</span>
            </div>
          ))}
        </div>
        <div className="assembly-events">
          <div className="event event--start">
            <span className="label">{block(slide, 'convocacao').label}</span>
            <p className="event-name">Convocação publicada</p>
            <p className="body">
              <RichText text={block(slide, 'convocacao').text} />
            </p>
          </div>
          <div className="assembly-dim">
            <span className="dim-value">{block(slide, 'intervalo').value} dias</span>
            <span className="dim-text">{block(slide, 'intervalo').text}</span>
          </div>
          <div className="event event--end">
            <span className="label">{block(slide, 'reuniao').label}</span>
            <p className="event-name">{block(slide, 'reuniao').text.replace(/\.$/, '')}</p>
          </div>
        </div>
      </div>
      <section className="proposal-band" aria-label="Proposta para 2027">
        <Tag status="proposta">Proposta para 2027</Tag>
        <div className="proposal-cols">
          <p>
            <span className="label">Entre o aviso e a reunião</span>
            {block(slide, 'proposta-antes').text}
          </p>
          <p>
            <span className="label">Depois da assembleia</span>
            {block(slide, 'proposta-depois').text}
          </p>
        </div>
      </section>
    </div>
  );
};

const S08: C = ({ slide }) => {
  const mode = useMode();
  const [focus, setFocus] = useState<string | null>(null);
  const groups = [
    { key: 'concluidas', status: 'entregue' as const, data: slide.data!.concluidas },
    { key: 'andamento', status: 'em-andamento' as const, data: slide.data!.andamento },
    { key: 'previstas', status: 'prevista' as const, data: slide.data!.previstas },
  ];
  return (
    <div className="l-08">
      <Title slide={slide} />
      <div className="status-strip" aria-hidden="true">
        {groups.flatMap((g) =>
          g.data.map((d) => (
            <span key={d.label} className={`sq sq--${g.status} ${focus && focus !== g.key ? 'is-dim' : ''}`} />
          )),
        )}
      </div>
      {mode === 'screen' && (
        <div className="segmented segmented--small" role="group" aria-label="Destacar grupo de ações">
          <button type="button" aria-pressed={focus === null} onClick={() => setFocus(null)}>
            Todas
          </button>
          {groups.map((g) => (
            <button key={g.key} type="button" aria-pressed={focus === g.key} onClick={() => setFocus(g.key)}>
              {block(slide, g.key).label}
            </button>
          ))}
        </div>
      )}
      <div className="l-08-cols">
        {groups.map((g) => {
          const b = block(slide, g.key);
          return (
            <section key={g.key} className={`l-08-col ${focus && focus !== g.key ? 'is-dim' : ''}`}>
              <p className="stat stat--row">
                <span className="stat-n">{b.value}</span>
                <span className="stat-l">{b.label}</span>
              </p>
              <Tag status={g.status} />
              <ul className="dot-list">
                {g.data.map((d) => (
                  <li key={d.label} className={`dl--${g.status}`}>
                    {d.label}
                  </li>
                ))}
              </ul>
              {g.key === 'previstas' && <p className="small">Três ações de relacionamento para o primeiro trimestre de 2027.</p>}
            </section>
          );
        })}
      </div>
      <p className="small l-08-pos">{block(slide, 'posicao').text}</p>
    </div>
  );
};

const S09: C = ({ slide }) => (
  <div className="opener">
    <ChapterMark slide={slide} />
    <div className="opener-body l-09">
      <Title slide={slide} />
      <div className="l-09-grid">
        <section>
          <p className="label">Em 2024, ao vivo</p>
          <div className="stat-pair">
            <p className="stat">
              <span className="stat-n">{block(slide, 'lives').value}</span>
              <span className="stat-l">{block(slide, 'lives').label}</span>
            </p>
            <p className="stat">
              <span className="stat-n">{block(slide, 'media').value}</span>
              <span className="stat-l">{block(slide, 'media').label}</span>
            </p>
          </div>
        </section>
        <section>
          <p className="label">
            <RichText text="No [conjunto do canal](https://www.youtube.com/@SengeBahia), em 2024" />
          </p>
          <div className="stat-trio">
            {['canal-views', 'canal-horas', 'canal-inscritos'].map((k) => (
              <p className="stat" key={k}>
                <span className="stat-n">{block(slide, k).value}</span>
                <span className="stat-l">{block(slide, k).label}</span>
              </p>
            ))}
          </div>
        </section>
      </div>
      <p className="l-09-themes">
        <span className="label">Temas</span>
        {block(slide, 'temas').text}
      </p>
    </div>
  </div>
);

const S10: C = ({ slide }) => {
  const mode = useMode();
  const items = ['mar25', 'jun25', 'dez25', 'janfev26'].map((k) => block(slide, k));
  return (
    <div className="l-10">
      <Title slide={slide} />
      <ol className="htimeline">
        {items.map((b) => (
          <li key={b.key} className={b.value ? 'is-key' : ''}>
            <span className="htl-date">{b.label}</span>
            <span className="htl-dot" aria-hidden="true" />
            <p className="htl-text">
              {/* O número em destaque aparece abaixo; o texto não o repete. */}
              <RichText text={b.value ? b.text.replace(/, com .*$/, '.') : b.text} />
            </p>
            {b.value && (
              <p className="stat stat--sm">
                <span className="stat-n">{b.value}</span>
                <span className="stat-l">visualizações acumuladas até a consulta</span>
              </p>
            )}
          </li>
        ))}
      </ol>
      {mode !== 'preview' && (
        <div className="video-calls">
          <span className="label">Assistir no YouTube</span>
          {slide.links.map((l) => (
            <VideoCall key={l.href} href={l.href} label={l.label.charAt(0).toUpperCase() + l.label.slice(1)} />
          ))}
        </div>
      )}
    </div>
  );
};

const S11: C = ({ slide }) => {
  const saldo = block(slide, 'saldo');
  return (
    <div className="l-11">
      <Title slide={slide} />
      <ChannelSnapshots inscritos={slide.data!.inscritos} videos={slide.data!.videos} views={slide.data!.visualizacoes} />
      <p className="l-11-note">
        <span className="label">{saldo.label}</span>
        {saldo.text}
      </p>
    </div>
  );
};

const S12: C = ({ slide }) => {
  const mode = useMode();
  const a = block(slide, 'relatorio');
  const b = block(slide, 'contador');
  return (
    <div className="l-12">
      <Title slide={slide} />
      <p className="lede">
        <RichText text={block(slide, 'video').text} />
      </p>
      <div className="readings">
        <div className="reading">
          <span className="label">Relatório Anual 2024</span>
          <span className="stat-n">{a.value}</span>
          <span className="stat-l">{a.label}</span>
        </div>
        <div className="reading">
          <span className="label">Dezembro de 2026</span>
          <span className="stat-n">{b.value}</span>
          <span className="stat-l">{b.label}</span>
        </div>
        <p className="readings-note">Dois registros de fontes e datas diferentes, apresentados lado a lado.</p>
      </div>
      <section className="proposal-box">
        <Tag status="proposta" />
        <p className="body">{block(slide, 'proposta').text}</p>
        {mode === 'print' && <VideoCall href={slide.links[0].href} label="Assistir ao vídeo original no YouTube" />}
      </section>
    </div>
  );
};

const S13: C = ({ slide }) => {
  const s = block(slide, 'saldo');
  return (
    <div className="opener">
      <ChapterMark slide={slide} />
      <div className="opener-body l-13">
        <Title slide={slide} />
        <FollowersTimeline data={slide.data!.seguidores} dark />
        <p className="stat stat--row l-13-saldo">
          <span className="stat-n">+{s.value}</span>
          <span className="stat-l">seguidores desde junho de 2024, o primeiro mês acompanhado, um crescimento de 19,7%</span>
        </p>
      </div>
    </div>
  );
};

const S14: C = ({ slide }) => (
  <div className="l-14">
    <Title slide={slide} />
    <section className="panel">
      <p className="panel-title">Interações</p>
      <p className="stat">
        <span className="stat-n">{block(slide, 'julho').value}</span>
        <span className="stat-l">interações em julho, de {block(slide, 'total').value} no ano</span>
      </p>
      <PartOfWhole part={slide.data!.interacoes[0]} whole={slide.data!.interacoes[1]} />
      <p className="stat stat--row stat--sm">
        <span className="stat-n">{block(slide, 'compart').value}</span>
        <span className="stat-l">{block(slide, 'compart').label}</span>
      </p>
    </section>
    <section className="panel">
      <p className="panel-title">Alcance</p>
      <p className="stat">
        <span className="stat-n">{block(slide, 'alcance').value}</span>
        <span className="stat-l">{block(slide, 'alcance').label}, o maior alcance mensal do ano</span>
      </p>
      <p className="small">{block(slide, 'anuncios').text} Alcance e interações são medidas diferentes e não dividem escala.</p>
    </section>
  </div>
);

const S15: C = ({ slide }) => (
  <div className="l-15">
    <Title slide={slide} />
    <section className="l-15-chart">
      <p className="panel-title">Interações, de janeiro a novembro</p>
      <InteractionBars years={slide.data!.interacoes} q1={slide.data!.trimestre[0]} />
      <p className="body">{block(slide, 'interacoes').text}</p>
    </section>
    <aside className="l-15-side">
      <p className="panel-title">Seguidores</p>
      <p className="stat">
        <span className="stat-n">{block(slide, 'seguidores').value}</span>
        <span className="stat-l">{block(slide, 'seguidores').label}</span>
      </p>
      <p className="stat stat--red">
        <span className="stat-n">{block(slide, 'trimestre').value}</span>
        <span className="stat-l">{block(slide, 'trimestre').label}</span>
      </p>
    </aside>
  </div>
);

const S16: C = ({ slide }) => (
  <div className="l-16">
    <Title slide={slide} />
    <ol className="flow">
      <li className="flow-step flow-step--known">
        <span className="label">Medido</span>
        <p className="flow-name">Conteúdo publicado</p>
      </li>
      <li className="flow-step flow-step--known">
        <span className="label">{block(slide, 'sabemos').label}</span>
        <p className="flow-name">{block(slide, 'sabemos').text}</p>
      </li>
      <li className="flow-step flow-step--unknown">
        <span className="label">{block(slide, 'falta').label}</span>
        <p className="flow-name">{block(slide, 'falta').text}</p>
      </li>
      <li className="flow-step flow-step--unknown">
        <span className="label">Sem registro</span>
        <p className="flow-name">Pedido de atendimento ou filiação</p>
      </li>
    </ol>
    <section className="proposal-box">
      <Tag status="proposta" />
      <p className="body-lg">{block(slide, 'proposta').text}</p>
      <p className="body">{block(slide, 'resultado').text}</p>
    </section>
  </div>
);

const S17: C = ({ slide }) => (
  <div className="opener l-17">
    <ChapterMark slide={slide} />
    <div className="l-17-grid">
      <div className="l-17-text">
        <Title slide={slide} />
        <p className="lede">
          <RichText text={block(slide, 'data').text} />
        </p>
        <p className="proposal-line">
          <Tag status="proposta" /> {block(slide, 'ritmo').text}
        </p>
        <p className="body">{block(slide, 'episodio').text}</p>
        <p className="body">
          <span className="label">{block(slide, 'aniversario').label}</span>
          {block(slide, 'aniversario').text}
        </p>
      </div>
      <NinetyDrawing />
    </div>
  </div>
);

const S18: C = ({ slide }) => (
  <div className="l-18">
    <Title slide={slide} />
    <p className="big-question">{block(slide, 'pergunta').text}</p>
    <section className="l-18-plan">
      <Tag status="proposta" />
      <p className="body-lg">{block(slide, 'roteiro').text}</p>
    </section>
    <ol className="channels">
      {['youtube', 'redes', 'site'].map((k) => (
        <li key={k}>
          <span className="label">{block(slide, k).label}</span>
          <p>{block(slide, k).text}</p>
        </li>
      ))}
    </ol>
  </div>
);

const S19: C = ({ slide }) => (
  <div className="l-19">
    <Title slide={slide} />
    <ol className="quarter">
      {['jan', 'fev', 'mar'].map((k) => {
        const b = block(slide, k);
        const [, ...rest] = b.text.split('. ');
        return (
          <li key={k}>
            <span className="quarter-month">{b.label}</span>
            <Tag status="prevista" />
            <p className="quarter-name">
              {k === 'jan' ? <RichText text={`[${b.value}](${slide.links[0].href})`} /> : b.value}
            </p>
            <p className="body">{rest.join('. ')}</p>
          </li>
        );
      })}
    </ol>
    <p className="small">Ações previstas no plano da Look. Dependem de aprovação da diretoria.</p>
  </div>
);

const S20: C = ({ slide }) => (
  <div className="l-20">
    <Title slide={slide} />
    <section className="l-20-left">
      <Tag status="proposta" />
      <p className="body-lg">{block(slide, 'encontros').text}</p>
      <p className="body">{block(slide, 'vaga').text}</p>
      <p className="body l-20-guide">{block(slide, 'guia').text}</p>
    </section>
    <section className="vaga" aria-label="Vaga fictícia para análise">
      <p className="vaga-tag">Vaga fictícia | exercício</p>
      <p className="vaga-title">Engenheira ou engenheiro júnior</p>
      <div className="vaga-lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <ol className="callouts">
        {['q1', 'q2', 'q3'].map((k, i) => (
          <li key={k}>
            <span className="callout-n">{i + 1}</span>
            {block(slide, k).text}
          </li>
        ))}
      </ol>
    </section>
  </div>
);

const S21: C = ({ slide }) => (
  <div className="l-21">
    <Title slide={slide} />
    <p className="l-21-tag">
      <Tag status="proposta" />
    </p>
    <ol className="cycle">
      {['convite', 'perguntas', 'resposta', 'ciclo'].map((k, i) => {
        const b = block(slide, k);
        return (
          <li key={k}>
            <span className="cycle-n">{i + 1}</span>
            <span className="label">{b.label}</span>
            <p>{b.text}</p>
          </li>
        );
      })}
    </ol>
    <aside className="l-21-example">
      <p className="body">
        <span className="label">{block(slide, 'exemplo').label}</span>
        {block(slide, 'exemplo').text}
      </p>
    </aside>
  </div>
);

const S22: C = ({ slide }) => (
  <div className="l-22">
    <Title slide={slide} />
    <ol className="decisions">
      {['jan', 'fev', 'mar'].map((k) => {
        const b = block(slide, k);
        return (
          <li key={k}>
            <span className="decision-month">{b.label}</span>
            <p>{b.text}</p>
          </li>
        );
      })}
    </ol>
    <p className="l-22-close">SENGE-BA | 90 anos em 27 de setembro de 2027</p>
  </div>
);

export const compositions: Record<number, C> = {
  1: S01, 2: S02, 3: S03, 4: S04, 5: S05, 6: S06, 7: S07, 8: S08, 9: S09, 10: S10, 11: S11,
  12: S12, 13: S13, 14: S14, 15: S15, 16: S16, 17: S17, 18: S18, 19: S19, 20: S20, 21: S21, 22: S22,
};
