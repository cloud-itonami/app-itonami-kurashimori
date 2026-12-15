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
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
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
    isWithinWindow: {
      displayName: 'IsWithinWindow';
      multiplicity: false;
      nullable: true;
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
    windowDays: {
      displayName: 'WindowDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Evaluate whether a member's contract falls within the statutory cooling-off window under the 特定商取引法 and record the determination.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly contractDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly contractType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinWindow?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowDays: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate whether a member's contract falls within the statutory cooling-off window under the 特定商取引法 and record the determination.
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
 * Evaluate whether a member's contract falls within the statutory cooling-off window under the 特定商取引法 and record the determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} contractDate
 * @param {ActionParam.PrimitiveType<"string">} contractType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinWindow]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} windowDays
 */
export interface assessCoolingOffWindow extends ActionDefinition<assessCoolingOffWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessCoolingOffWindow';
    description: "Evaluate whether a member's contract falls within the statutory cooling-off window under the 特定商取引法 and record the determination.";
    displayName: 'クーリングオフ期間評価';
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
