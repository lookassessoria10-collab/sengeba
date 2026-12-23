import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Slide } from '../content';
import { block, Title, useMode } from './parts';

type Props = { slide: Slide };
type Preview = { choice: string; pick: (key: string) => void };
const PreviewContext = createContext<Preview>({ choice: '', pick: () => {} });

/** Prévia local e descartável, compartilhada pelo palco e pela leitura no celular. */
export function PreviewProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState('');
  const pick = (key: string) => setChoice(old => old === key ? '' : key);
  return <PreviewContext.Provider value={{ choice, pick }}>{children}</PreviewContext.Provider>;
}

export function Characters({ slide, reading = false }: Props & { reading?: boolean }) {
  const { choice, pick } = useContext(PreviewContext);
  const interactive = useMode() === 'screen';
  const topic = block(slide, 'tema');
  const note = block(slide, 'nota');
  return (
    <div className={reading ? 'casting-text' : 'casting'}>
      {!reading && <Title slide={slide} />}
      <p className="casting-theme"><strong>{topic.label}</strong> {topic.text}</p>
      <div className="pairing" role="group" aria-label="Duas opções de personagem">
        {['a','b'].map((key, index) => {
          const b = block(slide, key);
          const selected = choice === key;
          const content = <>
            <span className="portrait">
              <img src="./ilustracoes/personagens.jpg" style={{ left: index ? '-100%' : '0' }}
                alt={index ? 'Caio com uma planta nas mãos' : 'Lia com um caderno vermelho e um lápis'} />
            </span>
            <span className="profile">
              <strong>{b.label}</strong>
              <span>{b.text}</span>
              {interactive && <span className="choice-hint">{selected ? 'Selecionado' : 'Escolher'}</span>}
            </span>
          </>;
          return interactive ?
            <button type="button" className="candidate" key={key} aria-pressed={selected}
              aria-label={'Simular escolha de ' + b.label} onClick={() => pick(key)}>{content}</button> :
            <div className="candidate" key={key}>{content}</div>;
        })}
      </div>
      <p className="vote-note" aria-live="polite">
        {interactive ? <><strong>{choice ? block(slide,choice).label : 'Simulação'}</strong> Nenhum voto será registrado. Os associados escolherão um dos dois personagens.</> : note.text}
      </p>
    </div>
  );
}

export function Decisions({ slide }: Props) {
  return <div className="decisions">
    <Title slide={slide} />
    <table className="results-table">
      <thead><tr><th scope="col">Ação proposta</th><th scope="col">O que acompanhar</th></tr></thead>
      <tbody>{slide.blocks.map((b,i) =>
        <tr key={b.key}><th scope="row"><span>0{i + 1}</span>{b.label}</th><td>{b.text}</td></tr>
      )}</tbody>
    </table>
  </div>;
}
