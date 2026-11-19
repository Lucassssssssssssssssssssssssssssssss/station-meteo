import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db, measurementTypes } from "@repo/db";
import { requireAuth } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) return auth.response;

    const types = await db
      .select()
      .from(measurementTypes)
      .orderBy(asc(measurementTypes.measurementTypeId));

    return NextResponse.json({ measurementTypes: types }, { status: 200 });
  } catch (error) {
    console.error("[MEASUREMENT_TYPES_GET_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de la récupération des types de mesures.",
      },
      { status: 500 }
    );
  }
}