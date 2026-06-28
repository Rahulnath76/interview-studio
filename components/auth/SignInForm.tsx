"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link"; 
import { useState } from "react";
import { Spinner } from "./Spinner";


const SignInForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams?.get("callbackUrl") || "/dashboard";

  const [loadingProvider, setLoadingProvider] = useState<
    "credentials" | "google" | null
  >(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoadingProvider("credentials");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    setLoadingProvider(null);
    if (result?.error) {
      setError(result.error);
      return;
    }

    router.push(result?.url || callbackUrl);
    router.refresh();
  }

  async function handleGoogleSignIn() {
    setLoadingProvider("google");

    await signIn("google", {
      callbackUrl,
    });
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-6">
      <section className="w-full max-w-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold">Sign in</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Use your account email and password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-300"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-white"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-300"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-white"
            />
          </div>

          {error ? <p className="text-sm text-red-400">{error}</p> : null}

          <button
            type="submit"
            disabled={loadingProvider !== null}
            className="w-full cursor-pointer rounded-md bg-white px-4 py-2 font-medium text-zinc-950 disabled:opacity-60"
          >
            {loadingProvider === "credentials" ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner />
                Signing in...
              </span>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <button
          type="button"
          disabled={loadingProvider !== null}
          onClick={handleGoogleSignIn}
          className="mt-3 cursor-pointer w-full rounded-md border border-zinc-700 px-4 py-2 font-medium text-white disabled:opacity-60"
        >
          {loadingProvider === "google" ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner />
              Redirecting...
            </span>
          ) : (
            "Continue with Google"
          )}
        </button>

        <p className="mt-6 text-center text-sm text-zinc-400">
          Don&apos;t have an account?{" "}
          <Link
            href={`/sign-up`}
            className="font-medium text-white hover:underline underline-offset-4"
          >
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
};

export { SignInForm };