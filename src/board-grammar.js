// src/board-grammar.js
export function expandCard(seed, dict) {
  let s = BigInt(seed);
  const pick = (arr) => arr[Number((s = (s * 48271n) % 2147483647n) % BigInt(arr.length))];
  return dict.root.replace(/#(\w+)#/g, (_, k) => pick(dict[k] || [k]));
}
