# 🌸🪷 `zen-acoustic-thoughtboard` under construction 🏗 

**A zero-dependency, offline-first higher-order spatial thought board pairing visual grammars with *Navarasa* pentatonic chimes, Seven-Boundary contemplative audits, and dual-backend edge synthesis.**

`zen-acoustic-thoughtboard` is a calm, standalone creative and analytical environment designed for storage-constrained ARM64/Termux devices and offline workstations (`< 50 KB` core footprint, `0 B` cloud egress). It separates contemplative organization from heavy cloud runtimes and binary-bloated repositories by combining spatial visual grammars, deterministic text expansion, sensory-safe audio synthesis, and ephemeral storage discipline.

---

## 🧩 What This Basic Scaffolding Shows

Even in its initial prototype form, the minimal repository layout (`index.html`, `src/board-grammar.js`, `src/board-audio.js`, `scripts/render_stems.sh`) demonstrates four core architectural patterns:

1. **🎛️ Dual-Backend Edge Audio (`Synth` ↔ `.wav`):** Constrained devices do not have to choose between harsh oscillator buzzers and multi-gigabyte DAWs. The audio router defaults to a zero-storage procedural WebAudio synthesizer (`< 8 KB`) and seamlessly crossfades to pre-rendered `.wav` stems (`FluidSynth` + `SoX`) only when local storage permits.
2. **🔇 Sensory-Safe Acoustic Boundaries:** Sound is **mute-by-default** and strictly bounded by a `680 Hz` low-pass ceiling, preventing shrill harmonic fatigue and ensuring audio acts purely as a calm, non-activating sensory layer.
3. **🎲 Seeded Deterministic Grammar Expansion:** Using a Lehmer/Park-Miller integer PRNG (`(s * 48271n) % 2147483647n`), Tracery-style `#symbol#` templates expand into contemplative prompt cards with 100% replay reproducibility and zero neural weights.
4. **🏛️ Three-Tier Spatial Orientation:** Organizes thoughts into **Canopy** (grounding anchors), **Bridge** (expressive ↔ analytical links), and **Floor** (interactive constellation tiles) without database lock-in.

---

## 🧭 Seven-Boundary Contemplative Audit Framework

To support calm, rigorous audits across software repositories, theoretical preprints, and personal archives without triggering sensory or storage exhaustion, `zen-acoustic-thoughtboard` structures cards across **seven explicit audit boundaries** (extending the `NDH-Meta-Systems` five-boundary model with **Ontological** differentiation and a **Zen** contemplative ground):

| # | Audit Boundary | Core Contemplative Question | Thought Board Representation | Termux Edge Invariant |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Ontological** | *What kind of thing is this artifact—raw witness record, formal rule, or expressive metaphor?* | **Membrane & Altitude Tags** (`A0–A2` Expressive vs. `A5` Grammar vs. `A8` Governance) | Prevents category errors (e.g., mistaking a deterministic template for an autonomous agent). |
| **2** | **Pedagogical** | *Can a tired, neurodivergent, or mobile reader enter this system calmly without decoding dense jargon?* | **Canopy Orientation & Seeded Prompts** (`board-grammar.js` progressive disclosure) | Requires shallow-clone quickstarts (`--depth 1`) and plain-language entry tiles. |
| **3** | **Epistemic** | *Are missing facts, redactions, and contradictions preserved honestly without statistical smoothing?* | **Sealed Adjacency Threads** (Parallel cards with explicit `UNESTABLISHED` markers) | Separates source text from compiled binaries; prohibits hallucinated interpolation. |
| **4** | **Ethical** | *Does this architecture respect human agency, disability access, and hardware inclusion?* | **Mute-by-Default & Braille/ARIA Parity** (`<= 680 Hz` audio, `aria-live="polite"`) | Refuses designs that lock out low-storage ARM64 tablets or force sensory overload. |
| **5** | **Mathematical** | *Are state transitions, ratios, and bounds exact, deterministic, and drift-free?* | **Q16.16 Fixed-Point & Just Intonation** (`FP_OPS = 0`, rational frequency ratios) | Guarantees bit-exact replay across architectures and bounded complexity $O(N)$. |
| **6** | **Computational** | *Does execution stay strictly within local RAM, flash storage, and zero-egress limits?* | **Dual-Audio Router (`Synth` vs. `.wav`)** (Defaults to `< 8 KB` WebAudio on edge) | Enforces `0 B` cloud egress and ephemeral disk safety. |
| **7** | **Zen** | *Does the system honor non-attachment, stillness, and unhurried presence rather than urgency or hoarding?* | **Largo Pacing (`58 BPM`), *Śānta* Stillness & Non-Activation** (`ΔAltitude = 0`) | Zero timers, zero streaks, and ephemeral `Clone -> Seal -> Push -> Purge` non-hoarding on disk. |

---

## 🗺️ Technical & Mathematical Roadmap

