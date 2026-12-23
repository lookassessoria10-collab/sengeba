import { useRef, useState } from 'react';
import type { Slide } from '../content';
import { pad, slides } from '../content';
import { block, RichText, Title, useMode } from './parts';
import '../styles/previews.css';

type Props = { slide: Slide; reading?: boolean };

function Mark() {
  return <img className="print-mark" src="./marca/senge-ba-branca.png" alt="SENGE-BA" />;
}

/** As quatro vinhetas formam uma única gravura quadrada. */
function Art({ index }: { index: number }) {
  return <span className={'engraving quadrant-' + index} aria-hidden="true">
    <img src="./ilustracoes/colecoes.jpg" alt="" />
  </span>;
}

function Campaigns({ slide }: Props) {
  const art = ['primeiro-contrato', 'encontros', 'site'];
  return <div className="post-examples">
    {slide.blocks.map((b,i) =>
      <figure key={b.key}>
        <div className="post-art">
          <div className="sample-header"><Mark /><span>{pad(i+1)} / 27</span></div>
          <strong>{b.text}</strong>
          <img className="post-picture" src={'./ilustracoes/' + art[i] + '.jpg'} alt="" />
        </div>
        <figcaption><span>{b.label}</span>{b.value}</figcaption>
      </figure>
    )}
  </div>;
}

function Episode({ slide }: Props) {
  return <div className="reel-layout">
    <figure className="sample-reel">
      <Art index={0} />
      <div className="sample-header"><Mark /><span>EP. 01</span></div>
      <div className="reel-caption">
        <span>Engenharia à vista</span>
        <strong>{block(slide,'1').text}</strong>
      </div>
    </figure>
    <div className="reel-script">
      <p>{block(slide,'intro').text}</p>
      <ol>
        {slide.blocks.slice(1,4).map((b,i) =>
          <li key={b.key}>
            <span>{['00 a 10 s','10 a 30 s','30 a 60 s'][i]}</span>
            <p><strong>{b.label}</strong>{i ? b.text : 'O personagem apresenta a dúvida de um morador.'}</p>
          </li>
        )}
      </ol>
      <p>{block(slide,'nota').text}</p>
    </div>
  </div>;
}

function Edition({ title, index }: { title: string; index: number }) {
  return <span className={'edition edition-' + index}>
    <span className="sample-header"><Mark /><span>{pad(index+1)}</span></span>
    <Art index={index} />
    <span className="edition-title">
      <span>Biblioteca de Engenharia</span>
      <strong>{title}</strong>
    </span>
  </span>;
}

function Library({ slide }: Props) {
  const curators = block(slide,'autoria');
  const covers = slide.blocks.slice(1,5);
  const interactive = useMode() === 'screen';
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const active = covers[index];
  const pilot = slides.find(s => s.id === 'biblioteca-piloto');
  const article = pilot?.links[index];
  const step = (change: number) => setIndex(x => (x + change + covers.length) % covers.length);
  return <>
    <div className="shelf-intro">
      <p className="library-intro">{block(slide,'busca').text}</p>
      {interactive && <span>Selecione uma capa para ampliar</span>}
    </div>
    <div className="bookcase">
      {covers.map((b,i) => interactive ?
        <button type="button" key={b.key} className="edition-trigger" aria-haspopup="dialog"
          aria-label={'Ampliar capa de ' + b.text}
          onClick={() => {setIndex(i);dialog.current?.showModal();}}>
          <Edition title={b.text} index={i} />
        </button> :
        <Edition key={b.key} title={b.text} index={i} />
      )}
    </div>
    <p className="caption-line"><strong>{curators.label}</strong> {curators.text}</p>
    {interactive && <dialog className="edition-dialog" ref={dialog} aria-label="Capas da biblioteca"
      onClick={e => {if (e.target === dialog.current) dialog.current.close();}}
      onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}
      onKeyDown={e => {
        e.stopPropagation();
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}>
      <div className="gallery">
        <div className="gallery-top">
          <span>Simulação · {pad(index + 1)} / {pad(covers.length)}</span>
          <button type="button" onClick={() => dialog.current?.close()}>Fechar</button>
        </div>
        <div className="gallery-feature" aria-live="polite">
          <Edition title={active.text} index={index}/>
          <div className="gallery-description">
            <span>{article ? 'Leitura indicada' : 'Pauta sugerida'}</span>
            <strong>{active.value}</strong>
            {article && pilot ? <>
              <p>{pilot.blocks[index].text.split('\n')[0]}</p>
              <a target="_blank" rel="noopener noreferrer" href={article.href}>Abrir artigo ↗</a>
            </> : <p>{active.label}</p>}
          </div>
        </div>
        <div className="gallery-nav">
          <button type="button" onClick={() => step(-1)}>← Capa anterior</button>
          <button type="button" onClick={() => step(1)}>Próxima capa →</button>
        </div>
      </div>
    </dialog>}
  </>;
}

