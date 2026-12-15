export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8230" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-823-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.conventiontradeshowoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8230" as const;
export const ONTOLOGY_DISPLAY_NAME = "Convention & Trade Show Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for event-planning and venue-booking coordination of large public gatherings under ISIC Rev.5 8230, with crowd-safety and venue-occupancy-limit governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/convention-trade-show-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConventionEvent": "entityId",
  "VenueBooking": "entityId",
  "ExhibitorRecord": "entityId",
  "EventVendor": "entityId",
  "CrowdSafetyFlag": "entityId",
  "LogisticsSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-convention-event": {
    "objectType": "ConventionEvent",
    "primaryKey": "entityId"
  },
  "confirm-venue-booking": {
    "objectType": "VenueBooking",
    "primaryKey": "entityId"
  },
  "flag-crowd-safety-concern": {
    "objectType": "CrowdSafetyFlag",
    "primaryKey": "entityId"
  },
  "onboard-event-vendor": {
    "objectType": "EventVendor",
    "primaryKey": "entityId"
  },
  "update-logistics-phase": {
    "objectType": "LogisticsSchedule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
