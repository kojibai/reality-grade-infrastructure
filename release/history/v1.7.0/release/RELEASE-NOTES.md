# v1.7.0 · Returning to work after a lost reply

Receiz v131.0.0 separates opening held evidence from catching up a host. The device reads the Original and its verified history. A completed export has a receipt scoped to the exact version, route and identity. On a match the device skips that export. First publication and changed content still require verification.

## Where a retry lands

A repeated follow asks for the same state. The native Crystal keeps one relationship and returns current counts. The device relay retains the attempt identity so a recovering worker checks the result before acting. Losing the reply proves neither success nor failure. An unanswered remote action keeps its own status.

The native paths run without PostgreSQL. Operators still need the retained Account and OIDC sources, durable Crystal storage and a compatible native index. Preserve existing mailboxes and graph history before switching services. Installing the packages changes no running infrastructure.

## What the measurements cover

The [tagged release book](receiz/v131.0.0/v131.0.0.md) reports a 4.4 ms p95 lookup during background discovery with a million synthetic receipts and a million history entries. A cold retry over 11,000 sealed children read zero children with an exact receipt. The separate single-machine pressure run scheduled 3 million operations at 800 per second. All 2,999,671 starts completed correctly. The generator missed 329 starts. Multi-host capacity, simultaneous users and the cause of every miss remain unproven.

## Reproduce the checks

[Build with pnpm](BUILDING.md) and [check both tags and the owner signature](../RELEASE-READINESS.md). The [npm receipt](evidence/package-publication-v131.0.0.json) records the actual registry hashes. The [local builds](evidence/package-candidates-v131.0.0.json) have different compressed bytes. All extracted files matched. The [ten offline checks](evidence/v131.0.0-offline-runtime.json) used Chromium and WebKit with zero HTTP requests.

The [previous signed disclosure](history/v1.6.0/release/RELEASE-NOTES.md) retains the device handoff exercise. The v131 tag captures the original checklist. Later publication evidence stands separately.
