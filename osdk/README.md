<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-intel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-intel-v1`
- **Display Name**: Intelligence Fusion Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `intelFusionPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `intelFusionPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IntelligenceSource` (PK: `entityId`) — A registered intelligence collection source classified by source_family, collection_method, and analytic_lens axes.
- `EvidenceRecord` (PK: `entityId`) — A normalized evidence artifact ingested from an intelligence source, bound to a validation digest for admission control.
- `Observation` (PK: `entityId`) — A single observation derived from evidence, representing a discrete factual finding within the intelligence graph.
- `FusionCase` (PK: `entityId`) — A multi-INT correlation case that aggregates observations and evidence into a unified analytic product.
- `Alert` (PK: `entityId`) — An alert raised when pipeline conditions meet threshold criteria, requiring operator acknowledgment.
- `PipelineRun` (PK: `entityId`) — A single execution of the fusion pipeline, tracking ingestion, processing, and projection stages.
