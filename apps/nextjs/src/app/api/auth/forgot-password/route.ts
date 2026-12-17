import { NextResponse } from "next/server";
import { and, eq, isNull } from "drizzle-orm";
import { db, passwordResetTokens, users } from "@repo/db";
import { forgotPasswordSchema } from "@repo/validation";
import { generatePasswordResetToken } from "@/lib/auth";
import { sendPasswordResetEmail } from "@/lib/mail";

const RESET_TOKEN_TTL_MINUTES = 60;
const GENERIC_SUCCESS_MESSAGE =
  "Si un compte correspond à cette adresse email, un lien de réinitialisation a été envoyé.";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = forgotPasswordSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données fournies sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email } = parsedData.data;

    const [user] = await db
      .select({
        userId: users.userId,
        email: users.email,
        firstName: users.firstName,
        isActive: users.isActive,
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user || !user.isActive) {
      return NextResponse.json(
        { message: GENERIC_SUCCESS_MESSAGE },
        { status: 200 }
      );
    }

    const { rawToken, tokenHash } = generatePasswordResetToken();
    const now = new Date();
    const expiresAt = new Date(
      now.getTime() + RESET_TOKEN_TTL_MINUTES * 60 * 1000
    );

    await db.transaction(async (tx) => {
      // Invalidate any previous unused reset tokens for this user
      await tx
        .update(passwordResetTokens)
        .set({ usedAt: now })
        .where(
          and(
            eq(passwordResetTokens.userId, user.userId),
            isNull(passwordResetTokens.usedAt)
          )
        );

      await tx.insert(passwordResetTokens).values({
        userId: user.userId,
        tokenHash,
        expiresAt,
      });
    });

    const origin = new URL(request.url).origin;
    const resetUrl = `${origin}/forgot-password?token=${encodeURIComponent(rawToken)}`;

    await sendPasswordResetEmail({
      to: user.email,
      firstName: user.firstName,
      resetUrl,
      expiresInMinutes: RESET_TOKEN_TTL_MINUTES,
    });

    return NextResponse.json(
      { message: GENERIC_SUCCESS_MESSAGE },
      { status: 200 }
    );
  } catch (error) {
    console.error("[AUTH_FORGOT_PASSWORD_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur interne est survenue lors de la demande de réinitialisation.",
      },
      { status: 500 }
    );
  }
}
