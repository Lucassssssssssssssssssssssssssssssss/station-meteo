import { NextResponse } from "next/server";
import { and, desc, eq, isNull } from "drizzle-orm";
import { db, emailVerificationCodes, users } from "@repo/db";
import { resendVerificationCodeSchema } from "@repo/validation";
import {
  EMAIL_VERIFICATION_TTL_MINUTES,
  createEmailVerificationCodeRecord,
} from "@/lib/auth";
import { sendEmailVerificationCodeEmail } from "@/lib/mail";

const RESEND_COOLDOWN_SECONDS = 60;
const GENERIC_SUCCESS_MESSAGE =
  "Si un compte en attente de vérification correspond à cette adresse email, un nouveau code a été envoyé.";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = resendVerificationCodeSchema.safeParse(body);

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
        emailVerifiedAt: users.emailVerifiedAt,
      })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user || !user.isActive || user.emailVerifiedAt) {
      return NextResponse.json(
        { message: GENERIC_SUCCESS_MESSAGE },
        { status: 200 }
      );
    }

    const [latestCode] = await db
      .select({ createdAt: emailVerificationCodes.createdAt })
      .from(emailVerificationCodes)
      .where(
        and(
          eq(emailVerificationCodes.userId, user.userId),
          isNull(emailVerificationCodes.usedAt)
        )
      )
      .orderBy(desc(emailVerificationCodes.createdAt))
      .limit(1);

    if (
      latestCode &&
      Date.now() - latestCode.createdAt.getTime() <
        RESEND_COOLDOWN_SECONDS * 1000
    ) {
      return NextResponse.json(
        {
          error:
            "Veuillez patienter une minute avant de demander un nouveau code.",
        },
        { status: 429 }
      );
    }

    const { code } = await db.transaction((tx) =>
      createEmailVerificationCodeRecord(tx, user.userId)
    );

    await sendEmailVerificationCodeEmail({
      to: user.email,
      firstName: user.firstName,
      code,
      expiresInMinutes: EMAIL_VERIFICATION_TTL_MINUTES,
    });

    return NextResponse.json(
      { message: GENERIC_SUCCESS_MESSAGE },
      { status: 200 }
    );
  } catch (error) {
    console.error("[AUTH_RESEND_VERIFICATION_ERROR]:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur interne est survenue lors de l'envoi du code de vérification.",
      },
      { status: 500 }
    );
  }
}
