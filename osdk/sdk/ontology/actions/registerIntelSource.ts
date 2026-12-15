import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIntelSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analyticLens: {
      displayName: 'AnalyticLens';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    collectionMethod: {
      displayName: 'CollectionMethod';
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
    isLawful: {
      displayName: 'IsLawful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceFamily: {
      displayName: 'SourceFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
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
   * Registers a new intelligence source with source_family, collection_method, and analytic_lens classification.
   */
  export interface Params {
    readonly analyticLens: ActionParam.PrimitiveType<'string'>;

    readonly caseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly collectionMethod: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLawful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceFamily: ActionParam.PrimitiveType<'string'>;

    readonly sourceId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new intelligence source with source_family, collection_method, and analytic_lens classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIntelSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIntelSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new intelligence source with source_family, collection_method, and analytic_lens classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analyticLens
 * @param {ActionParam.PrimitiveType<"string">} [caseId]
 * @param {ActionParam.PrimitiveType<"string">} collectionMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLawful]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceFamily
 * @param {ActionParam.PrimitiveType<"string">} sourceId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIntelSource extends ActionDefinition<registerIntelSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIntelSource';
    description: 'Registers a new intelligence source with source_family, collection_method, and analytic_lens classification.';
    displayName: 'Register Intelligence Source';
    modifiedEntities: {
      IntelligenceSource: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIntelSource.ParamsDefinition;
    rid: 'ri.action.register-intel-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-intel-source';

    signatures: registerIntelSource.Signatures;
  };
  apiName: 'registerIntelSource';
  type: 'action';
  unsanitizedApiName: 'register-intel-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIntelSource: registerIntelSource = {
  apiName: 'registerIntelSource',
  type: 'action',
  unsanitizedApiName: 'register-intel-source',
  osdkMetadata: $osdkMetadata,
};
