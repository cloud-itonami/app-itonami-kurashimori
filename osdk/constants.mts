export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kurashimori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kurashimori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurashimoriconsumerprotection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKurashimori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kurashimori Consumer-Protection Concierge" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kurashimori citizen consumer-protection concierge, covering complaint sessions, cooling-off assessments, remedy drafts, dispatch records, escalation referrals, and merchant e" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kurashimoriConsumerProtectionToRepositoryAnchor",
    "fromObject": "ComplaintSession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kurashimoriConsumerProtectionToCanonicalParent",
    "fromObject": "ComplaintSession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/kurashimori-consumer-protection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplaintSession": "entityId",
  "CoolingOffAssessment": "entityId",
  "RemedyDraft": "entityId",
  "DispatchRecord": "entityId",
  "EscalationReferral": "entityId",
  "MerchantEntity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-complaint-session": {
    "objectType": "ComplaintSession",
    "primaryKey": "entityId"
  },
  "assess-cooling-off-window": {
    "objectType": "CoolingOffAssessment",
    "primaryKey": "entityId"
  },
  "draft-remedy-document": {
    "objectType": "RemedyDraft",
    "primaryKey": "entityId"
  },
  "dispatch-remedy-document": {
    "objectType": "DispatchRecord",
    "primaryKey": "entityId"
  },
  "escalate-to-authority": {
    "objectType": "EscalationReferral",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
