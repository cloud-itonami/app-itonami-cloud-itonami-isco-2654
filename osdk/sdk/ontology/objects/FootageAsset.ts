import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionSession } from './ProductionSession.js';
import type { ActorProposal } from './ActorProposal.js';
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

export namespace FootageAsset {
  export type PropertyKeys =
    | 'assetId'
    | 'assetName'
    | 'createdAt'
    | 'durationSeconds'
    | 'egressPermitted'
    | 'executionMode'
    | 'fileSizeBytes'
    | 'governanceStatus'
    | 'proposalId'
    | 'recordedAt'
    | 'rightsCleared'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentSession: $SingleLinkAccessor<ProductionSession>;
    readonly referencingProposal: $SingleLinkAccessor<ActorProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssetName'
     */
    readonly assetName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationSeconds'
     */
    readonly durationSeconds: $PropType['double'] | undefined;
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
     *   display name: 'FileSizeBytes'
     */
    readonly fileSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RightsCleared'
     */
    readonly rightsCleared: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FootageAsset, FootageAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FootageAsset.Props = keyof FootageAsset.Props,
  > = $Osdk.Instance<FootageAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FootageAsset.Props = keyof FootageAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FootageAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FootageAsset';
  primaryKeyApiName: 'assetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FootageAsset.ObjectSet;
    props: FootageAsset.Props;
    linksType: FootageAsset.Links;
    strictProps: FootageAsset.StrictProps;
    requiredProps: 'assetId';
    apiName: 'FootageAsset';
    description: 'A recorded media asset (video clip, audio track, or still) owned by the studio with rights tracking.';
    displayName: 'Footage Asset';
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
      parentSession: $ObjectMetadata.Link<ProductionSession, false>;
      referencingProposal: $ObjectMetadata.Link<ActorProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssetName'
       */
      assetName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationSeconds'
       */
      durationSeconds: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FileSizeBytes'
       */
      fileSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RightsCleared'
       */
      rightsCleared: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FootageAsset';
    status: 'ACTIVE';
    titleProperty: 'assetId';
    type: 'object';
    visibility: undefined;
  };
}

export const FootageAsset = {
  type: 'object',
  apiName: 'FootageAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FootageAsset',
  },
} satisfies FootageAsset & { internalDoNotUseMetadata: { rid: string } } as FootageAsset;
