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
  description: "Common governed interface for cloud-itonami/app-itonami-yakushi under ADR-2608130100 and ADR-0093.",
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

export const objApiSynthesisRecord = defineObject({
  apiName: "ApiSynthesisRecord",
  displayName: "API Synthesis Record",
  pluralDisplayName: "API Synthesis Records",
  description: "Represents a single active pharmaceutical ingredient (API) synthesis run tracked through the yakushi R&D pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compoundCode: str(),
    dosageForm: str(),
    yieldPercent: dbl(),
    purityPercent: dbl(),
    synthesisDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawMaterialLot = defineObject({
  apiName: "RawMaterialLot",
  displayName: "Raw Material Lot",
  pluralDisplayName: "Raw Material Lots",
  description: "Tracks a single lot of raw material through intake, testing, and release into the synthesis pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lotNumber: str(),
    supplierName: str(),
    quantityGrams: dbl(),
    intakeDate: ts(),
    qcPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFillFinishBatch = defineObject({
  apiName: "FillFinishBatch",
  displayName: "Fill-Finish Batch",
  pluralDisplayName: "Fill-Finish Batchs",
  description: "Represents a sterile fill-finish batch produced from a completed API synthesis record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchNumber: str(),
    containerType: str(),
    fillVolumeMl: dbl(),
    fillDate: ts(),
    isSterile: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQcReleaseAttestation = defineObject({
  apiName: "QcReleaseAttestation",
  displayName: "QC Release Attestation",
  pluralDisplayName: "QC Release Attestations",
  description: "Quality control release attestation certifying that a fill-finish batch meets pharmaceutical specifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    testerName: str(),
    testDate: ts(),
    passed: bool(),
    shelfLifeMonths: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdverseEventReport = defineObject({
  apiName: "AdverseEventReport",
  displayName: "Adverse Event Report",
  pluralDisplayName: "Adverse Event Reports",
  description: "Records an adverse event associated with a pharmaceutical product lot for regulatory and safety tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    eventSeverity: str(),
    reportDate: ts(),
    affectedLotCount: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementIntent = defineObject({
  apiName: "SettlementIntent",
  displayName: "Settlement Intent",
  pluralDisplayName: "Settlement Intents",
  description: "Tracks a settlement intent record for inter-actor pharmaceutical supply chain transactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intentId: str(),
    counterpartyName: str(),
    settlementAmount: dbl(),
    intentDate: ts(),
    isSettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkSynthesisProducesFillBatch = defineLink({
  apiName: "synthesisProducesFillBatch",
  one: {
    object: objApiSynthesisRecord,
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
      apiName: "synthesisRecord",
      displayName: "synthesisRecord",
      pluralDisplayName: "synthesisRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFillBatchCertifiedByQc = defineLink({
  apiName: "fillBatchCertifiedByQc",
  one: {
    object: objFillFinishBatch,
    metadata: {
      apiName: "qcAttestations",
      displayName: "qcAttestations",
      pluralDisplayName: "qcAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQcReleaseAttestation,
    metadata: {
      apiName: "fillFinishBatch",
      displayName: "fillFinishBatch",
      pluralDisplayName: "fillFinishBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFillBatchSubjectToAdverseEvent = defineLink({
  apiName: "fillBatchSubjectToAdverseEvent",
  one: {
    object: objFillFinishBatch,
    metadata: {
      apiName: "adverseEventReports",
      displayName: "adverseEventReports",
      pluralDisplayName: "adverseEventReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdverseEventReport,
    metadata: {
      apiName: "fillFinishBatch",
      displayName: "fillFinishBatch",
      pluralDisplayName: "fillFinishBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQcAttestationTriggersSettlement = defineLink({
  apiName: "qcAttestationTriggersSettlement",
  one: {
    object: objQcReleaseAttestation,
    metadata: {
      apiName: "settlementIntents",
      displayName: "settlementIntents",
      pluralDisplayName: "settlementIntents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementIntent,
    metadata: {
      apiName: "qcAttestation",
      displayName: "qcAttestation",
      pluralDisplayName: "qcAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveSynthesisRecord = defineCreateObjectAction({
  objectType: objApiSynthesisRecord,
  apiName: "approve-synthesis-record",
  displayName: "Approve Synthesis Record",
  description: "Marks an API synthesis record as approved for downstream fill-finish processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compoundCode: reqStr(),
    dosageForm: reqStr(),
    yieldPercent: reqDbl(),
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
  description: "Releases a raw material lot from incoming QC into available inventory for synthesis.",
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
  description: "Initiates QC certification for a completed fill-finish batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchNumber: reqStr(),
    containerType: reqStr(),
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
  description: "Applies a formal QC release signature to an attestation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    testerName: reqStr(),
    testDate: reqTs(),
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
  description: "Marks an adverse event report as resolved after corrective action completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    eventSeverity: reqStr(),
    reportDate: reqTs(),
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
  description: "Executes a pending settlement intent for a pharmaceutical supply chain transaction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intentId: reqStr(),
    counterpartyName: reqStr(),
    settlementAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