### 📐 Phase 1: Fixed-Point Arithmetic & Deterministic PRNG (`Q16.16`)
* **🔢 Zero-Float Envelope & Pitch Math (`FP_OPS = 0`):** Migrate WebAudio gain curves, filter cutoffs, and pan coordinates to `Q16.16` fixed-point integers (`1.0 = 65536`) to eliminate cross-platform floating-point drift on ARM64 vs. x86_64.
* **🌱 SplitMix64 / Lehmer State Hashing:** Upgrade the card expander PRNG to support hierarchical seed derivation (`board_seed ⊕ tile_id`), allowing individual sticky notes to mutate independently without shifting the rest of the board.
* **🧬 Recursive Grammar Modifiers:** Extend `board-grammar.js` with full Tracery-compatible string modifiers (`.capitalize`, `.a`, `.s`, `.ed`) and cycle-detection guards.

### 🎵 Phase 2: *Navarasa* Harmonic Lattice & Psychoacoustic DSP
* **🪷 Complete 9-Thread *Navarasa* Mapping:** Expand the initial 3-note scale (`love`, `joy`, `stillness`) to all nine classical *Rasas* (*Śṛṅgāra* C4 `261.63 Hz` → *Śānta* G5 `783.99 Hz`) mapped to distinct pastel tints and physical-modeling timbres (felt piano, kalimba, marimba, bowed cello, flute harmonics).
* **🌊 Just Intonation & Pentatonic Ratio Matrices:** Replace hardcoded decimal frequencies with exact rational frequency ratios ($1:1, 9:8, 5:4, 3:2, 5:3, 2:1$) computed in integer arithmetic for beat-free harmonic resonance.
* **🎚️ Automated CI Spectral Mastering (`LUFS-I` & `<= 680 Hz`):** Add a headless Python diagnostic script in GitHub Actions to verify that rendered `.wav` stems pass integrated loudness targets (`-18 LUFS`), `120 Hz` low-end mud cuts, and `<= 680 Hz` low-pass roll-offs before publishing release artifacts.

### 🕸️ Phase 3: Spatial Topology, Contemplative Audits & Graph Invariants
* **🏷️ Interactive 7-Boundary Audit Overlay:** Add a toggleable audit checklist mode in `index.html` allowing sticky notes to be tagged across **Ontological, Pedagogical, Epistemic, Ethical, Mathematical, Computational, and Zen** planes, chiming their corresponding *Navarasa* pitch upon resolution.
* **🔗 Interactive Constellation Edges (`SVG` / `Canvas`):** Render non-crossing curved Bezier threads between related notes on the **Floor**, enforcing **sealed adjacency** (notes align harmonically without overwriting each other's text).
* **♿ Non-Visual Teleprinter & Braille Parity:** Add `aria-live="polite"` announcements and Unicode Braille harmonic indicators (`U+2800`–`U+28FF`) so screen-reader users can navigate the spatial board and trigger chimes via keyboard shortcuts.
* **🛡️ Pre-Flight Storage Guard (`scripts/termux_audit.sh`):** Provide a lightweight shell wrapper checking available `/data` blocks before cloning (`>= 250 MB` free space gate) and enforcing ephemeral cleanup.

---

## 📱 Termux Edge Protocol (`Clone -> Seal -> Push -> Purge`)

To protect storage-constrained ARM64 tablets from `/data/data` sandbox exhaustion, operate `zen-acoustic-thoughtboard` as an ephemeral working tree (using **WebAudio Synth mode** and skipping local `.wav` generation):

```bash
# 1. Bounded Shallow Ingress (< 1 MB blob ceiling)
git clone --depth 1 --filter=blob:limit=1m git@github.com:Borealiscodes/zen-acoustic-thoughtboard.git
cd zen-acoustic-thoughtboard

# 2. Launch Zero-Storage Loopback Board (127.0.0.1:8090)
python3 -m http.server 8090 --bind 127.0.0.1 &
SERVER_PID=\$!

# 3. Audit, export signed JSON/HTML snapshot to Downloads/, then stop server
kill \$SERVER_PID

# 4. Seal, Push (if modified), and Purge local working tree & caches
cd ~ && rm -rf ~/zen-acoustic-thoughtboard && pkg clean
```

*(Note: On workstations or GitHub Actions CI with ample storage, run `bash scripts/render_stems.sh` to pre-render `<= 680 Hz` acoustic `.wav` stems via `FluidSynth` + `SoX`.)*

---

## 📜 License & Lineage

* **Code & Grammars:** MIT License  
* **Documentation, Audit Schemas & Preprints:** CC-BY-4.0  
* **Canonical Lineage:** `NDH-Meta-Systems` (`DOI: 10.5281/zenodo.24149283`), `Zen-AI-Design-Architecture`, `Cosmic-Ballet-Traversal`, `tracery-specimen`  
* **Author:** Borealis Serenity Hedling (`Borealiscodes` · ORCID: `0009-0004-7968-5707`)
