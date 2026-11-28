"use client";

import { FormEvent, useEffect, useState } from "react";
import { AuthBrand, AuthField, AuthInput, AuthScreen } from "@/components/auth/auth-entry";

export default function StartPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [isAddAccount, setIsAddAccount] = useState(false);
  const [returnTo, setReturnTo] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsAddAccount(params.get("intent") === "add-account");
    setReturnTo(params.get("returnTo"));
  }, []);

  async function continueWithEmail(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const next = new URL("/login", window.location.origin);
      next.searchParams.set("email", email.trim().toLowerCase());
      const returnTo = new URLSearchParams(window.location.search).get("returnTo");
      const intent = new URLSearchParams(window.location.search).get("intent");
      if (returnTo) next.searchParams.set("returnTo", returnTo);
      if (intent) next.searchParams.set("intent", intent);
      window.location.assign(next.toString());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to continue.");
    } finally {
      setBusy(false);
    }
  }

  const signupHref = new URL("/signup", typeof window === "undefined" ? "http://localhost" : window.location.origin);
  if (isAddAccount) signupHref.searchParams.set("intent", "add-account");
  if (returnTo) signupHref.searchParams.set("returnTo", returnTo);

  return <AuthScreen>
    <form className="login-form" onSubmit={continueWithEmail} aria-live="polite">
      <AuthBrand />
      <div className="login-step-copy"><p>{isAddAccount ? "Add another account." : "Start here."}</p><span>{isAddAccount ? "Your current account will stay signed in." : "Enter your email to sign in, or choose sign up for a new account."}</span></div>
      <AuthField label="Email address"><AuthInput id="email" type="email" autoComplete="email" placeholder="Email" required value={email} onChange={(event) => setEmail(event.target.value)} /></AuthField>
      <div className="signup-actions signup-actions-single"><button className="button-primary login-submit" disabled={busy}>{busy ? "Continuing…" : "Continue"}</button></div>
      <nav className="auth-entry-links" aria-label="Account access options"><a href="/forgot-password">Forgot password?</a><a href={signupHref.toString()}>Sign up</a></nav>
      {message && <p className="login-error" role="alert">{message}</p>}
    </form>
  </AuthScreen>;
}
