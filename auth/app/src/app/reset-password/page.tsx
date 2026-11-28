"use client";

import { FormEvent, useState } from "react";
import PasswordToggle from "@/components/auth/password-toggle";
import { AuthBrand, AuthField, AuthInput, AuthScreen } from "@/components/auth/auth-entry";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (password !== confirm) { setMessage("Passwords do not match."); return; }
    setBusy(true); setMessage("");
    try {
      const token = new URLSearchParams(window.location.search).get("token");
      if (!token) throw new Error("This reset link is missing or expired.");
      const response = await fetch("/api/auth/reset-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, newPassword: password }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message ?? "Unable to reset your password.");
      setMessage("Your password has been reset. You can now sign in.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to reset your password."); }
    finally { setBusy(false); }
  }

  return <AuthScreen><form className="login-form" onSubmit={submit}>
    <AuthBrand />
    <div className="login-step-copy"><p>Reset your password</p><span>Choose a new password for your Friink account.</span></div>
    <AuthField label="New password" className="password-field"><AuthInput id="password" type={visible ? "text" : "password"} autoComplete="new-password" placeholder="New password" required value={password} onChange={(event) => setPassword(event.target.value)} /><PasswordToggle visible={visible} label={visible ? "Hide password" : "Show password"} onClick={() => setVisible((value) => !value)} /></AuthField>
    <ResetPasswordCriteria value={password} />
    <AuthField label="Confirm password" className="password-field"><AuthInput id="confirm-password" type={visible ? "text" : "password"} autoComplete="new-password" placeholder="Confirm password" required value={confirm} onChange={(event) => setConfirm(event.target.value)} /><PasswordToggle visible={visible} label={visible ? "Hide confirmation password" : "Show confirmation password"} onClick={() => setVisible((value) => !value)} /></AuthField>
    <div className="signup-actions"><a className="button-secondary login-back-button" href="/login">Back</a><button className="button-primary login-submit" disabled={busy}>{busy ? "Please wait…" : "Reset password"}</button></div>
    {message && <p className="login-error" role="alert">{message}</p>}
  </form></AuthScreen>;
}

function ResetPasswordCriteria({ value }: { value: string }) {
  const hasMix = /[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9\s]/.test(value);
  return <ul className="password-criteria" aria-label="Password requirements"><li className={value.length >= 8 ? "met" : ""}>✓ At least 8 characters</li><li className={hasMix ? "met" : ""}>✓ Mix of letters, numbers, and symbols</li><li className={!/\s/.test(value) ? "met" : ""}>✓ No spaces</li></ul>;
}
