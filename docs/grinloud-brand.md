# GRINLOUD — Brand Tokens v1.0
> Kompakte Referenz für Claude. Immer aktuell halten wenn sich etwas ändert.

---

## Identity

**Brand:** GRINLOUD
**Betreiber:** Isuntu GmbH (Cy / Cyrill Schneider)
**Website:** grinloud.com (Vite + React SPA auf Cloudflare Pages — Details: COWORK-BRIEF Abschnitt 3)
**Instagram:** @grinloud
**Typ:** Lifestyle Movement / Brand

**Brand Statement:**
> Built on bass. Done with pure passion. Because we love house music.

**Tagline:** spread good vibes

*(Das alte Mantra "Be you. Feel good. Go for it." ist seit Juli 2026 nicht mehr aktiv — ersetzt durch obiges Statement, das direkter auf die House-Music-Liebe einzahlt. Manifesto-Text unten entsprechend angepasst.)*

**Persönlichkeit:** Laut & provokativ · Verspielt & energetisch
**Nie:** Passiv, negativ, belehrend, sarkastisch, pastell, Stockfotos

---

## Logo

### Varianten (Priorität)
1. **Primär:** Yellow Smiley + Schriftzug auf Hot Pink
2. **Sekundär:** Yellow Smiley + Schriftzug auf Black
3. **Tertiär:** Pink Smiley auf White (Icon-only)
4. **Schriftzug-only:** SVG auf transparentem Hintergrund

### Wichtige Regeln
- **Update Aug 2026 (bestätigt von Cy):** Der Website-Header zeigt die Wortmarke seither als Klartext "grinloud.com" in UnifrakturMaguntia (Google Font) statt als SVG-Pfad — löst die alte "nie durch Font ersetzen"-Regel für den Website-Header ab. Der Smiley bleibt als eigenes `<img>` daneben (`grinloud-smiley-2026.png`), ohne Border/Shadow.
- Ältere SVG-Logotype-Dateien (`GRINLOUD-Schriftzug.svg` u.ä.) liegen evtl. noch für Social/Print/Merch bereit, werden im aktuellen Website-Code aber nirgends mehr referenziert — vor Wiederverwendung dort prüfen, ob sie noch der aktuellen Optik entsprechen.
- Smiley-only erlaubt als Icon (Favicon, App, Sticker) — Mindestgrösse 24px
- Kein Verzerren, Rotieren, Recolouring ausserhalb Palette

### GRINLOUD in Text (Bungee)
- Im Fliesstext / UI: `GRINLOUD` in Bungee, GRIN und LOUD dürfen unterschiedliche Farben haben
- Beispiel auf Pink: GRIN=#FFE600, LOUD=#0A0A0A
- Beispiel auf Black: GRIN=#FFE600, LOUD=#FF0090
- Beispiel auf Hell: GRIN=#FF0090, LOUD=#0A0A0A

---

## Farben

| Name     | Hex     | RGB              | Einsatz                          |
|----------|---------|------------------|----------------------------------|
| Hot Pink | #FF0090 | 255 · 0 · 144    | Primärfarbe, Hintergründe, Akzente |
| Yellow   | #FFE600 | 255 · 230 · 0    | Logo, Headlines, CTA             |
| Black    | #0A0A0A | 10 · 10 · 10     | Hintergründe, Text, Konturen     |
| White    | #FFFFFF | 255 · 255 · 255  | Hintergründe, helle Flächen      |

### Erlaubte Kombinationen
- Pink bg + Yellow text ✓
- Black bg + Yellow text ✓
- Yellow bg + Black text ✓
- Pink bg + Black text ✓
- Black bg + Pink text ✓
- White bg + Pink text ✓

---

## Typografie

> **Update Aug 2026:** Bungee ist NICHT mehr die Headline-Schrift der Website — das war v1.0 (statische Seite, bis Mai 2026). Seit dem React-Rebuild und dem "Quiet Signal"-Redesign (Aug 2026) gilt die Aufteilung unten. Bungee/Archivo Black leben als Stilmittel in Social/Print-Assets weiter (Instagram-Carousels, Radar-Cover-Grafiken — `RadarCover.jsx`/`Cinema.jsx`), sind aber nicht mehr im normalen Website-UI.

