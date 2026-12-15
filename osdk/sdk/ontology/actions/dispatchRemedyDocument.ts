import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRemedyDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchMethod: {
      displayName: 'DispatchMethod';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trackingNumber: {
      displayName: 'TrackingNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Record the dispatch of an approved remedy document to the merchant or receiving authority.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchMethod: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered: ActionParam.PrimitiveType<'boolean'>;

    readonly sentAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly trackingNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the dispatch of an approved remedy document to the merchant or receiving authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRemedyDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRemedyDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the dispatch of an approved remedy document to the merchant or receiving authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"string">} dispatchMethod
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDelivered
 * @param {ActionParam.PrimitiveType<"timestamp">} sentAt
 * @param {ActionParam.PrimitiveType<"string">} [trackingNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRemedyDocument extends ActionDefinition<dispatchRemedyDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRemedyDocument';
    description: 'Record the dispatch of an approved remedy document to the merchant or receiving authority.';
    displayName: '救済書面送付';
    modifiedEntities: {
      DispatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRemedyDocument.ParamsDefinition;
    rid: 'ri.action.dispatch-remedy-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-remedy-document';

    signatures: dispatchRemedyDocument.Signatures;
  };
  apiName: 'dispatchRemedyDocument';
  type: 'action';
  unsanitizedApiName: 'dispatch-remedy-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRemedyDocument: dispatchRemedyDocument = {
  apiName: 'dispatchRemedyDocument',
  type: 'action',
  unsanitizedApiName: 'dispatch-remedy-document',
  osdkMetadata: $osdkMetadata,
};
