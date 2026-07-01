"use client";

import {
  Building2,
  CheckCircle2,
  CreditCard,
  Pencil,
  Plus,
  Smartphone,
  Star,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/dropdown";
import { Field, Input, Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { PaymentMethod, PaymentMethodType } from "@/types";

const typeMeta: Record<
  PaymentMethodType,
  { icon: typeof CreditCard; label: string }
> = {
  card: { icon: CreditCard, label: "Card" },
  bank: { icon: Building2, label: "Bank account" },
  mobile: { icon: Smartphone, label: "Mobile banking" },
};

export function MethodManager({
  initial,
  kind,
}: {
  initial: PaymentMethod[];
  kind: "payment" | "withdrawal";
}) {
  const { toast } = useToast();
  const [methods, setMethods] = useState(initial);
  const [addOpen, setAddOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [newType, setNewType] = useState<PaymentMethodType>(
    kind === "withdrawal" ? "bank" : "card",
  );

  const setDefault = (id: string) => {
    setMethods((m) => m.map((x) => ({ ...x, isDefault: x.id === id })));
    toast({ title: "Default method updated" });
  };
  const remove = () => {
    setMethods((m) => m.filter((x) => x.id !== deleteId));
    toast({ title: "Method removed", variant: "info" });
  };
  const add = () => {
    const meta = typeMeta[newType];
    setMethods((m) => [
      ...m,
      {
        id: `m-${Date.now()}`,
        type: newType,
        label: meta.label,
        detail: "Newly added",
        last4: "0000",
        isDefault: m.length === 0,
        verified: false,
      },
    ]);
    setAddOpen(false);
    toast({
      title: "Method added",
      description: "Verification may be required.",
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setAddOpen(true)}>
          <Plus className="size-4" /> Add{" "}
          {kind === "withdrawal" ? "withdrawal" : "payment"} method
        </Button>
      </div>

      {methods.length === 0 ? (
        <Card>
          <EmptyState
            compact
            icon={<CreditCard className="size-7" />}
            title="No methods yet"
            description={`Add a ${kind} method to get started.`}
          />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {methods.map((m) => {
            const Icon = typeMeta[m.type].icon;
            return (
              <Card
                key={m.id}
                className={cn("p-5", m.isDefault && "ring-1 ring-primary")}
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-surface-muted text-foreground">
                    <Icon className="size-5.5" />
                  </span>
                  <Dropdown
                    align="end"
                    trigger={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Method actions"
                      >
                        <span className="text-lg leading-none">⋯</span>
                      </Button>
                    }
                  >
                    {(close) => (
                      <>
                        {!m.isDefault && (
                          <MenuItem
                            icon={<Star className="size-4" />}
                            onClick={() => {
                              close();
                              setDefault(m.id);
                            }}
                          >
                            Set as default
                          </MenuItem>
                        )}
                        <MenuItem
                          icon={<Pencil className="size-4" />}
                          onClick={() => {
                            close();
                            setEditId(m.id);
                          }}
                        >
                          Edit
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem
                          icon={<Trash2 className="size-4" />}
                          destructive
                          onClick={() => {
                            close();
                            setDeleteId(m.id);
                          }}
                        >
                          Remove
                        </MenuItem>
                      </>
                    )}
                  </Dropdown>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {m.label}
                  </p>
                  {m.brand && <Badge tone="neutral">{m.brand}</Badge>}
                </div>
                <p className="mt-1 font-mono text-sm text-muted-foreground">
                  •••• {m.last4}
                </p>
                <p className="text-xs text-muted-foreground">{m.detail}</p>
                <div className="mt-3 flex items-center gap-2">
                  {m.isDefault && <Badge tone="primary">Default</Badge>}
                  {m.verified ? (
                    <Badge tone="success" dot>
                      <CheckCircle2 className="size-3" /> Verified
                    </Badge>
                  ) : (
                    <Badge tone="warning" dot>
                      Pending verification
                    </Badge>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add modal */}
      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title={`Add ${kind} method`}
          description="This is a demo — no real account is connected."
          onClose={() => setAddOpen(false)}
        />
        <DialogBody className="space-y-4">
          <Field label="Method type">
            <Select
              value={newType}
              onChange={(e) => setNewType(e.target.value as PaymentMethodType)}
            >
              {kind === "payment" && <option value="card">Card</option>}
              <option value="bank">Bank account</option>
              <option value="mobile">Mobile banking</option>
            </Select>
          </Field>
          {newType === "card" ? (
            <>
              <Field label="Card number">
                <Input placeholder="4242 4242 4242 4242" />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry">
                  <Input placeholder="MM/YY" />
                </Field>
                <Field label="CVC">
                  <Input placeholder="123" />
                </Field>
              </div>
            </>
          ) : newType === "bank" ? (
            <>
              <Field label="Bank name">
                <Input placeholder="Bank of America" />
              </Field>
              <Field label="Account number">
                <Input placeholder="••••••••1234" />
              </Field>
            </>
          ) : (
            <>
              <Field label="Provider">
                <Input placeholder="UPI / bKash / M-Pesa" />
              </Field>
              <Field label="Account ID">
                <Input placeholder="name@provider" />
              </Field>
            </>
          )}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setAddOpen(false)}>
            Cancel
          </Button>
          <Button onClick={add}>Add method</Button>
        </DialogFooter>
      </Dialog>

      {/* Edit modal */}
      <Dialog
        open={!!editId}
        onClose={() => setEditId(null)}
        mobileFullscreen={false}
      >
        <DialogHeader title="Edit method" onClose={() => setEditId(null)} />
        <DialogBody className="space-y-4">
          <Field label="Label">
            <Input defaultValue={methods.find((m) => m.id === editId)?.label} />
          </Field>
          <Field label="Details">
            <Input
              defaultValue={methods.find((m) => m.id === editId)?.detail}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setEditId(null)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setEditId(null);
              toast({ title: "Method updated" });
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </Dialog>

      <ConfirmationDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={remove}
        title="Remove this method?"
        description="You can add it again later. Any default status will move to another method."
        confirmLabel="Remove method"
        variant="danger"
      />
    </div>
  );
}
