import React, { useState } from 'react';
import {
  ScrollText,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  UserCheck,
} from 'lucide-react';
import {
  isValidEmail,
  loginUser,
  registerUser,
  createGuestSession,
} from '../utils/auth';

export default function AuthView({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const isRegister = mode === 'register';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setFormError('');
  };

  const validate = () => {
    const next = {};
    if (isRegister && name.trim().length < 2) {
      next.name = 'Full name must be at least 2 characters.';
    }
    if (!isValidEmail(email)) {
      next.email = 'Enter a valid email address.';
    }
    if (isRegister && password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    } else if (!isRegister && !password) {
      next.password = 'Password is required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    const result = isRegister
      ? registerUser({ name, email, password })
      : loginUser({ email, password });

    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    onAuthenticated(result.session);
  };

  const handleGuest = () => {
    const session = createGuestSession();
    onAuthenticated(session);
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-header">
          <div className="brand-mark auth-logo">
            <ScrollText size={24} />
          </div>
          <h1 className="auth-title">
            {isRegister ? 'Create your CivNote account' : 'Welcome back to CivNote'}
          </h1>
          <p className="auth-subtitle">
            {isRegister
              ? 'Start recording your civic participation and accessing local services.'
              : 'Sign in to view your civic journal, requests, and upcoming events.'}
          </p>
        </div>

        <div className="segmented" style={{ marginBottom: 18 }}>
          <button
            type="button"
            className={`seg-btn ${!isRegister ? 'active' : ''}`}
            onClick={() => switchMode('login')}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`seg-btn ${isRegister ? 'active' : ''}`}
            onClick={() => switchMode('register')}
          >
            Create Account
          </button>
        </div>

        {formError && (
          <div className="auth-alert" role="alert">
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <div className="form-group">
              <label className="form-label" htmlFor="auth-name">
                Full Name
              </label>
              <div className="input-with-icon">
                <User size={17} className="input-leading-icon" />
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  className={`form-control input-pad-left ${errors.name ? 'input-error' : ''}`}
                  placeholder="e.g., Maya Patel"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                  }}
                />
              </div>
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="auth-email">
              Email Address
            </label>
            <div className="input-with-icon">
              <Mail size={17} className="input-leading-icon" />
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                className={`form-control input-pad-left ${errors.email ? 'input-error' : ''}`}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
              />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="auth-password">
              Password
            </label>
            <div className="input-with-icon">
              <Lock size={17} className="input-leading-icon" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                className={`form-control input-pad-left input-pad-right ${
                  errors.password ? 'input-error' : ''
                }`}
                placeholder={isRegister ? 'At least 6 characters' : 'Enter your password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: '' }));
                }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-accent btn-full" style={{ marginTop: 6 }}>
            {isRegister ? 'Create Account' : 'Sign In'} <ArrowRight size={16} />
          </button>
        </form>

        {!isRegister && (
          <div className="auth-demo-box">
            <strong>Demo login:</strong> maya@civnote.app / Civic1234
          </div>
        )}

        <div className="auth-divider">
          <span>or</span>
        </div>

        <button type="button" className="btn btn-outline btn-full" onClick={handleGuest}>
          <UserCheck size={16} /> Continue as Guest
        </button>
      </div>
    </div>
  );
}
