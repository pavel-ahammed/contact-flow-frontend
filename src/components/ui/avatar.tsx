import { getUser } from "@/data/users";
import { cn, initials } from "@/lib/utils";

const sizeMap = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-xl",
} as const;

export function Avatar({
  name,
  color,
  size = "md",
  online,
  className,
}: {
  name: string;
  color?: string;
  size?: keyof typeof sizeMap;
  online?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <span
        aria-hidden
        className={cn(
          "inline-flex items-center justify-center rounded-full font-semibold text-white ring-2 ring-surface",
          sizeMap[size],
        )}
        style={{
          background: color
            ? `linear-gradient(135deg, ${color}, ${color}cc)`
            : "linear-gradient(135deg, #6366f1, #6366f1cc)",
        }}
      >
        {initials(name)}
      </span>
      {online && (
        <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-success ring-2 ring-surface" />
      )}
    </span>
  );
}

/** Resolves a user by id and renders their avatar. */
export function UserAvatar({
  userId,
  size = "md",
  showOnline = true,
  className,
}: {
  userId: string;
  size?: keyof typeof sizeMap;
  showOnline?: boolean;
  className?: string;
}) {
  const user = getUser(userId);
  if (!user) return <Avatar name="?" size={size} className={className} />;
  return (
    <Avatar
      name={user.name}
      color={user.avatarColor}
      size={size}
      online={showOnline && user.online}
      className={className}
    />
  );
}
