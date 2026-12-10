# Innovation Card — JI-09 JAMP INVEST

## 1. Identity and ownership

- **Code:** JI-09
- **Direction:** JAMP INVEST — evidence-based investment and asset intelligence
- **Branch:** `ji-09-jamp-invest`
- **Parent:** `jamp-innovation`
- **Accountable owner (GitHub login):** `UNASSIGNED`
- **Contributors:** UNASSIGNED
- **Created / last reviewed (UTC):** 2026-12-05 / NOT_REVIEWED
- **Status:** `PROPOSED` (registry activation remains INACTIVE until owner acceptance and review)

## 2. Hypothesis

- **Claim:** An evidence-first investment research product can present a traceable, time-bounded dossier for crypto-assets and publicly traded securities by separating market observations, issuer/project claims, financial facts, security findings, post-quantum migration evidence, derived analysis, and unresolved conflicts.
- **Intended environment:** Research and decision-support for investors, analysts, and due-diligence teams.
- **Out of scope:** Brokerage, custody, order execution, personalized financial advice, price guarantees, buy/sell instructions, portfolio discretion, token promotion, unsupported composite scores, and autonomous trading.
- **Disproof conditions:** The product cannot preserve source-level provenance and freshness; material data cannot be independently reproduced; missing or conflicting evidence is silently converted into a positive rating; or the interface cannot distinguish facts from estimates and model-generated hypotheses.

## 3. Technical feasibility

- **System boundary:** A domain product outside the Frozen Core. UI/API → Investment Domain → source adapters and AI research sensors → JAMP evidence/provenance/conflict/replay interfaces. The Frozen Core remains unchanged.
- **Inputs:** Market data, issuer filings, official project specifications, protocol repositories/releases, security advisories, standards, independent audits, and explicitly labeled analyst/model hypotheses.
- **Outputs:** Asset identity, dated observations, source-linked claims, financial and market metrics, risk dimensions, post-quantum readiness dimensions, conflicts, freshness, and evidence export.
- **Dependencies:** Provider contracts and rate limits; asset/security identity mapping; corporate-action handling; chain/protocol version identification; time-series storage; evidence lineage; jurisdiction-specific product review.
- **Known unknowns:** Available JAMP domain interfaces and exact adapter contracts for this vertical; licensing/redistribution terms for market data; provider coverage; calculation policies; user demand and willingness to pay; security assessment methodology for each asset.

All implementation assumptions must be recorded and tested before they become product behavior.

## 4. Evidence

No JI-09-specific implementation or benchmark evidence has been collected at card creation.

| Evidence ID | Claim supported | Source / artifact | Method and conditions | Integrity identifier | Classification | Limitations |
|---|---|---|---|---|---|---|
| JI-09-E-001 | NIST has published post-quantum cryptography standards relevant to migration planning | NIST FIPS 203, 204, 205; linked in source register | Primary-source document review required | Capture SHA-256 on acquisition | EXTERNAL | Standard publication does not prove any asset has implemented it |
| JI-09-E-002 | Financial issuer disclosures can be sourced from official filing systems | SEC EDGAR; linked in source register | Filing identity, accession, period, and retrieval timestamp required | Capture source metadata and bytes where permitted | EXTERNAL | Filing existence does not establish investment merit |
| JI-09-E-003 | Crypto asset market observations can be obtained from market-data providers | Provider documentation listed in source register | Contract, endpoint, timestamp, quote currency, and response capture required | Capture raw response digest | EXTERNAL | Provider coverage, latency, and licensing vary |

Evidence entries above identify candidate source classes only. They do not claim that a live adapter, dataset, or asset qualification exists.

## 5. Technology Readiness Level (TRL)

- **Proposed TRL:** `UNKNOWN`
- **Assessment framework:** To be selected and cited before assessment.
- **Evidence supporting this level:** No prototype or validation evidence for JI-09.
- **Evidence gaps:** Architecture review, source licensing review, reproducible adapter prototype, calculation test vectors, security review, and independent user evaluation.
- **Independent reviewer and date:** NOT_REVIEWED.

Do not infer TRL from this specification or from maturity of the underlying JAMP platform.

## 6. Risks and hazards