### Display / Headlines (Website)
- **Font:** Space Grotesk, Weight 700 (Google Fonts)
- **Import:** `family=Space+Grotesk:wght@400;500;600;700`
- **CSS-Token:** `var(--qs-display)` in `src/styles.css`
- **Einsatz:** Track-Titel, Radar-Nummer, Radar-/Archiv-Titel, Modal-Titel — grosse Headline-Elemente
- **Nie:** Fliesstext

### Body / UI (Website)
- **Font:** DM Sans, Weight 300 (Fliesstext) / 400–500 (Highlights/Labels)
- **Import:** `family=DM+Sans:wght@300;400;500`
- **CSS-Token:** `var(--qs-body)` in `src/styles.css` — ist der **globale Default** (`html, body { font-family: var(--qs-body) }`)
- **Einsatz:** Artist-Name, Meta-Zeile (BPM/Key/Label/Genre), "GRINLOUD SAYS"/"FUN FACT"-Text, Archiv-Karten, Modal-Body — praktisch aller Fliesstext

### Meta / Labels / Mono (Website)
- **Font:** JetBrains Mono, Weight 600–700
- **CSS-Token:** `var(--qs-mono)`
- **Einsatz:** Eyebrow-Zeilen ("PICK OF THE DAY —"), Nav-Links, Play/Streaming-Links, Legal-Footer, Radar-Nummern-Labels

### Wordmark (Website-Header)
- **Font:** UnifrakturMaguntia (Blackletter/Gothic), kein Weight-Range — ein Schnitt
- **CSS-Token:** `var(--qs-wordmark)`
- **Einsatz:** NUR der Klartext "grinloud.com" im Header (`TopBrand`/`TopNav`-Komponenten) — siehe Logo-Regeln oben für den Kontext

### Social / Print
- **Update Aug 2026 (bestätigt von Cy):** Bungee ist retired, wird nirgends mehr neu verwendet — auch nicht mehr als Markenschriftzug-Ersatz auf Social/Print. Ältere Assets, die noch Bungee zeigen, werden nicht rückwirkend zwingend ausgetauscht.
- **Archivo Black:** bleibt, aber nur für grosse Headline-/Hero-Text-Elemente auf Social-Assets (z.B. die Haupt-Headline auf YouTube-Thumbnails, Radar-Nummer auf Cover-Grafiken) — nicht mehr durchgängig für ein ganzes Asset. Lebt im Website-Code weiter in `.cinema__*` (Cinema-Modus, `?cinema`) und `.radar-cover__*` (Radar-Cover-Bildgenerator für Social) — nicht im normalen UI.
- **Für alles andere auf Social-Assets (Eyebrow-Zeilen, Meta-/Label-Zeilen wie Monat oder Radar-Nummer-Tag):** dieselben Website-Fonts wie im Abschnitt "Display/Body/Meta" oben — v.a. **JetBrains Mono** für Eyebrow-/Label-Zeilen (deckungsgleich mit deren Website-Rolle: "Eyebrow-Zeilen", "Radar-Nummern-Labels"). Kein separates Social-Font-System mehr parallel zur Website — nur Archivo Black als bewusste Ausnahme für die grosse Headline.

---

## Motion

| Element          | Wert                    | Notiz                              |
|------------------|-------------------------|------------------------------------|
| Animationen      | ease-out · 0.3–0.8s     | Immer fadeUp (unten nach oben)     |
| Ticker / Loop    | linear · 16–22s         | Signature-Element, alle Medien     |
| Smiley-Rotation  | linear · 12s · infinite | Rotierender Ring, subtil           |

---

## Sound Identity

- **Genre:** Progressive House · Bass House · Electronic Anthem
- **BPM:** 124–132
- **Energie:** Uplifting, emotional, treibend — nie aggressiv
- **Vocals:** Melodisch, klar — Cy One Voice (Suno)
- **Artist:** Cy Schneider (@cyslowdown auf Suno)
- **Referenz-Song:** Sunshine Ready by Cy Schneider
- **Suno Style-Prompt:** `Progressive House, Bass House, Melodic Electronic, Uplifting Anthem, Driving 128 BPM, Deep Warm Bassline, Lush Emotional Synths, Clean Male Vocals, Cy One Voice, Euphoric Drop, Melancholic Verse, Swedish House Influence, Studio Production, No Crowd Sounds`

