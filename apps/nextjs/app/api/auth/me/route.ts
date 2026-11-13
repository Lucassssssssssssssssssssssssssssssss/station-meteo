import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db, users, roles, userRoles } from "@repo/db";
import { verifySessionToken } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    // Extract token from Bearer header (Expo) or HttpOnly cookie (Next.js)
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    const cookieStore = await cookies();
    const cookieToken = cookieStore.get("session_token")?.value;

    const token = bearerToken ?? cookieToken;

    if (!token) {
      return NextResponse.json(
        { error: "Non authentifié. Aucun jeton de session fourni." },
        { status: 401 }
      );
    }

    const session = await verifySessionToken(token);
    if (!session) {
      return NextResponse.json(
        { error: "Session invalide ou expirée." },
        { status: 401 }
      );
    }

    // Fetch current user state from DB to ensure session wasn't revoked
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.userId, session.userId))
      .limit(1);

    if (!user || user.encryptedSessionToken !== token) {
      return NextResponse.json(
        { error: "Session révoquée ou invalide." },
        { status: 401 }
      );
    }

    if (user.expiresAt && user.expiresAt < new Date()) {
      return NextResponse.json(
        { error: "Votre session a expiré. Veuillez vous reconnecter." },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "Ce compte a été désactivé." },
        { status: 403 }
      );
    }

    // Fetch up-to-date user roles
    const userRoleRecords = await db
      .select({ roleName: roles.name })
      .from(userRoles)
      .innerJoin(roles, eq(userRoles.roleId, roles.roleId))
      .where(eq(userRoles.userId, user.userId));

    const roleNames = userRoleRecords.map((r) => r.roleName);

    return NextResponse.json(
      {
        user: {
          userId: user.userId,
          email: user.email,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          isActive: user.isActive,
          lastConnectionAt: user.lastConnectionAt,
          roles: roleNames,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[AUTH_ME_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de la vérification de la session." },
      { status: 500 }
    );
  }
}