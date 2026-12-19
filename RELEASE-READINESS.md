# Verify disclosure v1.5.0 for Receiz v130.1.0

The [source record](release/source.json) pins the Receiz application at `c6ea3582dc32b06a935a253832f0a0694a062ae4` and the standalone verifier at `6d361a0608fc140f057a18cf9ae88a83062d22bc`. Both repositories use the product label `v130.1.0`. The infrastructure disclosure keeps its independent version.

## Reproduce the local evidence

Run with Node 24 from the disclosure root.

```sh
npm ci --ignore-scripts
npm test
npm run conformance:sdk
```

The tests compare the [13 release records](release/evidence/receiz-v130.1.0-source.json) across both source inventories, check the registry, reverify prior owner proofs and compare installed guides with the published SDK. The [SDK report](release/evidence/sdk-conformance-v130.1.0.json) records 15 passes. The [browser results](release/evidence/v130.1.0-offline-runtime.json) cover file verification. The [recovery tests](release/receiz/v130.1.0/v130.1.0-conformance.md) cover the separate submission flow.

## Check the tags before signing

After the owner tags both product repositories, supply both local checkout paths in this order.

```sh
npm run verify:tags -- /path/to/receiz /path/to/receiz_offline_verifier
```

The command resolves both tags to their pinned commits and trees, compares the 13 tagged release-family files and checks the exact offline applications. An absent or mismatched tag stops qualification. Source coordinates alone never establish that someone published a tag.

## Verify the enclosing proof

The designated owner signs the clean candidate through the existing Receiz governance workflow after the checks pass. The signature binds the candidate commit, tree and complete file inventory. The release commit adds only `release/attestation.json`. Verify the signed inventory before publishing the disclosure tag.

```sh
npm run verify:release
```

An absent current signature leaves a candidate. The [v1.4.0 signature](release/history/v1.4.0/release/attestation.json) covers only its original inventory. Keep the signing identity and passphrase outside the repository. Product deployment, live smoke results and application attestation each require independent evidence.
