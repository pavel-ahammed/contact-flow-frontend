import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaBand({
  title = "Start your first milestone contract today",
  description = "Join thousands of clients and independent professionals running their work on ContractFlow.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary to-accent px-6 py-14 text-center sm:px-12">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/85">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="bg-white text-primary hover:bg-white/90"
            >
              <Link href="/sign-up">Get started free</Link>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              asChild
              className="text-white hover:bg-white/10"
            >
              <Link href="/contact">Talk to our team</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
