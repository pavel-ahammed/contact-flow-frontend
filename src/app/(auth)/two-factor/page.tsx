"use client";

import { ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CodeInput } from "@/components/auth/auth-bits";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, Input } from "@/components/ui/input";

export default function TwoFactorPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"otp" | "recovery">("otp");
  const [code, setCode] = useState("");
  const [recovery, setRecovery] = useState("");
  const [trust, setTrust] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "otp" && code.length < 6) {
      setError("Enter the 6-digit code.");
      return;
    }
    if (mode === "recovery" && recovery.trim().length < 8) {
      setError("Enter a valid recovery code.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/client");
    }, 800);
  };

  return (
    <div className="w-full max-w-sm">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <ShieldCheck className="size-6" />
      </span>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
        Two-factor authentication
      </h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {mode === "otp"
          ? "Enter the code from your authenticator app."
          : "Enter one of your saved recovery codes."}
      </p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        {mode === "otp" ? (
          <CodeInput value={code} onChange={setCode} />
        ) : (
          <Field label="Recovery code" htmlFor="recovery">
            <Input
              id="recovery"
              value={recovery}
              onChange={(e) => setRecovery(e.target.value)}
              placeholder="XXXX-XXXX-XXXX"
              className="font-mono"
            />
          </Field>
        )}
        {error && <p className="text-xs text-danger">{error}</p>}
        <Checkbox
          checked={trust}
          onCheckedChange={setTrust}
          label="Trust this device for 30 days"
        />
        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Verify & continue
        </Button>
      </form>

      <button
        type="button"
        onClick={() => {
          setMode(mode === "otp" ? "recovery" : "otp");
          setError("");
        }}
        className="mt-5 text-sm font-medium text-primary hover:underline"
      >
        {mode === "otp"
          ? "Use a recovery code instead"
          : "Use authenticator app instead"}
      </button>
    </div>
  );
}
