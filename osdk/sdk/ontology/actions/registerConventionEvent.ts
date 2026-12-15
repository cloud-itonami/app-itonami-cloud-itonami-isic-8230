import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerConventionEvent {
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
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventName: {
      displayName: 'EventName';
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
    expectedAttendance: {
      displayName: 'ExpectedAttendance';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planningStatus: {
      displayName: 'PlanningStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new convention event record with initial planning status and ISIC classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedAttendance?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly planningStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new convention event record with initial planning status and ISIC classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerConventionEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerConventionEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new convention event record with initial planning status and ISIC classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [expectedAttendance]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicCode]
 * @param {ActionParam.PrimitiveType<"string">} [planningStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerConventionEvent extends ActionDefinition<registerConventionEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerConventionEvent';
    description: 'Creates a new convention event record with initial planning status and ISIC classification.';
    displayName: 'Register Convention Event';
    modifiedEntities: {
      ConventionEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: registerConventionEvent.ParamsDefinition;
    rid: 'ri.action.register-convention-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-convention-event';

    signatures: registerConventionEvent.Signatures;
  };
  apiName: 'registerConventionEvent';
  type: 'action';
  unsanitizedApiName: 'register-convention-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerConventionEvent: registerConventionEvent = {
  apiName: 'registerConventionEvent',
  type: 'action',
  unsanitizedApiName: 'register-convention-event',
  osdkMetadata: $osdkMetadata,
};
