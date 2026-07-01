"use client";

import { FileText, GitCompare, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProposalCard } from "@/components/proposals/proposal-card";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useToast } from "@/components/providers/toast-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { RatingDisplay } from "@/components/shared/rating-display";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { getProject } from "@/data/projects";
import { proposals as allProposals } from "@/data/proposals";
import { getUser } from "@/data/users";

const CLIENT = "cl-1";

export default function ProposalsPage() {
  const { toast } = useToast();
  const { isShortlisted, toggleShortlist } = useDemoState();
  const [view, setView] = useState<"grid" | "compare">("grid");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("match");
  const [onlyShortlisted, setOnlyShortlisted] = useState(false);

  const base = useMemo(
    () =>
      allProposals.filter(
        (p) =>
          p.clientId === CLIENT &&
          p.status !== "draft" &&
          p.status !== "withdrawn",
      ),
    [],
  );

  const filtered = useMemo(() => {
    let list = base.filter((p) => {
      const talent = getUser(p.talentId);
      return (
        (status === "all" || p.status === status) &&
        (!onlyShortlisted || isShortlisted(p.id) || p.shortlisted) &&
        (query === "" ||
          talent?.name.toLowerCase().includes(query.toLowerCase()) ||
          getProject(p.projectId)
            ?.title.toLowerCase()
            .includes(query.toLowerCase()))
      );
    });
    list = [...list].sort((a, b) => {
      if (sort === "price") return a.amount - b.amount;
      if (sort === "rating")
        return (
          (getUser(b.talentId)?.rating ?? 0) -
          (getUser(a.talentId)?.rating ?? 0)
        );
      return b.skillMatch - a.skillMatch;
    });
    return list;
  }, [base, status, onlyShortlisted, query, sort, isShortlisted]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Proposals"
        description="Review and compare proposals across all your projects."
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Proposals" },
        ]}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by talent or project…"
          className="lg:max-w-xs"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-auto"
          >
            {[
              "all",
              "submitted",
              "viewed",
              "shortlisted",
              "interviewing",
              "accepted",
              "rejected",
            ].map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s}
              </option>
            ))}
          </Select>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-auto"
          >
            <option value="match">Best match</option>
            <option value="price">Lowest price</option>
            <option value="rating">Highest rating</option>
          </Select>
          <Checkbox
            checked={onlyShortlisted}
            onCheckedChange={setOnlyShortlisted}
            label="Shortlisted only"
          />
        </div>
        <div className="lg:ml-auto">
          <SegmentedControl
            value={view}
            onChange={setView}
            options={[
              {
                value: "grid",
                label: (
                  <>
                    <LayoutGrid className="size-4" /> Grid
                  </>
                ),
              },
              {
                value: "compare",
                label: (
                  <>
                    <GitCompare className="size-4" /> Compare
                  </>
                ),
              },
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FileText className="size-7" />}
          title="No proposals match"
          description="Adjust your filters to see more proposals."
        />
      ) : view === "grid" ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <ProposalCard
              key={p.id}
              proposal={p}
              shortlisted={isShortlisted(p.id) || p.shortlisted}
              onToggleShortlist={() => toggleShortlist(p.id)}
              onHire={() =>
                toast({
                  title: "Hire flow started",
                  description: `From ${getUser(p.talentId)?.name}'s proposal.`,
                })
              }
              onReject={() =>
                toast({ title: "Proposal rejected", variant: "info" })
              }
            />
          ))}
        </div>
      ) : (
        <ComparisonTable proposals={filtered} />
      )}
    </div>
  );
}

function ComparisonTable({ proposals }: { proposals: typeof allProposals }) {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {[
              "Talent",
              "Project",
              "Bid",
              "Delivery",
              "Match",
              "Rating",
              "Status",
              "",
            ].map((h) => (
              <th
                key={h}
                className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-subtle-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {proposals.map((p) => {
            const talent = getUser(p.talentId);
            const project = getProject(p.projectId);
            return (
              <tr
                key={p.id}
                className="border-b border-border last:border-0 hover:bg-surface-muted"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      name={talent?.name ?? ""}
                      color={talent?.avatarColor}
                      size="sm"
                    />
                    <div>
                      <p className="font-medium text-foreground">
                        {talent?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {talent?.title}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {project?.title}
                </td>
                <td className="px-4 py-3">
                  <MoneyDisplay amount={p.amount} size="sm" />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {p.estimatedDelivery}
                </td>
                <td className="px-4 py-3 font-medium text-foreground">
                  {p.skillMatch}%
                </td>
                <td className="px-4 py-3">
                  <RatingDisplay rating={talent?.rating ?? 0} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Button size="sm" variant="secondary" asChild>
                    <Link href={`/client/proposals/${p.id}`}>View</Link>
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}
