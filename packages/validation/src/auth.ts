import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Adresse email invalide").max(255),
  username: z
    .string()
    .min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères")
    .max(50, "50 caractères maximum")
    .regex(/^[a-zA-Z0-9_-]+$/, "Caractères alphanumériques, _ et - uniquement"),
  firstName: z.string().min(1, "Prénom requis").max(50),
  lastName: z.string().min(1, "Nom requis").max(50),
  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

export const loginSchema = z.object({
  email: z.string().email("Adresse email invalide"),
  password: z.string().min(1, "Mot de passe requis"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Adresse email invalide").max(255),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "Jeton de réinitialisation requis"),
  newPassword: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

export const verifyEmailSchema = z.object({
  email: z.string().email("Adresse email invalide").max(255),
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(
      /^[A-Z0-9]{6}$/,
      "Le code de vérification doit contenir exactement 6 caractères alphanumériques"
    ),
});

export const resendVerificationCodeSchema = z.object({
  email: z.string().email("Adresse email invalide").max(255),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type ResendVerificationCodeInput = z.infer<
  typeof resendVerificationCodeSchema
>;