import { NextResponse } from "next/server";
import { and, eq, ne } from "drizzle-orm";
import {
  db,
  weatherStations,
  stationSensors,
  stationUserAccess,
} from "@repo/db";
import { updateStationSchema } from "@repo/validation";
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
      .select()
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
          { error: "Accès refusé à cette station météo." },
          { status: 403 }
        );
      }
    }

    const sensors = await db
      .select()
      .from(stationSensors)
      .where(eq(stationSensors.stationId, stationId));

    return NextResponse.json(
      {
        station: {
          ...station,
          sensors,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[STATION_GET_BY_ID_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la récupération de la station." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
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

    const [existingStation] = await db
      .select()
      .from(weatherStations)
      .where(eq(weatherStations.stationId, stationId))
      .limit(1);

    if (!existingStation) {
      return NextResponse.json(
        { error: "Station météo introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    const isOwner = existingStation.ownerUserId === auth.user.userId;

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        { error: "Vous n'êtes pas autorisé à modifier cette station." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsedData = updateStationSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données de mise à jour sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { latitude, longitude, mqttTopic, ...rest } = parsedData.data;

    if (mqttTopic !== undefined && mqttTopic !== null) {
      const [conflictingStation] = await db
        .select({ stationId: weatherStations.stationId })
        .from(weatherStations)
        .where(
          and(
            eq(weatherStations.mqttTopic, mqttTopic),
            ne(weatherStations.stationId, stationId)
          )
        )
        .limit(1);

      if (conflictingStation) {
        return NextResponse.json(
          { error: "Ce topic MQTT est déjà attribué à une autre station." },
          { status: 409 }
        );
      }
    }

    const [updatedStation] = await db
      .update(weatherStations)
      .set({
        ...rest,
        ...(mqttTopic !== undefined ? { mqttTopic } : {}),
        ...(latitude !== undefined
          ? { latitude: latitude !== null ? latitude.toString() : null }
          : {}),
        ...(longitude !== undefined
          ? { longitude: longitude !== null ? longitude.toString() : null }
          : {}),
      })
      .where(eq(weatherStations.stationId, stationId))
      .returning();

    return NextResponse.json(
      {
        message: "Station météo mise à jour avec succès.",
        station: updatedStation,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[STATION_PATCH_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la mise à jour de la station." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, context: RouteContext) {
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

    const [existingStation] = await db
      .select({
        stationId: weatherStations.stationId,
        ownerUserId: weatherStations.ownerUserId,
      })
      .from(weatherStations)
      .where(eq(weatherStations.stationId, stationId))
      .limit(1);

    if (!existingStation) {
      return NextResponse.json(
        { error: "Station météo introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    const isOwner = existingStation.ownerUserId === auth.user.userId;

    if (!isAdmin && !isOwner) {
      return NextResponse.json(
        { error: "Vous n'êtes pas autorisé à supprimer cette station." },
        { status: 403 }
      );
    }

    await db
      .delete(weatherStations)
      .where(eq(weatherStations.stationId, stationId));

    return NextResponse.json(
      { message: "Station météo supprimée avec succès." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[STATION_DELETE_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la suppression de la station." },
      { status: 500 }
    );
  }
}