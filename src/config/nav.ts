import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  CreditCard,
  FileText,
  FolderKanban,
  Gavel,
  LayoutDashboard,
  MessageSquare,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { Role } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badgeKey?: "messages" | "notifications" | "disputes" | "withdrawals";
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const navByRole: Record<Role, NavSection[]> = {
  client: [
    {
      items: [
        { label: "Overview", href: "/client", icon: LayoutDashboard },
        { label: "Projects", href: "/client/projects", icon: FolderKanban },
        { label: "Proposals", href: "/client/proposals", icon: FileText },
        { label: "Find Talent", href: "/client/talent", icon: Search },
      ],
    },
    {
      title: "Work",
      items: [
        { label: "Contracts", href: "/contracts", icon: Briefcase },
        {
          label: "Messages",
          href: "/messages",
          icon: MessageSquare,
          badgeKey: "messages",
        },
        {
          label: "Disputes",
          href: "/disputes",
          icon: Gavel,
          badgeKey: "disputes",
        },
      ],
    },
    {
      title: "Finance",
      items: [
        { label: "Wallet", href: "/wallet", icon: Wallet },
        { label: "Analytics", href: "/client/analytics", icon: BarChart3 },
      ],
    },
  ],
  talent: [
    {
      items: [
        { label: "Overview", href: "/talent", icon: LayoutDashboard },
        { label: "Find Work", href: "/talent/find-work", icon: Search },
        { label: "My Proposals", href: "/talent/proposals", icon: FileText },
        { label: "My Profile", href: "/talent/profile", icon: Users },
      ],
    },
    {
      title: "Work",
      items: [
        { label: "Contracts", href: "/contracts", icon: Briefcase },
        {
          label: "Messages",
          href: "/messages",
          icon: MessageSquare,
          badgeKey: "messages",
        },
        {
          label: "Disputes",
          href: "/disputes",
          icon: Gavel,
          badgeKey: "disputes",
        },
      ],
    },
    {
      title: "Finance",
      items: [
        { label: "Wallet", href: "/wallet", icon: Wallet },
        { label: "Analytics", href: "/talent/analytics", icon: BarChart3 },
      ],
    },
  ],
  admin: [
    {
      items: [
        { label: "Overview", href: "/admin", icon: LayoutDashboard },
        { label: "Users", href: "/admin/users", icon: Users },
        { label: "Projects", href: "/admin/projects", icon: FolderKanban },
        { label: "Contracts", href: "/admin/contracts", icon: Briefcase },
      ],
    },
    {
      title: "Operations",
      items: [
        { label: "Payments", href: "/admin/payments", icon: CreditCard },
        {
          label: "Withdrawals",
          href: "/admin/withdrawals",
          icon: Wallet,
          badgeKey: "withdrawals",
        },
        {
          label: "Disputes",
          href: "/admin/disputes",
          icon: Gavel,
          badgeKey: "disputes",
        },
        { label: "Reports", href: "/admin/reports", icon: AlertTriangle },
      ],
    },
    {
      title: "Platform",
      items: [
        { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        { label: "Settings", href: "/admin/settings", icon: Settings },
      ],
    },
  ],
};

export const roleMeta: Record<
  Role,
  { label: string; icon: LucideIcon; color: string }
> = {
  client: { label: "Client", icon: Briefcase, color: "#4f46e5" },
  talent: { label: "Talent", icon: Users, color: "#db2777" },
  admin: { label: "Admin", icon: ShieldCheck, color: "#475569" },
};

export const mobileNavByRole: Record<Role, NavItem[]> = {
  client: [
    { label: "Home", href: "/client", icon: LayoutDashboard },
    { label: "Projects", href: "/client/projects", icon: FolderKanban },
    {
      label: "Messages",
      href: "/messages",
      icon: MessageSquare,
      badgeKey: "messages",
    },
    { label: "Wallet", href: "/wallet", icon: Wallet },
  ],
  talent: [
    { label: "Home", href: "/talent", icon: LayoutDashboard },
    { label: "Find Work", href: "/talent/find-work", icon: Search },
    {
      label: "Messages",
      href: "/messages",
      icon: MessageSquare,
      badgeKey: "messages",
    },
    { label: "Wallet", href: "/wallet", icon: Wallet },
  ],
  admin: [
    { label: "Home", href: "/admin", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users },
    {
      label: "Disputes",
      href: "/admin/disputes",
      icon: Gavel,
      badgeKey: "disputes",
    },
    {
      label: "Withdrawals",
      href: "/admin/withdrawals",
      icon: Wallet,
      badgeKey: "withdrawals",
    },
  ],
};
