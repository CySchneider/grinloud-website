# GRIN — Character Model Sheet
> GRINLOUD Brand Mascot · Reference v1 · Juli 2026
> Wiederhergestellt aus dem letzten erhaltenen Model-Sheet-Screenshot + dem dazugehörigen Grok-Imagine-Prompt. Diese Datei ist die dauerhafte, nicht löschbare Referenz — liegt direkt im GRINLOUD.com-Projektordner, nicht im Claude-Projektwissen.

---

## Wer ist Grin

Grin ist die digitale Hauptfigur der Marke, Gegenstück zu Cy (dem Menschen). Siehe auch `about.html`: "Grin, that's me, is the digital one: energizer, story-dancer, a yellow head that never stops grinning." Er tanzt in den thematischen Video-Serien (Parkhaus, Ibiza, Drive-Thru, Partyboat, Stadion, Beach with Parrot) und erscheint als Charakter-Still auf Slide 5 jedes Pick-of-the-Day-Carousels.

---

## Spec Sheet

### Kopf
- Gelbe Kugel ("Yellow sphere"), matte Oberfläche
- **Fixes Gesicht — variiert nie:**
  - 2 schwarze ovale Augen
  - 1 gebogene schwarze Lächel-Linie
  - Keine Zähne, kein Outline-Ring
  - Kein Hals — nahtloser Übergang zum Körper

### Outfit
- Oversized Hoodie + passender Jogger/Cargo — **Muster/Farbe variiert pro Szene/Serie** (z.B. Hibiskus-Print in Beach-with-Parrot/Radar 010, Neon-Früchte-Print in der Beach-Bonfire-Serie/Radar 011) — nur Basis-Silhouette (oversized Hoodie, baggy Jogger/Cargo) bleibt fix
- Chunky WHITE Sneakers (immer)
- **Dicke, chunky silberne Kette** (Korrektur 25.07.2026 — war fälschlich als "dünn" dokumentiert, in allen bisherigen Videos durchgehend dick/chunky)

### Körper
- Realistische, erwachsene männliche Proportionen (normale Körpergrösse, Gliedmassenlänge, Statur)
- **Niemals chibi, niemals cartoonhaft**

---

## Usage Rule (kritisch)

Grins Gesicht ist über jedes Bild, Video und jede Plattform hinweg FIX — wird nie neu interpretiert.

Bei jedem Grok/Kling-Prompt immer dieses Sheet (bzw. Referenzbilder) als Bild-Referenz anhängen und folgenden Satz einbauen:

> "Use the exact same character head/face as shown in the attached reference image — do not alter or reinterpret the face in any way."

---

## Referenz-Bilder (Model Sheet)

Liegen fest in `docs/grin-reference/` — vollständig gesichert, nicht mehr nur als Chat-Anhang.

**Komplettes Sheet (alle 5 Ansichten als Übersichtskarte):**

![Grin Model Sheet](grin-reference/grin-model-sheet.png)

**Einzelansichten:**

| Ansicht | Datei |
|---|---|
| Front — Full Body | [`grin-front-fullbody.jpg`](grin-reference/grin-front-fullbody.jpg) |
| Back — Full Body | [`grin-back-fullbody.jpg`](grin-reference/grin-back-fullbody.jpg) |
| Profile — Head | [`grin-profile-head.jpg`](grin-reference/grin-profile-head.jpg) |
| Front — Head | [`grin-front-head.jpg`](grin-reference/grin-front-head.jpg) |
| Front Detail — Head | [`grin-front-head-detail.jpg`](grin-reference/grin-front-head-detail.jpg) |

![Front Full Body](grin-reference/grin-front-fullbody.jpg)
![Back Full Body](grin-reference/grin-back-fullbody.jpg)
![Profile Head](grin-reference/grin-profile-head.jpg)
![Front Head](grin-reference/grin-front-head.jpg)
![Front Head Detail](grin-reference/grin-front-head-detail.jpg)

**Nutzung:** Bei jedem neuen Grok/Kling-Prompt eines oder mehrere dieser Bilder als Referenz anhängen (Front-Head + Profile-Head deckt Gesicht am zuverlässigsten ab, Front-Fullbody für Pose/Outfit).

---

## Vollständiger Grok Imagine Prompt (Studio / Full Body)

```
Use the exact same character head/face as shown in the attached reference images — do not alter or reinterpret the face in any way, keep it identical.
Full-body photograph, studio setting, plain neutral light grey seamless backdrop, soft even studio lighting, photorealistic, NOT a 3D render, NOT a toy, NOT CGI-looking.
Subject: standing in a relaxed neutral pose, facing camera straight-on, arms loosely at sides. Realistic adult male body proportions and posture — normal adult human height, limb length, and build.
Outfit: oversized dark navy hoodie, baggy olive cargo pants, chunky white sneakers, thick chunky silver chain resting on the hoodie at chest level.
Camera: eye-level, straight-on framing, full body visible head to shoes, sharp focus, natural photographic color and texture.
```

**Nutzung:** Für neue Posen/Szenen (z.B. neue Dance-Serien) diesen Prompt als Basis nehmen, nur den "Subject"-, "Outfit"- und ggf. "Camera"-Block anpassen (Pose, Setting, Action, Print/Muster). Kopf-Beschreibung und der einleitende "Use the exact same character head/face..."-Satz bleiben immer unverändert — das Referenz-Sheet ist primär für den Kopf verbindlich, Outfit-Print darf pro Szene wechseln, solange Silhouette (oversized Hoodie/Jogger), weisse Chunky-Sneakers und die dicke Kette erhalten bleiben.

---

## Video-Spezifische Regeln (Korrektur 25.07.2026)

