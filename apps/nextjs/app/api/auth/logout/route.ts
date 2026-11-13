import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db, users } from "@repo/db";
import { verifySessionToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    // Extract token from Bearer header (Expo) or HttpOnly cookie (Next.js)
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    const cookieStore = await cookies();
    const cookieToken = cookieStore.get("session_token")?.value;

    const token = bearerToken ?? cookieToken;

    if (token) {
      const session = await verifySessionToken(token);

      if (session) {
        // Invalidate session in DB
        await db
          .update(users)
          .set({
            encryptedSessionToken: null,
            expiresAt: null,
          })
          .where(eq(users.userId, session.userId));
      }
    }

    const response = NextResponse.json(
      { message: "Déconnexion réussie." },
      { status: 200 }
    );

    // Clear HttpOnly cookie for web clients
    response.cookies.set("session_token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: new Date(0),
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("[AUTH_LOGOUT_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de la déconnexion." },
      { status: 500 }
    );
  }
}