function Collection({ slide }: Props) {
  const club = block(slide,'clube');
  const mode = useMode();
  return <>
    <div className="paper-shelf">
      {slide.blocks.slice(0,2).map((b,i) => {
        const [author, text] = b.text.split('\n');
        return <div className="paper" key={b.key}>
          <a href={slide.links[i].href} target="_blank" rel="noopener noreferrer"
            tabIndex={mode === 'preview' ? -1 : undefined} aria-label={'Abrir artigo em nova aba. ' + b.label + ' ' + author}>
            <span className="paper-image"><Art index={i} /><span>Leitura {pad(i+1)}</span></span>
            <strong>{b.label}</strong>
            <span className="paper-author">{author}</span>
            <span className="paper-copy">{text}</span>
            <span className="open-paper">Abrir artigo <span aria-hidden="true">↗</span></span>
          </a>
        </div>;
      })}
    </div>
    <p className="caption-line"><strong>{club.label}</strong> {club.text}</p>
  </>;
}

function Anniversary({ slide }: Props) {
  return <>
    <div className="premiere">
      <figure>
        <img className="premiere-bg" src="./ilustracoes/capa-elevador.jpg" alt="Elevador Lacerda, em Salvador" />
        <Mark />
        <figcaption><strong>90</strong>anos em<br/>nove histórias</figcaption>
      </figure>
      <div>
        <p className="anniversary-date"><RichText text={block(slide, 'data').text} /></p>
        <p>{block(slide, 'ritmo').text}</p>
      </div>
    </div>
    <p className="caption-line">{block(slide, 'aniversario').text}</p>
  </>;
}

function Assembly({ slide }: Props) {
  return <>
    <div className="sample-thread">
      <div className="thread-head"><Mark /><strong>Assembleia da categoria</strong><span>Simulação</span></div>
      <div className="bulletins">
        {slide.blocks.slice(0,2).map((b,i) =>
          <div key={b.key}>
            <strong>{i === 0 ? 'Antes' : 'Depois'} · {b.label}</strong>
            <p>{b.text}</p>
            <span>{i === 0 ? 'Acessar a sala da assembleia' : 'Ler o resumo da reunião'}</span>
          </div>
        )}
      </div>
    </div>
    <p className="caption-line"><strong>{block(slide,'retorno').label}</strong> {block(slide,'retorno').text}</p>
  </>;
}

function Interior({ slide }: Props) {
  const question = block(slide, 'exemplo');
  return <div className="local-story">
    <figure>
      <Art index={3} />
      <figcaption>
        <span>Exemplo de relato · {question.label}</span>
        <strong>{question.text}</strong>
        <div className="sample-audio" aria-hidden="true">
          <div className="sound-bars">{[5,8,6,12,18,15,9,11,17,8,6,12,6,10,8,5,9,16,11,7,5,10,8,13,17,9,6,5,7,12,16,8,6,8,5,9,13,7,4,6,5,3].map((n,i) =>
            <i key={i} style={{height: n * 5 + '%'}} />)}</div>
          <span>0:48</span>
        </div>
      </figcaption>
    </figure>
    <div className="story-steps">
      {slide.blocks.filter(b => b.key !== 'exemplo').map(b =>
        <div key={b.key}><strong>{b.label}</strong><p>{b.text}</p></div>
      )}
    </div>
  </div>;
}

const layouts: Record<number, (p: Props) => React.JSX.Element> = {
  17: Anniversary, 29: Episode, 30: Collection, 32: Campaigns,
  33: Library, 34: Assembly, 35: Interior,
};

export function hasPreview(slide: Slide) {
  return slide.template in layouts;
}

/** O PDF e a leitura vertical compartilham as mesmas artes e os mesmos links. */
export function Preview({ slide, reading }: Props) {
  const Content = layouts[slide.template];
  return <div className={'samples' + (reading ? ' samples-reading' : '')}>
    {!reading && <Title slide={slide} />}
    <Content slide={slide} />
  </div>;
}
