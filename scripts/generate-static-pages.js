// Generates static, crawlable/shareable detail pages for every published Pick
// of the Day and Music Radar episode, plus the sitemap that lists them all.
//
// Each page ships real title/OG/Twitter/JSON-LD meta tags (readable by
// crawlers that don't run JS) AND the exact same built app bundle used on the
// homepage. The visible body content is a static fallback rendered into
// #root; once the app's JS loads, React mounts and replaces it with the full
// interactive experience, deep-linked to this specific pick/radar via the
// page's own URL (see the /pick/ and /radar/ path parsing in App.jsx). So a
// shared link is both indexable and, when clicked, the real thing.
//
// Runs after `vite build` (see package.json) so it writes straight into
// dist/ and can read the just-built, hashed app bundle tags out of dist/index.html.
import { PICKS, RADAR, PREVIOUS_RADARS } from '../src/data.js';
import { isRadarLive, picksVisibleThroughDate } from '../src/radarLive.js';
import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');

const SITE = 'https://grinloud.com';
const OG_IMAGE_DEFAULT = `${SITE}/OG-Graph.jpg`;
// Same timezone the app itself uses to decide what's public (App.jsx).
const TODAY = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zurich' });

// Pull the real, hashed <script>/<link> tags out of the shell `vite build`
// just produced, so every generated page boots the identical app bundle.
const builtShell = readFileSync(join(DIST, 'index.html'), 'utf-8');
const APP_SCRIPT_TAG = builtShell.match(/<script type="module"[^>]*><\/script>/)?.[0];
const APP_CSS_TAG = builtShell.match(/<link rel="stylesheet"[^>]*>/)?.[0];
if (!APP_SCRIPT_TAG || !APP_CSS_TAG) {
  throw new Error('[generate-static-pages] Could not find the built app <script>/<link> tags in dist/index.html — make sure `vite build` ran first.');
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Collapses a raw data genre string (which can be a hybrid like "Tech House
// | Latin Tech" or an outlier like "Mainstage") down to whichever of our
// four core house genres it belongs to, for use in flowing marketing copy —
// the literal raw genre still shows as-is in metadata pills and JSON-LD.
function seoGenre(raw) {
  const g = String(raw || '');
  if (g.includes('Tech House')) return 'Tech House';
  if (g.includes('Bass House')) return 'Bass House';
  if (g.includes('Progressive House')) return 'Progressive House';
  return 'House';
}

// Picks at most 2 core genres out of a set, ordered Tech House / Bass House
// first — those are GRINLOUD's primary SEO targets — so a Radar spanning
// many genres still reads as a clean "X and Y mix" instead of a run-on list.
const GENRE_PRIORITY = ['Tech House', 'Bass House', 'Progressive House', 'House'];
function genreMixPhrase(genres) {
  const present = new Set(genres.map(seoGenre));
  const ordered = GENRE_PRIORITY.filter((g) => present.has(g));
  return ordered.length ? ordered.slice(0, 2).join(' and ') : 'House';
}

function writePage(relPath, html) {
  const dir = join(DIST, relPath);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// Scoped to .gl-fb-* so it can never collide with the real app's styles.css
// — this only styles the pre-hydration fallback, which React fully replaces.
const FALLBACK_STYLE = `
  .gl-fb { background: #FAF7F2; color: #0E0E0E; font-family: 'JetBrains Mono', monospace; padding: 48px 24px 120px; max-width: 680px; margin: 0 auto; }
  .gl-fb a { color: #FF0090; text-decoration: none; }
  .gl-fb a:hover { text-decoration: underline; }
  .gl-fb .gl-fb-back { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: rgba(14,14,14,0.55); margin-bottom: 48px; }
  .gl-fb .gl-fb-eyebrow { font-size: 10px; letter-spacing: 0.18em; opacity: 0.4; margin-bottom: 12px; }
  .gl-fb h1 { font-family: 'Space Grotesk', sans-serif; font-size: 32px; font-weight: 700; letter-spacing: -0.01em; line-height: 1.15; margin-bottom: 8px; }
  .gl-fb .gl-fb-sub { font-size: 14px; opacity: 0.7; margin-bottom: 24px; }
  .gl-fb .gl-fb-meta { font-size: 12px; opacity: 0.55; letter-spacing: 0.04em; margin-bottom: 28px; }
  .gl-fb p.gl-fb-info { font-size: 13px; line-height: 1.8; opacity: 0.85; margin-bottom: 36px; max-width: 56ch; }
  .gl-fb p.gl-fb-context { font-size: 12px; line-height: 1.7; opacity: 0.6; max-width: 56ch; margin: -8px 0 32px; }
  .gl-fb p.gl-fb-fact { font-size: 12px; line-height: 1.7; opacity: 0.75; max-width: 56ch; margin: -8px 0 32px; border-top: 1px solid rgba(14,14,14,0.12); padding-top: 16px; }
  .gl-fb p.gl-fb-fact strong { opacity: 0.5; font-size: 10px; letter-spacing: 0.14em; display: block; margin-bottom: 6px; }
  .gl-fb .gl-fb-cta-row { display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 48px; }
  .gl-fb .gl-fb-cta { display: inline-flex; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; color: rgba(14,14,14,0.55); border-bottom: 1px solid rgba(14,14,14,0.3); padding-bottom: 1px; }
  .gl-fb .gl-fb-cta--accent { color: #FF0090; border-color: #FF0090; }
  .gl-fb h2 { font-size: 11px; font-weight: 700; letter-spacing: 0.16em; opacity: 0.45; margin: 0 0 16px; }
  .gl-fb .gl-fb-tracklist { list-style: none; }
  .gl-fb .gl-fb-track { display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px solid rgba(14,14,14,0.08); font-size: 13px; }
  .gl-fb .gl-fb-track__n { opacity: 0.35; width: 24px; flex-shrink: 0; }
  .gl-fb .gl-fb-track__title { font-weight: 600; }
  .gl-fb .gl-fb-track__artist { opacity: 0.6; }
  .gl-fb .gl-fb-track__meta { opacity: 0.4; font-size: 11px; margin-left: auto; white-space: nowrap; padding-left: 12px; }
  .gl-fb .gl-fb-track > a { display: flex; align-items: center; gap: 16px; width: 100%; color: inherit; text-decoration: none; }
  .gl-fb .gl-fb-archive-list .gl-fb-track__n { width: 84px; }
  .gl-fb hr { border: none; border-top: 1px solid rgba(14,14,14,0.1); margin: 48px 0; }
`;

function head({ title, desc, url, ogType, image, imageWidth = 1200, imageHeight = 630, jsonLd }) {
  return `<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<!-- This page lives at a nested path (/pick/.../ or /radar/.../) but the app's
     own assets (logo, background videos, cover images) are referenced with
     relative, no-leading-slash paths that assume they run at "/". <base>
     forces those relative URLs back to the site root once the app hydrates. -->
<base href="/">
<link rel="icon" type="image/png" href="/grinloud-smiley-2026.png" />
<link rel="apple-touch-icon" href="/grinloud-smiley-2026.png" />
<link rel="canonical" href="${url}" />
<meta name="description" content="${esc(desc)}" />
<meta property="og:type" content="${ogType}" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:image" content="${image}" />
<meta property="og:image:width" content="${imageWidth}" />
<meta property="og:image:height" content="${imageHeight}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(desc)}" />
<meta name="twitter:image" content="${image}" />
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=UnifrakturMaguntia&family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@300;400;500&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
${APP_CSS_TAG}
${APP_SCRIPT_TAG}
<style>${FALLBACK_STYLE}</style>`;
}

// Only ever generate pages for what's actually public — the exact visibility
// rule the app uses (radarLive.js: every pick of the currently live radar
// cycle), so a static page can never leak the next, still-embargoed Radar.
const publicPicks = PICKS.filter((p) => p.date <= picksVisibleThroughDate(RADAR, PREVIOUS_RADARS));
const radarActuallyLive = isRadarLive(RADAR);
const publicRadars = [...(radarActuallyLive ? [RADAR] : []), ...PREVIOUS_RADARS];

// Same Spotify oEmbed lookup + thumbnail upscale src/shared.jsx's SpotifyCover
// does client-side, run at build time so a shared Pick link's og:image is the
// track's actual cover instead of the generic GRINLOUD graphic — link
// previews (iMessage, WhatsApp, Slack, ...) never execute JS, so this has to
// be baked into the static HTML, not fetched after the page loads.
async function fetchTrackCoverImage(spotifyUrl) {
  if (!spotifyUrl || spotifyUrl === '#') return null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(spotifyUrl)}`, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.thumbnail_url) return null;
    return data.thumbnail_url.replace(/ab67616d0000(1e02|4851)/, 'ab67616d0000b273'); // -> 640x640
  } catch {
    return null; // build must never fail because Spotify's oEmbed hiccuped
  }
}

// Small concurrency cap so ~100+ picks don't fire that many requests at once.
async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

const coverImages = new Map(); // pick.id -> cover image URL | null
const coverResults = await mapWithConcurrency(publicPicks, 8, (p) => fetchTrackCoverImage(p.links?.spotify));
publicPicks.forEach((p, i) => coverImages.set(p.id, coverResults[i]));
console.log(`[generate-static-pages] Fetched ${coverResults.filter(Boolean).length}/${publicPicks.length} Spotify cover images for Pick og:image tags.`);

// Shared footer — every generated page links to Archive alongside the legal
// pages so each one sits in a real, crawlable link graph instead of being
// reachable only via the sitemap (which Google treats as a weaker signal
// than an actual in-page <a href>, and was leaving most Pick pages stuck at
// "Discovered - currently not indexed").
const FOOTER_LINKS = `<a href="/archive/">Archive</a> · <a href="/about.html">About</a> · <a href="/privacy.html">Privacy</a> · <a href="/impressum.html">Impressum</a>`;

// ── Pick of the Day pages ───────────────────────────────────────────────
// publicPicks is newest-first (see PICKS in data.js), so the previous array
// entry is the newer pick and the next entry is the older one.
const pickUrls = [];
publicPicks.forEach((pick, i) => {
  const url = `${SITE}/pick/${pick.date}/`;
  const title = `${pick.title} — ${pick.artist} · GRINLOUD Pick of the Day`;
  const desc = pick.info || pick.short || `${pick.title} by ${pick.artist} — ${pick.genre}, curated by GRINLOUD.`;
  const spotify = pick.links?.spotify && pick.links.spotify !== '#' ? pick.links.spotify : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicRecording',
    name: pick.title,
    byArtist: { '@type': 'MusicGroup', name: pick.artist },
    genre: pick.genre,
    datePublished: pick.date,
    url: spotify || url,
    description: desc,
  };

  // Real <a href> chain to the neighboring days, newest-first order means
  // i-1 is newer and i+1 is older — gives crawlers a path from any one
  // indexed Pick page to every other one without relying on the sitemap.
  const newerPick = publicPicks[i - 1];
  const olderPick = publicPicks[i + 1];
  const cover = coverImages.get(pick.id);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head({ title, desc, url, ogType: 'music.song', image: cover || OG_IMAGE_DEFAULT, imageWidth: cover ? 640 : 1200, imageHeight: cover ? 640 : 630, jsonLd })}
</head>
<body>
  <div id="root"><div class="gl-fb">
    <a href="/" class="gl-fb-back">← GRINLOUD</a>
    <div class="gl-fb-eyebrow">GRINLOUD · PICK OF THE DAY · ${pick.date}</div>
    <h1>${esc(pick.title)}</h1>
    <div class="gl-fb-sub">${esc(pick.artist)}</div>
    <div class="gl-fb-meta">${esc(pick.genre)} · ${pick.bpm} BPM · ${esc(pick.key)}${pick.label ? ` · ${esc(pick.label)}` : ''}</div>
    <p class="gl-fb-info">${esc(desc)}</p>
    ${pick.funFact ? `<p class="gl-fb-fact"><strong>THE DETAILS</strong>${esc(pick.funFact)}</p>` : ''}
    <div class="gl-fb-cta-row">
      ${spotify ? `<a class="gl-fb-cta gl-fb-cta--accent" href="${spotify}" target="_blank" rel="noreferrer">LISTEN ON SPOTIFY →</a>` : ''}
      <a class="gl-fb-cta" href="/archive/">MORE PICKS →</a>
    </div>
    <p class="gl-fb-context">Part of GRINLOUD's daily ${seoGenre(pick.genre)} picks — new ${seoGenre(pick.genre)} tracks, hand-picked one at a time and mixed into the GRINLOUD Music Radar ${seoGenre(pick.genre)} mix every other Sunday. <a href="/about.html">More about GRINLOUD</a>.</p>
    <div class="gl-fb-cta-row">
      ${olderPick ? `<a class="gl-fb-cta" href="/pick/${olderPick.date}/">← ${esc(olderPick.date)}</a>` : ''}
      ${newerPick ? `<a class="gl-fb-cta" href="/pick/${newerPick.date}/">${esc(newerPick.date)} →</a>` : ''}
    </div>
    <hr>
    <p style="font-size:11px; opacity:0.35;">${FOOTER_LINKS}</p>
  </div></div>
</body>
</html>`;

  writePage(`pick/${pick.date}`, html);
  pickUrls.push({ loc: url, lastmod: pick.date, changefreq: 'yearly', priority: '0.6' });
});

// ── Music Radar pages ────────────────────────────────────────────────────
const radarUrls = [];
for (const radar of publicRadars) {
  const url = `${SITE}/radar/${radar.number}/`;
  const title = `Music Radar ${radar.number} — ${radar.subtitle || radar.title} · GRINLOUD`;
  const trackCount = radar.tracks?.length || 10;
  const subtitle = radar.subtitle ? radar.subtitle.replace(/\.$/, '') : '';
  // Genres actually present in this Radar's tracklist, so the mix is
  // described by what it really contains instead of the full genre roster.
  const genrePhrase = genreMixPhrase((radar.tracks || []).map((t) => t.genre));
  const desc = `GRINLOUD Music Radar ${radar.number}: a ${genrePhrase} mix of ${trackCount} new tracks${subtitle ? ` — ${subtitle}` : ''}, hand-picked and mixed together every other Sunday.`;
  const image = radar.cover ? `${SITE}/${encodeURIComponent(radar.cover)}` : OG_IMAGE_DEFAULT;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicPlaylist',
    name: radar.title,
    url,
    numTracks: trackCount,
    track: (radar.tracks || []).map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'MusicRecording',
        name: t.title,
        byArtist: { '@type': 'MusicGroup', name: t.artist },
        genre: t.genre,
      },
    })),
  };

  const tracklistHtml = (radar.tracks || []).map((t) => `
      <li class="gl-fb-track">
        <span class="gl-fb-track__n">${t.n}</span>
        <span><span class="gl-fb-track__title">${esc(t.title)}</span><br><span class="gl-fb-track__artist">${esc(t.artist)}</span></span>
        <span class="gl-fb-track__meta">${esc(t.genre)} · ${t.bpm} BPM · ${esc(t.key)}</span>
      </li>`).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head({ title, desc, url, ogType: 'music.playlist', image, jsonLd })}
