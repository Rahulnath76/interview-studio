import { Suspense } from "react";
import SignUpForm from "@/components/auth/SignupForm";

export default function SignUpPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-450 p-4 text-center">Loading...</p>}>
      <SignUpForm />
    </Suspense>
  );
}
