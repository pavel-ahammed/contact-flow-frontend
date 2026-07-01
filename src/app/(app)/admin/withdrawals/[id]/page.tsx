"use client";

import { AlertTriangle, Check, Clock, Loader, X } from "lucide-react";
import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { RatingDisplay } from "@/components/shared/rating-display";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Textarea } from "@/components/ui/input";
import { getUser } from "@/data/users";
import { getWithdrawal, getWithdrawalsByUser } from "@/data/withdrawals";
import { formatDate, formatMoney } from "@/lib/utils";

const riskTone = { low: "success", medium: "warning", high: "danger" } as const;
type Modal = "approve" | "reject" | "info" | "processing" | "complete" | null;

export default function WithdrawalReviewPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const [modal, setModal] = useState<Modal>(null);
  const [text, setText] = useState("");

  const w = getWithdrawal(id);
  if (!w) notFound();
  const user = getUser(w.userId)!;
  const previous = getWithdrawalsByUser(w.userId).filter((x) => x.id !== w.id);

  const act = (label: string, back = false) => {
    setModal(null);
    setText("");
    toast({ title: label });
    if (back) router.push("/admin/withdrawals");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Review ${w.reference}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Withdrawals", href: "/admin/withdrawals" },
          { label: w.reference },
        ]}
        badge={<StatusBadge status={w.status} />}
        actions={
          <>
            <Button variant="secondary" onClick={() => setModal("info")}>
              Request info
            </Button>
            <Button variant="danger" onClick={() => setModal("reject")}>
              <X className="size-4" /> Reject
            </Button>
            <Button onClick={() => setModal("approve")}>
              <Check className="size-4" /> Approve
            </Button>
          </>
        }
      />

      {w.riskScore !== "low" && (
        <div className="flex items-center gap-2.5 rounded-xl border border-warning/30 bg-warning-soft/40 px-4 py-3 text-sm text-warning">
          <AlertTriangle className="size-4.5 shrink-0" />
          This withdrawal is flagged as{" "}
          <strong className="capitalize">{w.riskScore} risk</strong>. {w.note}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Withdrawal details">
            <div className="mb-4 text-center">
              <MoneyDisplay amount={w.net} size="xl" />
              <p className="mt-1 text-xs text-muted-foreground">
                net to {w.methodLabel}
              </p>
            </div>
            <DefinitionList
              items={[
                {
                  label: "Gross amount",
                  value: <MoneyDisplay amount={w.amount} size="sm" />,
                },
                {
                  label: "Processing fee",
                  value: <MoneyDisplay amount={w.fee} size="sm" />,
                },
                {
                  label: "Net amount",
                  value: <MoneyDisplay amount={w.net} size="sm" />,
                },
                { label: "Method", value: w.methodLabel },
                { label: "Requested", value: formatDate(w.requestedAt) },
                {
                  label: "Risk score",
                  value: (
                    <Badge tone={riskTone[w.riskScore]} className="capitalize">
                      {w.riskScore}
                    </Badge>
                  ),
                },
              ]}
            />
          </Section>

          <Section title="Process">
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                onClick={() => setModal("processing")}
              >
                <Loader className="size-4" /> Mark as processing
              </Button>
              <Button variant="success" onClick={() => setModal("complete")}>
                <Check className="size-4" /> Mark as completed
              </Button>
            </div>
          </Section>

          <Section
            title={`Previous withdrawals (${previous.length})`}
            noPadding
          >
            {previous.length === 0 ? (
              <p className="px-5 py-6 text-sm text-muted-foreground">
                No previous withdrawals.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {previous.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between px-5 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {p.reference}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(p.requestedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <MoneyDisplay amount={p.net} size="sm" />
                      <StatusBadge status={p.status} dot={false} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>

        <div className="space-y-6">
          <Section title="Account">
            <div className="flex flex-col items-center text-center">
              <Avatar name={user.name} color={user.avatarColor} size="xl" />
              <p className="mt-3 text-base font-semibold text-foreground">
                {user.name}
              </p>
              <StatusBadge status={user.status} className="mt-1" />
            </div>
            <div className="mt-4">
              <DefinitionList
                items={[
                  {
                    label: "Member since",
                    value: formatDate(user.joinedAt, "long"),
                  },
                  {
                    label: "Verification",
                    value: (
                      <StatusBadge status={user.verification} dot={false} />
                    ),
                  },
                  ...(user.rating
                    ? [
                        {
                          label: "Rating",
                          value: <RatingDisplay rating={user.rating} />,
                        },
                      ]
                    : []),
                  ...(user.totalEarned != null
                    ? [
                        {
                          label: "Total earned",
                          value: (
                            <MoneyDisplay
                              amount={user.totalEarned}
                              compact
                              size="sm"
                            />
                          ),
                        },
                      ]
                    : []),
                ]}
              />
            </div>
          </Section>

          <Section title="Risk indicators">
            <ul className="space-y-2 text-sm">
              {[
                [
                  "Account age",
                  user.joinedAt < "2025"
                    ? "Established (good)"
                    : "Recent (watch)",
                ],
                [
                  "Verification",
                  user.verification === "verified"
                    ? "Verified (good)"
                    : "Unverified (watch)",
                ],
                [
                  "Amount vs history",
                  w.riskScore === "low" ? "Normal" : "Above typical",
                ],
                [
                  "Account status",
                  user.status === "active"
                    ? "Active (good)"
                    : `${user.status} (watch)`,
                ],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{k}</span>
                  <span
                    className={`font-medium ${String(v).includes("good") || String(v) === "Normal" ? "text-success" : "text-warning"}`}
                  >
                    {v}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>

      {/* Confirmations */}
      <ConfirmationDialog
        open={modal === "approve"}
        onClose={() => setModal(null)}
        onConfirm={() => act("Withdrawal approved", true)}
        title="Approve this withdrawal?"
        description={`Approve ${formatMoney(w.net)} to ${w.methodLabel}. It will move to processing.`}
        confirmLabel="Approve"
        variant="success"
        icon={<Check className="size-4.5 text-success" />}
      />
      <ConfirmationDialog
        open={modal === "processing"}
        onClose={() => setModal(null)}
        onConfirm={() => act("Marked as processing")}
        title="Mark as processing?"
        description="The withdrawal will show as processing to the user."
        confirmLabel="Mark processing"
        icon={<Clock className="size-4.5" />}
      />
      <ConfirmationDialog
        open={modal === "complete"}
        onClose={() => setModal(null)}
        onConfirm={() => act("Marked as completed", true)}
        title="Mark as completed?"
        description="Confirm the funds have been sent successfully."
        confirmLabel="Mark completed"
        variant="success"
      />

      {(
        [
          [
            "reject",
            "Reject withdrawal",
            "Provide a reason. The user will be notified and funds returned to their balance.",
          ],
          [
            "info",
            "Request more information",
            "Ask the user for additional details before processing.",
          ],
        ] as const
      ).map(([key, title, desc]) => (
        <Dialog
          key={key}
          open={modal === key}
          onClose={() => setModal(null)}
          mobileFullscreen={false}
        >
          <DialogHeader
            title={title}
            description={desc}
            onClose={() => setModal(null)}
          />
          <DialogBody>
            <Field label={key === "reject" ? "Reason" : "Message"} required>
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
              />
            </Field>
          </DialogBody>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button
              variant={key === "reject" ? "danger" : "primary"}
              onClick={() =>
                act(
                  key === "reject"
                    ? "Withdrawal rejected"
                    : "Information requested",
                  key === "reject",
                )
              }
            >
              {key === "reject" ? "Reject" : "Send request"}
            </Button>
          </DialogFooter>
        </Dialog>
      ))}
    </div>
  );
}