</head>
<body>
  <div id="root"><div class="gl-fb">
    <a href="/" class="gl-fb-back">← GRINLOUD</a>
    <div class="gl-fb-eyebrow">GRINLOUD · MUSIC RADAR · ${radar.date}</div>
    <h1>Music Radar ${radar.number}</h1>
    <div class="gl-fb-sub">${esc(radar.subtitle || '')}</div>
    <div class="gl-fb-meta">${trackCount} TRACKS${radar.duration ? ` · ${esc(radar.duration)}` : ''}</div>
    <div class="gl-fb-cta-row">
      ${radar.spotifyUrl ? `<a class="gl-fb-cta gl-fb-cta--accent" href="${radar.spotifyUrl}" target="_blank" rel="noreferrer">PLAY ON SPOTIFY →</a>` : ''}
      <a class="gl-fb-cta" href="/archive/">MORE RADARS →</a>
    </div>
    <h2>TRACKLIST</h2>
    <ul class="gl-fb-tracklist">${tracklistHtml}
    </ul>
    <p class="gl-fb-context">GRINLOUD Music Radar is a ${genrePhrase} mix — ${trackCount} new tracks, hand-picked and mixed together into one set every other Sunday. <a href="/about.html">More about GRINLOUD</a>.</p>
    <hr>
    <p style="font-size:11px; opacity:0.35;">${FOOTER_LINKS}</p>
  </div></div>
