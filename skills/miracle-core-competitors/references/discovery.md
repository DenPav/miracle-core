# Find competitor candidates

Use this file when `business.md` has fewer than 3 confirmed competitors. Business competitors sell the same kind of offer to the same buyers. Search competitors only rank for the same words. This skill needs business competitors.

## Sources, in this order

For a `local` business, use source 4 (Local) before sources 2 and 3. Tested on 2026-12-15 for a clinic: L3 gave only businesses with the same name in other states. L12 had data for 2 of 15 town keywords.

1. **The user.** Use the answer to the competitor question of the profile setup, if the user gave it in this run. Else ask one question: "Which 2 or 3 companies do your customers compare you with?" A name is sufficient. Find the domain with a web search and show it to confirm. If the answer was "I do not know", do not ask again.
2. **Search overlap.** Recipe L3 in [Labs recipes](_shared/dataforseo/labs.md), when the site has 50 or more ranked keywords. Use a cached L3 of this run or of `seo-setup` if it is less than 30 days old.
3. **Offer keywords.** Recipe L12 with 10 to 20 keywords of the offers, without brand names. Use it when L3 gives resellers, directories or media, or when the site is small. Use it also for a `publisher` with a niche audience (for example babies, a region, a sport): L3 shows general media first. Tested on 2026-12-16: L3 gave 20 general recipe sites; L12 with baby keywords found the main baby rival. If fewer than 5 keywords have rows in `keywords_positions`, send L12 one more time with more offer keywords. Add plural forms, other words for the same thing and buyer words. `keywords` accepts up to 200 keywords (documentation, checked on 2026-12-16). For a wholesale business, add the market words for wholesale and resellers (for example "ingrosso", "Großhandel").
4. **Local.** For a `local` business: recipe M3 in [local recipes](_shared/dataforseo/local.md) for the main service in the town. Take places whose category matches the user. With more than one location, send one M3 for each area with locations (maximum 4 areas). Then send one P1 in [business listings recipes](_shared/dataforseo/listings.md) for each area, with the category IDs of the user, `order_by: ["rating.votes_count,desc"]` and `limit: 5`. An area is a group of locations within approximately 2 km. With more than 4 groups, use the 4 groups with the most locations. When the areas are less than 3 km apart, use the radius 1 km (the minimum). Count a place that comes in 2 areas one time. Check `address_info`: a 2 km radius in central London returned places of other districts (tested on 2026-12-18). The places with the most reviews are strong candidates. Tested on 2026-12-18: for a dental group in London, P1 found 3 rivals with 861 to 1,594 reviews that M3 did not show.
5. **Review platforms.** For an online service: T1 in [review recipes](_shared/dataforseo/reviews.md) with the names that you already have, to find their profiles. Do not use T1 with a category word: it matches profile names, not categories (tested on 2026-12-15).
6. **App stores.** For an app: read the "similar apps" on the App Store and Google Play pages. Read them for the user's app and for the 2 first confirmed competitors. Also do one web search for "best <category> app" in the market language. Add the apps that 2 or more lists name. Write `source: app_store`.

## Remove these domains

Use [platform domains](_shared/dataforseo/platform-domains.md). Also remove:
- resellers of the user's products;
- the user's own other sites and brands: `own_other_sites` in `business.md`, or the body section "Own other sites" of older files;
- marketplaces, directories, review platforms and media, except for a `publisher` (media are its competitors);
- businesses with the same name in a different field;
- for a `local` business: businesses outside the service area. Read the address on the contact page. For a chain, the service area is the area of all its locations in this project.
- integration partners and suppliers.

A large retailer that sells its own products of the user's type, under its own name, can be a competitor. Ask the user.

Retailers that sell the same products as the user (for example drugstores for a cosmetics brand) are a separate group. Show them apart, and ask the user if they are competitors. A list in [platform domains](_shared/dataforseo/platform-domains.md) can also hold a real competitor, for example a dental chain. Follow the notes there, and ask the user.

## Show and confirm

1. Show 5 to 10 candidates. For each one: the domain, one line about the offer (from its home page), and the source (your answer, shared keywords, offer keywords, Google Maps). If the home page is blocked, write "offer not checked: page blocked". Ask the user what it sells before you profile it.
2. Say "shared keywords", not "overlap".
3. Ask the user to confirm the competitors and to put them in order, the most important first.
4. Write the confirmed domains to `business.md`: `source: core` (or `user`, `serp_overlap`, `serp_competitors`, `maps` when that source found it), `confirmed: true`, `priority`.

## A competitor with 2 domains

Some companies have a consumer shop and a separate B2B shop. Ask the user which one competes. For a business that sells to resellers, profile the B2B domain. Write the other domain in the profile, section "Sources and limits".

## A competitor that is a section of a large site

Some competitors are one section of a large domain, for example a software line of a large company. Write the domain and `path`. Read only the pages of that section. Use L2 with the domain, and say in the profile that the search data is for the full domain.
