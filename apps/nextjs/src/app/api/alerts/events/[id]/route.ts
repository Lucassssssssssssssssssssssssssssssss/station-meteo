import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, alertEvents } from "@repo/db";
import { updateAlertEventSchema } from "@repo/validation";
import { requireAuth } from "@/lib/auth";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function parseEventId(rawId: string): number | null {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const { id } = await context.params;
    const alertEventId = parseEventId(id);

    if (!alertEventId) {
      return NextResponse.json(
        { error: "L'identifiant de l'événement d'alerte est invalide." },
        { status: 400 }
      );
    }

    const [existingEvent] = await db
      .select()
      .from(alertEvents)
      .where(eq(alertEvents.alertEventId, alertEventId))
      .limit(1);

    if (!existingEvent) {
      return NextResponse.json(
        { error: "Événement d'alerte introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    if (!isAdmin && existingEvent.userId !== auth.user.userId) {
      return NextResponse.json(
        { error: "Vous n'êtes pas autorisé à modifier cet événement d'alerte." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsedData = updateAlertEventSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données de mise à jour sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const now = new Date();
    const { acknowledged, resolved } = parsedData.data;

    const [updatedEvent] = await db
      .update(alertEvents)
      .set({
        ...(acknowledged !== undefined
          ? { acknowledgedAt: acknowledged ? now : null }
          : {}),
        ...(resolved !== undefined ? { resolvedAt: resolved ? now : null } : {}),
      })
      .where(eq(alertEvents.alertEventId, alertEventId))
      .returning();

    return NextResponse.json(
      {
        message: "Événement d'alerte mis à jour avec succès.",
        event: updatedEvent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[ALERT_EVENT_PATCH_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la mise à jour de l'événement d'alerte.",
      },
      { status: 500 }
    );
  }
}