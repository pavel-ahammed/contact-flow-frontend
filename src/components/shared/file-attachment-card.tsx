import {
  Download,
  FileArchive,
  FileImage,
  FileText,
  FileType2,
  Frame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Attachment } from "@/types";

const iconByType = {
  image: { icon: FileImage, tone: "bg-info-soft text-info" },
  pdf: { icon: FileText, tone: "bg-danger-soft text-danger" },
  doc: { icon: FileType2, tone: "bg-primary-soft text-primary" },
  zip: { icon: FileArchive, tone: "bg-warning-soft text-warning" },
  figma: { icon: Frame, tone: "bg-accent-soft text-accent" },
  other: { icon: FileText, tone: "bg-surface-muted text-muted-foreground" },
};

export function FileAttachmentCard({
  attachment,
  className,
}: {
  attachment: Pick<Attachment, "name" | "size" | "type">;
  className?: string;
}) {
  const { icon: Icon, tone } = iconByType[attachment.type] ?? iconByType.other;
  return (
    <div
      className={cn(
        "group flex items-center gap-3 rounded-lg border border-border bg-surface p-2.5 transition-colors hover:border-border-strong",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-lg",
          tone,
        )}
      >
        <Icon className="size-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {attachment.name}
        </p>
        <p className="text-xs text-muted-foreground">{attachment.size}</p>
      </div>
      <button
        type="button"
        aria-label={`Download ${attachment.name}`}
        className="rounded-md p-1.5 text-subtle-foreground opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100"
      >
        <Download className="size-4" />
      </button>
    </div>
  );
}
