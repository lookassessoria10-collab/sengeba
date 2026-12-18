import { useState } from 'react';
import { getSlide, interests, pad, percurso } from '../content';
import type { Duration, InterestId } from '../content';
import { go } from '../lib/router';

export function Guide() {
  const [interest, setInterest] = useState<InterestId>('entregas');
  const [duration, setDuration] = useState<Duration>(3);
  const seq = percurso(interest, duration);
  const it = interests.find((i) => i.id === interest)!;

  return (
    <div className="page page--guide">
      <header className="page-head">
        <a href="#inicio" className="back-link">
          Início
        </a>
        <h1 className="page-title">O que você quer ver hoje?</h1>
        <p className="page-lede">Escolha um interesse e o tempo disponível. O percurso pode ser interrompido a qualquer momento.</p>
      </header>

      <form
        className="guide"
        onSubmit={(e) => {
          e.preventDefault();
          go({ name: 'percurso', interest, duration, step: 1 });
        }}
      >
        <fieldset className="choice">
          <legend>1. Qual é o interesse?</legend>
          {interests.map((i) => (
            <label key={i.id} className={`choice-opt ${interest === i.id ? 'is-on' : ''}`}>
              <input type="radio" name="interest" value={i.id} checked={interest === i.id} onChange={() => setInterest(i.id)} />
              <span className="choice-t">{i.label}</span>
              <span className="choice-d">{i.description}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="choice choice--time">
          <legend>2. Quanto tempo há?</legend>
          {([3, 8] as Duration[]).map((d) => (
            <label key={d} className={`choice-opt ${duration === d ? 'is-on' : ''}`}>
              <input type="radio" name="duration" value={d} checked={duration === d} onChange={() => setDuration(d)} />
              <span className="choice-t">{d} minutos</span>
              <span className="choice-d">{percurso(interest, d).length} lâminas</span>
            </label>
          ))}
        </fieldset>

        <section className="guide-preview" aria-live="polite" aria-labelledby="gp-t">
          <h2 id="gp-t" className="label">
            Percurso {it.label} | {duration} minutos | {seq.length} lâminas
          </h2>
          <ol className="guide-seq">
            {seq.map((n) => (
              <li key={n}>
                <span className="toc-n">{pad(n)}</span> {getSlide(n)!.title}
              </li>
            ))}
          </ol>
        </section>

        <div className="guide-actions">
          <button type="submit" className="btn btn--primary btn--xl">
            Começar o percurso
          </button>
          <a className="btn" href="#s/01">
            Prefiro a apresentação completa
          </a>
        </div>
      </form>
    </div>
  );
}
