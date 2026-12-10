# JAMP INVEST — Data Source Register

**Version:** 0.1.0  
**Status:** DRAFT — candidate sources; no production provider is approved  
**Module:** JI-09

## 1. Source policy

Use primary sources wherever possible and record exact document/record identity, publisher, version, publication time, retrieval time, URL, and permitted use.

A source is authoritative only for a bounded claim. For example:
- a regulator filing establishes what was filed, not whether an investment is attractive;
- an exchange API provides observations under that exchange's market and timestamp methodology, not a universal market truth;
- a protocol repository establishes what code is present at a commit, not that the code is deployed or secure;
- an issuer roadmap establishes an announced intention, not completed migration.

No source receives universal precedence. Conflicts remain visible unless a domain-specific rule resolves them.

## 2. Candidate source catalogue

| Domain | Candidate source | Primary use | Required checks before use |
|---|---|---|---|
| Crypto market data | CoinGecko API — https://docs.coingecko.com/ | Asset metadata, price, volume, market cap under provider methodology | Plan/endpoint coverage, rate limits, attribution, caching, redistribution, timestamp semantics |
| Exchange market data | Binance Spot API — https://developers.binance.com/docs/binance-spot-api-docs | Venue-specific trades, klines, order book | Venue scope, symbol mapping, outages, rate limits, historical coverage, licensing |
| Exchange market data | Coinbase Exchange API — https://docs.cdp.coinbase.com/exchange/docs | Venue-specific market observations | Product coverage, timestamp semantics, rate limits, terms |
| Equity filings (US) | SEC EDGAR APIs — https://www.sec.gov/edgar/sec-api-documentation | Company submissions, XBRL facts, filing documents | CIK/ticker mapping, filing accession, period, amendment handling, fair-access policy |
| Equity reference | Official exchange / issuer listings | Listing, instrument and corporate action identity | Exchange-specific terms, delayed data, symbol and share-class mapping |
| Financial statements | Issuer investor-relations pages and SEC filings | Reported financial statements and risk disclosures | Filing date, reporting period, accounting basis, amendments, units, currency |
| Crypto protocol | Official protocol documentation and specifications | Architecture, signature and key lifecycle claims | Exact version, release status, network applicability, source ownership |
| Crypto implementation | Official source repositories and release artifacts | Implementation and deployment claims | Commit/tag identity, build provenance, release-to-deployment linkage, independent review |
| Vulnerabilities | CVE/NVD — https://nvd.nist.gov/ | Published vulnerability records | CVE applicability, affected versions, severity method, correction status |
| PQC standards | NIST CSRC PQC — https://csrc.nist.gov/projects/post-quantum-cryptography | Standards and migration references | Exact FIPS/IR version and publication date |
| PQC standards | NIST FIPS 203 — https://csrc.nist.gov/pubs/fips/203/final | ML-KEM specification | Exact parameter set and implementation profile |
| PQC standards | NIST FIPS 204 — https://csrc.nist.gov/pubs/fips/204/final | ML-DSA specification | Exact parameter set and implementation profile |
| PQC standards | NIST FIPS 205 — https://csrc.nist.gov/pubs/fips/205/final | SLH-DSA specification | Exact parameter set and implementation profile |
| Cybersecurity guidance | CISA — https://www.cisa.gov/ | Migration guidance, advisories, critical infrastructure context | Exact publication, version/date, jurisdiction and scope |
| Cybersecurity guidance | NSA — https://www.nsa.gov/ | CNSA guidance and national-security cryptographic transition information | Exact guidance applicability; do not generalize CNSA requirements to all assets |
| Research literature | IACR ePrint — https://eprint.iacr.org/ | Cryptographic research papers | Peer-review status, version, assumptions, reproducibility and author disclosures |
| Company technology | Official security/engineering disclosures | PQC roadmaps and deployment claims | Separate intention from implementation; require technical scope and measurable coverage |

This catalogue is a discovery list, not proof that an API is available, free, licensed for redistribution, complete, or suitable for production.

## 3. Source record schema

Every source record should contain:

- `source_id`
- `publisher`
- `source_name`
- `source_type`
- `canonical_url`
- `document_or_endpoint_version`
- `published_at_utc` (nullable)
- `retrieved_at_utc`
- `access_method`
- `license_or_terms_url`
- `permitted_use`: INTERNAL_RESEARCH | DISPLAY | REDISTRIBUTION | UNKNOWN
- `rate_limit_and_quota`
- `attribution_requirement`
- `retention_and_caching_rule`
- `known_limitations`
- `review_status`: NOT_REVIEWED | APPROVED_FOR_POC | APPROVED_FOR_PRODUCTION | REJECTED

Unknown license terms must block public redistribution until reviewed.

## 4. Raw acquisition and lineage

For each acquisition:
1. Preserve the unmodified response/document when permitted.
2. Record request endpoint/parameters excluding secrets, HTTP status, response headers relevant to caching, provider timestamp, and retrieval time.
3. Calculate a digest for the captured bytes.
4. Parse into a separate normalized observation.
5. Record adapter version and parser version.
6. Link derived metrics to all input observation IDs and formula version.
7. Preserve provider corrections and backfills as new observations; do not overwrite prior evidence.

If retention of raw provider data is prohibited, record the exact permitted metadata and a reproducible retrieval reference. Do not violate source terms to satisfy evidence retention.

## 5. Data quality and freshness

Freshness policies must be field-specific and provider-specific. Candidate classes:

- streaming/near-real-time market data;
- end-of-day market data;
- corporate filings and financial statements;
- protocol release and governance records;
- vulnerability/security advisories;
- standards and technical specifications.

Do not set numeric freshness thresholds until source latency, user workflow, and error impact have been measured. Until then, display source timestamps and label freshness policy UNKNOWN.

Quality checks include:
- identity and symbol collisions;
- duplicate observations;
- missing intervals and outliers;
- unit/currency/timezone mismatch;
- split/dividend/corporate-action adjustments;
- chain/network/contract mismatch;
- stale or amended filings;
- source outage and backfill behavior;
- schema drift and parser failures.

## 6. Licensing and commercial gate

Before production use, record for every feed:
- API terms and applicable license;
- display rights;
- caching and historical retention rights;
- redistribution and derived-data rights;
- attribution requirements;
- rate limits and commercial plan constraints;
- geographic restrictions;
- deletion/correction obligations.

No production provider is approved by this document. Legal/source review is OPEN.

## 7. Source independence

Two endpoints operated by the same provider are not automatically independent sources. Aggregators that republish the same upstream data do not create independent corroboration. Record known upstream lineage where available.

## 8. Open source decisions

| ID | Decision | Required evidence | Status |
|---|---|---|---|
| SRC-01 | Select crypto market-data provider | Coverage/accuracy/latency/terms comparison | OPEN |
| SRC-02 | Select equity data scope and provider | Jurisdiction, filing coverage, market-data rights | OPEN |
| SRC-03 | Approve raw-data retention policy | Provider terms and legal review | OPEN |
| SRC-04 | Define source-specific freshness | Empirical latency and use-case risk | OPEN |
| SRC-05 | Establish asset identity master | Stable identifiers and collision tests | OPEN |
| SRC-06 | Define source independence model | Upstream lineage and provider ownership | OPEN |
