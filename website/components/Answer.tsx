import { Fragment, type ReactNode } from "react";

// Tiny, safe renderer: paragraphs, "- " bullets, "1. " lists, **bold**. No HTML injection.
// fold: "## " sections become closed headings that open on click (city overview, 25 Nov 2026).

// University websites (4 Dec 2026) become links that open in a new tab, in two forms:
// "website: aud.edu" (our data) and "[ku.edu.tr](http://ku.edu.tr)" (the model sometimes writes Markdown links).
// Only a plain domain with an optional path is linked, always as https; anything else stays text.
const DOMAIN = String.raw`[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(?:\/[\w/-]*)?`;
const SITE = new RegExp(String.raw`\[([^\]\n]{1,120})\]\((?:https?:\/\/)?(${DOMAIN})\/?\)|(website:\s*)(${DOMAIN})`, "gi");

function links(text: string, key: number) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(SITE)) {
    const md = m[2] !== undefined;
    const start = md ? m.index! : m.index! + m[3].length;
    const domain = md ? m[2] : m[4];
    const label = md ? m[1] : m[4];
    out.push(text.slice(last, start));
    out.push(<a key={start} href={`https://${domain}`} target="_blank" rel="noopener noreferrer">{label}</a>);
    last = m.index! + m[0].length;
  }
  out.push(text.slice(last));
  return <Fragment key={key}>{out}</Fragment>;
}

function inline(text: string) {
  // "**Website**: ku.edu.tr" → "Website: ku.edu.tr", so the bare-domain form still links.
  const parts = text.replace(/\*\*(websites?)\*\*:/gi, "$1:").split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") && p.length > 4 ? <strong key={i}>{p.slice(2, -2)}</strong> : links(p, i),
  );
}

export default function Answer({ text, fold }: { text: string; fold?: boolean }) {
  const clean = text.replace(/\r/g, "");
  if (fold) {
    // Split at "## " headings: the part before the first heading and the last plain paragraph stay open.
    const parts = clean.split(/\n(?=## )/);
    const head = parts[0].startsWith("## ") ? "" : parts.shift()!;
    const sections = parts.map((p) => {
      const [first, ...rest] = p.split("\n");
      return { title: first.replace(/^##\s+/, ""), body: rest.join("\n").trim() };
    });
    // A trailing plain paragraph after the last list belongs outside the fold.
    const last = sections[sections.length - 1];
    let tail = "";
    if (last) {
      const m = /\n{2,}([^\n-][^\n]*)$/.exec(last.body);
      if (m) {
        tail = m[1];
        last.body = last.body.slice(0, m.index);
      }
    }
    return (
      <>
        {head && <Blocks text={head} />}
        {sections.map((s, i) => (
          <details key={i} className="fold">
            <summary>{s.title}</summary>
            <Blocks text={s.body} />
          </details>
        ))}
        {tail && <Blocks text={tail} />}
      </>
    );
  }
  return <Blocks text={clean} />;
}

function Blocks({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim() !== "");
        if (lines.length === 0) return null;
        const isBullets = lines.every((l) => /^\s*[-*•]\s+/.test(l));
        const isNumbered = lines.every((l) => /^\s*\d+[.)]\s+/.test(l));
        if (isBullets)
          return (
            <ul key={bi}>
              {lines.map((l, i) => <li key={i}>{inline(l.replace(/^\s*[-*•]\s+/, ""))}</li>)}
            </ul>
          );
        if (isNumbered)
          return (
            <ol key={bi}>
              {lines.map((l, i) => <li key={i}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""))}</li>)}
            </ol>
          );
        const heading = lines.length === 1 && /^#{1,4}\s+/.test(lines[0]);
        if (heading) return <h3 key={bi}>{inline(lines[0].replace(/^#{1,4}\s+/, ""))}</h3>;
        return (
          <p key={bi}>
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {inline(l)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
