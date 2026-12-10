# JAMP INVEST — Product and Architecture Specification

**Version:** 0.1.0  
**Status:** DRAFT — documentation baseline, not implementation approval  
**Module:** JI-09  
**Branch:** `ji-09-jamp-invest`  
**Parent:** `jamp-innovation`

## 1. Product purpose

JAMP INVEST is an evidence-first research and due-diligence product for crypto-assets and publicly traded securities.

It presents an inspectable asset dossier rather than an opaque investment recommendation. An investor should be able to answer:

- What is this instrument and how is it identified?
- What is its observed market state, at what time, from which provider?
- What do official financial disclosures and protocol documents say?
- What security and post-quantum migration evidence exists?
- Which findings are independently verified, merely observed, inferred, stale, contradicted, or unknown?
- Which calculations can be reproduced from retained inputs?
- What material risks and unresolved questions remain?

**Product rule:** AI may discover and summarize candidate information. JAMP records provenance, checks bounded claims, preserves conflicts, and exposes the evidence state. Model agreement is not independent corroboration.

## 2. Product boundary

### Included

- Crypto-assets and public equities in a common instrument registry.
- Asset identity and issuer/project profiles.
- Market observations: price, volume, liquidity proxies, volatility, market capitalization where provider methodology permits.
- Financial statements and issuer disclosures for equities.
- Protocol architecture, cryptographic primitive inventory, security advisories, audit history, governance and upgrade evidence for crypto-assets.
- Post-quantum readiness dossier.
- Evidence-backed risk dimensions and historical change tracking.
- Watchlists and user-maintained portfolios as read-only analytics inputs.
- Exportable evidence dossier and alerting on evidence changes.

### Excluded from v0.1

- Brokerage, custody, execution, payment routing, lending, staking, or exchange functionality.
- Personalized investment advice or automated buy/sell recommendations.
- Guaranteed forecasts, target prices, or return promises.
- Autonomous portfolio rebalancing or trading.
- A single universal safety, quality, or investment score.
- Claims of cryptographic safety based solely on an issuer roadmap, marketing page, AI answer, or source-code presence.
- Production market-data redistribution before licensing review.

## 3. Logical architecture

```
Investor UI / API
      |
      v
Investment Domain Service
  |        |         |
  |        |         +--> Portfolio / Watchlist (read-only analytics)
  |        +------------> Deterministic Metric Engine
  +---------------------> Asset & Instrument Registry
      |
      v
Research Orchestrator (AI/search sensors; replaceable)
      |
      +--> Market Data Adapters
      +--> Official Filing Adapters
      +--> Protocol / Repository Adapters
      +--> Standards / Security Advisory Adapters
      |
      v
JAMP Evidence Integration Boundary
  Observations -> Provenance -> Claim binding
  -> Conflict preservation -> Bounded verification -> Replay
      |
      v
Existing JAMP evidence infrastructure / Frozen Core
```

The diagram is logical, not a claim that these adapters or APIs already exist. The first implementation must inspect actual repository interfaces and use supported integration seams. It must not modify `src/jamp/run.py`.

### Component responsibilities

| Component | Responsibility | Must not do |
|---|---|---|
| Asset Registry | Canonical identity, instrument type, chain/network, contract/ticker, issuer, aliases | Merge ambiguous identities silently |
| Source Adapters | Acquire source-native records and metadata | Rewrite or discard raw source payloads |
| Research Orchestrator | Discover claims and candidate sources | Declare truth or qualification |
| Claim Binder | Bind a bounded claim to exact asset, field, period, source and observation | Bind evidence to a loosely matching entity |
| Deterministic Metric Engine | Calculate metrics from identified inputs and versioned formulas | Invent missing values or mix incompatible units |
| PQ Readiness Evaluator | Evaluate each migration dimension against explicit evidence requirements | Infer readiness from plans or marketing statements |
| Evidence Store/Integration | Preserve RAW, DERIVED, EXTERNAL and SIMULATED records with lineage | Overwrite raw evidence |
| Investor UI | Display facts, risks, unknowns, conflicts, freshness and methodology | Hide uncertainty behind a composite grade |

## 4. Canonical data model

Every record must be versioned and time-bounded.

### 4.1 Asset identity

Required fields:

- `asset_id`: stable JAMP identifier.
- `asset_type`: `CRYPTO_ASSET | EQUITY | ETF | OTHER_SECURITY`.
- `canonical_name`.
- `symbol`: display field only; never a unique key by itself.
- `issuer_or_protocol`.
- `jurisdiction`: where applicable, otherwise UNKNOWN.
- `identifiers[]`: identifier type, value, namespace, source, validity interval.
- `network_and_contract`: required where applicable to distinguish token instances.
- `share_class_and_exchange`: required where applicable to distinguish securities.
- `identity_status`: VERIFIED | AMBIGUOUS | UNKNOWN.

Ticker reuse, wrapped tokens, bridged tokens, forks, redenominations, share classes, and delisted instruments must remain distinguishable.

### 4.2 Source observation

Required fields:

