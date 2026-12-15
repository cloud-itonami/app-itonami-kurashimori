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
  description: "Common governed interface for cloud-itonami/app-itonami-kurashimori under ADR-2608130100 and ADR-0093.",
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

export const objCoolingOffAssessment = defineObject({
  apiName: "CoolingOffAssessment",
  displayName: "クーリングオフ評価",
  pluralDisplayName: "クーリングオフ評価s",
  description: "Statutory cooling-off window assessment for a member-initiated contract cancellation under the 特定商取引法 (Tokyo Commercial Transaction Act).",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    contractType: str(),
    windowDays: int(),
    contractDate: ts(),
    isWithinWindow: bool(),
    assessmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplaintSession = defineObject({
  apiName: "ComplaintSession",
  displayName: "苦情セッション",
  pluralDisplayName: "苦情セッションs",
  description: "A member-initiated complaint or refund-demand session tracked through its lifecycle from drafting to resolution.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    memberId: str(),
    sessionType: str(),
    status: str(),
    lastUpdatedAt: ts(),
    assessmentId: str(),
    draftId: str(),
    referralId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMerchantEntity = defineObject({
  apiName: "MerchantEntity",
  displayName: "事業者に登録",
  pluralDisplayName: "事業者に登録s",
  description: "A registered merchant or business operator against which a member may file a complaint or cooling-off cancellation.",
  primaryKeyPropertyApiName: "merchantId",
  titlePropertyApiName: "merchantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    merchantId: str(),
    merchantName: str(),
    contactPhone: str(),
    isRegistered: bool(),
    registrationDate: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemedyDraft = defineObject({
  apiName: "RemedyDraft",
  displayName: "救済書面草案",
  pluralDisplayName: "救済書面草案s",
  description: "A drafted remedy document (cooling-off notice, refund demand, or complaint letter) prepared for member review and dispatch.",
  primaryKeyPropertyApiName: "draftId",
  titlePropertyApiName: "draftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    draftId: str(),
    draftType: str(),
    contentSummary: str(),
    isApproved: bool(),
    approvedAt: ts(),
    dispatchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEscalationReferral = defineObject({
  apiName: "EscalationReferral",
  displayName: "エスカレーション紹介",
  pluralDisplayName: "エスカレーション紹介s",
  description: "A referral record routing a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.",
  primaryKeyPropertyApiName: "referralId",
  titlePropertyApiName: "referralId",
  implementsInterfaces: interfaceMapping,
  properties: {
    referralId: str(),
    referralTarget: str(),
    reasonCode: str(),
    referralDate: ts(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchRecord = defineObject({
  apiName: "DispatchRecord",
  displayName: "送付記録",
  pluralDisplayName: "送付記録s",
  description: "A record of a dispatched document or notification sent from the member (or gated proxy) to the merchant or authority.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    dispatchMethod: str(),
    sentAt: ts(),
    isDelivered: bool(),
    trackingNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCoolingOffAssessmentForSession = defineLink({
  apiName: "coolingOffAssessmentForSession",
  one: {
    object: objCoolingOffAssessment,
    metadata: {
      apiName: "linkedSessions",
      displayName: "linkedSessions",
      pluralDisplayName: "linkedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplaintSession,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkComplaintSessionAgainstMerchant = defineLink({
  apiName: "complaintSessionAgainstMerchant",
  one: {
    object: objComplaintSession,
    metadata: {
      apiName: "merchantSessions",
      displayName: "merchantSessions",
      pluralDisplayName: "merchantSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchantEntity,
    metadata: {
      apiName: "merchant",
      displayName: "merchant",
      pluralDisplayName: "merchant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkRemedyDraftForSession = defineLink({
  apiName: "remedyDraftForSession",
  one: {
    object: objRemedyDraft,
    metadata: {
      apiName: "sessionDrafts",
      displayName: "sessionDrafts",
      pluralDisplayName: "sessionDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplaintSession,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const linkEscalationReferralFromSession = defineLink({
  apiName: "escalationReferralFromSession",
  one: {
    object: objEscalationReferral,
    metadata: {
      apiName: "sessionReferrals",
      displayName: "sessionReferrals",
      pluralDisplayName: "sessionReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplaintSession,
    metadata: {
      apiName: "sessionRef4",
      displayName: "sessionRef4",
      pluralDisplayName: "sessionRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "referralId",
});

export const linkDispatchRecordForDraft = defineLink({
  apiName: "dispatchRecordForDraft",
  one: {
    object: objDispatchRecord,
    metadata: {
      apiName: "draftDispatches",
      displayName: "draftDispatches",
      pluralDisplayName: "draftDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemedyDraft,
    metadata: {
      apiName: "draft",
      displayName: "draft",
      pluralDisplayName: "draft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const actionAssessCoolingOffWindow = defineCreateObjectAction({
  objectType: objCoolingOffAssessment,
  apiName: "assess-cooling-off-window",
  displayName: "クーリングオフ期間評価",
  description: "Evaluate whether a member's contract falls within the statutory cooling-off window under the 特定商取引法 and record the determination.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    contractType: reqStr(),
    windowDays: reqInt(),
    contractDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenComplaintSession = defineCreateObjectAction({
  objectType: objComplaintSession,
  apiName: "open-complaint-session",
  displayName: "苦情セッション開始",
  description: "Initiate a new member complaint or refund-demand session, binding it to the member and merchant context.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    memberId: reqStr(),
    sessionType: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftRemedyDocument = defineCreateObjectAction({
  objectType: objRemedyDraft,
  apiName: "draft-remedy-document",
  displayName: "救済書面草案作成",
  description: "Generate a remedy draft (cooling-off notice, refund demand, or complaint letter) for member review.",
  status: "active",
  parameterConfiguration: {
    draftId: reqStr(),
    draftType: reqStr(),
    contentSummary: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateToAuthority = defineCreateObjectAction({
  objectType: objEscalationReferral,
  apiName: "escalate-to-authority",
  displayName: "権威機関へエスカレーション",
  description: "Route a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.",
  status: "active",
  parameterConfiguration: {
    referralId: reqStr(),
    referralTarget: reqStr(),
    reasonCode: reqStr(),
    referralDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRemedyDocument = defineCreateObjectAction({
  objectType: objDispatchRecord,
  apiName: "dispatch-remedy-document",
  displayName: "救済書面送付",
  description: "Record the dispatch of an approved remedy document to the merchant or receiving authority.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    dispatchMethod: reqStr(),
    sentAt: reqTs(),
    isDelivered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
