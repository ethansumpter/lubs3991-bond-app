---
name: add-demo-company
description: Add fictional companies (and their shared proposal) to Bond's demo data, keeping companies.json, the logo images and docs/bond-demo-data.md consistent. Use when asked to add, invent or seed a new demo business, company or pair of companies.
---

# Add a demo company

Bond's demo data is a fixed, fictional cast. Every company shares exactly one
proposal with one other company, so **companies are added in pairs**. If the
user asks for one company, ask whether to add a partner for it too, or to pair
it with an existing company (which then has 2 active proposals, and
`check-data` will warn about it).

## 1. Read the rules first

- `docs/bond-demo-data.md`: the data rules at the top, the Companies table,
  "Profile details", and the proposals table. Match the existing entries.
- `docs/bond-features.md`: what each profile and proposal field means.
- `../brand/bond-brand-kit.md`, the voice section: plain, warm, specific, no
  hype and no emoji. Companies speak as "we".

Key rules from those docs:

- Fictional businesses in or near Leeds, West Yorkshire.
- `ownerName` is a full name, and it appears nowhere else. Offers, prompts,
  reviews, gallery text and proposals stay business-only.
- Links use the reserved `.example` domain.
- 3 gallery entries, which are image descriptions, never real photos of people.
  2–3 prompts, 1–2 reviews from other demo companies.
- `size` is `Micro` (1–9 staff) or `SME` (10–249).

## 2. Edit `src/data/companies.json`

1. Take the next free ids: companies are `c01`, `c02`, … and proposals `p01`, ….
2. Add each company to `companies`. Copy an existing company and replace every
   field. Don't add or drop fields: `npm run check-data` compares field sets.
   `profileImage` is `assets/images/companies/<id>-<slug>.png`.
3. Add the pair's proposal to `proposals`, with both ids in `companyIds` and a
   `contributions` entry for each. Set both companies' `proposalIds` to it.
4. Reviews refer to other companies by `fromId`, with `from` as that company's
   name.
5. Add the new ids to `DISCOVER_ORDER` in `src/data/discover.ts`, before `c01`
   (the demo user, kept last). A company that isn't listed never shows on
   Discover.

The demo panel (Profile → Settings → Demo panel) writes this same file, so it's
fine to make the edit there and then tidy up the JSON.

## 3. Add the logos

Save each logo as `assets/images/companies/<id>-<slug>.png`, matching the
`profileImage` path. `src/data/company-images.ts` picks them up automatically,
but only after `npx expo start` is restarted. Without a file, the app shows a
generic business icon, and `check-data` warns.

## 4. Update the docs

In `docs/bond-demo-data.md`:

- add a row to the Companies table
- add a "Profile details" section for each company
- add a row to the proposals table, and update its heading's count
- add the companies to the **Discover order** line, in the same order as
  `DISCOVER_ORDER`
- update "Feed of the other N companies" under the demo user

## 5. Check

```sh
npm run check-data
```

It must report 0 errors. Then run `npm run check` and open Discover to see the
new cards.
