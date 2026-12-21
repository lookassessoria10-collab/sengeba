import { describe, expect, it } from 'vitest';
import { chapters, initiatives, percurso, slides, slideText, videos } from './index';
import { fold, search } from '../lib/search';
import { parseHash, href } from '../lib/router';

describe('fonte de conteúdo', () => {
  it('tem 22 lâminas em quatro capítulos, numeradas em ordem', () => {
    expect(slides).toHaveLength(22);
    expect(chapters).toHaveLength(4);
    slides.forEach((s, i) => expect(s.n).toBe(i + 1));
    expect(new Set(slides.map((s) => s.chapter)).size).toBe(4);
  });

  it('usa ids estáveis e únicos', () => {
    const ids = slides.map((s) => s.id);
    expect(new Set(ids).size).toBe(22);
    expect(slides.slice(0,12).every(s => !s.status.includes('proposta'))).toBe(true);
    expect(initiatives.map(i => i.slides)).toEqual([[15,16],[17],[18],[19]]);
  });

  it('segue as regras editoriais (sem travessões, aspas decorativas ou emojis)', () => {
    const all = slides.map(slideText).join(' ') + initiatives.map((i) => i.summary + i.nextStep).join(' ');
    expect(all).not.toMatch(/[—–“”«»]/);
    expect(all).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('preserva os números do roteiro', () => {
    const t = (n: number) => slideText(slides[n - 1]);
    for (const v of ['114', '51', '25', '12', '192']) expect(t(7)).toContain(v);
    for (const v of ['720', '801', '808', '94', '106', '108', '12.152', '15.492', '16.644', '1.152']) expect(t(11)).toContain(v);
    for (const v of ['746', '1.020']) expect(t(12)).toContain(v);
    for (const v of ['4.405', '4.547', '4.875', '5.271', '866', '19,7%']) expect(t(3)).toContain(v);
    for (const v of ['21.661', '4.282', '1.786', '241.625']) expect(t(8) + t(6)).toContain(v);
    for (const v of ['409', '8,4%', '18.020', '15.860', '12,0%', '13.535', '85%']) expect(t(4) + t(5)).toContain(v);
  });

  it('confere a soma mensal e as variações do Instagram', () => {
    const months = slides[4].data!.interacoes;
    expect(months).toHaveLength(11);
    const sum = months.reduce((total, d) => total + d.value, 0);
    expect(sum).toBe(15860);
    expect(slides[1].blocks.find(b => b.key === 'interactions')?.value).toBe(sum.toLocaleString('pt-BR'));
    expect(months.slice(0, 3).reduce((total, d) => total + d.value, 0)).toBe(13535);
    for (const [, before, after, delta] of slides[3].table!.rows) {
      const change = (Number(after.replace('.', '')) / Number(before.replace('.', '')) - 1) * 100;
      expect(Number(delta.replace('−','-').replace(',', '.').replace('%', ''))).toBeCloseTo(change, 1);
    }
  });

  it('coloca cada link no trecho indicado e traz fonte nas lâminas de dados', () => {
    for (const s of slides) {
      const raw = (s.sub ?? '') + ' ' + s.blocks.map((b) => `${b.label ?? ''} ${b.value ?? ''} ${b.text}`).join(' ');
      for (const l of s.links) if (!/instagram/.test(l.href)) expect(raw).toContain(`](${l.href})`);
      if (s.status.includes('dado')) expect(s.source).toBeTruthy();
    }
  });

  it('tem seis vídeos no acervo', () => {
    expect(videos).toHaveLength(6);
  });
});

describe('percursos', () => {
  it('mantém cada percurso dentro da sua seção', () => {
    expect(percurso('entregas', 8)).toEqual([7,8,9,10,11,12]);
    expect(percurso('resultados', 8)).toEqual([2,3,4,5,6]);
    expect(percurso('projetos-2027', 8)).toEqual([13,14,15,16,17,18,19,20,21,22]);
  });
});

describe('rotas e busca', () => {
  it('interpreta e gera rotas por hash', () => {
    expect(parseHash('#s/12')).toEqual({ name: 'slide', n: 12 });
    expect(href({ name: 'slide', n: 6 })).toBe('#s/06');
    expect(parseHash('#percurso/resultados/8/3')).toMatchObject({ name: 'percurso', step: 3 });
    expect(parseHash('#s/99')).toEqual({ name: 'slide', n: 1 });
    expect(parseHash('#qualquer')).toEqual({ name: 'inicio' });
  });

  it('ignora acentos e maiúsculas', () => {
    expect(fold('Politécnica')).toBe('politecnica');
    expect(search('politecnica').map((h) => h.slide.n)).toContain(12);
    expect(search('JURÍDICO').length).toBeGreaterThan(0);
    expect(search('zzqxw')).toHaveLength(0);
    expect(search('')).toHaveLength(22);
  });
});
