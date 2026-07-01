"use client";

import { ShieldCheck, UserX } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Pagination } from "@/components/shared/pagination";
import { RatingDisplay } from "@/components/shared/rating-display";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select } from "@/components/ui/input";
import { users } from "@/data/users";
import { formatDate } from "@/lib/utils";

const PAGE_SIZE = 8;

export default function AdminUsersPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [verification, setVerification] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(
    () =>
      users.filter(
        (u) =>
          (role === "all" || u.role === role) &&
          (status === "all" || u.status === status) &&
          (verification === "all" || u.verification === verification) &&
          (query === "" ||
            u.name.toLowerCase().includes(query.toLowerCase()) ||
            u.email.toLowerCase().includes(query.toLowerCase())),
      ),
    [role, status, verification, query],
  );

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allOnPageSelected =
    current.length > 0 && current.every((u) => selected.includes(u.id));

  const toggleAll = () => {
    setSelected(
      allOnPageSelected
        ? selected.filter((id) => !current.some((u) => u.id === id))
        : Array.from(new Set([...selected, ...current.map((u) => u.id)])),
    );
  };

  const bulk = (label: string) => {
    toast({
      title: `${label} ${selected.length} user${selected.length > 1 ? "s" : ""}`,
    });
    setSelected([]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="User management"
        description="Search, filter, and moderate platform users."
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={(v) => {
            setQuery(v);
            setPage(1);
          }}
          placeholder="Search name or email…"
          className="lg:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <Select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setPage(1);
            }}
            className="w-auto"
          >
            {["all", "client", "talent", "admin"].map((r) => (
              <option key={r} value={r}>
                {r === "all" ? "All roles" : r}
              </option>
            ))}
          </Select>
          <Select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="w-auto"
          >
            {[
              "all",
              "active",
              "pending",
              "suspended",
              "restricted",
              "deactivated",
            ].map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s}
              </option>
            ))}
          </Select>
          <Select
            value={verification}
            onChange={(e) => {
              setVerification(e.target.value);
              setPage(1);
            }}
            className="w-auto"
          >
            {["all", "verified", "unverified", "pending"].map((v) => (
              <option key={v} value={v}>
                {v === "all" ? "All verification" : v}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-primary/30 bg-primary-soft/30 px-4 py-2.5">
          <span className="text-sm font-medium text-foreground">
            {selected.length} selected
          </span>
          <div className="ml-auto flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => bulk("Verified")}
            >
              <ShieldCheck className="size-4" /> Verify
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => bulk("Suspended")}
            >
              <UserX className="size-4" /> Suspend
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setSelected([])}>
              Clear
            </Button>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title="No users found"
          description="Adjust your filters to see more users."
        />
      ) : (
        <>
          {/* Desktop table */}
          <Card className="hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left">
                    <Checkbox
                      checked={allOnPageSelected}
                      onCheckedChange={toggleAll}
                    />
                  </th>
                  {["User", "Role", "Status", "Verification", "Joined", ""].map(
                    (h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-subtle-foreground"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {current.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-border last:border-0 hover:bg-surface-muted"
                  >
                    <td className="px-4 py-3">
                      <Checkbox
                        checked={selected.includes(u.id)}
                        onCheckedChange={() =>
                          setSelected(
                            selected.includes(u.id)
                              ? selected.filter((id) => id !== u.id)
                              : [...selected, u.id],
                          )
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/users/${u.id}`}
                        className="flex items-center gap-2.5"
                      >
                        <Avatar name={u.name} color={u.avatarColor} size="sm" />
                        <div>
                          <p className="font-medium text-foreground">
                            {u.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {u.email}
                          </p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone="neutral" className="capitalize">
                        {u.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={u.status} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={u.verification} dot={false} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(u.joinedAt, "short")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm" variant="secondary" asChild>
                        <Link href={`/admin/users/${u.id}`}>View</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {current.map((u) => (
              <Card key={u.id} className="p-4">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={selected.includes(u.id)}
                    onCheckedChange={() =>
                      setSelected(
                        selected.includes(u.id)
                          ? selected.filter((id) => id !== u.id)
                          : [...selected, u.id],
                      )
                    }
                  />
                  <Avatar name={u.name} color={u.avatarColor} size="sm" />
                  <Link
                    href={`/admin/users/${u.id}`}
                    className="min-w-0 flex-1"
                  >
                    <p className="truncate font-medium text-foreground">
                      {u.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {u.email}
                    </p>
                  </Link>
                  <StatusBadge status={u.status} dot={false} />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <Badge tone="neutral" className="capitalize">
                    {u.role}
                  </Badge>
                  {u.role === "talent" && u.rating && (
                    <RatingDisplay rating={u.rating} />
                  )}
                  {u.role === "client" && u.totalSpent != null && (
                    <MoneyDisplay amount={u.totalSpent} compact size="sm" />
                  )}
                </div>
              </Card>
            ))}
          </div>

          <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        </>
      )}
    </div>
  );
}
