"use client";

import { Briefcase, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  OrDivider,
  PasswordInput,
  PasswordStrength,
  passwordStrength,
  SocialButtons,
} from "@/components/auth/auth-bits";
import { Button } from "@/components/ui/button";
import { Checkbox, RadioCard } from "@/components/ui/checkbox";
import { Field, Input } from "@/components/ui/input";

export default function SignUpPage() {
  const router = useRouter();
  const [role, setRole] = useState<"client" | "talent">("client");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      next.email = "Enter a valid email.";
    if (passwordStrength(form.password).score < 2)
      next.password = "Choose a stronger password.";
    if (form.confirm !== form.password) next.confirm = "Passwords don't match.";
    if (!agree) next.agree = "You must accept the terms.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push(
        role === "client" ? "/onboarding/client" : "/onboarding/talent",
      );
    }, 800);
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Start hiring or finding work in minutes.
        </p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <RadioCard
          checked={role === "client"}
          onSelect={() => setRole("client")}
          title="I'm a client"
          description="Hire and manage talent"
          icon={<Briefcase className="size-4.5" />}
        />
        <RadioCard
          checked={role === "talent"}
          onSelect={() => setRole("talent")}
          title="I'm talent"
          description="Find work and get paid"
          icon={<Users className="size-4.5" />}
        />
      </div>

      <SocialButtons />
      <div className="my-5">
        <OrDivider label="or sign up with email" />
      </div>

      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Full name" htmlFor="name" error={errors.name}>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={!!errors.name}
            placeholder="Jordan Avery"
            autoComplete="name"
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email}>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={!!errors.email}
            placeholder="you@company.com"
            autoComplete="email"
          />
        </Field>
        <Field label="Password" htmlFor="password" error={errors.password}>
          <PasswordInput
            id="password"
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
            invalid={!!errors.password}
            autoComplete="new-password"
          />
          <div className="mt-2">
            <PasswordStrength value={form.password} />
          </div>
        </Field>
        <Field
          label="Confirm password"
          htmlFor="confirm"
          error={errors.confirm}
        >
          <PasswordInput
            id="confirm"
            value={form.confirm}
            onChange={(v) => setForm({ ...form, confirm: v })}
            invalid={!!errors.confirm}
            autoComplete="new-password"
          />
        </Field>
        <div>
          <Checkbox
            checked={agree}
            onCheckedChange={setAgree}
            label={
              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-medium text-primary hover:underline"
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-primary hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            }
          />
          {errors.agree && (
            <p className="mt-1 text-xs text-danger">{errors.agree}</p>
          )}
        </div>
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
