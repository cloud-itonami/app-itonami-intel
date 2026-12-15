export const REPO_FULL_NAME = "cloud-itonami/app-itonami-intel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-intel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiintelfusion" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIntel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Intelligence Fusion Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for multi-INT intelligence ingestion, evidence graph management, and fusion pipeline orchestration across the etzhayyim-project-intel platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-intel-fusion-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntelligenceSource": "sourceId",
  "EvidenceRecord": "evidenceId",
  "FusionCase": "caseId",
  "Observation": "observationId",
  "Alert": "alertId",
  "PipelineRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "register-intel-source": {
    "objectType": "IntelligenceSource",
    "primaryKey": "sourceId"
  },
  "ingest-evidence-record": {
    "objectType": "EvidenceRecord",
    "primaryKey": "evidenceId"
  },
  "open-fusion-case": {
    "objectType": "FusionCase",
    "primaryKey": "caseId"
  },
  "raise-alert": {
    "objectType": "Alert",
    "primaryKey": "alertId"
  },
  "execute-pipeline-run": {
    "objectType": "PipelineRun",
    "primaryKey": "runId"
  },
  "acknowledge-alert": {
    "objectType": "Alert",
    "primaryKey": "alertId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
