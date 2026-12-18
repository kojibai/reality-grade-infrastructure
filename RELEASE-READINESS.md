# Disclosure v1.4.0 release qualification

Disclosure 1.4.0 accompanies product 130.0.0. `release/source.json` identifies the canonical Receiz tag and its exact commit/tree, the standalone verifier commit, and the complete 13 tagged release-family files captured in `release/evidence/receiz-v130.0.0-source.json`. The [standalone Git tag](https://github.com/kojibai/receiz_offline_verifier/tree/v130.0.0) resolves to `92315a5ad77fde417e292d40fb7d31f1909c683c`. Its commit is distinct from the canonical application commit.

The complete previous owner-sealed 1.3.0 repository tree is retained under `release/history/v1.3.0`, including every file in its signed inventory. Earlier disclosure proofs and their exact bytes remain available. The inherited v127 law registry, census, catalog and captured endpoint evidence keep their original scope.

## Qualification and signing sequence

1. Install the locked published SDK with `npm ci --ignore-scripts`.
2. Run `npm test` and `npm run conformance:sdk`. The tests verify historical owner proofs, source inventories, current release coordinates and refusal controls. The captured current SDK result is `release/evidence/sdk-conformance-v130.0.0.json`.
3. Commit the disclosure candidate cleanly. The existing designated-owner signer binds that candidate commit/tree and every inventory file; it uses the already-held local governance Identity Seal. No signing service, new root or replacement owner is introduced.
4. Add the resulting `release/attestation.json` in an attestation-only successor commit. Run `npm run verify:release` to verify the current owner proof, source chain and exact disclosure inventory offline. A missing, changed or invalid proof is a refusal, not a qualified release.

The attestation is the release evidence. This document describes the sequence and cannot substitute for proof verification. Private identity bytes and passphrases are excluded from the public inventory. Existing `GOVERNANCE_IDENTITY_FILE` and optional `GOVERNANCE_IDENTITY_PASSPHRASE_FILE` select local signing custody; no credential value belongs in this repository.

## Evidence boundary

The 13 tagged release-family files describe an isolated exchange between two providers and separate Kai recovery checks. This disclosure qualifies the public inventory. Application release-freeze, production migration and hosted deployment each require independent evidence.
