import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8230 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objConventionEvent = defineObject({
  apiName: "ConventionEvent",
  displayName: "Convention Event",
  pluralDisplayName: "Convention Events",
  description: "A scheduled convention or trade-show event tracked under ISIC Rev.5 8230, carrying planning status, dates, and occupancy constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    startDate: ts(),
    endDate: ts(),
    planningStatus: str(),
    expectedAttendance: int(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVenueBooking = defineObject({
  apiName: "VenueBooking",
  displayName: "Venue Booking",
  pluralDisplayName: "Venue Bookings",
  description: "A booking record linking a convention event to a physical venue, including floor-plan assignments and capacity limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    venueName: str(),
    venueAddress: str(),
    maxOccupancy: int(),
    currentOccupancy: int(),
    bookingStatus: str(),
    bookingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExhibitorRecord = defineObject({
  apiName: "ExhibitorRecord",
  displayName: "Exhibitor Record",
  pluralDisplayName: "Exhibitor Records",
  description: "An exhibitor or trade-show participant registered for a convention event, with booth assignments and logistics needs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exhibitorName: str(),
    boothNumber: str(),
    boothSize: int(),
    registrationDate: ts(),
    paymentStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventVendor = defineObject({
  apiName: "EventVendor",
  displayName: "Event Vendor",
  pluralDisplayName: "Event Vendors",
  description: "A registered vendor providing services such as catering, AV, security staffing, or logistics to a convention event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    serviceCategory: str(),
    contractValue: dbl(),
    contractSigned: bool(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrowdSafetyFlag = defineObject({
  apiName: "CrowdSafetyFlag",
  displayName: "Crowd Safety Flag",
  pluralDisplayName: "Crowd Safety Flags",
  description: "A concern flag raised when venue occupancy approaches or exceeds fire-code capacity limits, triggering emergency-egress review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagLevel: str(),
    occupancyRatio: dbl(),
    egressPlanStatus: str(),
    flagTimestamp: ts(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsSchedule = defineObject({
  apiName: "LogisticsSchedule",
  displayName: "Logistics Schedule",
  pluralDisplayName: "Logistics Schedules",
  description: "A scheduling record for event logistics including setup, teardown, and vendor delivery windows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schedulePhase: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    completionStatus: str(),
    resourceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEventHasVenueBooking = defineLink({
  apiName: "eventHasVenueBooking",
  one: {
    object: objConventionEvent,
    metadata: {
      apiName: "venueBookings",
      displayName: "venueBookings",
      pluralDisplayName: "venueBookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVenueBooking,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventHasExhibitor = defineLink({
  apiName: "eventHasExhibitor",
  one: {
    object: objConventionEvent,
    metadata: {
      apiName: "exhibitorRecords",
      displayName: "exhibitorRecords",
      pluralDisplayName: "exhibitorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExhibitorRecord,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventEngagesVendor = defineLink({
  apiName: "eventEngagesVendor",
  one: {
    object: objConventionEvent,
    metadata: {
      apiName: "engagedVendors",
      displayName: "engagedVendors",
      pluralDisplayName: "engagedVendors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventVendor,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVenueBookingCarriesSafetyFlag = defineLink({
  apiName: "venueBookingCarriesSafetyFlag",
  one: {
    object: objVenueBooking,
    metadata: {
      apiName: "safetyFlags",
      displayName: "safetyFlags",
      pluralDisplayName: "safetyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrowdSafetyFlag,
    metadata: {
      apiName: "parentVenueBooking",
      displayName: "parentVenueBooking",
      pluralDisplayName: "parentVenueBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventHasLogisticsSchedule = defineLink({
  apiName: "eventHasLogisticsSchedule",
  one: {
    object: objConventionEvent,
    metadata: {
      apiName: "logisticsSchedules",
      displayName: "logisticsSchedules",
      pluralDisplayName: "logisticsSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsSchedule,
    metadata: {
      apiName: "parentEvent",
      displayName: "parentEvent",
      pluralDisplayName: "parentEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterConventionEvent = defineCreateObjectAction({
  objectType: objConventionEvent,
  apiName: "register-convention-event",
  displayName: "Register Convention Event",
  description: "Creates a new convention event record with initial planning status and ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmVenueBooking = defineCreateObjectAction({
  objectType: objVenueBooking,
  apiName: "confirm-venue-booking",
  displayName: "Confirm Venue Booking",
  description: "Transitions a venue booking from pending to confirmed status and locks the occupancy limit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    venueName: reqStr(),
    venueAddress: reqStr(),
    maxOccupancy: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCrowdSafetyConcern = defineCreateObjectAction({
  objectType: objCrowdSafetyFlag,
  apiName: "flag-crowd-safety-concern",
  displayName: "Flag Crowd Safety Concern",
  description: "Raises a crowd-safety flag when occupancy ratio exceeds configured thresholds for the linked venue booking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagLevel: reqStr(),
    occupancyRatio: reqDbl(),
    egressPlanStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOnboardEventVendor = defineCreateObjectAction({
  objectType: objEventVendor,
  apiName: "onboard-event-vendor",
  displayName: "Onboard Event Vendor",
  description: "Registers a new vendor and initiates contract execution workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    serviceCategory: reqStr(),
    contractValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLogisticsPhase = defineCreateObjectAction({
  objectType: objLogisticsSchedule,
  apiName: "update-logistics-phase",
  displayName: "Update Logistics Phase",
  description: "Advances the logistics schedule to the next operational phase and updates completion status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schedulePhase: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
