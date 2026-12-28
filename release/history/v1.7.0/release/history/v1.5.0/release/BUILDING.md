# Build a workflow that survives interruption

Install the published SDK for a custom application.

```sh
pnpm add @receiz/sdk@130.1.0
```

Use the [offline sealing guide](guides/offline-sealing.md) for the concrete imports, file types and verification calls. The [package receipt](evidence/package-publication-v130.1.0.json) identifies the SDK, MCP Server and AI Skills archives by digest.

## Choose the integration

- **Hosted Record and Seal** run the submission flow directly. Open an updated installed app online once to receive its new shell.
- **Standalone Studio** runs from the downloaded HTML. Finish pending work in the original tool and browser profile before replacing a copy or clearing its data.
- **Custom applications** use the SDK for proof operations. The application owns durable draft storage, cancellation and recovery. Installing the package alone leaves an existing screen’s behavior intact.

## Preserve the signer’s intent

1. Try immediate issuance from verified local custody. Network status alone never queues the work.
2. When verified Kai continuity blocks issuance, retain the exact submitted input, original identity, enrolled signer and verified history reference. Display the unsealed state after storage succeeds. If storage fails, keep the input available and tell the holder to preserve it.
3. On recovery under that same custody, check the certificate, signature and history. For an advanced head, follow verified parents back to the saved commitment. Stop for review on a conflict or uncertain signature.
4. Claim the submission once across competing tabs. Sign at the recovered pulse. Offer the signed bytes for download and reopen those same bytes offline.
5. Hand the Original to a second reader and verify it. Keep the signed copy before removing any retained result.

A draft stays in its original browser profile. A saved Original travels independently. The [migration guide](receiz/v130.1.0/v130.1.0-migration.md) preserves existing files and proof histories.

[Inspect the source inventory](evidence/receiz-v130.1.0-source.json) · [Reproduce the local checks](../RELEASE-READINESS.md)
