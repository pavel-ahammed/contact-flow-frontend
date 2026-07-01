"use client";

import {
  Bell,
  CreditCard,
  Lock,
  Palette,
  Shield,
  User,
  UserCog,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { cn } from "@/lib/utils";

const items = [
  { label: "Profile", href: "/settings", icon: User },
  { label: "Account", href: "/settings/account", icon: UserCog },
  { label: "Security", href: "/settings/security", icon: Lock },
  { label: "Notifications", href: "/settings/notifications", icon: Bell },
  { label: "Privacy", href: "/settings/privacy", icon: Shield },
  { label: "Appearance", href: "/settings/appearance", icon: Palette },
  { label: "Billing", href: "/settings/billing", icon: CreditCard },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your account, security, and preferences."
      />
      <div className="flex flex-col gap-6 lg:flex-row">
        <nav className="lg:w-56 lg:shrink-0">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {items.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary-soft text-primary"
                        : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4.5" /> {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
