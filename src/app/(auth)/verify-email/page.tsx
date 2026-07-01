"use client";

import { CheckCircle2, MailCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CodeInput } from "@/components/auth/auth-bits";
import { Button } from "@/components/ui/button";

export default function VerifyEmailPage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < 6) {
      setError("Enter the 6-digit code.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 800);
  };

  if (verified) {
    return (
      <div className="w-full max-w-sm text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success">
          <CheckCircle2 className="size-7" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          Email verified
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your email address has been confirmed. Let's finish setting up your
          account.
        </p>
        <Button className="mt-6 w-full" asChild>
          <Link href="/onboarding/client">Continue</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <MailCheck className="size-6" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
        Verify your email
      </h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        We sent a 6-digit code to your inbox. Enter it below to continue.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <CodeInput value={code} onChange={setCode} />
        {error && <p className="text-xs text-danger">{error}</p>}
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Verify email
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Didn't get a code?{" "}
        {seconds > 0 ? (
          <span className="text-subtle-foreground">Resend in {seconds}s</span>
        ) : (
          <button
            type="button"
            onClick={() => setSeconds(30)}
            className="font-medium text-primary hover:underline"
          >
            Resend code
          </button>
        )}
      </p>
    </div>
  );
}
