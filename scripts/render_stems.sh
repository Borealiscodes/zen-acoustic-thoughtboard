#!/usr/bin/env bash
mkdir -p audio/stems
# Render MIDI stems via FluidSynth and apply a 680 Hz low-pass filter with SoX
fluidsynth -ni soundfont.sf2 note.mid -F raw.wav -r 44100
sox raw.wav audio/stems/chime.wav lowpass 680 norm -3
