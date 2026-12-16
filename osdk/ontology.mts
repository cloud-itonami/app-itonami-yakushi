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

export const objApiSynthesisRecord = defineObject({
  apiName: "ApiSynthesisRecord",
  displayName: "API Synthesis Record",
  pluralDisplayName: "API Synthesis Records",
  description: "Represents a single API synthesis run for a compound in the Yakushi catalog, tracking reagent inputs, yield, and purity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compoundCode: str(),
    yieldPercent: dbl(),
    purityPercent: dbl(),
    synthesisDate: ts(),
    isApproved: bool(),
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

export const objRawMaterialLot = defineObject({
  apiName: "RawMaterialLot",
  displayName: "Raw Material Lot",
  pluralDisplayName: "Raw Material Lots",
  description: "Tracks a single lot of raw material or API precursor through receipt, testing, and release for synthesis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotNumber: str(),
    supplierName: str(),
    quantityGrams: dbl(),
    receivedDate: ts(),
    isReleased: bool(),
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

export const objFillFinishBatch = defineObject({
  apiName: "FillFinishBatch",
  displayName: "Fill-Finish Batch",
  pluralDisplayName: "Fill-Finish Batchs",
  description: "Represents a sterile fill-finish batch produced from a released API synthesis record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchNumber: str(),
    dosageForm: str(),
    fillVolumeMl: dbl(),
    fillDate: ts(),
    isCertified: bool(),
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

export const objQcReleaseAttestation = defineObject({
  apiName: "QcReleaseAttestation",
  displayName: "QC Release Attestation",
  pluralDisplayName: "QC Release Attestations",
  description: "Quality control release attestation for a fill-finish batch or raw material lot, documenting test results and release decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testResultSummary: str(),
    releaseDecision: str(),
    signedDate: ts(),
    isSigned: bool(),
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

export const objAdverseEventReport = defineObject({
  apiName: "AdverseEventReport",
  displayName: "Adverse Event Report",
  pluralDisplayName: "Adverse Event Reports",
  description: "Tracks reported adverse events associated with a pharmaceutical product or batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDescription: str(),
    severityLevel: int(),
    reportedDate: ts(),
    isResolved: bool(),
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

export const objSettlementIntent = defineObject({
  apiName: "SettlementIntent",
  displayName: "Settlement Intent",
  pluralDisplayName: "Settlement Intents",
  description: "Represents a financial settlement intent for a completed pharmaceutical supply chain transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementAmount: dbl(),
    counterpartyName: str(),
    intentDate: ts(),
    isExecuted: bool(),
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

export const linkSynthesisUsesRawMaterial = defineLink({
  apiName: "synthesisUsesRawMaterial",
  one: {
    object: objApiSynthesisRecord,
    metadata: {
      apiName: "rawMaterialLots",
      displayName: "rawMaterialLots",
      pluralDisplayName: "rawMaterialLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawMaterialLot,
    metadata: {
      apiName: "synthesisRecords",
      displayName: "synthesisRecords",
      pluralDisplayName: "synthesisRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFillFinishUsesSynthesis = defineLink({
  apiName: "fillFinishUsesSynthesis",
  one: {
    object: objFillFinishBatch,
    metadata: {
      apiName: "apiSynthesisRecords",
      displayName: "apiSynthesisRecords",
      pluralDisplayName: "apiSynthesisRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiSynthesisRecord,
    metadata: {
      apiName: "fillFinishBatches",
      displayName: "fillFinishBatches",
      pluralDisplayName: "fillFinishBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQcAttestsToBatch = defineLink({
  apiName: "qcAttestsToBatch",
  one: {
    object: objQcReleaseAttestation,
    metadata: {
      apiName: "fillFinishBatches",
      displayName: "fillFinishBatches",
      pluralDisplayName: "fillFinishBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFillFinishBatch,
    metadata: {
      apiName: "qcReleaseAttestations",
      displayName: "qcReleaseAttestations",
      pluralDisplayName: "qcReleaseAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdverseEventLinkedToBatch = defineLink({
  apiName: "adverseEventLinkedToBatch",
  one: {
    object: objAdverseEventReport,
    metadata: {
      apiName: "fillFinishBatches",
      displayName: "fillFinishBatches",
      pluralDisplayName: "fillFinishBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFillFinishBatch,
    metadata: {
      apiName: "adverseEventReports",
      displayName: "adverseEventReports",
      pluralDisplayName: "adverseEventReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementCoversBatch = defineLink({
  apiName: "settlementCoversBatch",
  one: {
    object: objSettlementIntent,
    metadata: {
      apiName: "fillFinishBatches",
      displayName: "fillFinishBatches",
      pluralDisplayName: "fillFinishBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFillFinishBatch,
    metadata: {
      apiName: "settlementIntents",
      displayName: "settlementIntents",
      pluralDisplayName: "settlementIntents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yakushiPharmaRdToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yakushiPharmaRdGovernedRecords",
      displayName: "yakushiPharmaRdGovernedRecords",
      pluralDisplayName: "yakushiPharmaRdGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiSynthesisRecord,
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
  apiName: "yakushiPharmaRdToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yakushiPharmaRdDomainItems",
      displayName: "yakushiPharmaRdDomainItems",
      pluralDisplayName: "yakushiPharmaRdDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiSynthesisRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveSynthesisRecord = defineCreateObjectAction({
  objectType: objApiSynthesisRecord,
  apiName: "approve-synthesis-record",
  displayName: "Approve Synthesis Record",
  description: "Approves an API synthesis record for downstream fill-finish use, setting isApproved to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compoundCode: reqStr(),
    yieldPercent: reqDbl(),
    purityPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseRawMaterialLot = defineCreateObjectAction({
  objectType: objRawMaterialLot,
  apiName: "release-raw-material-lot",
  displayName: "Release Raw Material Lot",
  description: "Releases a raw material lot for synthesis use after QC verification, setting isReleased to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lotNumber: reqStr(),
    supplierName: reqStr(),
    quantityGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyFillFinishBatch = defineCreateObjectAction({
  objectType: objFillFinishBatch,
  apiName: "certify-fill-finish-batch",
  displayName: "Certify Fill-Finish Batch",
  description: "Certifies a fill-finish batch as complete and ready for QC review, setting isCertified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchNumber: reqStr(),
    dosageForm: reqStr(),
    fillVolumeMl: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignQcReleaseAttestation = defineCreateObjectAction({
  objectType: objQcReleaseAttestation,
  apiName: "sign-qc-release-attestation",
  displayName: "Sign QC Release Attestation",
  description: "Formally signs a QC release attestation, recording the signedDate and setting isSigned to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testResultSummary: reqStr(),
    releaseDecision: reqStr(),
    signedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveAdverseEvent = defineCreateObjectAction({
  objectType: objAdverseEventReport,
  apiName: "resolve-adverse-event",
  displayName: "Resolve Adverse Event",
  description: "Marks an adverse event report as resolved after investigation and corrective action completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDescription: reqStr(),
    severityLevel: reqInt(),
    reportedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSettlementIntent = defineCreateObjectAction({
  objectType: objSettlementIntent,
  apiName: "execute-settlement-intent",
  displayName: "Execute Settlement Intent",
  description: "Executes a settlement intent for a completed supply chain transaction, setting isExecuted to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementAmount: reqDbl(),
    counterpartyName: reqStr(),
    intentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
