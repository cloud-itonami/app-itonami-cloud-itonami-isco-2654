import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionSession } from './ProductionSession.js';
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

export namespace DeliveryRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveredAt'
    | 'deliveryId'
    | 'deliveryVersion'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'outputFormat'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceSession: $SingleLinkAccessor<ProductionSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveredAt'
     */
    readonly deliveredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryId'
     */
    readonly deliveryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DeliveryVersion'
     */
    readonly deliveryVersion: $PropType['string'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputFormat'
     */
    readonly outputFormat: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeliveryRecord, DeliveryRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryRecord.Props = keyof DeliveryRecord.Props,
  > = $Osdk.Instance<DeliveryRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliveryRecord.Props = keyof DeliveryRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeliveryRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeliveryRecord';
  primaryKeyApiName: 'deliveryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeliveryRecord.ObjectSet;
    props: DeliveryRecord.Props;
    linksType: DeliveryRecord.Links;
    strictProps: DeliveryRecord.StrictProps;
    requiredProps: 'deliveryId';
    apiName: 'DeliveryRecord';
    description: 'A record of a completed deliverable sent to a recipient, tracking version, format, and approval status.';
    displayName: 'Delivery Record';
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
      sourceSession: $ObjectMetadata.Link<ProductionSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deliveryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveredAt'
       */
      deliveredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryId'
       */
      deliveryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryVersion'
       */
      deliveryVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputFormat'
       */
      outputFormat: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DeliveryRecord';
    status: 'ACTIVE';
    titleProperty: 'deliveryId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeliveryRecord = {
  type: 'object',
  apiName: 'DeliveryRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deliveryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeliveryRecord',
  },
} satisfies DeliveryRecord & { internalDoNotUseMetadata: { rid: string } } as DeliveryRecord;
