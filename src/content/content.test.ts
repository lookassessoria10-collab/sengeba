import { describe, expect, it } from 'vitest';
import { chapters, initiatives, percurso, slides, slideText, videos } from './index';
import { fold, search } from '../lib/search';
import { parseHash, href } from '../lib/router';

describe('fonte de conteúdo', () => {
  it('tem 22 lâminas em cinco capítulos, numeradas em ordem', () => {
    expect(slides).toHaveLength(22);
    expect(chapters).toHaveLength(5);
    slides.forEach((s, i) => expect(s.n).toBe(i + 1));
    expect(new Set(slides.map((s) => s.chapter)).size).toBe(5);
  });

  it('usa ids estáveis e únicos', () => {
    const ids = slides.map((s) => s.id);
    expect(new Set(ids).size).toBe(22);
    ids.forEach((id, i) => expect(id.startsWith(`s${String(i + 1).padStart(2, '0')}-`)).toBe(true));
  });

  it('segue as regras editoriais (sem travessões, aspas decorativas ou emojis)', () => {
    const all = slides.map(slideText).join(' ') + initiatives.map((i) => i.summary + i.nextStep).join(' ');
    expect(all).not.toMatch(/[—–“”«»]/);
    expect(all).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('preserva os números do roteiro', () => {
    const t = (n: number) => slideText(slides[n - 1]);
    for (const v of ['114', '51', '25', '12', '192']) expect(t(3)).toContain(v);
    for (const v of ['720', '801', '808', '94', '106', '108', '12.152', '15.492', '16.644', '1.152']) expect(t(11)).toContain(v);
    for (const v of ['746', '1.020']) expect(t(12)).toContain(v);
    for (const v of ['4.405', '4.547', '4.875', '5.271', '866', '19,7%']) expect(t(13)).toContain(v);
    for (const v of ['21.661', '4.282', '1.786', '241.625']) expect(t(14)).toContain(v);
    for (const v of ['409', '8,4%', '18.020', '15.860', '12%', '13.535', '85%']) expect(t(15)).toContain(v);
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
  it('curtos têm cinco lâminas e longos dez, ordenadas e sem repetição', () => {
    expect(percurso('entregas', 3)).toEqual([1, 3, 6, 8, 22]);
    expect(percurso('entregas', 8)).toEqual([1, 3, 4, 5, 6, 7, 8, 9, 12, 22]);
    expect(percurso('resultados', 8)).toEqual([1, 9, 10, 11, 12, 13, 14, 15, 16, 22]);
    expect(percurso('projetos-2027', 8)).toEqual([1, 7, 12, 16, 17, 18, 19, 20, 21, 22]);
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
    expect(search('politecnica').map((h) => h.slide.n)).toContain(10);
    expect(search('JURÍDICO').length).toBeGreaterThan(0);
    expect(search('zzqxw')).toHaveLength(0);
    expect(search('')).toHaveLength(22);
  });
});
