import { NextResponse } from "next/server";
import { eq, or, desc } from "drizzle-orm";
import { db, weatherStations, stationUserAccess } from "@repo/db";
import { createStationSchema } from "@repo/validation";
import { requireAuth } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const { user } = auth;
    const isAdmin = user.roles.includes("admin");

    const stationsList = isAdmin
      ? await db
          .select()
          .from(weatherStations)
          .orderBy(desc(weatherStations.createdAt))
      : await db
          .selectDistinct({
            stationId: weatherStations.stationId,
            name: weatherStations.name,
            description: weatherStations.description,
            stationKind: weatherStations.stationKind,
            visibility: weatherStations.visibility,
            latitude: weatherStations.latitude,
            longitude: weatherStations.longitude,
            locationLabel: weatherStations.locationLabel,
            status: weatherStations.status,
            mqttTopic: weatherStations.mqttTopic,
            lastSeenAt: weatherStations.lastSeenAt,
            createdAt: weatherStations.createdAt,
            updatedAt: weatherStations.updatedAt,
            ownerUserId: weatherStations.ownerUserId,
          })
          .from(weatherStations)
          .leftJoin(
            stationUserAccess,
            eq(weatherStations.stationId, stationUserAccess.stationId)
          )
          .where(
            or(
              eq(weatherStations.ownerUserId, user.userId),
              eq(stationUserAccess.userId, user.userId),
              eq(weatherStations.visibility, "public")
            )
          )
          .orderBy(desc(weatherStations.createdAt));

    return NextResponse.json({ stations: stationsList }, { status: 200 });
  } catch (error) {
    console.error("[STATIONS_GET_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la récupération des stations." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const body = await request.json();
    const parsedData = createStationSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données de la station sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { latitude, longitude, mqttTopic, ...rest } = parsedData.data;

    if (mqttTopic) {
      const [existingTopic] = await db
        .select({ stationId: weatherStations.stationId })
        .from(weatherStations)
        .where(eq(weatherStations.mqttTopic, mqttTopic))
        .limit(1);

      if (existingTopic) {
        return NextResponse.json(
          { error: "Ce topic MQTT est déjà attribué à une autre station." },
          { status: 409 }
        );
      }
    }

    const [createdStation] = await db
      .insert(weatherStations)
      .values({
        ...rest,
        mqttTopic: mqttTopic ?? null,
        latitude: latitude !== undefined && latitude !== null ? latitude.toString() : null,
        longitude: longitude !== undefined && longitude !== null ? longitude.toString() : null,
        ownerUserId: auth.user.userId,
      })
      .returning();

    return NextResponse.json(
      {
        message: "Station météo créée avec succès.",
        station: createdStation,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[STATIONS_POST_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de la création de la station." },
      { status: 500 }
    );
  }
}