</body>
</html>`;

  writePage(`radar/${radar.number}`, html);
  radarUrls.push({ loc: url, lastmod: radar.liveDate || TODAY, changefreq: 'monthly', priority: '0.7' });
}

// ── Homepage fallback content ───────────────────────────────────────────
// `vite build` ships index.html with an empty <div id="root"></div> and a
// generic, never-changing <title>/description — nothing for a crawler that
// doesn't execute JS, and a snippet that never reflects today's actual Pick
// even for ones that do. Stamp in the same static-fallback + per-pick meta
// this file already gives every /pick/ page, keyed to the current public
// pick, so "/" itself always has real, current content and metadata as of
// the last build (same freshness window as the rest of this script's output
// — see functions/_middleware.js for how same-day gaps are covered live).
const homePick = publicPicks.find((p) => p.date <= TODAY); // today's pick, not the radar's last day
if (homePick) {
  const title = `${homePick.title} — ${homePick.artist} · GRINLOUD`;
  const desc = homePick.info || homePick.short || `${homePick.title} by ${homePick.artist} — ${homePick.genre}, curated by GRINLOUD.`;
  const spotify = homePick.links?.spotify && homePick.links.spotify !== '#' ? homePick.links.spotify : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicRecording',
    name: homePick.title,
    byArtist: { '@type': 'MusicGroup', name: homePick.artist },
    genre: homePick.genre,
    datePublished: homePick.date,
    url: spotify || `${SITE}/`,
    description: desc,
  };

  const fallbackBody = `<div class="gl-fb">
    <div class="gl-fb-eyebrow">GRINLOUD · PICK OF THE DAY · ${homePick.date}</div>
    <h1>${esc(homePick.title)}</h1>
    <div class="gl-fb-sub">${esc(homePick.artist)}</div>
    <div class="gl-fb-meta">${esc(homePick.genre)} · ${homePick.bpm} BPM · ${esc(homePick.key)}${homePick.label ? ` · ${esc(homePick.label)}` : ''}</div>
    <p class="gl-fb-info">${esc(desc)}</p>
    ${homePick.funFact ? `<p class="gl-fb-fact"><strong>THE DETAILS</strong>${esc(homePick.funFact)}</p>` : ''}
    <div class="gl-fb-cta-row">
      ${spotify ? `<a class="gl-fb-cta gl-fb-cta--accent" href="${spotify}" target="_blank" rel="noreferrer">LISTEN ON SPOTIFY →</a>` : ''}
      <a class="gl-fb-cta" href="/archive/">ARCHIVE →</a>
    </div>
    <p class="gl-fb-context">Today's ${seoGenre(homePick.genre)} Pick of the Day is part of GRINLOUD's daily ${seoGenre(homePick.genre)} picks. Every other Sunday, the GRINLOUD Music Radar mixes 14 new Tech House and Bass House tracks into one set. <a href="/about.html">More about GRINLOUD</a>.</p>
    <hr>
    <p style="font-size:11px; opacity:0.35;">${FOOTER_LINKS}</p>
  </div>`;

  const homeCover = coverImages.get(homePick.id);

  let patchedHome = builtShell
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta property="og:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace('<div id="root"></div>', `<div id="root">${fallbackBody}</div>`)
    .replace('</head>', `<script id="ld-pick" type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n<style>${FALLBACK_STYLE}</style>\n</head>`);

  // Today's cover art beats the generic GRINLOUD graphic in link previews —
  // only swap it in when the oEmbed fetch actually returned one.
  if (homeCover) {
    patchedHome = patchedHome
      .replace(/(<meta property="og:image"\s+content=")[^"]*(")/, `$1${homeCover}$2`)
      .replace(/(<meta property="og:image:width"\s+content=")[^"]*(")/, `$1640$2`)
      .replace(/(<meta property="og:image:height"\s+content=")[^"]*(")/, `$1640$2`)
      .replace(/(<meta name="twitter:image"\s+content=")[^"]*(")/, `$1${homeCover}$2`);
  }

  writeFileSync(join(DIST, 'index.html'), patchedHome);
  console.log(`[generate-static-pages] Homepage fallback stamped for "${homePick.title} — ${homePick.artist}" (${homePick.date}).`);
}

// ── Archive page ─────────────────────────────────────────────────────────
// A real, crawlable HTML index of every public Pick and Radar page — every
// individual /pick/ and /radar/ page above only linked out to "/" and
// "/about.html", so Google discovered them solely through the XML sitemap
// and left most stuck at "Discovered - currently not indexed" (sitemap-only
// URLs get far less crawl priority than URLs reachable through an actual
// in-page link). This page is that missing link: it's linked for real from
// the footer of every page (see LegalLinks in src/shared.jsx and FOOTER_LINKS
// above) and itself links out to every single Pick/Radar page with a plain
// <a href>, so the whole archive is reachable by crawling alone.
{
  const url = `${SITE}/archive/`;
  const title = 'Archive — Every Pick of the Day & Music Radar · GRINLOUD';
  const desc = `Every GRINLOUD Pick of the Day and Music Radar mix, in one place — ${publicPicks.length} daily picks and ${publicRadars.length} Radar episodes so far.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    url,
    description: desc,
  };

  const radarListHtml = publicRadars.map((r) => `
      <li class="gl-fb-track"><a href="/radar/${r.number}/">
        <span class="gl-fb-track__n">${esc(r.date)}</span>
        <span><span class="gl-fb-track__title">Music Radar ${esc(r.number)}</span><br><span class="gl-fb-track__artist">${esc(r.subtitle || '')}</span></span>
      </a></li>`).join('');

  const pickListHtml = publicPicks.map((p) => `
      <li class="gl-fb-track"><a href="/pick/${p.date}/">
        <span class="gl-fb-track__n">${esc(p.date)}</span>
        <span><span class="gl-fb-track__title">${esc(p.title)}</span><br><span class="gl-fb-track__artist">${esc(p.artist)}</span></span>
        <span class="gl-fb-track__meta">${esc(p.genre)}</span>
      </a></li>`).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head({ title, desc, url, ogType: 'website', image: OG_IMAGE_DEFAULT, jsonLd })}
