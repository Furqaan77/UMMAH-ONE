# Work Log: Ummah One

Newest first. Each entry: what was done, the decisions taken (and by whom), and where it lives. Add a new entry at the top after each work session, on either machine.

---

## 10 Dec 2026 (Windows PC)

**Terms page: back to Bushra's 3-point text (Bushra: "use this instead")**
- `app/terms/page.tsx`: Information only; No guarantee of accuracy; Use at your own risk, word for word. Replaces the 5-point version merged earlier today.

**Universities without a website: name only (Bushra: "just add the university name not any link")**
- Hurghada University, ISET Djerba, ISSAT Sousse, Government Medical College Kozhikode and Government College of Education (Lakshadweep) now show just the name, without "website: to verify" (`universities.md`, `lib/guide-check/overview.ts`). Tests 107/107, eval 99/99.

**Terms page: Bushra's own text (Bushra: "use these terms and disclaimer")**
- `app/terms/page.tsx` now has her 5 points word for word: Information only; Accuracy and AI; Privacy and feedback; Limitation of liability ("to the extent permitted by law", statutory rights kept); Updates. Heading "Terms & Disclaimer". (A 3-point version came first; she replaced it with this one.) Still to be checked by a lawyer before public launch.

**Vibe labels renamed (Bushra: "rename those"; from the 6 Dec review meeting)**
- "Busy & Loud" → "Lively"; "Too Much Tourism" → "Popular with Tourists". All 78 cities in `ALL-81-CITIES.md` and the region ratings summary in `lib/rag/derive.ts`. Scores unchanged. Tests 107/107, eval 99/99.

