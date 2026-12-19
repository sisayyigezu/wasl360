import "server-only";

import { isSectionId, type Locale, type SectionId } from "@/lib/content";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import {
  opportunityKinds,
  signalKinds,
  type DemandSummary,
  type OpportunityFeed,
  type OpportunityKind,
  type OpportunityOrigin,
  opportunityOrigins,
  type AvailabilityType,
  availabilityTypes,
  type PublicOpportunity,
  type SignalKind,
  type WorkspaceConnection,
  type WorkspaceData,
  type WorkspaceDemand,
  type WorkspaceSubmission,
  type WorkspaceOutcome,
  type ModerationData,
  type ModerationDemand,
  type ModerationOpportunity,
} from "@/lib/opportunities/types";

type OpportunityRow = {
  id: string;
  section_slug: string;
  record_kind: string;
  title: string;
  title_ar: string | null;
  summary: string;
  summary_ar: string | null;
  description: string | null;
  description_ar: string | null;
  location_name: string | null;
  source_url: string | null;
  source_label: string | null;
  verified_at: string | null;
  deadline_at: string | null;
  deliverables: string | null;
  acceptance_criteria: string | null;
  record_origin: string;
  availability_type: string;
  created_at: string;
};

type DemandRow = {
  id: string;
  section_slug: string;
  signal_kind: string;
  title: string;
  body: string;
  consent_to_contact: boolean;
  status: WorkspaceDemand["status"];
  created_at: string;
};

type ConnectionRow = {
  id: string;
  opportunity_id: string;
  requester_id: string;
  recipient_id: string;
  status: WorkspaceConnection["status"];
  message: string | null;
  created_at: string;
};

type OutcomeRow = {
  id: string;
  opportunity_id: string;
  connection_id: string;
  initiated_by: string;
  beneficiary_user_id: string;
  status: WorkspaceOutcome["status"];
  summary: string;
  completion_notes: string | null;
  created_at: string;
};

type OpportunityLabelRow = {
  id: string;
  title: string;
  title_ar: string | null;
  section_slug: string;
};

type ModerationOpportunityRow = OpportunityRow & {
  source_url: string | null;
  source_label: string | null;
};

type ModerationDemandRow = {
  id: string;
  section_slug: string;
  signal_kind: string;
  title: string;
  body: string;
  consent_to_contact: boolean;
  created_at: string;
};

const publicOpportunityColumns =
  "id, section_slug, record_kind, title, title_ar, summary, summary_ar, description, description_ar, location_name, source_url, source_label, verified_at, deadline_at, deliverables, acceptance_criteria, record_origin, availability_type, created_at";

function emptyWorkspace(configured: boolean): WorkspaceData {
  return {
    configured,
    ready: false,
    authenticated: false,
    userId: null,
    email: null,
    displayName: null,
    categories: [],
    interests: [],
    saved: [],
    recommendations: [],
    demandSummary: [],
    demands: [],
    submissions: [],
    connections: [],
    outcomes: [],
  };
}

function parseOpportunity(row: OpportunityRow, locale: Locale, saved = false): PublicOpportunity | null {
  if (
    !isSectionId(row.section_slug) ||
    !opportunityKinds.includes(row.record_kind as OpportunityKind) ||
    !row.source_url ||
    !row.source_label ||
    !row.verified_at
  ) {
    return null;
  }

  const recordOrigin = opportunityOrigins.includes(row.record_origin as OpportunityOrigin)
    ? (row.record_origin as OpportunityOrigin)
    : "user_submitted";
  const availabilityType = availabilityTypes.includes(row.availability_type as AvailabilityType)
    ? (row.availability_type as AvailabilityType)
    : "ongoing";
  const isArabic = locale === "ar";

  return {
    id: row.id,
    sectionSlug: row.section_slug,
    recordKind: row.record_kind as OpportunityKind,
    recordOrigin,
    availabilityType,
    title: isArabic ? row.title_ar ?? row.title : row.title,
    summary: isArabic && recordOrigin === "external_resource" ? row.summary_ar ?? "" : row.summary,
    description: isArabic ? row.description_ar ?? null : row.description,
    titleAr: row.title_ar,
    summaryAr: row.summary_ar,
    descriptionAr: row.description_ar,
    locationName: row.location_name,
    sourceUrl: row.source_url,
    sourceLabel: row.source_label,
    verifiedAt: row.verified_at,
    deadlineAt: row.deadline_at,
    deliverables: row.deliverables,
    acceptanceCriteria: row.acceptance_criteria,
    createdAt: row.created_at,
    saved,
  };
}

