# Keyword Research — Sthuthi Web

**Document version:** v1
**Last updated:** 2026-09-19
**Mode:** No SEO tool or Search Console connected this session. Every volume/difficulty number below is **Estimated** (my judgment, not a tool export) unless marked **Measured**. The keyword strings themselves *are* Measured — pulled live from Google Autocomplete via the zero-dependency helper script, which returns real suggestion data (not volume). Treat this doc as directional until a real SEO tool or GSC account gets connected and these estimates get replaced with actual numbers.

---

## Methodology

Ran the local autocomplete helper (`suggest.py`, hits `suggestqueries.google.com`, unofficial/undocumented endpoint) against 10 seed terms spanning the four service pillars already defined in `product-marketing.md`: agentic product engineering, AI/MCP integration, design systems, and commerce/content platforms, plus the overall category term. Each seed returned up to 10 direct suggestions plus (for the first seed) a 27-way expansion yielding 177 total variations. Full raw output is in the Appendix.

No competitor domains were named for this pass (the original ask was content-gap-analysis; switched to keyword research per your choice since no competitors were given). That means this is pure demand-side discovery — what people actually type — not a comparison against anyone's existing rankings. Difficulty estimates below are based on general competitiveness signals visible in the autocomplete tail itself (how many geo-suffixes, how commercial the modifiers are, how crowded the phrase "feels") plus general knowledge of the AI-dev-services SEO landscape, not a DR/backlink tool.

---

## Phase 1: Scope

**Product:** Sthuthi Web — agentic AI product engineering studio. Builds production multi-agent platforms, AI/MCP integrations, design systems, and commerce/content infrastructure. B2B, project-based, no public pricing.

**Audience:** Two buyer types, per `product-marketing.md`:
- Founder/CEO of a small AI-native company (the ShelVey/Kenect/Amro/VranceFlex pattern) — needs a full product built
- Technical lead at an existing company — needs AI/MCP integration work done inside something that already exists

**Business goal:** Contact-form leads ("Open a new entry").

**Domain Rating:** Effectively zero — brand-new site, not yet indexed by Google as of this writing. This matters for keyword selection: head terms with real competition are not winnable in year one regardless of content quality. Everything prioritized below is chosen with that constraint in mind — long-tail and freshly-emerging terms first, not a assault on "agentic ai development company."

**Geography:** English, global. No single-region focus, though the Amro suite's own market (UK SMBs) is worth keeping in mind if you ever want a regional angle.

**Language:** English only.

---

## Phase 2: Discover (seed terms run)

1. `agentic AI development` — expanded (27-way, 177 results)
2. `AI agent development company`
3. `MCP server development`
4. `AI SaaS design system` — returned zero suggestions (no autocomplete demand for this exact phrase — real finding, see Phase 4)
5. `human in the loop AI agent`
6. `custom AI integration`
7. `AI product studio`
8. `agentic AI consulting`
9. `AI component library`
10. `AI chatbot development company`
11. `hire AI agent developer`

Seeds were chosen to map directly onto the four `SERVICES` entries in `registry-data.ts` (Agentic Product Engineering, AI Integration & MCP Tooling, Design Systems & Component Libraries, Commerce & Content Platforms) plus the overall category, so every keyword found ties back to something the site can already prove with a real registry entry — no keyword here needs new content invented from nothing.

---

## Phase 3: Variations

The 27-way expansion on `agentic AI development` surfaced the clearest patterns in how this space searches. Grouping the 177 raw suggestions by modifier type:

**Course/education modifiers** (skip — wrong audience): "agentic ai development course," "...tutorial," "...for beginners," "...coursera," "...books" — this is people learning to build agentic AI themselves, not people hiring a studio to build it for them. High volume, zero buyer fit.

**Platform/framework modifiers** (informational, low buyer-intent but good for authority): "...tools," "...platforms," "...framework," "...github," "...architecture," "...azure," "...aws" — technical evaluators researching how to build this themselves before (maybe) deciding to hire out. Worth one authority piece, not a whole cluster.

**Geographic + "company" modifiers** (commercial, but crowded): "...development company in india," "...in usa," "...in dubai," "...in bangalore," "...in kolkata," "...in chennai," "...in florida," "...in australia" — this pattern showed up identically for `AI agent development company` and `AI chatbot development company` too. It's the fingerprint of an outsourcing/dev-shop SEO market: dozens of firms in India, the Gulf, and elsewhere all targeting "[service] company in [city]" for price-shopping buyers. Ranking here means competing on price against firms with lower overhead, not on the production-discipline story that's actually Sthuthi Web's edge. **Recommendation: don't chase this pattern.**

