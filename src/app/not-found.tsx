import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-16 items-center px-6">
        <Logo />
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
          <Compass className="size-8" />
        </span>
        <p className="mt-6 text-sm font-semibold text-primary">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="size-4" /> Back to home
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/client">Go to dashboard</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