| ID | Risk | Consequence | Mitigation | Residual risk |
|---|---|---|---|---|
| R-01 | Stale or delayed market data | Misleading price/volume display | Timestamp every observation; explicit freshness policy; stale state | Provider outages remain possible |
| R-02 | Incorrect asset identity mapping | Data from one instrument attributed to another | Canonical identifiers, chain/network/contract identifiers, reviewed mapping | Wrapped, bridged, and renamed assets remain complex |
| R-03 | Unlicensed data redistribution | Legal and commercial exposure | Source-specific license review before production use | Contract interpretation may require counsel |
| R-04 | AI-generated unsupported financial/security claim | Investor harm and loss of trust | AI is an observation sensor; claim-level evidence gates; no autonomous recommendation | Review errors remain possible |
| R-05 | False post-quantum readiness claim | Incorrect security assurance | Multi-dimensional migration matrix; require implementation and independent evidence | Cryptographic assurance has bounded scope |
| R-06 | Composite score hides uncertainty | False precision | No single opaque score; show dimensions, unknowns, and conflicts separately | Users may still overinterpret metrics |
| R-07 | Conflicting vendor/issuer sources | Incorrect conclusion | Preserve conflict; domain-specific arbitration only | Some conflicts remain unresolved |
| R-08 | Investment-advice regulation | Product restrictions or liability | Decision-support boundary and jurisdictional legal review | Jurisdiction-specific obligations remain open |

## 7. Proof of Concept (PoC) plan

1. Select a bounded pilot cohort: up to 10 crypto-assets and 5 publicly traded companies, with exact instruments and identifiers frozen in a test manifest.
2. Acquire a small, legally usable dataset from at least one primary/official source and one market-data source per supported data type.
3. Preserve raw provider responses separately from normalized observations and derived metrics.
4. Implement deterministic calculations with explicit units, currency, period, timezone, rounding, and test vectors.
5. Build a post-quantum evidence dossier for a small sample of protocols; do not preassign readiness.
6. Introduce missing, stale, contradictory, malformed, and out-of-scope fixtures; verify fail-closed behavior.
7. Have an independent reviewer reproduce a sample of claims and calculations from cited sources.

Expected outputs are evidence packages and observed measurements, not predeclared PASS results.

## 8. Acceptance criteria

| ID | Criterion | Measurement method | Evidence required | Result |
|---|---|---|---|---|
| AC-01 | Architecture keeps INVEST outside Frozen Core | Repository diff and dependency review | Exact base/head comparison showing `src/jamp/run.py` unchanged | NOT_RUN |
| AC-02 | Every displayed factual claim links to source observation and retrieval time | Claim-to-evidence trace test | Raw source capture, provenance record, rendered claim | NOT_RUN |
| AC-03 | Raw, normalized, and derived records remain separate | Storage/lineage tests | Reproducible lineage and immutable raw fixtures | NOT_RUN |
| AC-04 | Missing, stale, conflicting, or inaccessible evidence never becomes positive qualification | Fault-injection tests | Terminal test logs and preserved conflict records | NOT_RUN |
| AC-05 | PQ readiness is multi-dimensional and cannot be inferred from roadmap statements alone | Adversarial dossier review | Matrix test cases including roadmap-only and incomplete migration | NOT_RUN |
| AC-06 | Financial metrics are reproducible with explicit period, currency, units, and formulas | Independent calculation against fixtures | Formula specification and test vectors | NOT_RUN |
| AC-07 | Market-data freshness and provider limitations are visible | Provider-delay and outage tests | Timestamped raw responses and UI/API output | NOT_RUN |
| AC-08 | No buy/sell instruction or guaranteed-return claim is generated | UI/API content and policy tests | Test logs and reviewed examples | NOT_RUN |
| AC-09 | Source licensing and permitted use are documented for every production feed | Legal/source review | Source register with contract and redistribution disposition | NOT_RUN |
| AC-10 | Independent reviewer can reproduce a sample asset dossier | Blind reproduction exercise | Reviewer report and exact evidence IDs | NOT_RUN |

## 9. Review and decision log

| Date (UTC) | Reviewer | Scope reviewed | Decision | Evidence / rationale | Follow-up |
|---|---|---|---|---|---|
| 2026-12-05 | NOT_ASSIGNED | Initial documentation baseline | NOT_REVIEWED | PR review pending | Assign accountable owner |

## 10. Integration gate

- **PoC completed and independently reviewed:** NO
- **TRL ≥ 6 substantiated:** UNKNOWN
- **Regression evidence available:** NO
- **Gate review completed:** NO
- **Separate written authorization to merge into main:** NO

This card authorizes documentation review only. It does not authorize implementation, production use, integration into main, or investment recommendations.


### Additional interface acceptance criteria (UI contract)

| ID | Criterion | Measurement method | Evidence required | Result |
|---|---|---|---|---|
| AC-11 | Investor interface is an asset-dossier terminal integrated into the existing JAMP frontend | Navigation and integration review | UI implementation PR, build and E2E evidence | NOT_RUN |
| AC-12 | Asset imagery has source, license, attribution and safe fallback; demo data cannot be mistaken for live data | Media failure/licensing and demo-state tests | UI test artifacts and source/media register | NOT_RUN |
| AC-13 | Post-quantum status is displayed as ten independent evidence dimensions, without an unsupported aggregate score | Adversarial UI review | Screenshot, component tests and evidence trace | NOT_RUN |