**Vendor/attribution modifiers** (navigational, not applicable): "agentic ai developed by," "agentic ai developed by which company," "agentic ai developer deloitte," "agentic ai developer deloitte salary" — people asking who makes agentic AI generally, or researching Deloitte's agentic AI hiring/salary. Not your buyer.

**Certification/career modifiers** (skip): "agentic ai development certification," "agentic ai developer beta," "agentic ai developer job description," "agentic ai developer demand" — job-seekers and career-changers, not buyers.

**MCP-specific modifiers** (the strongest cluster found): "mcp server development guide," "...best practices," "...tutorial," "...services," "...python," "...company," "...cost," "...tools," "...course." This cluster is fresher (MCP as a concept is under two years old) and hasn't yet accumulated the geo-suffix outsourcing pollution seen everywhere else. This is the single best opportunity in the whole dataset — see Quick Wins.

**Component-library modifiers** (clean, on-thesis): "ai component library react," "...figma," "...ui component library," "...chat component library," "...sdk component library," "...first component library," "...native component library" — small volume individually, but every single one matches something AmroUI or AnUIme can already prove.

**"AI product studio" — a false-positive seed.** Autocomplete returns almost entirely AI photo/video generation tools ("ai product studio free," "ai studios product to video," "ai product photography studio," "google ai product studio"). This phrase has been captured by a completely different market (AI-generated product photography for e-commerce). Using "AI product studio" as a category descriptor anywhere on the site risks attracting that audience by accident and signals the wrong category to search engines trying to classify the page. **Do not use this phrase as positioning language.**

---

## Phase 4 & 5: Classify and Score

Scoring formula: `Opportunity = (Volume × Intent Value) / Difficulty`, Intent Value: Informational = 1, Navigational = 1, Commercial = 2, Transactional = 3. All volume and difficulty figures are **Estimated**.

| Keyword | Intent | Volume (Est./mo) | Difficulty (Est., 1-100) | Opportunity Score | Reasoning |
|---|---|---|---|---|---|
| `ai chatbot development company` | Commercial | 2,000 | 65 | 61.5 | Real volume, but see Phase 3 — dominated by geo-suffix outsourcing SEO. High score on paper, bad fit in practice. |
| `agentic ai development company` | Commercial | 1,200 | 55 | 43.6 | Same outsourcing-market pattern as above, one tier down in volume. |
| `mcp server development` | Informational/Commercial (mixed) | 800 | 40 | 40.0 | Fresh term, rising interest, not yet colonized by outsourcing SEO. Best head term in the dataset for actual fit. |
| `human in the loop ai agent` | Informational | 500 | 45 | 11.1 | Lower raw score but direct positioning match — see GEO section, this is worth more than the number alone suggests. |
| `hire ai agent developer` | Transactional | 200 | 35 | 17.1 | Small volume, but transactional intent value (3x) and low difficulty make it efficient. |
| `agentic ai development for beginners` | Informational | 400 | 30 | 13.3 | Real volume, wrong audience (learners, not buyers). Skip despite the score. |
| `ai component library react` | Commercial | 300 | 40 | 15.0 | Direct match to AmroUI/AnUIme proof points. |
| `agentic ai consulting services` | Commercial | 250 | 35 | 14.3 | Cleaner commercial cluster than "development company" — less geo-noise in the autocomplete tail. |
| `custom ai integration services` | Commercial | 150 | 30 | 10.0 | Direct match to Service 02 (AI Integration & MCP Tooling). |
| `mcp server development services` | Transactional | 90 | 25 | 10.8 | Small but winnable now, before this term gets crowded the way "chatbot development company" already is. |
| `ai native component library` | Informational | 70 | 20 | 3.5 | Very small, but effectively free to win, and it's exactly what AmroUI/AnUIme are. |
| `ai product studio` | Navigational (polluted) | N/A | N/A | N/A | Not a usable term — see Phase 3. Excluded from all scoring. |
| `ai saas design system` | — | ~0 | — | — | Zero autocomplete suggestions returned. No measurable search demand for this exact phrase. Don't build a page targeting it specifically; fold the concept into the broader "component library" cluster instead. |

**Reading this table straight:** the two highest-scoring keywords by the raw formula (`ai chatbot development company`, `agentic ai development company`) are the two you should deprioritize, because the formula can't see that the ranking difficulty comes from a price-competitive outsourcing market that doesn't overlap with your actual buyer or your actual differentiation. Opportunity scores are a starting filter, not a final answer — Phase 3's qualitative read on *who* is searching each term matters as much as the number.

---

## Phase 6: GEO Check (AI-answer-citation opportunities)

