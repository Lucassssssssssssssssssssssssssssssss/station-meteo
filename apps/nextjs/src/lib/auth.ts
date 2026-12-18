import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { and, eq, isNull } from "drizzle-orm";
import { db, users, roles, userRoles, emailVerificationCodes } from "@repo/db";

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

export function hashPasswordResetToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

export function generatePasswordResetToken(): {
  rawToken: string;
  tokenHash: string;
} {
  const rawToken = randomBytes(32).toString("hex");
  return {
    rawToken,
    tokenHash: hashPasswordResetToken(rawToken),
  };
}

const VERIFICATION_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const VERIFICATION_CODE_LENGTH = 6;
export const EMAIL_VERIFICATION_TTL_MINUTES = 15;

export function hashEmailVerificationCode(rawCode: string): string {
  const normalized = rawCode.trim().toUpperCase();
  return createHash("sha256").update(normalized).digest("hex");
}

export function verifyEmailVerificationCodeHash(
  rawCode: string,
  expectedHash: string
): boolean {
  const actualBuf = Buffer.from(hashEmailVerificationCode(rawCode), "hex");
  const expectedBuf = Buffer.from(expectedHash, "hex");
  if (actualBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(actualBuf, expectedBuf);
}

/**
 * Generates a random 6-character verification code containing at least one letter and one digit.
 */
export function generateEmailVerificationCode(): {
  code: string;
  codeHash: string;
} {
  while (true) {
    let code = "";
    for (let i = 0; i < VERIFICATION_CODE_LENGTH; i++) {
      const idx = randomInt(VERIFICATION_CODE_ALPHABET.length);
      code += VERIFICATION_CODE_ALPHABET[idx];
    }

    if (/[A-Z]/.test(code) && /[0-9]/.test(code)) {
      return {
        code,
        codeHash: hashEmailVerificationCode(code),
      };
    }
  }
}

type DbExecutor = Pick<typeof db, "update" | "insert">;

/**
 * Invalidates previous unused verification codes and stores a new hashed code in the database.
 */
export async function createEmailVerificationCodeRecord(
  executor: DbExecutor,
  userId: number,
  ttlMinutes: number = EMAIL_VERIFICATION_TTL_MINUTES
): Promise<{ code: string; expiresAt: Date }> {
  const { code, codeHash } = generateEmailVerificationCode();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + ttlMinutes * 60 * 1000);

  await executor
    .update(emailVerificationCodes)
    .set({ usedAt: now })
    .where(
      and(
        eq(emailVerificationCodes.userId, userId),
        isNull(emailVerificationCodes.usedAt)
      )
    );

  await executor.insert(emailVerificationCodes).values({
    userId,
    codeHash,
    expiresAt,
  });

  return { code, expiresAt };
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
  emailVerifiedAt: Date | null;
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
      emailVerifiedAt: users.emailVerifiedAt,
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
    emailVerifiedAt: userRow.emailVerifiedAt,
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