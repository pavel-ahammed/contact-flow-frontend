import { ArrowUpRight, CheckCircle2, Clock, Wallet } from "lucide-react";
import { AreaChart } from "@/components/charts/charts";
import { LogoMark } from "@/components/shared/logo";

const trend = [
  { label: "Jan", value: 28000 },
  { label: "Feb", value: 31500 },
  { label: "Mar", value: 36000 },
  { label: "Apr", value: 29800 },
  { label: "May", value: 42000 },
  { label: "Jun", value: 48200 },
];

/** Abstract product preview used in the hero — pure UI, no real data. */
export function HeroMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-primary/15 via-accent/10 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/10">
        {/* Top bar */}
        <div className="flex items-center gap-2 border-b border-border bg-surface-muted/60 px-4 py-3">
          <LogoMark className="size-6" />
          <span className="text-sm font-semibold text-foreground">
            Escrow workspace
          </span>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success">
            <span className="size-1.5 rounded-full bg-success" /> Funded
          </span>
        </div>
        <div className="grid gap-4 p-4 sm:grid-cols-5">
          {/* Left: chart card */}
          <div className="rounded-xl border border-border bg-surface p-4 sm:col-span-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Total released</p>
                <p className="text-xl font-semibold text-foreground">$48,200</p>
              </div>
              <span className="inline-flex items-center gap-0.5 text-xs font-medium text-success">
                <ArrowUpRight className="size-3.5" /> 14.6%
              </span>
            </div>
            <div className="mt-3">
              <AreaChart data={trend} height={120} />
            </div>
          </div>
          {/* Right: stat cards */}
          <div className="flex flex-col gap-3 sm:col-span-2">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Wallet className="size-4.5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">In escrow</p>
                <p className="text-sm font-semibold text-foreground">$9,000</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-success-soft text-success">
                <CheckCircle2 className="size-4.5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Approved</p>
                <p className="text-sm font-semibold text-foreground">
                  2 milestones
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-warning-soft text-warning">
                <Clock className="size-4.5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Awaiting review</p>
                <p className="text-sm font-semibold text-foreground">
                  1 submission
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Milestone row */}
        <div className="border-t border-border px-4 py-3">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 px-3 py-2.5">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-semibold">
                M2
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">
                  High-fidelity designs
                </p>
                <p className="text-xs text-muted-foreground">
                  Submitted · awaiting approval
                </p>
              </div>
            </div>
            <span className="rounded-full bg-info-soft px-2 py-0.5 text-xs font-medium text-info">
              $6,000
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
