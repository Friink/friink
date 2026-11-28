import { config } from "../config";
import { senderAddress } from "./aliases";

export type TransactionalEmailType =
  | "welcome"
  | "verification"
  | "otp"
  | "password-reset"
  | "security-alert";

type EmailInput = {
  to: string;
  type: TransactionalEmailType;
  subject: string;
  html: string;
};

export type OtpEmailPurpose = "sign-in" | "email-verification";

function escapeHtml(value: string): string {
  return value.replace(/[&<>'\"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character] ?? character);
}

function senderName(type: TransactionalEmailType): string {
  return type === "welcome" ? "Friink" : "Friink Auth";
}

export async function sendTransactionalEmail(input: EmailInput): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.emailApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${senderName(input.type)} <${senderAddress(input.type, config.emailDomain)}>`,
      to: [input.to],
      subject: input.subject,
      html: input.html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Email provider rejected the message: ${response.status} ${detail}`);
  }
}

export function otpSubject(purpose: OtpEmailPurpose): string {
  return purpose === "sign-in" ? "Your Friink sign-in code" : "Verify your Friink email";
}

export function otpEmail(otp: string, purpose: OtpEmailPurpose = "sign-in"): string {
  const action = purpose === "sign-in" ? "sign in to Friink" : "verify your email and continue creating your Friink account";
  const minutes = Math.max(1, Math.round(config.otpExpiresInSeconds / 60));
  return `<p>Hi,</p><p>Use this code to ${action}:</p><p><strong>${escapeHtml(otp)}</strong></p><p>This code expires in ${minutes} minutes.</p><p>If you didn’t request this, you can safely ignore this email.</p><p>— Friink Auth</p>`;
}

export function passwordResetEmail(url: string): string {
  return `<p>We received a request to reset your Friink password.</p><p><a href="${escapeHtml(url)}">Reset your password</a></p><p>This link expires soon. If you didn’t request a password reset, you can safely ignore this email.</p><p>— Friink Auth</p>`;
}

export function welcomeEmail(name: string): string {
  return `<p>Welcome to Friink, ${escapeHtml(name)}.</p><p>Your account is ready to use.</p><p>— Friink</p>`;
}
