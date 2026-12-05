# JAMP INVEST — Post-Quantum Asset Readiness Matrix

**Version:** 0.1.0  
**Status:** DRAFT — assessment framework only; no asset is qualified by this document  
**Module:** JI-09

## 1. Purpose and boundary

This matrix assesses the evidence that a crypto protocol, token ecosystem, or public-company technology estate has inventoried and migrated cryptographic dependencies toward post-quantum cryptography (PQC).

It does **not** predict the arrival date of a cryptographically relevant quantum computer, prove that an asset is safe, or estimate investment returns.

A token does not become post-quantum-ready merely because:
- its issuer has announced a roadmap;
- a testnet supports a PQ algorithm;
- one wallet or one signature type has a PQ option;
- an AI model says it is quantum resistant;
- a project uses a post-quantum primitive in a component while other critical components remain classical.

## 2. Threat model

The assessment must distinguish at least:

- **Shor-type threat:** a sufficiently capable fault-tolerant quantum computer could undermine widely used public-key systems based on integer factorization or discrete logarithms, including elliptic-curve signatures used by many blockchains.
- **Grover-type threat:** quantum search can change generic brute-force security margins; the practical impact depends on construction, key sizes, implementation and resource assumptions. It is not equivalent to Shor's attack on public-key discrete-log systems.
- **AI-assisted cryptanalysis/software analysis:** AI may improve vulnerability discovery, code analysis, exploit development, or research workflows. This is not itself a quantum attack and does not imply that private keys have been recovered.
- **Implementation and migration risk:** weak randomness, key leakage, side channels, faulty PQ implementations, downgrade paths, incomplete migration, bridge/validator dependencies and operational mistakes may remain exploitable regardless of primitive selection.

## 3. Standards reference set

The following NIST standards are relevant candidate references. A project must identify the exact algorithm, version, parameter set and implementation profile it uses.

| Standard | Primitive | Assessment relevance |
|---|---|---|
| FIPS 203 | ML-KEM (derived from CRYSTALS-Kyber) | Key encapsulation for secure key establishment; not a digital signature |
| FIPS 204 | ML-DSA (derived from CRYSTALS-Dilithium) | Digital signatures |
| FIPS 205 | SLH-DSA (derived from SPHINCS+) | Stateless hash-based digital signatures |

These standards are not a universal drop-in replacement for every blockchain signature or consensus mechanism. Protocol-specific integration, transaction formats, key lifecycle, performance and governance must be evaluated.

Primary references:
- FIPS 203: https://csrc.nist.gov/pubs/fips/203/final
- FIPS 204: https://csrc.nist.gov/pubs/fips/204/final
- FIPS 205: https://csrc.nist.gov/pubs/fips/205/final
- NIST PQC project: https://csrc.nist.gov/projects/post-quantum-cryptography

## 4. Required assessment dimensions

Every dimension is assessed independently. A missing dimension cannot be silently inferred from another.

| ID | Dimension | Required evidence |
|---|---|---|
| PQ-01 | Cryptographic inventory | Complete list of primitives, protocols, libraries, key types and use sites |
| PQ-02 | Attack-surface mapping | Public-key exposure, signature schemes, key reuse, address/account behavior and relevant protocol paths |
| PQ-03 | Algorithm selection | Exact PQ standard/algorithm, parameter set, version and cryptographic rationale |
| PQ-04 | Implementation status | Reviewed source, release/tag, deployed binary/client versions and production activation evidence |
| PQ-05 | Coverage | Evidence for wallets, user accounts, validators, consensus, bridges, custody, backups, recovery and admin/control planes |
| PQ-06 | Migration mechanism | Key rotation, account migration, user consent, legacy asset handling, recovery and exception process |
| PQ-07 | Downgrade and compatibility | Replay, downgrade, cross-version and mixed-client protections; compatibility and sunset semantics |
| PQ-08 | Independent validation | Independent cryptographic review, implementation audit, test vectors, fuzzing and failure analysis |
| PQ-09 | Operational readiness | Signature/key sizes, throughput, latency, fees, storage, network limits and failure modes measured in relevant environments |
| PQ-10 | Governance and rollout | Approved protocol changes, activation process, rollout status, rollback constraints and legacy sunset policy |

## 5. Evidence states

Use the following state per dimension:

- `VERIFIED` — bounded criterion passed with inspectable evidence and a reproducible method.
- `OBSERVED` — source or implementation evidence exists but has not been independently checked.
- `INCONCLUSIVE` — evidence exists but cannot establish the criterion.
- `CONTRADICTED` — evidence conflicts with the stated claim.
- `UNKNOWN` — required evidence is absent or unavailable.
- `STALE` — evidence no longer meets its declared freshness policy.
- `NOT_APPLICABLE` — applicability is explicitly justified and reviewed.
- `NOT_ASSESSED` — no assessment has been performed.

A matrix row must include claim, evidence IDs, source/version, observation date, method, scope, limitations and reviewer disposition.

## 6. Overall migration stage (not a security score)

The overall stage is a conservative workflow label, not a numerical score.

