# Sound design for premium web — the discreet third dimension

Most high-end sites ignore sound. The ones that don't — Active Theory, Resn, Bruno Simon, Lusion's wildest portfolio pieces — use it as the *one detail* that pushes the experience from "well-crafted" to "uncanny." But it goes wrong twice as often as it goes right. This file is the discipline.

**Default stance:** sound is off until the user opts in. Visible toggle in the top-right at all times. **Never autoplay with audible audio** — browsers will block it anyway, and it's a hostile UX.

When the brief allows: sound design is one of the cheapest premium tells available. A 200ms hover whoosh under -28dB does for an interaction what 4 hours of GSAP polish can't.

---

## When to use sound

| Brief type | Should you ship sound? |
|---|---|
| Luxury / heritage / editorial | Rarely — the silence is part of the elegance. Use only on hero intro if at all. |
| Agency portfolio / awwwards-tier | Yes — sound is part of the "wow" budget. Use throughout. |
| Music / film / gaming / sports brand | Yes — sound is the brief. Lean in. |
| Productivity / dev tools / B2B SaaS | No — sound on a dashboard is hostile. |
| Marketing / landing | Only if brand voice is bold and motion-rich. Otherwise, no. |
| E-commerce | Selective — premium fashion sometimes. Mass-market never. |

The litmus test: if the user is likely to land on this page mid-Zoom-call, **don't ship sound by default**.

---

## The stack — Howler.js + sprites

For UI-grade sound (hover, click, transition stings), **Howler.js with audio sprites** is the right tool. ~7KB gzipped, cross-browser, packs all UI sounds into a single MP3/WebM with sub-millisecond latency between cues.

```bash
npm i howler
```

```js
import { Howl } from 'howler';

const ui = new Howl({
  src: ['/audio/ui.webm', '/audio/ui.mp3'],
  sprite: {
    hover:    [0,     180],     // short whoosh, ~180ms
    click:    [200,   120],     // sharp tactile click
    toggle:   [400,   220],     // confirm tone
    swoosh:   [700,   600],     // page transition
    chime:    [1400,  800],     // success / notification
  },
  volume: 0.35,
  preload: true,
});

// Usage
button.addEventListener('pointerenter', () => ui.play('hover'));
button.addEventListener('click',        () => ui.play('click'));
```

### Why sprites
- One HTTP request, one decode, one buffer in memory
- Sub-frame trigger latency (regular `<audio>` has 30–80ms playback delay on first play)
- Overlapping cues just work — Howl spawns its own voices per call

### File preparation
- Combine all UI sounds in **Audacity** or **Reaper** with silence between them at known offsets.
- Export as **WebM (Opus)** at 96kbps mono + **MP3 fallback** at 128kbps mono.
- Keep total payload under 80KB. UI sound should never block first paint.
- Track offsets in code; double-check by playing each sprite in isolation during dev.

---

## Volume discipline — the difference between premium and amateur

The single most common failure mode is **too loud.** Premium UI sound sits **15–25 dB below dialogue level**. The rule of thumb:

- Hover sounds: **-28 to -32 dB** (just present)
- Click sounds: **-22 to -26 dB** (felt)
- Transition / stings: **-18 to -22 dB** (heard)
- Background ambient: **-30 to -40 dB** (subliminal)

In Howler terms (`volume: 0..1`):
- Hover: `0.15–0.25`
- Click: `0.30–0.40`
- Sting: `0.50–0.60`
- Ambient: `0.10–0.20`

**Always provide a master volume slider in the settings panel**, not just on/off.

---

## Sound vocabulary by aesthetic direction

Sound design follows the same Restraint↔Expression axis as visuals.

### Pole A — Restraint (subtle, physical, "real")
- **Sources**: Foley recordings of paper, wood, fabric, water droplets, soft mallet hits on resonant objects
- **Treatment**: Heavy low-pass filter (cut above 8kHz), slow fade-in/fade-out (5–15ms), reverb wash with long decay
- **Examples that nail this**: Apple OS sounds, Linear UI feedback, Stripe Checkout, Vercel deploy success
- **Pitfall**: too quiet → the user thinks the page is broken. Aim for "barely there but consistent."