async function getOpportunityRows(
  section?: SectionId,
): Promise<{ configured: boolean; ready: boolean; rows: OpportunityRow[] }> {
  if (!hasSupabasePublicEnv()) {
    return { configured: false, ready: false, rows: [] };
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("opportunities")
      .select(publicOpportunityColumns)
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(40);

    if (section) {
      query = query.eq("section_slug", section);
    }

    const { data, error } = await query;

    if (error) {
      return { configured: true, ready: false, rows: [] };
    }

    return { configured: true, ready: true, rows: (data ?? []) as OpportunityRow[] };
  } catch {
    return { configured: true, ready: false, rows: [] };
  }
}

export async function getPublishedOpportunities(
  section: SectionId,
  locale: Locale = "en",
): Promise<OpportunityFeed> {
  const result = await getOpportunityRows(section);

  if (!result.configured || !result.ready || result.rows.length === 0) {
    return {
      configured: result.configured,
      ready: result.ready,
      items: [],
    };
  }

  let savedIds = new Set<string>();

  try {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();

    if (userData.user) {
      const { data: savedRows } = await supabase
        .from("saved_opportunities")
        .select("opportunity_id")
        .eq("user_id", userData.user.id)
        .in(
          "opportunity_id",
          result.rows.map((row) => row.id),
        );
      savedIds = new Set(
        ((savedRows ?? []) as Array<{ opportunity_id: string }>).map(
          (row) => row.opportunity_id,
        ),
      );
    }
  } catch {
    // Public discovery remains useful if optional saved-state lookup is unavailable.
  }

  return {
    configured: true,
    ready: true,
    items: result.rows
      .map((row) => parseOpportunity(row, locale, savedIds.has(row.id)))
      .filter((row): row is PublicOpportunity => row !== null),
  };
}

export async function getPublicDemandSummary(): Promise<{
  configured: boolean;
  ready: boolean;
  items: DemandSummary[];
}> {
  if (!hasSupabasePublicEnv()) {
    return { configured: false, ready: false, items: [] };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("get_public_demand_summary");

    if (error) {
      return { configured: true, ready: false, items: [] };
    }

    const items = (data ?? [])
      .map((row: { section_slug: string; signal_kind: string; signal_count: number }) => {
        if (
          !isSectionId(row.section_slug) ||
          !signalKinds.includes(row.signal_kind as SignalKind)
        ) {
          return null;
        }

        return {
          sectionSlug: row.section_slug,
          signalKind: row.signal_kind as SignalKind,
          count: Number(row.signal_count),
        } satisfies DemandSummary;
      })
      .filter((row: DemandSummary | null): row is DemandSummary => row !== null);

    return { configured: true, ready: true, items };
  } catch {
    return { configured: true, ready: false, items: [] };
  }
}

function normalizeTopic(value: string): string {
  const normalized = value.trim().toLowerCase().replace(/[_\s]+/g, "-");
  const synonyms: Record<string, string> = {
    "get-customer": "marketing",
    "get-customers": "marketing",
    "find-customer": "marketing",
    "find-customers": "marketing",
    "local-commerce": "commerce",
    "small-business": "entrepreneurship",
    "business-development": "entrepreneurship",
    "ريادة-الأعمال": "entrepreneurship",
    "التسويق": "marketing",
    "التجارة-المحلية": "commerce",
  };
  return synonyms[normalized] ?? normalized;
}

