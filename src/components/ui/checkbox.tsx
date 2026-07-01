"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  description,
  className,
  disabled,
  id,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: React.ReactNode;
  description?: string;
  className?: string;
  disabled?: boolean;
  id?: string;
}) {
  const box = (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      id={id}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "flex size-4.5 shrink-0 items-center justify-center rounded-[5px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50",
        checked
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border-strong bg-surface hover:border-primary",
        !label && className,
      )}
    >
      {checked && <Check className="size-3 stroke-[3]" />}
    </button>
  );

  if (!label) return box;

  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-2.5 select-none",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      {box}
      <span className="flex flex-col gap-0.5">
        <span className="text-sm text-foreground">{label}</span>
        {description && (
          <span className="text-xs text-muted-foreground">{description}</span>
        )}
      </span>
    </label>
  );
}

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  className,
  "aria-label": ariaLabel,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50",
        checked ? "bg-primary" : "bg-border-strong",
        className,
      )}
    >
      <span
        className={cn(
          "inline-block size-4.5 transform rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-4.5" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

export function RadioCard({
  checked,
  onSelect,
  title,
  description,
  icon,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        checked
          ? "border-primary bg-primary-soft/40 ring-1 ring-primary"
          : "border-border bg-surface hover:border-border-strong",
      )}
    >
      {icon && (
        <span
          className={cn(
            "mt-0.5 flex size-9 items-center justify-center rounded-lg",
            checked
              ? "bg-primary text-primary-foreground"
              : "bg-surface-muted text-muted-foreground",
          )}
        >
          {icon}
        </span>
      )}
      <span className="flex-1">
        <span className="block text-sm font-medium text-foreground">
          {title}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      <span
        className={cn(
          "mt-0.5 flex size-4.5 items-center justify-center rounded-full border",
          checked ? "border-primary" : "border-border-strong",
        )}
      >
        {checked && <span className="size-2.5 rounded-full bg-primary" />}
      </span>
    </button>
  );
}
