# JAMP INVEST — Investor Terminal UI Specification

**Version:** 0.1.0  
**Status:** DRAFT — interface contract; no live market-data integration is implied  
**Module:** JI-09  
**Parent specification:** `docs/JAMP_INVEST_SPEC.md`

## 1. Product experience

JAMP INVEST is a visual investment research terminal, not a catalogue of generic product cards. The primary object is an **asset dossier**. The interface must let an investor inspect an instrument, its market context, financial/technical profile, post-quantum migration evidence, and unresolved risks without confusing presentation with verification.

The visual language is a restrained dark research terminal: dense but readable information, strong typographic hierarchy, chart surfaces, asset identity media, compact status labels, and a persistent evidence/provenance layer. Avoid decorative gradients that imply a positive verdict.

## 2. Information architecture

### Global shell
- Left navigation: Overview, Markets, Watchlist, Comparisons, Evidence Changes, Sources, Settings.
- Top bar: global instrument search, selected market/quote context, retrieval time, and account/session state from the existing application.
- Main content area: responsive desktop-first terminal; tablet and mobile layouts must remain usable without horizontal overflow.
- Do not create a second frontend, authentication flow, API server, or session mechanism. Integrate through the existing JAMP frontend and documented backend seams after inspection.

### Overview workspace
1. **Market context strip:** market status and broad market metrics only when sourced, timestamped, and licensed. Missing values render UNKNOWN, never zero.
2. **Watchlist / asset universe:** compact rows with asset identity, logo/media, symbol, quote, 24h change, and freshness. Every value is bound to an observation and source. No fabricated sparklines.
3. **Research queue:** assets with new evidence, stale observations, unresolved conflicts, or incomplete assessments. The queue is ordered by explicit event/freshness metadata, not an opaque quality score.
4. **Post-quantum watch:** dimension-level coverage and status counts. Do not show a readiness percentage unless a future approved method defines and validates it.
5. **Recent evidence changes:** source additions, protocol releases, filings, security advisories, and changed claims with exact timestamps and evidence references.

### Asset dossier
The dossier is the core screen and must include:
- **Identity hero:** official asset/company name, ticker, asset type, chain/network/contract or exchange/share class, and a prominent verified logo or issuer/product image.
- **Market panel:** price, quote currency, 24h/period change, volume, market capitalization, circulating supply or equity shares where methodology permits; each metric shows provider, as-of time, and freshness.
- **Price history:** time-series chart with range selection, unit/quote selector, gaps preserved, and source/methodology disclosure. No interpolation that hides missing intervals.
- **Research tabs:** Overview, Market, Fundamentals, Technology, Security, Post-Quantum, Governance, Regulatory, Evidence.
- **Risk and uncertainty rail:** UNKNOWN, NOT_ASSESSED, STALE, INCONCLUSIVE, CONTRADICTED, AMBIGUOUS and conflicts must remain visible and semantically distinct.
- **Evidence drawer:** source identity, publication/retrieval timestamps, captured artifact reference, digest, acquisition method, limitations, and claim-to-evidence lineage.

### Comparison workspace
- Compare instruments only on compatible definitions, periods, units, currencies, and source coverage.
- Missing or incompatible values display as unavailable with reason; do not normalize them into a score.
- Post-quantum comparison is a matrix of migration dimensions, not a league table.

## 3. Visual identity and image contract

Images are functional identity data, not decoration.

For each asset image store:
- `asset_id`, `media_type`, `media_uri`, `media_role` (logo, issuer mark, product, protocol visual), `source_id`, `source_uri`, `retrieved_at_utc`, `license_status`, `attribution`, `content_digest` when captured, and `verification_status`.
- Use official issuer/project media or a provider whose redistribution terms have been reviewed.
- Do not scrape arbitrary image search results into production.
- Do not treat an image as evidence of asset identity or investment quality.
- If media is absent, inaccessible, stale, or unlicensed, show a neutral symbol/initial fallback with an explicit MEDIA_UNKNOWN or MEDIA_UNAVAILABLE label. Never show a broken-image icon or silently substitute a different asset's image.
- Preserve aspect ratio and provide alt text; image failure must not break the dossier.

## 4. Data rendering and epistemic states

Every displayed fact must be traceable to an observation and include the relevant as-of/retrieval time. Render source and freshness close to the value, not hidden only in a tooltip.