function topicTokens(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9\u0600-\u06ff]+/)
    .map((token) => token.trim())
    .filter((token) => token.length >= 4);
}

function textTopics(value: string): Set<string> {
  const lower = value.toLowerCase();
  const topics = new Set(topicTokens(value).map(normalizeTopic));
  if (/(get|find) customers?/.test(lower)) topics.add("marketing");
  if (/(local commerce|local products?|small business)/.test(lower)) topics.add("commerce");
  if (/(entrepreneur|business support|business development)/.test(lower)) topics.add("entrepreneurship");
  return topics;
}

function recommendationReason(matches: string[]): string {
  const uniqueMatches = Array.from(new Set(matches)).slice(0, 2);
  return uniqueMatches.length > 0
    ? `Relevant to ${uniqueMatches.join(" and ")}.`
    : "";
}

async function getRecommendations(
  supabase: Awaited<ReturnType<typeof createClient>>,
  interests: string[],
  categories: string[],
  savedIds: string[],
  submittedSignals: DemandRow[],
  locale: Locale,
): Promise<Array<PublicOpportunity & { reason: string; matchType: "personalized" | "discovery" }>> {
  const { data, error } = await supabase
    .from("opportunities")
    .select(publicOpportunityColumns)
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(40);

  if (error) {
    return [];
  }

  const rows = (data ?? []) as OpportunityRow[];
  const opportunities = rows
    .map((row) => parseOpportunity(row, locale, savedIds.includes(row.id)))
    .filter((row): row is PublicOpportunity => row !== null);
  const normalizedInterests = interests.map(normalizeTopic);
  const normalizedCategories = categories.map(normalizeTopic);
  const savedTopicSet = new Set<string>();
  const topicByOpportunity = new Map<string, string[]>();

  if (opportunities.length > 0) {
    const { data: topicRows } = await supabase
      .from("opportunity_topics")
      .select("opportunity_id, topic_slug")
      .in(
        "opportunity_id",
        opportunities.map((opportunity) => opportunity.id),
      );
    ((topicRows ?? []) as Array<{ opportunity_id: string; topic_slug: string }>).forEach((row) => {
      const current = topicByOpportunity.get(row.opportunity_id) ?? [];
      current.push(normalizeTopic(row.topic_slug));
      topicByOpportunity.set(row.opportunity_id, current);
      if (savedIds.includes(row.opportunity_id)) savedTopicSet.add(normalizeTopic(row.topic_slug));
    });
  }

  const signalTokens = submittedSignals.flatMap((signal) => [signal.title, signal.body].flatMap(topicTokens));
  const signalTokenSet = new Set(signalTokens);

  const scored = opportunities
    .map((opportunity) => {
      const text = `${opportunity.title} ${opportunity.summary}`;
      const textTopicSet = textTopics(text);
      const topics = topicByOpportunity.get(opportunity.id) ?? [];
      const matches: string[] = [];
      let score = 0;
      normalizedInterests.forEach((interest) => {
        if (topics.includes(interest) || textTopicSet.has(interest)) {
          score += topics.includes(interest) ? 5 : 2;
          matches.push(`your interest in ${interest}`);
        }
      });
      normalizedCategories.forEach((category) => {
        if (topics.includes(category) || textTopicSet.has(category)) {
          score += topics.includes(category) ? 4 : 1;
          matches.push(`your ${category} profile`);
        }
      });
      topics.forEach((topic) => {
        if (savedTopicSet.has(topic)) {
          score += 4;
          matches.push(`saved topics like ${topic}`);
        }
      });
      topicTokens(`${opportunity.title} ${opportunity.summary}`).forEach((token) => {
        if (signalTokenSet.has(token)) {
          score += 2;
          matches.push(`your submitted ${token} signal`);
        }
      });

      return {
        opportunity,
        score,
        reason: recommendationReason(matches),
      };
    })
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.opportunity.createdAt.localeCompare(a.opportunity.createdAt),
    )
    .slice(0, 6)
    .map(({ opportunity, reason }) => ({ ...opportunity, reason, matchType: "personalized" as const }));

  if (scored.length > 0) return scored;

  const categoryMatch = opportunities.filter((opportunity) => {
    const topics = topicByOpportunity.get(opportunity.id) ?? [];
    const textTopicSet = textTopics(`${opportunity.title} ${opportunity.summary}`);
    return normalizedCategories.some((category) => topics.includes(category) || textTopicSet.has(category));
  });
  return (categoryMatch.length > 0 ? categoryMatch : opportunities.filter((item) => item.recordOrigin === "external_resource"))
    .slice(0, 3)
    .map((opportunity) => ({
      ...opportunity,
      reason: normalizedCategories.length > 0
        ? `Discovery suggestion for your ${normalizedCategories[0]} profile.`
        : "Discovery suggestion from the regional resource library.",
      matchType: "discovery" as const,
    }));
}

