import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, users, roles, userRoles } from "@repo/db";

const secretKey = process.env.JWT_SECRET;
if (!secretKey) {
  throw new Error("La variable d'environnement JWT_SECRET est manquante.");
}
const encodedKey = new TextEncoder().encode(secretKey);

export interface SessionPayload {
  userId: number;
  email: string;
  roles: string[];
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(encodedKey);
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export interface AuthenticatedUser {
  userId: number;
  email: string;
  username: string;
  firstName: string | null;
  lastName: string | null;
  isActive: boolean;
  lastConnectionAt: Date | null;
  roles: string[];
}

export async function getAuthenticatedUser(
  request: Request
): Promise<AuthenticatedUser | null> {
  const authHeader = request.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  const cookieStore = await cookies();
  const cookieToken = cookieStore.get("session_token")?.value;

  const token = bearerToken ?? cookieToken;
  if (!token) {
    return null;
  }

  const session = await verifySessionToken(token);
  if (!session) {
    return null;
  }

  const rows = await db
    .select({
      userId: users.userId,
      email: users.email,
      username: users.username,
      firstName: users.firstName,
      lastName: users.lastName,
      isActive: users.isActive,
      lastConnectionAt: users.lastConnectionAt,
      encryptedSessionToken: users.encryptedSessionToken,
      expiresAt: users.expiresAt,
      roleName: roles.name,
    })
    .from(users)
    .leftJoin(userRoles, eq(users.userId, userRoles.userId))
    .leftJoin(roles, eq(userRoles.roleId, roles.roleId))
    .where(eq(users.userId, session.userId));

  const userRow = rows[0];
  if (!userRow || userRow.encryptedSessionToken !== token) {
    return null;
  }

  if (userRow.expiresAt && userRow.expiresAt < new Date()) {
    return null;
  }

  if (!userRow.isActive) {
    return null;
  }

  const roleNames = rows
    .map((row) => row.roleName)
    .filter((name): name is string => name !== null);

  return {
    userId: userRow.userId,
    email: userRow.email,
    username: userRow.username,
    firstName: userRow.firstName,
    lastName: userRow.lastName,
    isActive: userRow.isActive,
    lastConnectionAt: userRow.lastConnectionAt,
    roles: roleNames,
  };
}

type AuthGuardResult =
  | { user: AuthenticatedUser; response?: never }
  | { user?: never; response: NextResponse };

export async function requireAuth(
  request: Request,
  requiredRoles?: string[]
): Promise<AuthGuardResult> {
  const user = await getAuthenticatedUser(request);

  if (!user) {
    return {
      response: NextResponse.json(
        { error: "Authentification requise. Veuillez vous connecter." },
        { status: 401 }
      ),
    };
  }

  if (requiredRoles && requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some((role) =>
      user.roles.includes(role)
    );

    if (!hasRequiredRole) {
      return {
        response: NextResponse.json(
          { error: "Accès refusé. Vous n'avez pas les permissions nécessaires." },
          { status: 403 }
        ),
      };
    }
  }

  return { user };
}