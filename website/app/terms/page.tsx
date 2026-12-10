import type { Metadata } from "next";
import Link from "next/link";

// Terms & disclaimer (review meeting, Dec 2026: "you need disclaimers, warranties and indemnities").
// Draft in simple English, written by Claude for Bushra; to be checked by a lawyer before public launch.
export const metadata: Metadata = { title: "Ummah One — Terms & disclaimer" };

const UPDATED = "10 December 2026";

// Bushra's own text (10 Dec 2026, second version), used word for word.
const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "1. Information only",
    p: ["Ummah One is a free travel guide, not professional advice. Information, prices, opening hours and regulations may change. Always verify with official sources."],
  },
  {
    h: "2. Accuracy and AI",
    p: ["We aim to provide reliable information but cannot guarantee its accuracy. Halal recommendations are not certifications, university listings are not endorsements or proof of accreditation, and AI-generated answers may contain errors."],
  },
  {
    h: "3. Privacy and feedback",
    p: ["Your feedback may be used to improve Ummah One. Please avoid sharing sensitive personal information."],
  },
  {
    h: "4. Limitation of liability",
    p: ["Ummah One is provided free and “as is”. To the extent permitted by law, we are not liable for any loss or harm arising from its use or reliance on its content. Nothing in these terms limits your statutory rights."],
  },
  {
    h: "5. Updates",
    p: ["We may update these terms periodically."],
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