export async function getWorkspaceData(locale: Locale = "en"): Promise<WorkspaceData> {
  if (!hasSupabasePublicEnv()) {
    return emptyWorkspace(false);
  }

  try {
    const supabase = await createClient();
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      return { ...emptyWorkspace(true), authenticated: false };
    }

    const userId = userData.user.id;
    const [profileResult, categoryResult, interestResult, savedResult, demandSummaryResult, demandResult, ownOpportunityResult, connectionResult, outcomeResult] =
      await Promise.all([
        supabase
          .from("profiles")
          .select("display_name")
          .eq("id", userId)
          .maybeSingle(),
        supabase
          .from("profile_categories")
          .select("category_slug")
          .eq("profile_id", userId),
        supabase
          .from("profile_interests")
          .select("interest_slug")
          .eq("profile_id", userId),
        supabase
          .from("saved_opportunities")
          .select("opportunity_id")
          .eq("user_id", userId),
        supabase.rpc("get_public_demand_summary"),
        supabase
          .from("demand_signals")
          .select("id, section_slug, signal_kind, title, body, consent_to_contact, status, created_at")
          .eq("created_by", userId)
          .order("created_at", { ascending: false }),
        supabase
          .from("opportunities")
          .select("id, section_slug, record_kind, title, summary, description, status, created_at")
          .eq("created_by", userId)
          .eq("record_origin", "user_submitted")
          .order("created_at", { ascending: false }),
        supabase
          .from("connections")
          .select("id, opportunity_id, requester_id, recipient_id, status, message, created_at")
          .or(`requester_id.eq.${userId},recipient_id.eq.${userId}`)
          .order("created_at", { ascending: false }),
        supabase
          .from("outcomes")
          .select("id, opportunity_id, connection_id, initiated_by, beneficiary_user_id, status, summary, completion_notes, created_at")
          .or(`initiated_by.eq.${userId},beneficiary_user_id.eq.${userId}`)
          .order("created_at", { ascending: false }),
      ]);

    const profile = profileResult.data as { display_name: string | null } | null;
    const interests = ((interestResult.data ?? []) as Array<{ interest_slug: string }>).map(
      (row) => row.interest_slug,
    );
    const demandSummary = ((demandSummaryResult.data ?? []) as Array<{
      section_slug: string;
      signal_kind: string;
      signal_count: number;
    }>)
      .filter(
        (row) =>
          isSectionId(row.section_slug) &&
          signalKinds.includes(row.signal_kind as SignalKind),
      )
      .map(
        (row): DemandSummary => ({
          sectionSlug: row.section_slug as SectionId,
          signalKind: row.signal_kind as SignalKind,
          count: Number(row.signal_count),
        }),
      );
    const savedIds = ((savedResult.data ?? []) as Array<{ opportunity_id: string }>).map(
      (row) => row.opportunity_id,
    );
    let saved: PublicOpportunity[] = [];

    if (savedIds.length > 0) {
      const { data: savedRows } = await supabase
        .from("opportunities")
        .select(publicOpportunityColumns)
        .in("id", savedIds)
        .order("created_at", { ascending: false });
      saved = ((savedRows ?? []) as OpportunityRow[])
        .map((row) => parseOpportunity(row, locale, true))
        .filter((row): row is PublicOpportunity => row !== null);
    }

    const demands = ((demandResult.data ?? []) as DemandRow[])
      .filter(
        (row) =>
          isSectionId(row.section_slug) && signalKinds.includes(row.signal_kind as SignalKind),
      )
      .map(
        (row): WorkspaceDemand => ({
          id: row.id,
          sectionSlug: row.section_slug as SectionId,
          signalKind: row.signal_kind as SignalKind,
          title: row.title,
          body: row.body,
          consentToContact: row.consent_to_contact,
          status: row.status,
          createdAt: row.created_at,
        }),
      );
    const submissions = ((ownOpportunityResult.data ?? []) as Array<{
      id: string;
      section_slug: string;
      record_kind: string;
      title: string;
      summary: string;
      description: string | null;
      status: WorkspaceSubmission["status"];
      created_at: string;
    }>).filter(
      (row) => isSectionId(row.section_slug) && opportunityKinds.includes(row.record_kind as OpportunityKind),
    ).map(
      (row): WorkspaceSubmission => ({
        id: row.id,
        sectionSlug: row.section_slug as SectionId,
        recordKind: row.record_kind as OpportunityKind,
        title: row.title,
        summary: row.summary,
        description: row.description,
        status: row.status,
        createdAt: row.created_at,
      }),
    );
    const connections = ((connectionResult.data ?? []) as ConnectionRow[]).map(
      (row): WorkspaceConnection => ({
        id: row.id,
        opportunityId: row.opportunity_id,
        opportunityTitle: null,
        opportunitySection: null,
        status: row.status,
        message: row.message,
        createdAt: row.created_at,
        isRequester: row.requester_id === userId,
      }),
    );
    const outcomes = ((outcomeResult.data ?? []) as OutcomeRow[]).map(
      (row): WorkspaceOutcome => ({
        id: row.id,
        opportunityId: row.opportunity_id,
        connectionId: row.connection_id,
        opportunityTitle: null,
        initiatedBy: row.initiated_by,
        beneficiaryUserId: row.beneficiary_user_id,
        status: row.status,
        summary: row.summary,
        completionNotes: row.completion_notes,
        createdAt: row.created_at,
      }),
    );
    const relatedOpportunityIds = Array.from(
      new Set([
        ...connections.map((connection) => connection.opportunityId),
        ...outcomes.map((outcome) => outcome.opportunityId),
      ]),
    );
    const opportunityLabels = new Map<string, OpportunityLabelRow>();

    if (relatedOpportunityIds.length > 0) {
      const { data: labelRows } = await supabase
        .from("opportunities")
        .select("id, title, title_ar, section_slug")
        .in("id", relatedOpportunityIds);
      ((labelRows ?? []) as OpportunityLabelRow[]).forEach((row) => {
        opportunityLabels.set(row.id, row);
      });
    }

    connections.forEach((connection) => {
      const label = opportunityLabels.get(connection.opportunityId);
      connection.opportunityTitle = label
        ? locale === "ar"
          ? label.title_ar ?? label.title
          : label.title
        : null;
      connection.opportunitySection = label && isSectionId(label.section_slug) ? label.section_slug : null;
    });
    outcomes.forEach((outcome) => {
      const label = opportunityLabels.get(outcome.opportunityId);
      outcome.opportunityTitle = label
        ? locale === "ar"
          ? label.title_ar ?? label.title
          : label.title
        : null;
    });
    const ready =
      !profileResult.error &&
      !categoryResult.error &&
      !interestResult.error &&
      !savedResult.error &&
      !demandSummaryResult.error &&
      !demandResult.error &&
      !ownOpportunityResult.error &&
      !connectionResult.error &&
      !outcomeResult.error;

    return {
      configured: true,
      ready,
      authenticated: true,
      userId,
      email: userData.user.email ?? null,
      displayName: profile?.display_name ?? null,
      categories: ((categoryResult.data ?? []) as Array<{ category_slug: string }>).map(
        (row) => row.category_slug,
      ),
      interests,
      saved,
      recommendations: await getRecommendations(
        supabase,
        interests,
        ((categoryResult.data ?? []) as Array<{ category_slug: string }>).map((row) => row.category_slug),
        savedIds,
        (demandResult.data ?? []) as DemandRow[],
        locale,
      ),
      demandSummary,
      demands,
      submissions,
      connections,
      outcomes,
    };
  } catch {
    return emptyWorkspace(true);
  }
}

