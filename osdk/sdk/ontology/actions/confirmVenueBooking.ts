import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmVenueBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingDate: {
      displayName: 'BookingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bookingStatus: {
      displayName: 'BookingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentOccupancy: {
      displayName: 'CurrentOccupancy';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    maxOccupancy: {
      displayName: 'MaxOccupancy';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    venueAddress: {
      displayName: 'VenueAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    venueName: {
      displayName: 'VenueName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transitions a venue booking from pending to confirmed status and locks the occupancy limit.
   */
  export interface Params {
    readonly bookingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bookingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentOccupancy?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxOccupancy: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly venueAddress: ActionParam.PrimitiveType<'string'>;

    readonly venueName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a venue booking from pending to confirmed status and locks the occupancy limit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmVenueBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmVenueBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a venue booking from pending to confirmed status and locks the occupancy limit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [bookingDate]
 * @param {ActionParam.PrimitiveType<"string">} [bookingStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [currentOccupancy]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxOccupancy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} venueAddress
 * @param {ActionParam.PrimitiveType<"string">} venueName
 */
export interface confirmVenueBooking extends ActionDefinition<confirmVenueBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmVenueBooking';
    description: 'Transitions a venue booking from pending to confirmed status and locks the occupancy limit.';
    displayName: 'Confirm Venue Booking';
    modifiedEntities: {
      VenueBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmVenueBooking.ParamsDefinition;
    rid: 'ri.action.confirm-venue-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-venue-booking';

    signatures: confirmVenueBooking.Signatures;
  };
  apiName: 'confirmVenueBooking';
  type: 'action';
  unsanitizedApiName: 'confirm-venue-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmVenueBooking: confirmVenueBooking = {
  apiName: 'confirmVenueBooking',
  type: 'action',
  unsanitizedApiName: 'confirm-venue-booking',
  osdkMetadata: $osdkMetadata,
};
