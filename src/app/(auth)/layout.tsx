import { ArrowLeft, CheckCircle2, Quote } from "lucide-react";
import Link from "next/link";
import { ThemeToggleButton } from "@/components/layout/theme-switcher";
import { Logo } from "@/components/shared/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Brand panel */}
      <aside className="relative hidden w-[44%] flex-col justify-between overflow-hidden bg-gradient-to-br from-primary to-accent p-10 text-white lg:flex xl:w-1/2">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative">
          <Logo href="/" className="[&_span]:text-white" />
        </div>
        <div className="relative max-w-md">
          <Quote className="size-9 text-white/40" />
          <p className="mt-4 text-xl font-medium leading-relaxed">
            ContractFlow gave our team escrow-backed contracts and a real
            workspace in one place. Funding milestones and approving work is
            genuinely one click.
          </p>
          <div className="mt-5">
            <p className="font-semibold">Marcus Bellweather</p>
            <p className="text-sm text-white/70">VP Product, Northwind Labs</p>
          </div>
        </div>
        <ul className="relative space-y-2.5">
          {[
            "Milestone escrow protection",
            "Real-time collaboration",
            "Fair dispute resolution",
          ].map((t) => (
            <li
              key={t}
              className="flex items-center gap-2.5 text-sm text-white/85"
            >
              <CheckCircle2 className="size-4.5" /> {t}
            </li>
          ))}
        </ul>
      </aside>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between p-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Back to home
          </Link>
          <div className="flex items-center gap-3">
            <span className="lg:hidden">
              <Logo />
            </span>
            <ThemeToggleButton />
          </div>
        </header>
        <main className="flex flex-1 items-center justify-center p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
