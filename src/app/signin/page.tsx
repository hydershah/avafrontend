"use client";

import { useState } from "react";
import { signIn, getProviders } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface Provider {
  id: string;
  name: string;
  type: string;
}

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState<Record<string, Provider> | null>(null);
  const [showCredentials, setShowCredentials] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await getProviders();
      setProviders(res);
    })();
  }, []);

  async function handleCredentialsSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    
    setLoading(false);
    if (res?.error) {
      setError("Invalid credentials. Please check your email and password.");
    } else {
      router.push("/dashboard");
    }
  }

  async function handleProviderSignIn(providerId: string) {
    setLoading(true);
    setError(null);
    
    try {
      await signIn(providerId, {
        callbackUrl: "/dashboard",
      });
    } catch (error) {
      setError("Authentication failed. Please try again.");
      setLoading(false);
    }
  }

  const googleProvider = providers?.google;
  const credentialsProvider = providers?.credentials;

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]" />
        <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_60%)]" />
      </div>

      <div className="w-full max-w-sm relative space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[color:var(--accent)] to-blue-600 flex items-center justify-center shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[color:var(--accent)] to-[color:var(--foreground)] bg-clip-text text-transparent">
            AVA AJAX
          </h1>
          <p className="text-sm text-[color:var(--muted)] opacity-80">
            AI-powered compliance platform
          </p>
        </div>

        {/* Main Sign In Form */}
        <div className="glass shadow-sm rounded-2xl p-6 border border-[color:var(--glass-border)]">
          <div className="space-y-4">
            <div className="text-center space-y-1">
              <h2 className="text-lg font-semibold">Welcome back</h2>
              <p className="text-sm text-[color:var(--muted)] opacity-80">
                Sign in to your compliance workspace
              </p>
            </div>

            {/* Google Sign In */}
            {googleProvider && (
              <button
                onClick={() => handleProviderSignIn("google")}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-[color:var(--glass-border)] rounded-lg hover:bg-[color:var(--glass-border)]/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium">Continue with Google</span>
              </button>
            )}

            {/* Divider */}
            {googleProvider && credentialsProvider && (
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[color:var(--glass-border)]"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[color:var(--background)] px-2 text-[color:var(--muted)] opacity-70">
                    Or continue with email
                  </span>
                </div>
              </div>
            )}

            {/* Email/Password Form */}
            {credentialsProvider && (
              <>
                {!showCredentials && googleProvider ? (
                  <button
                    onClick={() => setShowCredentials(true)}
                    className="w-full text-sm text-[color:var(--accent)] hover:underline"
                  >
                    Sign in with email instead
                  </button>
                ) : (
                  <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                        Email address
                      </label>
                      <input
                        id="email"
                        className="w-full input p-3 rounded-lg text-sm"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="password" className="block text-sm font-medium text-[color:var(--foreground)] opacity-90">
                        Password
                      </label>
                      <input
                        id="password"
                        className="w-full input p-3 rounded-lg text-sm"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>

                    {error && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                        <p className="text-sm text-red-500">{error}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full btn-primary py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={loading}
                    >
                      {loading ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Signing in...
                        </div>
                      ) : (
                        "Sign in"
                      )}
                    </button>

                    {googleProvider && (
                      <button
                        type="button"
                        onClick={() => setShowCredentials(false)}
                        className="w-full text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)] transition-colors"
                      >
                        ← Back to Google Sign In
                      </button>
                    )}
                  </form>
                )}
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="text-xs text-[color:var(--muted)] opacity-60">
            <p>Need access? Contact your administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}