- `observation_id`, `source_id`, `source_type`.
- `retrieved_at_utc`, `published_at_utc` when known.
- `source_version_or_document_id`.
- `subject_asset_id`, `field_path`, `period_or_as_of`.
- `raw_artifact_ref`, `media_type`, `byte_size`, `sha256` when captured.
- `provider_timestamp`, `provider_timezone`, `quote_currency`, `units` as applicable.
- `acquisition_method`, `adapter_version`, `limitations`.

A digest proves byte identity only. It does not prove authenticity, correctness, or truth.

### 4.3 Claim and verdict

A claim is bounded by subject, predicate, value, unit, period, source scope, and observation time. Store the claim separately from its supporting observations and derived verdict.

Use existing JAMP epistemic vocabulary where compatible. At minimum, INVEST presentation must distinguish:

- `VERIFIED`: bounded verification rule passed with usable evidence.
- `CONTRADICTED`: usable evidence conflicts with the bounded claim.
- `INCONCLUSIVE`: evidence exists but cannot resolve the claim.
- `UNKNOWN`: required evidence absent or unavailable.
- `STALE`: evidence exceeds its declared freshness policy.
- `AMBIGUOUS`: asset identity or evidence conflict cannot be resolved.
- `NOT_ASSESSED`: no assessment has been run.

These labels are not interchangeable with UI colors or a general asset grade. Preserve provider-level, claim-level, and aggregate-level semantics separately. Do not create a new global precedence rule.

## 5. Asset evaluation model

JAMP INVEST must not compress heterogeneous evidence into one opaque score. Present independent dimensions, each with its own status, evidence coverage, freshness, limitations, and change history.

| Dimension | Crypto-asset evidence | Equity evidence |
|---|---|---|
| Identity | Chain, contract, network, token standard, canonical project | Issuer, ticker, exchange, share class, identifiers |
| Market | Price, volume, liquidity, supply, volatility, venue concentration | Price, volume, float, market capitalization, volatility |
| Fundamentals | Token economics, protocol usage, fees, treasury, supply schedule | Revenue, margins, cash flow, debt, assets, dilution |
| Technology | Protocol architecture, releases, dependencies, upgrade process | Product/technology disclosures, IP, dependency exposure |
| Security | Audits, vulnerabilities, incidents, key management, validators/bridges | Cyber disclosures, incidents, controls, third-party dependencies |
| Post-quantum | Primitive inventory, migration plan, implementation, coverage, tests | PQC inventory, vendor/cloud dependencies, migration plan, implementation |
| Governance | Upgrade authority, concentration, validator/client diversity | Board, ownership, governance, disclosure controls |
| Regulatory | Jurisdiction, classification uncertainty, enforcement/disclosures | Listing, filings, regulatory disclosures, jurisdiction |
| Evidence quality | Source authority, independence, freshness, reproducibility | Same |

### Dimension result contract

Each dimension returns:

- `status`: one of the defined epistemic states.
- `coverage`: list of required subclaims assessed and missing.
- `evidence_refs[]`: stable evidence IDs.
- `last_observed_at` and `freshness_policy`.
- `conflicts[]`.
- `method_version`.
- `limitations[]`.

No numeric score is emitted in v0.1. If later research proposes quantitative scores, it must specify scale semantics, normalization, missingness treatment, uncertainty, sensitivity, calibration dataset, validation method, and explainability before approval.

## 6. Financial and market metrics

Every metric must declare formula, source inputs, unit, currency, period, timezone, calculation timestamp, rounding policy, and missing-data behavior.

Examples of metric families:

- Market: spot price, traded volume, market capitalization, circulating supply, realized volatility, drawdown, bid/ask spread where licensed and available.
- Equity fundamentals: revenue, gross margin, operating margin, net income, operating cash flow, free cash flow, debt, cash, diluted shares, valuation ratios.
- Crypto fundamentals: protocol fees/revenue under a documented definition, active addresses where methodology is known, TVL with chain/protocol scope, token issuance/burn, treasury and unlock schedule.

Do not compare metrics with incompatible definitions or periods. Provider-reported market capitalization is not an audited fact. On-chain metrics are measurements with methodology limitations, not direct measures of economic value.

## 7. Post-quantum readiness model

Use the separate matrix in `POST_QUANTUM_ASSET_MATRIX.md`. Readiness is a migration assessment, not a prediction of when a cryptographically relevant quantum computer will exist.

The evaluator must inspect, at minimum:

1. Cryptographic primitive inventory and use sites.
2. Exposure of public keys or other attack-relevant material.
3. Selected post-quantum algorithms and standards/version.
4. Implementation and integration status in production.
5. Coverage of user funds, accounts, validators, bridges, signing services, backups and recovery.
6. Key rotation/migration mechanism and user participation requirements.
7. Backward compatibility and downgrade/replay protections.
8. Independent cryptographic review and implementation testing.
9. Operational performance, key sizes, signature sizes, and failure modes.
10. Governance, rollout, rollback and sunset plan for legacy algorithms.

A roadmap-only project is not production-ready. A testnet implementation is not mainnet migration. A PQ signature in one component does not protect all keys or all protocol surfaces.

## 8. Source acquisition and quality

