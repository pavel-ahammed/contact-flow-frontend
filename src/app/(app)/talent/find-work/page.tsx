"use client";

import { Bookmark, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { TalentProjectCard } from "@/components/projects/project-card";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChipSelect } from "@/components/ui/chip-select";
import { Drawer } from "@/components/ui/drawer";
import { Select } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { ALL_SKILLS, PROJECT_CATEGORIES, projects } from "@/data/projects";

export default function FindWorkPage() {
  const { isSavedProject, toggleSavedProject } = useDemoState();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: "all",
    skills: [] as string[],
    type: "any",
    experience: "any",
    minBudget: 0,
  });
  const setF = (patch: Partial<typeof filters>) =>
    setFilters({ ...filters, ...patch });

  const open = useMemo(
    () => projects.filter((p) => ["open", "in_review"].includes(p.status)),
    [],
  );

  const filtered = useMemo(() => {
    const list = open.filter((p) => {
      if (tab === "saved" && !isSavedProject(p.id)) return false;
      if (
        query &&
        !p.title.toLowerCase().includes(query.toLowerCase()) &&
        !p.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
      )
        return false;
      if (filters.category !== "all" && p.category !== filters.category)
        return false;
      if (
        filters.skills.length &&
        !filters.skills.some((s) => p.skills.includes(s))
      )
        return false;
      if (filters.type !== "any" && p.type !== filters.type) return false;
      if (
        filters.experience !== "any" &&
        p.experienceLevel !== filters.experience
      )
        return false;
      if (p.budgetMax < filters.minBudget) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "budget") return b.budgetMax - a.budgetMax;
      if (sort === "proposals") return a.proposalCount - b.proposalCount;
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
  }, [open, tab, query, filters, sort, isSavedProject]);

  const FilterPanel = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Category</p>
        <Select
          value={filters.category}
          onChange={(e) => setF({ category: e.target.value })}
        >
          <option value="all">All categories</option>
          {PROJECT_CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Skills</p>
        <ChipSelect
          options={ALL_SKILLS.slice(0, 14)}
          selected={filters.skills}
          onToggle={(s) =>
            setF({
              skills: filters.skills.includes(s)
                ? filters.skills.filter((x) => x !== s)
                : [...filters.skills, s],
            })
          }
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Project type</p>
        <Select
          value={filters.type}
          onChange={(e) => setF({ type: e.target.value })}
        >
          <option value="any">Any type</option>
          <option value="fixed">Fixed price</option>
          <option value="hourly">Hourly</option>
        </Select>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Experience</p>
        <Select
          value={filters.experience}
          onChange={(e) => setF({ experience: e.target.value })}
        >
          <option value="any">Any level</option>
          <option value="entry">Entry</option>
          <option value="intermediate">Intermediate</option>
          <option value="expert">Expert</option>
        </Select>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">
          Min budget:{" "}
          <span className="text-primary">
            ${filters.minBudget.toLocaleString()}
          </span>
        </p>
        <input
          type="range"
          min={0}
          max={25000}
          step={1000}
          value={filters.minBudget}
          onChange={(e) => setF({ minBudget: Number(e.target.value) })}
          className="w-full accent-[var(--primary)]"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Find work"
        description="Discover projects that match your skills and goals."
        breadcrumbs={[
          { label: "Talent", href: "/talent" },
          { label: "Find Work" },
        ]}
      />

      <Tabs
        tabs={[
          { value: "all", label: "All projects", count: open.length },
          {
            value: "saved",
            label: "Saved",
            count: open.filter((p) => isSavedProject(p.id)).length,
          },
          { value: "recommended", label: "Recommended" },
        ]}
        value={tab}
        onChange={setTab}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search projects or skills…"
          className="lg:max-w-sm"
        />
        <Button
          variant="secondary"
          className="lg:hidden"
          onClick={() => setFiltersOpen(true)}
        >
          <SlidersHorizontal className="size-4" /> Filters
        </Button>
        <Select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-auto lg:ml-auto"
        >
          <option value="recent">Most recent</option>
          <option value="budget">Highest budget</option>
          <option value="proposals">Fewest proposals</option>
        </Select>
      </div>

      <div className="flex gap-6">
        <aside className="hidden w-64 shrink-0 lg:block">
          <Card className="sticky top-20 p-5">
            <p className="mb-4 text-sm font-semibold text-foreground">
              Filters
            </p>
            {FilterPanel}
          </Card>
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <p className="text-sm text-muted-foreground">
            {filtered.length} projects found
          </p>
          {filtered.length === 0 ? (
            <EmptyState
              icon={
                tab === "saved" ? (
                  <Bookmark className="size-7" />
                ) : (
                  <Search className="size-7" />
                )
              }
              title={
                tab === "saved" ? "No saved projects" : "No projects found"
              }
              description={
                tab === "saved"
                  ? "Save projects to revisit them later."
                  : "Try adjusting your filters."
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filtered.map((p) => (
                <TalentProjectCard
                  key={p.id}
                  project={p}
                  saved={isSavedProject(p.id)}
                  onToggleSave={() => toggleSavedProject(p.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        side="bottom"
        title="Filters"
      >
        <div className="p-5">
          {FilterPanel}
          <Button className="mt-5 w-full" onClick={() => setFiltersOpen(false)}>
            Show {filtered.length} results
          </Button>
        </div>
      </Drawer>
    </div>
  );
}
