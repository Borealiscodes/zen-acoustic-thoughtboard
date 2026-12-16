# Empirical Audit of `zen-acoustic-thoughtboard` (v0.1.0): Interface Weaknesses, Accessibility Gaps, and Split-Screen Thread Tracking

**Author:** Borealis Serenity Hedling (ORCID: 0009-0004-7968-5707)  
**Date:** December 16, 2026  
**Target Repository:** `Borealiscodes/zen-acoustic-thoughtboard` (`v0.1.0` $\to$ `v0.2.0`)  
**Test Environment:** ARM64 Android Tablet (`Termux` / `127.0.0.1:8090` · `0 B` Cloud Egress)  
**License:** CC-BY-4.0 / MIT  

---

## Abstract

A single live loopback test (`127.0.0.1:8090`) of `zen-acoustic-thoughtboard` (`v0.1.0`) confirmed that zero-dependency Lehmer grammar expansion, mute-by-default WebAudio synthesis (`<= 680 Hz`), HTML5 Bezier constellation rendering, 7-Boundary card tagging, and `0 B` egress JSON export execute reliably on storage-constrained ARM64 hardware. However, inspecting the live tablet session and exported snapshot (`zen-acoustic-thoughtboard-v1`) exposes five structural weaknesses: (1) an inaccessible, pointer-only HTML5 `<canvas>`; (2) harmonic interval compression near the `680 Hz` ceiling; (3) vertical scroll displacement during 7-Boundary audits; (4) the absence of an aggregate thread-coverage tracker; and (5) text-heavy onboarding. This preprint specifies the `v0.2.0` remediation plan introducing a **split-screen audit mode**, an **overall thread tracker**, and **interactive guide canvases**.

---

## 1. What the `v0.1.0` Port Test Validated

Testing commit `7f394a5` on a mobile browser over local loopback verified four core invariants:
1. **Deterministic Seeded Expansion & Custom Entry:** Both seed-expanded cards (e.g., Seed `256` expanding under the Sanctuary grammar) and manual entries (`"Hello world"`) rendered cleanly and exported to structured JSON (`zen-acoustic-thoughtboard-v1`).
2. **Audio Safety & Unlock Governance:** The synthesizer remained strictly muted on load, unlocked cleanly on user gesture, and clamped output frequencies at `<= 680 Hz` (explicitly capping *Śānta* from `783.99 Hz` to `680 Hz`).
3. **Interactive Constellation Mapping:** Tapping nodes (`#42 Śṛṅgāra`, `#108 Karuṇa`, `#256 Śānta`) on the HTML5 canvas triggered their corresponding chimes and updated the `aria-live` teleprinter status.
4. **Toggleable 7-Boundary Audit Tags:** Enabling `7-Boundary Audit: On` revealed per-card boundary buttons (*Ontological* through *Zen*) without cluttering the default view.

---

## 2. Five Weaknesses Exposed by the Live Tablet Session

### 2.1 Pointer-Only Canvas (Screen-Reader & Keyboard Blind Spot)
While the text controls use semantic `<button>` elements and an `aria-live="polite"` status line, the `<canvas>` constellation relies entirely on mouse/touch `(x, y)` hit-testing (`canvas.onclick`). Keyboard-only and screen-reader users cannot tab through canvas nodes, inspect Bezier connections, or trigger spatial chimes from the canvas.

### 2.2 Vertical Scroll Displacement During Audits
In `v0.1.0`, toggling `7-Boundary Audit: On` expands the height of every card in the bottom grid. On a tablet viewport, scrolling down to tag cards pushes the constellation canvas and top controls off-screen—breaking visual continuity between the spatial map and the audit tags.

### 2.3 Missing Aggregate Thread & Boundary Rollup
The exported JSON records `boundaries` and `rasa` per card, but the UI provides no global summary. During an audit, a researcher cannot tell at a glance which of the seven boundaries or nine *Navarasa* threads are over-represented or completely unaddressed (`count = 0`).

### 2.4 Upper-Register Interval Compression (`659.25 Hz` vs. `680 Hz`)
Clamping *Śānta* (`783.99 Hz`) down to `SAFETY_HZ = 680` places it only `20.75 Hz` (~53 cents, a narrow quarter-tone) above *Adbhuta* (`659.25 Hz`), creating mild acoustic beating rather than a clean C-major pentatonic fifth.

### 2.5 Text-Heavy Onboarding
Explaining the three-tier spatial hierarchy (**Canopy / Bridge / Floor**) and seven audit boundaries via a dense paragraph in the Canopy box increases cognitive load for tired or neurodivergent readers.

---

## 3. `v0.2.0` Architectural Upgrades

### 3.1 Split-Screen Mode & Overall Thread Tracker
When **7-Boundary Audit: On** (or a dedicated **Split View** toggle) is active, the layout shifts into a two-pane split screen:
* **Left / Pinned Pane (Spatial & Aggregate View):** Keeps the HTML5 canvas pinned alongside a compact **Overall Thread Tracker** displaying live counts for all **7 Boundaries** (*Ontological* $\to$ *Zen*) and **9 *Rasas***. Tapping any boundary or *Rasa* in the tracker highlights matching nodes on the canvas and filters the card list.
* **Right / Scrollable Pane (Card Composer & Audit Stream):** Holds the seed composer and individual cards so the operator can tag boundaries while watching the constellation and aggregate coverage update live.

### 3.2 Interactive Guide Canvases
Instead of relying solely on text instructions, the `<canvas>` viewport gains a three-tab mode switcher:
1. **Constellation View:** The live interactive node-and-Bezier graph of active thought tiles.
2. **Guide Canvas 1 — Spatial Altitude & Membrane Map:** A visual diagram illustrating how **Canopy** (`ΔAltitude = 0`), **Bridge** (seeded grammar), and **Floor** (ephemeral tiles) isolate expressive reflection from external search sidecars.
3. **Guide Canvas 2 — 7-Boundary & *Navarasa* Lattice:** An interactive visual legend mapping each of the seven audit boundaries to its pastel tint, *Rasa* timbre, and Just Intonation frequency.

### 3.3 Full Canvas Accessibility & Rational Pitch Scaling
* **Shadow DOM / Keyboard Parity:** Mirror every canvas node as a focusable button inside a visually hidden `<div role="region" aria-label="Constellation Nodes">` synchronized with the canvas, enabling `Tab` / `Enter` / `Arrow` navigation and full screen-reader narration.
* **Sub-680 Hz Pentatonic Tuning:** Shift the 9-thread C-major pentatonic scale down one octave (`C3 = 130.81 Hz` $\to$ `G4 = 392.00 Hz`) or use rational Just Intonation ratios inside `[130 Hz, 660 Hz]` so all nine tones remain strictly below `680 Hz` without interval compression.

---

## 4. Implementation Sequence (`v0.1.0` $\to$ `v0.2.0`)

1. **Deposit Preprint:** Save this document to `zen-acoustic-thoughtboard/preprints/Preprint-01-v01-Audit-And-Accessibility-Roadmap.md`.
2. **Retune `src/board-audio.js`:** Shift the 9-*Rasa* frequency table cleanly into `[130.81 Hz, 659.25 Hz]` so every interval stays pure below `680 Hz` without hard-clipping *Śānta*.
3. **Upgrade `index.html` (`v0.2.0`):** Add the **Split-Screen Toggle**, **Overall Thread Tracker**, **Guide Canvases** (`Constellation` / `Altitude Map` / `7-Boundary Lattice`), and keyboard-accessible canvas shadow nodes while keeping total repository size `< 50 KB`.
