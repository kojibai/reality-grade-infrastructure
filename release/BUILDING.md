# Build a workflow that survives interruption

Install the published SDK for a custom application. Add the matching MCP Server and AI Skills when the application exposes the same operations to agents.

```sh
pnpm add --save-exact @receiz/sdk@132.0.0 @receiz/mcp-server@132.0.0 @receiz/ai-skills@132.0.0
```

Use the [offline sealing guide](guides/offline-sealing.md) for the concrete imports, file types and verification calls. The [package receipt](evidence/package-publication-v132.0.0.json) identifies the SDK, MCP Server and AI Skills archives by digest.

## Keep a lifetime of work usable

1. Admit an unfamiliar file with the SDK verifier. Retain its complete sealed bytes and verified continuity under the existing custody policy.
2. Reuse `verifiedPayload.blob` for repeated previews. Use `receiz.artifacts.downloadPayload(opened)` to save the application file. Use `receiz.artifacts.download(opened.sealedArtifact)` when a recipient needs the complete proof.
3. Read the needed history window. Verify a new descendant before extending the retained history. An incomplete window cannot establish the newest record. Keep the stronger held record if the host is unavailable or older.
4. Use `receiz.kai.observe()` to inspect readiness without issuing a tick. Signing still requires the original authority.

[Read the measured results and integration boundaries](receiz/v132.0.0/v132.0.0.md).

## Start on two devices

1. Open `node_modules/@receiz/sdk/examples/kai-peer.html` on both devices. Use a network that permits direct connections. Bring a public Ledger Original signed under the pinned roots.
2. Exchange the invitation and reply, compare the pairing codes and approve the public exchange on both screens. Each device verifies the bytes it receives.
3. Close the first device. Reopen the second, create a KaiSigil and save the exact files outside browser storage. If direct pairing is unavailable, transfer the exported files.
4. For Crystal publication, serve the example from your installation and approve the specific public Original. The publication route distributes that file. The direct exchange also carries standalone KaiSigils.

## Select local recovery before the first request

```js
import { readFile } from "node:fs/promises";
import { prepareReceizKai, receizKaiNow } from "@receiz/sdk";

const ledgerOriginal = await readFile("public-ledger.receizbundle");
await prepareReceizKai({ ledgerOriginal });
const coordinate = receizKaiNow({ scope: "local" });
```

Rebuild the client. Preserve each Ledger separately and keep the complete predecessor for linked proofs. Select local scope in the offline proof factory. A fresh device needs a verified source. An unconfigured client retains hosted recovery. An unobserved interval earns zero time.

For standalone MCP, set `RECEIZ_KAI_LEDGER_ORIGINAL` to the absolute file path on the host. Invoke `receiz_offline_kai_proof`. Load the matching offline-first skill. The host selects the file, the SDK verifies the proof and the holder retains signing custody.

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

A draft stays in its original browser profile. A saved Original travels independently. The [migration guide](receiz/v132.0.0/v132.0.0-migration.md) preserves existing files and proof histories.

[Inspect the source inventory](evidence/receiz-v132.0.0-source.json) · [Reproduce the local checks](../RELEASE-READINESS.md)