The candidate source inventory is maintained in `INVEST_DATA_SOURCE_REGISTER.md`.

Source precedence is domain- and claim-specific. There is no universal source hierarchy. An official issuer filing may be authoritative for what the issuer reported, but not necessarily for an independent conclusion about future performance. A market-data provider may be suitable for a quoted price under its methodology, but not for legal ownership or protocol security.

Before a provider enters production:
- review API terms, licensing, redistribution, caching, attribution and retention;
- define rate limits, outage behavior and timestamp semantics;
- preserve raw responses where permitted;
- identify provider corrections and backfills;
- test symbol/asset identity collisions;
- define freshness thresholds per field and use case.

## 9. Freshness and conflict policy

Freshness is field-specific, not global. Market quotes may need seconds/minutes; audited annual financial statements may remain the latest available for months; protocol security status can change after a release or incident.

A source's age alone does not make it false. A stale record must not be presented as current.

If sources disagree:
1. preserve each raw observation;
2. bind each observation to its own publication/retrieval time and scope;
3. determine whether the conflict is a definition, period, unit, identity, or factual conflict;
4. apply only a documented domain-specific comparison rule;
5. otherwise report `AMBIGUOUS` or `INCONCLUSIVE` and retain HOLD.

## 10. Investor experience

An asset page should include:

1. Identity and instrument details.
2. Market snapshot with provider and as-of time.
3. Financial/fundamental statements and periods.
4. Technology and governance profile.
5. Security and post-quantum dossier.
6. Dimension-by-dimension status, evidence coverage and missing evidence.
7. Material conflicts and changes since prior review.
8. Methodology and source register.
9. Exportable evidence dossier.

A watchlist/portfolio view may show exposure and historical observations, but must not issue personalized recommendations. Alerts should describe evidence changes, not tell users to trade.

## 11. Security, privacy and compliance

- No custody of private keys, seed phrases, exchange credentials, or brokerage credentials in v0.1.
- Do not require account linking for the first PoC.
- Minimize personal data; portfolio inputs should be optional and local or user-controlled where feasible.
- Treat provider payloads and AI outputs as untrusted input.
- Validate schemas, identifiers, units, timestamps and source URLs.
- Maintain source licenses and jurisdictional review before commercial launch.
- Obtain qualified legal review before offering features that may constitute investment advice, brokerage, research distribution, or regulated financial services.

## 12. Delivery stages

- **INVEST-01 — Contract and source inventory:** schema, claim contract, licensing review, fixture definitions.
- **INVEST-02 — Read-only data PoC:** limited crypto/equity cohort, raw capture, normalization, reproducible metrics.
- **INVEST-03 — Evidence dossier:** claim binding, provenance, conflict and freshness views.
- **INVEST-04 — Post-quantum dossier:** primitive inventory, migration matrix, independent evidence.
- **INVEST-05 — Investor UI:** asset pages, comparisons, watchlists and alerts.
- **INVEST-06 — Independent validation:** blind reproduction, security review, user research, legal review.

Each stage has its own acceptance gate. Completion of one stage does not imply readiness of later stages.

## 13. Non-goals and frozen boundaries

- `src/jamp/run.py` remains byte-identical to locked blob `0fee0e1c5c1a1548361965ac51eacdeba62bfe8a`.
- No edits to JAMP-2.
- No changes to main or production from this module PR.
- No direct push to `jamp-innovation`; module work proceeds through PR.
- No investment recommendation or financial return claim.
- No claim of asset readiness without evidence satisfying the relevant matrix.

## 14. Open decisions

| ID | Decision | Required evidence | Status |
|---|---|---|---|
| INV-OD-01 | Select exact pilot assets and canonical identifiers | Identity review and test manifest | OPEN |
| INV-OD-02 | Select market-data provider(s) | Coverage, accuracy, latency, license and cost comparison | OPEN |
| INV-OD-03 | Select equity filing jurisdictions | User demand and legal/source scope | OPEN |
| INV-OD-04 | Define per-field freshness thresholds | Provider behavior and use-case risk analysis | OPEN |
| INV-OD-05 | Select TRL assessment framework | Explicit framework and reviewer | OPEN |
| INV-OD-06 | Define supported JAMP evidence adapter seam | Repository interface inspection and integration test | OPEN |
| INV-OD-07 | Define quantitative metrics and formula versions | Independent calculation specification | OPEN |
| INV-OD-08 | Define product/legal boundary by target jurisdiction | Qualified legal review | OPEN |


## 15. Investor terminal UI contract

The visual product experience is specified in [`JAMP_INVEST_UI_SPEC.md`](JAMP_INVEST_UI_SPEC.md). The interface is an asset-dossier research terminal, not a generic catalogue. It defines the overview workspace, canonical asset dossier, comparison view, image provenance/licensing contract, epistemic-state rendering, ten-dimension post-quantum screen, accessibility requirements, and staged UI acceptance criteria. The first UI slice may use clearly labelled local fixtures only; production market data remains blocked pending provider, licensing, identity, and API-contract review. The UI must reuse the existing JAMP frontend and authenticated BFF boundary; it must not create a parallel frontend or backend.
