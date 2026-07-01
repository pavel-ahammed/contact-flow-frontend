"use client";

import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary",
  icon,
  children,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "primary" | "danger" | "success";
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    setLoading(true);
    // Simulate async work, then resolve locally.
    setTimeout(() => {
      onConfirm();
      setLoading(false);
      onClose();
    }, 600);
  };

  return (
    <Dialog open={open} onClose={onClose} mobileFullscreen={false}>
      <DialogHeader
        title={title}
        description={description}
        onClose={onClose}
        icon={
          icon ??
          (variant === "danger" ? (
            <AlertTriangle className="size-4.5 text-danger" />
          ) : undefined)
        }
      />
      {children && <DialogBody>{children}</DialogBody>}
      <DialogFooter>
        <Button variant="secondary" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant={variant} onClick={handleConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
