import type { SectionId } from "@/lib/content";

export const opportunityKinds = [
  "listing",
  "resource",
  "activity",
  "collaboration",
] as const;
export type OpportunityKind = (typeof opportunityKinds)[number];

export const opportunityOrigins = ["external_resource", "user_submitted"] as const;
export type OpportunityOrigin = (typeof opportunityOrigins)[number];

export const availabilityTypes = ["ongoing", "seasonal", "historical", "time_bounded"] as const;
export type AvailabilityType = (typeof availabilityTypes)[number];

export const signalKinds = [
  "interest",
  "need",
  "offer",
  "experience",
  "feedback",
] as const;
export type SignalKind = (typeof signalKinds)[number];

export const connectionStatuses = [
  "pending",
  "accepted",
  "declined",
  "cancelled",
] as const;
export type ConnectionStatus = (typeof connectionStatuses)[number];

export const outcomeStatuses = [
  "proposed",
  "in_progress",
  "awaiting_confirmation",
  "confirmed",
  "disputed",
  "cancelled",
] as const;
export type OutcomeStatus = (typeof outcomeStatuses)[number];

export type PublicOpportunity = {
  id: string;
  sectionSlug: SectionId;
  recordKind: OpportunityKind;
  recordOrigin: OpportunityOrigin;
  availabilityType: AvailabilityType;
  title: string;
  summary: string;
  description: string | null;
  titleAr: string | null;
  summaryAr: string | null;
  descriptionAr: string | null;
  locationName: string | null;
  sourceUrl: string;
  sourceLabel: string;
  verifiedAt: string;
  deadlineAt: string | null;
  deliverables: string | null;
  acceptanceCriteria: string | null;
  createdAt: string;
  saved: boolean;
};

export type OpportunityFeed = {
  configured: boolean;
  ready: boolean;
  items: PublicOpportunity[];
};

export type DemandSummary = {
  sectionSlug: SectionId;
  signalKind: SignalKind;
  count: number;
};

export type WorkspaceOpportunity = PublicOpportunity;

export type WorkspaceDemand = {
  id: string;
  sectionSlug: SectionId;
  signalKind: SignalKind;
  title: string;
  body: string;
  consentToContact: boolean;
  status: "draft" | "pending_review" | "published" | "archived";
  createdAt: string;
};

export type WorkspaceSubmission = {
  id: string;
  sectionSlug: SectionId;
  recordKind: OpportunityKind;
  title: string;
  summary: string;
  description: string | null;
  status: "draft" | "pending_review" | "published" | "archived" | "completed";
  createdAt: string;
};

export type WorkspaceConnection = {
  id: string;
  opportunityId: string;
  opportunityTitle: string | null;
  opportunitySection: SectionId | null;
  status: ConnectionStatus;
  message: string | null;
  createdAt: string;
  isRequester: boolean;
};

export type WorkspaceOutcome = {
  id: string;
  opportunityId: string;
  connectionId: string;
  opportunityTitle: string | null;
  status: OutcomeStatus;
  summary: string;
  completionNotes: string | null;
  beneficiaryUserId: string;
  initiatedBy: string;
  createdAt: string;
};

export type WorkspaceData = {
  configured: boolean;
  ready: boolean;
  authenticated: boolean;
  userId: string | null;
  email: string | null;
  displayName: string | null;
  categories: string[];
  interests: string[];
  saved: WorkspaceOpportunity[];
  recommendations: Array<WorkspaceOpportunity & { reason: string; matchType: "personalized" | "discovery" }>;
  demandSummary: DemandSummary[];
  demands: WorkspaceDemand[];
  submissions: WorkspaceSubmission[];
  connections: WorkspaceConnection[];
  outcomes: WorkspaceOutcome[];
};

export type ModerationOpportunity = {
  id: string;
  sectionSlug: SectionId;
  recordKind: OpportunityKind;
  title: string;
  summary: string;
  description: string | null;
  sourceUrl: string | null;
  sourceLabel: string | null;
  createdAt: string;
};

export type ModerationDemand = {
  id: string;
  sectionSlug: SectionId;
  signalKind: SignalKind;
  title: string;
  body: string;
  consentToContact: boolean;
  createdAt: string;
};

export type ModerationData = {
  configured: boolean;
  ready: boolean;
  authenticated: boolean;
  authorized: boolean;
  opportunities: ModerationOpportunity[];
  demands: ModerationDemand[];
};
