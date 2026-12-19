"use server";

import { revalidatePath } from "next/cache";

import { getOpportunityCopy } from "@/lib/opportunities/content";
import { opportunityKinds, signalKinds } from "@/lib/opportunities/types";
import { isSectionId, type Locale, type SectionId } from "@/lib/content";
import { normalizeInterests } from "@/lib/auth/constants";
import { hasSupabasePublicEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type OpportunityActionState = {
  error?: string;
  message?: string;
};

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function locale(formData: FormData): Locale {
  return text(formData, "locale") === "ar" ? "ar" : "en";
}

function actionError(localeValue: Locale, kind: "invalid" | "generic" | "migration" | "auth") {
  const copy = getOpportunityCopy(localeValue);
  return kind === "invalid"
    ? copy.status.invalid
    : kind === "migration"
      ? copy.status.migrationMissing
      : kind === "auth"
        ? copy.status.signInRequired
        : copy.status.generic;
}

async function getAuthContext(localeValue: Locale) {
  if (!hasSupabasePublicEnv()) {
    return { error: actionError(localeValue, "migration") as string };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      return { error: actionError(localeValue, "auth") as string };
    }

    return { supabase, user: data.user };
  } catch {
    return { error: actionError(localeValue, "generic") as string };
  }
}

function validSection(value: string): value is SectionId {
  return isSectionId(value);
}

function validOpportunityKind(value: string): boolean {
  return opportunityKinds.includes(value as (typeof opportunityKinds)[number]);
}

function validSignalKind(value: string): boolean {
  return signalKinds.includes(value as (typeof signalKinds)[number]);
}

function validHttpUrl(value: string): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function revalidateOpportunityPaths(section: string) {
  if (!isSectionId(section)) return;
  revalidatePath(`/${section}`);
  revalidatePath(`/ar/${section}`);
  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
}

