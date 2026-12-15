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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2654 under ADR-2608130100 and ADR-0093.",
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

export const objProductionSession = defineObject({
  apiName: "ProductionSession",
  displayName: "Production Session",
  pluralDisplayName: "Production Sessions",
  description: "A single shooting or recording session managed by the studio, containing timeline, cast, and footage references.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    sessionTitle: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isRemote: bool(),
    durationMinutes: int(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFootageAsset = defineObject({
  apiName: "FootageAsset",
  displayName: "Footage Asset",
  pluralDisplayName: "Footage Assets",
  description: "A recorded media asset (video clip, audio track, or still) owned by the studio with rights tracking.",
  primaryKeyPropertyApiName: "assetId",
  titlePropertyApiName: "assetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assetId: str(),
    assetName: str(),
    fileSizeBytes: int(),
    durationSeconds: dbl(),
    rightsCleared: bool(),
    recordedAt: ts(),
    sessionId: str(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotOperator = defineObject({
  apiName: "RobotOperator",
  displayName: "Robot Operator",
  pluralDisplayName: "Robot Operators",
  description: "A physical robotics unit (camera/gimbal robot, lighting rig) that performs domain work under governor supervision.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    isOperational: bool(),
    lastCalibration: ts(),
    batteryLevelPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule enforced by the Video Production Governor to gate or approve actions.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanSignoff: bool(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRecord = defineObject({
  apiName: "DeliveryRecord",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "A record of a completed deliverable sent to a recipient, tracking version, format, and approval status.",
  primaryKeyPropertyApiName: "deliveryId",
  titlePropertyApiName: "deliveryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deliveryId: str(),
    deliveryVersion: str(),
    outputFormat: str(),
    isApproved: bool(),
    deliveredAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProposal = defineObject({
  apiName: "ActorProposal",
  displayName: "Actor Proposal",
  pluralDisplayName: "Actor Proposals",
  description: "An action proposed by the actor (human or AI agent) for the governor to evaluate and gate.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalDescription: str(),
    proposedAt: ts(),
    isApproved: bool(),
    confidenceScore: dbl(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionContainsFootage = defineLink({
  apiName: "sessionContainsFootage",
  one: {
    object: objProductionSession,
    metadata: {
      apiName: "footageAssets",
      displayName: "footageAssets",
      pluralDisplayName: "footageAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFootageAsset,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkRobotExecutedForSession = defineLink({
  apiName: "robotExecutedForSession",
  one: {
    object: objRobotOperator,
    metadata: {
      apiName: "sessionsExecuted",
      displayName: "sessionsExecuted",
      pluralDisplayName: "sessionsExecuted",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionSession,
    metadata: {
      apiName: "executingRobot",
      displayName: "executingRobot",
      pluralDisplayName: "executingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkGovernorPolicyGatesProposal = defineLink({
  apiName: "governorPolicyGatesProposal",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedProposals",
      displayName: "gatedProposals",
      pluralDisplayName: "gatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProposal,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkSessionProducesDelivery = defineLink({
  apiName: "sessionProducesDelivery",
  one: {
    object: objProductionSession,
    metadata: {
      apiName: "deliveryRecords",
      displayName: "deliveryRecords",
      pluralDisplayName: "deliveryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkProposalReferencesFootage = defineLink({
  apiName: "proposalReferencesFootage",
  one: {
    object: objActorProposal,
    metadata: {
      apiName: "referencedFootage",
      displayName: "referencedFootage",
      pluralDisplayName: "referencedFootage",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFootageAsset,
    metadata: {
      apiName: "referencingProposal",
      displayName: "referencingProposal",
      pluralDisplayName: "referencingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const actionApproveFootageRights = defineCreateObjectAction({
  objectType: objFootageAsset,
  apiName: "approve-footage-rights",
  displayName: "Approve Footage Rights",
  description: "Marks a footage asset as rights-cleared after verifying subject consent documentation.",
  status: "active",
  parameterConfiguration: {
    assetId: reqStr(),
    assetName: reqStr(),
    fileSizeBytes: reqInt(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateRobotOperator = defineCreateObjectAction({
  objectType: objRobotOperator,
  apiName: "calibrate-robot-operator",
  displayName: "Calibrate Robot Operator",
  description: "Records a new calibration timestamp and resets the battery level check for the robot unit.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    isOperational: reqBool(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitActorProposal = defineCreateObjectAction({
  objectType: objActorProposal,
  apiName: "submit-actor-proposal",
  displayName: "Submit Actor Proposal",
  description: "Creates a new actor proposal for governor evaluation against active policies.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalDescription: reqStr(),
    proposedAt: reqTs(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeDeliveryRecord = defineCreateObjectAction({
  objectType: objDeliveryRecord,
  apiName: "finalize-delivery-record",
  displayName: "Finalize Delivery Record",
  description: "Marks a delivery record as approved and stamps the final delivery timestamp.",
  status: "active",
  parameterConfiguration: {
    deliveryId: reqStr(),
    deliveryVersion: reqStr(),
    outputFormat: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governor policy so it begins gating incoming actor proposals.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignoff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
