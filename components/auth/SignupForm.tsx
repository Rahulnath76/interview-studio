"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { Spinner } from "./Spinner";
import { useSearchParams } from "next/navigation";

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

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoadingProvider("credentials");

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
        // This catches your backend's manual "Email already in use" message structure
        setError(errorData.error.email[0]);
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
      return;
    }
    console.log("Signup response:", response.json());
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
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-zinc-300"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-white"
          />
        </div>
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
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <div>
          <button
            type="submit"
            disabled={loadingProvider !== null}
            className="w-full cursor-pointer rounded-md bg-white px-4 py-2 font-medium text-zinc-950 disabled:opacity-60"
          >
            {loadingProvider === "credentials" ? (
              <span className="flex items-center justify-center gap-2">
                <Spinner />
                Signing up...
              </span>
            ) : (
              "Sign up"
            )}
          </button>
        </div>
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
        Already have an account?{" "}
        <Link
          href={`/sign-in`}
          className="font-medium text-white hover:underline underline-offset-4"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default SignupForm;
