import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { DEFAULT_INDEX_PATH } from "../rag/store";
import { ADMIN_COOKIE, adminToken } from "./admin-auth";

// Route-level checks. The paths tested here return before any write, so nothing is saved to .data/.
// The chat model is pointed at a closed port: the "place" event is sent before the model is called.
process.env.OLLAMA_URL = "http://127.0.0.1:9";
const PW = "route-test-password-123";
const hasIndex = existsSync(DEFAULT_INDEX_PATH);
const post = (body: unknown, cookie?: string) =>
  new Request("http://x/api", { method: "POST", headers: { "Content-Type": "application/json", ...(cookie ? { cookie } : {}) }, body: JSON.stringify(body) });

test("place-rating route: 400 for not visited, unknown city, bad label, null body", { skip: !hasIndex && "run npm run ingest first" }, async () => {
  const { POST } = await import("../../app/api/place-rating/route");
  const base = { deviceId: "routetest0001", city: "Konya", label: "enjoyable", visited: true };
  assert.equal((await POST(post({ ...base, visited: false }))).status, 400);
  assert.equal((await POST(post({ ...base, city: "Paris" }))).status, 400);
  assert.equal((await POST(post({ ...base, label: "great" }))).status, 400);
  assert.equal((await POST(post(null))).status, 400);
});

test("admin routes: 503 without a password, 401 without a valid cookie, login cookie accepted", async () => {
  const label = await import("../../app/api/admin/label/route");
  const summary = await import("../../app/api/admin/summary/route");
  const login = await import("../../app/api/admin/login/route");
  process.env.ADMIN_PASSWORD = "";
  assert.equal((await summary.GET(new Request("http://x"))).status, 503);
  assert.equal((await label.POST(post({ city: "Konya", label: "boring" }))).status, 503);
  process.env.ADMIN_PASSWORD = PW;
  assert.equal((await summary.GET(new Request("http://x"))).status, 401);
  assert.equal((await label.POST(post({ city: "Konya", label: "boring" }))).status, 401);
  assert.equal((await label.POST(post({ city: "Konya", label: "boring" }, `${ADMIN_COOKIE}=${adminToken("wrong-password-xyz")}`))).status, 401);
  assert.equal((await login.POST(post({ password: "nope" }))).status, 401);
  assert.equal((await login.POST(post(null))).status, 401);
  const res = await login.POST(post({ password: PW }));
  assert.equal(res.status, 200);
  const cookie = res.headers.get("set-cookie")!.split(";")[0];
  assert.match(res.headers.get("set-cookie")!, /HttpOnly/);
  // A valid cookie gets past the gate: an unknown city is then a 400, not a 401.
  if (hasIndex) assert.equal((await label.POST(post({ city: "Paris", label: "boring" }, cookie))).status, 400);
  process.env.ADMIN_PASSWORD = "";
});

async function events(res: Response) {
  return (await res.text()).split("\n").filter(Boolean).map((l) => JSON.parse(l) as { type: string; city?: string; label?: string | null; text?: string; sources?: unknown[] });
}

// The model is on a closed port, so any question that reaches it ends with an "error" event.
// A fixed reply has a "text" event, no sources and no error: the model was never asked.
test("chat route: blocked places and music in Saudi Arabia, Qatar, Kuwait get fixed replies without the model", { skip: !hasIndex && "run npm run ingest first" }, async () => {
  const { POST } = await import("../../app/api/chat/route");
  const ask = async (q: string) => events(await POST(post({ messages: [{ role: "user", content: q }], lang: "auto" })));
  const fixed = async (q: string, re: RegExp) => {
    const ev = await ask(q);
    assert.equal(ev.some((e) => e.type === "error"), false, `${q}: model was called`);
    assert.deepEqual(ev.find((e) => e.type === "sources")?.sources, [], q);
    assert.match(ev.filter((e) => e.type === "text").map((e) => e.text).join(""), re, q);
  };
  const toModel = async (q: string) => assert.equal((await ask(q)).some((e) => e.type === "error"), true, `${q}: should reach the model`);

  await fixed("Tell me about Lahore", /does not cover Lahore/);
  await fixed("Is Grozny safe?", /does not cover Grozny/);
  await fixed("أريد زيارة أربيل", /لا يغطي/);
  await fixed("What music can I enjoy in Riyadh?", /does not cover music/);
  await fixed("Concerts in Doha", /does not cover music/);
  await fixed("Music in Saudi", /does not cover music/);
  await fixed("ما هي الموسيقى في الكويت؟", /الموسيقى/);
  await toModel("What should I do in Riyadh?");
  await toModel("Where can I buy oud in Doha?");
  await toModel("Music in Istanbul");

  // Follow-up with no place: the earlier user message decides.
  const followUp = async (first: string) =>
    events(await POST(post({ messages: [{ role: "user", content: first }, { role: "assistant", content: "..." }, { role: "user", content: "Is there any music there?" }], lang: "en" })));
  assert.match((await followUp("Tell me about Jeddah")).find((e) => e.type === "text")?.text ?? "", /does not cover music/);
  assert.equal((await followUp("Tell me about Bursa")).some((e) => e.type === "error"), true);
  assert.match((await followUp("Tell me about Lahore")).find((e) => e.type === "text")?.text ?? "", /does not cover Lahore/);
});

