export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kurashimori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kurashimori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurashimoriconsumerprotection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKurashimori" as const;
export const ONTOLOGY_DISPLAY_NAME = "暮し守 Consumer-Protection Concierge Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kurashimori citizen consumer-protection concierge, covering cooling-off windows, complaint sessions, merchant remedies, escalation referrals, and dispatch tracking across the" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kurashimori-consumer-protection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CoolingOffAssessment": "assessmentId",
  "ComplaintSession": "sessionId",
  "MerchantEntity": "merchantId",
  "RemedyDraft": "draftId",
  "EscalationReferral": "referralId",
  "DispatchRecord": "dispatchId"
} as const;
export const ACTION_BINDINGS = {
  "assess-cooling-off-window": {
    "objectType": "CoolingOffAssessment",
    "primaryKey": "assessmentId"
  },
  "open-complaint-session": {
    "objectType": "ComplaintSession",
    "primaryKey": "sessionId"
  },
  "draft-remedy-document": {
    "objectType": "RemedyDraft",
    "primaryKey": "draftId"
  },
  "escalate-to-authority": {
    "objectType": "EscalationReferral",
    "primaryKey": "referralId"
  },
  "dispatch-remedy-document": {
    "objectType": "DispatchRecord",
    "primaryKey": "dispatchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
