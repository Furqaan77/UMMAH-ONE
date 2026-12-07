// Read aloud on phones (Dec 2026): mobile browsers stop or skip one long utterance,
// so answers are read as short pieces, one after another.

/** Split text into pieces of about `max` characters, at sentence ends (then commas) where possible. */
export function speechPieces(text: string, max = 180): string[] {
  const out: string[] = [];
  let cur = "";
  for (const s of text.match(/[^.!?؟]+[.!?؟]*\s*/g) ?? [text]) {
    for (const part of s.length > max ? s.split(/(?<=[,،;])\s*/) : [s]) {
      if (cur && (cur + part).length > max) {
        out.push(cur.trim());
        cur = "";
      }
      cur += part + (s.length > max ? " " : "");
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out.filter(Boolean);
}
