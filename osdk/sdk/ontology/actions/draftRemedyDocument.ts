import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftRemedyDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contentSummary: {
      displayName: 'ContentSummary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    draftId: {
      displayName: 'DraftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftType: {
      displayName: 'DraftType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generate a remedy draft (cooling-off notice, refund demand, or complaint letter) for member review.
   */
  export interface Params {
    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contentSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly draftId: ActionParam.PrimitiveType<'string'>;

    readonly draftType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a remedy draft (cooling-off notice, refund demand, or complaint letter) for member review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftRemedyDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftRemedyDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a remedy draft (cooling-off notice, refund demand, or complaint letter) for member review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} contentSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispatchId]
 * @param {ActionParam.PrimitiveType<"string">} draftId
 * @param {ActionParam.PrimitiveType<"string">} draftType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftRemedyDocument extends ActionDefinition<draftRemedyDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftRemedyDocument';
    description: 'Generate a remedy draft (cooling-off notice, refund demand, or complaint letter) for member review.';
    displayName: '救済書面草案作成';
    modifiedEntities: {
      RemedyDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: draftRemedyDocument.ParamsDefinition;
    rid: 'ri.action.draft-remedy-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-remedy-document';

    signatures: draftRemedyDocument.Signatures;
  };
  apiName: 'draftRemedyDocument';
  type: 'action';
  unsanitizedApiName: 'draft-remedy-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftRemedyDocument: draftRemedyDocument = {
  apiName: 'draftRemedyDocument',
  type: 'action',
  unsanitizedApiName: 'draft-remedy-document',
  osdkMetadata: $osdkMetadata,
};
