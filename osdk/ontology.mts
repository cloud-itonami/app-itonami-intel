import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-intel under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntelligenceSource = defineObject({
  apiName: "IntelligenceSource",
  displayName: "Intelligence Source",
  pluralDisplayName: "Intelligence Sources",
  description: "A registered intelligence collection source classified by source_family, collection_method, and analytic_lens axes.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceFamily: str(),
    collectionMethod: str(),
    analyticLens: str(),
    isLawful: bool(),
    registeredAt: ts(),
    caseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A normalized evidence artifact ingested from an intelligence source into the evidence graph.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    sourceId: str(),
    normalizedPayload: str(),
    confidenceScore: dbl(),
    ingestedAt: ts(),
    isVerified: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFusionCase = defineObject({
  apiName: "FusionCase",
  displayName: "Fusion Case",
  pluralDisplayName: "Fusion Cases",
  description: "A multi-INT correlation case that aggregates evidence records and produces scored projections.",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "caseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    title: str(),
    status: str(),
    priority: int(),
    openedAt: ts(),
    closedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Observation",
  pluralDisplayName: "Observations",
  description: "A single observation derived from evidence within a fusion case, scored and projected for analysis.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    caseId: str(),
    analyticLens: str(),
    score: dbl(),
    observedAt: ts(),
    isActionable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlert = defineObject({
  apiName: "Alert",
  displayName: "Alert",
  pluralDisplayName: "Alerts",
  description: "An alert generated from observations exceeding a fusion score threshold, requiring operator attention.",
  primaryKeyPropertyApiName: "alertId",
  titlePropertyApiName: "alertId",
  implementsInterfaces: interfaceMapping,
  properties: {
    alertId: str(),
    caseId: str(),
    severity: str(),
    triggerScore: dbl(),
    raisedAt: ts(),
    isAcknowledged: bool(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineRun = defineObject({
  apiName: "PipelineRun",
  displayName: "Pipeline Run",
  pluralDisplayName: "Pipeline Runs",
  description: "A single execution of the intel-fusion pipeline across source connectors and evidence normalization stages.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    status: str(),
    sourcesProcessed: int(),
    evidenceProduced: int(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceProvidesEvidence = defineLink({
  apiName: "sourceProvidesEvidence",
  one: {
    object: objIntelligenceSource,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkCaseContainsObservation = defineLink({
  apiName: "caseContainsObservation",
  one: {
    object: objFusionCase,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const linkObservationTriggersAlert = defineLink({
  apiName: "observationTriggersAlert",
  one: {
    object: objObservation,
    metadata: {
      apiName: "alerts",
      displayName: "alerts",
      pluralDisplayName: "alerts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlert,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkPipelineRunIngestsEvidence = defineLink({
  apiName: "pipelineRunIngestsEvidence",
  one: {
    object: objPipelineRun,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "pipelineRun",
      displayName: "pipelineRun",
      pluralDisplayName: "pipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkCaseReferencesSource = defineLink({
  apiName: "caseReferencesSource",
  one: {
    object: objFusionCase,
    metadata: {
      apiName: "referencedSources",
      displayName: "referencedSources",
      pluralDisplayName: "referencedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelligenceSource,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "caseId",
});

export const actionRegisterIntelSource = defineCreateObjectAction({
  objectType: objIntelligenceSource,
  apiName: "register-intel-source",
  displayName: "Register Intelligence Source",
  description: "Registers a new intelligence source with source_family, collection_method, and analytic_lens classification.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceFamily: reqStr(),
    collectionMethod: reqStr(),
    analyticLens: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestEvidenceRecord = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "ingest-evidence-record",
  displayName: "Ingest Evidence Record",
  description: "Ingests a normalized evidence artifact from a source into the evidence graph.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    sourceId: reqStr(),
    normalizedPayload: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenFusionCase = defineCreateObjectAction({
  objectType: objFusionCase,
  apiName: "open-fusion-case",
  displayName: "Open Fusion Case",
  description: "Opens a new multi-INT correlation case for evidence aggregation and scoring.",
  status: "active",
  parameterConfiguration: {
    caseId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseAlert = defineCreateObjectAction({
  objectType: objAlert,
  apiName: "raise-alert",
  displayName: "Raise Alert",
  description: "Generates an alert from an observation when the fusion score exceeds the configured threshold.",
  status: "active",
  parameterConfiguration: {
    alertId: reqStr(),
    caseId: reqStr(),
    severity: reqStr(),
    triggerScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecutePipelineRun = defineCreateObjectAction({
  objectType: objPipelineRun,
  apiName: "execute-pipeline-run",
  displayName: "Execute Pipeline Run",
  description: "Initiates a new pipeline run across source connectors and evidence normalization stages.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
    sourcesProcessed: reqInt(),
    evidenceProduced: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeAlert = defineCreateObjectAction({
  objectType: objAlert,
  apiName: "acknowledge-alert",
  displayName: "Acknowledge Alert",
  description: "Marks an alert as acknowledged by an operator for triage.",
  status: "active",
  parameterConfiguration: {
    alertId: reqStr(),
    caseId: reqStr(),
    severity: reqStr(),
    triggerScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