- **Gesichtsausdruck bleibt in Videos komplett statisch** — Mund/Lächel-Linie bewegt sich nie, animiert nie mit. Im Prompt explizit festhalten (z.B. "face expression stays completely static throughout, mouth/smile line never moves or animates").
- **Kamera darf sich bewegen** — leichter Action-Cam-Charakter erwünscht: tendenziell niedrigere Kamerawinkel, sanftes Pan/Zoom, etwas Handheld-Bewegung statt rein statischem Locked-Off-Shot.
- **Tanz ist immer energetisch**, passend zu House-Music-Energie (treibend, nie träge) — unabhängig von Szene/Setting.
- **Bewegungstempo explizit vorgeben**: Grok neigt bei Tanz-/Action-Prompts zu Slow-Motion — im Subject- und Camera-Block immer "real-time speed, NOT slow motion, no time-ramping" o.ä. ergänzen.
- **Close-Up-Zwischenschnitte**: Für Cutaways näher an Grin heran (Oberkörper/Kopf-Framing), Tanz läuft weiter, gleiche Kopf-/Gesichts-/Tempo-Regeln gelten unverändert, nur Camera-Block auf engeren Ausschnitt anpassen.

---

*Wiederhergestellt am 24. Juli 2026 nach versehentlichem Löschen aus dem Claude-Projektwissen. Bei künftigen Ergänzungen (neue Posen, neue Outfits, neue Referenzbilder) diese Datei direkt aktualisieren statt im Chat-Verlauf zu belassen.*

---

## Kurz-Prompts mit Foto-Referenz (ab Radar 013, 17.08.2026)

Sobald für eine neue Szene/Serie bereits ein finales Grok-Foto existiert (Kopf, Outfit, Setting und Licht sind darüber schon geklärt), braucht der zugehörige Video-Prompt für dieselbe Szene NICHT mehr die volle Setting-/Outfit-/Lighting-Beschreibung — nur noch die Regieanweisung (Subject-Bewegung + Camera), eingeleitet mit einem Referenz-Satz aufs Foto selbst statt auf das Model-Sheet:

> "Use the attached photo as the exact visual reference for character face, outfit, setting and lighting — do not alter or reinterpret any of it, only add motion as described below."

Die übrigen Video-Regeln (Gesicht bleibt starr, Echtzeit-Tempo, Action-Cam-Kamera, energetischer Tanz) gelten unverändert, siehe "Video-Spezifische Regeln" oben.

**Cy-Feedback (17.08.2026):** "du musst mir in grok imagine nur noch die regieanweisungen geben, nicht nochmals das ganze outfit, etc., das haben wir ja mit dem referenzbild von eben geklärt, wie das setup aussieht." — ab sofort für alle Szenen/Serien so handhaben, sobald ein Foto-Referenzbild für die Szene existiert.

---

## Technisches Learning: Kette in Videos (17.08.2026)

Grok macht bei der dicken Silberkette in Video-Prompts öfter Unsinn (flackert, verzerrt, dupliziert, clipped durch den Hoodie, flailt unrealistisch), besonders wenn der Prompt explizit "swinging naturally with the movement" o.ä. vorgibt — das gibt dem Modell zu viel Freiraum für ein dünnes/bewegliches Objekt.

**Fix:** Im Video-Prompt einen eigenen, einschränkenden "Chain"-Block ergänzen statt Bewegung zu fordern:

> "Chain: the chunky silver chain stays resting steadily on the chest throughout, moving only minimally and realistically with gravity as the body moves — it does not swing wildly, flail, warp, stretch, duplicate, clip through the hoodie, or detach; keep it visually simple, stable, and secondary to the dance, essentially near-static."

Ab sofort bei jedem Tanz-/Action-Video-Prompt mit Grin so ergänzen, nicht erst wenn's schon schiefgegangen ist.

---

## Festes Prop: Zwei alte Vintage-Lautsprecher (MUSS in jeder Szene, ab sofort permanent)

Zwei alte/vintage-wirkende Lautsprecher-Boxen gehören als **festes Prop** in jede Grin-Szene (Foto UND Video) — genau wie die Chunky-White-Sneakers oder die dicke Silberkette ein fixer Bestandteil sind, unabhängig vom jeweiligen Radar-Setting. Erstmals eingeführt in der Beach-Bonfire-Serie (Radar 011), aber **nicht Radar-011-spezifisch** — gilt dauerhaft für alle künftigen Serien/Szenen.

**Fehler 17.08.2026:** Bei der Auto-Friedhof-Serie (Radar 013) wurde dieses Prop im Foto- und Video-Prompt vergessen — Cy hat es erst nach Generierung aller Videos bemerkt. Für Radar 013 bleibt es so (Cy hat schon alles generiert, wird nicht nachträglich korrigiert), **aber ab dem nächsten Radar/der nächsten Serie IMMER mit einplanen**, unabhängig vom sonstigen Szenen-Thema (ins Szenen-Setting integrieren, z.B. am Boden stehend/auf Wracks/Kisten platziert, passend zur jeweiligen Umgebung).

**Offener Punkt:** Genaues Aussehen der zwei Boxen (Marke/Form/Farbe/Grösse) ist bisher nicht exakt spezifiziert, nur "alt"/"vintage". Bei Gelegenheit mit Cy klären und hier präzisieren, damit sie über Serien hinweg konsistent aussehen (wie beim Kopf/Gesicht).

**Checkliste für jeden neuen Foto-/Video-Prompt ab sofort:** Kopf/Gesicht (Referenzbild) + Outfit-Basis-Silhouette (Hoodie/Jogger/weisse Sneakers/dicke Kette) + **zwei alte Vintage-Lautsprecher als Prop** — alle vier Punkte immer prüfen, bevor der Prompt als final gilt.
