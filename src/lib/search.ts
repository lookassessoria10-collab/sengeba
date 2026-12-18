import { slides, slideText, getChapter } from '../content';
import type { Slide } from '../content';

/** Normaliza para busca: minúsculas e sem acentos. */
export function fold(s: string) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export interface SearchHit {
  slide: Slide;
  snippet: string;
  /** Posições [início, fim] do termo no trecho, para destaque. */
  ranges: Array<[number, number]>;
}

const index = slides.map((s) => {
  const text = slideText(s) + ' ' + getChapter(s.chapter).title;
  return { slide: s, text, folded: fold(text) };
});

export function search(query: string): SearchHit[] {
  const terms = fold(query).split(/\s+/).filter((t) => t.length > 0);
  if (terms.length === 0) return slides.map((slide) => ({ slide, snippet: '', ranges: [] }));
  const hits: SearchHit[] = [];
  for (const entry of index) {
    if (!terms.every((t) => entry.folded.includes(t))) continue;
    const first = entry.folded.indexOf(terms[0]);
    const start = Math.max(0, first - 40);
    const end = Math.min(entry.text.length, first + terms[0].length + 80);
    // O texto-fonte está em NFC: cada letra acentuada vira um caractere após a remoção
    // das marcas, então as posições no texto dobrado valem para o original.
    const snippetRaw = entry.text.slice(start, end);
    const snippetFolded = fold(snippetRaw);
    const ranges: Array<[number, number]> = [];
    for (const t of terms) {
      let i = snippetFolded.indexOf(t);
      while (i !== -1) {
        ranges.push([i, i + t.length]);
        i = snippetFolded.indexOf(t, i + t.length);
      }
    }
    ranges.sort((a, b) => a[0] - b[0]);
    hits.push({ slide: entry.slide, snippet: (start > 0 ? '…' : '') + snippetRaw + (end < entry.text.length ? '…' : ''), ranges: ranges.map(([a, b]) => [a + (start > 0 ? 1 : 0), b + (start > 0 ? 1 : 0)]) });
  }
  return hits;
}