Required display distinctions:
- VERIFIED — bounded claim passed its verification rule.
- OBSERVED — source value captured; not independently verified.
- INFERRED — derived interpretation with method and inputs shown.
- INCONCLUSIVE / UNKNOWN / NOT_ASSESSED — insufficient evidence or no assessment.
- STALE — freshness policy exceeded.
- CONTRADICTED / AMBIGUOUS — conflict preserved and surfaced.

A positive color is not a verdict. Do not use a single red/green badge to summarize an entire asset. Do not show sample fixtures as live market data. Any demo mode must carry a persistent `DEMO DATA — NOT LIVE` banner.

## 5. Post-quantum screen

Show the ten dimensions from `POST_QUANTUM_ASSET_MATRIX.md` as individually inspectable rows:
1. Cryptographic inventory and use sites.
2. Public-key / attack-surface exposure.
3. PQ algorithm and standard selection.
4. Production implementation.
5. Coverage of accounts, funds, validators, bridges, signing and recovery.
6. Migration and key rotation.
7. Compatibility, downgrade and replay protections.
8. Independent cryptographic review.
9. Operational performance and failure behavior.
10. Governance, rollout, rollback and legacy sunset.

Each row shows status, required evidence, captured evidence, coverage gaps, last observation, reviewer, and limitations. Overall asset status is NOT_ASSESSED until an explicit assessment is completed. Roadmap, testnet, partial deployment, and standards adoption must not be represented as production readiness.

## 6. Accessibility and interaction

- Keyboard-operable navigation, search, tabs, drawers, and chart controls.
- Semantic headings, labels, table headers, and accessible status text.
- Do not communicate status by color alone.
- Respect reduced-motion preferences.
- Responsive layout at 320px, tablet, and desktop widths.
- Charts require text summaries and accessible data tables.

## 7. API and implementation boundary

- Reuse the existing React/Vite application and existing authenticated BFF/session boundary.
- Do not invent endpoints or assume a market-data provider is approved.
- The first UI slice may use typed, clearly marked local fixtures for layout and interaction only. Fixtures must never be presented as current prices, verified findings, or real post-quantum assessments.
- Production data binding is blocked until INVEST-01 source licensing, provider selection, canonical asset identity, and backend contract decisions are resolved.
- Keep raw provider payloads, normalized observations, derived metrics, and UI view models separate.
- UI must not make outbound market-data requests directly from the browser unless a reviewed architecture explicitly permits it.

## 8. Acceptance criteria

| ID | Criterion | Evidence required |
|---|---|---|
| UI-AC-01 | Investor terminal is integrated into the existing JAMP frontend; no parallel app/auth/backend | Changed-file review and navigation/E2E test |
| UI-AC-02 | Asset dossier displays canonical identity and a media slot with safe fallback | Component tests for valid, missing, failed and unlicensed media |
| UI-AC-03 | Demo fixtures are unmistakably labelled and contain no claims of live pricing | UI test asserting persistent DEMO banner and fixture labels |
| UI-AC-04 | Unknown, stale, conflicting and not-assessed states remain distinct | Status rendering tests |
| UI-AC-05 | Market values expose source and as-of time; missing values do not become zero | Contract and rendering tests |
| UI-AC-06 | PQ view renders ten independent dimensions without a composite readiness score | UI test and screenshot review |
| UI-AC-07 | Responsive and keyboard-accessible core flows | Playwright viewport and keyboard tests |
| UI-AC-08 | Existing dashboard flows and authentication remain unchanged | Existing frontend build and E2E regression suite |
| UI-AC-09 | Frozen Core remains byte-identical | Exact blob check for `src/jamp/run.py` |
| UI-AC-10 | Production feeds remain disabled until source/license/API gates are approved | Configuration and code review |

## 9. Delivery slices

- **UI-01:** shell, navigation, responsive layout, demo banner, asset universe.
- **UI-02:** asset dossier and media contract/fallback.
- **UI-03:** market chart and metric panels using explicitly labelled fixtures only.
- **UI-04:** post-quantum matrix and evidence drawer.
- **UI-05:** comparisons, accessibility, E2E and regression hardening.
- **DATA-01:** separate future work item for approved providers, licensing, acquisition, and API contracts.

UI implementation does not activate JI-09, establish TRL, approve production data feeds, or authorize merge to main.
