"use client";

import { useState, type FormEvent } from "react";
import { CloudSun, Eye, EyeOff } from "lucide-react";

export interface LoginCardProps {
  onSubmit?: (credentials: { email: string; password: string }) => void;
  onForgotPassword?: () => void;
  onRegister?: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
}

/**
 * Shared authentication card for the web login screen.
 */
export default function LoginCard({
  onSubmit,
  onForgotPassword,
  onRegister,
  isLoading = false,
  errorMessage = null,
}: LoginCardProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.({ email: email.trim(), password });
  };

  return (
    <article className="login-card" aria-labelledby="login-card-title">
      {/* Top weather app icon badge */}
      <div className="login-card-badge" aria-hidden="true">
        <CloudSun size={24} strokeWidth={2.2} />
      </div>

      {/* Header text */}
      <header className="login-card-header">
        <h1 id="login-card-title">Connexion</h1>
        <p>Connectez-vous à votre compte pour accéder à vos stations.</p>
      </header>

      {/* Login form */}
      <form onSubmit={handleSubmit} className="login-card-form">
        {/* Email field */}
        <div className="login-field">
          <label htmlFor="login-email">Adresse e-mail</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            className="login-input"
          />
        </div>

        {/* Password field */}
        <div className="login-field">
          <label htmlFor="login-password">Mot de passe</label>
          <div className="login-input-wrapper">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="login-input login-input--password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
              className="login-password-toggle"
            >
              {showPassword ? (
                <EyeOff size={18} strokeWidth={2} />
              ) : (
                <Eye size={18} strokeWidth={2} />
              )}
            </button>
          </div>

          <div className="login-forgot-row">
            <button
              type="button"
              onClick={onForgotPassword}
              className="login-link-btn"
            >
              Mot de passe oublié ?
            </button>
          </div>
        </div>

        {/* Optional UI error banner */}
        {errorMessage ? (
          <p className="login-error-banner">{errorMessage}</p>
        ) : null}

        {/* Primary submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className="login-submit-btn"
        >
          {isLoading ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      {/* Bottom registration link */}
      <footer className="login-card-footer">
        Vous n&apos;avez pas encore de compte ?{" "}
        <button
          type="button"
          onClick={onRegister}
          className="login-link-btn login-link-btn--bold"
        >
          S&apos;inscrire
        </button>
      </footer>
    </article>
  );
}