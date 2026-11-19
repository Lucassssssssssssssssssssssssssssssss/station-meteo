import { NextResponse } from "next/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { db, alertEvents, weatherStations } from "@repo/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const { searchParams } = new URL(request.url);
    const unresolvedOnly = searchParams.get("unresolved") === "true";
    const rawStationId = searchParams.get("stationId");

    const conditions = [eq(alertEvents.userId, auth.user.userId)];

    if (unresolvedOnly) {
      conditions.push(isNull(alertEvents.resolvedAt));
    }

    if (rawStationId) {
      const parsedStationId = Number(rawStationId);
      if (!Number.isInteger(parsedStationId) || parsedStationId <= 0) {
        return NextResponse.json(
          { error: "L'identifiant de la station est invalide." },
          { status: 400 }
        );
      }
      conditions.push(eq(alertEvents.stationId, parsedStationId));
    }

    const events = await db
      .select({
        alertEventId: alertEvents.alertEventId,
        eventKind: alertEvents.eventKind,
        message: alertEvents.message,
        triggeredAt: alertEvents.triggeredAt,
        resolvedAt: alertEvents.resolvedAt,
        acknowledgedAt: alertEvents.acknowledgedAt,
        alertRuleId: alertEvents.alertRuleId,
        stationId: weatherStations.stationId,
        stationName: weatherStations.name,
      })
      .from(alertEvents)
      .innerJoin(
        weatherStations,
        eq(alertEvents.stationId, weatherStations.stationId)
      )
      .where(and(...conditions))
      .orderBy(desc(alertEvents.triggeredAt))
      .limit(100);

    return NextResponse.json({ events }, { status: 200 });
  } catch (error) {
    console.error("[ALERT_EVENTS_GET_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la récupération des alertes déclenchées.",
      },
      { status: 500 }
    );
  }
}