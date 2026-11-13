import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const auth = await requireAuth(request);
    if (auth.response) {
      return auth.response;
    }

    return NextResponse.json({ user: auth.user }, { status: 200 });
  } catch (error) {
    console.error("[AUTH_ME_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de la vérification de la session." },
      { status: 500 }
    );
  }
}