---

## Stimme & Ton

**GRINLOUD spricht so:**
- Direkt, kurz, auf den Punkt
- Motivierend ohne zu belehren
- Einladend statt fordernd
- Positiv ohne naiv zu sein
- Englisch als Hauptsprache

**GRINLOUD sagt nie:**
- "Chill", "entspann dich", "stress dich nicht"
- Negativität, Sarkasmus, Ironie
- Corporate-Speak oder Buzzwords
- Generische Motivations-Floskeln

**Gute Beispiele:**
- "Dream big. Start small. Go hard."
- "Every small win matters. Celebrate them all — then want more."
- "Spread love like it costs nothing. Because it doesn't."

---

## Manifesto (vollständig)

```
You only get one life.
Not a rehearsal. Not a draft.
This is it. Right now.

So feel it.
Feel good. Be loud about it.
Be exactly who you are — unapologetically, undeniably you.

In a world that never stops scrolling,
it's easy to miss yourself.
Take a breath. Feel the music. Feel yourself.
Figure out what makes you tick.
That's where it starts.

Set your goals.
Not because someone told you to.
Because you want to look back and grin.
Dream big. Start small. Go hard.
Every step forward counts. Every small win matters.
Celebrate them all — then want more.

Spread love like it costs nothing — because it doesn't.
Be kind. Be real. Be humble.
Think of others. Leave people better than you found them.
Be the person people remember for all the right reasons.
Do good. Put it out there.
What goes around comes around — always.

Show up with energy.
Give energy. Get energy back.
Nothing is handed to you — but with the right attitude,
the right mindset, the right fire inside,
you become unstoppable.
That energy is contagious. That aura opens doors.
Go after things. Proactively. Boldly. Now.

Let the music guide you.
Ride the wave of bass and groove.
Let a track lift you, move you, carry you forward.
Dance or chill — however you feel it.
Just be present for it.
Loud doesn't mean lost.

GRINLOUD is not a brand.
It's a decision.

Built on bass. Done with pure passion. Because we love house music.
```

---

## Website

> **Veraltet (v1.0-Stand, statische Seite bis Mai 2026).** Die Website wurde seither komplett neu als React-App gebaut ("Quiet Signal"-Redesign, Aug 2026). Aktuelle Struktur, Routing, Tech-Stack: siehe [GRINLOUD-COWORK-BRIEF.md](GRINLOUD-COWORK-BRIEF.md), Abschnitt 3. Dieser Abschnitt hier ist nur noch als historische Referenz stehengelassen.

---

## Signature Design-Elemente

1. **Ticker / Tape** — gelber oder schwarzer horizontaler Endlostext
2. **Rotierender Smiley-Ring** — gestrichelter Kreis um den Smiley
3. **Vibe-Grid** — Farb-Kacheln mit Mantra-Worten (Yellow/Pink/Black wechselnd)
4. **Drop Shadow Text** — Bungee-Text mit 4–6px Offset-Shadow in Black auf Yellow

---

## Content-Säulen

1. **Mantra & Mindset** — animierte Reels/Poster, Manifesto-Lines
2. **Music & Energy** — Playlists (Apple Music/Spotify via Beatport), Release-Spotlights (House/Tech House/Bass House), DJ-Features
3. **Lifestyle & Community** — spread love, small wins, authentische Menschen-Momente

---

## Cy Schneider (der Mensch hinter GRINLOUD)

- Cy ist sichtbar aber dezent — GRINLOUD ist die Hauptfigur
- Musik-Releases unter "Cy Schneider" auf Apple Music / Spotify
- Suno-Account: @cyslowdown
- bio.site: bio.site/cy.schneider
- Instagram (persönlich): @journal.of.cy
- Stimme: kuratierend, geschmackssicher, nicht Ego-Content

---

*Zuletzt aktualisiert: 2. August 2026 — v1.1 (Typografie/Logo/Website-Abschnitt an aktuellen Code-Stand angeglichen, siehe COWORK-BRIEF für Details)*
