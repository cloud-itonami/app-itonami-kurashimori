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

export const objComplaintSession = defineObject({
  apiName: "ComplaintSession",
  displayName: "苦情セッション (Complaint Session)",
  pluralDisplayName: "苦情セッション (Complaint Session)s",
  description: "A member-initiated consumer complaint matter tracked from opening through resolution, bound by consent and the Kurashimori self-help charter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberDid: str(),
    complaintCategory: str(),
    openedAt: ts(),
    status: str(),
    consentGranted: bool(),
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

export const objCoolingOffAssessment = defineObject({
  apiName: "CoolingOffAssessment",
  displayName: "クーリングオフ評価 (Cooling-Off Assessment)",
  pluralDisplayName: "クーリングオフ評価 (Cooling-Off Assessment)s",
  description: "Statutory cooling-off window determination under 特定商取引法, assessing whether a contract qualifies for cancellation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractType: str(),
    coolingOffDays: int(),
    contractDate: ts(),
    assessmentDate: ts(),
    withinWindow: bool(),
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

export const objRemedyDraft = defineObject({
  apiName: "RemedyDraft",
  displayName: "救済書面案 (Remedy Draft)",
  pluralDisplayName: "救済書面案 (Remedy Draft)s",
  description: "Drafted remedy document (cooling-off notice, refund demand, complaint letter) prepared for member review and dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftType: str(),
    draftedAt: ts(),
    reviewStatus: str(),
    memberApproved: bool(),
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

export const objDispatchRecord = defineObject({
  apiName: "DispatchRecord",
  displayName: "送付記録 (Dispatch Record)",
  pluralDisplayName: "送付記録 (Dispatch Record)s",
  description: "Record of a remedy document dispatched to the merchant or authority, tracking delivery and acknowledgment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchMethod: str(),
    dispatchedAt: ts(),
    acknowledged: bool(),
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

export const objEscalationReferral = defineObject({
  apiName: "EscalationReferral",
  displayName: "エスカレーション引継 (Escalation Referral)",
  pluralDisplayName: "エスカレーション引継 (Escalation Referral)s",
  description: "Referral of a complaint matter to an external authority (国民生活センター, 消費生活センター, or regulatory body) when self-help channels are exhausted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralTarget: str(),
    referralReason: str(),
    referralDate: ts(),
    followUpRequired: bool(),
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

export const objMerchantEntity = defineObject({
  apiName: "MerchantEntity",
  displayName: "事業者に登録 (Merchant Entity)",
  pluralDisplayName: "事業者に登録 (Merchant Entity)s",
  description: "Registered merchant or business entity against which complaints and cooling-off assessments are filed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    merchantName: str(),
    registrationNumber: str(),
    businessType: str(),
    registeredAt: ts(),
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

export const linkComplaintSessionHasAssessment = defineLink({
  apiName: "complaintSessionHasAssessment",
  one: {
    object: objComplaintSession,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoolingOffAssessment,
    metadata: {
      apiName: "complaintSession",
      displayName: "complaintSession",
      pluralDisplayName: "complaintSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplaintSessionHasRemedyDraft = defineLink({
  apiName: "complaintSessionHasRemedyDraft",
  one: {
    object: objComplaintSession,
    metadata: {
      apiName: "remedyDrafts",
      displayName: "remedyDrafts",
      pluralDisplayName: "remedyDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemedyDraft,
    metadata: {
      apiName: "complaintSession",
      displayName: "complaintSession",
      pluralDisplayName: "complaintSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRemedyDraftDispatchedAs = defineLink({
  apiName: "remedyDraftDispatchedAs",
  one: {
    object: objRemedyDraft,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchRecord,
    metadata: {
      apiName: "remedyDraft",
      displayName: "remedyDraft",
      pluralDisplayName: "remedyDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplaintSessionEscalatedTo = defineLink({
  apiName: "complaintSessionEscalatedTo",
  one: {
    object: objComplaintSession,
    metadata: {
      apiName: "escalationReferrals",
      displayName: "escalationReferrals",
      pluralDisplayName: "escalationReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEscalationReferral,
    metadata: {
      apiName: "complaintSession",
      displayName: "complaintSession",
      pluralDisplayName: "complaintSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplaintSessionFiledAgainst = defineLink({
  apiName: "complaintSessionFiledAgainst",
  one: {
    object: objComplaintSession,
    metadata: {
      apiName: "merchantEntity",
      displayName: "merchantEntity",
      pluralDisplayName: "merchantEntity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchantEntity,
    metadata: {
      apiName: "complaintSessions",
      displayName: "complaintSessions",
      pluralDisplayName: "complaintSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kurashimoriConsumerProtectionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kurashimoriConsumerProtectionGovernedRecords",
      displayName: "kurashimoriConsumerProtectionGovernedRecords",
      pluralDisplayName: "kurashimoriConsumerProtectionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplaintSession,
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
  apiName: "kurashimoriConsumerProtectionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kurashimoriConsumerProtectionDomainItems",
      displayName: "kurashimoriConsumerProtectionDomainItems",
      pluralDisplayName: "kurashimoriConsumerProtectionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplaintSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenComplaintSession = defineCreateObjectAction({
  objectType: objComplaintSession,
  apiName: "open-complaint-session",
  displayName: "苦情セッション開始 (Open Complaint Session)",
  description: "Opens a new complaint session for a member, recording consent, complaint category, and initial merchant association.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberDid: reqStr(),
    complaintCategory: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessCoolingOffWindow = defineCreateObjectAction({
  objectType: objCoolingOffAssessment,
  apiName: "assess-cooling-off-window",
  displayName: "クーリングオフ評価 (Assess Cooling-Off Window)",
  description: "Evaluates whether a contract falls within the statutory cooling-off window under 特定商取引法 and records the determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractType: reqStr(),
    coolingOffDays: reqInt(),
    contractDate: reqTs(),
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
  displayName: "救済書面案作成 (Draft Remedy Document)",
  description: "Generates a remedy document draft (cooling-off notice, refund demand, or complaint letter) for member review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftType: reqStr(),
    draftedAt: reqTs(),
    reviewStatus: reqStr(),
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
  displayName: "救済書面送付 (Dispatch Remedy Document)",
  description: "Dispatches an approved remedy document to the merchant or authority, creating a dispatch record with delivery tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchMethod: reqStr(),
    dispatchedAt: reqTs(),
    acknowledged: reqBool(),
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
  displayName: "外部機関引継 (Escalate to Authority)",
  description: "Escalates a complaint matter to an external consumer-protection authority when self-help channels are exhausted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralTarget: reqStr(),
    referralReason: reqStr(),
    referralDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
