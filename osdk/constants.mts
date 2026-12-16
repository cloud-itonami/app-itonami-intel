export const REPO_FULL_NAME = "cloud-itonami/app-itonami-intel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-intel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.intelfusionpipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIntel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Intelligence Fusion Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Multi-INT intelligence ingestion, evidence graph, and fusion pipeline ontology for lawful and consented data collection across OSINT, HUMINT, SIGINT, GEOINT, and MASINT disciplines." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "intelFusionPipelineToRepositoryAnchor",
    "fromObject": "IntelligenceSource",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "intelFusionPipelineToCanonicalParent",
    "fromObject": "IntelligenceSource",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/intel-fusion-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntelligenceSource": "entityId",
  "EvidenceRecord": "entityId",
  "Observation": "entityId",
  "FusionCase": "entityId",
  "Alert": "entityId",
  "PipelineRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-intel-source": {
    "objectType": "IntelligenceSource",
    "primaryKey": "entityId"
  },
  "ingest-evidence-record": {
    "objectType": "EvidenceRecord",
    "primaryKey": "entityId"
  },
  "open-fusion-case": {
    "objectType": "FusionCase",
    "primaryKey": "entityId"
  },
  "raise-alert": {
    "objectType": "Alert",
    "primaryKey": "entityId"
  },
  "execute-pipeline-run": {
    "objectType": "PipelineRun",
    "primaryKey": "entityId"
  },
  "acknowledge-alert": {
    "objectType": "Alert",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
