// Checks the demo data in src/data/ against the rules in docs/bond-demo-data.md.
// Run with `npm run check-data`. Errors (broken references, bad values) fail the
// check; warnings (counts that differ from the doc's targets) are only printed.
// The demo panel writes these files too, so run this after editing there.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => JSON.parse(readFileSync(path.join(root, 'src/data', file), 'utf8'));

const { companies, proposals, demoUserId } = read('companies.json');
const { leads } = read('leads.json');
const { plans } = read('plans.json');

// Copied from src/data/plans.ts. Keep them in step.
const CORE_PLAN_IDS = ['free', 'boost', 'plus'];
const PLAN_ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// The Free plan's active-proposal limit (docs/bond-features.md: "max 3 active").
const MAX_ACTIVE_PROPOSALS = 3;

const errors = [];
const warnings = [];
const error = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const duplicates = (ids) => ids.filter((id, i) => ids.indexOf(id) !== i);
const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);

/** Every string inside a value, with the path it was found at. */
function* strings(value, at) {
  if (typeof value === 'string') yield [at, value];
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* strings(v, `${at}[${i}]`);
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) yield* strings(v, `${at}.${k}`);
}

// Companies
const companyIds = new Set(companies.map((c) => c.id));
const proposalIds = new Set(proposals.map((p) => p.id));

for (const id of duplicates(companies.map((c) => c.id))) error('companies', `duplicate id ${id}`);
if (!companyIds.has(demoUserId)) error('companies.json', `demoUserId ${demoUserId} isn't a company`);

// Field set and types come from the demo user's record (distanceMiles can be a
// number or null, so it's checked separately).
const template = companies.find((c) => c.id === demoUserId) ?? companies[0];
for (const c of companies) {
  const at = `company ${c.id}`;
  for (const key of Object.keys(template)) {
    if (!(key in c)) error(at, `missing field ${key}`);
    else if (key !== 'distanceMiles' && typeOf(c[key]) !== typeOf(template[key])) {
      error(at, `${key} should be ${typeOf(template[key])}, is ${typeOf(c[key])}`);
    }
  }
  for (const key of Object.keys(c)) if (!(key in template)) error(at, `unexpected field ${key}`);

  if (!['Micro', 'SME'].includes(c.size)) error(at, `size must be Micro or SME, is ${c.size}`);
  if (!(c.rating >= 0 && c.rating <= 5)) error(at, `rating must be 0–5, is ${c.rating}`);
  if (!(c.distanceMiles === null || c.distanceMiles >= 0)) error(at, 'distanceMiles must be a number of miles or null');

  if (c.gallery?.length !== 3) warn(at, `has ${c.gallery?.length} gallery items, the doc says 3`);
  if (!(c.prompts?.length >= 2 && c.prompts?.length <= 3)) warn(at, `has ${c.prompts?.length} prompts, the doc says 2–3`);
  if (!(c.reviews?.length >= 1 && c.reviews?.length <= 2)) warn(at, `has ${c.reviews?.length} reviews, the doc says 1–2`);

  for (const [i, r] of (c.reviews ?? []).entries()) {
    if (!companyIds.has(r.fromId)) error(at, `review ${i} is from unknown company ${r.fromId}`);
    if (r.fromId === c.id) error(at, `review ${i} is from the company itself`);
    if (!(Number.isInteger(r.stars) && r.stars >= 1 && r.stars <= 5)) error(at, `review ${i} stars must be 1–5`);
  }
  for (const link of c.links ?? []) {
    if (!link.includes('.example')) error(at, `link "${link}" must use the reserved .example domain`);
  }
  if (c.profileImage && !existsSync(path.join(root, c.profileImage))) warn(at, `no image file at ${c.profileImage}`);

  for (const pid of c.proposalIds ?? []) {
    if (!proposalIds.has(pid)) error(at, `proposalIds lists unknown proposal ${pid}`);
    else if (!proposals.find((p) => p.id === pid).companyIds.includes(c.id)) error(at, `lists ${pid}, which doesn't include it`);
  }
  const active = c.proposalIds?.length ?? 0;
  if (active > MAX_ACTIVE_PROPOSALS) error(at, `has ${active} active proposals, the limit is ${MAX_ACTIVE_PROPOSALS}`);
  else if (active !== 1) warn(at, `has ${active} active proposals, the doc says 1`);
}

// Discover only shows companies listed in DISCOVER_ORDER (src/data/discover.ts).
const discoverSource = readFileSync(path.join(root, 'src/data/discover.ts'), 'utf8');
const orderMatch = discoverSource.match(/DISCOVER_ORDER = \[([^\]]*)\]/);
if (!orderMatch) error('src/data/discover.ts', "couldn't find the DISCOVER_ORDER list");
else {
  const order = [...orderMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const id of duplicates(order)) error('DISCOVER_ORDER', `lists ${id} twice`);
  for (const id of order) if (!companyIds.has(id)) error('DISCOVER_ORDER', `lists unknown company ${id}`);
  for (const id of companyIds) if (!order.includes(id)) error(`company ${id}`, 'is missing from DISCOVER_ORDER in src/data/discover.ts, so it never shows on Discover');
}

// Proposals
for (const id of duplicates(proposals.map((p) => p.id))) error('proposals', `duplicate id ${id}`);
for (const p of proposals) {
  const at = `proposal ${p.id}`;
  for (const cid of p.companyIds) {
    if (!companyIds.has(cid)) error(at, `unknown company ${cid}`);
    else if (!companies.find((c) => c.id === cid).proposalIds.includes(p.id)) error(at, `company ${cid} doesn't list it in proposalIds`);
  }
  for (const cid of Object.keys(p.contributions ?? {})) {
    if (!p.companyIds.includes(cid)) error(at, `contribution from ${cid}, which isn't in companyIds`);
  }
}

// Leads
for (const id of duplicates(leads.map((l) => l.id))) error('leads', `duplicate lead for ${id}`);
for (const l of leads) {
  const at = `lead ${l.id}`;
  if (!companyIds.has(l.id)) error(at, "id isn't a company");
  const messages = l.messages ?? [];
  for (const id of duplicates(messages.map((m) => m.id))) error(at, `duplicate message id ${id}`);
  for (const m of messages) if (!['me', 'them'].includes(m.from)) error(at, `message ${m.id} from must be me or them`);
}

// Plans
for (const id of CORE_PLAN_IDS) if (!(id in plans)) error('plans', `missing core plan ${id}`);
for (const id of Object.keys(plans)) if (!PLAN_ID_PATTERN.test(id)) error('plans', `plan id "${id}" must be lowercase words joined by -`);

// Owner names appear only on the owner's own Profile and in Leads chats.
for (const owner of companies) {
  if (!owner.ownerName) continue;
  const places = [
    ...companies.flatMap((c) => [...strings({ ...c, ownerName: undefined }, `company ${c.id}`)]),
    ...proposals.flatMap((p) => [...strings(p, `proposal ${p.id}`)]),
  ];
  for (const [at, text] of places) {
    if (text.includes(owner.ownerName)) error(at, `mentions owner name "${owner.ownerName}" (${owner.id}), which only belongs on their Profile and in Leads`);
  }
}

for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);
console.log(`\n${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