**Terms page shortened (Bushra: "yes do it")**
- `app/terms/page.tsx`: 9 sections → 4 (Information only; Halal food, universities and chatbot answers; Your ratings and comments; Our responsibility). Same points, fewer words. Still a draft for a lawyer to check before public launch.
- Places list (Bushra: "make sure that country and cities don't look similar"): each country is now a solid green bar with white bold capitals that stays at the top while you scroll its cities; cities are indented, normal weight, with a small grey dot. Works in Arabic too (logical padding).
- Fix: picking a city still ended at the bottom of the answer (Bushra's screenshot, Konya). Cause: the city overview arrives at once, so the one-time scroll to the top was undone when the answer finished. Now the question stays pinned under the header until the visitor scrolls, taps ↓ or asks again. Checked in headless Chrome (wide and phone; Konya, Bodrum, Tangier): the question sits at the top each time.

**Jeddah tips published; Masjid Aicha (Bushra: "jeddah is done", "use masjid aicha")**
- All 51 Jeddah review items are approved. 10 tips added to `traveller-tips.md`: the 7 held back on 7 Dec (Al-Balad, Souq Al Alawi, Floating Mosque, King Fahd Fountain, Yacht Club, Red Sea Mall, Al Shallal) and 3 new ones (Al Tayebat, Silver Sands Beach, Durrat Al-Arus).
- Reviewer scores applied, as decided on 7 Dec: Al Tayebat 8.2 → 8.8, Silver Sands 7.3 → 8.3 (both "easy"). Durrat Al-Arus stays 6.2 (the reviewer said it is fair for sightseeing; 8.0 was for a resort stay).
- Not used: a tester note "Loved that place lives in the heart" (no tip in it).
- Marrakesh: "Mosquée Aïcha (Aisha Masjid)" renamed to "Masjid Aicha".
- Bushra: Hyderabad approvals stay as they are; ngrok setup unchanged.
- Checks: tests 107/107, eval 99/99, 894 chunks.

**Cities, masjids and screen changes (Bushra, 10 Dec 2026)**
- **Removed Fethiye, Pamukkale and Alanya** from all chatbot data (Bushra: "remove these places from the chatbot"). 81 → 78 cities, 387 → 383 universities. Their eval questions, Arabic names and test uses were removed or replaced (Marmaris). The data file keeps its name `ALL-81-CITIES.md` (renaming would change chunk ids); its heading now says 78 Cities.
- **Masjids:** new "### Masjids in X" lists for Marrakesh, Essaouira, Tangier and Koh Lanta. City overviews show a "Masjids" section after Places to visit, only where a list exists (`lib/guide-check/content.ts`, `overview.ts`).
  - Marrakesh: Mosquée Aïcha was named by Bushra as a new masjid. Found online only on a hotel-booking page: location to verify.
  - Koh Lanta sources are thin (travel listings): marked to verify. Tangier's Mohammed V Masjid date (1983) conflicts with one source (1969): to verify.
- **Baku:** the Heydar Aliyev Center item now starts with "Zaha Hadid…" to catch attention.
- **Places list:** country names are green (#1a7f37) and bold, so they stand out from cities.
- **Terms note:** shortened to "Information only. Check before you go." and shown as a highlighted pill like "Help check the guide". The terms page itself is unchanged.
- **Scrolling:** picking a city or university shows the top of the answer (the question under the header) and stays there while the answer arrives, instead of following it to the end. The ↓ button still jumps to the end.
- Checks: `npm test` 107/107, `npm run eval` 99/99 (2 questions about removed cities dropped), 892 chunks.
- Also: the PC had restarted; the dev server and ngrok were started again. A tester raised security concerns about running through ngrok at home; plan is to run the tunnel only for tests and demos, and move to a cloud host before launch.

## 7 Dec 2026 (Windows PC)

**Fix: read aloud silent on phones (Bushra: "why am I not able to hear in mobile read aloud")**
- The phone app has no read aloud; this is the website in a phone browser. Changes in `components/Chat.tsx`:
  - Long answers are read in short pieces (`lib/speech-pieces.ts`, about 180 characters): phone browsers stop or skip one long utterance.
  - `cancel()` only when something is playing (on Android, cancel right before speak can drop the speech), and `resume()` before speaking (iPhone).
  - English: the phone keeps its own default voice (iPhone lists novelty voices such as "Bells" as English). Arabic: an Arabic voice is set explicitly, because Bushra's iPhone read English but stayed silent in Arabic (iPhone kept the English voice). The voice list is reloaded when the phone finishes loading it. If the phone has no Arabic voice, a message says so.
  - Voice mode: an empty utterance starts during the tap, so the iPhone allows the answer to be read later.
  - If reading fails, a message asks to check the silent switch and volume.
- Checked on Bushra's iPhone: English and Arabic both read aloud. Not checked on Android yet. Tests 107/107.

**Published approved review texts for Doha and Bodrum (Bushra: "publish whatever is approved till now", then "push the rest"; Jeddah waits until she re-checks it)**
- All admin decisions since the 30 Nov publish checked: 65 approved texts. The 2 Dubai texts were already published. Doha (9 tips) and Bodrum (33 tips) added to `website/data/travel/traveller-tips.md` in short, neutral English. "I would…", pasted link names ("BodrumGuru+2") and "Final Ummah One rating" lines removed. The 7 Jeddah tips are held back until Bushra approves Jeddah again.
- Halal: warnings say "not halal" instead of "alcohol"/"gelatin", because the ingest filter drops any list item naming those words. Mandarin cologne is not recommended (only "check the ingredients").
- Prices and dates kept with "check before you go" or "to verify": MotoGP 12–14 March 2027 (QAR 200), Kos ferry about €35–45 (estimate).

**Reviewer suggestions for Jeddah and Bodrum (Bushra: "apply the reviewer suggestion as well"; "push 2 and 3")**
- Source: approved texts in the admin review page (6–7 Dec). The new traveller tips from those texts (Jeddah, Doha, Bodrum) are on a local branch only; Bushra asked to push just these changes.
- Ease list merges: Al-Balad & Souq Al Alawi (Jeddah); Bodrum Castle & Museum of Underwater Archaeology; Gümüşlük waterfront & Rabbit Island view (Rabbit Island line removed). Renamed: Bodrum Amphitheatre → Ancient Theatre of Halicarnassus; Bodrum windmills → Bodrum windmills & viewpoint. Spelling: Gümünlük → Gümüşlük, Yalnkavak → Yalıkavak.
- Bodrum guide item 10 "Wade across to Rabbit Island" → "Admire Rabbit Island … from Gümüşlük's waterfront. Follow the local rules that protect the ancient remains" (landing reported as not allowed).
- Bodrum shopping: Turkish towels (mostly made in Denizli and Buldan, not Bodrum), leather sandals (best local souvenir), silver (prefer local artisans, 925 mark).
- Reviewer scores (Bushra chose to replace the ease scores; Claude pointed out first that the file's scores mean "how easy to reach" and the reviewer's mean "worth visiting"):
  - Jeddah: King Fahd Fountain 9.4 → 8.7, Al Shallal 8.5 → 8.0.
  - Bodrum: Castle & Museum 8.6 → 9.3, Marina 8.4 → 8.7 (both from the reviewer's other texts), Mausoleum 8.3 → 7.8, Ancient Theatre 8.1 → 8.2, Gümüşlük 7.9 → 9.0, Yalıkavak 7.7 → 8.8, Türkbükü 7.5 → 8.6, Bitez 7.2 → 8.2, Gümbet 7.1 → 7.5, Pedasa 7.1 → 7.3, Torba 6.9 → 7.6, windmills 6.8 → 8.5, Dibeklihan 6.7 → 8.3, Akyarlar 6.6 → 8.3, Aspat 6.6 → 8.4, Karaada 6.5 → 8.5, Orak Island 6.4 → 9.3. Myndos Gate unchanged.
  - Band words recomputed, lists re-sorted, note under both headings: "Some scores … updated by an Ummah One reviewer in December 2026 (estimates, to verify)". Known effect: Orak Island now reads "very easy" though it is a 6–7 hour boat trip.
- Jeddah's ease list has both "Floating Mosque" and "Al Rahma Mosque" (usually the same mosque). Left as is; to check.
- Hyderabad: 49 items were approved on 30 Nov (12:56–12:58 IST) by someone logged in to the admin page; the log has no name. Bushra says she did not do it.

**University websites "to verify" (Bushra: yes, search for them)**
- Found and checked (site loads and shows the right institution): Sharjah Maritime Academy www.sma.ac.ae; Adriatic University Faculty of Business and Tourism, Budva www.fbt-budva.com; National School of Architecture, Rabat www.enarabat.ac.ma; Ez-Zitouna University uz.rnu.tn; Emir Abdelkader University univ-emir-constantine.edu.dz; Bukhara State Technical University bstu.uz; Russian Islamic Institute kazanriu.ru.
- Still "to verify" (no official site found, or the site does not answer from this PC): Hurghada University; ISET Djerba (isetjb.rnu.tn, from a directory only); ISSAT Sousse; Government Medical College Kozhikode (two domains listed online, neither answers); Government College of Education, Lakshadweep.
- 382 of 387 universities now have a website. Tests 105/105. Index rebuilt.

**Fix: halal line under a university answer (Bushra's screenshot, Yıldız Technical University)**
- The model added "Please confirm the menu and halal status…" to non-food answers. The rule was removed from the model prompt; the chat route now adds the line in code, only when the question is about food (English or Arabic food words), and not if the answer already mentions halal status or has no information.

---

## 6 Dec 2026 (Windows PC)

**Review meeting suggestions applied (Bushra: "incorporate all these in the chatbot"; team-decision items wait for her plan)**
- Source: two meeting recordings (a law teacher's review of the app; a Qatar resident's review of Doha). Summary PDF: `Desktop/Ummah One/Meeting_Suggestions_Dec_2026.pdf` (not in the repo).
- Halal disclaimer: every city overview's Food section ends with a "Halal note" (confirm the menu and halal status with each restaurant). The chat rules tell the model to add the same line when it recommends food.
- Terms & disclaimer page: new `/terms` (simple English: information only, info can change, halal, universities, chatbot answers, ratings, other websites, responsibility). Linked on the home screen and in the side menu. Draft by Claude: to be checked by a lawyer before public launch. English only for now.
- Rating word meanings: the "How did X feel to you?" box shows what each label means (website and phone app). The comment box now asks "Why did you choose this? What would make it better?"
- Dubai universities added: De Montfort University Dubai (www.dmu.ac.uk/dubai) and University of Europe for Applied Sciences Dubai (www.ue-germany.com/locations/dubai). Both checked online.
- Doha: heading is now "Places to Visit in Doha" (24 items). Added Gewan Island Crystal Walk, camel racing at Al Shahaniya, Lusail Circuit, festivals (food festival, Local Dates Festival). More detail on Souq Waqif (restored 2006–2008), Fanar (visitor tours and classes), National Library (2018, over a million books), Sealine and Khor Al Adaid. Vibe sentence: "modern city life with a strong Islamic feel". Qatar Foundation history (1995) under Doha universities. All checked online; the mango festival could not be confirmed, so it is left out.
- National Museum of Qatar: the reviewer thought Zaha Hadid; our data already says Jean Nouvel (correct), no change.
- Fix: a leftover CSS rule from 4 Dec made links pale; removed. The model is told to write websites as "website: domain".
- Not done (waiting): vibe labels ("Too Much Tourism", "Busy & Loud"): Bushra to decide. Pictures for Gewan Island: the chatbot shows no images yet. Team-decision items (university partners, wellness travel, group review, business/property info).
- Tests 105/105, eval 99/99. Index rebuilt.

**Qatar: living and business (meeting 2; Bushra: "incorporate the qatar suggestion from meeting 2")**
- New data file `website/data/business/living-and-business.md` (category "business"), Doha section: Qatar Development Bank support for start-ups; up to 100% foreign ownership in the QFC and free zones (not banking or insurance; approval needed); freehold property for non-Qataris in set areas (The Pearl, parts of Lusail); property worth QAR 730,000+ can lead to a residence permit, 90 days a year in Qatar. Checked online; tells users to check official sources.
- Search: property, residency, invest, company, start-up words now point to the business file. Chat rule: living/property/business notes may be shared as written in the CONTEXT (exception to "no visa rules").
- Eval: 2 new business questions; 101/101. Tests 105/105.

---

## 4 Dec 2026 (Windows PC)

**University websites (Bushra: "add these website link to all the respective universities")**
- Source: `sources/Ummah_One_University_Official_Websites.pdf`. Each university in `website/data/education/universities.md` now ends with "— website: domain".
- 377 of the 385 matched the PDF exactly by name. 12 have no reliable address in the PDF: marked "website: to verify".
- Jakarta's 8 are not in the PDF: Claude checked each official site online (ui.ac.id, binus.ac.id, unj.ac.id, atmajaya.ac.id, trisakti.ac.id, uinjkt.ac.id, uai.ac.id, monash.edu/indonesia).
- Chatbot: the city overview's Universities section shows each website as a link (opens in a new tab, https only, plain domains only). The universities drop-down still shows names only.
- Code: `lib/guide-check/content.ts` (new `uniSites`), `overview.ts`, `components/Answer.tsx` (safe links), `globals.css`. Test added; 105/105 pass. Index rebuilt.
- Open: the 12 "to verify" websites.

**Fix: website links shown as raw text (Bushra's screenshot, Koç University)**
- The model wrote a Markdown link, "**Website**: [ku.edu.tr](http://ku.edu.tr)", which the answer renderer did not handle.
- `components/Answer.tsx` now links both forms: "website: domain" and "[label](domain)". Still https only and plain domains only; anything else (e.g. javascript:) stays as text.
- Bushra could not open the links. All 361 addresses were tested: 298 open as given; 22 only open with "www." (fixed in `universities.md`); about 40 fail from this PC (403 bot blocks or no reply, often fine in a normal browser): to verify.

---

## 2 Dec 2026 (Windows PC)

**Universities for every city (Bushra: "take it in data base and make new drop of names universities and mention those universities under respective cities")**
- Source: `sources/Ummah_One_University_Directory_81_Destinations.pdf`. New data file `website/data/education/universities.md`: one section per city with its universities (385 universities).
- 78 cities have universities; Khiva, Langkawi and Koh Lanta have a short note instead (no major university). Bali in the PDF skipped (removed). Jakarta is not in the PDF: Bushra asked for it, so Claude added 8 from web research (UI, BINUS, UNJ, Atma Jaya, Trisakti, UIN Syarif Hidayatullah, Al-Azhar Indonesia, Monash Indonesia); campuses outside the city are marked 'nearby'.
- The PDF's editorial notes were rewritten for travellers ("lower priority" removed; "verify" marked "to verify"). The file tells users to check campus, programmes and accreditation on the university's own website.
- Website: a new button **View all N universities** next to **View all 81 cities**. The list shows universities under their city, in the same country order; one list opens at a time. Clicking a university asks "Tell me about <university> in <city>".
- "Tell me about <city>" now has a folded **Universities** heading (between Shopping and Vibe).
- "Find a university" starter no longer says "18 education cities".
- Ingest: 909 chunks. Tests 105/105. Eval 99/99. Type check clean.

## 30 Nov 2026 (Windows PC)

**Only our 81 cities in the chatbot data (Bushra: "only keep cities which are in our data base and not any extra in the chatbot")**
- `travel-convenience.md` had country lists for Morocco and Malaysia with places outside our cities. Kept only places in our cities, plus short day trips the text says start from one of them (Ouzoud from Marrakesh; Batu Caves, Genting, Putrajaya, Kuala Selangor from Kuala Lumpur).
- Removed, Morocco (12): Chefchaouen, Fes Medina, Chouara Tannery, Volubilis, Meknes, Ouarzazate, High Atlas/Imlil, Aït Benhaddou, Todra, Dadès, Drâa, Sahara.
- Removed, Malaysia (18): Melaka, Ipoh (2), Cameron Highlands, Kellie's Castle, Sabah (5), Sarawak (4), Desaru, Perhentian, Redang, Taman Negara, Tioman.
- Kept: day trips listed inside a covered city (e.g. Chefchaouen from Tangier, Meknes from Rabat), and Malaysian souvenirs named after a region (Ipoh white coffee, Sabah pearls).
- The chatbot already answers only from our data; other cities get "I don't have that information yet".
- Ingest: 825 chunks. Tests 105/105. Eval 99/99.

**Fourth publish (Bushra: "publish all till now")**
- Checked all admin decisions since the last publish (20 Nov): 240 approvals, 1 rejection. Same rule as before: only approvals with written text, and approved tester notes, change the chatbot.
- Added to `traveller-tips.md`, in neutral wording ("my editorial assessment" and a pasted "Visit Dubai+1" link removed):
  - Dubai: Burj Khalifa & Dubai Mall, and Dubai Fountain & Burj Lake (approved texts, 23 Nov).
  - Dammam (new section): Corniche and Half Moon Bay (approved texts, 26 Nov).
  - Jeddah (new section): 1 approved tester note (history, pilgrims' gateway, Al-Balad UNESCO 2014).
- Not added: the Dubai note "Visit Al Seef" (already in the tips), approvals with no text (guide stays as it is), and the 1 rejection.
- Ingest: 828 chunks. Tests 105/105. Eval 99/99. "Is Half Moon Bay worth visiting?" finds the Dammam tip first.

## 27 Nov 2026 (Windows PC)

**Jakarta, Algiers, Oran, Constantine added to the chatbot (Bushra: "use algeria and jakarta pdf as your database and in chatbot")**
- The 4 sections from `planning/Jakarta_Algeria_Cities_DRAFT.md` copied unchanged into `ALL-81-CITIES.md`: Algeria at the end of North Africa, Jakarta after Yogyakarta. Now 81 cities, 29 countries.
- Vibe ratings are still Claude's estimates; the "(to verify)" marks stay in the text so the chatbot does not state them as fact.
- Arabic names added (جاكرتا، الجزائر العاصمة، وهران، قسنطينة، الجزائر). The city list and questionnaire pick the cities up from the data; Algeria now shows in Bushra's country order.
- "Tell me about Jakarta/Algiers/Oran/Constantine" gets the folded overview. Ingest rebuilt. Tests 105/105. Eval 98/99 (same miss: indoor skiing).

**Indoor skiing fixed; the 16 "to verify" items checked (Bushra: "do these")**
- Dubai, Mall of the Emirates: now says Ski Dubai is "an indoor ski slope where you can ski and snowboard all year". Eval now 99/99.
- All 16 "(to verify)" items in the 4 new cities checked by web search and rewritten with what the sources say, e.g. the Pasha Masjid in Oran is listed as closed since 2010 (see from outside); Jakarta's National Museum reopened Oct 2024, closed Mondays; Constantine cable car running since 2008; Djemila about 90 km / 2 hours each way. "Bab El Hamra" renamed to the Porte du Santon (1754); Oran's night lookout changed to sunset at Fort Santa Cruz.
- Vibe ratings for the 4 cities are still Claude's estimates (opinion, not something a search can check).

## 26 Nov 2026 (Windows PC)

**Draft: Jakarta and Algeria (Algiers, Oran, Constantine)**
- `planning/Jakarta_Algeria_Cities_DRAFT.md/.pdf`, same format as the other cities. Bushra confirmed the 3 Algeria cities and Jakarta as its own city (with Yogyakarta).
- Waiting for Bushra to check the estimated Vibe ratings, the "to verify" items and the Jakarta food. Not in the chatbot yet.
- Dubai keeps Bushra's 15 cuisines (confirmed).

**Food for every city, from Bushra's PDF (Bushra: "use this")**
- Source: `sources/Ummah_One_Expanded_Halal_Food_Companion.pdf`. Each city in `ALL-81-CITIES.md` now has "### Food in <city>": 5 dishes, "Also try", **Where to eat** and a **Tip**.
- 76 cities added. Dubai keeps Bushra's 15 cuisines (question asked). Bali skipped (removed). Algiers, Oran and Constantine waiting: Algeria has no city data yet.
- Halal: left out horse meat (kazy: Almaty, Astana, Kazan), kymyz (Turkistan, Bishkek), black risotto and buzara (Kotor), and 8 venues the PDF flags for alcohol or fermentation (Vefa Bozacısı, two konobas, La Table by Madada, Dinarjat, Dar El Jeld, Platan, Qazaq Gourmet). 6 tips reworded so they keep the warning without naming those foods.
- The "Tell me about <city>" reply now shows the Food heading for all cities, with where to eat and the tip.
- Ingest rebuilt. Tests 105/105. Eval 98/99 (same miss: indoor skiing). Spec: `_bmad-output/implementation-artifacts/spec-city-food-guide.md`.

## 25 Nov 2026 (Windows PC)

**City replies with closed headings; Dubai update; country order; 4 cities removed (Bushra's answers in chat)**
- "Tell me about <city>" (English) now gets a reply built from our data, not the AI: a short intro, then closed headings **Places to visit, Food, Shopping, Vibe**. Clicking one opens it. Same for all cities; Food shows only where we have a food list (Dubai so far).
- Dubai: the 28 places from Bushra replace the old 20 things to do. New Food list (15 cuisines); tiramisu and mapo tofu removed (alcohol / pork). Vibe: Tranquility 5, Healing 6, Traditional 9, Historic 8, Cultural 8, Modern 10, Busy & Loud 9, Too Much Tourism 9.
- City list follows Bushra's country order (Algeria shows once its data is added).
- Removed from all chatbot data: Ohrid, Skopje, Tetovo (North Macedonia) and Bali. Now 77 cities, 28 countries. Jakarta and Algeria: waiting for Bushra's data.
- Ingest: 733 chunks. Tests 105/105. Eval 98/99 (pass): "Where can I ski indoors?" no longer finds Dubai (new text says "home to Ski Dubai").
- The questionnaire now shows Dubai's 28 new places.
- City names shortened (Bushra): "Cappadocia (Göreme)" → Cappadocia, "Zanzibar City (Stone Town)" → Zanzibar City. Places inside the text (Göreme Open-Air Museum, Stone Town alleys) are unchanged; "Göreme" and "Stone Town" still find the city in search.
- Dubai description (the open text above the headings) now includes its food sentences, moved up from the third paragraph (Bushra).

## 24 Nov 2026 (Windows PC)

**Chat: "View all 81 cities" (Bushra's answers: click asks about the city; grouped by country; on phones the list pushes the chat down)**
- A "View all 81 cities" button at the top left of the chat. It opens the list of cities grouped by country.
- Clicking a city asks "Tell me about <city>, <country>".
- Wide screens: the list stays on the left and the questions and answers shift right. Phones: the list opens above the chat and closes after a click.
- The list comes from `ALL-81-CITIES.md`, so the number updates itself. English and Arabic labels (Arabic to verify).
- Spec: `_bmad-output/implementation-artifacts/spec-chat-city-list.md`. Tests 103/103, type check clean. Checked with screenshots at 1400px, 1024px and 412px.

## 23 Nov 2026 (Windows PC)

**Questionnaire: "Tell us why" box (Bushra: "yes")**
- Problem: 149 marks of Wrong / Not open / Easier / Harder came with no reason, so Mr Tanveer could not tell what to change. Only 8 of 21 testers wrote any text.
- Now: picking Wrong, Not open, Easier or Harder opens an optional "Tell us why" box under that item (English and Arabic, up to 1,000 characters). The reason shows under the item on the admin review page.
- The end-of-section boxes now say "Anything to add or correct here? (optional)" instead of "What's missing?".
- Old answers are unchanged. Spec: `_bmad-output/implementation-artifacts/spec-guide-check-why.md`. Tests 103/103, type check clean.
- Arabic labels are simple wording (to verify by an Arabic speaker).

**Admin review: new answers re-open items (Bushra chose option 1)**
- Problem: a decision was per item, so a new answer for an item Mr Tanveer had already approved did not show under "Needs decision". The 21 Nov Almaty answer was hidden this way.
- Fix: when a new answer after the decision disagrees with the guide (Wrong, Not open, Easier, Harder), the item goes back to "Needs decision" and shows "New since the decision: …". New "Correct", "Feels right" and "Don't know" marks only confirm the guide, so they don't re-open an item.
- Now open: 20 ease-of-visit items (10 Almaty, 10 Dubai). Approve or Reject again to close one. Nothing in the chatbot data changed.
- Files: `website/lib/guide-check/review.ts`, `website/app/admin/guide/page.tsx`, `globals.css`, 1 new test. Tests 102/102, type check clean.
- Mr Tanveer re-approved all 20 (23 Nov, 1:57–1:58 pm) with no text, so the scores stay as they are. Nothing new to publish.
- Also: the website and ngrok had stopped at 10:29 pm on 20 Nov and were restarted on 21 Nov (same link). Survey so far: 20 answers, 11 of 81 cities.

## 20 Nov 2026 (Windows PC)

**Third publish (Bushra: "publish whatever done till now", after PR #12 was merged)**
- Istanbul: 5 approved texts (Basilica Cistern, Grand Bazaar, Spice Bazaar, Kadıköy ferry, leather goods) and 1 tester note added to `traveller-tips.md`, in neutral wording ("I would…" removed).
- Sharjah: 1 approved tester note added.
- Ingest: 766 chunks. Eval 99/99, tests 101/101. "Is the Basilica Cistern worth it?" finds the tip first.
- Known gap: shopping questions ("Is the Grand Bazaar worth visiting?") search only the shopping and culture guides, so they miss the travel tips file. To fix later.

**Second publish of approved survey items (Bushra: "publish whatever is done till now")**
- Abu Dhabi: 11 approved texts and 1 approved tester note added to `website/data/travel/traveller-tips.md`. They were rewritten in simple, neutral English with the reviewer's facts kept; "I recommend" wording was removed.
- Abu Dhabi ease score: Corniche Beach 9.4 → 8/10 (approved text), and the list was re-sorted.
- Dubai: 3 approved tester notes added. "La Mer is closed" and "Jebel Jais is in Ras Al Khaimah" are marked "to verify".
- Not published: approvals with no text (the guide stays as it is), rejections, 1 Dubai note that was a request rather than a tip, and 147 items with no decision yet (incl. Istanbul, Riyadh, Sharjah).
- Ingest: 764 chunks. Eval 99/99, tests 101/101. Live answers for SeaWorld and Corniche Beach use the new text.

## 19 Nov 2026 (Windows PC)

**First traveller tips published (Bushra: "publish just the 4 Almaty tips")**
- Mr Tanveer had approved all 341 items from 7 cities, with no "what the guide should say" text. Publishing all of them was unsafe: "Approve" alone does not say whether the tester or the guide is right, and in Kazan one tester marked 13 of 20 items Wrong or Not open (including the Kul Sharif Masjid; to verify).
- Published only the 4 free-text tips from Almaty testers, in the new file `website/data/travel/traveller-tips.md`. Everything else in the guides is unchanged.
- Ingest: 760 chunks (+2). Eval 99/99, tests 101/101. Live answer for Almaty includes the tips.
- Next: ask Mr Tanveer to approve only items he wants changed, and to write the new text.

## 17 Nov 2026 (Windows PC)

**Admin review of tester answers: `/admin/guide` (Bushra's choices: one password; Mr Tanveer approves, then Bushra checks and publishes)**
- Answers grouped by city and item with counts (e.g. "Correct 3, Don't know 1"), plus testers' free-text notes.
- Approve or Reject on each item, with an optional "What should the guide say?" text. Decisions are appended to `website/.data/guide-check-decisions.jsonl`; the latest one wins.
- A "Waiting to publish" list shows approved items. The page never writes to the chatbot data or the index: publishing stays manual.
- Uses the existing `ADMIN_PASSWORD` login. Linked from `/admin` (city ratings).
- Daily backup (Windows task "UmmahOne-Questionnaire-Backup", 11 pm) copies the answers and decisions to `Desktop/Ummah One/Questionnaire-answers-backup/` (outside the repo).
- Also today: "Closed" renamed "Not open" on the form. Nomad Watch facts for 78 cities collected for review only (`planning/nomad-watch/`, CC BY 4.0, no beer prices, not in the chatbot). PDF of the cities and universities in `planning/`.
- Checks: tests 101/101, type-check clean, lint 0 errors. Tried live through ngrok on desktop and phone sizes.
- Deferred: mark approved items as "published" once they are added.

## 16 Nov 2026 (Windows PC)

**Testers' link and "Help check the guide" page (Bushra: ready in 2 hours, for 50–100 travellers)**
- Public link through ngrok (free plan; ngrok updated to 3.39 because the account needs 3.29 or newer). The link works only while this PC and VS Code are on, and changes if ngrok restarts.
- New page `/check` (English and Arabic). Bushra's choices:
  - inside the website, not Google Forms;
  - anonymous (no name, email or IP stored);
  - all 5 parts: things to do, what to buy and where, halal food, ease-of-visit scores, how the city felt;
  - a "What's missing?" box per part, plus a free-writing section per city.
  - Each city asks for the visit month and year.
- Answers are saved to `website/.data/guide-check.jsonl`. Nothing changes the chatbot data until the team has checked it.
- Links to the page: on the chat welcome screen and in the menu.
- Still to do: an `/admin` screen that sums up the answers (agree/disagree per item), and tests for `/api/guide-check`.
- Checks: tests 95/95, type-check clean, lint 0 errors. Tried on phone and desktop sizes; saving and bad inputs tested.

## 13 Nov 2026 (Windows PC)

**Later on 13 Nov: wording check (Bushra)**
- Kept as they are: the fixed replies, the feedback reasons, the consent text, the placeholder and the "Try asking" examples.
- Changed: the note under answers is now just "Ummah One is AI and can make mistakes." ("Check official travel advice" removed, English and Arabic).
- Bushra's git identity set for this repo. PR #9 merged by Furqaan.
- New answer rule (Bushra): simple English word first, local word in brackets, e.g. "the market (souk)", "incense (bukhoor)". Place names stay as they are. Live tests: Doha, Riyadh and Fes follow it. Still open: for places outside the guides (e.g. Fes), the AI adds outside facts.

**Later on 13 Nov: 3 new guides added to the chatbot (Bushra's PDFs, now in `sources/`)**
- `culture/shopping-craft-guide.md`: what to buy in 76 cities, with "where it comes from" notes. Plus Malaysia's 20 crafts (also listed under Kuala Lumpur, Penang and Langkawi). The "before paying" advice is written once at the top.
- `travel/travel-convenience.md`: ease-of-visit scores out of 10 for 73 cities (about 20 places each, easiest first), plus country lists for Morocco and Malaysia. Each score is also given in words (very easy … very hard).
- Taken out (halal or no-music rule):
  - Ganja wine region, Rahovec wine region, Suhareka vineyards, Samarkand wine museum, Meram vineyards (Konya), Berenice Beach Club (Aqaba);
  - Maraya, Boulevard City and Riyadh Boulevard World (Riyadh), and the Sheikh Jaber Al-Ahmad Cultural Centre (Kuwait);
  - "tiramisu" (Malaysian chocolates) and "tankards" (pewter).
- Changed: "Oud" in Jeddah, Riyadh, Dammam and Doha now reads "Oud perfume".
- Found in the PDFs:
  - the travel guide repeats Dubai → Ganja twice (identical; used once);
  - 1,096 of 1,499 places have only a general note, and some notes clash with low scores; the two vague notes were dropped;
  - the numbering is not always in score order, so places are sorted by score;
  - the page header says "76-City Shopping & Craft Guide".
- Fixes:
  - the halal filter missed plural "vineyards"/"wineries" and named beach clubs, which also removed "Berenice Beach Club" from the old Aqaba guide;
  - the AI no longer adds its own "some stalls use pork" warnings;
  - the "keep it very simple" rule is stronger.
- Checks: ingest 758 chunks; tests 95/95; eval 99/99 (12 new cases); type-check clean.

**Setup (HANDOFF section 4), first session on the PC**
- Already installed: Git 2.55, Node 24.20, Python 3.12, NVIDIA driver 610.88. Installed: Ollama 0.40.16 (winget).
- Models: `qwen3:8b` (5.2 GB), `qwen2.5vl:7b` (6.0 GB), `qwen3-embedding:0.6b` (0.6 GB).
- `.env.local` created with the PC models and an admin password (kept on the PC only).
- `npm run ingest`: 545 chunks, 11 non-halal lines removed. Tests 91/91, eval 87/87. Chat and `/admin` run; admin login works.
- `npm audit`: 0 in the app's packages; 6 moderate in `minimatch` (lint tool only).

**Live tests with qwen3:8b**
- Good: Konya (rating box, no label), "most enjoyable" (no city rated yet), medicine universities, oud perfume in Doha. Answers take 1–6 s once the model is loaded (47 s the first time).
- Broken, now fixed: "Tell me about Lahore" was answered from the model's own knowledge; "music in Riyadh" got made-up live music.
- Still open (deferred): the model adds facts that are not in the data (e.g. "Istanbul is the capital" in Arabic; "music in the Gulf"); Arabic answers mix Latin letters into words.

**Decision (Bushra: "you decide")**
- Blocked places and music in Saudi Arabia, Qatar and Kuwait are answered in code with a fixed reply; the model is not asked. Spec: `_bmad-output/implementation-artifacts/spec-rule-guards.md`. Branch `fix/rule-guards`.
- Fixed reply texts are new wording for Bushra to check: "Ummah One does not cover [place]. Ask me about another city in the guide." and "Ummah One does not cover music in Saudi Arabia, Qatar or Kuwait. I can tell you about culture, art, heritage and markets there." (Arabic versions in `website/lib/rag/rules.ts`).
- Checks: tests 95/95, eval 87/87, type-check and lint clean.
- BMAD's render script could not run on the PC (permission check; `uv` not checked), so the BMAD spec format was followed by hand.

**Later on 13 Nov: new chat design (website)**
- From Bushra's 3 screenshots in `Desktop\Ummah One\PICS FOR DESIGN` (Gemini app). Style and layout only; Ummah One's own name and logo.
- New: floating round top-bar buttons; language picker under the title; new chat and chat options (share, delete) in a pill; welcome with quick options and example questions; read aloud; voice mode (speak → send → answer read aloud); feedback sheet for 👍 and 👎 with reason chips, a comment and an opt-in to save the question and answer; frosted "…" menu with time, show sources, report, model name, Longer, Shorter, Retry; "Ummah One is AI and can make mistakes" under the last answer; placeholder "Ask Ummah One".
- Left out: "Don't personalize" (Ummah One has no personalisation).
- Server: `/api/chat` accepts `style` (longer/shorter) and sends the model name; `/api/feedback` accepts `reasons` (kept inside `comment`, so the Supabase table does not change).
- Checks: tests 95/95, eval 87/87, type-check clean. Screenshots: `Desktop\Ummah One\UI-screenshots`. The mobile app (`app/`) still has the old design.

## 13 Nov 2026 (Mac)

**Later on 13 Nov:** `START_HERE_PROMPT.md` added: a copy-paste first message for Claude on the PC. It says which files to read, asks for a summary, then walks through setup and tests.

**Later on 13 Nov:** Rating box and limit messages added to the mobile app (BMAD `spec-app-ratings.md`, one-shot review: 12 findings, 7 fixed). Error messages are no longer sent back to the model (app and website). Website tests 91/91; app type-check OK; iOS bundle OK. Not yet tried on a phone.

**Later on 13 Nov:** Local contributors brief and agreement drafted (`planning/Local_Contributors_Brief.md`, PDF on the Mac Desktop) and waiting for Bushra's check. 5 open choices: ownership (licence or transfer), pay per country (10 AED an hour may be below some minimum wages — to verify), payment method, 10 pilot cities, governing law. `tools/md2pdf.py` now takes `PDF_FOOTER` and `PDF_TITLE`.

**Later on 13 Nov:** What to Buy finished for all 81 cities. The 9 missing cities were researched (her Art & Culture guide plus 35 web sources) and confirmed by Bushra. Halal and wildlife items were left out. Eval 87/87, tests 87/87. Source PDF: `sources/What-to-Buy-9-Cities.pdf`.

**Decisions (Bushra)**
- Mr Tanveer is the project owner, Furqaan is the developer (GitHub Furqaan77), and Bushra runs the sessions.
- The whole project will run on a Windows 11 PC (RTX 5060 8 GB, 16 GB RAM); the Mac is for planning only.
  - Models for the PC: `qwen3:8b`, `qwen2.5vl:7b`, `qwen3-embedding:0.6b` (to verify).
- No music for Saudi Arabia, Qatar and Kuwait ("purely religious places"). Removed:
  - Riyadh Season, the Abha summer festivals, Maraya concert hall, Winter at Tantora, the Katara amphitheatre and the Sheikh Jaber centre (opera house);
  - "oud" in Doha now says "oud perfume".
- City enjoyment labels: Very boring, Boring, Enjoyable, Most enjoyable.
  - No city is labelled at the start.
  - Visitors who tick "I have been to [city]" share their feeling under chat answers; the team decides each label by hand at `/admin`.
  - Only approved labels are shown, and the chatbot uses only these.
- Hosting step 1 (rate and size limits) approved. Model hosting is not chosen yet; recommended: hosted Qwen (DeepInfra or Alibaba).

**Work**
- Art and culture for all 81 cities from Bushra's PDF "Ummah One Art & Culture Guide 2026". Fixed broken letters, merged her lists and added "Good to know" facts. Commit `1d8875a`.
- City ratings (BMAD spec `spec-city-ratings.md`; 28 review findings, 17 fixed). Commits `db130db`, `fe4335e`. PR #1.
- PR #2: everything into `main`.
- Rate and size limits (BMAD spec `spec-rate-limits.md`; 21 findings, 16 fixed). Commit `ec69cfb`. PR #3.
  - chat: 20 a minute and 300 a day per IP;
  - ratings: 20 an hour;
  - feedback: 30 an hour;
  - admin login: 5 wrong passwords per 15 minutes;
  - sizes: photos up to 1.5 MB, messages up to 4,000 characters.
- Handoff files for the PC: `HANDOFF.md`, this `WORKLOG.md`, and updates to `CLAUDE.md` and `PROJECT_CONTEXT.md`. Decisions credited to Bushra.
- Source PDFs copied into `sources/` (not read by the chatbot), so the PC has them.
- Checks: 87/87 tests, eval 82/82, `next build` OK.

## 12 Nov 2026 (Mac)

**Decisions (Bushra)**
- The chatbot has 3 parts for now:
  1. Travel and heritage, as one part.
  2. Universities.
  3. Art and culture: culture, art and music; clothes, fashion and markets; handicrafts (carpets, calligraphy, crafts, perfume); plus What to Buy.
- The halal food PDF stays on the Desktop but is **not** in the chatbot.
- Heritage list: only the 24 places Bushra gave, in her wording.
- Universities: scores out of 10 on her 10 priorities for university students. 12 scores were changed, each with a reason.
- Suggestions should be commerce-minded (carpets, calligraphy, perfume, clothes), not generic (finding masjids, visas, Ramadan).

**Work**
- Heritage list and the University City Compass added; the education sample and the food data removed. Commit `189a5b8`.
- The Art and Culture part and What to Buy (72 cities plus 20 signature buys). Commit `44c38ac`.
- BMAD research draft for art and culture in 81 cities (`_bmad-output/research/art-culture-81/`). Commit `0b89035`.
- Answered: 10 cities with little for tourists to do (Kuwait City, Podgorica, Tetovo, Ganja, Shymkent, Dammam, Pristina, Dushanbe, Satun, Lakshadweep). This is a judgement from the guide's own ratings. It was later replaced by the visitor-ratings approach.

## 11 Nov 2026 (Mac)

**Decisions**
- Halal rule: never include food that might involve alcohol, pork or anything haram.
- Disputed foods, option c: remove horse meat (kazy) and fermented milks (kymyz/kumys, shubat); keep seafood.
- Use BMAD for the build. The RAG plan lives in `_bmad-output/`.

**Work**
- 81 city guides used as the travel data.
- RAG built, story by story:
  - chunking: `1c1fe45`;
  - embeddings and `npm run ingest`: `57373e8`;
  - hybrid search: `8ea122f`;
  - eval set: `12d2070`;
  - PDF, Word, Excel and CSV parsers: `f64a7b0`.
- Security: Next.js 15.5.29, `npm audit` 0. Commit `8937966`.
- Halal food data added (later removed on 12 Nov): `370d357`, `556b539`.

## 10 Nov 2026 (Mac)

**Decisions**
- 6 places removed for safety: Grozny, Makhachkala, Derbent, Srinagar, Erbil, Lahore. The travel list is now 81.
- Greeting: a time-based "Good morning / afternoon / evening" instead of "Assalamu alaikum".

**Work**
- The Ummah One plan, prompts, project context and tools: `60537c4`.
- The chat website (Next.js) and mobile app (Expo): `69a1357`.
- Local Qwen on an 8 GB Mac (4B Instruct, plus Arabic search): `90eeeb9`.

## 5–10 Nov 2026 (earlier sessions)

- The SME debate write-up, the Ummah One plan (prompt.md → Ummah_One_Plan.md/.pdf) and the fair model-test prompt. See `PROJECT_CONTEXT.md`.
