import type { Metadata } from "next";
import Link from "next/link";

// Terms & disclaimer (review meeting, Dec 2026: "you need disclaimers, warranties and indemnities").
// Draft in simple English, written by Claude for Bushra; to be checked by a lawyer before public launch.
export const metadata: Metadata = { title: "Ummah One — Terms & disclaimer" };

const UPDATED = "6 December 2026";

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "1. What Ummah One is",
    p: [
      "Ummah One is a free travel guide for Muslim travellers. It gives general information about cities, places to visit, food, shopping, universities and how easy places are to reach.",
      "It is information only. It is not professional, legal, medical, religious or financial advice.",
    ],
  },
  {
    h: "2. Information can change",
    p: [
      "We check our information carefully. It is correct to the best of our knowledge when we publish it, but opening times, prices, rules and places can change.",
      "Always check official sources and official travel advice before you go.",
    ],
  },
  {
    h: "3. Halal food",
    p: [
      "We only list food that we believe is halal, as checked when we published it. We do not certify restaurants, and menus and suppliers can change.",
      "Please confirm the menu and halal status with each restaurant before you order.",
    ],
  },
  {
    h: "4. Universities",
    p: [
      "University lists and website links are for information only. They are not a ranking and not proof of accreditation. Check programmes, fees and accreditation with the university itself.",
    ],
  },
  {
    h: "5. Chatbot answers",
    p: [
      "Answers are created by a computer program from the Ummah One guide. They can contain mistakes. Do not rely on them alone for important decisions.",
    ],
  },
  {
    h: "6. Ratings and comments",
    p: [
      "Ratings, comments and survey answers you send are read only by the Ummah One team and are used to improve the guide. Please don't include personal details. We may choose not to use a rating or comment.",
    ],
  },
  {
    h: "7. Other websites",
    p: ["Links to other websites are for your convenience. We are not responsible for their content."],
  },
  {
    h: "8. Our responsibility",
    p: [
      "Ummah One is provided free and “as is”. As far as the law allows, Ummah One and its team are not responsible for any loss, cost or harm that comes from using this information.",
    ],
  },
  {
    h: "9. Changes to these terms",
    p: ["We may update these terms. The date at the top shows the latest version."],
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
