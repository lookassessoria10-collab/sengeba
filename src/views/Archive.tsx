import { useState } from 'react';
import { pad, publicLinks, videos, youtubeEmbed, youtubeThumb, youtubeUrl } from '../content';
import type { Video } from '../content';

function VideoItem({ v }: { v: Video }) {
  const [loaded, setLoaded] = useState(false);
  const [thumbOk, setThumbOk] = useState(true);
  return (
    <li className="video">
      <div className="video-media">
        {loaded ? (
          <iframe
            src={youtubeEmbed(v.youtubeId)}
            title={`Vídeo: ${v.title}`}
            allow="encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
          />
        ) : (
          <button type="button" className="video-load" onClick={() => setLoaded(true)} aria-label={`Carregar vídeo: ${v.title}`}>
            {thumbOk ? (
              <img
                src={youtubeThumb(v.youtubeId)}
                alt=""
                loading="lazy"
                onError={() => setThumbOk(false)}
                onLoad={(e) => {
                  // A miniatura padrão do YouTube para vídeos inexistentes tem 120 px de largura.
                  if ((e.target as HTMLImageElement).naturalWidth <= 120) setThumbOk(false);
                }}
              />
            ) : (
              <span className="video-fallback" aria-hidden="true">
                <span className="vf-year">{v.year}</span>
                <span className="vf-title">{v.title}</span>
              </span>
            )}
            <span className="video-play" aria-hidden="true">
              Carregar vídeo
            </span>
          </button>
        )}
      </div>
      <div className="video-info">
        <p className="video-meta">
          <span>{v.date}</span>
          <span>{v.theme}</span>
        </p>
        <h2 className="video-title">{v.title}</h2>
        <p className="video-links">
          <a href={youtubeUrl(v.youtubeId)} target="_blank" rel="noopener noreferrer">
            Abrir no YouTube<span className="sr-only"> (abre em nova aba)</span>
          </a>
          <a href={`#s/${pad(v.slide)}`}>Ver na lâmina {pad(v.slide)}</a>
        </p>
      </div>
    </li>
  );
}

export function Archive() {
  return (
    <div className="page page--archive">
      <header className="page-head">
        <a href="#inicio" className="back-link">
          Início
        </a>
        <p className="kicker">Capítulo 03 | O acervo do YouTube</p>
        <h1 className="page-title">Acervo em vídeo</h1>
        <p className="page-lede">
          Seis debates do canal Senge Bahia citados na apresentação. O vídeo só é carregado depois do clique, sem som automático.
        </p>
      </header>
      <ol className="video-list">
        {videos.map((v) => (
          <VideoItem key={v.id} v={v} />
        ))}
      </ol>
      <p className="page-foot">
        <a href={publicLinks.canal} target="_blank" rel="noopener noreferrer">
          Ver todos os vídeos do canal Senge Bahia<span className="sr-only"> (abre em nova aba)</span>
        </a>
      </p>
    </div>
  );
}
