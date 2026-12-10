import type { Metadata } from "next";
import Link from "next/link";

// Terms & disclaimer (review meeting, Dec 2026: "you need disclaimers, warranties and indemnities").
// Draft in simple English, written by Claude for Bushra; to be checked by a lawyer before public launch.
export const metadata: Metadata = { title: "Ummah One — Terms & disclaimer" };

const UPDATED = "10 December 2026";

// Shortened from 9 sections to 4 (Bushra, 10 Dec 2026).
const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "1. Information only",
    p: [
      "Ummah One is a free travel guide for Muslim travellers. It is information only, not professional, legal, medical, religious or financial advice.",
      "Opening times, prices, rules and places can change. Always check official sources and travel advice before you go.",
    ],
  },
  {
    h: "2. Halal food, universities and chatbot answers",
    p: [
      "We list food we believe is halal, but we do not certify restaurants. Confirm the halal status with each restaurant.",
      "University lists are not a ranking or proof of accreditation. Chatbot answers are made by a computer program and can contain mistakes.",
    ],
  },
  {
    h: "3. Your ratings and comments",
    p: ["Only the Ummah One team reads them, to improve the guide. Please don't include personal details."],
  },
  {
    h: "4. Our responsibility",
    p: [
      "Ummah One is provided free and “as is”. As far as the law allows, we are not responsible for any loss, cost or harm from using it, or for the content of other websites we link to. We may update these terms; the date above shows the latest version.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="terms-page">
      <Link href="/" className="terms-back">← Ummah One</Link>
      <h1>Terms &amp; disclaimer</h1>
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
