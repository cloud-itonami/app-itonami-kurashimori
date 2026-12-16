<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kurashimori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kurashimori-v1`
- **Display Name**: Kurashimori Consumer-Protection Concierge
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kurashimoriConsumerProtectionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kurashimoriConsumerProtectionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ComplaintSession` (PK: `entityId`) — A member-initiated consumer complaint matter tracked from opening through resolution, bound by consent and the Kurashimori self-help charter.
- `CoolingOffAssessment` (PK: `entityId`) — Statutory cooling-off window determination under 特定商取引法, assessing whether a contract qualifies for cancellation.
- `RemedyDraft` (PK: `entityId`) — Drafted remedy document (cooling-off notice, refund demand, complaint letter) prepared for member review and dispatch.
- `DispatchRecord` (PK: `entityId`) — Record of a remedy document dispatched to the merchant or authority, tracking delivery and acknowledgment.
- `EscalationReferral` (PK: `entityId`) — Referral of a complaint matter to an external authority (国民生活センター, 消費生活センター, or regulatory body) when self-help channels are exhausted.
- `MerchantEntity` (PK: `entityId`) — Registered merchant or business entity against which complaints and cooling-off assessments are filed.
