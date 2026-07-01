"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  PasswordInput,
  PasswordStrength,
  passwordStrength,
} from "@/components/auth/auth-bits";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const requirements = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  {
    label: "Upper and lower case letters",
    test: (p: string) => /[A-Z]/.test(p) && /[a-z]/.test(p),
  },
  { label: "At least one number", test: (p: string) => /\d/.test(p) },
  { label: "At least one symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (passwordStrength(password).score < 3)
      next.password = "Meet all requirements below.";
    if (confirm !== password) next.confirm = "Passwords don't match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 800);
  };

  if (done) {
    return (
      <div className="w-full max-w-sm text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success-soft text-success">
          <CheckCircle2 className="size-7" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          Password updated
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your password has been reset. You can now sign in with your new
          password.
        </p>
        <Button className="mt-6 w-full" asChild>
          <Link href="/sign-in">Continue to sign in</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        Set a new password
      </h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Choose a strong password you haven't used before.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
        <Field label="New password" htmlFor="password" error={errors.password}>
          <PasswordInput
            id="password"
            value={password}
            onChange={setPassword}
            invalid={!!errors.password}
            autoComplete="new-password"
          />
          <div className="mt-2">
            <PasswordStrength value={password} />
          </div>
        </Field>
        <Field
          label="Confirm password"
          htmlFor="confirm"
          error={errors.confirm}
        >
          <PasswordInput
            id="confirm"
            value={confirm}
            onChange={setConfirm}
            invalid={!!errors.confirm}
            autoComplete="new-password"
          />
        </Field>
        <ul className="space-y-1.5 rounded-lg border border-border bg-surface-muted/50 p-3">
          {requirements.map((r) => {
            const ok = r.test(password);
            return (
              <li key={r.label} className="flex items-center gap-2 text-xs">
                <CheckCircle2
                  className={cn(
                    "size-4",
                    ok ? "text-success" : "text-subtle-foreground",
                  )}
                />
                <span
                  className={ok ? "text-foreground" : "text-muted-foreground"}
                >
                  {r.label}
                </span>
              </li>
            );
          })}
        </ul>
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Reset password
        </Button>
      </form>
    </div>
  );
}
