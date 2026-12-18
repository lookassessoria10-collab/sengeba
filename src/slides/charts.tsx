import type { CSSProperties } from 'react';
import type { Datum } from '../content';

/**
 * Degraus de seguidores. Cada degrau sobe na proporção da diferença entre as medições;
 * os valores aparecem escritos sobre cada degrau.
 */
export function FollowerSteps({ data }: { data: Datum[] }) {
  const values = data.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const base = min - (max - min) * 0.16;
  const last = data.length - 1;
  return (
    <figure className="steps" aria-label={`Seguidores no Instagram: ${data.map((d) => `${d.label}, ${d.display}`).join('; ')}`}>
      {data.map((d, i) => (
        <div
          key={d.label}
          className={`step${i === last ? ' is-accent' : ''}`}
          style={{ '--h': ((d.value - base) / (max - base)).toFixed(4) } as CSSProperties}
        >
          <span className="step-bar" aria-hidden="true">
            <span className="step-n">{d.display}</span>
          </span>
          <span className="step-l">{d.label}</span>
        </div>
      ))}
    </figure>
  );
}

/** Barras horizontais com origem no zero, na mesma escala. */
export function InteractionBars({ data }: { data: Datum[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <figure className="hbars" aria-label={`Interações de janeiro a novembro: ${data.map((d) => `${d.label}, ${d.display}`).join('; ')}`}>
      {data.map((d, i) => (
        <div key={d.label} className={`hbar${i === data.length - 1 ? ' is-accent' : ''}`}>
          <span className="hbar-y">{d.label}</span>
          <span className="hbar-track" aria-hidden="true">
            <span className="hbar-fill" style={{ width: `${(d.value / max) * 100}%` }} />
          </span>
          <span className="hbar-v">{d.display}</span>
        </div>
      ))}
    </figure>
  );
}