</head>
<body>
  <div id="root"><div class="gl-fb">
    <a href="/" class="gl-fb-back">← GRINLOUD</a>
    <div class="gl-fb-eyebrow">GRINLOUD · ARCHIVE</div>
    <h1>Archive</h1>
    <div class="gl-fb-sub">Every Pick of the Day and Music Radar mix, so far.</div>
    <h2>MUSIC RADAR (${publicRadars.length})</h2>
    <ul class="gl-fb-tracklist gl-fb-archive-list">${radarListHtml}
    </ul>
    <h2>PICK OF THE DAY (${publicPicks.length})</h2>
    <ul class="gl-fb-tracklist gl-fb-archive-list">${pickListHtml}
    </ul>
    <hr>
    <p style="font-size:11px; opacity:0.35;">${FOOTER_LINKS}</p>
  </div></div>
</body>
</html>`;

  writePage('archive', html);
  console.log(`[generate-static-pages] Archive index stamped with ${publicRadars.length} radars, ${publicPicks.length} picks.`);
}

// ── Sitemap ──────────────────────────────────────────────────────────────
const staticUrls = [
  { loc: `${SITE}/`, lastmod: TODAY, changefreq: 'daily', priority: '1.0' },
  { loc: `${SITE}/archive/`, lastmod: TODAY, changefreq: 'daily', priority: '0.6' },
  { loc: `${SITE}/news.html`, lastmod: TODAY, changefreq: 'weekly', priority: '0.6' },
  { loc: `${SITE}/about.html`, lastmod: TODAY, changefreq: 'monthly', priority: '0.5' },
  { loc: `${SITE}/privacy.html`, lastmod: TODAY, changefreq: 'yearly', priority: '0.2' },
  { loc: `${SITE}/impressum.html`, lastmod: TODAY, changefreq: 'yearly', priority: '0.2' },
];

const allUrls = [...staticUrls, ...radarUrls, ...pickUrls];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

writeFileSync(join(DIST, 'sitemap.xml'), sitemap);

console.log(`[generate-static-pages] ${pickUrls.length} pick pages, ${radarUrls.length} radar pages (of ${PICKS.length} picks / ${1 + PREVIOUS_RADARS.length} radars total), sitemap with ${allUrls.length} URLs.`);
