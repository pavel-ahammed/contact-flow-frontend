"use client";

import { LayoutGrid, List, SlidersHorizontal, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useToast } from "@/components/providers/toast-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { TalentCard } from "@/components/talent/talent-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ChipSelect } from "@/components/ui/chip-select";
import { Drawer } from "@/components/ui/drawer";
import { Select } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { ALL_SKILLS } from "@/data/projects";
import { talents } from "@/data/users";

const SKILL_OPTS = ALL_SKILLS.slice(0, 16);

export default function TalentDiscoveryPage() {
  const { toast } = useToast();
  const { isSavedTalent, toggleSavedTalent } = useDemoState();
  const [view, setView] = useState<"grid" | "list">("grid");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("rating");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    skills: [] as string[],
    availability: "any",
    experience: "any",
    minRating: 0,
    verifiedOnly: false,
    maxRate: 150,
  });

  const setF = (patch: Partial<typeof filters>) =>
    setFilters({ ...filters, ...patch });

  const filtered = useMemo(() => {
    let list = talents.filter((t) => t.status === "active");
    list = list.filter((t) => {
      if (
        query &&
        !t.name.toLowerCase().includes(query.toLowerCase()) &&
        !(t.skills ?? []).some((s) =>
          s.toLowerCase().includes(query.toLowerCase()),
        ) &&
        !t.title?.toLowerCase().includes(query.toLowerCase())
      )
        return false;
      if (
        filters.skills.length &&
        !filters.skills.some((s) => (t.skills ?? []).includes(s))
      )
        return false;
      if (
        filters.availability !== "any" &&
        t.availability !== filters.availability
      )
        return false;
      if (
        filters.experience !== "any" &&
        t.experienceLevel !== filters.experience
      )
        return false;
      if ((t.rating ?? 0) < filters.minRating) return false;
      if (filters.verifiedOnly && t.verification !== "verified") return false;
      if ((t.hourlyRate ?? 0) > filters.maxRate) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "rate-low") return (a.hourlyRate ?? 0) - (b.hourlyRate ?? 0);
      if (sort === "rate-high")
        return (b.hourlyRate ?? 0) - (a.hourlyRate ?? 0);
      if (sort === "experience")
        return (b.completedContracts ?? 0) - (a.completedContracts ?? 0);
      return (b.rating ?? 0) - (a.rating ?? 0);
    });
  }, [query, filters, sort]);

  const FilterPanel = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Skills</p>
        <ChipSelect
          options={SKILL_OPTS}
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
        <p className="mb-2 text-sm font-medium text-foreground">Availability</p>
        <Select
          value={filters.availability}
          onChange={(e) => setF({ availability: e.target.value })}
        >
          <option value="any">Any availability</option>
          <option value="available">Available now</option>
          <option value="open">Open to offers</option>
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
          Max hourly rate:{" "}
          <span className="text-primary">${filters.maxRate}</span>
        </p>
        <input
          type="range"
          min={20}
          max={150}
          step={5}
          value={filters.maxRate}
          onChange={(e) => setF({ maxRate: Number(e.target.value) })}
          className="w-full accent-[var(--primary)]"
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">
          Minimum rating
        </p>
        <Select
          value={String(filters.minRating)}
          onChange={(e) => setF({ minRating: Number(e.target.value) })}
        >
          <option value="0">Any rating</option>
          <option value="4">4.0+</option>
          <option value="4.5">4.5+</option>
          <option value="4.8">4.8+</option>
        </Select>
      </div>
      <Checkbox
        checked={filters.verifiedOnly}
        onCheckedChange={(v) => setF({ verifiedOnly: v })}
        label="Verified only"
      />
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Find talent"
        description="Discover and invite verified professionals to your projects."
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Find Talent" },
        ]}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by name, title, or skill…"
          className="lg:max-w-sm"
        />
        <Button
          variant="secondary"
          className="lg:hidden"
          onClick={() => setFiltersOpen(true)}
        >
          <SlidersHorizontal className="size-4" /> Filters
        </Button>
        <div className="flex items-center gap-2 lg:ml-auto">
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-auto"
          >
            <option value="rating">Top rated</option>
            <option value="rate-low">Rate: low to high</option>
            <option value="rate-high">Rate: high to low</option>
            <option value="experience">Most experienced</option>
          </Select>
          <SegmentedControl
            value={view}
            onChange={setView}
            options={[
              { value: "grid", label: <LayoutGrid className="size-4" /> },
              { value: "list", label: <List className="size-4" /> },
            ]}
          />
        </div>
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
            {filtered.length} professionals found
          </p>
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Users className="size-7" />}
              title="No talent matches"
              description="Try widening your filters or clearing your search."
            />
          ) : (
            <div
              className={
                view === "grid" ? "grid gap-4 sm:grid-cols-2" : "space-y-4"
              }
            >
              {filtered.map((t) => (
                <TalentCard
                  key={t.id}
                  talent={t}
                  layout={view}
                  saved={isSavedTalent(t.id)}
                  onToggleSave={() => toggleSavedTalent(t.id)}
                  onInvite={() =>
                    toast({
                      title: "Invitation sent",
                      description: `${t.name} was invited to a project.`,
                    })
                  }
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