Two genuinely strong openings, both because they're queries an AI answer engine would want to cite a concrete example for, and Sthuthi Web has one:

**"what is the human in the loop approach in agentic ai"** — a clean definitional query. Most existing content answering this is generic enterprise-AI explainer material with no real product example. Sthuthi Web's registry has an actual, shipped, named pattern for this — the `InlineApprovalCard` component seen live on AmroUI's own site, plus the explicit "every send held for human approval" language already used to describe AmroGen, VranceFlex, and SEOForge. A piece answering this question with a real screenshot of that pattern in production is a stronger citation candidate than another paragraph of theory.

**"human in the loop vs agentic ai"** — a comparison query, which AI answer engines specifically favor citing structured, example-backed content for over opinion pieces. This is the single best piece to write first: it costs almost nothing (the evidence already exists across four registry entries), and it directly reinforces the site's own stated charter ("nothing ships or sends... without a human-approval gate").

**Secondary GEO signal worth tracking, not acting on yet:** the MCP cluster ("mcp server development guide," "mcp server development best practices") is exactly the kind of how-to/definitional territory AI answer engines are actively still forming citation patterns for, since MCP is new enough that authoritative content is thin. Being early here with a real, working example (ShelVey's 52+ MCP integrations) has outsized upside relative to the current low competition — but it's a Growth-tier bet, not a Quick Win, because it needs a real technical write-up, not just a landing page.

---

## Phase 7: Topic Clusters

### Pillar 1 — Agentic Product Engineering (maps to Service 01)
- **Cluster: Human-approval-gate patterns**
  - `human in the loop ai agent` (Informational, 500/mo est.)
  - `human in the loop vs agentic ai` (Informational/Comparison, GEO priority)
  - `human in the loop strategy for agentic ai` (Informational, long-tail)
  - Evidence already on site: ShelVey AI (dual AI+human approval), VranceFlex (mandatory approval queue, "no autopilot setting"), AmroGen ("nothing is sent until you approve it")
- **Cluster: Agentic development landscape (authority-building, not lead-gen)**
  - `agentic ai development tools`, `...platforms`, `...framework`, `...architecture` (Informational)
  - Purpose: one well-written landscape piece for topical authority and internal linking, not expected to convert directly

### Pillar 2 — AI Integration & MCP Tooling (maps to Service 02)
- **Cluster: MCP server development**
  - `mcp server development` (mixed intent, best head term available)
  - `mcp server development services` (Transactional)
  - `mcp server development best practices` (Informational)
  - `mcp server development cost` (Commercial — buyers actively pricing this out; worth a direct, honest answer page since you have no public pricing generally, but could give a real cost-driver breakdown the way the parent site does for custom certification cost)
  - Evidence already on site: ShelVey AI's 52+ connected MCP servers, AnUIme's own MCP server for coding-agent component discovery
- **Cluster: Custom AI integration**
  - `custom ai integration services` (Commercial)
  - `custom ai integration` (Commercial, broader)

### Pillar 3 — Design Systems & Component Libraries (maps to Service 03)
- **Cluster: Owned/open component systems**
  - `ai component library react` (Commercial)
  - `ai native component library` (Informational, near-zero competition)
  - `ai ui component library` (Informational)
  - `ai chat component library` (Informational — direct match to AmroUI's conversational component set)
  - Evidence already on site: AmroUI (229 components, open-source, `@amro-ui/react`), AnUIme (51 components, MCP-discoverable, open-source)

### Pillar 4 — Commissioning / Hiring Intent (routes to Contact)
- **Cluster: Consulting and hiring**
  - `agentic ai consulting services` (Commercial)
  - `hire ai agent developer` (Transactional)
  - `hire ai agent development company` (Transactional, longer variant)
  - Purpose: these should route as directly as possible to `/contact`, with copy written for someone ready to act, not someone still researching

### Explicitly excluded clusters
- Education/career terms (course, tutorial, certification, salary, job description) — wrong audience entirely, high volume is a trap here
- Geo-suffixed "development company in [city]" pattern — real volume, wrong competitive set (outsourcing/price market)
- "AI product studio" as a standalone term — captured by an unrelated market (AI photo/video generation)

---

## Phase 8: Prioritized Recommendations

### Quick Wins (low difficulty, on-thesis, content can be written from what's already true)

1. **`mcp server development services`** (Transactional, Vol. ~90/mo est., Diff. 25) — A dedicated page or section under Service 02, built around ShelVey AI's real 52+ MCP integration count as the proof point. Low volume but essentially uncontested right now; MCP-specific commercial terms haven't been colonized by the outsourcing-SEO pattern seen everywhere else in this space yet.
2. **`ai native component library`** (Informational, Vol. ~70/mo est., Diff. 20) — Near-zero competition. A short, honest section or page tied to entry 006 (AnUIme) and/or the AmroUI sub-entry, describing what "native" means in this context (built for agent/assistant UI patterns specifically, not retrofitted from a generic kit).
3. **`human in the loop vs agentic ai`** (Informational/Comparison, GEO priority) — Highest-leverage piece in this entire list relative to effort. The evidence already exists across four registry entries (ShelVey, VranceFlex, AmroGen, SEOForge); this is assembly, not new research.

### Growth (worth building toward; higher difficulty or requires new content depth)

4. **`agentic ai consulting services`** (Commercial, Vol. ~250/mo est., Diff. 35) — Needs a proper dedicated page, not just a row in the existing 4-item Services accordion. Should read as designed for someone ready to scope a project, not someone browsing capabilities.
5. **`hire ai agent developer`** (Transactional, Vol. ~200/mo est., Diff. 35) — Needs page copy written specifically for transactional intent: what engaging Sthuthi Web actually looks like (process, not just capability), distinct from the existing "What we build" framing.
6. **`mcp server development`** (mixed intent, Vol. ~800/mo est., Diff. 40) — The single best head term in the dataset for actual audience fit, but it needs a real technical piece (a guide or landscape page), not a thin service-page paragraph, to have a shot at ranking. Treat as a Q2-type investment, not a same-week win.

### Long-term / Watch List

7. **`what is the human in the loop approach in agentic ai`** — definitional GEO target; pair with the Quick Win comparison piece above rather than writing separately.
8. **MCP authority cluster** (`mcp server development guide`, `...best practices`, `...architecture`) — MCP is young enough that authoritative content is still thin industry-wide. Being early with real, working examples (ShelVey, AnUIme) has real upside, but this is a multi-piece content investment, not a single page.

### Explicitly deprioritized (do not target as primary keywords)

- `ai chatbot development company` (Vol. ~2,000/mo est.) — highest raw volume in the dataset, but the ranking competition is a geo-suffixed outsourcing/price market (India, UK, Gulf, Australia city-level pages) that doesn't overlap with Sthuthi Web's actual differentiation (production discipline, not lowest-cost delivery).
- `agentic ai development company` (Vol. ~1,200/mo est.) — same pattern, one tier down.
- `agentic ai development for beginners` and the whole education/certification/career modifier group — real volume, wrong audience (learners and job-seekers, not buyers).
- `ai product studio` — captured by an unrelated market (AI photo/video generation tools). Don't use this as positioning language anywhere on the site, not just in content targeting.

---

## Content Calendar (first 6 weeks)

| Week | Piece | Target keyword(s) | Format | Maps to |
|---|---|---|---|---|
| 1 | "Human in the loop vs. fully autonomous agents" | human in the loop vs agentic ai; what is the human in the loop approach in agentic ai | Comparison/definitional article | Service 01, GEO priority |
| 2 | MCP integration service page | mcp server development services | Dedicated service page | Service 02 |
| 3 | "Why we ship open-source design systems" | ai native component library; ai component library react | Article + registry cross-links (AmroUI, AnUIme) | Service 03 |
| 4 | Agentic AI consulting services page | agentic ai consulting services | Dedicated commercial page | Contact/commissioning |
| 5 | "What engaging Sthuthi Web actually looks like" | hire ai agent developer; hire ai agent development company | Process-focused page, transactional intent | Contact/commissioning |
| 6 | MCP landscape/guide piece (start of authority cluster) | mcp server development; mcp server development best practices | Long-form technical guide | Service 02, long-term authority |

---

## Success Metrics

Since no GA4 property or Search Console is connected to `web.sthuthi-tech.com` yet (confirmed in `product-marketing.md` — Current metrics: Not yet tracked), there is no baseline to measure against today. Recommended tracking once analytics goes live:

- **Indexation:** confirm all 6 new pages above get indexed within 2-4 weeks of publishing (`site:web.sthuthi-tech.com` spot-check, or GSC coverage report once connected)
- **Quick Win rankings:** track position for the 3 Quick Win keywords monthly — these are low-difficulty enough that movement should be visible within 4-8 weeks
- **GEO citation:** periodically check whether the "human in the loop vs agentic ai" piece gets surfaced in AI-answer results (ChatGPT/Perplexity/AI Overviews) for that query and its variants — no automated tool for this without a GEO-monitoring connector, manual spot-check quarterly
- **Contact-form attribution:** once GA4 is live, tag which landing page a contact-form submission arrived from, to see whether Growth-tier pages (consulting services, hire-a-developer) actually convert better than the current generic Services page

---

## Next Steps

1. Connect a real SEO tool (Ahrefs/Semrush) or Google Search Console to replace every Estimated figure in this doc with Measured data — this entire report should be treated as a starting hypothesis, not a final plan, until that happens.
2. Write the Week 1 piece first — it's the highest-leverage, lowest-cost item on this whole list.
3. Once 3-4 of these pages are live and indexed, this is a good candidate to revisit with `content-gap-analysis` — by then you may have real competitors to name (other small agentic-AI studios publishing similar content), which would unlock the comparison-based analysis this pass couldn't run.
4. Consider running `serp-analysis` on the two Quick Win definitional/comparison queries before writing them, to see exactly what's currently ranking and what a stronger piece needs to beat.

---

## Appendix: Raw Autocomplete Data

### Seed: "agentic AI development" (27-way expansion, 177 total results, showing full first-pass set)

agentic ai development; agentic ai development course; agentic ai development meaning; agentic ai development tools; agentic ai development services; agentic ai development tutorial; agentic ai development platforms; agentic ai development framework; agentic ai development github; agentic ai development lifecycle; agentic ai development and orchestration; agentic ai development and deployment; agentic ai development azure; agentic ai development architecture; agentic ai development aws; agentic ai app development; agentic ai agent development; agentic ai assisted development; agentic a.i. android development; agentic ai development with azure & semantic kernel; agentic ai development books; agentic ai development best practices; agentic ai developed by; agentic ai developed by which company; agentic ai business development; agentic ai based development; agentic ai developer beta; agentic ai development for beginners; github agentic ai developer beta; ai agentic development power bi; agentic ai development certification; agentic ai development course at the boston institute of analytics; agentic ai development company in india; agentic ai development company in usa; agentic ai development cycle; agentic ai development chandigarh; agentic ai development coursera; agentic ai development company ninehertz; agentic ai development company osiz; agentic ai development definition; agentic ai driven development; agentic ai developer deloitte; agentic ai developer deloitte salary; agentic ai drug development; agentic ai spec driven development; agentic ai developer job description; agentic ai test driven development; ai agentic development environment; agentic ai development examples *(truncated at capture time — full 177-result set available by re-running the script if needed)*

### Seed: "AI agent development company"
ai agent development company; ...in india; ...in chennai; ...in usa; ...in florida; ...in kolkata; ...in dubai; ...in bangalore; ...in australia; ...osiz

### Seed: "MCP server development"
mcp server development guide; mcp server development; ...best practices; ...tutorial; ...services; ...python; ...company; ...cost; ...tools; ...course

### Seed: "AI SaaS design system"
*(zero suggestions returned — no measurable autocomplete demand for this exact phrase)*

### Seed: "human in the loop AI agent"
human in the loop ai agents; human in the loop vs agentic ai; human in the loop strategy for agentic ai; human in the loop is critical in agentic ai because; towards effective human in the loop assistive ai agents; n8n ai agent human in the loop; what is the human in the loop approach in agentic ai; artificial intelligence in transcriptomics from human in the loop to agentic ai; oracle ai agent studio human in the loop; what is the primary purpose of human in the loop in ai agent systems

### Seed: "custom AI integration"
custom ai integration; custom ai integration services; what is ai integration

### Seed: "AI product studio"
ai product studio; ...free; ai studios product to video; ai studio product photo; ai studios product avatar; google ai product studio; ai product photography studio; ai product design studio

### Seed: "agentic AI consulting"
agentic ai consulting; ...services; ...firm; ...companies; ...boutique; ...jobs; agentic ai consultant salary; agentic ai consultant deloitte

### Seed: "AI component library"
ai component library; ...react; ...figma; ai ui component library; ai chat component library; ai sdk component library; ai first component library; ai native component library

### Seed: "AI chatbot development company"
ai chatbot development company; ...in india; ...in usa; ...in australia; ...chennai; ...in bangalore; ...in uk; ...in hyderabad

### Seed: "hire AI agent developer"
hire ai agent developer; hire ai agent development company; hire dedicated ai agent developers; ai developer job description; jobs for ai developer; how to hire a talent agent *(last result is noise — "talent agent" homograph collision, not relevant)*

---

## Changelog
*Newest first.*
- v1 (2026-09-19) — Initial keyword research pass. Demand-side discovery only (no named competitors given — see `product-marketing.md` for why content-gap-analysis was redirected here). All volume/difficulty figures Estimated; keyword strings themselves are Measured via live Google Autocomplete pulls.
