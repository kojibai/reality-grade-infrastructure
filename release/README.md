# What v1.5.0 discloses

[Receiz v130.1.0](receiz/v130.1.0/v130.1.0.md) preserves submitted work through a break in Kai continuity. This disclosure connects that experience to the [source commits](source.json), [published packages](evidence/package-publication-v130.1.0.json) and [local evidence](qualification.json).

The [application inventory](evidence/receiz-v130.1.0-source.json) lists 13 records with their paths, byte lengths and SHA-256 digests. The [standalone inventory](evidence/v130.1.0-standalone-source.json) independently names the same release records and application revision. The [browser receipt](evidence/v130.1.0-offline-runtime.json) identifies the exact verifier that opened the test files.

The SDK guides mirror the published archive. The v127 registry, census, 1,476-entry catalog and earlier endpoint reports retain their original measurement scope. This public selection excludes private code, signing custody and customer data. The earlier provider exchange used isolated synthetic events. It establishes no production migration.

The [previous disclosure](history/v1.4.0/README.md) retains its own [owner proof](history/v1.4.0/release/attestation.json). The current verifier checks the designated owner, carried governance history and every file against the signed inventory. It excludes only the current containing attestation to avoid self-hashing. Changes to disclosed bytes require a successor proof.

[Qualification and signing order](../RELEASE-READINESS.md)
