import { useLayoutEffect, useRef, useState } from 'react';
import type { Datum } from '../content';

const fmt = (n: number) => n.toLocaleString('pt-BR');
const t = (iso: string) => new Date(iso + 'T12:00:00Z').getTime();

/** Escala linear simples. */
function scale(d0: number, d1: number, r0: number, r1: number) {
  return (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
}

/* ───────── Lâmina 01: linha de anos ───────── */
export function YearLine({ className = '' }: { className?: string }) {
  // Junho de 2024 a dezembro de 2026 em traço contínuo; 2027 tracejado (propostas).
  const x = scale(t('2024-01-01'), t('2028-01-01'), 0, 1390);
  const start = x(t('2024-06-01'));
  const now = x(t('2026-12-18'));
  const years = [2024, 2025, 2026, 2027];
  return (
    <svg className={`yearline ${className}`} viewBox="0 0 1390 64" aria-hidden="true">
      <line x1={0} y1={24} x2={1390} y2={24} className="yl-base" />
      <line x1={start} y1={24} x2={now} y2={24} className="yl-solid draw" pathLength={1} />
      <line x1={now} y1={24} x2={1390} y2={24} className="yl-dash" />
      {years.map((y) => {
        const xx = x(t(`${y}-01-01`));
        return (
          <g key={y}>
            <line x1={xx} y1={14} x2={xx} y2={34} className="yl-tick" />
            <text x={xx + 6} y={56} className="yl-label">
              {y}
            </text>
          </g>
        );
      })}
      <circle cx={start} cy={24} r={5} className="yl-dot" />
      <circle cx={now} cy={24} r={5} className="yl-dot yl-dot--red" />
      <text x={start + 8} y={12} className="yl-note">
        jun 2024
      </text>
      <text x={now + 8} y={12} className="yl-note">
        dez 2026
      </text>
    </svg>
  );
}

/* ───────── Lâmina 03: pedidos por tipo ───────── */
export function RequestBars({ data, total }: { data: Datum[]; total: number }) {
  const W = 620;
  const x = scale(0, total, 0, W - 150);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} 170`} role="img" aria-labelledby="c03t">
        <title id="c03t">Entre os 114 pedidos: 51 de cards, 25 de vídeos e 12 de edição de vídeo.</title>
        {data.map((d, i) => {
          const y = 8 + i * 52;
          return (
            <g key={d.label}>
              <rect x={150} y={y} width={x(total)} height={30} className="bar-ghost" />
              <rect x={150} y={y} width={x(d.value)} height={30} className={i === 0 ? 'bar-strong' : 'bar'} />
              <text x={140} y={y + 21} textAnchor="end" className="chart-label">
                {d.label}
              </text>
              <text x={150 + x(d.value) + 8} y={y + 22} className="chart-value">
                {d.display}
              </text>
            </g>
          );
        })}
        <line x1={150} y1={0} x2={150} y2={160} className="axis" />
        <text x={150 + x(total)} y={166} textAnchor="end" className="chart-axis-label">
          escala: 114 pedidos
        </text>
      </svg>
    </figure>
  );
}

/* ───────── Lâmina 11: três retratos alinhados por data ───────── */
export function ChannelSnapshots({
  inscritos,
  videos,
  views,
}: {
  inscritos: Datum[];
  videos: Datum[];
  views: Datum[];
}) {
  const W = 1390;
  const L = 300;
  const x = scale(t('2025-01-01'), t('2026-12-18'), L + 60, W - 120);
  const rows = [
    { label: 'Inscritos', data: inscritos, strong: true },
    { label: 'Vídeos', data: videos },
    { label: 'Visualizações acumuladas', data: views },
  ];
  const dates = ['1º de janeiro de 2025', '31 de dezembro de 2025', '18 de dezembro de 2026'];
  const x2 = x(t(inscritos[1].date!));
  const x3 = x(t(inscritos[2].date!));
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} 430`} role="img" aria-labelledby="c11t">
        <title id="c11t">
          Três retratos do canal. 1º de janeiro de 2025: 720 inscritos, 94 vídeos, 12.152 visualizações acumuladas. 31 de
          dezembro de 2025: 801 inscritos, 106 vídeos, 15.492 visualizações. 18 de dezembro de 2026: 808 inscritos, 108
          vídeos, 16.644 visualizações.
        </title>
        <line x1={L} y1={70} x2={W} y2={70} className="axis" />
        {inscritos.map((d, i) => {
          const xx = x(t(d.date!));
          return (
            <g key={d.date}>
              <line x1={xx} y1={70} x2={xx} y2={340} className="guide" />
              <circle cx={xx} cy={70} r={7} className={i === 2 ? 'dot dot--red' : 'dot'} />
              <text x={xx} y={36} textAnchor="middle" className="chart-date">
                {dates[i]}
              </text>
            </g>
          );
        })}
        {rows.map((r, ri) => {
          const y = 160 + ri * 78;
          return (
            <g key={r.label}>
              <text x={0} y={y} className="chart-label">
                {r.label}
              </text>
              <line x1={0} y1={y + 22} x2={W} y2={y + 22} className="rule" />
              {r.data.map((d, i) => (
                <text
                  key={d.date}
                  x={x(t(d.date!))}
                  y={y + 4}
                  textAnchor="middle"
                  className={r.strong ? (i === 2 ? 'chart-big chart-big--red' : 'chart-big') : 'chart-mid'}
                >
                  {d.display}
                </text>
              ))}
            </g>
          );
        })}
        {/* cota do intervalo de 2026 */}
        <g className="dim">
          <line x1={x2} y1={392} x2={x3} y2={392} />
          <line x1={x2} y1={380} x2={x2} y2={404} />
          <line x1={x3} y1={380} x2={x3} y2={404} />
          <text x={(x2 + x3) / 2} y={424} textAnchor="middle" className="chart-axis-label">
            intervalo de 2026
          </text>
        </g>
      </svg>
    </figure>
  );
}

