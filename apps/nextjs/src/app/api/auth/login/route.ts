import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, users, roles, userRoles } from "@repo/db";
import { loginSchema } from "@repo/validation";
import { verifyPassword, createSessionToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = loginSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données fournies sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email, password } = parsedData.data;

    // Fetch user by email
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "Ce compte a été désactivé. Veuillez contacter un administrateur." },
        { status: 403 }
      );
    }

    const isPasswordValid = await verifyPassword(password, user.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Email ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    if (!user.emailVerifiedAt) {
      return NextResponse.json(
        {
          error:
            "Veuillez vérifier votre adresse email avec le code reçu avant de vous connecter.",
          code: "EMAIL_NOT_VERIFIED",
        },
        { status: 403 }
      );
    }

    // Fetch user roles
    const userRoleRecords = await db
      .select({ roleName: roles.name })
      .from(userRoles)
      .innerJoin(roles, eq(userRoles.roleId, roles.roleId))
      .where(eq(userRoles.userId, user.userId));

    const roleNames = userRoleRecords.map((r) => r.roleName);

    // Generate JWT session token
    const token = await createSessionToken({
      userId: user.userId,
      email: user.email,
      roles: roleNames,
    });

    const now = new Date();
    const expiresAt = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days in milliseconds (days * hours * minutes * seconds * ms)

    // Update user connection metadata and session state in DB
    await db
      .update(users)
      .set({
        lastConnectionAt: now,
        encryptedSessionToken: token,
        expiresAt,
      })
      .where(eq(users.userId, user.userId));

    const response = NextResponse.json(
      {
        message: "Connexion réussie.",
        token, // Used by Expo mobile app
        user: {
          userId: user.userId,
          email: user.email,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          roles: roleNames,
        },
      },
      { status: 200 }
    );

    // Set HttpOnly cookie for Next.js web app
    response.cookies.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      expires: expiresAt,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("[AUTH_LOGIN_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de la connexion." },
      { status: 500 }
    );
  }
}