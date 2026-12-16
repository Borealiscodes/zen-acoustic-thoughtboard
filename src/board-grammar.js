export const DEFAULT_GRAMMAR = {
  origin: ["#canopy# — #bridge# (#rasa#)"],
  canopy: ["All series share one sanctuary", "Stillness precedes synthesis", "Non-attachment on disk and screen"],
  bridge: ["Check #boundary# alignment before exporting", "Keep #artifact# distinct from runtime rules", "Honor #pace# cadence without urgency"],
  boundary: ["Ontological", "Pedagogical", "Epistemic", "Ethical", "Mathematical", "Computational", "Zen"],
  artifact: ["witness records", "visual grammars", "seed templates"],
  pace: ["Largo 58 BPM", "unhurried", "reversible"],
  rasa: ["Śṛṅgāra", "Hāsya", "Raudra", "Karuṇa", "Bībhatsa", "Bhaya", "Vīra", "Adbhuta", "Śānta"]
};

export function expandCard(seed = 1, grammar = DEFAULT_GRAMMAR, startSymbol = "origin") {
  let s = BigInt(seed) % 2147483647n;
  if (s <= 0n) s = 1n;
  const pick = (arr) => {
    s = (s * 48271n) % 2147483647n;
    return arr[Number(s % BigInt(arr.length))];
  };
  let text = pick(grammar[startSymbol] || [startSymbol]);
  let depth = 0;
  while (/#([a-zA-Z0-9_]+)#/.test(text) && depth < 12) {
    text = text.replace(/#([a-zA-Z0-9_]+)#/g, (_, key) => {
      const options = grammar[key];
      return Array.isArray(options) && options.length ? pick(options) : key;
    });
    depth++;
  }
  return text;
}
