# Receiz · Reality-Grade Infrastructure

**Your work survives the restart. Your proof outlives the app. Your application outlives its host.**

A driver photographs a delivery outside coverage. The phone restarts before the driver signs. The driver submits the photo and note once. Receiz keeps the work on the device. When verified Kai returns, the original signer checks its history and completes the seal. The customer takes the file and verifies it offline, without the driver’s account or the delivery company’s servers.

[Follow the delivery](release/RELEASE-NOTES.md) · [Build it](release/BUILDING.md) · [Inspect the 13 source records](release/evidence/receiz-v130.1.0-source.json) · [Academy](https://docs.receiz.com/releases/v130.1.0)

## What survives each interruption

| Interruption | What the holder keeps | What happens next |
| --- | --- | --- |
| Connectivity drops | Enrolled signing custody and verified Kai continuity | Record, Seal and Offline Studio sign immediately offline. |
| A restart breaks Kai continuity | The submitted work, clearly marked unsealed, in the same browser profile | The signer checks its verified history and signs at recovery. The signature records that pulse. |
| The issuing app disappears | The signed Original with its proof and carried history | A recipient opens the file in Offline Verifier. Verification runs locally. |
| A booking host stops after payment | The customer’s Wallet Original and the reservation the replacement holds | The replacement checks the payment evidence and finishes the booking once. [Inspect the v130 exercise](release/receiz/v130.0.0/v130.0.0-conformance.md). |

The draft protects the work. The signature establishes the proof. Verified history lets another reader continue from the same Original.

## Inspect the engineering

Disclosure **v1.5.0** covers Receiz **v130.1.0**. [Six recovery scenarios](release/receiz/v130.1.0/v130.1.0-conformance.md) exercise the real page handlers and packaged Studio under controlled conditions. [Ten offline checks](release/evidence/v130.1.0-offline-runtime.json) exercise the standalone verifier. [Fifteen SDK checks](release/evidence/sdk-conformance-v130.1.0.json) run with zero network and database calls.

The [source record](release/source.json) identifies two repositories. The [qualification record](release/qualification.json) separates their evidence from the owner signature. See [release readiness](RELEASE-READINESS.md) for the exact commands and signing order.

## What the disclosure preserves

**Primitives → Relations → Invariants → Laws → Operations → Capabilities → Experiences**

The [previous disclosure](release/history/v1.4.0/README.md) preserves all 734 files, including its owner signature and the earlier signed inventories. The constitutional registry and its 133 laws retain their v127 identity. Every reader verifies the enclosing proof before projecting its contents.

[Public scope](release/README.md) · [License](LICENSE) · [Security reporting](disclosure/SECURITY.md)