export async function submitOpportunity(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const section = text(formData, "section");
  const recordKind = text(formData, "recordKind");
  const title = text(formData, "title");
  const summary = text(formData, "summary");
  const description = text(formData, "description");
  const locationName = text(formData, "locationName");
  const sourceUrl = text(formData, "sourceUrl");
  const sourceLabel = text(formData, "sourceLabel");
  const topics = normalizeInterests(text(formData, "topics"));

  if (
    !validSection(section) ||
    !validOpportunityKind(recordKind) ||
    title.length < 3 ||
    title.length > 160 ||
    summary.length < 1 ||
    summary.length > 500 ||
    description.length > 4000 ||
    locationName.length > 160 ||
    sourceLabel.length > 160 ||
    !validHttpUrl(sourceUrl) ||
    topics.length > 12
  ) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { data: opportunity, error } = await context.supabase
    .from("opportunities")
    .insert({
      section_slug: section,
      record_kind: recordKind,
      title,
      summary,
      description: description || null,
      location_name: locationName || null,
      source_url: sourceUrl || null,
      source_label: sourceLabel || null,
      created_by: context.user.id,
      owner_user_id: context.user.id,
      status: "pending_review",
      visibility: "public",
    })
    .select("id")
    .single();

  if (error || !opportunity) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  if (topics.length > 0) {
    const { error: topicError } = await context.supabase.from("opportunity_topics").insert(
      topics.map((topic_slug) => ({ opportunity_id: opportunity.id, topic_slug })),
    );

    if (topicError) {
      await context.supabase.from("opportunities").delete().eq("id", opportunity.id);
      return { error: topicError.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
    }
  }

  revalidateOpportunityPaths(section);
  return { message: copy.status.submitted };
}

export async function submitDemandSignal(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const section = text(formData, "section");
  const signalKind = text(formData, "signalKind");
  const title = text(formData, "title");
  const body = text(formData, "body");
  const consentToContact = formData.get("consentToContact") === "on";

  if (
    !validSection(section) ||
    !validSignalKind(signalKind) ||
    title.length < 3 ||
    title.length > 160 ||
    body.length < 1 ||
    body.length > 4000
  ) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { error } = await context.supabase.from("demand_signals").insert({
    created_by: context.user.id,
    section_slug: section,
    signal_kind: signalKind,
    title,
    body,
    consent_to_contact: consentToContact,
    status: "pending_review",
  });

  if (error) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidateOpportunityPaths(section);
  return { message: copy.status.submitted };
}

export async function saveOpportunity(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const opportunityId = text(formData, "opportunityId");
  if (!opportunityId) return { error: actionError(localeValue, "invalid") };

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { error } = await context.supabase.from("saved_opportunities").insert({
    user_id: context.user.id,
    opportunity_id: opportunityId,
  });

  if (error && error.code !== "23505") {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
  return { message: copy.status.saved };
}

export async function removeSavedOpportunity(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const opportunityId = text(formData, "opportunityId");
  if (!opportunityId) return { error: actionError(localeValue, "invalid") };

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { error } = await context.supabase
    .from("saved_opportunities")
    .delete()
    .eq("user_id", context.user.id)
    .eq("opportunity_id", opportunityId);

  if (error) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
  return { message: copy.status.removed };
}

export async function requestConnection(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const opportunityId = text(formData, "opportunityId");
  const message = text(formData, "message");

  if (!opportunityId || message.length > 2000) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { data: opportunity, error: opportunityError } = await context.supabase
    .from("opportunities")
    .select("owner_user_id, record_origin")
    .eq("id", opportunityId)
    .maybeSingle();

  if (opportunityError || !opportunity || opportunity.owner_user_id === context.user.id) {
    return { error: copy.status.generic };
  }

  if (opportunity.record_origin === "external_resource") {
    return { error: copy.status.externalConnection };
  }

  const { error } = await context.supabase.from("connections").insert({
    opportunity_id: opportunityId,
    requester_id: context.user.id,
    recipient_id: opportunity.owner_user_id,
    message: message || null,
    status: "pending",
  });

  if (error) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
  return { message: copy.status.connectionSent };
}

export async function respondToConnection(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const connectionId = text(formData, "connectionId");
  const status = text(formData, "status");

  if (!connectionId || !["accepted", "declined", "cancelled"].includes(status)) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { data: updatedConnection, error } = await context.supabase
    .from("connections")
    .update({ status })
    .eq("id", connectionId)
    .select("id")
    .maybeSingle();

  if (error || !updatedConnection) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
  return { message: copy.status.connectionUpdated };
}

export async function createOutcome(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const connectionId = text(formData, "connectionId");
  const summary = text(formData, "summary");

  if (!connectionId || summary.length < 1 || summary.length > 2000) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { data: connection, error: connectionError } = await context.supabase
    .from("connections")
    .select("opportunity_id, requester_id, recipient_id, status")
    .eq("id", connectionId)
    .maybeSingle();

  if (
    connectionError ||
    !connection ||
    connection.status !== "accepted" ||
    ![connection.requester_id, connection.recipient_id].includes(context.user.id)
  ) {
    return { error: copy.status.generic };
  }

  const beneficiaryUserId =
    connection.requester_id === context.user.id
      ? connection.recipient_id
      : connection.requester_id;
  const { error } = await context.supabase.from("outcomes").insert({
    opportunity_id: connection.opportunity_id,
    connection_id: connectionId,
    initiated_by: context.user.id,
    beneficiary_user_id: beneficiaryUserId,
    status: "proposed",
    summary,
  });

  if (error) {
    return { error: error.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
  return { message: copy.status.outcomeUpdated };
}

export async function updateOutcome(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const outcomeId = text(formData, "outcomeId");
  const status = text(formData, "status");
  const completionNotes = text(formData, "completionNotes");

  if (
    !outcomeId ||
    !["in_progress", "awaiting_confirmation", "cancelled", "confirmed", "disputed"].includes(status) ||
    completionNotes.length > 4000
  ) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const update =
    status === "confirmed"
      ? {
          status,
          completion_notes: completionNotes || null,
          confirmed_by: context.user.id,
          confirmed_at: new Date().toISOString(),
        }
      : status === "disputed"
        ? { status, completion_notes: completionNotes || null }
        : { status, completion_notes: completionNotes || null };
  const { data: updatedOutcome, error } = await context.supabase
    .from("outcomes")
    .update(update)
    .eq("id", outcomeId)
    .select("id")
    .maybeSingle();

  if (error || !updatedOutcome) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/workspace");
  revalidatePath("/ar/workspace");
  return { message: copy.status.outcomeUpdated };
}

export async function moderateOpportunity(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const opportunityId = text(formData, "opportunityId");
  const status = text(formData, "status");
  const sourceUrl = text(formData, "sourceUrl");
  const sourceLabel = text(formData, "sourceLabel");

  if (
    !opportunityId ||
    !["published", "archived"].includes(status) ||
    (status === "published" && (!validHttpUrl(sourceUrl) || !sourceUrl || !sourceLabel))
  ) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { data: moderator, error: moderatorError } = await context.supabase.rpc("is_moderator");
  if (moderatorError || !moderator) {
    return { error: copy.status.moderatorRequired };
  }

  const { data: updatedOpportunity, error } = await context.supabase
    .from("opportunities")
    .update({
      status,
      source_url: status === "published" ? sourceUrl : sourceUrl || null,
      source_label: status === "published" ? sourceLabel : sourceLabel || null,
      verified_at: status === "published" ? new Date().toISOString() : null,
      verified_by: status === "published" ? context.user.id : null,
    })
    .eq("id", opportunityId)
    .select("id")
    .maybeSingle();

  if (error || !updatedOpportunity) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/moderation");
  revalidatePath("/ar/moderation");
  revalidatePath("/");
  revalidatePath("/ar");
  return { message: status === "published" ? copy.status.published : copy.status.archived };
}

export async function moderateDemandSignal(
  _previousState: OpportunityActionState,
  formData: FormData,
): Promise<OpportunityActionState> {
  const localeValue = locale(formData);
  const copy = getOpportunityCopy(localeValue);
  const signalId = text(formData, "signalId");
  const status = text(formData, "status");

  if (!signalId || !["published", "archived"].includes(status)) {
    return { error: actionError(localeValue, "invalid") };
  }

  const context = await getAuthContext(localeValue);
  if ("error" in context) return { error: context.error };

  const { data: moderator, error: moderatorError } = await context.supabase.rpc("is_moderator");
  if (moderatorError || !moderator) {
    return { error: copy.status.moderatorRequired };
  }

  const { data: updatedSignal, error } = await context.supabase
    .from("demand_signals")
    .update({ status })
    .eq("id", signalId)
    .select("id")
    .maybeSingle();

  if (error || !updatedSignal) {
    return { error: error?.code === "42P01" ? actionError(localeValue, "migration") : copy.status.generic };
  }

  revalidatePath("/moderation");
  revalidatePath("/ar/moderation");
  return { message: status === "published" ? copy.status.published : copy.status.archived };
}