/* ───────── Lâmina 13: quatro marcos do Instagram ───────── */
export function FollowersTimeline({ data, dark = false }: { data: Datum[]; dark?: boolean }) {
  const W = 1390;
  const x = scale(t('2024-06-30'), t('2026-11-30'), 60, W - 90);
  return (
    <figure className={`chart ${dark ? 'chart--dark' : ''}`}>
      <svg viewBox={`0 0 ${W} 210`} role="img" aria-labelledby="c13t">
        <title id="c13t">
          Seguidores do Instagram: junho de 2024, 4.405; dezembro de 2024, 4.547; dezembro de 2025, 4.875; novembro de 2026,
          5.271.
        </title>
        <line x1={0} y1={120} x2={W} y2={120} className="axis" />
        <line x1={x(t(data[0].date!))} y1={120} x2={x(t(data[3].date!))} y2={120} className="axis-strong draw" pathLength={1} />
        {data.map((d, i) => {
          const xx = x(t(d.date!));
          const last = i === data.length - 1;
          return (
            <g key={d.date}>
              <line x1={xx} y1={64} x2={xx} y2={120} className="guide" />
              <circle cx={xx} cy={120} r={8} className={last ? 'dot dot--red' : 'dot'} />
              <text x={xx} y={50} textAnchor={i === 0 ? 'start' : last ? 'end' : 'middle'} className="chart-big">
                {d.display}
              </text>
              <text x={xx} y={186} textAnchor={i === 0 ? 'start' : last ? 'end' : 'middle'} className="chart-date">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

/* ───────── Lâmina 14: julho no total de 2025 ───────── */
export function PartOfWhole({ part, whole }: { part: Datum; whole: Datum }) {
  const W = 620;
  const x = scale(0, whole.value, 0, W);
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} 130`} role="img" aria-labelledby="c14t">
        <title id="c14t">Das 21.661 interações de 2025, 4.282 ocorreram em julho.</title>
        <rect x={0} y={40} width={x(whole.value)} height={40} className="bar-ghost" />
        <rect x={0} y={40} width={x(part.value)} height={40} className="bar-strong" />
        <text x={0} y={28} className="chart-label">
          Julho {part.display}
        </text>
        <text x={W} y={28} textAnchor="end" className="chart-label">
          Ano {whole.display}
        </text>
        {[0, 5000, 10000, 15000, 20000].map((v) => (
          <g key={v}>
            <line x1={x(v)} y1={84} x2={x(v)} y2={92} className="axis" />
            <text x={x(v)} y={112} textAnchor={v === 0 ? 'start' : 'middle'} className="chart-axis-label">
              {fmt(v)}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

/* ───────── Lâmina 15: interações de janeiro a novembro ───────── */
export function InteractionBars({ years, q1 }: { years: Datum[]; q1: Datum }) {
  const W = 860;
  const L = 170;
  const x = scale(0, 20000, L, W - 40);
  const y25 = 40;
  const y26 = 150;
  const h = 58;
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} 300`} role="img" aria-labelledby="c15t">
        <title id="c15t">
          Interações de janeiro a novembro: 18.020 em 2025 e 15.860 em 2026, redução de 12%. O primeiro trimestre de 2026
          somou 13.535 interações, 85% do total do ano.
        </title>
        {[0, 5000, 10000, 15000, 20000].map((v) => (
          <g key={v}>
            <line x1={x(v)} y1={20} x2={x(v)} y2={230} className={v === 0 ? 'axis-strong' : 'guide'} />
            <text x={x(v)} y={256} textAnchor="middle" className="chart-axis-label">
              {fmt(v)}
            </text>
          </g>
        ))}
        <text x={L} y={290} className="chart-axis-label">
          interações, de janeiro a novembro
        </text>
        {/* 2025 */}
        <text x={L - 16} y={y25 + 36} textAnchor="end" className="chart-label">
          2025
        </text>
        <rect x={L} y={y25} width={x(years[0].value) - L} height={h} className="bar" />
        <text x={x(years[0].value) + 10} y={y25 + 37} className="chart-value">
          {years[0].display}
        </text>
        {/* 2026, com o primeiro trimestre destacado */}
        <text x={L - 16} y={y26 + 36} textAnchor="end" className="chart-label">
          2026
        </text>
        <rect x={L} y={y26} width={x(years[1].value) - L} height={h} className="bar-light" />
        <rect x={L} y={y26} width={x(q1.value) - L} height={h} className="bar-red" />
        <text x={L + 16} y={y26 + 37} className="chart-inbar">
          1º trimestre {q1.display}
        </text>
        <text x={x(years[1].value) + 10} y={y26 + 37} className="chart-value">
          {years[1].display}
        </text>
        {/* cota: 85% */}
        <g className="dim dim--red">
          <line x1={L} y1={y26 - 14} x2={x(q1.value)} y2={y26 - 14} />
          <line x1={L} y1={y26 - 22} x2={L} y2={y26 - 6} />
          <line x1={x(q1.value)} y1={y26 - 22} x2={x(q1.value)} y2={y26 - 6} />
          <text x={(L + x(q1.value)) / 2} y={y26 - 22} textAnchor="middle" className="chart-dim">
            85% do total de 2026
          </text>
        </g>
      </svg>
    </figure>
  );
}

/* ───────── Lâmina 17: o 90 desenhado com nove pontos ───────── */
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set'];
const NINE = 'M 250 150 A 100 100 0 1 0 250 151 L 250 270 Q 250 380 140 380';
const ZERO = 'M 470 40 C 590 40 600 120 600 210 C 600 300 590 380 470 380 C 350 380 340 300 340 210 C 340 120 350 40 470 40 Z';

export function NinetyDrawing() {
  const ref9 = useRef<SVGPathElement>(null);
  const ref0 = useRef<SVGPathElement>(null);
  const [pts, setPts] = useState<Array<{ x: number; y: number; lx: number; ly: number }>>([]);

  useLayoutEffect(() => {
    const p9 = ref9.current;
    const p0 = ref0.current;
    if (!p9 || !p0 || typeof p9.getTotalLength !== 'function') return;
    // Cinco histórias no 9 e quatro no 0, espaçadas pelo comprimento do traço.
    const out: Array<{ x: number; y: number; lx: number; ly: number }> = [];
    const place = (p: SVGPathElement, count: number, cx: number, cy: number, startFrac: number, endFrac: number) => {
      const L = p.getTotalLength();
      for (let i = 0; i < count; i++) {
        const f = startFrac + ((endFrac - startFrac) * i) / Math.max(count - 1, 1);
        const pt = p.getPointAtLength(L * f);
        const dx = pt.x - cx;
        const dy = pt.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        out.push({ x: pt.x, y: pt.y, lx: pt.x + (dx / d) * 40, ly: pt.y + (dy / d) * 40 + 8 });
      }
    };
    place(p9, 5, 150, 170, 0.06, 0.97);
    place(p0, 4, 470, 210, 0.1, 0.85);
    setPts(out);
  }, []);

  return (
    <figure className="ninety" data-ready={pts.length === 9 ? 'true' : 'false'}>
      <svg viewBox="0 0 680 420" role="img" aria-labelledby="c17t">
        <title id="c17t">Uma linha desenha o número 90 e recebe nove pontos, um por história, de janeiro a setembro de 2027.</title>
        <path ref={ref9} d={NINE} className="ninety-line draw" pathLength={1} />
        <path ref={ref0} d={ZERO} className="ninety-line draw" pathLength={1} />
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={11} className={i === 8 ? 'dot dot--red' : 'dot dot--white'} />
            <text x={p.lx} y={p.ly} textAnchor="middle" className="ninety-label">
              {MONTHS[i]}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
