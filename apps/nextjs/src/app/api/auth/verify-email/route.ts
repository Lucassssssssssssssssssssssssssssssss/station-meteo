import { NextResponse } from "next/server";
import { and, desc, eq, gt, isNull } from "drizzle-orm";
import { db, emailVerificationCodes, users } from "@repo/db";
import { verifyEmailSchema } from "@repo/validation";
import { verifyEmailVerificationCodeHash } from "@/lib/auth";

const MAX_VERIFICATION_ATTEMPTS = 5;
const INVALID_CODE_MESSAGE = "Code de vérification invalide ou expiré.";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = verifyEmailSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données fournies sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email, code } = parsedData.data;

    const [user] = await db
      .select({
        userId: users.userId,
        isActive: users.isActive,
        emailVerifiedAt: users.emailVerifiedAt,
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user || !user.isActive) {
      return NextResponse.json({ error: INVALID_CODE_MESSAGE }, { status: 400 });
    }

    if (user.emailVerifiedAt) {
      return NextResponse.json(
        {
          message: "Cette adresse email est déjà vérifiée.",
          alreadyVerified: true,
        },
        { status: 200 }
      );
    }

    const now = new Date();

    const [activeCode] = await db
      .select({
        verificationCodeId: emailVerificationCodes.verificationCodeId,
        codeHash: emailVerificationCodes.codeHash,
        attempts: emailVerificationCodes.attempts,
      })
      .from(emailVerificationCodes)
      .where(
        and(
          eq(emailVerificationCodes.userId, user.userId),
          isNull(emailVerificationCodes.usedAt),
          gt(emailVerificationCodes.expiresAt, now)
        )
      )
      .orderBy(desc(emailVerificationCodes.createdAt))
      .limit(1);

    if (!activeCode) {
      return NextResponse.json({ error: INVALID_CODE_MESSAGE }, { status: 400 });
    }

    if (activeCode.attempts >= MAX_VERIFICATION_ATTEMPTS) {
      await db
        .update(emailVerificationCodes)
        .set({ usedAt: now })
        .where(
          eq(
            emailVerificationCodes.verificationCodeId,
            activeCode.verificationCodeId
          )
        );

      return NextResponse.json(
        {
          error:
            "Trop de tentatives. Veuillez demander un nouveau code de vérification.",
        },
        { status: 400 }
      );
    }

    const isCodeValid = verifyEmailVerificationCodeHash(code, activeCode.codeHash);
    if (!isCodeValid) {
      const nextAttempts = activeCode.attempts + 1;
      await db
        .update(emailVerificationCodes)
        .set({
          attempts: nextAttempts,
          usedAt: nextAttempts >= MAX_VERIFICATION_ATTEMPTS ? now : null,
        })
        .where(
          eq(
            emailVerificationCodes.verificationCodeId,
            activeCode.verificationCodeId
          )
        );

      return NextResponse.json({ error: INVALID_CODE_MESSAGE }, { status: 400 });
    }

    const verified = await db.transaction(async (tx) => {
      const [consumedCode] = await tx
        .update(emailVerificationCodes)
        .set({ usedAt: now })
        .where(
          and(
            eq(
              emailVerificationCodes.verificationCodeId,
              activeCode.verificationCodeId
            ),
            isNull(emailVerificationCodes.usedAt)
          )
        )
        .returning({
          verificationCodeId: emailVerificationCodes.verificationCodeId,
        });

      if (!consumedCode) {
        return false;
      }

      await tx
        .update(users)
        .set({ emailVerifiedAt: now })
        .where(eq(users.userId, user.userId));

      return true;
    });

    if (!verified) {
      return NextResponse.json({ error: INVALID_CODE_MESSAGE }, { status: 400 });
    }

    return NextResponse.json(
      { message: "Adresse email vérifiée avec succès." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[AUTH_VERIFY_EMAIL_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur interne est survenue lors de la vérification de l'adresse email.",
      },
      { status: 500 }
    );
  }
}
