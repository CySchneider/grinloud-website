// Holt die Artist-Fotos (Spotify, grösste verfügbare Auflösung = 640px) für die
// Radar-Video-Slideshow und legt sie in "Radar 016 Video Assets" ab.
// Fehlende Cover (z.B. 07-A) werden ebenfalls von Spotify geholt.
// Run: node scripts/export-radar-video-assets.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'Radar 016 Video Assets');
const env = Object.fromEntries(fs.readFileSync(path.join(root, '.env'), 'utf8').split('\n').filter(l => l.includes('=')).map(l => l.split('=').map(s => s.trim())));

const TRACKS = [
  ['01', '0JfapdVmxqES36BynUPe7c'], ['02', '6RFGLmZ3DMLVTmiTenSrGK'], ['03', '6jtVPskUWZSDBtotyrfzzX'],
  ['04', '026KKK884Zz74vrFF9EIiG'], ['05', '74EYuSfkYh7EKzyqWXys3d'], ['06', '3wRO9Pt5iPbZTs8YT1x69Q'],
  ['07', '116OgFNXjnMrxCaW6jTOiE'], ['08', '3e9nqr6iW1wcYlOSkiDp1r'], ['09', '3XO43dyBY9DWKIAeFEidRC'],
  ['10', '7o3m0OoVfFgBy8j1sxJwTF'],
];

const tok = await (await fetch('https://accounts.spotify.com/api/token', {
  method: 'POST',
  headers: { Authorization: 'Basic ' + Buffer.from(env.SPOTIFY_CLIENT_ID + ':' + env.SPOTIFY_CLIENT_SECRET).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'grant_type=client_credentials',
})).json();
const api = async (p) => (await fetch('https://api.spotify.com/v1/' + p, { headers: { Authorization: 'Bearer ' + tok.access_token } })).json();
const save = async (url, file) => { fs.writeFileSync(path.join(OUT, file), Buffer.from(await (await fetch(url)).arrayBuffer())); console.log('OK ', file); };
const clean = (s) => s.replace(/[\/\\:*?"<>|]/g, '').trim();

fs.mkdirSync(OUT, { recursive: true });
for (const [n, id] of TRACKS) {
  const t = await api('tracks/' + id);
  if (!t.artists) { console.log('FEHLER Track', n, JSON.stringify(t)); continue; }
  if (!fs.existsSync(path.join(OUT, n + '-A_Cover.jpg'))) await save(t.album.images[0].url, n + '-A_Cover.jpg');
  let k = 0;
  for (const a of t.artists) {
    k++;
    const art = await api('artists/' + a.id);
    if (!art.images || !art.images.length) { console.log('KEIN FOTO', n, a.name); continue; }
    await save(art.images[0].url, n + '-B' + (k > 1 ? k : '') + '_' + clean(a.name) + '.jpg');
  }
}
console.log('Fertig.');