export async function getModerationData(): Promise<ModerationData> {
  if (!hasSupabasePublicEnv()) {
    return {
      configured: false,
      ready: false,
      authenticated: false,
      authorized: false,
      opportunities: [],
      demands: [],
    };
  }

  try {
    const supabase = await createClient();
    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      return {
        configured: true,
        ready: true,
        authenticated: false,
        authorized: false,
        opportunities: [],
        demands: [],
      };
    }

    const { data: moderator, error: moderatorError } = await supabase.rpc("is_moderator");
    if (moderatorError) {
      return {
        configured: true,
        ready: false,
        authenticated: true,
        authorized: false,
        opportunities: [],
        demands: [],
      };
    }

    if (!moderator) {
      return {
        configured: true,
        ready: true,
        authenticated: true,
        authorized: false,
        opportunities: [],
        demands: [],
      };
    }

    const [opportunityResult, demandResult] = await Promise.all([
      supabase
        .from("opportunities")
        .select("id, section_slug, record_kind, title, summary, description, source_url, source_label, verified_at, deadline_at, deliverables, acceptance_criteria, created_at")
        .eq("status", "pending_review")
        .order("created_at", { ascending: true }),
      supabase
        .from("demand_signals")
        .select("id, section_slug, signal_kind, title, body, consent_to_contact, created_at")
        .eq("status", "pending_review")
        .order("created_at", { ascending: true }),
    ]);

    const opportunities = ((opportunityResult.data ?? []) as ModerationOpportunityRow[])
      .filter(
        (row) =>
          isSectionId(row.section_slug) &&
          opportunityKinds.includes(row.record_kind as OpportunityKind),
      )
      .map(
        (row): ModerationOpportunity => ({
          id: row.id,
          sectionSlug: row.section_slug as SectionId,
          recordKind: row.record_kind as OpportunityKind,
          title: row.title,
          summary: row.summary,
          description: row.description,
          sourceUrl: row.source_url,
          sourceLabel: row.source_label,
          createdAt: row.created_at,
        }),
      );
    const demands = ((demandResult.data ?? []) as ModerationDemandRow[])
      .filter(
        (row) =>
          isSectionId(row.section_slug) &&
          signalKinds.includes(row.signal_kind as SignalKind),
      )
      .map(
        (row): ModerationDemand => ({
          id: row.id,
          sectionSlug: row.section_slug as SectionId,
          signalKind: row.signal_kind as SignalKind,
          title: row.title,
          body: row.body,
          consentToContact: row.consent_to_contact,
          createdAt: row.created_at,
        }),
      );

    return {
      configured: true,
      ready: !opportunityResult.error && !demandResult.error,
      authenticated: true,
      authorized: true,
      opportunities,
      demands,
    };
  } catch {
    return {
      configured: true,
      ready: false,
      authenticated: true,
      authorized: false,
      opportunities: [],
      demands: [],
    };
  }
}
