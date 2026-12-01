import React, { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { InputField } from '../components/ui/InputField';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

interface AuthPageProps {
  mode: 'login' | 'signup';
}

interface LocationState {
  name?: string;
  email?: string;
  from?: string;
}

export const AuthPage: React.FC<AuthPageProps> = ({ mode }) => {
  const isSignup = mode === 'signup';
  const { session, loading, signIn, signUp } = useAuth();
  const location = useLocation();
  const state = (location.state ?? {}) as LocationState;

  const [name, setName] = useState(state.name ?? '');
  const [email, setEmail] = useState(state.email ?? '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Where to go once logged in: new accounts set their goals first.
  const destination = isSignup ? '/goal-setup' : state.from && state.from !== '/login' ? state.from : '/nutrition-log';

  // Already logged in (or just logged in)? Go straight to the app.
  if (!loading && session) {
    return <Navigate to={destination} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const cleanEmail = email.trim();
    if (isSignup && !name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      if (isSignup) {
        const { needsConfirmation } = await signUp(name.trim(), cleanEmail, password);
        if (needsConfirmation) {
          setInfo('Account created! Check your email and click the confirmation link, then log in.');
        }
        // (when there is no confirmation step, the redirect above takes over)
      } else {
        await signIn(cleanEmail, password);
        // (the redirect above takes over once the session is set)
      }
    } catch (err) {
      setError((err as Error).message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="border-b border-light-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-14 md:h-16 flex items-center justify-between">
          <BrandLogo to="/" size="lg" />
          <Link to="/" className="font-label text-label-lg text-light-primary hover:underline">
            Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center py-10 px-gutter-md">
        <div className="w-full max-w-md flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-2 text-center">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              {isSignup ? 'Create your free account' : 'Welcome back'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isSignup
                ? 'Track vegetarian protein with food already in your kitchen.'
                : 'Log in to continue tracking your meals and protein.'}
            </p>
          </div>

          <Card padding="lg">
            {!isSupabaseConfigured && (
              <p
                role="alert"
                className="mb-4 rounded-md bg-light-error-container text-light-on-error-container p-3 font-body text-body-sm"
              >
                Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to
                client/.env and restart the dev server.
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              {isSignup && (
                <InputField
                  id="auth-name"
                  type="text"
                  label="Full name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rohan Kulkarni"
                  icon={<User size={18} />}
                />
              )}

              <InputField
                id="auth-email"
                type="email"
                label="Email address"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                icon={<Mail size={18} />}
              />

              <InputField
                id="auth-password"
                type="password"
                label="Password"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                icon={<Lock size={18} />}
              />

              <Button type="submit" variant="primary" fullWidth disabled={submitting} className="mt-1">
                {submitting ? 'Please wait…' : isSignup ? 'Create account' : 'Log in'}
              </Button>

              {error && (
                <p role="alert" className="font-body text-body-sm text-light-error text-center">
                  {error}
                </p>
              )}
              {info && (
                <p role="status" className="font-body text-body-sm text-light-primary text-center">
                  {info}
                </p>
              )}
            </form>
          </Card>

          <p className="font-body text-body-md text-light-on-surface-variant text-center">
            {isSignup ? 'Already have an account? ' : 'New to GreenBite? '}
            <Link
              to={isSignup ? '/login' : '/signup'}
              className="font-label text-label-lg text-light-primary hover:underline"
            >
              {isSignup ? 'Log in' : 'Create a free account'}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};
