# Sources

The original documents behind the chatbot data. Kept here so every machine has them. Added 13 Nov 2026.

**This folder is NOT read by the chatbot.** Only `website/data/` is ingested. Don't move these files into `website/data/`.

| File | What it is | Used in the chatbot? |
|---|---|---|
| `Halal Travel — 81 City Guides.pdf` | The 81 city guides | Yes, as `website/data/travel/ALL-81-CITIES.md` |
| `Halal Food — 81 Cities.pdf` | Halal food for 81 cities | **No.** Bushra's decision (12 Nov): keep the PDF, keep it out of the chatbot. Replaced by the Expanded Food Companion below |
| `Ummah_One_Expanded_Halal_Food_Companion.pdf` | Food for 81 places: 5 dishes, more to try, where to eat, a tip (26 Nov 2026) | Yes, as "### Food in <city>" in `website/data/travel/ALL-81-CITIES.md` (76 cities; Dubai keeps its 15 cuisines; Bali and Algeria not added; horse meat, kymyz, black risotto, buzara and venues flagged for alcohol taken out) |
| `University Cities — 18 Cities, 10 Priorities.pdf` | The original University City Compass (scores out of 5) | Source of Part 2 |
| `University-Cities-18-Cities-10-Priorities.md` | The same, with scores doubled to /10 | Draft |
| `Ummah_One_University_Directory_81_Destinations.pdf` | Universities, colleges and specialist schools for each city (Dec 2026) | Yes, as `website/data/education/universities.md` (80 cities; Bali skipped; Jakarta not in the PDF) |
| `Ummah_One_University_Official_Websites.pdf` | Official website for each university in the directory (Dec 2026) | Yes, as "website:" on each line of `website/data/education/universities.md` (12 marked "to verify"; Jakarta's 8 checked online) |
| `University-Cities-Rated-out-of-10.pdf` | Rated on Bushra's 10 criteria (12 scores changed) | Yes, as `website/data/education/university-city-compass.md` |
| `Ummah_One_Art_Culture_Guide_2026.pdf` | Bushra's Art & Culture guide (81 cities) | Yes, as `website/data/culture/art-and-culture.md` (music removed for Saudi Arabia, Qatar, Kuwait) |
| `Art-and-Culture-81-Cities-DRAFT.pdf` | Claude's earlier research draft | Superseded by Bushra's guide |
| `What-to-Buy-81-Cities.pdf` / `.md` | What to buy (72 cities, 20 signature buys) | Yes, as `website/data/culture/what-to-buy.md` |
| `What-to-Buy-9-Cities.pdf` | The 9 missing cities, researched; confirmed by Bushra 13 Nov | Yes, same file |
| `Ummah_One_76_City_Shopping_Craft_Guide_Verified_2026.pdf` | Shopping and craft ideas plus "where it really comes from" (76 cities; no Morocco) | Yes, as `website/data/culture/shopping-craft-guide.md` (added 13 Nov) |
| `Malaysia_Authentic_Crafts_Souvenirs_Guide.pdf` | 20 Malaysia-wide crafts and souvenirs | Yes, in the same file ("tiramisu" and "tankards" taken out) |
| `Ummah_One_Travel_Convenience_Guide_ALL_DESTINATIONS.pdf` | How easy each place is to visit, scores out of 10 (73 cities, plus Morocco and Malaysia lists) | Yes, as `website/data/travel/travel-convenience.md` (wine, beach club and Saudi/Kuwait music venues taken out) |