test("chat route: \"Tell me about Dubai\" gets the folded city overview from the data, not the model", { skip: !hasIndex && "run npm run ingest first" }, async () => {
  const { POST } = await import("../../app/api/chat/route");
  const ev = await events(await POST(post({ messages: [{ role: "user", content: "Tell me about Dubai, UAE" }], lang: "en" })));
  assert.equal(ev.some((e) => e.type === "error"), false, "model was called");
  assert.ok(ev.some((e) => e.type === "fold"));
  assert.ok(ev.some((e) => e.type === "place"));
  const text = ev.filter((e) => e.type === "text").map((e) => e.text).join("");
  for (const h of ["## Places to visit", "## Food", "## Shopping", "## Vibe"]) assert.ok(text.includes(h), h);
  assert.match(text, /Burj Khalifa — Observation decks/);
  assert.match(text, /Turkish — Pide/);
  assert.match(text, /Tranquility & Peace 5\/10 · Healing 6\/10/);
  assert.doesNotMatch(text, /tiramisu|mapo tofu/i);
  // Food guide (26 Nov 2026): every city has a Food section with where to eat and a tip; horse meat and kymyz stay out.
  const kaz = (await events(await POST(post({ messages: [{ role: "user", content: "Tell me about Astana" }], lang: "en" })))).filter((e) => e.type === "text").map((e) => e.text).join("");
  assert.match(kaz, /## Food\n\n- Beshbarmak/);
  assert.match(kaz, /\*\*Where to eat:\*\* Navat/);
  assert.match(kaz, /\*\*Tip:\*\*/);
  assert.doesNotMatch(kaz, /kazy|horse|kymyz/i);
  // Jakarta and Algeria (27 Nov 2026): checked on the overview code directly (the chat route has a rate limit).
  const { cityGuides } = await import("../guide-check/content");
  const { cityOverview } = await import("../guide-check/overview");
  const ov = (c: string) => cityOverview(cityGuides().find((g) => g.city === c)!);
  assert.match(ov("Jakarta"), /Istiqlal Masjid[\s\S]*## Food\n\n- Soto Betawi/);
  assert.match(ov("Oran"), /## Food\n\n- Karantika/);
  assert.match(ov("Constantine"), /Sidi M'Cid[\s\S]*## Vibe/);
  assert.match(ov("Algiers"), /\*\*Where to eat:\*\* Dar Lahlou/);
  // Universities under each city (University Directory PDF, 2 Dec 2026). Khiva has none: a note instead of a list.
  assert.match(ov("Konya"), /## Universities\n\n- Selçuk University[\s\S]*## Vibe/);
  assert.match(ov("Khiva"), /## Universities\n\nThere is no major university in Khiva itself/);
  assert.equal(cityGuides().filter((g) => g.universities.length).length, 75);
  assert.match(ov("Jakarta"), /## Universities\n\n- Universitas Indonesia/);
  // Masjids (10 Dec 2026): a section after Places to visit, only where the guide lists masjids.
  assert.match(ov("Tangier"), /## Places to visit[\s\S]*## Masjids\n\n- Grand Masjid of Tangier[\s\S]*## Food/);
  assert.match(ov("Marrakesh"), /- Masjid Aicha: a new masjid/);
  assert.doesNotMatch(ov("Dubai"), /## Masjids/);
  // University websites (Website Directory PDF, 4 Dec 2026). Without a site: the name only (10 Dec 2026).
  assert.match(ov("Dubai"), /- American University in Dubai — website: aud\.edu\n/);
  assert.match(ov("Jakarta"), /BINUS University — website: binus\.ac\.id/);
  assert.match(ov("Tunis"), /Ez-Zitouna University — website: uz\.rnu\.tn/);
  assert.match(ov("Hurghada"), /- Hurghada University \(developing public university\)\n/);
  assert.doesNotMatch(ov("Hurghada"), /website: to verify/);
  const all = cityGuides().flatMap((g) => g.universities.map((u, i) => [u, g.uniSites[i]]));
  assert.equal(all.length, 383);
  assert.equal(all.filter(([, s]) => s).length, 378);
  // Review meetings (Dec 2026): halal note under every Food section; Doha additions; two Dubai universities.
  assert.match(ov("Dubai"), /\*\*Halal note:\*\* We list halal options/);
  assert.match(ov("Doha"), /Crystal Walk on Gewan Island[\s\S]*Lusail International Circuit/);
  assert.match(ov("Doha"), /founded Qatar Foundation in 1995/);
  assert.match(ov("Dubai"), /De Montfort University Dubai \(Dubai Internet City\) — website: www\.dmu\.ac\.uk\/dubai/);
  assert.ok(all.every(([u]) => !u.includes("website:")));
  // Arabic, or a question about one part, still goes to the model.
  assert.equal((await events(await POST(post({ messages: [{ role: "user", content: "Tell me about Dubai" }], lang: "ar" })))).some((e) => e.type === "fold"), false);
  assert.equal((await events(await POST(post({ messages: [{ role: "user", content: "Where can I ski in Dubai?" }], lang: "en" })))).some((e) => e.type === "fold"), false);
});

test("chat route: place event only for one travel city", { skip: !hasIndex && "run npm run ingest first" }, async () => {
  const { POST } = await import("../../app/api/chat/route");
  const ask = (q: string) => POST(post({ messages: [{ role: "user", content: q }], lang: "en" }));
  const one = (await events(await ask("Tell me about Konya"))).filter((e) => e.type === "place");
  assert.equal(one.length, 1);
  assert.equal(one[0].city, "Konya");
  assert.equal((await events(await ask("Compare Bodrum and Marmaris"))).filter((e) => e.type === "place").length, 0);
  assert.equal((await events(await ask("Which places are most enjoyable?"))).filter((e) => e.type === "place").length, 0);
});
