import {
  LayoutDashboard,
  FileText,
  CalendarDays,
  CalendarClock,
  BookOpen,
  Users,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type DashboardLink = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
};

// THERAPIST WORKSPACE
export const dashboardLinks: DashboardLink[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/articles", label: "My articles", icon: FileText },
  { to: "/dashboard/sessions", label: "My sessions", icon: CalendarDays },
  {
    to: "/dashboard/availability",
    label: "My availability",
    icon: CalendarClock,
  },
];

// CLIENT WORKSPACE
export const clientLinks: DashboardLink[] = [
  { to: "/my-sessions", label: "My sessions", icon: CalendarDays },
];

// SHARED EXPLORE LINKS
export const exploreLinks: DashboardLink[] = [
  { to: "/articles", label: "Browse articles", icon: BookOpen },
  { to: "/therapists", label: "Find therapists", icon: Users },
];

// SHARED GENERAL LINKS
export const generalLinks: DashboardLink[] = [
  { to: "/profile", label: "My profile", icon: UserRound },
];
