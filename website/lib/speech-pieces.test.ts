import { test } from "node:test";
import assert from "node:assert/strict";
import { speechPieces } from "./speech-pieces";

test("long answers are split into short pieces at sentence ends, and no text is lost", () => {
  const text = Array.from({ length: 20 }, (_, i) => `Sentence number ${i} is about Bodrum Castle.`).join(" ");
  const p = speechPieces(text);
  assert.ok(p.length > 1);
  assert.ok(p.every((x) => x.length <= 180));
  assert.equal(p.join(" ").replace(/\s+/g, " "), text);
});

test("a very long sentence is split at commas; Arabic question marks count as sentence ends", () => {
  const long = Array.from({ length: 30 }, (_, i) => `item ${i}`).join(", ") + ".";
  assert.ok(speechPieces(long).length > 1);
  assert.deepEqual(speechPieces("ما هذا؟ هذا مسجد."), ["ما هذا؟ هذا مسجد."]);
  assert.deepEqual(speechPieces(""), []);
});
