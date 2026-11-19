import { NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import {
  db,
  alertRules,
  weatherStations,
  stationUserAccess,
  measurementTypes,
} from "@repo/db";
import { createAlertRuleSchema } from "@repo/validation";
import { requireAuth } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const rules = await db
      .select({
        alertRuleId: alertRules.alertRuleId,
        alertKind: alertRules.alertKind,
        comparisonOperator: alertRules.comparisonOperator,
        thresholdValue: alertRules.thresholdValue,
        isEnabled: alertRules.isEnabled,
        createdAt: alertRules.createdAt,
        stationId: weatherStations.stationId,
        stationName: weatherStations.name,
        measurementTypeId: measurementTypes.measurementTypeId,
        measurementCode: measurementTypes.code,
        measurementName: measurementTypes.name,
        measurementUnit: measurementTypes.unit,
      })
      .from(alertRules)
      .innerJoin(
        weatherStations,
        eq(alertRules.stationId, weatherStations.stationId)
      )
      .leftJoin(
        measurementTypes,
        eq(alertRules.measurementTypeId, measurementTypes.measurementTypeId)
      )
      .where(eq(alertRules.userId, auth.user.userId))
      .orderBy(desc(alertRules.createdAt));

    return NextResponse.json({ rules }, { status: 200 });
  } catch (error) {
    console.error("[ALERT_RULES_GET_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la récupération des règles d'alertes.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const body = await request.json();
    const parsedData = createAlertRuleSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données de la règle d'alerte sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      stationId,
      alertKind,
      measurementTypeId,
      comparisonOperator,
      thresholdValue,
      isEnabled,
    } = parsedData.data;

    // Verify station exists and user has access to it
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
          { error: "Accès refusé à cette station météo." },
          { status: 403 }
        );
      }
    }

    if (measurementTypeId !== undefined && measurementTypeId !== null) {
      const [existingType] = await db
        .select({ measurementTypeId: measurementTypes.measurementTypeId })
        .from(measurementTypes)
        .where(eq(measurementTypes.measurementTypeId, measurementTypeId))
        .limit(1);

      if (!existingType) {
        return NextResponse.json(
          { error: "Type de mesure introuvable." },
          { status: 404 }
        );
      }
    }

    const [createdRule] = await db
      .insert(alertRules)
      .values({
        stationId,
        userId: auth.user.userId,
        alertKind,
        measurementTypeId: measurementTypeId ?? null,
        comparisonOperator: comparisonOperator ?? null,
        thresholdValue: thresholdValue ?? null,
        isEnabled,
      })
      .returning();

    return NextResponse.json(
      {
        message: "Règle d'alerte créée avec succès.",
        rule: createdRule,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[ALERT_RULES_POST_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur interne est survenue lors de la création de la règle d'alerte.",
      },
      { status: 500 }
    );
  }
}