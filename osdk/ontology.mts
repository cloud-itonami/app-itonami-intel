import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntelligenceSource = defineObject({
  apiName: "IntelligenceSource",
  displayName: "Intelligence Source",
  pluralDisplayName: "Intelligence Sources",
  description: "A registered intelligence collection source classified by source_family, collection_method, and analytic_lens axes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFamily: str(),
    collectionMethod: str(),
    analyticLens: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    accessLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "A normalized evidence artifact ingested from an intelligence source, bound to a validation digest for admission control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ingestionTimestamp: ts(),
    rawPayloadSizeBytes: int(),
    normalizationScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Observation",
  pluralDisplayName: "Observations",
  description: "A single observation derived from evidence, representing a discrete factual finding within the intelligence graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationText: str(),
    confidenceScore: dbl(),
    observedAt: ts(),
    isCorroborated: bool(),
    geospatialLatitude: dbl(),
    geospatialLongitude: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFusionCase = defineObject({
  apiName: "FusionCase",
  displayName: "Fusion Case",
  pluralDisplayName: "Fusion Cases",
  description: "A multi-INT correlation case that aggregates observations and evidence into a unified analytic product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseTitle: str(),
    status: str(),
    priority: int(),
    openedAt: ts(),
    fusionConfidence: dbl(),
    isClassified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlert = defineObject({
  apiName: "Alert",
  displayName: "Alert",
  pluralDisplayName: "Alerts",
  description: "An alert raised when pipeline conditions meet threshold criteria, requiring operator acknowledgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    alertSeverity: str(),
    raisedAt: ts(),
    isAcknowledged: bool(),
    acknowledgedBy: str(),
    triggeringObservationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineRun = defineObject({
  apiName: "PipelineRun",
  displayName: "Pipeline Run",
  pluralDisplayName: "Pipeline Runs",
  description: "A single execution of the fusion pipeline, tracking ingestion, processing, and projection stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    recordsProcessed: int(),
    durationSeconds: dbl(),
    isSuccessful: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceYieldsObservation = defineLink({
  apiName: "evidenceYieldsObservation",
  one: {
    object: objEvidenceRecord,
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
      apiName: "evidenceRecord",
      displayName: "evidenceRecord",
      pluralDisplayName: "evidenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationFeedsFusionCase = defineLink({
  apiName: "observationFeedsFusionCase",
  one: {
    object: objObservation,
    metadata: {
      apiName: "fusionCases",
      displayName: "fusionCases",
      pluralDisplayName: "fusionCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFusionCase,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFusionCaseTriggersAlert = defineLink({
  apiName: "fusionCaseTriggersAlert",
  one: {
    object: objFusionCase,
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
      apiName: "fusionCase",
      displayName: "fusionCase",
      pluralDisplayName: "fusionCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineRunProcessesEvidence = defineLink({
  apiName: "pipelineRunProcessesEvidence",
  one: {
    object: objPipelineRun,
    metadata: {
      apiName: "processedEvidenceRecords",
      displayName: "processedEvidenceRecords",
      pluralDisplayName: "processedEvidenceRecords",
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
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "intelFusionPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "intelFusionPipelineGovernedRecords",
      displayName: "intelFusionPipelineGovernedRecords",
      pluralDisplayName: "intelFusionPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelligenceSource,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "intelFusionPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "intelFusionPipelineDomainItems",
      displayName: "intelFusionPipelineDomainItems",
      pluralDisplayName: "intelFusionPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelligenceSource,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterIntelSource = defineCreateObjectAction({
  objectType: objIntelligenceSource,
  apiName: "register-intel-source",
  displayName: "Register Intelligence Source",
  description: "Register a new intelligence collection source with source_family, collection_method, and analytic_lens classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
  description: "Ingest a raw evidence artifact, compute validation digest, and bind to source for admission control.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ingestionTimestamp: reqTs(),
    rawPayloadSizeBytes: reqInt(),
    normalizationScore: reqDbl(),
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
  description: "Open a new multi-INT fusion case for correlation and scoring of observations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseTitle: reqStr(),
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
  description: "Raise an alert when pipeline conditions meet threshold criteria requiring operator attention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertSeverity: reqStr(),
    raisedAt: reqTs(),
    isAcknowledged: reqBool(),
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
  description: "Initiate a new fusion pipeline run to process queued evidence records through ingestion and projection stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Acknowledge a raised alert, recording the operator identity and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    alertSeverity: reqStr(),
    raisedAt: reqTs(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
