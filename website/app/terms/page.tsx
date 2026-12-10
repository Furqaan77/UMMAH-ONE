import type { Metadata } from "next";
import Link from "next/link";

// Terms & disclaimer (review meeting, Dec 2026: "you need disclaimers, warranties and indemnities").
// Draft in simple English, written by Claude for Bushra; to be checked by a lawyer before public launch.
export const metadata: Metadata = { title: "Ummah One — Terms & disclaimer" };

const UPDATED = "10 December 2026";

// Bushra's own text (10 Dec 2026, final: the 3-point version), used word for word.
const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "1. Information only",
    p: ["Ummah One is a free travel guide, not professional advice. Details (prices, hours, rules) can change — always verify with official sources."],
  },
  {
    h: "2. No guarantee of accuracy",
    p: ["We do not take responsibility for the accuracy or correctness of any information, including halal listings, universities, or chatbot answers. AI does make mistakes."],
  },
  {
    h: "3. Use at your own risk",
    p: ['Provided free and "as is". We are not liable for any loss or harm from using it. Do your own research before relying on anything here.'],
  },
];

export default function TermsPage() {
  return (
    <main className="terms-page">
      <Link href="/" className="terms-back">← Ummah One</Link>
      <h1>Terms &amp; Disclaimer</h1>
      <p className="terms-date">Last updated: {UPDATED}</p>
      {SECTIONS.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
