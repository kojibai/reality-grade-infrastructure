# Verify disclosure v1.8.0 for Receiz v132.0.0

The [source record](release/source.json) pins the two product revisions. The same Receiz revision supplies all four standalone applications and the complete release book. The disclosure keeps its own version number.

| Repository | Required product tag | Exact commit |
| --- | --- | --- |
| Receiz | `v132.0.0` | `59b0732232814dad1054c98a5d51a97275f37d64` |
| Offline Verifier | `v132.0.0` | `672482294adbbd2b9ef0322eec2ff6c1642301a7` |

These coordinates identify the expected tags. The [npm publication receipt](release/evidence/package-publication-v132.0.0.json) establishes package delivery only. Check the Git references independently.

## 1. Reproduce the local evidence

Run from the disclosure root with Node 24. Supply the Receiz and Offline Verifier checkout paths in that order.

```sh
npm ci --ignore-scripts
npm test
npm run conformance:sdk
npm run verify:sources -- /path/to/receiz /path/to/receiz_offline_verifier
```

The [source check](tools/verify-product-sources.mjs) reads the two pinned Git trees directly. It compares the [13 records](release/evidence/receiz-v132.0.0-source.json), all application copies, five assets and the captured browser receipt. It can run independently of tag publication. The [SDK checks](release/evidence/sdk-conformance-v132.0.0.json) record 15 passes with zero network and database calls. The [browser checks](release/evidence/v132.0.0-offline-runtime.json) cover cold file verification. The [workload measurements](release/receiz/v132.0.0/v132.0.0.md) describe separate local experiments.

## 2. Verify both product releases before signing

Check each product release at its final revision. Publish the product tags on those exact commits and verify the remote targets. Fetch the references into the local checkouts and run the command below. If either revision changes, rebuild the affected evidence and repeat the checks before signing.

```sh
npm run verify:tags -- /path/to/receiz /path/to/receiz_offline_verifier
```

The check resolves both tags, validates their commits and trees, and compares all 13 tagged release-family files and the standalone distribution. An absent or mismatched tag stops qualification. A release description alone supplies no Git reference.

## 3. Seal and verify the disclosure

The designated owner signs the clean, committed disclosure candidate through the existing Receiz governance workflow from the pinned application revision. The signature binds the candidate commit, tree and complete file inventory. Keep the signing identity and passphrase outside the repository. The signed follow-up commit adds only `release/attestation.json`.

```sh
npm run verify:release
```

Verify the signed inventory again from that commit. Publish disclosure tag `v1.8.0` at the signed commit. An absent current signature leaves a candidate. The [v1.7.0 owner proof](release/history/v1.7.0/release/attestation.json) covers its own 6,021 files. Its preserved archive includes the signature as file 6,022.

The application’s own release freeze, build, approval, attestation, deployment and live smoke results each require separate evidence.
