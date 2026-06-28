"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { Spinner } from "./Spinner";
import { useSearchParams } from "next/navigation";
import { BackgroundGlow } from "../BackgroundGlow";
import { Sparkles, Mail, Lock, User } from "lucide-react";

const SignupForm = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loadingProvider, setLoadingProvider] = useState<
    "credentials" | "google" | null
  >(null);

  const searchParams = useSearchParams();
  const callbackUrl = searchParams?.get("callbackUrl") || "/dashboard";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoadingProvider("credentials");
    setError("");

    const response = await fetch("/api/auth/sign-up", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });
    setLoadingProvider(null);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (errorData.error?.fieldErrors) {
        const fieldErrors = errorData.error.fieldErrors;
        const combinedMessages = Object.entries(fieldErrors)
          .map(([field, messages]) => {
            const fieldName = field.charAt(0).toUpperCase() + field.slice(1);
            return `${fieldName}: ${(messages as string[]).join(", ")}`;
          })
          .join("\n"); 

        setError(combinedMessages);
      } else if (errorData.error?.email) {
        setError(errorData.error.email[0]);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
      return;
    }
    
    // Automatically sign in the user after successful signup
    await signIn("credentials", {
      email,
      password,
      redirect: true,
      callbackUrl: "/dashboard",
    });
  };

  async function handleGoogleSignIn() {
    setLoadingProvider("google");

    await signIn("google", {
      callbackUrl,
    });
  }

  return (
    <main className="relative min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center px-4 overflow-hidden selection:bg-emerald-500/20 selection:text-emerald-300">
      <BackgroundGlow />

      <section className="relative w-full max-w-md bg-zinc-950/80 border border-zinc-800 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-xl space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 mb-4 shadow-lg shadow-emerald-500/5">
            <Sparkles className="h-5 w-5 text-emerald-400" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Create Account</h1>
          <p className="mt-1 text-xs text-zinc-400 max-w-xs">
            Start tracking alignment and creating custom interview roadmaps.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="text-xs font-medium text-zinc-400 block"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/30 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 outline-none transition focus:border-emerald-500 focus:bg-zinc-900/50"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-medium text-zinc-400 block"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/30 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 outline-none transition focus:border-emerald-500 focus:bg-zinc-900/50"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="text-xs font-medium text-zinc-400 block"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900/30 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 outline-none transition focus:border-emerald-500 focus:bg-zinc-900/50"
            />
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg whitespace-pre-line">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loadingProvider !== null}
            className="w-full flex h-11.5 items-center justify-center gap-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 px-5 text-sm font-semibold text-zinc-950 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            {loadingProvider === "credentials" ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner />
                Signing up...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        <div className="relative flex items-center justify-center py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-900" />
          </div>
          <span className="relative bg-[#09090b] px-3 text-3xs font-semibold font-mono text-zinc-500 uppercase tracking-widest">
            or continue with
          </span>
        </div>

        <button
          type="button"
          disabled={loadingProvider !== null}
          onClick={handleGoogleSignIn}
          className="w-full flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-850 bg-zinc-900/40 hover:bg-zinc-900/80 px-4 py-2 text-xs font-semibold text-white transition-all cursor-pointer"
        >
          {loadingProvider === "google" ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner />
              Redirecting...
            </span>
          ) : (
            <>
              <svg className="h-4 w-4 mr-1 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </>
          )}
        </button>

        <p className="text-center text-xs text-zinc-400">
          Already have an account?{" "}
          <Link
            href={`/sign-in`}
            className="font-semibold text-emerald-400 hover:text-emerald-300 hover:underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
};

export default SignupForm;
