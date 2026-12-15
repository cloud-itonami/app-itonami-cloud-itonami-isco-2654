export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2654" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-265-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.videoproductionstudio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2654" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Video Production Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an ISCO-08 2654 video production practice where a robot performs physical camera and lighting work under actor proposals and a Video Production Governor gates actions, with studio-owned t" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/video-production-studio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionSession": "sessionId",
  "FootageAsset": "assetId",
  "RobotOperator": "robotId",
  "GovernorPolicy": "policyId",
  "DeliveryRecord": "deliveryId",
  "ActorProposal": "proposalId"
} as const;
export const ACTION_BINDINGS = {
  "approve-footage-rights": {
    "objectType": "FootageAsset",
    "primaryKey": "assetId"
  },
  "calibrate-robot-operator": {
    "objectType": "RobotOperator",
    "primaryKey": "robotId"
  },
  "submit-actor-proposal": {
    "objectType": "ActorProposal",
    "primaryKey": "proposalId"
  },
  "finalize-delivery-record": {
    "objectType": "DeliveryRecord",
    "primaryKey": "deliveryId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
