import { Suspense } from "react";
import SignUpForm from "@/components/auth/SignupForm";

export default function SignUpPage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-6">
            <section className="w-full max-w-sm">
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold">Sign up</h1>
                    <p className="mt-2 text-sm text-zinc-400">
                        Create a new account using your email and password.
                    </p>
                </div>
                <Suspense fallback={<p className="text-sm text-zinc-400">Loading...</p>}>
                    <SignUpForm />
                </Suspense>
            </section>
        </main>
    );
}