| Stage | Label | Minimum interpretation |
|---|---|---|
| PQ-0 | NOT_INVENTORIED | No sufficiently complete cryptographic inventory |
| PQ-1 | INVENTORY_IN_PROGRESS | Inventory exists but material dependencies remain unresolved |
| PQ-2 | MIGRATION_DESIGNED | Target algorithms and migration design documented; no production claim |
| PQ-3 | PROTOTYPE | Implementation demonstrated in a bounded lab/test environment |
| PQ-4 | TESTNET_OR_PILOT | Deployed in a bounded non-production environment with test evidence |
| PQ-5 | PARTIAL_PRODUCTION | Some production surfaces migrated; uncovered surfaces explicitly listed |
| PQ-6 | PRODUCTION_MIGRATED | All in-scope critical surfaces migrated with rollout evidence |
| PQ-7 | INDEPENDENTLY_VALIDATED | PQ-6 plus independent cryptographic and operational validation |

Rules:
1. The stage cannot exceed the least-supported critical dependency required for the declared scope.
2. Roadmap-only evidence cannot qualify above PQ-2.
3. A testnet-only implementation cannot qualify above PQ-4.
4. Partial coverage must be labeled PARTIAL_PRODUCTION, not full readiness.
5. PQ-7 requires independent review; issuer self-attestation is not independent.
6. If asset identity or critical-surface scope is ambiguous, overall status is HOLD / UNKNOWN.
7. Stage assignment must include the exact scope. A chain may have different readiness for consensus, user signatures, bridges and custody.

## 7. Crypto-asset dossier template

| Field | Required value |
|---|---|
| Asset/protocol | Canonical identity; chain/network; contract if applicable |
| Protocol version | Exact release, activation height, client versions |
| Signature schemes | Exact algorithms, curves, parameters and use sites |
| Hash/KDF schemes | Exact algorithms and parameters |
| Key exposure | When/where public keys or key-derived data become visible |
| PQ algorithms | Exact NIST standard or other reviewed specification |
| Production coverage | Percentages only when denominators and measurement method are available; otherwise enumerate covered surfaces |
| Migration | User action, key rotation, recovery, deadlines and legacy handling |
| Independent review | Reviewer, scope, report date, limitations |
| Stage | PQ-0 through PQ-7, or HOLD |
| Evidence gaps | Explicit unresolved rows |
| Last reviewed | UTC timestamp and reviewer |

## 8. Public-company dossier template

For companies such as cloud providers, cybersecurity vendors, chip makers, banks, or software issuers, assess the company's own cryptographic migration separately from the security of products it sells.

Required separation:
- corporate internal infrastructure;
- customer-facing products/services;
- third-party dependencies and cloud providers;
- product claims versus independently validated customer deployments;
- roadmap versus measured deployment;
- revenue exposure to PQC versus general business performance.

A company's PQC activity is not an investment thesis by itself.

## 9. Candidate asset register — deliberately unqualified

The following are candidate research subjects only. No readiness result is assigned here.

| Candidate | Type | Assessment scope | Current JAMP INVEST state |
|---|---|---|---|
| Bitcoin (BTC) | Crypto protocol/asset | User signatures, script/address types, consensus, wallets, custody | NOT_ASSESSED |
| Ethereum (ETH) | Crypto protocol/asset | Accounts, validator signatures, consensus, execution, bridges, wallets | NOT_ASSESSED |
| XRP Ledger (XRP) | Crypto protocol/asset | Transaction signatures, validators, key management, bridges/custody | NOT_ASSESSED |
| Solana (SOL) | Crypto protocol/asset | Transaction signatures, validators, consensus, wallets, bridges | NOT_ASSESSED |
| Zcash (ZEC) | Crypto protocol/asset | Transparent/shielded pools, proving systems, signatures, wallets | NOT_ASSESSED |
| Hyperliquid (HYPE) | Crypto protocol/asset | Validators, user signing, bridges, custody and control plane | NOT_ASSESSED |
| Cloudflare (NET) | Public company | Corporate and edge/network cryptographic migration disclosures | NOT_ASSESSED |
| Alphabet (GOOGL) | Public company | Corporate/cloud/product cryptographic migration disclosures | NOT_ASSESSED |
| IBM (IBM) | Public company | Product portfolio and corporate cryptographic migration disclosures | NOT_ASSESSED |

Candidate inclusion is not endorsement, completeness, or evidence of risk.

## 10. Acceptance tests for a future evaluator

- Roadmap-only claim must not produce PQ-3 or higher.
- Testnet-only evidence must not produce PQ-5 or higher.
- Missing bridge or custody coverage must prevent a whole-ecosystem PQ-6 claim unless explicitly outside the declared scope.
- A PQ key encapsulation mechanism must not be misclassified as a signature scheme.
- A hybrid scheme must list both components and downgrade/combiner assumptions.
- An old audit must become STALE under the declared policy; it must not be deleted.
- Conflicting official sources must remain visible and result in HOLD unless a bounded rule resolves the conflict.
- Model-generated statements without external evidence must remain OBSERVED/UNKNOWN, never VERIFIED.
- The overall stage must be reproducible from the dimension records and rule version.

## 11. Known limitations

- PQ migration is a system-wide engineering and governance problem, not a token metadata field.
- Publicly available information may not reveal private infrastructure, custody practices, or all dependencies.
- A standards-compliant algorithm can still be implemented incorrectly.
- A protocol may have multiple clients, wallets, bridges and custodians with different migration states.
- This matrix is a research framework, not a certification standard or guarantee of security.
