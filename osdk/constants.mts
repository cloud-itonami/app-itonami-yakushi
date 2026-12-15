export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yakushi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yakushi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yakushipharmard" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYakushi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yakushi Pharmaceutical R&D Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B domain ontology for pharmaceutical R&D covering API synthesis, sterile fill-finish, QC release, supply chain, and settlement attestation workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yakushi-pharma-rd-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ApiSynthesisRecord": "entityId",
  "RawMaterialLot": "entityId",
  "FillFinishBatch": "entityId",
  "QcReleaseAttestation": "entityId",
  "AdverseEventReport": "entityId",
  "SettlementIntent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-synthesis-record": {
    "objectType": "ApiSynthesisRecord",
    "primaryKey": "entityId"
  },
  "release-raw-material-lot": {
    "objectType": "RawMaterialLot",
    "primaryKey": "entityId"
  },
  "certify-fill-finish-batch": {
    "objectType": "FillFinishBatch",
    "primaryKey": "entityId"
  },
  "sign-qc-release-attestation": {
    "objectType": "QcReleaseAttestation",
    "primaryKey": "entityId"
  },
  "resolve-adverse-event": {
    "objectType": "AdverseEventReport",
    "primaryKey": "entityId"
  },
  "execute-settlement-intent": {
    "objectType": "SettlementIntent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
