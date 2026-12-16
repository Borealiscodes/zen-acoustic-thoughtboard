import test from "node:test";
import assert from "node:assert/strict";
import { NAVARASA_THREADS, clampSafeHz, BoardAudioRouter } from "../src/board-audio.js";
import { expandCard } from "../src/board-grammar.js";

test("Audio safety: all 9 Navarasa frequencies clamp strictly <= 680 Hz", () => {
  assert.equal(NAVARASA_THREADS.length, 9);
  for (const t of NAVARASA_THREADS) {
    const safe = clampSafeHz(t.hz);
    assert.ok(safe >= 110 && safe <= 680);
  }
  assert.equal(clampSafeHz(783.99), 680);
});

test("Audio governance: router initializes strictly muted", async () => {
  const router = new BoardAudioRouter();
  assert.equal(router.muted, true);
  const res = await router.triggerRasa("shanta");
  assert.equal(res.played, false);
});

test("Grammar determinism: identical seeds produce identical cards", () => {
  assert.equal(expandCard(42), expandCard(42));
  assert.notEqual(expandCard(42), expandCard(43));
});
