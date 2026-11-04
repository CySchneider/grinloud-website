// Stage: the radical homepage (since Nov 2026). One thing only — the current
// Music Radar mix as a fullscreen YouTube embed, plus a tracklist drawer and
// the legal links. Everything else (picks, radar pages, archive) stays online
// for Google and old links, but is no longer linked from here.
// Safari: plain functions and string concatenation in this render path.
import React from 'react'
import { radarDropLabel } from './radarLive.js'

function Stage(props) {
  var radar = props.radar;
  var _open = React.useState(false);
  var open = _open[0];
  var setOpen = _open[1];

  React.useEffect(function () {
    if (!open) return undefined;
    function onKey(e) { if (e.key === 'Escape') setOpen(false); }
    window.addEventListener('keydown', onKey);
    return function () { window.removeEventListener('keydown', onKey); };
  }, [open]);

  var src = 'https://www.youtube.com/embed/' + radar.youtubeId + '?rel=0&modestbranding=1&playsinline=1';
  var next = radar.nextDate ? radarDropLabel(radar.nextDate) : null;

  return (
    <div className="stage">
      <header className="stage__top">
        <a className="stage__brand" href="/" aria-label="GRINLOUD">
          <img src="/grinloud-smiley-2026.png" alt="" width="28" height="28" />
          <span className="stage__wordmark">grinloud.com</span>
        </a>
        <nav className="stage__nav">
          <a href="/about.html">ABOUT</a>
          <a href="https://www.youtube.com/@grinloud" target="_blank" rel="noreferrer">YOUTUBE</a>
        </nav>
      </header>

      <main className="stage__screen">
        <div className="stage__video">
          <iframe
            src={src}
            title={radar.title + ' — ' + radar.subtitle}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </main>

      <footer className="stage__bottom">
        <div className="stage__info">
          <span className="stage__num">MUSIC RADAR {radar.number}</span>
          <span className="stage__slogan">{radar.subtitle}</span>
        </div>
        <div className="stage__actions">
          {next ? <span className="stage__next">NEXT MIX {next}</span> : null}
          <button className="stage__btn" onClick={function () { setOpen(!open); }} aria-expanded={open}>
            {open ? 'CLOSE' : 'TRACKLIST'}
          </button>
        </div>
      </footer>

      <aside className={'stage__drawer' + (open ? ' is-open' : '')} aria-hidden={!open}>
        <div className="stage__drawer-head">
          <span>{radar.title.toUpperCase()} · {radar.tracks.length} TRACKS{radar.duration ? ' · ' + radar.duration : ''}</span>
          <button className="stage__btn stage__btn--ghost" onClick={function () { setOpen(false); }}>CLOSE</button>
        </div>
        <ol className="stage__tracks">
          {radar.tracks.map(function (t) {
            return (
              <li key={t.n}>
                <span className="stage__tn">{t.n}</span>
                <span className="stage__tt">
                  <b>{t.title}</b>
                  <i>{t.artist}</i>
                </span>
                <span className="stage__tm">{t.bpm} · {t.key}</span>
              </li>
            );
          })}
        </ol>
        <div className="stage__legal">
          <a href="/about.html">About</a>
          <a href="/impressum.html">Impressum</a>
          <a href="/privacy.html">Privacy</a>
        </div>
      </aside>
    </div>
  );
}

export { Stage };
