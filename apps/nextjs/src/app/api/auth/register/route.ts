import { NextResponse } from "next/server";
import { eq, or } from "drizzle-orm";
import { db, users, roles, userRoles } from "@repo/db";
import { registerSchema } from "@repo/validation";
import {
  EMAIL_VERIFICATION_TTL_MINUTES,
  createEmailVerificationCodeRecord,
  hashPassword,
} from "@/lib/auth";
import { sendEmailVerificationCodeEmail } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedData = registerSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Les données fournies sont invalides.",
          details: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email, username, firstName, lastName, password } = parsedData.data;

    // Check if email or username is already taken
    const existingUsers = await db
      .select({
        email: users.email,
        username: users.username,
      })
      .from(users)
      .where(or(eq(users.email, email), eq(users.username, username)))
      .limit(1);

    if (existingUsers.length > 0) {
      const existing = existingUsers[0];
      const conflictMessage =
        existing.email === email
          ? "Cette adresse email est déjà utilisée."
          : "Ce nom d'utilisateur est déjà pris.";

      return NextResponse.json({ error: conflictMessage }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    // Insert user, assign default role, and issue verification code inside a transaction
    const { createdUser, verificationCode } = await db.transaction(async (tx) => {
      const [newUser] = await tx
        .insert(users)
        .values({
          email,
          username,
          firstName,
          lastName,
          passwordHash,
        })
        .returning({
          userId: users.userId,
          email: users.email,
          username: users.username,
          firstName: users.firstName,
          lastName: users.lastName,
          isActive: users.isActive,
          emailVerifiedAt: users.emailVerifiedAt,
        });

      const [defaultRole] = await tx
        .select({ roleId: roles.roleId })
        .from(roles)
        .where(eq(roles.name, "user"))
        .limit(1);

      if (defaultRole) {
        await tx.insert(userRoles).values({
          userId: newUser.userId,
          roleId: defaultRole.roleId,
        });
      }

      const { code } = await createEmailVerificationCodeRecord(
        tx,
        newUser.userId
      );

      return { createdUser: newUser, verificationCode: code };
    });

    try {
      await sendEmailVerificationCodeEmail({
        to: createdUser.email,
        firstName: createdUser.firstName,
        code: verificationCode,
        expiresInMinutes: EMAIL_VERIFICATION_TTL_MINUTES,
      });
    } catch (mailError) {
      console.error("[AUTH_REGISTER_VERIFICATION_MAIL_ERROR]:", mailError);
      return NextResponse.json(
        {
          error:
            "Votre compte a été créé, mais l'e-mail de vérification n'a pas pu être envoyé. Vérifiez la configuration e-mail puis demandez un nouveau code.",
          requiresEmailVerification: true,
          emailSent: false,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        message:
          "Compte créé avec succès. Un code de vérification a été envoyé à votre adresse email.",
        requiresEmailVerification: true,
        emailSent: true,
        user: createdUser,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[AUTH_REGISTER_ERROR]:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de la création du compte." },
      { status: 500 }
    );
  }
}