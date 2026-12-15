import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateToAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reasonCode: {
      displayName: 'ReasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralDate: {
      displayName: 'ReferralDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralId: {
      displayName: 'ReferralId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralTarget: {
      displayName: 'ReferralTarget';
      multiplicity: false;
      nullable: false;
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
   * Route a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reasonCode: ActionParam.PrimitiveType<'string'>;

    readonly referralDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralId: ActionParam.PrimitiveType<'string'>;

    readonly referralTarget: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Route a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateToAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateToAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Route a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"string">} reasonCode
 * @param {ActionParam.PrimitiveType<"timestamp">} referralDate
 * @param {ActionParam.PrimitiveType<"string">} referralId
 * @param {ActionParam.PrimitiveType<"string">} referralTarget
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateToAuthority extends ActionDefinition<escalateToAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateToAuthority';
    description: 'Route a stalled self-help matter to the 消費生活センター, 消費者ホットライン 188, or a designated ADR organization.';
    displayName: '権威機関へエスカレーション';
    modifiedEntities: {
      EscalationReferral: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateToAuthority.ParamsDefinition;
    rid: 'ri.action.escalate-to-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-to-authority';

    signatures: escalateToAuthority.Signatures;
  };
  apiName: 'escalateToAuthority';
  type: 'action';
  unsanitizedApiName: 'escalate-to-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateToAuthority: escalateToAuthority = {
  apiName: 'escalateToAuthority',
  type: 'action',
  unsanitizedApiName: 'escalate-to-authority',
  osdkMetadata: $osdkMetadata,
};
