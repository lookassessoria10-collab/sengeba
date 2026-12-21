import { chapters, slides } from './slides';
import { interests } from './extras';
import type { ChapterId, Duration, InterestId, Slide } from './types';

export * from './types';
export { chapters, slides, statusLabel, publicLinks } from './slides';
export { videos, initiatives, interests, youtubeUrl, youtubeThumb, youtubeEmbed } from './extras';

export const TOTAL = slides.length;

export const pad = (n: number) => String(n).padStart(2, '0');

export function getSlide(n: number): Slide | undefined {
  return slides.find((s) => s.n === n);
}

export function getChapter(id: ChapterId) {
  const c = chapters.find((ch) => ch.id === id);
  if (!c) throw new Error(`Capítulo desconhecido: ${id}`);
  return c;
}

export function chapterSlides(id: ChapterId) {
  return slides.filter((s) => s.chapter === id);
}

/** Sequência ordenada, sem duplicações, do percurso. */
export function percurso(interest: InterestId, duration: Duration): number[] {
  const it = interests.find((i) => i.id === interest);
  if (!it) return [];
  const list = duration === 8 ? [...it.short, ...it.extra] : [...it.short];
  return Array.from(new Set(list)).sort((a, b) => a - b);
}

export function getInterest(id: string) {
  return interests.find((i) => i.id === id);
}

/** Remove marcação de link [rótulo](url) e devolve texto simples. */
export function plain(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}

/** Todo o texto de uma lâmina, para busca e leitura. */
export function slideText(s: Slide): string {
  const parts: string[] = [s.kicker, plain(s.sub ?? ''), s.title];
  for (const b of s.blocks) {
    parts.push(plain(b.label ?? ''), b.value ?? '', plain(b.text));
  }
  if (s.data) for (const series of Object.values(s.data)) for (const d of series) parts.push(d.label, d.display);
  if (s.table) parts.push(...s.table.columns, ...s.table.rows.flat());
  if (s.source) parts.push(s.source);
  return parts.filter(Boolean).join(' ');
}
