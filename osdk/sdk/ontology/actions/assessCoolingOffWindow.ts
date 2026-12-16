import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessCoolingOffWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractDate: {
      displayName: 'ContractDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contractType: {
      displayName: 'ContractType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coolingOffDays: {
      displayName: 'CoolingOffDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    withinWindow: {
      displayName: 'WithinWindow';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Evaluates whether a contract falls within the statutory cooling-off window under 特定商取引法 and records the determination.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractType: ActionParam.PrimitiveType<'string'>;

    readonly coolingOffDays: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly withinWindow?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether a contract falls within the statutory cooling-off window under 特定商取引法 and records the determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessCoolingOffWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessCoolingOffWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether a contract falls within the statutory cooling-off window under 特定商取引法 and records the determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} contractDate
 * @param {ActionParam.PrimitiveType<"string">} contractType
 * @param {ActionParam.PrimitiveType<"integer">} coolingOffDays
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [withinWindow]
 */
export interface assessCoolingOffWindow extends ActionDefinition<assessCoolingOffWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessCoolingOffWindow';
    description: 'Evaluates whether a contract falls within the statutory cooling-off window under 特定商取引法 and records the determination.';
    displayName: 'クーリングオフ評価 (Assess Cooling-Off Window)';
    modifiedEntities: {
      CoolingOffAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: assessCoolingOffWindow.ParamsDefinition;
    rid: 'ri.action.assess-cooling-off-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-cooling-off-window';

    signatures: assessCoolingOffWindow.Signatures;
  };
  apiName: 'assessCoolingOffWindow';
  type: 'action';
  unsanitizedApiName: 'assess-cooling-off-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessCoolingOffWindow: assessCoolingOffWindow = {
  apiName: 'assessCoolingOffWindow',
  type: 'action',
  unsanitizedApiName: 'assess-cooling-off-window',
  osdkMetadata: $osdkMetadata,
};
