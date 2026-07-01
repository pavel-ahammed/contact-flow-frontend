"use client";

import { FolderKanban, LayoutGrid, List, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ClientProjectCard } from "@/components/projects/project-card";
import { DataTable } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { PROJECT_CATEGORIES, projects } from "@/data/projects";
import { formatDate, formatMoney } from "@/lib/utils";
import type { Project } from "@/types";

const CLIENT = "cl-1";
const PAGE_SIZE = 6;
const statuses = [
  "all",
  "draft",
  "open",
  "in_review",
  "in_progress",
  "completed",
  "cancelled",
  "archived",
];

export default function ClientProjectsPage() {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);

  const all = useMemo(() => projects.filter((p) => p.clientId === CLIENT), []);

  const filtered = useMemo(() => {
    let list = all.filter(
      (p) =>
        (status === "all" || p.status === status) &&
        (category === "all" || p.category === category) &&
        (query === "" || p.title.toLowerCase().includes(query.toLowerCase())),
    );
    list = [...list].sort((a, b) => {
      if (sort === "budget") return b.budgetMax - a.budgetMax;
      if (sort === "proposals") return b.proposalCount - a.proposalCount;
      return +new Date(b.updatedAt) - +new Date(a.updatedAt);
    });
    return list;
  }, [all, status, category, query, sort]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetPage =
    <T,>(setter: (v: T) => void) =>
    (v: T) => {
      setter(v);
      setPage(1);
    };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Create, manage, and track all your projects in one place."
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Projects" },
        ]}
        actions={
          <Button asChild>
            <Link href="/client/projects/new">
              <Plus className="size-4" /> New project
            </Link>
          </Button>
        }
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={resetPage(setQuery)}
          placeholder="Search projects…"
          className="lg:max-w-xs"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={status}
            onChange={(e) => resetPage(setStatus)(e.target.value)}
            className="w-auto"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s.replace(/_/g, " ")}
              </option>
            ))}
          </Select>
          <Select
            value={category}
            onChange={(e) => resetPage(setCategory)(e.target.value)}
            className="w-auto"
          >
            <option value="all">All categories</option>
            {PROJECT_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-auto"
          >
            <option value="recent">Most recent</option>
            <option value="budget">Highest budget</option>
            <option value="proposals">Most proposals</option>
          </Select>
        </div>
        <div className="lg:ml-auto">
          <SegmentedControl
            value={view}
            onChange={setView}
            options={[
              { value: "grid", label: <LayoutGrid className="size-4" /> },
              { value: "table", label: <List className="size-4" /> },
            ]}
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {current.length} of {filtered.length} projects
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FolderKanban className="size-7" />}
          title="No projects found"
          description="Try adjusting your filters, or create a new project to get started."
          action={
            <Button asChild>
              <Link href="/client/projects/new">
                <Plus className="size-4" /> New project
              </Link>
            </Button>
          }
        />
      ) : view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {current.map((p) => (
            <ClientProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <ProjectsTable projects={current} />
      )}

      <Pagination page={page} pageCount={pageCount} onChange={setPage} />
    </div>
  );
}

function ProjectsTable({ projects: list }: { projects: Project[] }) {
  return (
    <DataTable
      data={list}
      keyFn={(p) => p.id}
      columns={[
        {
          key: "title",
          header: "Project",
          cell: (p) => (
            <Link
              href={`/client/projects/${p.id}`}
              className="font-medium text-foreground hover:text-primary"
            >
              {p.title}
            </Link>
          ),
        },
        {
          key: "category",
          header: "Category",
          cell: (p) => (
            <span className="text-muted-foreground">{p.category}</span>
          ),
        },
        {
          key: "status",
          header: "Status",
          cell: (p) => <StatusBadge status={p.status} />,
        },
        {
          key: "budget",
          header: "Budget",
          align: "right",
          cell: (p) => <MoneyDisplay amount={p.budgetMax} compact size="sm" />,
        },
        {
          key: "proposals",
          header: "Proposals",
          align: "right",
          cell: (p) => (
            <span className="tabular-nums text-muted-foreground">
              {p.proposalCount}
            </span>
          ),
        },
        {
          key: "updated",
          header: "Updated",
          align: "right",
          cell: (p) => (
            <span className="text-muted-foreground">
              {formatDate(p.updatedAt, "short")}
            </span>
          ),
        },
      ]}
      mobileCard={(p) => (
        <div className="rounded-card border border-border bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <StatusBadge status={p.status} />
            <span className="text-xs text-muted-foreground">
              {formatMoney(p.budgetMax, { compact: true })}
            </span>
          </div>
          <Link
            href={`/client/projects/${p.id}`}
            className="mt-2 block font-medium text-foreground"
          >
            {p.title}
          </Link>
          <p className="mt-1 text-xs text-muted-foreground">
            {p.category} · {p.proposalCount} proposals
          </p>
        </div>
      )}
    />
  );
}
