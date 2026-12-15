import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openFusionCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Opens a new multi-INT correlation case for evidence aggregation and scoring.
   */
  export interface Params {
    readonly caseId: ActionParam.PrimitiveType<'string'>;

    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new multi-INT correlation case for evidence aggregation and scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openFusionCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openFusionCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new multi-INT correlation case for evidence aggregation and scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openFusionCase extends ActionDefinition<openFusionCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openFusionCase';
    description: 'Opens a new multi-INT correlation case for evidence aggregation and scoring.';
    displayName: 'Open Fusion Case';
    modifiedEntities: {
      FusionCase: {
        created: true;
        modified: false;
      };
    };
    parameters: openFusionCase.ParamsDefinition;
    rid: 'ri.action.open-fusion-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-fusion-case';

    signatures: openFusionCase.Signatures;
  };
  apiName: 'openFusionCase';
  type: 'action';
  unsanitizedApiName: 'open-fusion-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const openFusionCase: openFusionCase = {
  apiName: 'openFusionCase',
  type: 'action',
  unsanitizedApiName: 'open-fusion-case',
  osdkMetadata: $osdkMetadata,
};
