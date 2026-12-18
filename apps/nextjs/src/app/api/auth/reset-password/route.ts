import { NextResponse } from "next/server";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db, passwordResetTokens, users } from "@repo/db";
import { resetPasswordSchema } from "@repo/validation";
import { hashPassword, hashPasswordResetToken } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = resetPasswordSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données fournies sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { token, newPassword } = parsedData.data;
    const tokenHash = hashPasswordResetToken(token);
    const now = new Date();

    const [resetToken] = await db
      .select({
        resetTokenId: passwordResetTokens.resetTokenId,
        userId: passwordResetTokens.userId,
      })
      .from(passwordResetTokens)
      .where(
        and(
          eq(passwordResetTokens.tokenHash, tokenHash),
          isNull(passwordResetTokens.usedAt),
          gt(passwordResetTokens.expiresAt, now)
        )
      )
      .limit(1);

    if (!resetToken) {
      return NextResponse.json(
        { error: "Le lien de réinitialisation est invalide ou a expiré." },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(newPassword);

    const updated = await db.transaction(async (tx) => {
      const [consumedToken] = await tx
        .update(passwordResetTokens)
        .set({ usedAt: now })
        .where(
          and(
            eq(passwordResetTokens.resetTokenId, resetToken.resetTokenId),
            isNull(passwordResetTokens.usedAt)
          )
        )
        .returning({ resetTokenId: passwordResetTokens.resetTokenId });

      if (!consumedToken) {
        return false;
      }

      await tx
        .update(users)
        .set({
          passwordHash,
          encryptedSessionToken: null,
          expiresAt: null,
        })
        .where(eq(users.userId, resetToken.userId));

      return true;
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Le lien de réinitialisation est invalide ou a expiré." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Votre mot de passe a été réinitialisé avec succès." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[AUTH_RESET_PASSWORD_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur interne est survenue lors de la réinitialisation du mot de passe.",
      },
      { status: 500 }
    );
  }
}
