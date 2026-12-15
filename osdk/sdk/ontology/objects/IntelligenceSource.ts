import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceRecord } from './EvidenceRecord.js';
import type { FusionCase } from './FusionCase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IntelligenceSource {
  export type PropertyKeys =
    | 'analyticLens'
    | 'caseId'
    | 'collectionMethod'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLawful'
    | 'registeredAt'
    | 'sourceFamily'
    | 'sourceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly case: $SingleLinkAccessor<FusionCase>;
    readonly evidenceRecords: EvidenceRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnalyticLens'
     */
    readonly analyticLens: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectionMethod'
     */
    readonly collectionMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLawful'
     */
    readonly isLawful: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceFamily'
     */
    readonly sourceFamily: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IntelligenceSource, IntelligenceSource.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntelligenceSource.Props = keyof IntelligenceSource.Props,
  > = $Osdk.Instance<IntelligenceSource, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IntelligenceSource.Props = keyof IntelligenceSource.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IntelligenceSource extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IntelligenceSource';
  primaryKeyApiName: 'sourceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IntelligenceSource.ObjectSet;
    props: IntelligenceSource.Props;
    linksType: IntelligenceSource.Links;
    strictProps: IntelligenceSource.StrictProps;
    requiredProps: 'sourceId';
    apiName: 'IntelligenceSource';
    description: 'A registered intelligence collection source classified by source_family, collection_method, and analytic_lens axes.';
    displayName: 'Intelligence Source';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      case: $ObjectMetadata.Link<FusionCase, false>;
      evidenceRecords: $ObjectMetadata.Link<EvidenceRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sourceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnalyticLens'
       */
      analyticLens: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionMethod'
       */
      collectionMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLawful'
       */
      isLawful: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceFamily'
       */
      sourceFamily: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IntelligenceSource';
    status: 'ACTIVE';
    titleProperty: 'sourceId';
    type: 'object';
    visibility: undefined;
  };
}

export const IntelligenceSource = {
  type: 'object',
  apiName: 'IntelligenceSource',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sourceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IntelligenceSource',
  },
} satisfies IntelligenceSource & { internalDoNotUseMetadata: { rid: string } } as IntelligenceSource;
