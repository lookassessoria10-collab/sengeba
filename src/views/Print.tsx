import { useEffect } from 'react';
import { slides } from '../content';
import { SlideView } from '../slides/SlideView';

declare global {
  interface Window {
    __PRINT_READY__?: boolean;
  }
}

/** Rota de impressão: as 22 lâminas montadas, sem controles. Usada pelo gerador de PDF. */
export function Print() {
  useEffect(() => {
    document.documentElement.classList.add('print-route');
    let cancelled = false;
    const ready = async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map((img) =>
          img.complete ? Promise.resolve() : new Promise<void>((r) => ((img.onload = () => r()), (img.onerror = () => r()))),
        ),
      );
      // Espera o desenho do 90 calcular seus nove pontos.
      for (let i = 0; i < 50 && !document.querySelector('.ninety[data-ready="true"]'); i++) {
        await new Promise((r) => setTimeout(r, 20));
      }
      if (!cancelled) window.__PRINT_READY__ = true;
    };
    void ready();
    return () => {
      cancelled = true;
      document.documentElement.classList.remove('print-route');
    };
  }, []);

  return (
    <main className="print-deck" aria-label="SENGE-BA 2024 a 2027, versão para impressão">
      {slides.map((s) => (
        <div className="print-page" key={s.n}>
          <SlideView slide={s} mode="print" />
        </div>
      ))}
    </main>
  );
}
