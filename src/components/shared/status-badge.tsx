import { Badge } from "@/components/ui/badge";
import { getStatusMeta } from "@/lib/status";

export function StatusBadge({
  status,
  dot = true,
  className,
}: {
  status: string;
  dot?: boolean;
  className?: string;
}) {
  const { label, tone } = getStatusMeta(status);
  return (
    <Badge tone={tone} dot={dot} className={className}>
      {label}
    </Badge>
  );
}