### Pole B — Expression (designed, synthetic, vibrant)
- **Sources**: Synthesizer pads, FM clicks, granular textures, vocoded chimes, designed risers
- **Treatment**: Sharp attack, designed decay tail, stereo movement, occasional pitch sweeps
- **Examples**: Active Theory portfolios, Bruno Simon's drivable site, Lusion case studies, gaming/music brand sites
- **Pitfall**: too many cues fire on too many actions → cacophony. Pick 4–6 cues for the entire site.

---

## Tone.js for generative / reactive audio

When the sound needs to *respond* to data (scroll position, mouse position, animation progress, particle density), Howler isn't the right tool — sample playback is fixed-pitch. Use **Tone.js**:

```js
import * as Tone from 'tone';

// pad synth — soft, evolving, suitable for ambient web
const pad = new Tone.PolySynth(Tone.Synth, {
  oscillator: { type: 'sine' },
  envelope: { attack: 1.5, decay: 0.4, sustain: 0.8, release: 4 },
}).toDestination();

// reactive — pitch follows scroll progress
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.body.scrollHeight - innerHeight);
  const midi = 60 + Math.round(p * 24);          // C4 to C6
  pad.triggerAttackRelease(Tone.Frequency(midi, 'midi'), 2);
}, { passive: true });
```

When to use Tone.js:
- Sites where audio is part of the storytelling (slow-evolving pads on a scroll narrative)
- Generative ambient (e.g. Brian Eno-style hero loop)
- Audio that reacts to mouse / pointer / data

When *not* to use Tone.js:
- Simple UI feedback. Use Howler sprites.
- Anything where bundle size matters. Tone.js is ~150KB gzipped.

---

## The audio toggle — UX pattern

Every site with sound needs a persistent, discoverable toggle. The convention:

```html
<button class="audio-toggle" data-audio-on="false" aria-label="Toggle sound">
  <span class="bar" aria-hidden="true"></span>
  <span class="bar" aria-hidden="true"></span>
  <span class="bar" aria-hidden="true"></span>
  <span class="bar" aria-hidden="true"></span>
</button>
```

```css
.audio-toggle { display: flex; gap: 2px; align-items: end; height: 16px; }
.audio-toggle .bar {
  width: 2px;
  background: currentColor;
  animation: audio-bar 1.2s ease-in-out infinite;
}
.audio-toggle .bar:nth-child(1) { height: 30%; animation-delay: 0s; }
.audio-toggle .bar:nth-child(2) { height: 70%; animation-delay: 0.15s; }
.audio-toggle .bar:nth-child(3) { height: 100%; animation-delay: 0.30s; }
.audio-toggle .bar:nth-child(4) { height: 50%; animation-delay: 0.45s; }

.audio-toggle[data-audio-on="false"] .bar { animation: none; height: 30%; }

@keyframes audio-bar { 50% { height: 20%; } }
```

```js
const toggle = document.querySelector('.audio-toggle');
let on = false;
toggle.addEventListener('click', () => {
  on = !on;
  toggle.dataset.audioOn = on;
  Howler.mute(!on);
  localStorage.setItem('audio', on);
});

// honor previous choice
if (localStorage.getItem('audio') === 'true') {
  toggle.click();
}
```

**Always persist the choice.** Re-prompting is hostile. Also persist *off* (do not "remember they said yes" by default — they didn't).

---

## Hard rules

1. **Audio off by default.** Always. No exceptions.
2. **Hover sounds must be optional even when audio is on.** Some users want transition stings but not constant hover ticks.
3. **Mute when the tab is hidden** (`document.visibilitychange`). Critical — leaving sound playing in a background tab is a sin.
4. **Respect `prefers-reduced-motion`** — also disables non-essential audio. Reduced motion users often have audio sensitivity too.
5. **Test on actual speakers.** Headphone-mixed audio sounds vastly different over laptop speakers. Mix and check on both.
6. **Avoid sustained tones above -30 dB.** Anything that drones loudly is fatiguing within 90 seconds.
7. **No alarm-like sounds.** No beeps, klaxons, error squawks. Sound should reassure or delight, never warn.
8. **License correctly.** Freesound.org (CC0 only), Pixabay, or commissioned. Never lift stock sounds without checking the license.
