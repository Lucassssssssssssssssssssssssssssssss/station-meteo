import { NextResponse } from "next/server";
import { and, desc, eq, gte, lte, sql } from "drizzle-orm";
import {
  db,
  weatherStations,
  stationUserAccess,
  weatherMeasurements,
  measurementTypes,
} from "@repo/db";
import {
  queryMeasurementsSchema,
  recordMeasurementsSchema,
} from "@repo/validation";
import { requireAuth } from "@/lib/auth";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function parseStationId(rawId: string): number | null {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

export async function GET(request: Request, context: RouteContext) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const { id } = await context.params;
    const stationId = parseStationId(id);

    if (!stationId) {
      return NextResponse.json(
        { error: "L'identifiant de la station est invalide." },
        { status: 400 }
      );
    }

    const [station] = await db
      .select({
        stationId: weatherStations.stationId,
        ownerUserId: weatherStations.ownerUserId,
        visibility: weatherStations.visibility,
      })
      .from(weatherStations)
      .where(eq(weatherStations.stationId, stationId))
      .limit(1);

    if (!station) {
      return NextResponse.json(
        { error: "Station météo introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    const isOwner = station.ownerUserId === auth.user.userId;
    const isPublic = station.visibility === "public";

    if (!isAdmin && !isOwner && !isPublic) {
      const [sharedAccess] = await db
        .select({ userId: stationUserAccess.userId })
        .from(stationUserAccess)
        .where(
          and(
            eq(stationUserAccess.stationId, stationId),
            eq(stationUserAccess.userId, auth.user.userId)
          )
        )
        .limit(1);

      if (!sharedAccess) {
        return NextResponse.json(
          { error: "Accès refusé aux mesures de cette station." },
          { status: 403 }
        );
      }
    }

    const { searchParams } = new URL(request.url);
    const rawQuery = {
      typeId: searchParams.get("typeId") ?? undefined,
      code: searchParams.get("code") ?? undefined,
      from: searchParams.get("from") ?? undefined,
      to: searchParams.get("to") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
    };

    const parsedQuery = queryMeasurementsSchema.safeParse(rawQuery);
    if (!parsedQuery.success) {
      return NextResponse.json(
        {
          error: "Les paramètres de recherche sont invalides.",
          details: parsedQuery.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { typeId, code, from, to, limit } = parsedQuery.data;

    const conditions = [eq(weatherMeasurements.stationId, stationId)];
    if (typeId !== undefined) {
      conditions.push(eq(weatherMeasurements.measurementTypeId, typeId));
    }
    if (code !== undefined) {
      conditions.push(eq(measurementTypes.code, code));
    }
    if (from !== undefined) {
      conditions.push(gte(weatherMeasurements.measuredAt, from));
    }
    if (to !== undefined) {
      conditions.push(lte(weatherMeasurements.measuredAt, to));
    }

    const measurements = await db
      .select({
        measurementId: weatherMeasurements.measurementId,
        measuredAt: weatherMeasurements.measuredAt,
        value: weatherMeasurements.value,
        receivedAt: weatherMeasurements.receivedAt,
        qualityStatus: weatherMeasurements.qualityStatus,
        measurementTypeId: measurementTypes.measurementTypeId,
        typeCode: measurementTypes.code,
        typeName: measurementTypes.name,
        unit: measurementTypes.unit,
      })
      .from(weatherMeasurements)
      .innerJoin(
        measurementTypes,
        eq(weatherMeasurements.measurementTypeId, measurementTypes.measurementTypeId)
      )
      .where(and(...conditions))
      .orderBy(desc(weatherMeasurements.measuredAt))
      .limit(limit);

    return NextResponse.json({ measurements }, { status: 200 });
  } catch (error) {
    console.error("[STATION_MEASUREMENTS_GET_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la récupération des mesures." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const { id } = await context.params;
    const stationId = parseStationId(id);

    if (!stationId) {
      return NextResponse.json(
        { error: "L'identifiant de la station est invalide." },
        { status: 400 }
      );
    }

    const [station] = await db
      .select({
        stationId: weatherStations.stationId,
        ownerUserId: weatherStations.ownerUserId,
      })
      .from(weatherStations)
      .where(eq(weatherStations.stationId, stationId))
      .limit(1);

    if (!station) {
      return NextResponse.json(
        { error: "Station météo introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    const isOwner = station.ownerUserId === auth.user.userId;

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        {
          error:
            "Vous n'êtes pas autorisé à enregistrer des mesures pour cette station.",
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsedBody = recordMeasurementsSchema.safeParse(body);

    if (!parsedBody.success) {
      return NextResponse.json(
        {
          error: "Les données de mesures sont invalides.",
          details: parsedBody.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const valuesToInsert = parsedBody.data.measurements.map((item) => ({
      stationId,
      measurementTypeId: item.measurementTypeId,
      measuredAt: item.measuredAt,
      value: item.value,
      qualityStatus: item.qualityStatus,
    }));

    const latestMeasuredAt = parsedBody.data.measurements.reduce(
      (latest, current) =>
        current.measuredAt > latest ? current.measuredAt : latest,
      parsedBody.data.measurements[0]!.measuredAt
    );

    const inserted = await db.transaction(async (tx) => {
      const records = await tx
        .insert(weatherMeasurements)
        .values(valuesToInsert)
        .onConflictDoUpdate({
          target: [
            weatherMeasurements.stationId,
            weatherMeasurements.measurementTypeId,
            weatherMeasurements.measuredAt,
          ],
          set: {
            value: sql`excluded.value_`,
            qualityStatus: sql`excluded.quality_status`,
            receivedAt: new Date(),
          },
        })
        .returning();

      await tx
        .update(weatherStations)
        .set({ lastSeenAt: latestMeasuredAt })
        .where(eq(weatherStations.stationId, stationId));

      return records;
    });

    return NextResponse.json(
      {
        message: "Mesures enregistrées avec succès.",
        count: inserted.length,
        measurements: inserted,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[STATION_MEASUREMENTS_POST_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur interne est survenue lors de l'enregistrement des mesures.",
      },
      { status: 500 }
    );
  }
}