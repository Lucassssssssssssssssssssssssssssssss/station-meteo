"use client";

import { useState, type FormEvent } from "react";
import { CloudSun, Eye, EyeOff } from "lucide-react";

export interface RegisterCardProps {
  onSubmit?: (data: {
    email: string;
    lastName: string;
    firstName: string;
    password: string;
  }) => void;
  onForgotPassword?: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
}

/**
 * Shared registration card for the web sign-up screen.
 */
export default function RegisterCard({
  onSubmit,
  onForgotPassword,
  isLoading = false,
  errorMessage = null,
}: RegisterCardProps) {
  const [email, setEmail] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.({
      email: email.trim(),
      lastName: lastName.trim(),
      firstName: firstName.trim(),
      password,
    });
  };

  return (
    <article className="register-card" aria-labelledby="register-card-title">
      {/* Top weather app icon badge */}
      <div className="register-card-badge" aria-hidden="true">
        <CloudSun size={24} strokeWidth={2.2} />
      </div>

      {/* Header text */}
      <header className="register-card-header">
        <h1 id="register-card-title">Inscription</h1>
        <p>Inscrivez-vous pour accéder à vos stations.</p>
      </header>

      {/* Registration form */}
      <form onSubmit={handleSubmit} className="register-card-form">
        {/* Email field */}
        <div className="register-field">
          <label htmlFor="register-email">Adresse e-mail</label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            className="register-input"
          />
        </div>

        {/* Last name field */}
        <div className="register-field">
          <label htmlFor="register-last-name">Nom</label>
          <input
            id="register-last-name"
            type="text"
            autoComplete="family-name"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Dupont"
            className="register-input"
          />
        </div>

        {/* First name field */}
        <div className="register-field">
          <label htmlFor="register-first-name">Prénom</label>
          <input
            id="register-first-name"
            type="text"
            autoComplete="given-name"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Thomas"
            className="register-input"
          />
        </div>

        {/* Password field */}
        <div className="register-field">
          <label htmlFor="register-password">Mot de passe</label>
          <div className="register-input-wrapper">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="register-input register-input--password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword
                  ? "Masquer le mot de passe"
                  : "Afficher le mot de passe"
              }
              className="register-password-toggle"
            >
              {showPassword ? (
                <EyeOff size={18} strokeWidth={2} />
              ) : (
                <Eye size={18} strokeWidth={2} />
              )}
            </button>
          </div>

          <div className="register-forgot-row">
            <button
              type="button"
              onClick={onForgotPassword}
              className="register-link-btn"
            >
              Mot de passe oublié ?
            </button>
          </div>
        </div>

        {/* Optional UI error banner */}
        {errorMessage ? (
          <p className="register-error-banner">{errorMessage}</p>
        ) : null}

        {/* Primary submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className="register-submit-btn"
        >
          {isLoading ? "Inscription..." : "Se connecter"}
        </button>
      </form>
    </article>
  );
}