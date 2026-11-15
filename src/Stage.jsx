// Stage: the radical homepage (since Nov 2026). One thing only — the current
// Music Radar mix as a fullscreen YouTube embed, plus a tracklist drawer and
// the legal links. A dropdown on the radar number switches the Stage to any
// earlier mix in place; the choice lives in the URL hash (grinloud.com/#020),
// so it's shareable without touching the old /radar/NNN/ pages. Everything else (picks, radar pages, archive) stays online
// for Google and old links, but is no longer linked from here.
// Safari: plain functions and string concatenation in this render path.
import React from 'react'
import { radarDropLabel } from './radarLive.js'

function radarFromHash(radars) {
  var m = (window.location.hash || '').match(/^#(\d{3})$/);
  if (!m) return null;
  for (var i = 0; i < radars.length; i++) if (radars[i].number === m[1]) return radars[i];
  return null;
}

function Stage(props) {
  var latest = props.radar;
  var radars = props.radars && props.radars.length ? props.radars : [latest];
  var _sel = React.useState(function () { return radarFromHash(radars) || latest; });
  var radar = _sel[0];
  var setRadar = _sel[1];
  var _open = React.useState(false);
  var open = _open[0];
  var setOpen = _open[1];

  React.useEffect(function () {
    if (!open) return undefined;
    function onKey(e) { if (e.key === 'Escape') setOpen(false); }
    window.addEventListener('keydown', onKey);
    return function () { window.removeEventListener('keydown', onKey); };
  }, [open]);

  React.useEffect(function () {
    function onHash() { setRadar(radarFromHash(radars) || latest); }
    window.addEventListener('hashchange', onHash);
    return function () { window.removeEventListener('hashchange', onHash); };
  }, []);

  React.useEffect(function () {
    document.title = 'GRINLOUD — ' + radar.title + ' · ' + radar.subtitle;
  }, [radar]);

  function pick(e) {
    var r = null;
    for (var i = 0; i < radars.length; i++) if (radars[i].number === e.target.value) r = radars[i];
    if (!r) return;
    setRadar(r);
    var url = r === latest ? window.location.pathname : '#' + r.number;
    window.history.replaceState(null, '', url);
  }

  var src = 'https://www.youtube.com/embed/' + radar.youtubeId + '?rel=0&modestbranding=1&playsinline=1';
  var next = latest.nextDate ? radarDropLabel(latest.nextDate) : null;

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
            key={radar.youtubeId}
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
          <label className="stage__pick">
            <span className="stage__num">MUSIC RADAR {radar.number}</span>
            <span className="stage__caret" aria-hidden="true">▾</span>
            <select value={radar.number} onChange={pick} aria-label="Choose a Music Radar mix">
              {radars.map(function (r) {
                return <option key={r.number} value={r.number}>{'Music Radar ' + r.number + ' — ' + r.subtitle + (r === latest ? ' (new)' : '')}</option>;
              })}
            </select>
          </label>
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
