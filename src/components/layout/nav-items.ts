import {
  LayoutGrid,
  ScrollText,
  Truck,
  Tag,
  Mail,
  Compass,
  ClipboardList,
  FileBarChart,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
};

export const mainNav: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "View Bids", href: "/bids", icon: ScrollText },
  { label: "View Shipments", href: "/shipments", icon: Truck },
  { label: "View OFS Suppliers", href: "/suppliers", icon: Tag },
  { label: "Messages", href: "/messages", icon: Mail, badge: 2 },
  { label: "Browse Public RFx's", href: "/public-rfx", icon: Compass },
  { label: "Manage Invoices", href: "/invoices", icon: ClipboardList },
  { label: "Reporting", href: "/reporting", icon: FileBarChart },
];

export const adminNav = {
  parentLabel: "Edit Corporate Profile",
  parentHref: "/profile/corporate",
  children: [
    { label: "Manage Users", href: "/manage-users" },
    { label: "Manage Modules", href: "/manage-modules" },
  ],
};
