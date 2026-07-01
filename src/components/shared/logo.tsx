import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-lg",
        className,
      )}
    >
      <Image
        src="/contact-flow-logo.png"
        alt="ContractFlow"
        fill
        sizes="32px"
        className="object-cover"
        priority
      />
    </span>
  );
}

export function Logo({
  href = "/",
  className,
  showText = true,
}: {
  href?: string;
  className?: string;
  showText?: boolean;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      {showText && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          ContractFlow
        </span>
      )}
    </Link>
  );
}
