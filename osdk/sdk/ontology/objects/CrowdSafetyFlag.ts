import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VenueBooking } from './VenueBooking.js';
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

export namespace CrowdSafetyFlag {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'egressPlanStatus'
    | 'entityId'
    | 'executionMode'
    | 'flagLevel'
    | 'flagTimestamp'
    | 'governanceStatus'
    | 'occupancyRatio'
    | 'resolved'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentVenueBooking: $SingleLinkAccessor<VenueBooking>;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPlanStatus'
     */
    readonly egressPlanStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagLevel'
     */
    readonly flagLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlagTimestamp'
     */
    readonly flagTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupancyRatio'
     */
    readonly occupancyRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Resolved'
     */
    readonly resolved: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CrowdSafetyFlag, CrowdSafetyFlag.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrowdSafetyFlag.Props = keyof CrowdSafetyFlag.Props,
  > = $Osdk.Instance<CrowdSafetyFlag, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrowdSafetyFlag.Props = keyof CrowdSafetyFlag.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrowdSafetyFlag extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrowdSafetyFlag';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrowdSafetyFlag.ObjectSet;
    props: CrowdSafetyFlag.Props;
    linksType: CrowdSafetyFlag.Links;
    strictProps: CrowdSafetyFlag.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CrowdSafetyFlag';
    description: 'A concern flag raised when venue occupancy approaches or exceeds fire-code capacity limits, triggering emergency-egress review.';
    displayName: 'Crowd Safety Flag';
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
      parentVenueBooking: $ObjectMetadata.Link<VenueBooking, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPlanStatus'
       */
      egressPlanStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagLevel'
       */
      flagLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlagTimestamp'
       */
      flagTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupancyRatio'
       */
      occupancyRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Resolved'
       */
      resolved: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.CrowdSafetyFlag';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrowdSafetyFlag = {
  type: 'object',
  apiName: 'CrowdSafetyFlag',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrowdSafetyFlag',
  },
} satisfies CrowdSafetyFlag & { internalDoNotUseMetadata: { rid: string } } as CrowdSafetyFlag;
