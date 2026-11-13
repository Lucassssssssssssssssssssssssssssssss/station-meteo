import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, alertRules, measurementTypes } from "@repo/db";
import { updateAlertRuleSchema } from "@repo/validation";
import { requireAuth } from "@/lib/auth";

interface RouteContext {
  params: Promise<{ id: string }>;
}

function parseRuleId(rawId: string): number | null {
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
    const alertRuleId = parseRuleId(id);

    if (!alertRuleId) {
      return NextResponse.json(
        { error: "L'identifiant de la règle d'alerte est invalide." },
        { status: 400 }
      );
    }

    const [existingRule] = await db
      .select()
      .from(alertRules)
      .where(eq(alertRules.alertRuleId, alertRuleId))
      .limit(1);

    if (!existingRule) {
      return NextResponse.json(
        { error: "Règle d'alerte introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    if (!isAdmin && existingRule.userId !== auth.user.userId) {
      return NextResponse.json(
        { error: "Vous n'êtes pas autorisé à modifier cette règle d'alerte." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsedData = updateAlertRuleSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données de mise à jour sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (
      parsedData.data.measurementTypeId !== undefined &&
      parsedData.data.measurementTypeId !== null
    ) {
      const [existingType] = await db
        .select({ measurementTypeId: measurementTypes.measurementTypeId })
        .from(measurementTypes)
        .where(
          eq(measurementTypes.measurementTypeId, parsedData.data.measurementTypeId)
        )
        .limit(1);

      if (!existingType) {
        return NextResponse.json(
          { error: "Type de mesure introuvable." },
          { status: 404 }
        );
      }
    }

    const [updatedRule] = await db
      .update(alertRules)
      .set(parsedData.data)
      .where(eq(alertRules.alertRuleId, alertRuleId))
      .returning();

    return NextResponse.json(
      {
        message: "Règle d'alerte mise à jour avec succès.",
        rule: updatedRule,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[ALERT_RULE_PATCH_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la mise à jour de la règle d'alerte.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const { id } = await context.params;
    const alertRuleId = parseRuleId(id);

    if (!alertRuleId) {
      return NextResponse.json(
        { error: "L'identifiant de la règle d'alerte est invalide." },
        { status: 400 }
      );
    }

    const [existingRule] = await db
      .select({
        alertRuleId: alertRules.alertRuleId,
        userId: alertRules.userId,
      })
      .from(alertRules)
      .where(eq(alertRules.alertRuleId, alertRuleId))
      .limit(1);

    if (!existingRule) {
      return NextResponse.json(
        { error: "Règle d'alerte introuvable." },
        { status: 404 }
      );
    }

    const isAdmin = auth.user.roles.includes("admin");
    if (!isAdmin && existingRule.userId !== auth.user.userId) {
      return NextResponse.json(
        { error: "Vous n'êtes pas autorisé à supprimer cette règle d'alerte." },
        { status: 403 }
      );
    }

    await db
      .delete(alertRules)
      .where(eq(alertRules.alertRuleId, alertRuleId));

    return NextResponse.json(
      { message: "Règle d'alerte supprimée avec succès." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[ALERT_RULE_DELETE_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la suppression de la règle d'alerte.",
      },
      { status: 500 }
    );
  }
}