import type { InputHTMLAttributes, ReactNode } from "react";

type AuthScreenProps = {
  children: ReactNode;
};

type AuthFieldProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

type AuthMessageProps = {
  children: ReactNode;
  error?: boolean;
};

export function AuthScreen({ children }: AuthScreenProps) {
  return <main className="login-screen">{children}</main>;
}

export function AuthBrand({ homeHref = "/", homeLabel = "Friink home" }: { homeHref?: string; homeLabel?: string }) {
  return <>
    <a className="auth-home-link" href={homeHref} aria-label={homeLabel}><img src="/brand/logoBrand.svg" alt="" /></a>
    <div className="brand-lockup brand-lockup-lg" aria-label="Friink"><img className="brand-lockup-wordmark" src="/brand/logoFullBrand.svg" alt="Friink" /></div>
  </>;
}

export function AuthField({ label, className = "", children }: AuthFieldProps) {
  return <label className={`pill-field ${className}`.trim()}><span className="sr-only">{label}</span>{children}</label>;
}

export function AuthInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} />;
}

export function AuthMessage({ children, error = false }: AuthMessageProps) {
  return <p className={`login-error${error ? "" : " auth-message-status"}`} role={error ? "alert" : "status"}>{children}</p>;
}
