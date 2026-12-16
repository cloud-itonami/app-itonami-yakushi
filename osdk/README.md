<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yakushi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yakushi-v1`
- **Display Name**: Yakushi Pharmaceutical R&D Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yakushiPharmaRdToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yakushiPharmaRdToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ApiSynthesisRecord` (PK: `entityId`) — Represents a single API synthesis run for a compound in the Yakushi catalog, tracking reagent inputs, yield, and purity.
- `RawMaterialLot` (PK: `entityId`) — Tracks a single lot of raw material or API precursor through receipt, testing, and release for synthesis.
- `FillFinishBatch` (PK: `entityId`) — Represents a sterile fill-finish batch produced from a released API synthesis record.
- `QcReleaseAttestation` (PK: `entityId`) — Quality control release attestation for a fill-finish batch or raw material lot, documenting test results and release decision.
- `AdverseEventReport` (PK: `entityId`) — Tracks reported adverse events associated with a pharmaceutical product or batch.
- `SettlementIntent` (PK: `entityId`) — Represents a financial settlement intent for a completed pharmaceutical supply chain transaction.
