"use client";

import { useState } from "react";
import { CloudSunRain, Eye, EyeOff } from "lucide-react";

export interface ForgotPasswordFormProps {
  onSubmit?: (data: { email: string; newPassword: string }) => void;
  registerHref?: string;
  onRegisterPress?: () => void;
  className?: string;
}

/**
 * ForgotPasswordForm component
 */
export default function ForgotPasswordForm({
  onSubmit,
  registerHref = "/register",
  className = "",
}: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ email, newPassword });
    } else {
      console.log("ForgotPasswordForm submit:", { email, newPassword });
    }
  };

  return (
    <div className={`forgot-password-card ${className}`.trim()}>
      {/* Weather icon badge */}
      <div className="forgot-password-icon-wrapper">
        <div className="forgot-password-icon-badge">
          <CloudSunRain size={28} className="forgot-password-icon" strokeWidth={2.2} />
        </div>
      </div>

      {/* Title and subtitle */}
      <div className="forgot-password-header">
        <h1 className="forgot-password-title">Mot de passe oublié</h1>
        <p className="forgot-password-subtitle">
          Vous avez oublié votre mot de passe ? Réinitialisez-le.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="forgot-password-form">
        {/* Email address field */}
        <div className="forgot-password-field">
          <label htmlFor="email" className="forgot-password-label">
            Adresse e-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            className="forgot-password-input-email"
          />
        </div>

        {/* New password field */}
        <div className="forgot-password-field">
          <label htmlFor="new-password" className="forgot-password-label">
            Nouveau mot de passe
          </label>
          <div className="forgot-password-password-wrapper">
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••••••"
              className="forgot-password-input-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="forgot-password-toggle-eye"
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Submit button */}
        <button type="submit" className="forgot-password-button">
          Se connecter
        </button>

        {/* Sign-up footer link */}
        <p className="forgot-password-footer">
          Vous n'avez pas encore de compte ?
          <a href={registerHref} className="forgot-password-link">
            S'inscrire
          </a>
        </p>
      </form>
    </div>
  );
}
