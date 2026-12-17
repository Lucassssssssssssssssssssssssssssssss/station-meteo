import { Resend } from "resend";

/**
 * TODO: Replace with sender address on Resend
 * (e.g., "Station Météo <noreply@your-domain.com>").
 */
export const MAIL_FROM = "Station Météo <noreply@votre-domaine.fr>";

let resendClient: Resend | null = null;

function getResendClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY environment variable.");
  }

  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }

  return resendClient;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEmailLayout({
  title,
  heading,
  subtitle,
  bodyHtml,
}: {
  title: string;
  heading: string;
  subtitle: string;
  bodyHtml: string;
}): string {
  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Nunito:wght@700&display=swap" rel="stylesheet" />
  </head>
  <body style="margin:0;padding:0;background-color:#d7e8e7;font-family:'Geist',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#142039;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#d7e8e7;padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;background-color:#ebf4fc;border:1px solid #ffffff;border-radius:32px;overflow:hidden;box-shadow:0 16px 40px rgba(27,65,110,0.14);">
            <tr>
              <td align="center" style="padding:36px 32px 20px;">
                <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 auto 18px;">
                  <tr>
                    <td align="center" valign="middle" style="width:56px;height:56px;background-color:#ffffff;border:1px solid #e2edf8;border-radius:16px;box-shadow:0 2px 6px rgba(0,0,0,0.04);font-family:'Nunito',sans-serif;font-size:20px;font-weight:700;color:#087cff;">
                      SM
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 6px;font-family:'Nunito','Geist',sans-serif;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#087cff;">
                  Station Météo
                </p>
                <h1 style="margin:0;font-family:'Nunito','Geist',sans-serif;font-size:22px;font-weight:700;letter-spacing:-0.02em;color:#142039;">
                  ${escapeHtml(heading)}
                </h1>
                <p style="margin:6px 0 0;font-size:13px;line-height:1.5;color:#718198;">
                  ${escapeHtml(subtitle)}
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#ffffff;border-radius:20px;padding:24px;border:1px solid #e3eef9;">
                  <tr>
                    <td>
                      ${bodyHtml}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:0 32px 28px;font-size:12px;line-height:1.5;color:#718198;">
                Cet email a été envoyé automatiquement par Station Météo. Merci de ne pas y répondre.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  from?: string;
}

/**
 * Sends a transactional email via Resend and throws an explicit error on failure.
 */
export async function sendEmail({
  to,
  subject,
  html,
  text,
  from = MAIL_FROM,
}: SendEmailOptions): Promise<{ id: string }> {
  const resend = getResendClient();
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
    text,
  });

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to send email via Resend.");
  }

  return { id: data.id };
}

export interface SendEmailVerificationCodeOptions {
  to: string;
  firstName: string;
  code: string;
  expiresInMinutes: number;
}

/**
 * Sends an email containing the 6-character code to verify the user's email address.
 */
export async function sendEmailVerificationCodeEmail({
  to,
  firstName,
  code,
  expiresInMinutes,
}: SendEmailVerificationCodeOptions): Promise<{ id: string }> {
  const safeFirstName = escapeHtml(firstName);
  const safeCode = escapeHtml(code);

  const html = renderEmailLayout({
    title: "Vérification de votre adresse email",
    heading: "Vérifiez votre adresse email",
    subtitle: "Confirmez votre inscription à Station Météo.",
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#142039;">
        Bonjour <strong>${safeFirstName}</strong>,
      </p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#142039;">
        Saisissez le code ci-dessous pour attester que cette adresse email vous appartient :
      </p>
      <div style="margin:0 0 20px;padding:16px 20px;background-color:#e9f1f8;border:2px solid #087cff;border-radius:14px;text-align:center;">
        <span style="font-family:'Courier New',Courier,monospace;font-size:28px;font-weight:700;letter-spacing:8px;color:#142039;">${safeCode}</span>
      </div>
      <p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#718198;">
        Ce code est valable pendant <strong style="color:#142039;">${expiresInMinutes} minutes</strong> et ne peut être utilisé qu'une seule fois.
      </p>
      <p style="margin:0;font-size:13px;line-height:1.5;color:#718198;">
        Si vous n'avez pas créé de compte sur Station Météo, vous pouvez ignorer cet email.
      </p>
    `,
  });

  const text = [
    `Bonjour ${firstName},`,
    "",
    "Saisissez le code ci-dessous pour attester que cette adresse email vous appartient :",
    "",
    code,
    "",
    `Ce code est valable pendant ${expiresInMinutes} minutes et ne peut être utilisé qu'une seule fois.`,
    "Si vous n'avez pas créé de compte sur Station Météo, vous pouvez ignorer cet email.",
  ].join("\n");

  return sendEmail({
    to,
    subject: "Votre code de vérification - Station Météo",
    html,
    text,
  });
}

export interface SendPasswordResetEmailOptions {
  to: string;
  firstName: string;
  resetUrl: string;
  expiresInMinutes: number;
}

/**
 * Sends an email containing the secure password reset link.
 */
export async function sendPasswordResetEmail({
  to,
  firstName,
  resetUrl,
  expiresInMinutes,
}: SendPasswordResetEmailOptions): Promise<{ id: string }> {
  const safeFirstName = escapeHtml(firstName);
  const safeResetUrl = escapeHtml(resetUrl);

  const html = renderEmailLayout({
    title: "Réinitialisation de votre mot de passe",
    heading: "Mot de passe oublié",
    subtitle: "Vous avez demandé à réinitialiser votre mot de passe.",
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#142039;">
        Bonjour <strong>${safeFirstName}</strong>,
      </p>
      <p style="margin:0 0 22px;font-size:14px;line-height:1.6;color:#142039;">
        Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe sur <strong>Station Météo</strong> :
      </p>
      <p style="margin:0 0 22px;text-align:center;">
        <a href="${safeResetUrl}" style="display:inline-block;width:100%;box-sizing:border-box;padding:14px 16px;background-color:#087cff;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;border-radius:16px;box-shadow:0 4px 16px rgba(8,124,255,0.35);">
          Réinitialiser mon mot de passe
        </a>
      </p>
      <p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#718198;">
        Ce lien expirera dans <strong style="color:#142039;">${expiresInMinutes} minutes</strong> et ne peut être utilisé qu'une seule fois.
      </p>
      <p style="margin:0;font-size:13px;line-height:1.5;color:#718198;">
        Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email en toute sécurité.
      </p>
    `,
  });

  const text = [
    `Bonjour ${firstName},`,
    "",
    "Vous avez demandé la réinitialisation de votre mot de passe sur Station Météo.",
    `Cliquez sur le lien suivant pour choisir un nouveau mot de passe (valable ${expiresInMinutes} minutes) :`,
    resetUrl,
    "",
    "Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email en toute sécurité.",
  ].join("\n");

  return sendEmail({
    to,
    subject: "Réinitialisation de votre mot de passe - Station Météo",
    html,
    text,
  });
}
